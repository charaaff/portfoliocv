import { BarChart3, Cloud, Code2, Database, Wrench, Workflow } from "lucide-react";
import { useLanguage } from "../i18n/LanguageContext";
import { skillGroups } from "../data/content";
import { Reveal } from "./Reveal";

const icons: Record<string, React.ComponentType<{ size?: number }>> = {
  databi: BarChart3,
  etl: Workflow,
  db: Database,
  dev: Code2,
  cloud: Cloud,
  tools: Wrench,
};

export function Skills() {
  const { t } = useLanguage();

  return (
    <section id="skills" className="section">
      <Reveal>
        <span className="section-kicker">02</span>
        <h2 className="section-title">{t.skills.title}</h2>
        <p className="section-subtitle">{t.skills.subtitle}</p>
      </Reveal>

      <div className="skills-grid">
        {skillGroups.map((group, i) => {
          const Icon = icons[group.key];
          return (
            <Reveal key={group.key} delay={i * 70}>
              <div className="glass-card skill-card">
                <div className="skill-card-icon">
                  <Icon size={20} />
                </div>
                <h3>{t.skills.categories[group.key as keyof typeof t.skills.categories]}</h3>
                <div className="chip-row">
                  {group.items.map((item) => (
                    <span className="chip" key={item}>
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>

      <div className="skills-footer">
        <Reveal delay={100}>
          <div className="glass-card lang-card">
            <h3>{t.skills.languages}</h3>
            <ul>
              {t.skills.langList.map((l) => (
                <li key={l.name}>
                  <span>{l.name}</span>
                  <span className="muted">{l.level}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
        <Reveal delay={160}>
          <div className="glass-card lang-card">
            <h3>{t.skills.soft}</h3>
            <div className="chip-row">
              {t.skills.softList.map((s) => (
                <span className="chip chip-accent" key={s}>
                  {s}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
