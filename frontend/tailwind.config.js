/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "rgb(var(--color-bg) / <alpha-value>)",
        surface: "rgb(var(--color-surface) / <alpha-value>)",
        "surface-strong": "rgb(var(--color-surface-strong) / <alpha-value>)",
        border: "rgb(var(--color-border) / <alpha-value>)",
        text: "rgb(var(--color-text) / <alpha-value>)",
        muted: "rgb(var(--color-muted) / <alpha-value>)",
        flow: {
          indigo: "#6D5DFC",
          violet: "#A855F7",
          cyan: "#22D3EE",
          magenta: "#EC4899",
        },
      },
      fontFamily: {
        display: ["'Sora'", "sans-serif"],
        body: ["'Inter'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      backgroundImage: {
        "flow-gradient": "linear-gradient(115deg, #6D5DFC 0%, #A855F7 45%, #22D3EE 100%)",
        "flow-gradient-soft": "linear-gradient(115deg, rgba(109,93,252,0.35) 0%, rgba(168,85,247,0.25) 45%, rgba(34,211,238,0.30) 100%)",
        "aurora-1": "radial-gradient(circle at 30% 20%, rgba(109,93,252,0.55), transparent 60%)",
        "aurora-2": "radial-gradient(circle at 75% 65%, rgba(34,211,238,0.45), transparent 55%)",
        "aurora-3": "radial-gradient(circle at 50% 90%, rgba(236,72,153,0.35), transparent 55%)",
      },
      boxShadow: {
        glass: "0 8px 32px 0 rgba(15, 15, 35, 0.28)",
        "glass-lg": "0 20px 60px -10px rgba(15, 15, 35, 0.45)",
        "glow-flow": "0 0 40px -8px rgba(109, 93, 252, 0.55)",
      },
      backdropBlur: {
        xs: "2px",
      },
      borderRadius: {
        "2xl": "1.25rem",
        "3xl": "1.75rem",
      },
      keyframes: {
        "aurora-drift": {
          "0%, 100%": { transform: "translate(0, 0) scale(1)" },
          "50%": { transform: "translate(3%, -4%) scale(1.08)" },
        },
        "flow-line": {
          "0%": { strokeDashoffset: "240" },
          "100%": { strokeDashoffset: "0" },
        },
        "float-slow": {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "0% 50%" },
          "100%": { backgroundPosition: "200% 50%" },
        },
      },
      animation: {
        "aurora-drift": "aurora-drift 18s ease-in-out infinite",
        "flow-line": "flow-line 2.4s ease-in-out infinite",
        "float-slow": "float-slow 6s ease-in-out infinite",
        shimmer: "shimmer 3s linear infinite",
      },
    },
  },
  plugins: [],
};
