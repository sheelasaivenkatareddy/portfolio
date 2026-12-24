import { Sparkle } from "lucide-react";

const ROW_ONE = [
  "Zwapy Private Limited",
  "Parinayam Connect Private Limited",
  "Zwapy × Creagenix Academy",
  "Bengaluru Tech Summit 2026",
  "AWS Summit Bengaluru 2026",
  "Startup Safari 2.0 · 2nd Prize",
  "Zwapy Fun Fest",
  "Presidency Launchpad",
];
const ROW_TWO = [
  "Co-Founder",
  "CTO",
  "COO",
  "CMO",
  "Executive Lead",
  "React",
  "Next.js",
  "Node.js",
  "TypeScript",
  "Python",
  "Supabase",
  "WebRTC",
];

function Row({ items, reverse }: { items: string[]; reverse?: boolean }) {
  // The list is rendered twice so the loop is seamless.
  const loop = [...items, ...items];
  return (
    <div className={`hl-row${reverse ? " reverse" : ""}`}>
      <div className="hl-track">
        {loop.map((t, i) => (
          <span className="hl-item" key={i} aria-hidden={i >= items.length || undefined}>
            <Sparkle size={14} className="hl-star" aria-hidden="true" />
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

/** Two slow, endless bands of companies, events, roles and tools. Pauses on hover. */
export function Highlights() {
  return (
    <section className="highlights" aria-label="Highlights">
      <Row items={ROW_ONE} />
      <Row items={ROW_TWO} reverse />
    </section>
  );
}
