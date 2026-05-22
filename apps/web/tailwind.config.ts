import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#07111f",
        foreground: "#f8fafc",
        muted: "#94a3b8",
        card: "#0f172a",
        border: "#1e293b",
        primary: "#22c55e",
        accent: "#38bdf8",
        danger: "#f87171",
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(56,189,248,0.2), 0 12px 40px rgba(2,6,23,0.35)",
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.5rem",
      },
    },
  },
  plugins: [],
};

export default config;
