import { useLanguage } from "../i18n/LanguageContext";

export function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <p>
        © {year} Charaf Essayah. {t.footer.rights}
      </p>
      <p className="muted">{t.footer.madeWith}</p>
    </footer>
  );
}
