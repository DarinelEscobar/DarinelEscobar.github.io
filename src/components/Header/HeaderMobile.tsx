import { useEffect, useRef } from "react";
import { NavLink } from "react-router-dom";
import { ArrowUpRight, X } from "lucide-react";
import type { Language } from "@/content/portfolio/types";
import { usePortfolioContent } from "@/lib/portfolioContent";
import CurrentTime from "./CurrentTime";
import LanguageToggle from "./LanguageToggle";

interface HeaderMobileProps {
  isMenuOpen: boolean;
  toggleMenu: () => void;
  toggleDarkMode: () => void;
  isDarkMode: boolean;
  language: Language;
  setLanguage: (language: Language) => void;
}

export default function HeaderMobile({ isMenuOpen, toggleMenu, toggleDarkMode, isDarkMode, language, setLanguage }: HeaderMobileProps) {
  const { resume: { personal_info }, ui } = usePortfolioContent();
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!isMenuOpen || !dialog) return;
    const previousOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    dialog.showModal();
    return () => {
      dialog.close();
      document.documentElement.style.overflow = previousOverflow;
    };
  }, [isMenuOpen]);

  return (
    <div className="page-frame flex h-14 items-center justify-between">
      <NavLink to="/" aria-label={personal_info.short_name} className="wordmark">DE.</NavLink>
      <button type="button" onClick={toggleMenu} aria-expanded={isMenuOpen} aria-controls="mobile-navigation" className="nav-item">{ui.header.menuLabel}</button>
      <dialog id="mobile-navigation" ref={dialogRef} aria-label={ui.header.navigationLabel}
        className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none bg-whi text-dar"
        onCancel={event => { event.preventDefault(); toggleMenu(); }}>
        <div className="page-frame flex min-h-full flex-col pb-8">
          <div className="flex h-14 items-center justify-between border-b border-border">
            <span className="wordmark">DE.</span>
            <button type="button" onClick={toggleMenu} className="nav-item gap-2">{ui.header.closeLabel} <X size={17} /></button>
          </div>
          <nav aria-label={ui.header.navigationLabel} className="my-7">
            {ui.header.navigationLinks.map(link => (
              <NavLink key={link.to} end to={link.to} onClick={toggleMenu} className="flex items-center justify-between border-b border-border py-4 font-cor text-4xl">
                {link.label}<ArrowUpRight size={22} />
              </NavLink>
            ))}
          </nav>
          <div className="mt-auto font-lat">
            <p className="font-bold">{personal_info.short_name} · {personal_info.rol}</p>
            <p className="mt-1 text-sm">{personal_info.location} · <CurrentTime locale={ui.locale.time} /></p>
            <div className="mt-3 flex items-center gap-4">
              <LanguageToggle language={language} setLanguage={setLanguage} tooltipLabel={ui.header.languageLabel} />
              <button type="button" className="text-action" onClick={toggleDarkMode}>{isDarkMode ? ui.header.lightModeLabel : ui.header.darkModeLabel}</button>
            </div>
          </div>
        </div>
      </dialog>
    </div>
  );
}
