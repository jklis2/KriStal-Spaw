"use client";

import { useSyncExternalStore } from "react";
import { PiMoon, PiSun } from "react-icons/pi";
import { DEFAULT_THEME, getTheme, setTheme, subscribeToTheme } from "@/lib/theme";

export default function ThemeToggle() {
  const theme = useSyncExternalStore(subscribeToTheme, getTheme, () => DEFAULT_THEME);
  const isDark = theme === "dark";

  // The icon follows the data-theme attribute, so it is right before hydration.
  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label="Ciemny motyw"
      title={isDark ? "Włącz jasny motyw" : "Włącz ciemny motyw"}
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="-mx-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-profile text-xl transition-colors hover:text-brass"
    >
      <PiMoon className="dark:hidden" aria-hidden="true" />
      <PiSun className="hidden dark:block" aria-hidden="true" />
    </button>
  );
}
