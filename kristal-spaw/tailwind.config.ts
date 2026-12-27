import type { Config } from "tailwindcss";

// Every colour resolves to a CSS variable, so themes and tones are switched in globals.css only.
const token = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

export default {
  darkMode: ["selector", '[data-theme="dark"]'],
  safelist: ["btn-primary", "btn-secondary"],
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: token("bg"),
        surface: token("surface"),
        ink: token("ink"),
        muted: token("muted"),
        line: token("line"),
        brass: { DEFAULT: token("brass"), on: token("on-brass") },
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
        d0: ["clamp(4rem, 11vw, 13rem)", { lineHeight: "0.88", letterSpacing: "-0.012em" }],
        d1: ["clamp(3.25rem, 8vw, 9.5rem)", { lineHeight: "0.9", letterSpacing: "-0.01em" }],
        d2: ["clamp(2.625rem, 4.6vw, 5.25rem)", { lineHeight: "0.95", letterSpacing: "-0.006em" }],
        d3: ["clamp(1.375rem, 1.75vw, 1.875rem)", { lineHeight: "1.2" }],
        d4: ["1.1875rem", { lineHeight: "1.3" }],
        lead: ["clamp(1.125rem, 1.35vw, 1.4375rem)", { lineHeight: "1.5" }],
        statement: ["clamp(1.375rem, 2.15vw, 2.375rem)", { lineHeight: "1.36", letterSpacing: "-0.012em" }],
      },
      borderRadius: { profile: "2px" },
      transitionTimingFunction: { gate: "cubic-bezier(0.7, 0, 0.15, 1)", soft: "cubic-bezier(0.2, 0.7, 0.2, 1)" },
      spacing: { section: "clamp(6rem, 11vw, 13rem)" },
    },
  },
  plugins: [],
} satisfies Config;
