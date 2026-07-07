import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "#F5F2EC",
        card: "#FBF9F5",
        ink: "#152E33",
        soft: "#4B5F63",
        line: "#DDD6C8",
        petrol: "#1E5A63",
        "petrol-deep": "#123A40",
        coral: "#D14A42",
        correct: "#2E7D4F",
        "correct-bg": "#E4F0E7",
        wrong: "#C13B33",
        "wrong-bg": "#F7E1DF",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-fraunces)", "Georgia", "serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
