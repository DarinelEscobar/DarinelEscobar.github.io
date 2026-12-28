import { useRef, useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import useDarkMode from "@/hooks/useDarkMode";
import useLanguage from "@/hooks/useLanguage";
import { useResumeContent, useUiCopy } from "@/lib/portfolioContent";
import LanguageToggle from "./LanguageToggle";

export default function Header() {
  const { isDarkMode, toggleDarkMode } = useDarkMode();
  const { language, setLanguage } = useLanguage();
  const { header } = useUiCopy();
  const { personal_info } = useResumeContent();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuToggle = useRef<HTMLButtonElement>(null);
  const themeLabel = isDarkMode ? header.lightModeLabel : header.darkModeLabel;
  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      className="site-header"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) closeMenu();
      }}
      onKeyDown={(event) => {
        if (menuOpen && event.key === "Escape") {
          closeMenu();
          menuToggle.current?.focus();
        }
      }}
    >
      <div className="shell header-inner">
        <Link to="/" className="wordmark" aria-label={personal_info.short_name} onClick={closeMenu}>
          DE<span>.</span>
        </Link>
        <div className="header-actions">
          <LanguageToggle language={language} setLanguage={setLanguage} tooltipLabel={header.languageLabel} />
          <button
            className="header-icon"
            type="button"
            title={themeLabel}
            aria-label={themeLabel}
            onClick={toggleDarkMode}
          >
            {isDarkMode ? <Sun size={20} /> : <Moon size={19} />}
          </button>
          <button
            ref={menuToggle}
            className="header-icon menu-button"
            type="button"
            aria-controls="navigation"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? header.closeLabel : header.menuLabel}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
        <nav id="navigation" aria-label={header.navigationLabel} className={menuOpen ? "is-open" : ""}>
          {header.navigationLinks.map(({ to, label }) => (
            <NavLink key={to} to={to} end onClick={closeMenu}>{label}</NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
