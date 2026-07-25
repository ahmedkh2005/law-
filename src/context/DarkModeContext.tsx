"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

interface DarkModeContextType {
  isDark: boolean;
  toggleDark: () => void;
  mounted: boolean;
}

const DarkModeContext = createContext<DarkModeContextType | undefined>(undefined);

export const DarkModeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isDark, setIsDark] = useState(false);
  const [mounted, setMounted] = useState(false);

  const applyTheme = (dark: boolean) => {
    const html = document.documentElement;
    const body = document.body;
    
    if (dark) {
      html.classList.add("dark");
      body.classList.add("dark");
      // Apply dark CSS variables directly on body as well for Bootstrap overrides
      body.style.setProperty("--bs-body-bg", "#080807");
      body.style.setProperty("--bs-body-color", "#fbf9f4");
      body.style.backgroundColor = "#080807";
      body.style.color = "#fbf9f4";
    } else {
      html.classList.remove("dark");
      body.classList.remove("dark");
      body.style.setProperty("--bs-body-bg", "#fbf9f4");
      body.style.setProperty("--bs-body-color", "#1c1a17");
      body.style.backgroundColor = "#fbf9f4";
      body.style.color = "#1c1a17";
    }
  };

  useEffect(() => {
    // Read saved preference on mount
    const saved = localStorage.getItem("theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const shouldBeDark = saved ? saved === "dark" : prefersDark;

    setIsDark(shouldBeDark);
    applyTheme(shouldBeDark);
    setMounted(true);
  }, []);

  const toggleDark = () => {
    setIsDark((prev) => {
      const next = !prev;
      localStorage.setItem("theme", next ? "dark" : "light");
      applyTheme(next);
      return next;
    });
  };

  return (
    <DarkModeContext.Provider value={{ isDark, toggleDark, mounted }}>
      {children}
    </DarkModeContext.Provider>
  );
};

export const useDarkMode = () => {
  const context = useContext(DarkModeContext);
  if (!context) {
    throw new Error("useDarkMode must be used within a DarkModeProvider");
  }
  return context;
};
