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
        sans: ["var(--font-geist-sans)", ...defaultTheme.fontFamily.sans],
        mono: ["var(--font-geist-mono)", ...defaultTheme.fontFamily.mono],
      },
      screens: {
        xs: "380px",
        ...defaultTheme.screens,
        "2xl": "1400px",
      },
      spacing: {
        ...defaultTheme.spacing,
        "max-content": "max-content",
      },
      fontSize: {
        xs: ["0.75rem", { lineHeight: "1rem" }],
        sm: ["0.875rem", { lineHeight: "1.25rem" }],
        base: ["1rem", { lineHeight: "1.5rem" }],
        lg: ["1.125rem", { lineHeight: "1.75rem" }],
        xl: ["1.25rem", { lineHeight: "1.75rem" }],
        "2xl": ["1.5rem", { lineHeight: "2rem" }],
        "3xl": ["1.875rem", { lineHeight: "2.25rem" }],
        "4xl": ["2.25rem", { lineHeight: "2.5rem" }],
        "5xl": ["3rem", { lineHeight: "3.5rem" }],
        "6xl": ["3.75rem", { lineHeight: "1.08" }],
        "7xl": ["4.5rem", { lineHeight: "1.04" }],
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease-in-out",
        "slide-up": "slideUp 0.5s ease-out",
        "gradient": "gradient 3s ease infinite",
        "float": "float 3s ease-in-out infinite",
        "glow": "glow 2s ease-in-out infinite",
        "slide-in-up": "slideInUp 0.5s ease-out",
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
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
        slideInUp: {
          "from": {
            opacity: "0",
            transform: "translateY(20px)",
          },
          "to": {
            opacity: "1",
            transform: "translateY(0)",
          },
        },
        gradient: {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        glow: {
          "0%, 100%": { boxShadow: "0 16px 40px rgba(20, 199, 187, 0.18)" },
          "50%": { boxShadow: "0 20px 54px rgba(101, 163, 13, 0.22)" },
        },
      },
      transitionDuration: {
        "350": "350ms",
        "400": "400ms",
      },
      transitionTimingFunction: {
        "bounce-out": "cubic-bezier(0.68, -0.55, 0.265, 1.55)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config

export default config
