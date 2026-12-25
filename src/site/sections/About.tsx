import profile from "../../data/profile.json";
import experience from "../../data/experience.json";
import certifications from "../../data/certifications.json";
import projects from "../../data/projects.json";
import { CountUp } from "../../components/common/CountUp";
import { Label, Lines, Pic, Words } from "../ui";

const STATS = [
  { value: String(experience.length), label: "Companies co-founded and incorporated" },
  { value: String(certifications.length), plus: true, label: "Certifications, workshops and awards" },
  { value: String(projects.length), label: "Flagship products and projects built" },
  { value: "7", plus: true, label: "Summits, fests and hackathons attended" },
];

export function About() {
  return (
    <section className="sec about" id="about" data-tone="light" aria-labelledby="about-title">
      <div className="wrap">
        <div className="sec-top">
          <Label n="01">About</Label>
          <Lines id="about-title" className="kicker" lines={["Building technology that serves people."]} accent={["people."]} />
        </div>

        <Words text={profile.about[0]} accent={["genuinely", "easier."]} />

        <div className="about-grid">
          <Pic
            className="about-pic"
            src="/images/moments/bengaluru-tech-summit-01.jpg"
            title="At Bengaluru Tech Summit 2026"
            detail="BIEC, Bengaluru · November 2026"
            focus="center 55%"
            ratio="r45"
          />

          <div className="about-body">
            {profile.about.slice(1).map((p) => (
              <p key={p.slice(0, 20)} data-reveal="">
                {p}
              </p>
            ))}
            <dl className="facts" data-stagger="">
              {profile.facts.map((f) => (
                <div key={f.label}>
                  <dt>{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="stats" data-stagger="">
          {STATS.map((s) => (
            <div className="stat glass" key={s.label}>
              <strong>
                <CountUp value={s.value} duration={1.8} />
                {s.plus && <sup>+</sup>}
              </strong>
              <span>{s.label}</span>
            </div>
          ))}
        </div>

        <div className="values" data-stagger="">
          {profile.values.map((v, i) => (
            <article className="value glass" key={v.title}>
              <span className="value-n">0{i + 1}</span>
              <h3>{v.title}</h3>
              <p>{v.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
