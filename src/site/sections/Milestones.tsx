import { useState } from "react";
import { ArrowUpRight, BadgeCheck, Handshake } from "lucide-react";
import milestones from "../../data/milestones.json";
import { Lightbox } from "../../components/common/Lightbox";
import { Label, Lines, Pic } from "../ui";

const viewer = milestones.flatMap((m) => m.photos.map((p) => ({ src: p.src, title: p.title, caption: p.detail })));
// Match each frame to its photo: the Zwapy signing photo is portrait, the second Parinayam photo is a wide shot.
const ratioOf = (src: string): "r45" | "r169" | "r43" => (src.includes("zwapy") ? "r45" : src.includes("parinayam-agreement-01") ? "r169" : "r43");
const startOf = (i: number) => milestones.slice(0, i).reduce((n, m) => n + m.photos.length, 0);

export function Milestones() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="sec milestones" id="milestones" data-tone="dark" aria-labelledby="milestones-title">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <Label n="02">Milestones · 2026</Label>
            <Lines id="milestones-title" lines={["Agreements that", "shaped 2026."]} accent={["2026."]} />
          </div>
          <p className="sec-lead" data-reveal="">
            Signing day for Parinayam Connect Private Limited at Presidency Launchpad, and Zwapy Private Limited's collaboration
            with Creagenix Academy and other partner companies.
          </p>
        </div>

        {milestones.map((m, i) => {
          const Icon = m.badge === "Collaboration" ? Handshake : BadgeCheck;
          return (
            <article className="ms" key={m.id}>
              <div className="ms-copy">
                <div className="ms-sticky">
                  <span className="ms-num" data-reveal="">
                    0{i + 1}
                    <small>/ 0{milestones.length}</small>
                  </span>
                  <div className="tags" data-reveal="">
                    <span className="tag tag-accent">
                      <Icon size={14} /> {m.badge} · {m.year}
                    </span>
                    <span className="tag">{m.place}</span>
                  </div>
                  <Lines as="h3" className="ms-title" lines={[m.headline]} />
                  <p className="ms-company" data-reveal="">
                    {m.company}
                  </p>
                  <p className="ms-story" data-reveal="">
                    {m.story}
                  </p>
                  <button className="link" data-reveal="" onClick={() => setOpen(startOf(i))}>
                    {m.photos.length > 1 ? "View both photos" : "View the photo"} <ArrowUpRight size={16} />
                  </button>
                </div>
              </div>
              <div className="ms-media">
                {m.photos.map((p, j) => (
                  <Pic
                    key={p.src}
                    src={p.src}
                    title={p.title}
                    detail={p.detail}
                    focus={p.focus}
                    ratio={ratioOf(p.src)}
                    onOpen={() => setOpen(startOf(i) + j)}
                  />
                ))}
              </div>
            </article>
          );
        })}
      </div>

      {open !== null && <Lightbox items={viewer} index={open} onChange={setOpen} onClose={() => setOpen(null)} />}
    </section>
  );
}
