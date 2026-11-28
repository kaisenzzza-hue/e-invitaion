/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          50: '#fbf9f1',
          100: '#f6f1de',
          200: '#eddcb7',
          300: '#e3c28c',
          400: '#daa764',
          500: '#c58a3a',
          600: '#b0702f',
          700: '#8c5327',
          800: '#714324',
          900: '#5e3720',
        },
        royal: {
          900: '#0f172a',
          950: '#070b14',
        }
      },
      fontFamily: {
        moul: ['Moul', 'serif'],
        moulpali: ['Moulpali', 'Moul', 'serif'],
        khmer: ['Kantumruy Pro', 'sans-serif'],
        'khmer-serif': ['Noto Serif Khmer', 'serif'],
        serif: ['Cormorant Garamond', 'Cinzel', 'Georgia', 'serif'],
        script: ['Pinyon Script', 'cursive'],
        sans: ['Kantumruy Pro', 'system-ui', 'sans-serif'],
      },
      animation: {
        'spin-slow': 'spin 12s linear infinite',
      }
    },
  },
  plugins: [],
}
