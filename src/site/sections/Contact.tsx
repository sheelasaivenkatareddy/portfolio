import { useState, type FormEvent } from "react";
import confetti from "canvas-confetti";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import profile from "../../data/profile.json";
import { useLocalTime } from "../../hooks/useLocalTime";
import { prefersReducedMotion } from "../../core/navigate";
import { Label, Lines } from "../ui";

const REASONS = ["Collaboration", "Hiring / Advisory", "Mentorship", "Speaking / Event", "Just saying hi"];
type Errors = Partial<Record<"name" | "email" | "message", string>>;

function validate(f: { name: string; email: string; message: string }): Errors {
  const e: Errors = {};
  if (f.name.trim().length < 2) e.name = "Please tell me your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) e.email = "That email doesn't look quite right.";
  if (f.message.trim().length < 10) e.message = "A few more words, please (10+ characters).";
  return e;
}

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", reason: REASONS[0], message: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);
  const time = useLocalTime(profile.timezone, true);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${profile.email}`;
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
    const first = Object.keys(found)[0];
    if (first) {
      document.getElementById(`cf-${first}`)?.focus();
      return;
    }
    // No backend: open the visitor's mail app with everything filled in.
    const subject = `${form.reason} — from ${form.name.trim()}`;
    const body = `Hi Saivenkata,\n\n${form.message.trim()}\n\n— ${form.name.trim()}\n${form.email.trim()}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
    if (!prefersReducedMotion()) confetti({ particleCount: 90, spread: 75, origin: { y: 0.75 }, colors: ["#a78bfa", "#22d3ee", "#f472b6", "#ffffff"] });
  };

  const field = (key: "name" | "email" | "message") => ({
    id: `cf-${key}`,
    value: form[key],
    onChange: update(key),
    "aria-invalid": !!errors[key] || undefined,
    "aria-describedby": errors[key] ? `cf-${key}-err` : undefined,
  });

  return (
    <section className="sec contact" id="contact" data-tone="dark" aria-labelledby="contact-title">
      <div className="wrap">
        <Label n="09">Contact</Label>
        <Lines id="contact-title" className="mega" lines={["Let's build", "something together."]} accent={["together."]} />

        <div className="contact-grid">
          <div className="contact-side">
            <p className="sec-lead" data-reveal="">
              Have an idea, an opportunity, or just want to say hello? I read every message and usually reply within a day or two.
            </p>
            <div className="email-line" data-reveal="">
              <a href={`mailto:${profile.email}`} className="email-big">
                {profile.email}
              </a>
              <button className="copy" onClick={copy} aria-label="Copy email address">
                {copied ? <Check size={18} /> : <Copy size={18} />}
                <span>{copied ? "Copied" : "Copy"}</span>
              </button>
            </div>
            <ul className="socials" data-stagger="">
              <li>
                <a href={profile.socials.linkedin} target="_blank" rel="noreferrer">
                  LinkedIn <ArrowUpRight size={18} />
                </a>
              </li>
              <li>
                <a href={profile.socials.github} target="_blank" rel="noreferrer">
                  GitHub <ArrowUpRight size={18} />
                </a>
              </li>
              <li>
                <span>
                  {profile.location} <em>{time} IST</em>
                </span>
              </li>
            </ul>
          </div>

          <div className="contact-form-wrap glass" data-reveal="">
            {sent ? (
              <div className="sent" role="status">
                <span className="sent-tick">
                  <Check size={30} />
                </span>
                <h3>Thank you, {form.name.trim().split(" ")[0]}!</h3>
                <p>
                  Your email app should have opened with the message ready to send. If it didn't, write to me at{" "}
                  <a href={`mailto:${profile.email}`}>{profile.email}</a>.
                </p>
                <button
                  className="btn btn-line"
                  onClick={() => {
                    setSent(false);
                    setForm({ name: "", email: "", reason: REASONS[0], message: "" });
                  }}
                >
                  <span>Write another message</span>
                </button>
              </div>
            ) : (
              <form className="form" onSubmit={submit} noValidate>
                <div className="form-row">
                  <div className={`fld${errors.name ? " bad" : ""}`}>
                    <label htmlFor="cf-name">Your name</label>
                    <input {...field("name")} type="text" autoComplete="name" placeholder="Jane Doe" />
                    {errors.name && <span id="cf-name-err">{errors.name}</span>}
                  </div>
                  <div className={`fld${errors.email ? " bad" : ""}`}>
                    <label htmlFor="cf-email">Email</label>
                    <input {...field("email")} type="email" autoComplete="email" placeholder="jane@company.com" />
                    {errors.email && <span id="cf-email-err">{errors.email}</span>}
                  </div>
                </div>
                <fieldset className="fld">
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
                <div className={`fld${errors.message ? " bad" : ""}`}>
                  <label htmlFor="cf-message">Message</label>
                  <textarea {...field("message")} rows={4} placeholder="Tell me a little about what you have in mind..." />
                  {errors.message && <span id="cf-message-err">{errors.message}</span>}
                </div>
                <div className="form-foot">
                  <small>Sending opens your email app with your message ready, so nothing is stored here.</small>
                  <button type="submit" className="btn btn-accent" data-magnetic="">
                    <span>Send message</span> <ArrowUpRight size={18} />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
