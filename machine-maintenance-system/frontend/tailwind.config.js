/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#1E3A6E',
          dark: '#162A50',
          light: '#2E508E',
        },
        secondary: {
          DEFAULT: '#3B82F6',
          dark: '#2563EB',
          light: '#60A5FA',
        },
        bgMain: '#F5F7FB',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      borderRadius: {
        '2xl': '16px',
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(30, 58, 110, 0.05), 0 2px 12px -2px rgba(30, 58, 110, 0.03)',
        'premium': '0 10px 30px -5px rgba(30, 58, 110, 0.08), 0 4px 12px -2px rgba(30, 58, 110, 0.04)',
      }
    },
  },
  plugins: [],
}
