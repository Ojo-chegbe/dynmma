/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Montserrat', 'sans-serif'],
      },
      colors: {
        green: {
          50: '#f0f9f0',
          100: '#dcf2dc',
          200: '#bce6bc',
          300: '#8fd48f',
          400: '#5bb85b',
          500: '#00B050',
          600: '#00a046',
          700: '#008a3e',
          800: '#007235',
          900: '#00592b',
        },
        yellow: {
          50: '#fffbf0',
          100: '#fff7dc',
          200: '#ffecb8',
          300: '#ffdd8a',
          400: '#ffca5a',
          500: '#FFC000',
          600: '#f0a800',
          700: '#cc8f00',
          800: '#a87500',
          900: '#8a5e00',
        },
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.6s ease-out',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeInUp: {
          '0%': {
            opacity: '0',
            transform: 'translateY(30px)'
          },
          '100%': {
            opacity: '1',
            transform: 'translateY(0)'
          }
        }
      },
    },
  },
  plugins: [],
};