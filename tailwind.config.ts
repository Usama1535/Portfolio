import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // ---- Design tokens: "Neon AI" palette ----
        ink: "#050705",        // near-black page background
        surface: "#0C110C",    // panel surface
        "surface-2": "#131B12", // raised card surface
        line: "#223321",       // hairline borders
        signal: "#39FF6E",     // neon green — primary accent
        amber: "#FFC93C",      // warm accent / secondary CTAs
        violet: "#8CFFB0",     // soft mint — tertiary accent
        ghost: "#F3FFF6",      // primary text (slight green-white)
        "ghost-dim": "#93A99B", // secondary text
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"], // Orbitron — bold futuristic headings
        body: ["var(--font-body)", "sans-serif"],        // Inter — clean body text
        mono: ["var(--font-body)", "sans-serif"],
      },
      backgroundImage: {
        "grid-overlay":
          "linear-gradient(rgba(57,255,110,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(57,255,110,0.06) 1px, transparent 1px)",
        "glow-radial":
          "radial-gradient(circle at 30% 20%, rgba(57,255,110,0.16), transparent 55%)",
      },
      backgroundSize: {
        grid: "48px 48px",
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(57,255,110,0.25), 0 0 40px rgba(57,255,110,0.18)",
        "glow-sm": "0 0 0 1px rgba(57,255,110,0.2), 0 0 16px rgba(57,255,110,0.15)",
        "glow-btn": "0 0 24px rgba(57,255,110,0.45)",
      },
      animation: {
        blink: "blink 1s step-end infinite",
        "scan-line": "scan-line 6s linear infinite",
        "pulse-glow": "pulse-glow 3s ease-in-out infinite",
      },
      keyframes: {
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
        "scan-line": {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100%)" },
        },
        "pulse-glow": {
          "0%, 100%": { opacity: "0.5" },
          "50%": { opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
