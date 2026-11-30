import React, { useState } from "react";
import HeaderMobile from "./HeaderMobile";
import HeaderDesktop from "./HeaderDesktop";
import useDarkMode from "@/hooks/useDarkMode";
import useMediaQuery from "@/hooks/useMediaQuery";
import useLanguage from "@/hooks/useLanguage";

const Header: React.FC = () => {
  const { isDarkMode, toggleDarkMode } = useDarkMode();
  const { language, setLanguage } = useLanguage();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const isMobile = useMediaQuery("(max-width: 767px)");

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };
  return (
    <header
      className="site-header sticky top-0 z-50 w-full border-b border-border bg-whi pt-[env(safe-area-inset-top)] text-dar"
    >
      {isMobile ? (
        <HeaderMobile
          isMenuOpen={isMenuOpen}
          toggleMenu={toggleMenu}
          toggleDarkMode={toggleDarkMode}
          isDarkMode={isDarkMode}
          language={language}
          setLanguage={setLanguage}
        />
      ) : (
        <HeaderDesktop
          toggleDarkMode={toggleDarkMode}
          isDarkMode={isDarkMode}
          language={language}
          setLanguage={setLanguage}
        />
      )}
    </header>
  );
};

export default Header;
