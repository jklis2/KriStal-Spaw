export type Theme = "light" | "dark";

export const THEME_KEY = "theme";
export const DEFAULT_THEME: Theme = "light";

/** Runs in <head> before first paint, so the stored theme never flashes. */
export const themeInitScript = `(function(){var t;try{t=localStorage.getItem("${THEME_KEY}")}catch(e){}document.documentElement.dataset.theme=t==="dark"?"dark":"${DEFAULT_THEME}"})()`;

const listeners = new Set<() => void>();

export function getTheme(): Theme {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  listeners.forEach((notify) => notify());
}

export function setTheme(theme: Theme) {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Storage can be blocked; the theme still applies to the current page.
  }

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reducedMotion || !document.startViewTransition) {
    applyTheme(theme);
  } else {
    document.startViewTransition(() => applyTheme(theme));
  }
}

export function subscribeToTheme(notify: () => void) {
  const syncTabs = (event: StorageEvent) => {
    if (event.key === THEME_KEY) applyTheme(event.newValue === "dark" ? "dark" : DEFAULT_THEME);
  };
  listeners.add(notify);
  window.addEventListener("storage", syncTabs);
  return () => {
    listeners.delete(notify);
    window.removeEventListener("storage", syncTabs);
  };
}
