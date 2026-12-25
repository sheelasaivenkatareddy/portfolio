import skills from "../../data/skills.json";
import { Label, Lines } from "../ui";

export function Skills() {
  return (
    <section className="sec skills" id="skills" data-tone="dark" aria-labelledby="skills-title">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <Label n="07">Skills</Label>
            <Lines id="skills-title" lines={["Engineering and", "leadership toolkit."]} accent={["toolkit."]} />
          </div>
          <p className="sec-lead" data-reveal="">
            The languages, frameworks, platforms and leadership skills I use every week.
          </p>
        </div>

        <div className="sk-list">
          {skills.categories.map((c, i) => (
            <div className="sk-row glass" key={c.id} data-reveal="">
              <span className="sk-n">0{i + 1}</span>
              <h3>{c.name}</h3>
              <ul>
                {c.skills.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
