import { useEffect, useLayoutEffect, useRef, useState, type MouseEvent as ReactMouseEvent } from "react";
import gsap from "gsap";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import profile from "../data/profile.json";
import { goToSection, lockScroll } from "../core/navigate";
import { getLenis } from "../core/TickerBridge";
import { useMagnetic } from "../hooks/useMagnetic";
import { NAV_ITEMS } from "../core/navItems";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [active, setActive] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || "dark");
  const progress = useRef<HTMLDivElement>(null);
  const cta = useRef<HTMLButtonElement>(null);
  const links = useRef<HTMLUListElement>(null);
  const indicator = useRef<HTMLSpanElement>(null);

  // A pill glides under the link of the section in view.
  useLayoutEffect(() => {
    const place = () => {
      const pill = indicator.current;
      const link = links.current?.querySelector<HTMLElement>("a.active");
      if (!pill) return;
      if (!link) {
        pill.style.opacity = "0";
        return;
      }
      pill.style.opacity = "1";
      pill.style.width = `${link.offsetWidth}px`;
      // The link sits inside a positioned <li>, so measure from the list item.
      const left = (link.parentElement?.offsetLeft ?? 0) + link.offsetLeft;
      pill.style.transform = `translateX(${left}px)`;
    };
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [active]);
  useMagnetic(cta, 0.25);

  // Scroll state: glass background, hide-on-scroll-down, progress bar.
  useEffect(() => {
    let lastY = 0;
    const setBar = progress.current ? gsap.quickSetter(progress.current, "scaleX") : null;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      setHidden(y > 400 && y > lastY + 4);
      if (y < lastY - 4) setHidden(false);
      lastY = y;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setBar?.(max > 0 ? y / max : 0);
    };
    const lenis = getLenis();
    if (lenis) lenis.on("scroll", onScroll);
    else window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      if (lenis) lenis.off("scroll", onScroll);
      else window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Highlight the section currently in view.
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    NAV_ITEMS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    lockScroll(true);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      lockScroll(false);
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const toggleTheme = (e: ReactMouseEvent<HTMLButtonElement>) => {
    const next = theme === "light" ? "dark" : "light";
    const apply = () => {
      document.documentElement.dataset.theme = next;
    };
    // Where supported, the new theme spreads out in a circle from the button.
    const doc = document as Document & { startViewTransition?: (cb: () => void) => unknown };
    if (doc.startViewTransition && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const r = e.currentTarget.getBoundingClientRect();
      document.documentElement.style.setProperty("--tx", `${r.left + r.width / 2}px`);
      document.documentElement.style.setProperty("--ty", `${r.top + r.height / 2}px`);
      doc.startViewTransition(apply);
    } else {
      apply();
    }
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", next === "dark" ? "#070a13" : "#f5f5f7");
    localStorage.setItem("ssr-theme", next);
    setTheme(next);
  };

  const go = (id: string) => {
    setMenuOpen(false);
    // Let the menu close (and scrolling unlock) before travelling.
    window.setTimeout(() => goToSection(id), menuOpen ? 350 : 0);
  };

  return (
    <>
      <div className="scroll-progress" ref={progress} aria-hidden="true" />
      <header
        className={`nav${scrolled ? " is-scrolled" : ""}${hidden && !menuOpen ? " is-hidden" : ""}${menuOpen ? " menu-open" : ""}`}
      >
        <div className="container">
          <nav className="nav-inner" aria-label="Main">
            <a
              href="#top"
              className="brand"
              onClick={(e) => {
                e.preventDefault();
                go("top");
              }}
            >
              <span className="brand-mark">{profile.initials}</span>
              <span className="brand-text">
                <strong>{profile.name}</strong>
                <small>{profile.brandRole}</small>
              </span>
            </a>

            <ul className="nav-links" ref={links}>
              <span className="nav-indicator" ref={indicator} aria-hidden="true" />
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={active === item.id ? "active" : undefined}
                    aria-current={active === item.id ? "true" : undefined}
                    onClick={(e) => {
                      e.preventDefault();
                      go(item.id);
                    }}
                  >
                    <span className="roll">
                      <span data-text={item.label}>{item.label}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>

            <div className="nav-actions">
              <button
                className="icon-btn theme-toggle"
                onClick={toggleTheme}
                aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
              >
                {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
              </button>
              <button ref={cta} className="btn btn-primary nav-cta" onClick={() => go("contact")}>
                Let's talk <ArrowUpRight size={16} />
              </button>
              <button
                className="icon-btn menu-toggle"
                onClick={() => setMenuOpen((o) => !o)}
                aria-expanded={menuOpen}
                aria-controls="mobile-menu"
                aria-label={menuOpen ? "Close menu" : "Open menu"}
              >
                {menuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </nav>
        </div>
      </header>

      <div id="mobile-menu" className={`menu-overlay${menuOpen ? " open" : ""}`} aria-hidden={!menuOpen}>
        <ol>
          {[...NAV_ITEMS, { id: "contact", label: "Contact" }].map((item, i) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                tabIndex={menuOpen ? 0 : -1}
                style={{ transitionDelay: menuOpen ? `${0.15 + i * 0.05}s` : "0s" }}
                onClick={(e) => {
                  e.preventDefault();
                  go(item.id);
                }}
              >
                {item.label}
                <small>{String(i + 1).padStart(2, "0")}</small>
              </a>
            </li>
          ))}
        </ol>
        <div className="menu-overlay-foot">
          <span>{profile.name}</span>
          <a href={`mailto:${profile.email}`} tabIndex={menuOpen ? 0 : -1}>
            {profile.email}
          </a>
          <span>{profile.location}</span>
        </div>
      </div>
    </>
  );
}
