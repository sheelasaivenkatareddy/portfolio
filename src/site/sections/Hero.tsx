import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import profile from "../../data/profile.json";
import { Chars } from "../ui";
import { ShaderBg } from "../ShaderBg";
import { goToSection, prefersReducedMotion } from "../../core/navigate";

const ROLES = ["Co-Founder of Zwapy", "Co-Founder of Parinayam Connect", "CTO · COO · CMO", "Full-stack engineer", "Product builder"];
const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ#%&*+<>/";

/** Cycles through the roles, decoding each one from random glyphs. */
function RoleScramble({ run }: { run: boolean }) {
  const [text, setText] = useState(ROLES[0]);
  useEffect(() => {
    if (!run || prefersReducedMotion()) return;
    let i = 0;
    let frame = 0;
    let timer = 0;
    const decode = (target: string) => {
      let step = 0;
      const tick = () => {
        step += 1;
        const shown = Array.from(target)
          .map((c, k) => (c === " " || k < step / 2 ? c : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]))
          .join("");
        setText(shown);
        if (step / 2 < target.length) frame = requestAnimationFrame(tick);
      };
      tick();
    };
    timer = window.setInterval(() => {
      i = (i + 1) % ROLES.length;
      decode(ROLES[i]);
    }, 2600);
    return () => {
      window.clearInterval(timer);
      cancelAnimationFrame(frame);
    };
  }, [run]);
  return <span className="scramble">{text}</span>;
}

export function Hero({ ready }: { ready: boolean }) {
  const root = useRef<HTMLElement>(null);
  const intro = useRef<gsap.core.Timeline | null>(null);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      intro.current = gsap
        .timeline({ paused: true, defaults: { ease: "expo.out" } })
        .from(".shader", { opacity: 0, scale: 1.15, duration: 2.2, ease: "power2.out" })
        .from(".hero-name .ch", { yPercent: 120, rotate: 8, duration: 1.3, stagger: 0.03, clearProps: "transform" }, 0.15)
        .fromTo(
          ".hp-frame",
          { clipPath: "inset(50% 50% 50% 50% round 24px)" },
          { clipPath: "inset(0% 0% 0% 0% round 24px)", duration: 1.6, ease: "expo.inOut" },
          0.2,
        )
        .from(".hp-frame img", { scale: 1.5, duration: 2 }, 0.3)
        .from(".orbit", { scale: 0.4, opacity: 0, duration: 1.8, stagger: 0.12 }, 0.4)
        .from("[data-hero]", { y: 26, opacity: 0, duration: 1, stagger: 0.08 }, 0.6);

      // Scrolling away: the copy lifts and fades, the portrait recedes, the colour field dims.
      const out = { trigger: root.current, start: "top top", end: "bottom top", scrub: true };
      gsap.to(".hero-copy", { yPercent: -16, opacity: 0.2, ease: "none", scrollTrigger: out });
      gsap.to(".hero-visual", { yPercent: 10, scale: 0.92, ease: "none", scrollTrigger: out });
      gsap.to(".shader", { opacity: 0.25, ease: "none", scrollTrigger: out });
    }, root);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (ready) intro.current?.play();
  }, [ready]);

  return (
    <section className="hero" id="top" ref={root} data-tone="dark">
      <ShaderBg />
      <span className="hero-grid" aria-hidden="true" />

      <div className="wrap">
        <div className="hero-meta" data-hero="">
          <span className="chip">
            <i className="dot" /> {profile.status}
          </span>
          <span className="hero-loc">{profile.location}</span>
        </div>

        <div className="hero-main">
          <div className="hero-copy">
            <p className="hero-hello" data-hero="">
              Hi, I'm
            </p>
            <h1 className="hero-name" aria-label={profile.name}>
              <span className="hn" aria-hidden="true">
                <Chars text="Sheela" />
              </span>
              <span className="hn" aria-hidden="true">
                <Chars text="Saivenkata" />
              </span>
              <span className="hn hn-3" aria-hidden="true">
                <Chars text="Reddy" />
                <span className="hn-dot">.</span>
              </span>
            </h1>
            <p className="hero-role" data-hero="">
              <span className="hero-role-k">I am</span> <RoleScramble run={ready} />
            </p>
            <p className="hero-tag" data-hero="" dangerouslySetInnerHTML={{ __html: profile.tagline }} />
            <div className="hero-ctas" data-hero="">
              <button className="btn btn-grad" data-magnetic="" onClick={() => goToSection("milestones")}>
                <span>View my work</span> <ArrowDownRight size={18} />
              </button>
              <button className="btn btn-line" onClick={() => goToSection("contact")}>
                <span>Get in touch</span> <ArrowUpRight size={18} />
              </button>
            </div>
          </div>

          <div className="hero-visual">
            <span className="orbit o1" aria-hidden="true">
              <i />
            </span>
            <span className="orbit o2" aria-hidden="true">
              <i />
            </span>
            <figure className="hero-portrait" data-tilt="">
              <div className="hp-frame" data-cursor="Hello!">
                <img src={profile.photo} alt={`Portrait of ${profile.name}`} width={380} height={475} fetchPriority="high" />
              </div>
              <figcaption data-hero="">
                <span>
                  <strong>{profile.name}</strong>
                  <small>{profile.brandRole}</small>
                </span>
                <em>
                  <i className="dot" /> Available
                </em>
              </figcaption>
            </figure>
          </div>
        </div>

        <div className="hero-foot" data-hero="">
          <span className="scroll-cue">
            <i /> Scroll to explore
          </span>
          <span className="hero-foot-r">Co-Founder · CTO · COO · CMO · Executive Lead</span>
        </div>
      </div>
    </section>
  );
}
