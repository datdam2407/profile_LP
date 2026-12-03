"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export type Lang = "en" | "vi";

const STORAGE_KEY = "jollyd-lang";

interface LanguageContextValue {
  lang: Lang;
  setLang: (value: Lang) => void;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: "en",
  setLang: () => {},
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "en" || saved === "vi") {
        setLangState(saved);
        document.documentElement.lang = saved;
        return;
      }
    } catch {
      // Ignore storage access errors in restricted browsing contexts.
    }
    document.documentElement.lang = "en";
  }, []);

  const setLang = (value: Lang) => {
    setLangState(value);
    document.documentElement.lang = value;
    try {
      window.localStorage.setItem(STORAGE_KEY, value);
    } catch {
      // Ignore storage write errors.
    }
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}

export function LanguageSwitch() {
  const { lang, setLang } = useLanguage();

  return (
    <div className="language-switch" role="group" aria-label="Select language">
      <button
        type="button"
        className={lang === "en" ? "active" : ""}
        aria-pressed={lang === "en"}
        onClick={() => setLang("en")}
      >
        EN
      </button>
      <span aria-hidden="true">/</span>
      <button
        type="button"
        className={lang === "vi" ? "active" : ""}
        aria-pressed={lang === "vi"}
        onClick={() => setLang("vi")}
      >
        VI
      </button>
    </div>
  );
}
