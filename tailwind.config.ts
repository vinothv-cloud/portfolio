import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Apple AirPods Max light palette
        bg: "#ececec",
        "bg-soft": "#f2f2f2",
        surface: "#f5f5f5",
        ink: "#1d1d1f", // near-black headings
        graphite: "#4a4a4d", // strong body
        slate: "#86868b", // muted body text
        "slate-light": "#a1a1a6",
        line: "#d6d6d6",
        accent: "#1d1d1f",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        // Soft neumorphic pill / card shadows
        pill: "6px 6px 14px rgba(0,0,0,0.12), -6px -6px 14px rgba(255,255,255,0.9)",
        "pill-hover":
          "3px 3px 8px rgba(0,0,0,0.15), -3px -3px 8px rgba(255,255,255,0.95)",
        soft: "0 24px 60px -25px rgba(0,0,0,0.25)",
        card: "0 20px 50px -30px rgba(0,0,0,0.35)",
      },
      letterSpacing: {
        tightest: "-0.04em",
      },
    },
  },
  plugins: [],
};

export default config;
