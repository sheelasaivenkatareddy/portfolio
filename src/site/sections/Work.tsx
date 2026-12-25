import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import gsap from "gsap";
import { ArrowUpRight, X } from "lucide-react";
import projects from "../../data/projects.json";
import { GithubIcon } from "../../components/common/BrandIcons";
import { lockScroll } from "../../core/navigate";
import { Label, Lines } from "../ui";

type Project = (typeof projects)[number];

function CaseStudy({ project, onClose }: { project: Project; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    lockScroll(true);
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      lockScroll(false);
      window.removeEventListener("keydown", onKey);
      opener?.focus?.();
    };
  }, [onClose]);

  return createPortal(
    <div className="overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="sheet" role="dialog" aria-modal="true" aria-labelledby="case-title" data-lenis-prevent="">
        <button ref={closeRef} className="sheet-close" onClick={onClose} aria-label="Close case study">
          <X size={20} />
        </button>
        <span className="label">
          <i>(case study)</i> {project.badge}
        </span>
        <h3 id="case-title">{project.title}</h3>
        <p className="sheet-lead">{project.description}</p>
        <div className="sheet-stats">
          {project.stats.map((s) => (
            <div key={s.label}>
              <strong>{s.val}</strong>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
        <h4>How it's built</h4>
        <p>{project.caseStudy.architecture}</p>
        <h4>The hard part</h4>
        <p>{project.caseStudy.breakthroughs}</p>
        <h4>What shipped</h4>
        <ul>
          {project.caseStudy.deliverables.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>
        <p className="sheet-stack">{project.tech.join("  /  ")}</p>
        <a className="btn btn-solid" href={project.links.github} target="_blank" rel="noreferrer">
          <GithubIcon width={18} height={18} /> <span>View on GitHub</span>
        </a>
      </div>
    </div>,
    document.body,
  );
}

/** An index of projects. Rows fill with colour on hover and a preview card follows the pointer. */
export function Work() {
  const [open, setOpen] = useState<Project | null>(null);
  const [hover, setHover] = useState(0);
  const [showFloat, setShowFloat] = useState(false);
  const floatRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const el = floatRef.current;
    const list = listRef.current;
    if (!el || !list || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const xTo = gsap.quickTo(el, "x", { duration: 0.6, ease: "power3" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.6, ease: "power3" });
    const move = (e: MouseEvent) => {
      xTo(e.clientX + 24);
      yTo(e.clientY - 90);
    };
    const enter = () => setShowFloat(true);
    const leave = () => setShowFloat(false);
    list.addEventListener("mousemove", move);
    list.addEventListener("mouseenter", enter);
    list.addEventListener("mouseleave", leave);
    return () => {
      list.removeEventListener("mousemove", move);
      list.removeEventListener("mouseenter", enter);
      list.removeEventListener("mouseleave", leave);
    };
  }, []);

  const p = projects[hover];

  return (
    <section className="sec work" id="work" data-tone="dark" aria-labelledby="work-title">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <Label n="05">Selected work</Label>
            <Lines id="work-title" lines={["Products I have", "built and shipped."]} accent={["shipped."]} />
          </div>
          <p className="sec-lead" data-reveal="">
            From real-time AI to embedded hardware. Open any project to read the full case study.
          </p>
        </div>

        <ul className="work-list" ref={listRef} data-stagger="">
          {projects.map((pr, i) => (
            <li key={pr.id}>
              <button
                className="w-row"
                data-cursor="Open"
                onMouseEnter={() => setHover(i)}
                onFocus={() => setHover(i)}
                onClick={() => setOpen(pr)}
                aria-haspopup="dialog"
              >
                <span className="w-num">{String(i + 1).padStart(2, "0")}</span>
                <span className="w-title">
                  {pr.title}
                  <small>{pr.subtitle}</small>
                </span>
                <span className="w-badge">{pr.badge}</span>
                <span className="w-arrow" aria-hidden="true">
                  <ArrowUpRight size={22} />
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className={`w-float${showFloat ? " is-on" : ""}`} ref={floatRef} aria-hidden="true">
        <span className="w-float-badge">{p.badge}</span>
        {p.stats.map((s) => (
          <span className="w-float-stat" key={s.label}>
            <strong>{s.val}</strong>
            <small>{s.label}</small>
          </span>
        ))}
        <span className="w-float-tech">{p.tech.slice(0, 4).join(" · ")}</span>
      </div>

      {open && <CaseStudy project={open} onClose={() => setOpen(null)} />}
    </section>
  );
}
