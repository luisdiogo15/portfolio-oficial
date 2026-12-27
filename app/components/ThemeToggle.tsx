"use client";

import { useEffect, useSyncExternalStore } from "react";
import { tr, type Language } from "../data/language";

type Theme = "claro" | "escuro";
const storageKey = "tema-portefolio";
const eventName = "portfolio-theme-change";
function subscribe(callback: () => void) {
  const media = window.matchMedia("(prefers-color-scheme: dark)");
  media.addEventListener("change", callback);
  window.addEventListener("storage", callback);
  window.addEventListener(eventName, callback);
  return () => {
    media.removeEventListener("change", callback);
    window.removeEventListener("storage", callback);
    window.removeEventListener(eventName, callback);
  };
}
function readTheme(): Theme {
  try {
    const saved = window.localStorage.getItem(storageKey);
    if (saved === "claro" || saved === "escuro") return saved;
  } catch { /* Local storage may be unavailable. */ }
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "escuro" : "claro";
}
const serverTheme = (): Theme => "claro";
export function ThemeToggle({ language }: { language: Language }) {
  const theme = useSyncExternalStore(subscribe, readTheme, serverTheme);
  useEffect(() => {
    document.documentElement.classList.toggle("dark", readTheme() === "escuro");
  }, [theme]);
  function toggle() {
    const next = readTheme() === "escuro" ? "claro" : "escuro";
    try { window.localStorage.setItem(storageKey, next); }
    catch {
      document.documentElement.classList.toggle("dark", next === "escuro");
      return;
    }
    window.dispatchEvent(new Event(eventName));
  }
  return (
    <button className="theme-toggle" type="button" onClick={toggle}
      aria-label={theme === "escuro" ? tr(language, "Ativar tema claro", "Switch to light theme") : tr(language, "Ativar tema escuro", "Switch to dark theme")}
      title={theme === "escuro" ? tr(language, "Ativar tema claro", "Switch to light theme") : tr(language, "Ativar tema escuro", "Switch to dark theme")}>
      <span aria-hidden="true">{theme === "escuro" ? "☀" : "☾"}</span>
    </button>
  );
}
