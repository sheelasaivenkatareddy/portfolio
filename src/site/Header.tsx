import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import profile from "../data/profile.json";
import { goToSection, lockScroll } from "../core/navigate";
import { useLocalTime } from "../hooks/useLocalTime";
import { NAV } from "./nav";

export function Header() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const time = useLocalTime(profile.timezone);

  // Tuck the bar away while reading down, bring it back on the way up.
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 30);
      setHidden(y > 400 && y > last + 2);
      if (y < last - 2) setHidden(false);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the section currently on screen.
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    NAV.forEach((n) => {
      const el = document.getElementById(n.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    lockScroll(open);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const go = (id: string) => {
    setOpen(false);
    lockScroll(false);
    requestAnimationFrame(() => goToSection(id));
  };

  return (
    <>
      <span className="progress" aria-hidden="true" />
      <header className={`hdr${hidden && !open ? " is-hidden" : ""}${scrolled ? " is-scrolled" : ""}${open ? " is-open" : ""}`}>
        <a
          className="brand"
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            go("top");
          }}
          aria-label={`${profile.name}, back to top`}
        >
          <span className="brand-mark">SSR</span>
          <span className="brand-name">
            Sheela Saivenkata Reddy
            <small>{profile.brandRole}</small>
          </span>
        </a>

        <nav className="hdr-nav" aria-label="Sections">
          {NAV.slice(0, 7).map((n) => (
            <button key={n.id} className={`roll${active === n.id ? " is-active" : ""}`} onClick={() => go(n.id)}>
              <span data-t={n.label}>{n.label}</span>
            </button>
          ))}
        </nav>

        <div className="hdr-end">
          <span className="hdr-time">
            <i className="dot" /> {time} IST
          </span>
          <button className="pill" data-magnetic="" onClick={() => go("contact")}>
            Let's talk <ArrowUpRight size={16} />
          </button>
          <button className="menu-btn" aria-expanded={open} aria-controls="menu" onClick={() => setOpen((o) => !o)}>
            <span className="menu-lines" aria-hidden="true">
              <i />
              <i />
            </span>
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          </button>
        </div>
      </header>

      <div id="menu" className={`menu${open ? " is-open" : ""}`} aria-hidden={!open} inert={!open}>
        <nav className="menu-links" aria-label="Menu">
          {NAV.map((n, i) => (
            <button key={n.id} onClick={() => go(n.id)} style={{ transitionDelay: open ? `${0.12 + i * 0.05}s` : "0s" }}>
              <i>0{i + 1}</i>
              {n.label}
            </button>
          ))}
        </nav>
        <div className="menu-foot">
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <span>
            <a href={profile.socials.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a href={profile.socials.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
          </span>
        </div>
      </div>
    </>
  );
}
