import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion } from "../../core/navigate";

const WORDS = ["Co-Founder", "CTO", "COO", "CMO", "Full-stack engineer", "Product builder", "Community host"];

function Row() {
  return (
    <span className="band-row">
      {WORDS.map((w, i) => (
        <span key={w} className={i % 2 ? "band-em" : undefined}>
          {w}
          <i aria-hidden="true">✺</i>
        </span>
      ))}
    </span>
  );
}

/** A tilted ink ribbon of roles that runs faster, and reverses, with the scroll. */
export function Band() {
  const root = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      const loop = gsap.to(".band-track", { xPercent: -50, duration: 34, ease: "none", repeat: -1 });
      // Start deep into the loop so scrolling up can run it backwards.
      loop.totalTime(loop.duration() * 100);
      let dir = 1;
      const st = ScrollTrigger.create({
        trigger: root.current,
        start: "top bottom",
        end: "bottom top",
        onUpdate: (self) => {
          dir = self.direction;
          const boost = Math.min(Math.abs(self.getVelocity()) / 250, 6);
          gsap.to(loop, { timeScale: dir * (1 + boost), duration: 0.25, overwrite: true });
          gsap.to(loop, { timeScale: dir, duration: 1.2, delay: 0.25, ease: "power2.out" });
        },
      });
      return () => st.kill();
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <div className="band" ref={root} aria-label="Co-Founder, CTO, COO, CMO, full-stack engineer, product builder, community host">
      <div className="band-strip" aria-hidden="true">
        <div className="band-track">
          <Row />
          <Row />
        </div>
      </div>
    </div>
  );
}
