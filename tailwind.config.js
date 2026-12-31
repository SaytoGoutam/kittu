/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        midnight: '#09060a',
        velvet: '#140911',
        burgundy: {
          900: '#3a0d1d',
          800: '#59162d',
          700: '#781f3d',
        },
        blush: {
          50: '#fff5f8',
          100: '#fde8ef',
          200: '#fbd0e0',
          300: '#f7b2cb',
          400: '#f28eb3',
        },
        cream: {
          50: '#fffaf5',
          100: '#fdf2e9',
          200: '#f8e3d1',
        },
        champagne: {
          200: '#f5e2ba',
          300: '#edd196',
          400: '#e2bb6e',
          500: '#cfa04c',
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', '"Cormorant Garamond"', 'Georgia', 'serif'],
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        script: ['"Dancing Script"', 'cursive'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 40px rgba(247, 178, 203, 0.22), 0 0 80px rgba(226, 187, 110, 0.14)',
        gold: '0 0 32px rgba(226, 187, 110, 0.35)',
        cream: '0 24px 60px -15px rgba(15, 6, 12, 0.65), 0 0 35px rgba(251, 208, 224, 0.18)',
      },
      animation: {
        'spin-slow': 'spin 18s linear infinite',
        float: 'float 6s ease-in-out infinite',
        pulseSoft: 'pulseSoft 3.5s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '0.65', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.06)' },
        },
      },
    },
  },
  plugins: [],
};
