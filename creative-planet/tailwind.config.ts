import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#6C63FF",
          light: "#8B84FF",
          dark: "#564FCC",
        },
        secondary: {
          DEFAULT: "#4DABF7",
        },
        accent: {
          DEFAULT: "#FFD43B",
        },
        success: {
          DEFAULT: "#51CF66",
        },
        bg: {
          DEFAULT: "#F8F9FF",
        },
        card: {
          DEFAULT: "#FFFFFF",
        },
        border: {
          DEFAULT: "#E9ECEF",
        },
      },
      fontFamily: {
        sans: ["var(--font-noto-sc)", "sans-serif"],
      },
      borderRadius: {
        xl2: "20px",
        xl3: "24px",
      },
      boxShadow: {
        soft: "0 8px 30px rgba(108, 99, 255, 0.08)",
        softer: "0 4px 16px rgba(108, 99, 255, 0.06)",
        glow: "0 0 40px rgba(108, 99, 255, 0.25)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" },
        },
        orbit: {
          "0%": { transform: "rotate(0deg) translateX(var(--orbit-radius)) rotate(0deg)" },
          "100%": { transform: "rotate(360deg) translateX(var(--orbit-radius)) rotate(-360deg)" },
        },
        twinkle: {
          "0%, 100%": { opacity: "0.2" },
          "50%": { opacity: "1" },
        },
        popIn: {
          "0%": { transform: "scale(0.85)", opacity: "0" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        orbit: "orbit 18s linear infinite",
        "orbit-slow": "orbit 26s linear infinite",
        twinkle: "twinkle 3s ease-in-out infinite",
        popIn: "popIn 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) forwards",
      },
    },
  },
  plugins: [],
};

export default config;
