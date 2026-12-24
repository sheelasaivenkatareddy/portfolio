/**
 * Thin circuit traces behind the hero. They draw themselves in once, then small
 * light pulses travel along them. Pure SVG + CSS; static under reduced motion.
 */
const TRACES = [
  "M1200 90 H960 L920 130 H760",
  "M1200 210 H1040 L990 260 V380 L950 420 H840",
  "M1200 520 H1080 L1030 470 H900",
  "M1200 640 H980 L930 590 V520",
  "M700 0 V60 L740 100 H880 L920 60 V0",
  "M0 640 H140 L190 590 H320",
  "M0 120 H90 L130 160 V260",
  "M520 700 V640 L560 600 H660",
];
const NODES: [number, number][] = [
  [760, 130],
  [840, 420],
  [900, 470],
  [930, 520],
  [320, 590],
  [130, 260],
  [660, 600],
];

export function CircuitBackdrop() {
  return (
    <svg className="circuit" viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="pulse-grad" x1="0" x2="1">
          <stop offset="0" stopColor="var(--accent)" stopOpacity="0" />
          <stop offset="1" stopColor="var(--accent-2)" />
        </linearGradient>
      </defs>
      {TRACES.map((d, i) => (
        <g key={d} style={{ ["--i" as string]: i }}>
          <path className="trace" d={d} pathLength={1} />
          <path className="pulse" d={d} pathLength={1} />
        </g>
      ))}
      {NODES.map(([x, y], i) => (
        <circle key={i} className="node" cx={x} cy={y} r={3.5} style={{ ["--i" as string]: i }} />
      ))}
    </svg>
  );
}
