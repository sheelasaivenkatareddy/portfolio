import { useEffect } from "react";
import gsap from "gsap";
import { prefersReducedMotion } from "../core/navigate";

const OFF = "-600px";

/**
 * Pointer-driven polish for mouse and trackpad users:
 *  - a soft light follows the cursor across cards and photos (and the hero background)
 *  - elements with data-tilt="6" lean toward the cursor in 3D and lift slightly
 * Touch devices and reduced-motion users get the static design.
 */
export function useInteractions(ready: boolean) {
  useEffect(() => {
    if (!ready || prefersReducedMotion()) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    // Spotlight: one listener for the whole page.
    let lit: HTMLElement | null = null;
    const hero = document.querySelector<HTMLElement>(".hero");
    const root = document.documentElement;
    const onMove = (e: PointerEvent) => {
      root.style.setProperty("--cx", `${e.clientX}px`);
      root.style.setProperty("--cy", `${e.clientY}px`);
      const target = (e.target as Element | null)?.closest?.<HTMLElement>(".card, .photo") ?? null;
      if (lit && lit !== target) {
        lit.style.setProperty("--mx", OFF);
        lit.style.setProperty("--my", OFF);
      }
      lit = target;
      if (target) {
        const r = target.getBoundingClientRect();
        target.style.setProperty("--mx", `${e.clientX - r.left}px`);
        target.style.setProperty("--my", `${e.clientY - r.top}px`);
      }
      if (hero) {
        const r = hero.getBoundingClientRect();
        if (e.clientY < r.bottom) {
          hero.style.setProperty("--hx", `${e.clientX - r.left}px`);
          hero.style.setProperty("--hy", `${e.clientY - r.top}px`);
        }
      }
    };
    document.addEventListener("pointermove", onMove, { passive: true });

    // 3D tilt
    const cleanups: (() => void)[] = [];
    document.querySelectorAll<HTMLElement>("[data-tilt]").forEach((el) => {
      const max = parseFloat(el.dataset.tilt || "6");
      gsap.set(el, { transformPerspective: 1000 });
      const rx = gsap.quickTo(el, "rotationX", { duration: 0.6, ease: "power3.out" });
      const ry = gsap.quickTo(el, "rotationY", { duration: 0.6, ease: "power3.out" });
      const lift = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3.out" });
      const move = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        ry(px * max);
        rx(-py * max);
        lift(-4);
      };
      const leave = () => {
        rx(0);
        ry(0);
        lift(0);
      };
      el.addEventListener("pointermove", move);
      el.addEventListener("pointerleave", leave);
      cleanups.push(() => {
        el.removeEventListener("pointermove", move);
        el.removeEventListener("pointerleave", leave);
        gsap.set(el, { clearProps: "transform" });
      });
    });

    return () => {
      document.removeEventListener("pointermove", onMove);
      cleanups.forEach((c) => c());
    };
  }, [ready]);
}
