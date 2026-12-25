import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion } from "../core/navigate";

const finePointer = () => window.matchMedia("(hover: hover) and (pointer: fine)").matches;

/**
 * Site-wide motion, driven by data attributes:
 *  [data-tone]    page colour fades between paper and ink as each section takes the screen
 *  [data-lines]   headline lines rise out of a mask
 *  [data-reveal]  fade and rise
 *  [data-stagger] children rise one after another
 *  [data-clip]    photo frames unmask from the bottom while the image settles from a zoom
 *  [data-speed]   parallax drift inside the frame
 *  [data-words]   words light up as the paragraph scrolls through
 *  [data-magnetic] buttons lean toward the pointer
 */
export function useMotion(ready: boolean) {
  useEffect(() => {
    if (!ready) return;
    const reduce = prefersReducedMotion();
    const cleanups: Array<() => void> = [];

    const ctx = gsap.context(() => {
      // Page tone follows whichever section holds the middle of the screen.
      gsap.utils.toArray<HTMLElement>("[data-tone]").forEach((el) => {
        ScrollTrigger.create({
          trigger: el,
          start: "top 55%",
          end: "bottom 55%",
          onToggle: (self) => {
            if (self.isActive) document.body.dataset.tone = el.dataset.tone;
          },
        });
      });

      // Reading progress along the top edge.
      gsap.to(".progress", { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } });

      if (reduce) return;

      gsap.utils.toArray<HTMLElement>("[data-lines]").forEach((el) => {
        gsap.from(el.querySelectorAll(".ln-i"), {
          yPercent: 118,
          rotate: 2.5,
          duration: 1.15,
          ease: "expo.out",
          stagger: 0.1,
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });

      // Big wordmarks rise letter by letter.
      gsap.utils.toArray<HTMLElement>("[data-chars]").forEach((el) => {
        gsap.from(el.querySelectorAll(".ch"), {
          yPercent: 110,
          duration: 1.2,
          ease: "expo.out",
          stagger: 0.05,
          scrollTrigger: { trigger: el, start: "top 95%", once: true },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.from(el, {
          y: 36,
          opacity: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 92%", once: true },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-stagger]").forEach((el) => {
        gsap.from(el.children, {
          y: 32,
          opacity: 0,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.07,
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        });
      });

      // Grids reveal row by row as they arrive.
      gsap.utils.toArray<HTMLElement>("[data-batch]").forEach((el) => {
        const kids = Array.from(el.children);
        gsap.set(kids, { y: 50, opacity: 0 });
        ScrollTrigger.batch(kids, {
          start: "top 94%",
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, { y: 0, opacity: 1, duration: 0.9, ease: "power3.out", stagger: 0.08, clearProps: "transform,opacity" }),
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-clip]").forEach((el) => {
        const img = el.querySelector("img");
        const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 88%", once: true } });
        tl.fromTo(
          el,
          { clipPath: "inset(100% 0% 0% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 1.35, ease: "expo.inOut", clearProps: "clipPath" },
        );
        if (img) tl.from(img, { scale: 1.4, duration: 1.8, ease: "expo.out" }, 0.15);
      });

      gsap.utils.toArray<HTMLElement>("[data-speed]").forEach((el) => {
        const s = Number(el.dataset.speed) || 0.14;
        gsap.fromTo(
          el,
          { yPercent: -s * 50 },
          {
            yPercent: s * 50,
            ease: "none",
            scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-words]").forEach((el) => {
        gsap.fromTo(
          el.querySelectorAll(".wd"),
          { opacity: 0.12 },
          {
            opacity: 1,
            stagger: 0.06,
            ease: "none",
            scrollTrigger: { trigger: el, start: "top 82%", end: "bottom 45%", scrub: true },
          },
        );
      });
    });

    // Photos lean slightly when the page is scrolled fast, then settle.
    if (!reduce) {
      const frames = gsap.utils.toArray<HTMLElement>(".frame, .g-frame");
      if (frames.length) {
        const setSkew = gsap.quickSetter(frames, "skewY", "deg");
        const proxy = { skew: 0 };
        const st = ScrollTrigger.create({
          onUpdate: (self) => {
            const skew = gsap.utils.clamp(-5, 5, self.getVelocity() / -350);
            if (Math.abs(skew) > Math.abs(proxy.skew)) {
              proxy.skew = skew;
              gsap.to(proxy, { skew: 0, duration: 0.8, ease: "power3", overwrite: true, onUpdate: () => setSkew(proxy.skew) });
            }
          },
        });
        cleanups.push(() => st.kill());
      }
    }

    if (!reduce && finePointer()) {
      // 3D tilt toward the pointer.
      document.querySelectorAll<HTMLElement>("[data-tilt]").forEach((el) => {
        gsap.set(el, { transformPerspective: 900 });
        const rx = gsap.quickTo(el, "rotationX", { duration: 0.6, ease: "power3" });
        const ry = gsap.quickTo(el, "rotationY", { duration: 0.6, ease: "power3" });
        const move = (e: MouseEvent) => {
          const r = el.getBoundingClientRect();
          ry(((e.clientX - r.left) / r.width - 0.5) * 10);
          rx(((e.clientY - r.top) / r.height - 0.5) * -10);
        };
        const leave = () => {
          rx(0);
          ry(0);
        };
        el.addEventListener("mousemove", move);
        el.addEventListener("mouseleave", leave);
        cleanups.push(() => {
          el.removeEventListener("mousemove", move);
          el.removeEventListener("mouseleave", leave);
        });
      });

      // Glass panels glow where the pointer is.
      const glow = (e: PointerEvent) => {
        const el = (e.target as HTMLElement).closest?.<HTMLElement>(".glass");
        if (!el) return;
        const r = el.getBoundingClientRect();
        el.style.setProperty("--mx", `${e.clientX - r.left}px`);
        el.style.setProperty("--my", `${e.clientY - r.top}px`);
      };
      document.addEventListener("pointermove", glow, { passive: true });
      cleanups.push(() => document.removeEventListener("pointermove", glow));
    }

    // Magnetic buttons (desktop pointers only).
    if (!reduce && finePointer()) {
      document.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((el) => {
        const xTo = gsap.quickTo(el, "x", { duration: 0.6, ease: "power3" });
        const yTo = gsap.quickTo(el, "y", { duration: 0.6, ease: "power3" });
        const move = (e: MouseEvent) => {
          const r = el.getBoundingClientRect();
          xTo((e.clientX - (r.left + r.width / 2)) * 0.32);
          yTo((e.clientY - (r.top + r.height / 2)) * 0.32);
        };
        const leave = () => {
          gsap.to(el, { x: 0, y: 0, duration: 0.9, ease: "elastic.out(1, 0.4)" });
        };
        el.addEventListener("mousemove", move);
        el.addEventListener("mouseleave", leave);
        cleanups.push(() => {
          el.removeEventListener("mousemove", move);
          el.removeEventListener("mouseleave", leave);
        });
      });
    }

    // Photos change the page height as they load; re-measure once they have.
    const refresh = () => {
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    };
    window.addEventListener("load", refresh);
    const t = window.setTimeout(refresh, 600);
    cleanups.push(() => {
      window.removeEventListener("load", refresh);
      window.clearTimeout(t);
    });

    return () => {
      cleanups.forEach((fn) => fn());
      ctx.revert();
    };
  }, [ready]);
}
