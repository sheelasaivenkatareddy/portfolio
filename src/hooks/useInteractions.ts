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
  // Click ripple on buttons and filters (touch included).
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const onDown = (e: PointerEvent) => {
      const host = (e.target as Element | null)?.closest?.<HTMLElement>(".btn, .filter, .icon-btn, .social");
      if (!host) return;
      const r = host.getBoundingClientRect();
      const size = Math.max(r.width, r.height) * 2.2;
      const dot = document.createElement("span");
      dot.className = "ripple";
      dot.style.width = dot.style.height = `${size}px`;
      dot.style.left = `${e.clientX - r.left - size / 2}px`;
      dot.style.top = `${e.clientY - r.top - size / 2}px`;
      host.appendChild(dot);
      dot.addEventListener("animationend", () => dot.remove(), { once: true });
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, []);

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

    // Hero name: letters near the cursor rise, like a wave following the pointer.
    const title = document.querySelector<HTMLElement>(".hero-title");
    const chars = title ? Array.from(title.querySelectorAll<HTMLElement>(".char")) : [];
    const lifts = chars.map((c) => gsap.quickTo(c, "y", { duration: 0.5, ease: "power3.out" }));
    let resting = true;
    const onTitle = (e: PointerEvent) => {
      if (!title) return;
      const tr = title.getBoundingClientRect();
      const near =
        e.clientX > tr.left - 80 && e.clientX < tr.right + 80 && e.clientY > tr.top - 80 && e.clientY < tr.bottom + 80;
      if (!near) {
        if (!resting) lifts.forEach((l) => l(0));
        resting = true;
        return;
      }
      resting = false;
      chars.forEach((c, i) => {
        const r = c.getBoundingClientRect();
        const d = Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2));
        lifts[i](-18 * Math.max(0, 1 - d / 120));
      });
    };
    document.addEventListener("pointermove", onTitle, { passive: true });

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
      document.removeEventListener("pointermove", onTitle);
      gsap.set(chars, { clearProps: "transform" });
      cleanups.forEach((c) => c());
    };
  }, [ready]);
}
