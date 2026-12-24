import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowUpRight, X } from "lucide-react";
import projects from "../../data/projects.json";
import { SplitText } from "../common/SplitText";
import { GithubIcon } from "../common/BrandIcons";
import { lockScroll } from "../../core/navigate";

type Project = (typeof projects)[number];

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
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
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="project-title" data-lenis-prevent="">
        <button ref={closeRef} className="icon-btn close" onClick={onClose} aria-label="Close project details">
          <X size={18} />
        </button>
        <span className="eyebrow">{project.badge}</span>
        <h3 id="project-title">{project.title}</h3>
        <p>{project.description}</p>

        <div className="modal-stats">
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

        <div className="chips" style={{ marginTop: "1.5rem" }}>
          {project.tech.map((t) => (
            <span className="chip" key={t}>
              {t}
            </span>
          ))}
        </div>

        <div className="modal-actions">
          <a className="btn btn-primary" href={project.links.github} target="_blank" rel="noreferrer">
            <GithubIcon /> View on GitHub
          </a>
        </div>
      </div>
    </div>,
    document.body,
  );
}

export function Projects() {
  const [open, setOpen] = useState<Project | null>(null);

  return (
    <section className="section" id="work" aria-labelledby="work-title">
      <div className="container">
        <div className="section-head split">
          <div className="head-text">
            <span className="eyebrow" data-reveal="up">
              Selected work
            </span>
            <SplitText id="work-title" className="display" lines={["Products I have", "built and shipped."]} accent={["shipped."]} />
          </div>
          <p className="lead" data-reveal="up">
            From real-time AI to embedded hardware. Open any project for the full case study.
          </p>
        </div>

        <div className="projects">
          {projects.map((p, i) => (
            <button
              key={p.id}
              className="card hoverable project"
              data-reveal="up"
              data-tilt="4"
              onClick={() => setOpen(p)}
              aria-haspopup="dialog"
            >
              <span className="project-top">
                <span className="project-num">{String(i + 1).padStart(2, "0")}</span>
                <span className="project-badge">{p.badge}</span>
              </span>
              <span>
                <span className="p-title">{p.title}</span>
                <span className="sub">{p.subtitle}</span>
              </span>
              <span className="desc">{p.description}</span>
              {(i % 4 === 0 || i % 4 === 3) && (
                <span className="project-stats">
                  {p.stats.map((st) => (
                    <span key={st.label}>
                      <strong>{st.val}</strong>
                      <small>{st.label}</small>
                    </span>
                  ))}
                </span>
              )}
              <span className="chips">
                {p.tech.slice(0, 4).map((t) => (
                  <span className="chip" key={t}>
                    {t}
                  </span>
                ))}
              </span>
              <span className="more">
                Read the case study <ArrowUpRight size={16} />
              </span>
            </button>
          ))}
        </div>
      </div>

      {open && <ProjectModal project={open} onClose={() => setOpen(null)} />}
    </section>
  );
}
