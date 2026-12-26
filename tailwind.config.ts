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
        paper: "#FFFFFF",
        "paper-deep": "#FAF9F6",
        ink: "#0B0B0C",
        "ink-soft": "#52525B",
        "ink-faint": "#8A8A8F",
        rule: "#E7E4DE",
        accent: "#C2410C",
        "accent-deep": "#9A3412",
        "accent-tint": "#FFF2EA",
      },
      fontFamily: {
        sans: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "Arial",
          "sans-serif",
        ],
        serif: ["EB Garamond", "Georgia", "Times New Roman", "serif"],
      },
    },
  },
  plugins: [],
};

export default config;
