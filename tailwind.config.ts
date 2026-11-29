import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: {
          DEFAULT: "#111315",
          primary: "#111315",
          secondary: "#202326",
          elevated: "#181A1D",
          card: "#17191C",
        },
        foreground: {
          DEFAULT: "#F4F4F0",
          primary: "#F4F4F0",
          secondary: "#A5A7A8",
          muted: "#737577",
        },
        accent: {
          DEFAULT: "#B9FF45",
          hover: "#C7FF66",
          dark: "#91D61C",
          muted: "rgba(185, 255, 69, 0.15)",
        },
        border: {
          DEFAULT: "#333638",
          subtle: "#26292B",
          strong: "#45484B",
          accent: "rgba(185, 255, 69, 0.3)",
        },
      },
      fontFamily: {
        sans: ["'Plus Jakarta Sans'", "system-ui", "-apple-system", "sans-serif"],
        display: ["'Syne'", "'Impact'", "'Arial Black'", "sans-serif"],
      },
      letterSpacing: {
        tightest: "-0.04em",
        tighter: "-0.02em",
        widest: "0.2em",
        ultra: "0.25em",
      },
    },
  },
  plugins: [],
};
export default config;
