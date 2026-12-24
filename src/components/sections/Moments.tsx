import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Flip } from "gsap/Flip";
import gallery from "../../data/gallery.json";
import { SplitText } from "../common/SplitText";
import { Photo } from "../common/Photo";
import { Lightbox } from "../common/Lightbox";
import { prefersReducedMotion } from "../../core/navigate";

gsap.registerPlugin(Flip);

const ALL = "all";
const labelOf = (id: string) => gallery.categories.find((c) => c.id === id)?.label ?? id;

/** Every photo with a caption saying what it is, where and when. Filter by event, tap to enlarge. */
export function Moments({ ready }: { ready: boolean }) {
  const [filter, setFilter] = useState(ALL);
  const [open, setOpen] = useState<number | null>(null);
  const grid = useRef<HTMLDivElement>(null);
  const flipState = useRef<Flip.FlipState | null>(null);

  const photos = useMemo(
    () => (filter === ALL ? gallery.photos : gallery.photos.filter((p) => p.category === filter)),
    [filter],
  );
  const items = photos.map((p) => ({ src: p.image, title: p.title, caption: `${p.detail} · ${p.place} · ${p.date}` }));

  // Photos rise in as they first scroll into view.
  useEffect(() => {
    const el = grid.current;
    if (!el || !ready || prefersReducedMotion()) return;
    const cards = el.querySelectorAll(".photo");
    gsap.set(cards, { opacity: 0, y: 40 });
    // The grid's height may have changed, so everything below needs re-measuring first.
    ScrollTrigger.refresh();
    const triggers = ScrollTrigger.batch(cards, {
      start: "top 94%",
      once: true,
      onEnter: (batch) =>
        gsap.to(batch, { opacity: 1, y: 0, duration: 0.8, ease: "expo.out", stagger: 0.07, clearProps: "opacity,transform" }),
    });
    return () => triggers.forEach((t) => t.kill());
    // Only on first reveal; filter changes animate with Flip below.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready]);

  // Remember where every photo is, then switch the filter.
  const changeFilter = (id: string) => {
    if (id === filter) return;
    if (grid.current && !prefersReducedMotion()) flipState.current = Flip.getState(grid.current.children);
    setFilter(id);
  };

  // After the new set renders, glide photos from their old spots to the new ones.
  useLayoutEffect(() => {
    const state = flipState.current;
    const el = grid.current;
    if (!state || !el) return;
    flipState.current = null;
    const cards = Array.from(el.children);
    gsap.set(cards, { clearProps: "opacity,transform" });
    Flip.from(state, {
      targets: cards,
      duration: 0.7,
      ease: "power3.inOut",
      stagger: 0.025,
      absolute: true,
      onEnter: (els) => gsap.fromTo(els, { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.6, ease: "power3.out", delay: 0.15 }),
      onComplete: () => ScrollTrigger.refresh(),
    });
  }, [filter]);

  const counts = (id: string) =>
    id === ALL ? gallery.photos.length : gallery.photos.filter((p) => p.category === id).length;

  return (
    <section className="section" id="moments" aria-labelledby="moments-title">
      <div className="container">
        <div className="section-head split">
          <div className="head-text">
            <span className="eyebrow" data-reveal="up">
              Photo gallery
            </span>
            <SplitText id="moments-title" className="display" lines={["Events, summits", "and signing days."]} accent={["signing", "days."]} />
          </div>
          <p className="lead" data-reveal="up">
            Each photo says what it is, where it was taken and when. Tap any photo to see it full size.
          </p>
        </div>

        <div className="filters" role="toolbar" aria-label="Filter photos by event" data-reveal="up">
          {[{ id: ALL, label: "All photos" }, ...gallery.categories].map((c) => (
            <button
              key={c.id}
              className={`filter${filter === c.id ? " active" : ""}`}
              aria-pressed={filter === c.id}
              onClick={() => changeFilter(c.id)}
            >
              {c.label}
              <small>{counts(c.id)}</small>
            </button>
          ))}
        </div>

        <div className="gallery" ref={grid} aria-live="polite">
          {photos.map((p, i) => (
            <Photo
              key={p.id}
              src={p.image}
              title={p.title}
              detail={`${p.place} · ${p.date}`}
              focus={p.focus}
              tag={labelOf(p.category)}
              className={`g-${p.shape}`}
              onOpen={() => setOpen(i)}
            />
          ))}
        </div>
      </div>

      {open !== null && <Lightbox items={items} index={open} onChange={setOpen} onClose={() => setOpen(null)} />}
    </section>
  );
}
