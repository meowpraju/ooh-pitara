import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#16130b",
        surface: "#16130b",
        "surface-dim": "#16130b",
        "surface-bright": "#3d392f",
        "surface-container-lowest": "#110e07",
        "surface-container-low": "#1e1b13",
        "surface-container": "#231f17",
        "surface-container-high": "#2d2a21",
        "surface-container-highest": "#38342b",
        "surface-variant": "#38342b",
        "on-surface": "#e9e2d4",
        "on-surface-variant": "#d0c4bd",
        "inverse-surface": "#e9e2d4",
        "inverse-on-surface": "#343027",
        tertiary: "#e4c286",
        "tertiary-container": "#1d1200",
        "tertiary-fixed": "#ffdea6",
        "tertiary-fixed-dim": "#e4c286",
        "on-tertiary": "#412d00",
        "on-tertiary-container": "#977a45",
        "on-tertiary-fixed-variant": "#5a4313",
        secondary: "#ffb59f",
        "secondary-container": "#812e12",
        "on-secondary": "#5e1700",
        "on-secondary-container": "#ffa083",
        primary: "#cec5bf",
        "primary-container": "#171310",
        "on-primary": "#342f2c",
        outline: "#998f88",
        "outline-variant": "#4d4540",
        brass: "#e4c286",
      },
      fontFamily: {
        serif: ["EB Garamond", "Georgia", "serif"],
        sans: ["Manrope", "system-ui", "sans-serif"],
        display: ["EB Garamond", "Georgia", "serif"],
        body: ["Manrope", "system-ui", "sans-serif"],
      },
      spacing: {
        "container-margin": "40px",
        gutter: "24px",
        "section-gap": "120px",
      },
      animation: {
        "marquee-slow": "marquee 30s linear infinite",
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "float": "float 6s ease-in-out infinite",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
      },
    },
  },
  plugins: [require("@tailwindcss/forms")],
};

export default config;
