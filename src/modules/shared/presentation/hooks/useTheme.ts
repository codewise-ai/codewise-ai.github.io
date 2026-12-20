import { useCallback, useEffect, useState } from "react";

export type ColorTheme = "dark" | "light";

const STORAGE_KEY = "cw-theme";

function applyTheme(theme: ColorTheme) {
  document.documentElement.setAttribute("data-theme", theme);
}

export function useTheme() {
  const [theme, setTheme] = useState<ColorTheme>("dark");

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    const next: ColorTheme = stored === "light" ? "light" : "dark";
    setTheme(next);
    applyTheme(next);
  }, []);

  const toggle = useCallback(() => {
    setTheme((previous) => {
      const next: ColorTheme = previous === "dark" ? "light" : "dark";
      applyTheme(next);
      try {
        window.localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // Storage can be unavailable in private contexts; the toggle still works.
      }
      return next;
    });
  }, []);

  return { theme, toggle };
}
