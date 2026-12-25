import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { prefersReducedMotion } from "../core/navigate";

/** A small blend-mode dot that follows the pointer, grows over links and shows a word over photos. */
export function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState("");

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion() || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const xTo = gsap.quickTo(el, "x", { duration: 0.45, ease: "power3" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.45, ease: "power3" });

    const move = (e: MouseEvent) => {
      el.classList.add("on");
      xTo(e.clientX);
      yTo(e.clientY);
      const target = (e.target as HTMLElement).closest?.<HTMLElement>("[data-cursor], a, button, input, textarea, label");
      if (target?.dataset.cursor) {
        el.dataset.state = "label";
        setLabel(target.dataset.cursor);
      } else {
        el.dataset.state = target ? "hover" : "";
      }
    };
    const down = () => el.classList.add("down");
    const up = () => el.classList.remove("down");
    const out = (e: MouseEvent) => !e.relatedTarget && el.classList.remove("on");

    window.addEventListener("mousemove", move, { passive: true });
    window.addEventListener("mousedown", down);
    window.addEventListener("mouseup", up);
    document.addEventListener("mouseout", out);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mousedown", down);
      window.removeEventListener("mouseup", up);
      document.removeEventListener("mouseout", out);
    };
  }, []);

  return (
    <div className="cursor" ref={ref} aria-hidden="true">
      <span>{label}</span>
    </div>
  );
}
