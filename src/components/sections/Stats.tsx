import { CountUp } from "../common/CountUp";
import experience from "../../data/experience.json";
import certifications from "../../data/certifications.json";
import projects from "../../data/projects.json";

const EVENTS_ATTENDED = [
  "Bengaluru Tech Summit 2026",
  "AWS Summit 2026",
  "Startup Safari 2.0",
  "Zwapy Fun Fest",
  "InnovateX 4.0",
  "IndiAignite",
  "ITEL Build Club",
];

const STATS = [
  { value: String(experience.length), label: "Companies co-founded and incorporated" },
  { value: `${certifications.length}`, suffix: "+", label: "Certifications, workshops & awards" },
  { value: String(projects.length), label: "Flagship products & projects built" },
  { value: String(EVENTS_ATTENDED.length), suffix: "+", label: "Summits, fests & hackathons attended" },
];

export function Stats() {
  return (
    <div className="container">
      <div className="stats">
        {STATS.map((s) => (
          <div className="card hoverable stat" key={s.label} data-reveal="up" data-tilt="6">
            <div className="stat-value">
              <CountUp value={s.value} duration={1.8} />
              {s.suffix && <sup>{s.suffix}</sup>}
            </div>
            <p className="stat-label">{s.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
