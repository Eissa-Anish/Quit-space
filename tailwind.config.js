/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#fdfcf8',
          100: '#faf7f0',
          200: '#f5ede0',
          300: '#ede0cc',
          400: '#ddc9aa',
        },
        sage: {
          50: '#f4f7f2',
          100: '#e6ede2',
          200: '#c8d9c2',
          300: '#9dbf92',
          400: '#72a065',
          500: '#537d48',
          600: '#3f6337',
          700: '#334f2e',
          800: '#2a4026',
          900: '#223520',
          950: '#142113',
        },
        earth: {
          50: '#faf6f1',
          100: '#f3ebe0',
          200: '#e5d4bb',
          300: '#d4b78f',
          400: '#c09362',
          500: '#b07a43',
          600: '#956337',
          700: '#7a4f2f',
          800: '#64402a',
          900: '#533626',
          950: '#382216',
        },
        stone: {
          warm: '#8b7d6b',
          muted: '#a89880',
          950: '#1c1917',
        }
      },
      fontFamily: {
        serif: ['Playfair Display', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'gentle-pulse': 'gentlePulse 3s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        gentlePulse: {
          '0%, 100%': { opacity: '0.7' },
          '50%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
