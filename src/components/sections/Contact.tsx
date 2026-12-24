import { useRef, useState, type FormEvent } from "react";
import confetti from "canvas-confetti";
import { ArrowUpRight, Check, Copy, Mail, MapPin, Send } from "lucide-react";
import profile from "../../data/profile.json";
import { SplitText } from "../common/SplitText";
import { GithubIcon, LinkedinIcon } from "../common/BrandIcons";
import { useLocalTime } from "../../hooks/useLocalTime";
import { useMagnetic } from "../../hooks/useMagnetic";
import { prefersReducedMotion } from "../../core/navigate";

const REASONS = ["Collaboration", "Hiring / Advisory", "Mentorship", "Speaking / Event", "Just saying hi"];

type Errors = Partial<Record<"name" | "email" | "message", string>>;

function validate(form: { name: string; email: string; message: string }): Errors {
  const e: Errors = {};
  if (form.name.trim().length < 2) e.name = "Please tell me your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) e.email = "That email doesn't look quite right.";
  if (form.message.trim().length < 10) e.message = "A few more words, please (10+ characters).";
  return e;
}

function celebrate() {
  if (prefersReducedMotion()) return;
  confetti({ particleCount: 90, spread: 75, origin: { y: 0.75 }, colors: ["#4c8dff", "#8ab4ff", "#34d399", "#f3f5f8"] });
}

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", reason: REASONS[0], message: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);
  const [toast, setToast] = useState("");
  const time = useLocalTime(profile.timezone, true);
  const submitRef = useRef<HTMLButtonElement>(null);
  useMagnetic(submitRef, 0.2);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(""), 2600);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      showToast("Email copied. Talk soon!");
    } catch {
      showToast(profile.email);
    }
  };

  const update = (key: keyof typeof form) => (e: { target: { value: string } }) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    if (errors[key as keyof Errors]) setErrors((er) => ({ ...er, [key]: undefined }));
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length) {
      const first = Object.keys(found)[0];
      document.getElementById(`cf-${first}`)?.focus();
      return;
    }
    // No backend needed: open the visitor's mail app with everything filled in.
    const subject = `${form.reason} — from ${form.name.trim()}`;
    const body = `Hi Saivenkata,\n\n${form.message.trim()}\n\n— ${form.name.trim()}\n${form.email.trim()}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
    celebrate();
  };

  const field = (key: "name" | "email" | "message") => ({
    id: `cf-${key}`,
    value: form[key],
    onChange: update(key),
    "aria-invalid": !!errors[key] || undefined,
    "aria-describedby": errors[key] ? `cf-${key}-err` : undefined,
  });

  return (
    <section className="section" id="contact" aria-labelledby="contact-title">
      <div className="container">
        <div className="section-head center">
          <span className="eyebrow" data-reveal="up">
            Contact
          </span>
          <SplitText id="contact-title" className="display" lines={["Let's build something", "worth talking about."]} accent={["worth"]} />
          <p className="lead" data-reveal="up">
            Have an idea, an opportunity, or just want to say hello? I read every message and usually reply within a day or two.
          </p>
        </div>

        <div className="contact-grid">
          <div className="card" data-reveal="up">
            {sent ? (
              <div className="form-success" role="status">
                <span className="tick">
                  <Check size={34} />
                </span>
                <h3>Thank you, {form.name.trim().split(" ")[0]}!</h3>
                <p>
                  Your email app should have opened with the message ready to send. If it didn't, write to me directly at{" "}
                  <a className="text-link" href={`mailto:${profile.email}`}>
                    {profile.email}
                  </a>
                  .
                </p>
                <button
                  className="btn btn-ghost"
                  onClick={() => {
                    setSent(false);
                    setForm({ name: "", email: "", reason: REASONS[0], message: "" });
                  }}
                >
                  Write another message
                </button>
              </div>
            ) : (
              <form className="contact-form" onSubmit={submit} noValidate>
                <div className="field-row">
                  <div className={`field${errors.name ? " invalid" : ""}`}>
                    <label htmlFor="cf-name">Your name</label>
                    <input {...field("name")} type="text" autoComplete="name" placeholder="Jane Doe" />
                    {errors.name && (
                      <span className="field-error" id="cf-name-err">
                        {errors.name}
                      </span>
                    )}
                  </div>
                  <div className={`field${errors.email ? " invalid" : ""}`}>
                    <label htmlFor="cf-email">Email</label>
                    <input {...field("email")} type="email" autoComplete="email" placeholder="jane@company.com" />
                    {errors.email && (
                      <span className="field-error" id="cf-email-err">
                        {errors.email}
                      </span>
                    )}
                  </div>
                </div>

                <fieldset className="field">
                  <legend>What's this about?</legend>
                  <div className="reasons">
                    {REASONS.map((r) => (
                      <label key={r}>
                        <input type="radio" name="reason" value={r} checked={form.reason === r} onChange={update("reason")} />
                        <span>{r}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>

                <div className={`field${errors.message ? " invalid" : ""}`}>
                  <label htmlFor="cf-message">Message</label>
                  <textarea {...field("message")} placeholder="Tell me a little about what you have in mind..." />
                  {errors.message && (
                    <span className="field-error" id="cf-message-err">
                      {errors.message}
                    </span>
                  )}
                </div>

                <div className="form-foot">
                  <small>Sending opens your email app with your message ready, so nothing is stored here.</small>
                  <button ref={submitRef} type="submit" className="btn btn-primary">
                    Send message <Send size={16} />
                  </button>
                </div>
              </form>
            )}
          </div>

          <div className="contact-side">
            <div className="card contact-card" data-reveal="up">
              <span className="label">Email me</span>
              <div className="email-row">
                <a href={`mailto:${profile.email}`}>
                  <Mail size={18} style={{ display: "inline", verticalAlign: "-3px", marginRight: 8 }} />
                  {profile.email}
                </a>
                <button className="icon-btn" onClick={copyEmail} aria-label="Copy email address">
                  <Copy size={16} />
                </button>
              </div>
            </div>

            <div className="card contact-card" data-reveal="up">
              <span className="label">Find me online</span>
              <div className="socials">
                <a className="social" href={profile.socials.linkedin} target="_blank" rel="noreferrer">
                  <span>
                    <LinkedinIcon /> LinkedIn
                  </span>
                  <ArrowUpRight size={18} />
                </a>
                <a className="social" href={profile.socials.github} target="_blank" rel="noreferrer">
                  <span>
                    <GithubIcon /> GitHub
                  </span>
                  <ArrowUpRight size={18} />
                </a>
              </div>
            </div>

            <div className="card contact-card" data-reveal="up">
              <span className="label">My local time</span>
              <div className="clock">
                <strong>{time}</strong>
                <span>
                  <MapPin size={14} style={{ display: "inline", verticalAlign: "-2px" }} /> {profile.location}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {toast && (
        <div className="toast" role="status">
          <Check size={16} /> {toast}
        </div>
      )}
    </section>
  );
}
