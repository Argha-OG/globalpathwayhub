/** @type {import('tailwindcss').Config} */
const tailwindcssAnimate = require("tailwindcss-animate");

module.exports = {
  darkMode: ["class"],
  content: [
    './pages/**/*.{js,jsx,ts,tsx}',
    './components/**/*.{js,jsx,ts,tsx}',
    './app/**/*.{js,jsx,ts,tsx}',
    './lib/**/*.{js,jsx,ts,tsx}',
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        // Modern Minimal Editorial palette (Warm Stone + Charcoal + Royal Emerald + Soft Amber)
        stonebg: "#FAFAF9",
        charcoal: "#111827",
        emeraldbrand: {
          DEFAULT: "#047857",
          hover: "#065F46",
          soft: "#ECFDF5",
          border: "#A7F3D0",
        },
        amberaccent: {
          DEFAULT: "#F59E0B",
          soft: "#FEF3C7",
          ink: "#78350F",
        },
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "#047857",
          foreground: "#FFFFFF",
        },
        secondary: {
          DEFAULT: "#F5F5F4",
          foreground: "#111827",
        },
        destructive: {
          DEFAULT: "#BE123C",
          foreground: "#FFFFFF",
        },
        muted: {
          DEFAULT: "#F5F5F4",
          foreground: "#57534E",
        },
        accent: {
          DEFAULT: "#FEF3C7",
          foreground: "#78350F",
        },
        popover: {
          DEFAULT: "#FFFFFF",
          foreground: "#111827",
        },
        card: {
          DEFAULT: "#FFFFFF",
          foreground: "#111827",
        },
      },
      // Modern smooth rounded geometry (12px cards, 8-10px controls, true pill badges)
      borderRadius: {
        none: "0px",
        xs: "4px",
        sm: "6px",
        md: "8px",
        lg: "12px",
        xl: "16px",
        "2xl": "20px",
        "3xl": "24px",
        full: "9999px",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "shine": {
          "0%":   { transform: "translateX(-120%) skewX(-20deg)" },
          "60%":  { transform: "translateX(220%) skewX(-20deg)" },
          "100%": { transform: "translateX(220%) skewX(-20deg)" },
        },
        "heartbeat": {
          "0%,100%": { transform: "scale(1)",   boxShadow: "0 0 0 0 rgba(22,163,74,0.45)" },
          "14%":     { transform: "scale(1.05)" },
          "28%":     { transform: "scale(1)",   boxShadow: "0 0 0 10px rgba(22,163,74,0)" },
          "42%":     { transform: "scale(1.03)" },
          "70%":     { transform: "scale(1)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up":   "accordion-up 0.2s ease-out",
        "shine":          "shine 3.2s ease-in-out infinite",
        "heartbeat":      "heartbeat 1.6s ease-in-out infinite",
      },
    },
  },
  plugins: [tailwindcssAnimate],
};
