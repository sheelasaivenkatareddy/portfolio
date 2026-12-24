import { useCallback, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { lockScroll } from "../../core/navigate";

export interface LightboxItem {
  src: string;
  title: string;
  caption?: string;
}

interface LightboxProps {
  items: LightboxItem[];
  index: number;
  onChange: (index: number) => void;
  onClose: () => void;
}

/** Full-screen photo viewer: arrows, keyboard (← → Esc), swipe, and a thumbnail strip. */
export function Lightbox({ items, index, onChange, onClose }: LightboxProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const touchX = useRef<number | null>(null);
  const item = items[index];
  const many = items.length > 1;

  const go = useCallback(
    (dir: number) => onChange((index + dir + items.length) % items.length),
    [index, items.length, onChange],
  );

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    lockScroll(true);
    closeRef.current?.focus();
    return () => {
      lockScroll(false);
      opener?.focus?.();
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight" && many) go(1);
      else if (e.key === "ArrowLeft" && many) go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, many, onClose]);

  if (!item) return null;

  return createPortal(
    <div
      className="overlay"
      role="dialog"
      aria-modal="true"
      aria-label={`Photo viewer: ${item.title}`}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null || !many) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
        touchX.current = null;
      }}
    >
      <div className="lb-top">
        <span>
          {String(index + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
        </span>
        <button ref={closeRef} className="lb-btn" onClick={onClose} aria-label="Close photo viewer">
          <X size={20} />
        </button>
      </div>

      <div className="lb-stage" onClick={(e) => e.target === e.currentTarget && onClose()}>
        {many ? (
          <button className="lb-btn prev" onClick={() => go(-1)} aria-label="Previous photo">
            <ChevronLeft size={22} />
          </button>
        ) : (
          <span />
        )}
        <figure className="lb-figure">
          <img key={item.src} src={item.src} alt={item.caption || item.title} />
          <figcaption>
            <strong>{item.title}</strong>
            {item.caption}
          </figcaption>
        </figure>
        {many ? (
          <button className="lb-btn next" onClick={() => go(1)} aria-label="Next photo">
            <ChevronRight size={22} />
          </button>
        ) : (
          <span />
        )}
      </div>

      {many && (
        <div className="lb-thumbs" data-lenis-prevent="">
          {items.map((it, i) => (
            <button
              key={it.src + i}
              className={i === index ? "active" : undefined}
              onClick={() => onChange(i)}
              aria-label={`Show photo ${i + 1}: ${it.title}`}
              aria-current={i === index}
            >
              <img src={it.src} alt="" loading="lazy" />
            </button>
          ))}
        </div>
      )}
    </div>,
    document.body,
  );
}
