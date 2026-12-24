import type { ElementType } from "react";

interface SplitTextProps {
  /** One string per visual line. */
  lines: string[];
  /** Words (case-insensitive, punctuation ignored) to set in the italic accent style. */
  accent?: string[];
  as?: ElementType;
  className?: string;
  id?: string;
  /** Opt out of the shared scroll trigger (e.g. the hero animates its own words). */
  scroll?: boolean;
  /** Also wrap each letter, for letter-level hover effects. */
  chars?: boolean;
}

const clean = (w: string) => w.toLowerCase().replace(/[^a-z0-9&]/g, "");

/** Heading split into masked words so each can rise into place. Screen readers get the plain text. */
export function SplitText({ lines, accent = [], as: Tag = "h2", className, id, scroll = true, chars = false }: SplitTextProps) {
  const accents = new Set(accent.map(clean));
  return (
    <Tag className={className} id={id} data-split={scroll ? "" : undefined} aria-label={lines.join(" ")}>
      {lines.map((line, li) => (
        <span className="split-line" key={li} aria-hidden="true">
          {line.split(" ").map((word, wi, arr) => (
            <span className="split-word" key={wi}>
              <span className={accents.has(clean(word)) && !chars ? "serif-accent" : undefined}>
                {chars
                  ? [...word].map((c, ci) => (
                      <span
                        className={`char${accents.has(clean(word)) ? " serif-accent" : ""}`}
                        key={ci}
                        style={accents.has(clean(word)) ? { animationDelay: `${-ci * 0.35}s` } : undefined}
                      >
                        {c}
                      </span>
                    ))
                  : word}
                {wi < arr.length - 1 ? " " : ""}
              </span>
            </span>
          ))}
        </span>
      ))}
    </Tag>
  );
}

/** Paragraph whose words brighten one by one as it scrolls through the viewport. */
export function ScrubText({ text }: { text: string }) {
  return (
    <p data-scrub="">
      {text.split(" ").map((w, i) => (
        <span className="scrub-word" key={i}>
          {w}{" "}
        </span>
      ))}
    </p>
  );
}
