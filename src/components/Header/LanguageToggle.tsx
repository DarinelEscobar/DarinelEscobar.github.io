import type { Language } from "@/content/portfolio/types";

interface LanguageToggleProps {
  language: Language;
  setLanguage: (language: Language) => void;
  tooltipLabel: string;
}

export default function LanguageToggle({ language, setLanguage, tooltipLabel }: LanguageToggleProps) {
  const nextLanguage = language === "en" ? "es" : "en";
  const label = `${tooltipLabel} ${nextLanguage === "es" ? "Español" : "English"}`;

  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={() => setLanguage(nextLanguage)}
      className="language-toggle"
    >
      <span className={language === "es" ? "current" : ""}>ES</span>
      <span aria-hidden="true">/</span>
      <span className={language === "en" ? "current" : ""}>EN</span>
    </button>
  );
}
