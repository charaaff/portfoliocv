import { ExternalLink } from "lucide-react";
import { useLanguage } from "../i18n/LanguageContext";
import { Reveal } from "./Reveal";
import { DiscordIcon, GithubIcon } from "./BrandIcons";

export function Projects() {
  const { t } = useLanguage();

  return (
    <section id="projects" className="section">
      <Reveal>
        <span className="section-kicker">04</span>
        <h2 className="section-title">{t.projects.title}</h2>
        <p className="section-subtitle">{t.projects.subtitle}</p>
      </Reveal>

      <div className="projects-grid">
        {t.projects.items.map((p, i) => (
          <Reveal key={p.title} delay={i * 90}>
            <div className="glass-card project-card">
              <div className="project-tag">{p.tag}</div>
              <h3>{p.title}</h3>
              <p className="project-desc">{p.description}</p>
              <div className="chip-row">
                {p.tech.map((tech) => (
                  <span className="chip" key={tech}>
                    {tech}
                  </span>
                ))}
              </div>
              {p.link || p.discord ? (
                <div className="project-links">
                  {p.link && (
                    <a href={p.link} target="_blank" rel="noreferrer" className="project-link">
                      <GithubIcon size={16} />
                      GitHub
                      <ExternalLink size={13} />
                    </a>
                  )}
                  {p.discord && (
                    <a href={p.discord} target="_blank" rel="noreferrer" className="project-link">
                      <DiscordIcon size={16} />
                      Discord
                      <ExternalLink size={13} />
                    </a>
                  )}
                </div>
              ) : (
                <span className="project-link project-link-disabled">{t.projects.confidential}</span>
              )}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
