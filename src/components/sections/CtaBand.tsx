import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowUpRight } from "lucide-react";
import { goToSection, prefersReducedMotion } from "../../core/navigate";
import { useMagnetic } from "../../hooks/useMagnetic";

/** A full-width call to action: the big line fills with colour as you scroll through it. */
export function CtaBand({ ready }: { ready: boolean }) {
  const root = useRef<HTMLElement>(null);
  const btn = useRef<HTMLButtonElement>(null);
  useMagnetic(btn, 0.3);

  useEffect(() => {
    const el = root.current;
    if (!el || !ready || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".cta-title",
        { backgroundPosition: "100% 0" },
        {
          backgroundPosition: "0% 0",
          ease: "none",
          scrollTrigger: { trigger: el, start: "top 80%", end: "center 45%", scrub: 0.6 },
        },
      );
      gsap.from(".cta-orb", {
        scale: 0.4,
        opacity: 0,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top bottom", end: "center center", scrub: true },
      });
    }, el);
    return () => ctx.revert();
  }, [ready]);

  return (
    <section className="cta-band" ref={root} aria-labelledby="cta-title">
      <span className="cta-orb" aria-hidden="true" />
      <div className="container">
        <p className="eyebrow">Let's work together</p>
        <h2 className="cta-title" id="cta-title">
          Have an idea, a partnership or a role in mind? Let's build what's next.
        </h2>
        <button ref={btn} className="btn btn-primary" onClick={() => goToSection("contact")}>
          Start a conversation <ArrowUpRight size={18} />
        </button>
      </div>
    </section>
  );
}
