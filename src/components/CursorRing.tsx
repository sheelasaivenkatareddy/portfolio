import { useEffect, useRef } from "react";
import gsap from "gsap";
import { prefersReducedMotion } from "../core/navigate";

const VIEW = "button.photo, .award-photo, .cert";
const LINK = "a, button, [role='button'], input, textarea, select, label, summary";

/**
 * A soft ring that trails the pointer: it grows over anything clickable and turns into a
 * "View" badge over photos. Mouse/trackpad only; the normal cursor stays visible.
 */
export function CursorRing() {
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ring.current;
    if (!el || prefersReducedMotion() || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const x = gsap.quickTo(el, "x", { duration: 0.35, ease: "power3.out" });
    const y = gsap.quickTo(el, "y", { duration: 0.35, ease: "power3.out" });
    let shown = false;

    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;
      if (!shown) {
        gsap.set(el, { x: e.clientX, y: e.clientY });
        el.classList.add("on");
        shown = true;
      }
      x(e.clientX);
      y(e.clientY);
      const t = e.target as Element | null;
      el.dataset.state = t?.closest?.(VIEW) ? "view" : t?.closest?.(LINK) ? "link" : "";
    };
    const hide = () => {
      el.classList.remove("on");
      shown = false;
    };
    const down = () => el.classList.add("down");
    const up = () => el.classList.remove("down");

    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", hide);
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", hide);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
    };
  }, []);

  return (
    <div className="cursor-ring" ref={ring} aria-hidden="true">
      <span>View</span>
    </div>
  );
}
