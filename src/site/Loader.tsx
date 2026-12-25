import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { lockScroll, prefersReducedMotion } from "../core/navigate";

const SEEN = "ssr-loader-v2";

/** Opening curtain: name rises, a counter runs to 100, then the panel lifts away. Once per visit. */
export function Loader({ onDone }: { onDone: () => void }) {
  const root = useRef<HTMLDivElement>(null);
  const count = useRef<HTMLSpanElement>(null);
  const [skip] = useState(() => !!sessionStorage.getItem(SEEN) || prefersReducedMotion());
  const [gone, setGone] = useState(skip);

  useLayoutEffect(() => {
    if (skip) {
      onDone();
      return;
    }
    lockScroll(true);
    const ctx = gsap.context(() => {
      const c = { v: 0 };
      const tl = gsap
        .timeline({
          paused: true,
          onComplete: () => {
            sessionStorage.setItem(SEEN, "1");
            setGone(true);
          },
        })
        .from(".ld-name .ln-i", { yPercent: 150, duration: 1, ease: "expo.out", stagger: 0.08 })
        .from(".ld-meta", { opacity: 0, y: 12, duration: 0.6 }, 0.3)
        .to(
          c,
          {
            v: 100,
            duration: 1.7,
            ease: "power2.inOut",
            onUpdate: () => {
              if (count.current) count.current.textContent = String(Math.round(c.v)).padStart(3, "0");
            },
          },
          0.1,
        )
        .to(".ld-bar i", { scaleX: 1, duration: 1.7, ease: "power2.inOut" }, 0.1)
        .to(".ld-inner", { yPercent: -40, opacity: 0, duration: 0.6, ease: "power3.in" })
        .add(() => {
          lockScroll(false);
          onDone();
        }, "-=0.15")
        .to(root.current, { clipPath: "inset(0% 0% 100% 0%)", duration: 1.1, ease: "expo.inOut" }, "-=0.2");
      // Start once the web fonts are in (or after a short wait), so the name never swaps font mid-animation.
      Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 1200))]).then(() => tl.play());
    }, root);
    return () => {
      ctx.revert();
      lockScroll(false);
    };
  }, [onDone, skip]);

  if (gone) return null;

  return (
    <div className="loader" ref={root} aria-hidden="true">
      <div className="ld-inner">
        <div className="ld-name">
          <span className="ln">
            <span className="ln-i">Sheela Saivenkata</span>
          </span>
          <span className="ln">
            <span className="ln-i">
              <em>Reddy</em>
            </span>
          </span>
        </div>
        <div className="ld-foot">
          <span className="ld-meta">Co-Founder · CTO · COO · CMO</span>
          <span className="ld-count" ref={count}>
            000
          </span>
        </div>
        <span className="ld-bar">
          <i />
        </span>
      </div>
    </div>
  );
}
