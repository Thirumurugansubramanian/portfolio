import { useEffect, useState } from "react";
import "./nav.css";

const LINKS = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`nav ${scrolled ? "nav--scrolled" : ""}`}>
      <div className="nav-inner">
        <a href="#top" className="nav-brand mono">
          TS<span className="nav-brand-dot">.</span>
        </a>

        <nav className="nav-links">
          {LINKS.map((l, i) => (
            <a key={l.href} href={l.href} className="mono">
              <span className="nav-links-idx">{String(i + 1).padStart(2, "0")}</span>
              {l.label}
            </a>
          ))}
        </nav>

        <a href="#contact" className="btn primary nav-cta">
          Get in touch
        </a>

        <button className={`nav-burger ${open ? "is-open" : ""}`} onClick={() => setOpen((v) => !v)} aria-label="Toggle menu">
          <span />
          <span />
        </button>
      </div>

      {open && (
        <div className="nav-mobile">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className="mono" onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
