import { useState } from "react";
import { ChevronDown, Trophy } from "lucide-react";
import certifications from "../../data/certifications.json";
import { SplitText } from "../common/SplitText";
import { Lightbox } from "../common/Lightbox";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const INITIAL = 8;
const award = certifications.find((c) => c.category === "Award");
const certs = certifications.filter((c) => c.category !== "Award");

export function Recognition() {
  const [showAll, setShowAll] = useState(false);
  const [open, setOpen] = useState<number | null>(null);

  // One viewer for the award photo and every certificate.
  const viewer = [award, ...certs]
    .filter((c): c is (typeof certifications)[number] => !!c)
    .map((c) => ({ src: c.image, title: c.title, caption: `${c.issuer} · ${c.date}` }));
  const offset = award ? 1 : 0;
  const visible = showAll ? certs : certs.slice(0, INITIAL);

  return (
    <section className="section" id="recognition" aria-labelledby="recognition-title">
      <div className="container">
        <div className="section-head split">
          <div className="head-text">
            <span className="eyebrow" data-reveal="up">
              Awards & certifications
            </span>
            <SplitText id="recognition-title" className="display" lines={["Awards and", "certifications."]} accent={["certifications."]} />
          </div>
          <p className="lead" data-reveal="up">
            Workshops, certifications and a few prizes picked up along the way.
          </p>
        </div>

        {award && (
          <article className="card award" data-reveal="up">
            <button className="award-photo" onClick={() => setOpen(0)} aria-label={`Open photo: ${award.title}`}>
              <img src={award.image} alt={award.blurb} loading="lazy" decoding="async" />
            </button>
            <div className="award-body">
              <span className="award-badge">
                <Trophy size={14} /> {award.date} · Award
              </span>
              <h3>{award.title}</h3>
              <p>{award.blurb}</p>
              <small>{award.issuer}</small>
            </div>
          </article>
        )}

        <div className="certs">
          {visible.map((c, i) => (
            <button
              key={c.id}
              className="card cert"
              data-reveal="up"
             
              onClick={() => setOpen(i + offset)}
              aria-label={`Open certificate: ${c.title}`}
            >
              <span className="cert-thumb">
                <img src={c.image} alt="" loading="lazy" decoding="async" />
              </span>
              <span className="cert-body">
                <span>
                  {c.issuer} · {c.date}
                </span>
                <strong>{c.title}</strong>
              </span>
            </button>
          ))}
        </div>

        {certs.length > INITIAL && (
          <div className="show-more">
            <button
              className="btn btn-ghost"
              aria-expanded={showAll}
              onClick={() => {
                setShowAll((s) => !s);
                requestAnimationFrame(() => ScrollTrigger.refresh());
              }}
            >
              {showAll ? "Show fewer" : `Show all ${certs.length} certificates`}
              <ChevronDown size={18} style={{ transform: showAll ? "rotate(180deg)" : undefined, transition: "transform .3s" }} />
            </button>
          </div>
        )}
      </div>

      {open !== null && <Lightbox items={viewer} index={open} onChange={setOpen} onClose={() => setOpen(null)} />}
    </section>
  );
}
