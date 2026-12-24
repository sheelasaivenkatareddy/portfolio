import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Sparkle } from "lucide-react";
import { prefersReducedMotion } from "../../core/navigate";

const ROW_ONE = [
  "Zwapy Private Limited",
  "Parinayam Connect Private Limited",
  "Zwapy × Creagenix Academy",
  "Bengaluru Tech Summit 2026",
  "AWS Summit Bengaluru 2026",
  "Startup Safari 2.0 · 2nd Prize",
  "Zwapy Fun Fest",
  "Presidency Launchpad",
];
const ROW_TWO = [
  "Co-Founder",
  "CTO",
  "COO",
  "CMO",
  "Executive Lead",
  "React",
  "Next.js",
  "Node.js",
  "TypeScript",
  "Python",
  "Supabase",
  "WebRTC",
];

function Row({ items, reverse }: { items: string[]; reverse?: boolean }) {
  // The list is rendered twice so the loop is seamless.
  const loop = [...items, ...items];
  return (
    <div className={`hl-row${reverse ? " reverse" : ""}`}>
      <div className="hl-track">
        {loop.map((t, i) => (
          <span className="hl-item" key={i} aria-hidden={i >= items.length || undefined}>
            <Sparkle size={14} className="hl-star" aria-hidden="true" />
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

/**
 * Two endless bands of companies, events, roles and tools. They speed up and lean with
 * your scrolling, and slow to a stop while hovered.
 */
export function Highlights() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || prefersReducedMotion()) return;
    const tracks = gsap.utils.toArray<HTMLElement>(".hl-track", el);
    const loops = tracks.map((t, i) =>
      i % 2 === 0
        ? gsap.fromTo(t, { xPercent: 0 }, { xPercent: -50, duration: 46, ease: "none", repeat: -1 })
        : gsap.fromTo(t, { xPercent: -50 }, { xPercent: 0, duration: 54, ease: "none", repeat: -1 }),
    );
    const skew = gsap.quickTo(tracks, "skewX", { duration: 0.6, ease: "power3.out" });
    let hovering = false;

    const st = ScrollTrigger.create({
      trigger: el,
      start: "top bottom",
      end: "bottom top",
      onUpdate: (self) => {
        if (hovering) return;
        const v = self.getVelocity();
        const boost = 1 + Math.min(Math.abs(v) / 250, 6);
        loops.forEach((l) => gsap.to(l, { timeScale: boost, duration: 0.2, overwrite: true }));
        loops.forEach((l) => gsap.to(l, { timeScale: 1, duration: 1.2, delay: 0.2, ease: "power2.out" }));
        skew(gsap.utils.clamp(-8, 8, v / -300));
        gsap.delayedCall(0.25, () => skew(0));
      },
    });
    const enter = () => {
      hovering = true;
      loops.forEach((l) => gsap.to(l, { timeScale: 0, duration: 0.6, overwrite: true }));
    };
    const leave = () => {
      hovering = false;
      loops.forEach((l) => gsap.to(l, { timeScale: 1, duration: 0.6, overwrite: true }));
    };
    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointerleave", leave);
    return () => {
      st.kill();
      loops.forEach((l) => l.kill());
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointerleave", leave);
      gsap.set(tracks, { clearProps: "transform" });
    };
  }, []);

  return (
    <section className="highlights" aria-label="Highlights" ref={root}>
      <Row items={ROW_ONE} />
      <Row items={ROW_TWO} reverse />
    </section>
  );
}
