import { ArrowDown, MapPin } from "lucide-react";
import { useLanguage } from "../i18n/LanguageContext";

export function Hero() {
  const { t } = useLanguage();

  return (
    <section id="top" className="hero">
      <div className="hero-blob hero-blob-1" />
      <div className="hero-blob hero-blob-2" />
      <div className="hero-blob hero-blob-3" />

      <div className="hero-content">
        <div className="glass-pill hero-kicker">{t.hero.kicker}</div>

        <h1 className="hero-title">
          {t.hero.title.split(" ").map((word, i) => (
            <span key={i} className={i === 1 ? "hero-title-accent" : ""}>
              {word}{" "}
            </span>
          ))}
        </h1>

        <p className="hero-subtitle">{t.hero.subtitle}</p>

        <div className="glass-card hero-badge">
          <span className="pulse-dot" />
          {t.hero.badge}
        </div>

        <div className="hero-cta">
          <a href="#projects" className="btn btn-primary">
            {t.hero.ctaPrimary}
          </a>
          <a href="#contact" className="btn btn-ghost">
            {t.hero.ctaSecondary}
          </a>
        </div>

        <div className="hero-location">
          <MapPin size={16} />
          {t.hero.location}
        </div>
      </div>

      <a href="#about" className="scroll-cue" aria-label="Scroll down">
        <ArrowDown size={20} />
      </a>
    </section>
  );
}
