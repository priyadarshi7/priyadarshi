import { useCallback, useEffect, useState } from "react";

type Theme = "light" | "dark";
const current = (): Theme => (document.documentElement.dataset.theme === "light" ? "light" : "dark");

/** Reads the theme set by the inline script in index.html; toggling saves it and fades colours. */
export function useTheme(): [Theme, () => void] {
  const [theme, setTheme] = useState<Theme>(current);

  useEffect(() => {
    const sync = () => setTheme(current());
    window.addEventListener("themechange", sync);
    return () => window.removeEventListener("themechange", sync);
  }, []);

  const toggle = useCallback(() => {
    const root = document.documentElement;
    const next: Theme = current() === "dark" ? "light" : "dark";
    root.classList.add("theme-fade");
    root.dataset.theme = next;
    window.setTimeout(() => root.classList.remove("theme-fade"), 400);
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* storage unavailable */
    }
    window.dispatchEvent(new Event("themechange"));
  }, []);

  return [theme, toggle];
}
