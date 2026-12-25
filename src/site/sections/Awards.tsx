import { useState } from "react";
import { Trophy } from "lucide-react";
import certifications from "../../data/certifications.json";
import { Lightbox } from "../../components/common/Lightbox";
import { Label, Lines, Pic } from "../ui";

const award = certifications.find((c) => c.category === "Award");
const certs = certifications.filter((c) => c.category !== "Award");
const viewer = [...(award ? [award] : []), ...certs].map((c) => ({ src: c.image, title: c.title, caption: `${c.issuer} · ${c.date}` }));
const offset = award ? 1 : 0;

export function Awards() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="sec awards" id="awards" data-tone="light" aria-labelledby="awards-title">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <Label n="08">Awards & certifications</Label>
            <Lines id="awards-title" lines={["Awards and", "certifications."]} accent={["certifications."]} />
          </div>
          <p className="sec-lead" data-reveal="">
            Workshops, certifications and a few prizes picked up along the way.
          </p>
        </div>

        {award && (
          <article className="award">
            <Pic src={award.image} title={award.title} detail={award.issuer} ratio="r43" onOpen={() => setOpen(0)} />
            <div className="award-body">
              <span className="tag tag-accent" data-reveal="">
                <Trophy size={14} /> {award.date} · Award
              </span>
              <Lines as="h3" className="award-title" lines={["Startup Safari 2.0", "2nd Prize"]} accent={["2nd", "Prize"]} />
              <p data-reveal="">{award.blurb}</p>
            </div>
          </article>
        )}

        <div className="certs" data-batch="">
          {certs.map((c, i) => (
            <button className="cert" key={c.id} data-cursor="View" onClick={() => setOpen(i + offset)} aria-label={`Open certificate: ${c.title}`}>
              <span className="cert-img glass">
                <img src={c.image} alt="" loading="lazy" decoding="async" />
              </span>
              <span className="cert-meta">
                <small>
                  {c.issuer} · {c.date}
                </small>
                <strong>{c.title}</strong>
              </span>
            </button>
          ))}
        </div>
      </div>

      {open !== null && <Lightbox items={viewer} index={open} onChange={setOpen} onClose={() => setOpen(null)} />}
    </section>
  );
}
