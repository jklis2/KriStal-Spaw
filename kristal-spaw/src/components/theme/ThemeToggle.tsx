"use client";

import { useSyncExternalStore } from "react";
import { PiMoonFill, PiSunFill } from "react-icons/pi";
import { DEFAULT_THEME, getTheme, setTheme, subscribeToTheme } from "@/lib/theme";

export default function ThemeToggle() {
  const theme = useSyncExternalStore(subscribeToTheme, getTheme, () => DEFAULT_THEME);
  const isDark = theme === "dark";

  // The knob position and icon follow the data-theme attribute, so they are right before hydration.
  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label="Ciemny motyw"
      title={isDark ? "Włącz jasny motyw" : "Włącz ciemny motyw"}
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="group relative flex h-11 w-[4.25rem] shrink-0 items-center"
    >
      <span className="absolute inset-x-0 top-1/2 h-8 -translate-y-1/2 rounded-profile border border-ink/50 transition-colors group-hover:border-ink" />
      <span className="absolute left-1 flex h-6 w-[1.875rem] items-center justify-center rounded-[2px] bg-ink text-sm text-bg transition-transform duration-500 ease-gate dark:translate-x-[1.875rem] dark:bg-brass dark:text-brass-ink">
        <PiSunFill className="dark:hidden" aria-hidden="true" />
        <PiMoonFill className="hidden dark:block" aria-hidden="true" />
      </span>
    </button>
  );
}
