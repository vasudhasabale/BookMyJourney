import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#1a1a1a",
        paper: "#f8f6f3",
        "paper-dark": "#ebe8e3",
        accent: "#b8522a",
        "accent-hover": "#9a4524",
        mute: "#6b6b6b",
        "mute-light": "#8a8a8a",
        navy: "#1e3a5f",
        "navy-light": "#2c5282",
      },
      fontFamily: {
        display: ["Lora", "Georgia", "serif"],
        body: ["Source Sans 3", "system-ui", "sans-serif"],
      },
      fontSize: {
        "display-lg": ["2.75rem", { lineHeight: "1.15", letterSpacing: "-0.02em" }],
        "display-md": ["2rem", { lineHeight: "1.2", letterSpacing: "-0.01em" }],
      },
      maxWidth: {
        content: "65ch",
        wide: "52rem",
        "7xl": "80rem",
        "screen": "100vw",
      },
    },
  },
  plugins: [],
};

export default config;
