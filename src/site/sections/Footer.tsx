import { ArrowUp } from "lucide-react";
import profile from "../../data/profile.json";
import { goToSection } from "../../core/navigate";
import { NAV } from "../nav";
import { Chars } from "../ui";

export function Footer() {
  return (
    <footer className="foot" data-tone="dark">
      <div className="wrap">
        <div className="foot-top">
          <nav className="foot-nav" aria-label="Footer">
            {NAV.map((n) => (
              <button key={n.id} className="roll" onClick={() => goToSection(n.id)}>
                <span data-t={n.label}>{n.label}</span>
              </button>
            ))}
          </nav>
          <button className="to-top" data-magnetic="" onClick={() => goToSection("top")} aria-label="Back to top">
            <ArrowUp size={22} />
          </button>
        </div>

        <p className="foot-mark" aria-hidden="true" data-chars="">
          <span className="ln">
            <Chars text="S.S." />
            <em>
              <Chars text="Reddy" />
            </em>
          </span>
        </p>

        <div className="foot-bottom">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <span>Co-Founder · CTO · COO · CMO</span>
          <span>Designed and built in Bengaluru</span>
        </div>
      </div>
    </footer>
  );
}
