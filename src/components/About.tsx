import { useLanguage } from "../i18n/LanguageContext";
import { Reveal } from "./Reveal";

export function About() {
  const { t } = useLanguage();
  const { stats } = t.about;

  return (
    <section id="about" className="section">
      <Reveal>
        <span className="section-kicker">01</span>
        <h2 className="section-title">{t.about.title}</h2>
      </Reveal>

      <div className="about-grid">
        <Reveal delay={80} className="about-text">
          <p>{t.about.text1}</p>
          <p>{t.about.text2}</p>
          <p>{t.about.text3}</p>
        </Reveal>

        <Reveal delay={160}>
          <div className="stats-stack">
            <div className="glass-card stat-card">
              <div className="stat-value">{stats.experience}</div>
              <div className="stat-label">{stats.experienceLabel}</div>
            </div>
            <div className="glass-card stat-card">
              <div className="stat-value">{stats.dashboards}</div>
              <div className="stat-label">{stats.dashboardsLabel}</div>
            </div>
            <div className="glass-card stat-card">
              <div className="stat-value">{stats.graduation}</div>
              <div className="stat-label">{stats.graduationLabel}</div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
