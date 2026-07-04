import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "rgb(var(--bg) / <alpha-value>)",
        card: "rgb(var(--card) / <alpha-value>)",
        "card-2": "rgb(var(--card-2) / <alpha-value>)",
        ink: "rgb(var(--ink) / <alpha-value>)",
        muted: "rgb(var(--muted) / <alpha-value>)",
        line: "rgb(var(--line) / <alpha-value>)",
        primary: "rgb(var(--primary) / <alpha-value>)",
        // Soft Organic Minimalism — muted, nature-inspired accents (light & dark safe)
        blue: "#6E9AC4",   // soft blue
        green: "#6FAE84",  // soft green
        orange: "#DB8A76", // muted coral
        purple: "#9B93C0", // muted lavender
        pink: "#D48FA6",   // soft rose
        teal: "#6FA6A0",   // soft teal
        amber: "#CDA85C",  // soft mustard
        indigo: "#8089BE", // dusty indigo
        // semantic
        success: "#6FAE84",
        warning: "#E0A968",
        error: "#D3857B",
        coral: "#DB8A76",
        mustard: "#CDA85C",
        sky: "#6E9AC4",
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.25rem",
        "3xl": "1.75rem",
        "4xl": "2.25rem",
      },
      boxShadow: {
        soft: "0 4px 20px -10px rgba(64,60,50,0.10)",
        card: "0 12px 36px -18px rgba(64,60,50,0.16)",
        lift: "0 18px 48px -22px rgba(64,60,50,0.22)",
      },
      maxWidth: {
        app: "460px",
      },
    },
  },
  plugins: [],
};

export default config;
