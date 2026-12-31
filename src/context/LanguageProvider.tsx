import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { readPreference, writePreference } from "@/lib/preferences";
import type { Language } from "@/content/portfolio/types";

export interface LanguageContextValue {
  language: Language;
  setLanguage: (language: Language) => void;
  toggleLanguage: () => void;
  isEnglish: boolean;
  isSpanish: boolean;
}

const LANGUAGE_STORAGE_KEY = "language";

const LanguageContext = createContext<LanguageContextValue | null>(null);

function getInitialLanguage(): Language {
  if (typeof window === "undefined") {
    return "en";
  }

  const storedLanguage = readPreference(LANGUAGE_STORAGE_KEY);
  return storedLanguage === "es" ? "es" : "en";
}

export const LanguageProvider: React.FC<React.PropsWithChildren> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(getInitialLanguage);

  useEffect(() => {
    document.documentElement.lang = language;
    writePreference(LANGUAGE_STORAGE_KEY, language);
  }, [language]);

  const value = useMemo<LanguageContextValue>(
    () => ({
      language,
      setLanguage: setLanguageState,
      toggleLanguage: () => {
        setLanguageState((currentLanguage) => (currentLanguage === "en" ? "es" : "en"));
      },
      isEnglish: language === "en",
      isSpanish: language === "es",
    }),
    [language]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export function useLanguageContext(): LanguageContextValue {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider.");
  }

  return context;
}
