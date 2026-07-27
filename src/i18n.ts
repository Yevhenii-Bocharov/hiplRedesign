import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

const resources = {
  en: {
    translation: {
      nav: {
        home: "Home",
        services: "Services",
        portfolio: "Portfolio",
        contact: "Contact",
      },
      // Add other general translations here
    },
  },
  fr: {
    translation: {
      nav: {
        home: "Accueil",
        services: "Services",
        portfolio: "Portfolio",
        contact: "Contact",
      },
    },
  },
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: "en",
    interpolation: {
      escapeValue: false, // React already safe from XSS
    },
    detection: {
      order: ["localStorage", "navigator"],
      caches: ["localStorage"],
      lookupLocalStorage: "hipl-language",
    },
  });

export default i18n;
