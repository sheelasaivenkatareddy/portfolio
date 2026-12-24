import { CheckCircle2 } from "lucide-react";
import experience from "../../data/experience.json";
import { SplitText } from "../common/SplitText";

export function Ventures() {
  return (
    <section className="section" id="ventures" aria-labelledby="ventures-title">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow" data-reveal="up">
            Ventures
          </span>
          <SplitText id="ventures-title" className="display" lines={["Two ventures I", "co-founded and lead."]} accent={["lead."]} />
          <p className="lead" data-reveal="up">
            Different problems, same belief: technology should earn people's trust before it asks for their time.
          </p>
        </div>

        <div className="ventures">
          {experience.map((v) => (
            <article className="card hoverable venture" key={v.id} data-reveal="up">
              <div className="venture-cover">
                <img src={v.cover} alt="" loading="lazy" decoding="async" data-parallax="-0.12" />
                <span className="v-type">{v.ventureType}</span>
              </div>
              <div className="venture-body">
                <div className="venture-top">
                  <span>{v.period}</span>
                  <span>{v.location}</span>
                </div>
                <div>
                  <h3>{v.company}</h3>
                  <span className="role">{v.role}</span>
                </div>
                <p className="mission">{v.mission}</p>
                <ul>
                  {v.highlights.map((h) => (
                    <li key={h.slice(0, 30)}>
                      <CheckCircle2 size={16} aria-hidden="true" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
                <div className="chips" data-stagger="">
                  {v.techStack.map((t) => (
                    <span className="chip" key={t}>
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
