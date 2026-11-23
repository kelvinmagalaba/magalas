"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { UI_COPY, type Lang } from "@/lib/i18n";

type LanguageContextValue = {
  lang: Lang;
  setLang: (next: Lang) => void;
  t: (typeof UI_COPY)[Lang];
};

const LanguageContext = createContext<LanguageContextValue>({
  lang: "en",
  setLang: () => {},
  t: UI_COPY.en,
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("magalas_lang");
      if (saved === "sw" || saved === "en") {
        setLangState(saved);
        document.documentElement.lang = saved;
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    document.documentElement.lang = next;
    try {
      window.localStorage.setItem("magalas_lang", next);
    } catch {
      // ignore
    }
  }, []);

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: UI_COPY[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}

export function LanguageToggle({ dark = true }: { dark?: boolean }) {
  const { lang, setLang } = useLanguage();
  return (
    <div
      className={`lang-toggle${dark ? " lang-toggle--dark" : ""}`}
      role="group"
      aria-label="Language switcher"
    >
      <button
        type="button"
        className={lang === "en" ? "is-active" : undefined}
        aria-pressed={lang === "en"}
        onClick={() => setLang("en")}
      >
        EN
      </button>
      <span className="lang-toggle__sep" aria-hidden="true">
        |
      </span>
      <button
        type="button"
        className={lang === "sw" ? "is-active" : undefined}
        aria-pressed={lang === "sw"}
        onClick={() => setLang("sw")}
      >
        SW
      </button>
    </div>
  );
}
