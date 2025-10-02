const { nextui } = require("@nextui-org/react");

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html",
    "./node_modules/@nextui-org/theme/dist/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#eff6ff",
          100: "#dbeafe",
          200: "#bfdbfe",
          300: "#93c5fd",
          400: "#60a5fa",
          500: "#64748b",
          600: "#475569",
          700: "#334155",
          800: "#1e293b",
          900: "#0f172a",
        }
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'bounce-in': 'bounceIn 0.6s ease-out',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        bounceIn: {
          '0%': { transform: 'scale(0.3)', opacity: '0' },
          '50%': { transform: 'scale(1.05)' },
          '70%': { transform: 'scale(0.9)' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
      },
    },
  },
  darkMode: "class",
  plugins: [nextui({
    themes: {
      light: {
        colors: {
          background: "#ffffff",
          foreground: "#1a1a1a",
          content1: "#f9fafc",
          content2: "#f4f6f8",
          content3: "#e5e7eb",
          content4: "#d1d5db",
          primary: {
            50: "#eff6ff",
            100: "#dbeafe",
            200: "#bfdbfe",
            300: "#93c5fd",
            400: "#60a5fa",
            500: "#3B82F6",
            600: "#2563eb",
            700: "#1d4ed8",
            800: "#1e40af",
            900: "#1e3a8a",
            DEFAULT: "#3B82F6",
            foreground: "#FFFFFF",
          },
          secondary: {
            DEFAULT: "#EC4899",
            foreground: "#FFFFFF",
          },
          success: {
            DEFAULT: "#22C55E",
            foreground: "#FFFFFF",
          },
          warning: {
            DEFAULT: "#F59E0B",
            foreground: "#FFFFFF",
          },
          danger: {
            DEFAULT: "#EF4444",
            foreground: "#FFFFFF",
          },
          focus: "rgba(59,130,246,0.3)",
        },
      },
      dark: {
        colors: {
          background: "#0B0F14",
          foreground: "#E6EEF6",
          content1: "#0F1720",
          content2: "#131722",
          content3: "#263140",
          content4: "#374151",
          primary: {
            50: "#f0f0ff",
            100: "#e6e6ff",
            200: "#d1d1ff",
            300: "#b3b3ff",
            400: "#9999ff",
            500: "#7C5CFF",
            600: "#5F44FF",
            700: "#4d33ff",
            800: "#3d1aff",
            900: "#2d0aff",
            DEFAULT: "#7C5CFF",
            foreground: "#FFFFFF",
          },
          secondary: {
            DEFAULT: "#EC4899",
            foreground: "#FFFFFF",
          },
          success: {
            DEFAULT: "#4ADE80",
            foreground: "#000000",
          },
          warning: {
            DEFAULT: "#FFB86B",
            foreground: "#000000",
          },
          danger: {
            DEFAULT: "#FF6B6B",
            foreground: "#FFFFFF",
          },
          focus: "rgba(124,92,255,0.28)",
        },
      },
    },
  })],
}
