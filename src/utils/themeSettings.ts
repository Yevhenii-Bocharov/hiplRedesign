import { useState, useEffect } from "react";

export type ThemeMode = "dark" | "light";

const THEME_KEY = "hipl-theme-mode";

export const getTheme = (): ThemeMode => {
  const saved = localStorage.getItem(THEME_KEY);
  if (saved === "light" || saved === "dark") {
    return saved;
  }
  return "dark"; // Default fallback theme
};

export const setTheme = (theme: ThemeMode) => {
  localStorage.setItem(THEME_KEY, theme);
  document.documentElement.setAttribute("data-theme", theme);
  window.dispatchEvent(new Event("hipl-theme-change"));
};

export const useThemeSettings = () => {
  const [theme, setCustomTheme] = useState<ThemeMode>(getTheme);

  useEffect(() => {
    // Initial sync to <html> attribute
    document.documentElement.setAttribute("data-theme", theme);

    const handleThemeChange = () => {
      const current = getTheme();
      setCustomTheme(current);
      document.documentElement.setAttribute("data-theme", current);
    };

    window.addEventListener("hipl-theme-change", handleThemeChange);
    window.addEventListener("storage", handleThemeChange);

    return () => {
      window.removeEventListener("hipl-theme-change", handleThemeChange);
      window.removeEventListener("storage", handleThemeChange);
    };
  }, [theme]);

  const toggleTheme = () => {
    const nextTheme: ThemeMode = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
  };

  return { theme, toggleTheme, setTheme };
};
