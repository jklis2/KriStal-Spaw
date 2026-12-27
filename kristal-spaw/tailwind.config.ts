import type { Config } from "tailwindcss";

// Every colour resolves to a CSS variable, so themes and tones are switched in globals.css only.
const token = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

export default {
  darkMode: ["selector", '[data-theme="dark"]'],
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: token("bg"),
        surface: token("surface"),
        ink: token("ink"),
        muted: token("muted"),
        line: token("line"),
        brass: { DEFAULT: token("brass"), ink: token("brass-ink") },
        danger: token("danger"),
        success: token("success"),
      },
      fontFamily: {
        sans: ["var(--font-text)", "system-ui", "sans-serif"],
        display: [
          "var(--font-display)",
          "var(--font-display-ext)",
          "Big Shoulders Display Fallback",
          "Impact",
          "sans-serif",
        ],
      },
      fontSize: {
        mega: ["clamp(5.5rem, min(14vw, 22svh), 15rem)", { lineHeight: "0.86", letterSpacing: "-0.012em" }],
        d1: ["clamp(3.25rem, 7.4vw, 7.5rem)", { lineHeight: "0.92", letterSpacing: "-0.008em" }],
        d2: ["clamp(2.5rem, 4.6vw, 4.5rem)", { lineHeight: "0.98", letterSpacing: "-0.004em" }],
        d3: ["clamp(1.875rem, 2.4vw, 2.5rem)", { lineHeight: "1.05" }],
        d4: ["1.5rem", { lineHeight: "1.15" }],
        lead: ["clamp(1.1875rem, 1.45vw, 1.5rem)", { lineHeight: "1.5" }],
      },
      borderRadius: { profile: "3px" },
      transitionTimingFunction: { gate: "cubic-bezier(0.7, 0, 0.15, 1)" },
      spacing: { section: "clamp(5.5rem, 10vw, 10.5rem)" },
    },
  },
  plugins: [],
} satisfies Config;
