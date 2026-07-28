/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#C96A1B',
          hover: '#B55D15',
          light: '#FFF7ED',
          dark: '#9A4F13',
        },
        slate: {
          gray: '#475569',
        },
        safety: {
          yellow: '#EAB308',
        },
        status: {
          success: '#22C55E',
          danger: '#EF4444',
          warning: '#F59E0B',
          info: '#2563EB',
        },
        app: {
          bgLight: '#F8FAFC',
          bgDark: '#0F172A',
          cardLight: '#FFFFFF',
          cardDark: '#1E293B',
          textLight: '#0F172A',
          textDark: '#F8FAFC',
        }
      },
      borderRadius: {
        'md': '0.375rem',
        'lg': '0.5rem',
        'xl': '0.75rem',
      },
      boxShadow: {
        'subtle': '0 1px 3px 0 rgba(0, 0, 0, 0.05), 0 1px 2px 0 rgba(0, 0, 0, 0.03)',
        'card': '0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03)',
        'card-hover': '0 10px 15px -3px rgba(0, 0, 0, 0.08), 0 4px 6px -2px rgba(0, 0, 0, 0.04)',
      }
    },
  },
  plugins: [],
}
