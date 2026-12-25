import { useEffect, useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import profile from "../../data/profile.json";
import { Chars } from "../ui";
import { goToSection, prefersReducedMotion } from "../../core/navigate";

const ROLES = ["Co-Founder", "CTO", "COO", "CMO", "Executive Lead"];

export function Hero({ ready }: { ready: boolean }) {
  const root = useRef<HTMLElement>(null);
  const intro = useRef<gsap.core.Timeline | null>(null);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      intro.current = gsap
        .timeline({ paused: true, defaults: { ease: "expo.out" } })
        .from(".hero-name .ch", { yPercent: 120, duration: 1.3, stagger: 0.035, clearProps: "transform" })
        .fromTo(
          ".hp-frame",
          { clipPath: "inset(100% 0% 0% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 1.5, ease: "expo.inOut" },
          0.1,
        )
        .from(".hp-frame img", { scale: 1.45, duration: 2 }, 0.25)
        .from("[data-hero]", { y: 24, opacity: 0, duration: 1, stagger: 0.08 }, 0.5)
        .from(".hn-star", { rotate: -180, scale: 0, duration: 1.4 }, 0.7);

      // As the hero scrolls away the name lines slide apart and the portrait drifts.
      const out = { trigger: root.current, start: "top top", end: "bottom top", scrub: true };
      gsap.to(".hn-1", { xPercent: -7, ease: "none", scrollTrigger: out });
      gsap.to(".hn-3", { xPercent: 9, ease: "none", scrollTrigger: out });
      gsap.to(".hp-frame img", { yPercent: 14, ease: "none", scrollTrigger: out });
      gsap.to(".hn-star", { rotate: 300, ease: "none", scrollTrigger: out });
    }, root);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (ready) intro.current?.play();
  }, [ready]);

  return (
    <section className="hero" id="top" ref={root} data-tone="light">
      <div className="wrap">
        <div className="hero-meta" data-hero="">
          <span className="status">
            <i className="dot" /> {profile.status}
          </span>
          <span className="hero-loc">Based in {profile.location}</span>
        </div>

        <div className="hero-main">
          <h1 className="hero-name" aria-label={profile.name}>
            <span className="hn hn-1" aria-hidden="true">
              <Chars text="Sheela" />
            </span>
            <span className="hn hn-2" aria-hidden="true">
              <Chars text="Saivenkata" />
            </span>
            <span className="hn hn-3" aria-hidden="true">
              <em>
                <Chars text="Reddy" />
              </em>
              <span className="hn-star">✺</span>
            </span>
          </h1>

          <figure className="hero-portrait">
            <div className="hp-frame" data-cursor="Hello!">
              <img src={profile.photo} alt={`Portrait of ${profile.name}`} width={380} height={475} fetchPriority="high" />
            </div>
            <figcaption data-hero="">
              <strong>{profile.name}</strong>
              <span>{profile.brandRole}</span>
            </figcaption>
          </figure>
        </div>

        <div className="hero-foot">
          <ul className="hero-roles" data-hero="" aria-label="Roles">
            {ROLES.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
          <p className="hero-tag" data-hero="" dangerouslySetInnerHTML={{ __html: profile.tagline }} />
          <div className="hero-ctas" data-hero="">
            <button className="btn btn-solid" data-magnetic="" onClick={() => goToSection("milestones")}>
              <span>View my work</span> <ArrowDownRight size={18} />
            </button>
            <button className="btn btn-line" onClick={() => goToSection("contact")}>
              <span>Get in touch</span> <ArrowUpRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
