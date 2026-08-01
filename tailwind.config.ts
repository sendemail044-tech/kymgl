import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          50: "#eef2f7",
          100: "#d6e0eb",
          200: "#adc2d8",
          300: "#7f9fc0",
          400: "#4d739e",
          500: "#2f5580",
          600: "#1f3f66",
          700: "#162d4c",
          800: "#0f2039",
          900: "#0a1626",
          950: "#060e19",
        },
        teal: {
          50: "#eefbfa",
          100: "#d3f4f1",
          200: "#a7e9e3",
          300: "#71d7ce",
          400: "#3fbdb2",
          500: "#219e95",
          600: "#187f79",
          700: "#166762",
          800: "#15524f",
          900: "#144542",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-sora)", "system-ui", "sans-serif"],
      },
      maxWidth: {
        "8xl": "90rem",
      },
      boxShadow: {
        card: "0 1px 2px 0 rgba(10, 22, 38, 0.06), 0 1px 3px 0 rgba(10, 22, 38, 0.08)",
        "card-hover": "0 4px 12px 0 rgba(10, 22, 38, 0.10), 0 2px 4px 0 rgba(10, 22, 38, 0.08)",
      },
    },
  },
  plugins: [],
};

export default config;
