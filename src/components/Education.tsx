import { GraduationCap } from "lucide-react";
import { useLanguage } from "../i18n/LanguageContext";
import { Reveal } from "./Reveal";

export function Education() {
  const { t } = useLanguage();

  return (
    <section id="education" className="section">
      <Reveal>
        <span className="section-kicker">05</span>
        <h2 className="section-title">{t.education.title}</h2>
      </Reveal>

      <div className="education-grid">
        {t.education.items.map((item, i) => (
          <Reveal key={item.degree} delay={i * 90}>
            <div className="glass-card education-card">
              <div className="education-icon">
                <GraduationCap size={20} />
              </div>
              <div>
                <h3>{item.degree}</h3>
                <p className="muted">{item.school}</p>
              </div>
              <span className="glass-pill education-date">{item.date}</span>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
