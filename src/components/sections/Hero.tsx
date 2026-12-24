import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ArrowRight, Building2, Mail, MapPin, Trophy } from "lucide-react";
import profile from "../../data/profile.json";
import { SplitText } from "../common/SplitText";
import { CircuitBackdrop } from "../common/CircuitBackdrop";
import { GithubIcon, LinkedinIcon } from "../common/BrandIcons";
import { goToSection, prefersReducedMotion } from "../../core/navigate";
import { useMagnetic } from "../../hooks/useMagnetic";
import { useLocalTime } from "../../hooks/useLocalTime";

export function Hero({ ready }: { ready: boolean }) {
  const root = useRef<HTMLElement>(null);
  const primary = useRef<HTMLButtonElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);
  const time = useLocalTime(profile.timezone);
  const roles = profile.title.split("•").map((r) => r.trim());
  const [role, setRole] = useState(-1);

  // Light up each role in turn once the intro has played.
  useEffect(() => {
    if (!ready || prefersReducedMotion()) return;
    let i = 0;
    const start = window.setTimeout(() => setRole(0), 1200);
    const id = window.setInterval(() => setRole((i = (i + 1) % roles.length)), 1800);
    return () => {
      window.clearTimeout(start);
      window.clearInterval(id);
    };
  }, [ready, roles.length]);
  useMagnetic(primary, 0.25);

  // Build the intro paused so nothing flashes before the preloader lifts.
  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      tl.current = gsap
        .timeline({ paused: true, defaults: { ease: "expo.out" } })
        .from(".hero-title .split-word > span", { yPercent: 110, duration: 1.2, stagger: 0.08 })
        .from("[data-hero='fade']", { y: 24, opacity: 0, duration: 1, stagger: 0.07 }, 0.15)
        .fromTo(
          ".hero-photo .photo-frame",
          { clipPath: "inset(100% 0% 0% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 1.4, ease: "expo.inOut" },
          0,
        )
        .from(".hero-photo img", { scale: 1.25, duration: 1.8 }, 0.2)
        .from(".hero-photo .photo-caption", { opacity: 0, y: 10, duration: 0.8 }, 0.9)
        .from(".hero-ring", { opacity: 0, scale: 0.85, duration: 1.4 }, 0.4)
        .from(".float-card", { opacity: 0, y: 30, scale: 0.8, duration: 1, ease: "back.out(1.7)", stagger: 0.18 }, 1)
        .from(".contact-strip > *", { opacity: 0, y: 16, duration: 0.8, stagger: 0.06 }, 0.6);

      // Scrolling past the hero: copy drifts up and fades, the photo recedes more slowly.
      const out = { trigger: root.current, start: "top top", end: "bottom top", scrub: true };
      gsap.to(".hero-copy", { yPercent: -18, opacity: 0.15, ease: "none", scrollTrigger: out });
      gsap.to(".hero-visual", { yPercent: -8, scale: 0.94, ease: "none", scrollTrigger: out });
      gsap.to(".circuit", { yPercent: 20, ease: "none", scrollTrigger: out });
    }, root);
    return () => {
      ctx.revert();
      tl.current = null;
    };
  }, []);

  useEffect(() => {
    if (ready) tl.current?.play();
  }, [ready]);

  return (
    <section className="hero" id="top" ref={root}>
      <CircuitBackdrop />
      <div className="container">
        <div className="hero-grid">
          <div className="hero-copy">
            <span className="status-pill" data-hero="fade">
              <span className="pulse-dot" aria-hidden="true" />
              {profile.status}
            </span>
            <span className={`hero-roles${role < 0 ? " all" : ""}`} data-hero="fade" aria-label={roles.join(", ")}>
              {roles.map((r, i) => (
                <span key={r} aria-hidden="true">
                  {i > 0 && <i>•</i>}
                  <b className={i === role ? "on" : undefined}>{r}</b>
                </span>
              ))}
            </span>
            <SplitText as="h1" className="hero-title" lines={profile.nameLines} accent={["Reddy"]} scroll={false} />
            <p className="hero-tagline" data-hero="fade" dangerouslySetInnerHTML={{ __html: profile.tagline }} />
            <div className="hero-ctas" data-hero="fade">
              <button ref={primary} className="btn btn-primary" onClick={() => goToSection("milestones")}>
                View my work <ArrowRight size={18} />
              </button>
              <button className="btn btn-ghost" onClick={() => goToSection("contact")}>
                <Mail size={18} /> Contact me
              </button>
            </div>
          </div>

          <div className="hero-visual">
          <span className="hero-ring" aria-hidden="true" />
          <figure className="photo hero-photo" data-tilt="7">
            <span className="photo-frame">
              <img
                src={profile.photo}
                alt={`Portrait of ${profile.name}`}
                width={380}
                height={475}
                fetchPriority="high"
              />
            </span>
            <figcaption className="photo-caption">
              <span>
                <strong>{profile.name}</strong>
                <span>{profile.brandRole}</span>
              </span>
              <em>
                <span className="pulse-dot" aria-hidden="true" /> Available
              </em>
            </figcaption>
          </figure>
          <div className="float-card fc-a">
            <span className="fc-icon">
              <Building2 size={18} />
            </span>
            <span>
              <strong>2 companies</strong>
              <small>Co-founded in 2026</small>
            </span>
          </div>
          <div className="float-card fc-b">
            <span className="fc-icon gold">
              <Trophy size={18} />
            </span>
            <span>
              <strong>2nd Prize</strong>
              <small>Startup Safari 2.0</small>
            </span>
          </div>
          </div>
        </div>

        <div className="contact-strip">
          <a href={profile.socials.linkedin} target="_blank" rel="noreferrer">
            <span>
              <LinkedinIcon width={14} height={14} /> LinkedIn
            </span>
            <strong>sheela-saivenkata-reddy</strong>
          </a>
          <a href={profile.socials.github} target="_blank" rel="noreferrer">
            <span>
              <GithubIcon width={14} height={14} /> GitHub
            </span>
            <strong>sheelasaivenkatareddy</strong>
          </a>
          <a href={`mailto:${profile.email}`}>
            <span>
              <Mail size={14} /> Email
            </span>
            <strong>{profile.email}</strong>
          </a>
          <div>
            <span>
              <MapPin size={14} /> {time} IST
            </span>
            <strong>{profile.location}</strong>
          </div>
        </div>
      </div>
    </section>
  );
}
