import experience from "../../data/experience.json";
import { Label, Lines, Pic } from "../ui";

export function Ventures() {
  return (
    <section className="sec ventures" id="ventures" data-tone="light" aria-labelledby="ventures-title">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <Label n="03">Ventures</Label>
            <Lines id="ventures-title" lines={["Two ventures I", "co-founded and lead."]} accent={["lead."]} />
          </div>
          <p className="sec-lead" data-reveal="">
            Different problems, same belief: technology should earn people's trust before it asks for their time.
          </p>
        </div>

        {experience.map((v, i) => (
          <article className={`venture${i % 2 ? " flip" : ""}`} key={v.id}>
            <Pic
              className="venture-pic"
              src={v.cover}
              title={v.company}
              detail={v.ventureType}
              focus="center 35%"
              ratio={v.id === "parinayam" ? "r43" : "r45"}
            />
            <div className="venture-body">
              <div className="venture-meta" data-reveal="">
                <span>{v.ventureType}</span>
                <span>{v.period}</span>
                <span>{v.location}</span>
              </div>
              <Lines as="h3" className="venture-name" lines={[v.company]} />
              <p className="venture-role" data-reveal="">
                {v.role}
              </p>
              <p className="venture-mission" data-reveal="">
                {v.mission}
              </p>
              <ol className="venture-list" data-stagger="">
                {v.highlights.map((h) => (
                  <li key={h.slice(0, 24)}>{h}</li>
                ))}
              </ol>
              <p className="venture-stack" data-reveal="">
                {v.techStack.join("  /  ")}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
