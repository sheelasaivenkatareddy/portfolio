import { useState } from "react";
import { BadgeCheck, Images, MapPin } from "lucide-react";
import milestones from "../../data/milestones.json";
import { SplitText } from "../common/SplitText";
import { Photo } from "../common/Photo";
import { Lightbox, type LightboxItem } from "../common/Lightbox";

// Every milestone photo in one viewer, so visitors can flip between both signing days.
const ALL_PHOTOS: LightboxItem[] = milestones.flatMap((m) =>
  m.photos.map((p) => ({ src: p.src, title: `${m.company}: ${p.title}`, caption: p.detail })),
);

export function Milestones() {
  const [open, setOpen] = useState<number | null>(null);
  const openPhoto = (src: string) => setOpen(ALL_PHOTOS.findIndex((p) => p.src === src));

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
              lines={["Two companies,", "officially registered."]}
              accent={["registered."]}
            />
          </div>
          <p className="lead" data-reveal="up">
            The photos below are from the agreement signings of Parinayam Connect Private Limited and Zwapy Private
            Limited, the two companies I co-founded this year.
          </p>
        </div>

        <div className="milestones">
          {milestones.map((m) => (
            <article className="card milestone" key={m.id} aria-labelledby={`ms-${m.id}`}>
              <div className="milestone-copy">
                <div className="m-meta" data-reveal="up">
                  <span className="verified">
                    <BadgeCheck size={14} /> Registered {m.year}
                  </span>
                  <span>
                    <MapPin size={14} /> {m.place}
                  </span>
                </div>
                <h3 id={`ms-${m.id}`} data-reveal="up">
                  {m.headline}
                </h3>
                <span className="company" data-reveal="up">
                  {m.company}
                </span>
                <p data-reveal="up">{m.story}</p>
                <div data-reveal="up">
                  <button className="btn btn-ghost btn-sm" onClick={() => openPhoto(m.photos[0].src)}>
                    <Images size={16} /> {m.photos.length > 1 ? `View both photos` : "View the photo"}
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
                    reveal="up"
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
