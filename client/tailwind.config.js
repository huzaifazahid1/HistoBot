/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#f5f3ff",
          100: "#ede9fe",
          200: "#ddd6fe",
          300: "#c4b5fd",
          400: "#a78bfa",
          500: "#8b5cf6",
          600: "#7c3aed",
          700: "#6d28d9",
          800: "#5b21b6",
          900: "#4c1d95",
        },
        // Light mode colors
        "light-glass": "rgba(255, 255, 255, 0.15)",
        "light-glass-hover": "rgba(255, 255, 255, 0.25)",
        "light-glass-active": "rgba(255, 255, 255, 0.35)",
        "light-glass-border": "rgba(255, 255, 255, 0.18)",

        // Dark mode colors
        "dark-glass": "rgba(15, 23, 42, 0.15)",
        "dark-glass-hover": "rgba(15, 23, 42, 0.25)",
        "dark-glass-active": "rgba(15, 23, 42, 0.35)",
        "dark-glass-border": "rgba(15, 23, 42, 0.18)",
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
      animation: {
        "bounce-slow": "bounce 3s infinite",
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "fade-in": "fadeIn 0.5s ease-in-out",
        "fade-out": "fadeOut 0.5s ease-in-out",
        "slide-in": "slideIn 0.5s ease-in-out",
        "slide-out": "slideOut 0.5s ease-in-out",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        fadeOut: {
          "0%": { opacity: "1" },
          "100%": { opacity: "0" },
        },
        slideIn: {
          "0%": { transform: "translateY(20px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        slideOut: {
          "0%": { transform: "translateY(0)", opacity: "1" },
          "100%": { transform: "translateY(20px)", opacity: "0" },
        },
      },
      fontFamily: {
        sans: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "Roboto",
          "Helvetica Neue",
          "Arial",
          "sans-serif",
        ],
        serif: [
          "Merriweather",
          "ui-serif",
          "Georgia",
          "Cambria",
          "Times New Roman",
          "Times",
          "serif",
        ],
        mono: [
          "IBM Plex Mono",
          "ui-monospace",
          "SFMono-Regular",
          "Menlo",
          "Monaco",
          "Consolas",
          "Liberation Mono",
          "Courier New",
          "monospace",
        ],
      },
      backdropBlur: {
        xs: "2px",
      },
      boxShadow: {
        glass: "0 8px 32px 0 rgba(31, 38, 135, 0.37)",
        "glass-sm": "0 2px 8px 0 rgba(31, 38, 135, 0.37)",
        "glass-lg": "0 16px 48px 0 rgba(31, 38, 135, 0.37)",
        neomorphic: "5px 5px 10px #d1d9e6, -5px -5px 10px #ffffff",
        "neomorphic-dark": "5px 5px 10px #0f172a, -5px -5px 10px #1e293b",
      },
    },
  },
plugins: [require('@tailwindcss/typography')],

  safelist: [
    // Dynamic accent colors
    "from-blue-500",
    "to-blue-600",
    "hover:from-blue-600",
    "hover:to-blue-700",
    "from-purple-500",
    "to-purple-600",
    "hover:from-purple-600",
    "hover:to-purple-700",
    "from-pink-500",
    "to-rose-500",
    "hover:from-pink-600",
    "hover:to-rose-600",
    "from-emerald-500",
    "to-teal-500",
    "hover:from-emerald-600",
    "hover:to-teal-600",
    "bg-blue-500/10", "bg-blue-500/15", "bg-blue-500/20",

    // Dynamic blur intensities
    "backdrop-blur-sm",
    "backdrop-blur-md",
    "backdrop-blur-lg",
    "backdrop-blur-xl",

    // Other dynamic classes
    "focus:ring-blue-500",
    "focus:ring-purple-500",
    "focus:ring-pink-500",
    "focus:ring-green-500",
  ],
};
