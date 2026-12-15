"use client";

import { Moon, Sun } from "lucide-react";
import { useSyncExternalStore } from "react";

import { Switch } from "@/components/ui/switch";
import { DEFAULT_THEME, THEME_STORAGE_KEY, type Theme } from "@/lib/theme";

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
  return () => observer.disconnect();
}

function getTheme(): Theme {
  return document.documentElement.getAttribute("data-theme") === "light"
    ? "light"
    : "dark";
}

function setTheme(theme: Theme) {
  document.documentElement.setAttribute("data-theme", theme);
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // localStorage is unavailable: the theme still applies until reload.
  }
}

export function ThemeSwitch() {
  const theme = useSyncExternalStore(subscribe, getTheme, () => DEFAULT_THEME);

  return (
    // Colors and thumb position come from CSS (`.theme-switch` in globals.css),
    // keyed on `data-theme`, so the switch is right before React hydrates.
    <div className="theme-switch flex items-center gap-2 text-brand-white">
      <Sun className="size-4" aria-hidden="true" />
      <Switch
        checked={theme === "dark"}
        onCheckedChange={(checked) => setTheme(checked ? "dark" : "light")}
        aria-label="Dark theme"
      />
      <Moon className="size-4" aria-hidden="true" />
    </div>
  );
}
