import { NavLink } from "react-router-dom";
import { Moon, Sun } from "lucide-react";
import type { Language } from "@/content/portfolio/types";
import { usePortfolioContent } from "@/lib/portfolioContent";
import LanguageToggle from "./LanguageToggle";
import CurrentTime from "./CurrentTime";

interface HeaderDesktopProps {
  toggleDarkMode: () => void;
  isDarkMode: boolean;
  language: Language;
  setLanguage: (language: Language) => void;
}

export default function HeaderDesktop({ toggleDarkMode, isDarkMode, language, setLanguage }: HeaderDesktopProps) {
  const { resume: { personal_info }, ui } = usePortfolioContent();
  const themeLabel = isDarkMode ? ui.header.lightModeLabel : ui.header.darkModeLabel;
  return (
    <div className="page-frame flex h-16 items-center justify-between gap-6">
      <NavLink to="/" aria-label={personal_info.short_name} className="wordmark">DE.</NavLink>
      <p className="mr-auto hidden font-lat text-sm text-muted-foreground lg:block">
        {personal_info.location} · <CurrentTime locale={ui.locale.time} />
      </p>
      <nav aria-label={ui.header.navigationLabel} className="flex items-center gap-7">
        {ui.header.navigationLinks.map(link => (
          <NavLink key={link.to} to={link.to} end className="nav-item">{link.label}</NavLink>
        ))}
      </nav>
      <div className="flex items-center gap-3 border-l border-border pl-5">
        <LanguageToggle language={language} setLanguage={setLanguage} tooltipLabel={ui.header.languageLabel} />
        <button type="button" aria-label={themeLabel} title={themeLabel} onClick={toggleDarkMode} className="grid size-10 place-items-center">
          {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </div>
    </div>
  );
}
