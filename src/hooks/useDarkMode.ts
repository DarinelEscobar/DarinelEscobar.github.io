import { useState } from "react";
import { writePreference } from "@/lib/preferences";

export default function useDarkMode() {
  const [isDarkMode, setIsDarkMode] = useState(() => document.documentElement.classList.contains("dark"));

  function toggleDarkMode() {
    const dark = !isDarkMode;
    setIsDarkMode(dark);
    document.documentElement.classList.toggle("dark", dark);
    writePreference("theme", dark ? "dark" : "light");
  }

  return { isDarkMode, toggleDarkMode };
}
