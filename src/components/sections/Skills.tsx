import { Code2, Database, Layers, Users, Wrench } from "lucide-react";
import skills from "../../data/skills.json";
import { SplitText } from "../common/SplitText";

const ICONS: Record<string, typeof Code2> = {
  languages: Code2,
  "web-frameworks": Layers,
  "databases-cloud": Database,
  "tools-ecosystem": Wrench,
  "executive-leadership": Users,
};

export function Skills() {
  return (
    <section className="section" id="skills" aria-labelledby="skills-title">
      <div className="container">
        <div className="section-head center">
          <span className="eyebrow" data-reveal="up">
            Skills
          </span>
          <SplitText id="skills-title" className="display" lines={["Engineering and", "leadership toolkit."]} accent={["toolkit."]} />
          <p className="lead" data-reveal="up">
            The languages, frameworks, platforms and leadership skills I use every week.
          </p>
        </div>

        <div className="card skills" data-reveal="up">
          {skills.categories.map((cat) => {
            const Icon = ICONS[cat.id] ?? Code2;
            return (
              <div className="skill-row" key={cat.id}>
                <h3 className="skill-name">
                  <span className="icon" aria-hidden="true">
                    <Icon size={18} />
                  </span>
                  {cat.name}
                </h3>
                <div className="chips" data-stagger="">
                  {cat.skills.map((s) => (
                    <span className="chip" key={s}>
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
