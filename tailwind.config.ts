import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#0B0B0D",
        card: "#17171A",
        primary: {
          DEFAULT: "#E5322D",
          hover: "#FF4136",
        },
        success: "#00C853",
        border: "#2A2A2E",
        muted: "#A6A6AD",
      },
      backgroundImage: {
        "radial-fade":
          "radial-gradient(60% 50% at 50% 0%, rgba(229,50,45,0.16) 0%, rgba(11,11,13,0) 70%)",
      },
      fontFamily: {
        sans: [
          "Inter",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "Roboto",
          "system-ui",
          "sans-serif",
        ],
      },
      boxShadow: {
        glow: "0 0 0 1px #E5322D, 0 0 24px 0 rgba(229,50,45,0.4)",
        "glow-lg": "0 0 0 1px #E5322D, 0 0 44px 6px rgba(229,50,45,0.5)",
        card: "0 1px 0 0 rgba(255,255,255,0.03) inset, 0 8px 24px -12px rgba(0,0,0,0.6)",
      },
      keyframes: {
        "pulse-sos": {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(255,107,0,0.55)" },
          "50%": { boxShadow: "0 0 0 14px rgba(255,107,0,0)" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "pulse-sos": "pulse-sos 2.2s ease-in-out infinite",
        "fade-up": "fade-up 0.5s ease-out both",
      },
    },
  },
  plugins: [],
};

export default config;
