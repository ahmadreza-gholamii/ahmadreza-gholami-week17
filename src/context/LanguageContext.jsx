import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { translations } from "../i18n/translations";

const LanguageContext = createContext(null);

// eslint-disable-next-line react/prop-types
export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() =>
    localStorage.getItem("language") === "fa" ? "fa" : "en",
  );

  const numberFormatter = useMemo(
    () =>
      new Intl.NumberFormat(language === "fa" ? "fa-IR" : "en-US"),
    [language],
  );
  const formatNumber = useCallback(
    (value) => numberFormatter.format(value),
    [numberFormatter],
  );
  const t = useCallback(
    (key, values = {}) => {
      const message = translations[language][key] ?? translations.en[key] ?? key;

      return message.replace(/\{(\w+)\}/g, (_, name) => {
        const value = values[name];
        return typeof value === "number"
          ? formatNumber(value)
          : String(value ?? "");
      });
    },
    [formatNumber, language],
  );

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === "fa" ? "rtl" : "ltr";
    document.title = t("meta.title");
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", t("meta.description"));
    localStorage.setItem("language", language);
  }, [language, t]);

  const value = useMemo(
    () => ({ language, setLanguage, t, formatNumber }),
    [formatNumber, language, t],
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used inside LanguageProvider");
  }
  return context;
}
