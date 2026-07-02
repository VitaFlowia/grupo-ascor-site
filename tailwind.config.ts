import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        "carbon-steel": "#121212",
        surface: {
          DEFAULT: "#1A1C1C",
          dim: "#121414",
          container: "#1E2020",
          high: "#282A2B",
          highest: "#333535",
        },
        "on-surface": {
          DEFAULT: "#E2E2E2",
          variant: "#C4C7C7",
        },
        "tech-blue": {
          DEFAULT: "#0356FF",
          soft: "#B6C4FF",
        },
        silver: {
          DEFAULT: "#C8C6C5",
        },
        vivid: {
          orange: "#FF6B35",
          teal: "#00D4AA",
          gold: "#FFD700",
          purple: "#E040FB",
          cyan: "#00BCD4",
          lime: "#76FF03",
        },
        whatsapp: "#25D366",
      },
      borderColor: {
        "silver-border": "rgba(192, 192, 192, 0.2)",
        "silver-subtle": "rgba(192, 192, 192, 0.12)",
      },
      backgroundColor: {
        "glass-surface": "rgba(255, 255, 255, 0.05)",
      },
      boxShadow: {
        "glow-blue": "0 0 32px rgba(3, 86, 255, 0.4)",
        "glow-blue-sm": "0 0 16px rgba(3, 86, 255, 0.25)",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains)", "JetBrains Mono", "monospace"],
      },
      fontSize: {
        "display-hero": ["84px", { lineHeight: "0.9", letterSpacing: "-0.04em", fontWeight: "800" }],
        "display-hero-mobile": ["48px", { lineHeight: "1", letterSpacing: "-0.02em", fontWeight: "800" }],
        "headline-lg": ["48px", { lineHeight: "56px", letterSpacing: "-0.02em", fontWeight: "700" }],
        "headline-md": ["32px", { lineHeight: "40px", letterSpacing: "-0.01em", fontWeight: "600" }],
        "headline-sm": ["24px", { lineHeight: "32px", fontWeight: "600" }],
        "body-lg": ["18px", { lineHeight: "28px" }],
        "body-md": ["16px", { lineHeight: "24px" }],
        "technical-label": ["12px", { lineHeight: "16px", letterSpacing: "0.05em", fontWeight: "500" }],
      },
      spacing: {
        "section-lg": "160px",
        "section-sm": "80px",
        "bento-gap": "16px",
      },
      maxWidth: {
        container: "1440px",
      },
      keyframes: {
        "aurora-shift": {
          "0%, 100%": { transform: "translate(0%, 0%) scale(1)" },
          "33%": { transform: "translate(5%, -5%) scale(1.05)" },
          "66%": { transform: "translate(-3%, 3%) scale(0.98)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
        "pulse-glow": {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(37, 211, 102, 0.4)" },
          "50%": { boxShadow: "0 0 0 12px rgba(37, 211, 102, 0)" },
        },
        "spin-slow": {
          from: { transform: "rotate(0deg)" },
          to: { transform: "rotate(360deg)" },
        },
        "gradient-shift": {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
      },
      animation: {
        "aurora-shift": "aurora-shift 18s ease-in-out infinite",
        float: "float 6s ease-in-out infinite",
        "pulse-glow": "pulse-glow 2.4s ease-out infinite",
        "spin-slow": "spin-slow 24s linear infinite",
        "gradient-shift": "gradient-shift 8s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
