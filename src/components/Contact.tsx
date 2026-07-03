import { useState, type FormEvent } from "react";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { useLanguage } from "../i18n/LanguageContext";
import { contactInfo } from "../data/content";
import { Reveal } from "./Reveal";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";

export function Contact() {
  const { t } = useLanguage();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Contact portfolio — ${name || "—"}`);
    const body = encodeURIComponent(`${message}\n\n${email}`);
    window.location.href = `mailto:${contactInfo.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="section">
      <Reveal>
        <span className="section-kicker">06</span>
        <h2 className="section-title">{t.contact.title}</h2>
        <p className="section-subtitle">{t.contact.subtitle}</p>
      </Reveal>

      <div className="contact-grid">
        <Reveal delay={80}>
          <div className="contact-info">
            <a className="glass-card contact-row" href={`mailto:${contactInfo.email}`}>
              <Mail size={18} />
              <div>
                <span className="muted">{t.contact.emailLabel}</span>
                <p>{contactInfo.email}</p>
              </div>
            </a>
            <a className="glass-card contact-row" href={`tel:${contactInfo.phone.replace(/\s/g, "")}`}>
              <Phone size={18} />
              <div>
                <span className="muted">{t.contact.phoneLabel}</span>
                <p>{contactInfo.phone}</p>
              </div>
            </a>
            <div className="glass-card contact-row">
              <MapPin size={18} />
              <div>
                <span className="muted">{t.contact.locationLabel}</span>
                <p>{contactInfo.location}</p>
              </div>
            </div>
            <div className="contact-socials">
              <a
                className="btn btn-ghost"
                href={contactInfo.linkedin}
                target="_blank"
                rel="noreferrer"
              >
                <LinkedinIcon size={16} /> LinkedIn
              </a>
              <a
                className="btn btn-ghost"
                href={contactInfo.github}
                target="_blank"
                rel="noreferrer"
              >
                <GithubIcon size={16} /> GitHub
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal delay={160}>
          <form className="glass-card contact-form" onSubmit={handleSubmit}>
            <label>
              {t.contact.form.name}
              <input value={name} onChange={(e) => setName(e.target.value)} required />
            </label>
            <label>
              {t.contact.form.email}
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </label>
            <label>
              {t.contact.form.message}
              <textarea
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
              />
            </label>
            <button type="submit" className="btn btn-primary">
              <Send size={16} /> {t.contact.form.send}
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
