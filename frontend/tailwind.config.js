// frontend/tailwind.config.js
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",  // ← CRITICAL: This tells Tailwind where to look
  ],
  theme: {
    extend: {
      colors: {
        unk: {
          blue: '#003366',
          'blue-light': '#004080',
          gold: '#FFB81C',
          'gold-light': '#FFC947',
          light: '#F5F7FA',
          dark: '#1A1A1A'
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}