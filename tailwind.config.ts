import type { Config } from "tailwindcss"
import defaultTheme from "tailwindcss/defaultTheme"

const config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Stackora Labs custom color palette
        "navy": {
          50: "#f0f4f9",
          100: "#e1eaf3",
          200: "#c3d5e7",
          300: "#a5c0db",
          400: "#87abcf",
          500: "#6896c3",
          600: "#4a7eb0",
          700: "#355a80",
          800: "#1a2a3d",
          900: "#0f1620",
          950: "#0a0d12",
        },
        "teal": {
          50: "#f0fdfa",
          100: "#e0faf6",
          200: "#a0f3ea",
          300: "#6fede0",
          400: "#3ee7d6",
          500: "#14c7bb",
          600: "#0e9f94",
          700: "#0a7c78",
          800: "#065955",
          900: "#033634",
        },
        "lime": {
          50: "#f7fee7",
          100: "#efffce",
          200: "#dfffa0",
          300: "#bfff72",
          400: "#a0ff44",
          500: "#84d616",
          600: "#65a30d",
          700: "#4d7c0f",
          800: "#3f6212",
          900: "#365314",
        },
      },
      fontFamily: {
        sans: ["Geist Sans", ...defaultTheme.fontFamily.sans],
        mono: ["Geist Mono", ...defaultTheme.fontFamily.mono],
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease-in-out",
        "slide-up": "slideUp 0.5s ease-out",
        "gradient": "gradient 3s ease infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { transform: "translateY(20px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        gradient: {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config

export default config
