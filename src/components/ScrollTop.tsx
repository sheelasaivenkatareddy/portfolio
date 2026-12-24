import { useEffect, useRef, useState } from "react";
import { ArrowUp } from "lucide-react";
import { getLenis } from "../core/TickerBridge";
import { goToSection } from "../core/navigate";

const R = 21;
const C = 2 * Math.PI * R;

/** Floating "back to top" button; its ring fills as you read down the page. */
export function ScrollTop() {
  const [show, setShow] = useState(false);
  const ring = useRef<SVGCircleElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setShow(y > 700);
      ring.current?.setAttribute("stroke-dashoffset", String(C * (1 - (max > 0 ? Math.min(1, y / max) : 0))));
    };
    const lenis = getLenis();
    if (lenis) lenis.on("scroll", onScroll);
    else window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      if (lenis) lenis.off("scroll", onScroll);
      else window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <button
      className={`scroll-top${show ? " show" : ""}`}
      onClick={() => goToSection("top")}
      aria-label="Back to top"
      tabIndex={show ? 0 : -1}
    >
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <circle className="track" cx="24" cy="24" r={R} />
        <circle ref={ring} className="bar" cx="24" cy="24" r={R} strokeDasharray={C} strokeDashoffset={C} />
      </svg>
      <ArrowUp size={18} />
    </button>
  );
}
