import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import profile from "../data/profile.json";
import { lockScroll, prefersReducedMotion } from "../core/navigate";

const SEEN_KEY = "ssr-preloader-seen";

/** Short intro: the name rises in, a thin progress line fills, then the screen fades away. */
export function Preloader({ onDone }: { onDone: () => void }) {
  const root = useRef<HTMLDivElement>(null);
  const count = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    if (prefersReducedMotion()) {
      el.style.display = "none";
      onDone();
      return;
    }

    // Returning visitors in the same session get a quicker intro.
    const quick = sessionStorage.getItem(SEEN_KEY) === "1";
    const total = quick ? 0.5 : 1.4;
    lockScroll(true);
    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      sessionStorage.setItem(SEEN_KEY, "1");
      lockScroll(false);
      onDone();
    };

    const counter = { n: 0 };
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();
      tl.from(".preloader-name span", { yPercent: 110, duration: 0.8, ease: "expo.out", stagger: 0.025 })
        .from(".preloader-role", { opacity: 0, y: 8, duration: 0.6, ease: "power2.out" }, 0.25)
        .to(".preloader-bar span", { scaleX: 1, duration: total, ease: "power2.inOut" }, 0)
        .to(
          counter,
          {
            n: 100,
            duration: total,
            ease: "power2.inOut",
            onUpdate: () => {
              if (count.current) count.current.textContent = String(Math.round(counter.n)).padStart(3, "0");
            },
          },
          0,
        )
        .to(el, { opacity: 0, duration: 0.6, ease: "power2.inOut" }, "+=0.1")
        .call(finish, [], "-=0.45")
        .set(el, { display: "none" });
    }, el);

    return () => {
      ctx.revert();
      if (!finished) lockScroll(false);
    };
  }, [onDone]);

  return (
    <div className="preloader" ref={root} aria-hidden="true">
      <div className="preloader-inner">
        <div className="preloader-name">
          {profile.name
            .toUpperCase()
            .split(" ")
            .map((word, wi) => (
              <em className="preloader-word" key={wi}>
                {word.split("").map((ch, i) => (
                  <span key={i}>{ch}</span>
                ))}
              </em>
            ))}
        </div>
        <div className="preloader-glow" aria-hidden="true" />
        <div className="preloader-role">{profile.title}</div>
        <div className="preloader-bar">
          <span />
        </div>
        <span className="preloader-count" ref={count}>
          000
        </span>
      </div>
    </div>
  );
}
