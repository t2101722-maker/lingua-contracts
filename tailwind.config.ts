import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "#F7F3EC",
        "paper-deep": "#EFE7DA",
        ink: "#1B1815",
        "ink-soft": "#4A433B",
        "ink-faint": "#7B7266",
        rule: "#DED4C4",
        accent: "#B4431F",
        "accent-deep": "#93351A",
        "accent-tint": "#F4E2D7",
      },
      fontFamily: {
        sans: [
          "var(--font-sans)",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "Arial",
          "sans-serif",
        ],
        serif: ["var(--font-serif)", "Georgia", "Times New Roman", "serif"],
      },
    },
  },
  plugins: [],
};

export default config;
