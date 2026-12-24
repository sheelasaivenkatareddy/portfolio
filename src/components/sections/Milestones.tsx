import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { BadgeCheck, Handshake, Images, MapPin } from "lucide-react";
import milestones from "../../data/milestones.json";
import { SplitText } from "../common/SplitText";
import { Photo } from "../common/Photo";
import { Lightbox, type LightboxItem } from "../common/Lightbox";
import { prefersReducedMotion } from "../../core/navigate";

// Every milestone photo in one viewer, so visitors can flip between them.
const ALL_PHOTOS: LightboxItem[] = milestones.flatMap((m) =>
  m.photos.map((p) => ({ src: p.src, title: `${m.company}: ${p.title}`, caption: p.detail })),
);

/**
 * Milestones as a stack of cards: on wide screens each card sticks under the nav and the
 * next one slides over it, while the one underneath recedes.
 */
export function Milestones({ ready }: { ready: boolean }) {
  const [open, setOpen] = useState<number | null>(null);
  const list = useRef<HTMLDivElement>(null);
  const openPhoto = (src: string) => setOpen(ALL_PHOTOS.findIndex((p) => p.src === src));

  useEffect(() => {
    const el = list.current;
    if (!el || !ready || prefersReducedMotion()) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 961px)", () => {
      const cards = gsap.utils.toArray<HTMLElement>(".milestone", el);
      cards.slice(0, -1).forEach((card, i) => {
        gsap.to(card, {
          scale: 0.93,
          filter: "brightness(0.55)",
          ease: "none",
          scrollTrigger: {
            trigger: cards[i + 1],
            start: "top bottom",
            end: "top 22%",
            scrub: true,
          },
        });
      });
    });
    return () => mm.revert();
  }, [ready]);

  return (
    <section className="section" id="milestones" aria-labelledby="milestones-title">
      <div className="container">
        <div className="section-head split">
          <div className="head-text">
            <span className="eyebrow" data-reveal="up">
              Milestones · 2026
            </span>
            <SplitText
              id="milestones-title"
              className="display"
              lines={["Agreements that", "shaped 2026."]}
              accent={["2026."]}
            />
          </div>
          <p className="lead" data-reveal="up">
            Signing day for Parinayam Connect Private Limited at Presidency Launchpad, and Zwapy Private Limited's
            collaboration with Creagenix Academy and other partner companies.
          </p>
        </div>

        <div className="milestones" ref={list}>
          {milestones.map((m, i) => (
            <article className="card milestone" key={m.id} aria-labelledby={`ms-${m.id}`}>
              <div className="milestone-copy">
                <span className="m-index" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                  <small>/ {String(milestones.length).padStart(2, "0")}</small>
                </span>
                <div className="m-meta">
                  <span className="verified">
                    {m.badge === "Collaboration" ? <Handshake size={14} /> : <BadgeCheck size={14} />} {m.badge} ·{" "}
                    {m.year}
                  </span>
                  <span>
                    <MapPin size={14} /> {m.place}
                  </span>
                </div>
                <h3 id={`ms-${m.id}`}>{m.headline}</h3>
                <span className="company">{m.company}</span>
                <p>{m.story}</p>
                <div>
                  <button className="btn btn-ghost btn-sm" onClick={() => openPhoto(m.photos[0].src)}>
                    <Images size={16} /> {m.photos.length > 1 ? "View both photos" : "View the photo"}
                  </button>
                </div>
              </div>

              <div className={`milestone-media ${m.photos.length > 1 ? "two" : "one"}`}>
                {m.photos.map((p) => (
                  <Photo
                    key={p.src}
                    src={p.src}
                    title={p.title}
                    detail={p.detail}
                    focus={p.focus}
                    onOpen={() => openPhoto(p.src)}
                  />
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>

      {open !== null && open >= 0 && (
        <Lightbox items={ALL_PHOTOS} index={open} onChange={setOpen} onClose={() => setOpen(null)} />
      )}
    </section>
  );
}
