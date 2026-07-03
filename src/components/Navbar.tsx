import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { useLanguage } from "../i18n/LanguageContext";

const sections = ["about", "skills", "experience", "projects", "education", "contact"] as const;

export function Navbar() {
  const { t, lang, toggle } = useLanguage();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`navbar ${scrolled ? "navbar-scrolled" : ""}`}>
      <div className="navbar-inner">
        <a href="#top" className="navbar-brand">
          Charaf<span className="dot">.</span>
        </a>

        <nav className={`navbar-links ${open ? "navbar-links-open" : ""}`}>
          {sections.map((s) => (
            <a key={s} href={`#${s}`} onClick={() => setOpen(false)}>
              {t.nav[s]}
            </a>
          ))}
        </nav>

        <div className="navbar-actions">
          <button className="lang-toggle" onClick={toggle} aria-label="Toggle language">
            <span className={lang === "fr" ? "lang-active" : ""}>FR</span>
            <span className="lang-sep">/</span>
            <span className={lang === "en" ? "lang-active" : ""}>EN</span>
          </button>
          <button className="burger" onClick={() => setOpen((v) => !v)} aria-label="Toggle menu">
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
    </header>
  );
}
