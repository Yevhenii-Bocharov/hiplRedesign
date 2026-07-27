import { useState, useEffect } from "react";

export type Language = "EN" | "FR";

const LANG_KEY = "hipl-language";

export const getLanguage = (): Language => {
  const saved = localStorage.getItem(LANG_KEY);
  if (saved === "FR" || saved === "EN") {
    return saved;
  }
  return "EN";
};

export const setLanguage = (lang: Language) => {
  localStorage.setItem(LANG_KEY, lang);
  document.documentElement.setAttribute("lang", lang.toLowerCase());
  window.dispatchEvent(new Event("hipl-language-change"));
};

export const useLanguageSettings = () => {
  const [language, setLangState] = useState<Language>(getLanguage);

  useEffect(() => {
    document.documentElement.setAttribute("lang", language.toLowerCase());

    const handleLangChange = () => {
      const current = getLanguage();
      setLangState(current);
      document.documentElement.setAttribute("lang", current.toLowerCase());
    };

    window.addEventListener("hipl-language-change", handleLangChange);
    window.addEventListener("storage", handleLangChange);

    return () => {
      window.removeEventListener("hipl-language-change", handleLangChange);
      window.removeEventListener("storage", handleLangChange);
    };
  }, [language]);

  const toggleLanguage = () => {
    const nextLang: Language = language === "EN" ? "FR" : "EN";
    setLanguage(nextLang);
  };

  return { language, toggleLanguage, setLanguage };
};
