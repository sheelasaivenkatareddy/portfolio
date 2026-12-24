import { Rocket, ShieldCheck, Users } from "lucide-react";
import profile from "../../data/profile.json";
import { SplitText } from "../common/SplitText";
import { Photo } from "../common/Photo";

const ICONS = { users: Users, rocket: Rocket, shield: ShieldCheck } as const;

export function About() {
  return (
    <section className="section" id="about" aria-labelledby="about-title">
      <div className="container">
        <div className="about-grid">
          <Photo
            className="about-photo"
            src="/images/moments/bengaluru-tech-summit-01.jpg"
            title="At Bengaluru Tech Summit 2026"
            detail="BIEC, Bengaluru · November 2026"
            focus="center 55%"
            reveal="up"
          />

          <div>
            <div className="section-head">
              <span className="eyebrow" data-reveal="up">
                About me
              </span>
              <SplitText
                id="about-title"
                className="display"
                lines={["Building technology", "that serves people."]}
                accent={["people."]}
              />
            </div>

            <div className="about-copy">
              {profile.about.map((para) => (
                <p key={para.slice(0, 24)} data-reveal="up">
                  {para}
                </p>
              ))}
            </div>

            <dl className="facts" data-reveal="up">
              {profile.facts.map((f) => (
                <div className="fact" key={f.label}>
                  <dt>{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="values">
          {profile.values.map((v) => {
            const Icon = ICONS[v.icon as keyof typeof ICONS] ?? Users;
            return (
              <article className="card hoverable value" key={v.title} data-reveal="up" data-tilt="5">
                <span className="value-icon" aria-hidden="true">
                  <Icon size={20} />
                </span>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
