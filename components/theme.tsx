"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

export type Theme = "light" | "dark";

const STORAGE_KEY = "jollyd-theme";

interface ThemeContextValue {
  theme: Theme;
  setTheme: (value: Theme) => void;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: "light",
  setTheme: () => {},
  toggleTheme: () => {},
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<Theme>("light");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "light" || saved === "dark") {
        setThemeState(saved);
        document.documentElement.setAttribute("data-theme", saved);
        return;
      }
    } catch {
      // Ignore storage access errors.
    }
    document.documentElement.setAttribute("data-theme", "light");
  }, []);

  const setTheme = (value: Theme) => {
    setThemeState(value);
    document.documentElement.setAttribute("data-theme", value);
    try {
      window.localStorage.setItem(STORAGE_KEY, value);
    } catch {
      // Ignore storage write errors.
    }
  };

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}

export function ThemeToggle({ showLabel = false, vi = false }: { showLabel?: boolean; vi?: boolean }) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";
  const label = isDark
    ? vi
      ? "Chuyển sang giao diện sáng"
      : "Switch to light mode"
    : vi
      ? "Chuyển sang giao diện tối"
      : "Switch to dark mode";

  return (
    <button
      type="button"
      className={showLabel ? "theme-toggle theme-toggle-labeled" : "theme-toggle"}
      onClick={toggleTheme}
      aria-label={label}
      title={label}
    >
      {isDark ? <Sun size={15} aria-hidden="true" /> : <Moon size={15} aria-hidden="true" />}
      {showLabel && (
        <span>
          {isDark
            ? vi
              ? "Giao diện sáng"
              : "Light mode"
            : vi
              ? "Giao diện tối"
              : "Dark mode"}
        </span>
      )}
    </button>
  );
}
