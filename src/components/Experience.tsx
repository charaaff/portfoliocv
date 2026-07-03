import { useLanguage } from "../i18n/LanguageContext";
import { Reveal } from "./Reveal";

export function Experience() {
  const { t } = useLanguage();

  return (
    <section id="experience" className="section">
      <Reveal>
        <span className="section-kicker">03</span>
        <h2 className="section-title">{t.experience.title}</h2>
        <p className="section-subtitle">{t.experience.subtitle}</p>
      </Reveal>

      <div className="timeline">
        {t.experience.items.map((item, i) => (
          <Reveal key={item.role} delay={i * 90} className="timeline-item">
            <div className="timeline-marker" />
            <div className="glass-card timeline-card">
              <div className="timeline-header">
                <div>
                  <h3>{item.role}</h3>
                  <p className="timeline-company">
                    {item.company} — {item.location}
                  </p>
                </div>
                <span className="glass-pill timeline-date">{item.date}</span>
              </div>
              <ul className="timeline-points">
                {item.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
