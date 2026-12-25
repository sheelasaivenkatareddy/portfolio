import { useLayoutEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Flip } from "gsap/Flip";
import gallery from "../../data/gallery.json";
import { Lightbox } from "../../components/common/Lightbox";
import { prefersReducedMotion } from "../../core/navigate";
import { Label, Lines } from "../ui";

gsap.registerPlugin(Flip);

const ALL = "all";
const labelOf = (id: string) => gallery.categories.find((c) => c.id === id)?.label ?? id;
const countOf = (id: string) => (id === ALL ? gallery.photos.length : gallery.photos.filter((p) => p.category === id).length);

/** Every photo captioned with what, where and when. Filter by event; photos glide to their new places. */
export function Gallery() {
  const [filter, setFilter] = useState(ALL);
  const [open, setOpen] = useState<number | null>(null);
  const grid = useRef<HTMLDivElement>(null);
  const flip = useRef<Flip.FlipState | null>(null);

  const photos = useMemo(() => (filter === ALL ? gallery.photos : gallery.photos.filter((p) => p.category === filter)), [filter]);
  const items = photos.map((p) => ({ src: p.image, title: p.title, caption: `${p.place} · ${p.date}` }));

  const change = (id: string) => {
    if (id === filter) return;
    if (grid.current && !prefersReducedMotion()) flip.current = Flip.getState(grid.current.children);
    setFilter(id);
  };

  useLayoutEffect(() => {
    const state = flip.current;
    const el = grid.current;
    if (!state || !el) return;
    flip.current = null;
    Flip.from(state, {
      targets: el.children,
      duration: 0.8,
      ease: "power3.inOut",
      stagger: 0.02,
      absolute: true,
      onEnter: (els) => gsap.fromTo(els, { opacity: 0, scale: 0.85 }, { opacity: 1, scale: 1, duration: 0.6, delay: 0.2 }),
      onComplete: () => ScrollTrigger.refresh(),
    });
  }, [filter]);

  return (
    <section className="sec gallery" id="gallery" data-tone="light" aria-labelledby="gallery-title">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <Label n="06">Gallery</Label>
            <Lines id="gallery-title" lines={["Events, summits", "and signing days."]} accent={["signing", "days."]} />
          </div>
          <p className="sec-lead" data-reveal="">
            Each photo says what it is, where it was taken and when. Tap any photo to see it full size.
          </p>
        </div>

        <div className="filters" role="toolbar" aria-label="Filter photos by event" data-reveal="">
          {[{ id: ALL, label: "All" }, ...gallery.categories].map((c) => (
            <button key={c.id} className={filter === c.id ? "is-on" : undefined} aria-pressed={filter === c.id} onClick={() => change(c.id)}>
              {c.label}
              <sup>{countOf(c.id)}</sup>
            </button>
          ))}
        </div>

        <div className="g-grid" ref={grid} aria-live="polite" data-batch="">
          {photos.map((p, i) => (
            <figure className={`g-item g-${p.shape}`} key={p.id} data-flip-id={p.id}>
              <button className="g-frame" data-cursor="View" onClick={() => setOpen(i)} aria-label={`Open photo: ${p.title}`}>
                <img src={p.image} alt={`${p.title}. ${p.place}, ${p.date}`} loading="lazy" decoding="async" style={{ objectPosition: p.focus }} />
                <span className="g-tag">{labelOf(p.category)}</span>
              </button>
              <figcaption>
                <strong>{p.title}</strong>
                <span>
                  {p.place} · {p.date}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {open !== null && <Lightbox items={items} index={open} onChange={setOpen} onClose={() => setOpen(null)} />}
    </section>
  );
}
