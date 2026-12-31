import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { ui } from "./ui";

const STORAGE_KEY = "lang";
const LangContext = createContext(null);

// saved choice first, then the browser language, default English
const detect = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "en" || saved === "id") return saved;
  } catch {}
  return navigator.language?.toLowerCase().startsWith("id") ? "id" : "en";
};

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(detect);

  // keep <html lang>, the tab title and the meta description in sync
  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = ui[lang]["meta.title"];
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", ui[lang]["meta.description"]);
  }, [lang]);

  const setLanguage = useCallback((next) => {
    setLang(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {}
  }, []);

  const value = useMemo(
    () => ({
      lang,
      setLanguage,
      // t("key") → UI string; t("key", { n: 3 }) fills {n}
      t: (key, vars) => {
        let str = ui[lang][key] ?? ui.en[key] ?? key;
        if (vars) {
          Object.entries(vars).forEach(([k, v]) => {
            str = str.replace(`{${k}}`, v);
          });
        }
        return str;
      },
      // tr(value) → picks the right language from a { en, id } object (or passes strings through)
      tr: (v) => (v == null || typeof v === "string" ? v : (v[lang] ?? v.en)),
    }),
    [lang, setLanguage],
  );

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export const useLang = () => useContext(LangContext);
