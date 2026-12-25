import type { ElementType, ReactNode } from "react";

const clean = (w: string) => w.replace(/[^\p{L}\p{N}]/gu, "").toLowerCase();

/** Headline split into masked lines; each line rises into view (see useMotion: [data-lines]). */
export function Lines({
  lines,
  accent = [],
  as: Tag = "h2",
  className = "display",
  id,
}: {
  lines: string[];
  accent?: string[];
  as?: ElementType;
  className?: string;
  id?: string;
}) {
  const marks = new Set(accent.map(clean));
  return (
    <Tag className={className} id={id} data-lines="" aria-label={lines.join(" ")}>
      {lines.map((line) => (
        <span className="ln" key={line} aria-hidden="true">
          <span className="ln-i">
            {line.split(" ").map((w, i, arr) => (
              <span key={w + i}>
                {marks.has(clean(w)) ? <em>{w}</em> : w}
                {i < arr.length - 1 ? " " : ""}
              </span>
            ))}
          </span>
        </span>
      ))}
    </Tag>
  );
}

/** A paragraph whose words light up one by one as it scrolls through (see useMotion: [data-words]). */
export function Words({ text, accent = [], className = "statement" }: { text: string; accent?: string[]; className?: string }) {
  const marks = new Set(accent.map(clean));
  return (
    <p className={className} data-words="" aria-label={text}>
      {text.split(" ").map((w, i) => (
        <span key={w + i} aria-hidden="true">
          <span className={`wd${marks.has(clean(w)) ? " wd-em" : ""}`}>{w}</span>{" "}
        </span>
      ))}
    </p>
  );
}

/** Individual letters, for the hero name. */
export function Chars({ text }: { text: string }) {
  return (
    <>
      {Array.from(text).map((c, i) => (
        <span className="ch" key={c + i}>
          {c}
        </span>
      ))}
    </>
  );
}

/** Small section label: "(01) About". */
export function Label({ n, children }: { n: string; children: ReactNode }) {
  return (
    <span className="label" data-reveal="">
      <i>({n})</i> {children}
    </span>
  );
}

/** A photo that unmasks on scroll, drifts with parallax inside its frame, and always shows a caption. */
export function Pic({
  src,
  title,
  detail,
  focus = "center",
  ratio = "r43",
  onOpen,
  className = "",
  priority = false,
}: {
  src: string;
  title: string;
  detail?: string;
  focus?: string;
  ratio?: "r43" | "r45" | "r11" | "r169" | "r34";
  onOpen?: () => void;
  className?: string;
  priority?: boolean;
}) {
  const img = (
    <img
      src={src}
      alt={detail ? `${title}. ${detail}` : title}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      style={{ objectPosition: focus }}
      data-speed="0.14"
    />
  );
  return (
    <figure className={`pic ${className}`} data-tilt="">
      {onOpen ? (
        <button className={`frame ${ratio}`} data-clip="" data-cursor="View" onClick={onOpen} aria-label={`Open photo: ${title}`}>
          {img}
        </button>
      ) : (
        <div className={`frame ${ratio}`} data-clip="">
          {img}
        </div>
      )}
      <figcaption>
        <strong>{title}</strong>
        {detail && <span>{detail}</span>}
      </figcaption>
    </figure>
  );
}
