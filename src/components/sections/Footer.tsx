import { ArrowUp, ArrowUpRight } from "lucide-react";
import profile from "../../data/profile.json";
import { goToSection } from "../../core/navigate";
import { NAV_ITEMS } from "../../core/navItems";

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div>
            <p className="footer-name">{profile.name}</p>
            <p className="footer-role">{profile.title}</p>
          </div>
          <button className="btn btn-primary" onClick={() => goToSection("contact")}>
            Start a conversation <ArrowUpRight size={18} />
          </button>
        </div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} {profile.name}. Bengaluru, India.
          </span>
          <ul className="footer-links">
            {NAV_ITEMS.map((n) => (
              <li key={n.id}>
                <a
                  href={`#${n.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    goToSection(n.id);
                  }}
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
          <button className="to-top" onClick={() => goToSection("top")}>
            Back to top
            <span>
              <ArrowUp size={18} />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}
