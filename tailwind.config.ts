import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#0A1E3F",
          50: "#EEF1F6",
          100: "#D6DCE9",
          200: "#AEB9D3",
          300: "#8596BD",
          400: "#5D73A6",
          500: "#3C5490",
          600: "#294173",
          700: "#1B2E56",
          800: "#101D3B",
          900: "#0A1E3F",
          950: "#050D1C",
        },
        gold: {
          DEFAULT: "#F4B400",
          50: "#FFFBEF",
          100: "#FEECB3",
          200: "#FDE082",
          300: "#FBD350",
          400: "#F8C42A",
          500: "#F4B400",
          600: "#D69C00",
          700: "#A87A00",
          800: "#7A5800",
          900: "#4C3700",
        },
        offwhite: "#F8F9FB",
        ink: "#0B1220",
      },
      fontFamily: {
        display: ["Fraunces", "serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        tightest: "-0.045em",
        tighter: "-0.03em",
      },
      boxShadow: {
        premium: "0 20px 60px -15px rgba(10, 30, 63, 0.18)",
        "premium-lg": "0 40px 100px -20px rgba(10, 30, 63, 0.30)",
        "premium-xl": "0 60px 140px -30px rgba(10, 30, 63, 0.38)",
        gold: "0 20px 50px -12px rgba(244, 180, 0, 0.45)",
        glass: "0 8px 32px 0 rgba(10, 30, 63, 0.10)",
        "inner-glow": "inset 0 1px 0 0 rgba(255,255,255,0.4)",
      },
      backgroundImage: {
        "navy-gradient": "linear-gradient(160deg, #0A1E3F 0%, #16305C 45%, #0A1E3F 100%)",
        "gold-gradient": "linear-gradient(135deg, #F4B400 0%, #FFD466 100%)",
        "radial-fade": "radial-gradient(ellipse at center, rgba(244,180,0,0.08) 0%, transparent 70%)",
      },
      transitionTimingFunction: {
        premium: "cubic-bezier(0.16, 1, 0.3, 1)",
        smooth: "cubic-bezier(0.4, 0, 0.2, 1)",
      },
      animation: {
        float: "float 7s ease-in-out infinite",
        "float-slow": "float 10s ease-in-out infinite",
        "float-delayed": "float 8s ease-in-out infinite 1.5s",
        marquee: "marquee 45s linear infinite",
        shimmer: "shimmer 3s ease-in-out infinite",
        "spin-slow": "spin 14s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-18px)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        shimmer: {
          "0%, 100%": { opacity: "0.5" },
          "50%": { opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
