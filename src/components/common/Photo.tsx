import { ZoomIn } from "lucide-react";

interface PhotoProps {
  src: string;
  /** What the photo shows — always visible under the image. */
  title: string;
  /** Where / when, shown in smaller text under the title. */
  detail?: string;
  /** CSS object-position, to keep faces in frame when cropping. */
  focus?: string;
  /** Small label over the top-left corner of the image. */
  tag?: string;
  className?: string;
  /** Makes the photo a button that opens the full-size viewer. */
  onOpen?: () => void;
  eager?: boolean;
  reveal?: "up" | "scale";
}

/** A photo card with a caption underneath, so every image explains itself. */
export function Photo({ src, title, detail, focus, tag, className = "", onOpen, eager, reveal }: PhotoProps) {
  const body = (
    <>
      <span className="photo-frame">
        <img
          src={src}
          alt={detail ? `${title}. ${detail}` : title}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          style={focus ? { objectPosition: focus } : undefined}
        />
        {tag && <span className="tag">{tag}</span>}
        {onOpen && (
          <span className="zoom" aria-hidden="true">
            <ZoomIn size={16} />
          </span>
        )}
      </span>
      <span className="photo-caption">
        <strong>{title}</strong>
        {detail && <span>{detail}</span>}
      </span>
    </>
  );

  if (onOpen) {
    return (
      <button
        type="button"
        className={`photo ${className}`}
        onClick={onOpen}
        aria-label={`Open photo: ${title}`}
        data-reveal={reveal}
      >
        {body}
      </button>
    );
  }
  return (
    <figure className={`photo ${className}`} data-reveal={reveal}>
      {body}
    </figure>
  );
}
