/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#eef2f8',
          100: '#d4dcee',
          200: '#a9badd',
          300: '#7e95c2',
          400: '#5370a8',
          500: '#34528b',
          600: '#284b7e',
          700: '#1e3a5f',
          800: '#16293f',
          900: '#0f1f30',
          950: '#0a1521',
        },
        teal: {
          50: '#effbf8',
          100: '#d7f5ed',
          200: '#b0ebdb',
          300: '#82dccc',
          400: '#4fc7b8',
          500: '#2faea0',
          600: '#228a7e',
          700: '#1d6e66',
          800: '#19554f',
          900: '#164540',
        },
        gold: {
          50: '#fdf9ef',
          100: '#f8eed0',
          200: '#f0d99e',
          300: '#e8c06d',
          400: '#e0a93c',
          500: '#d4921a',
          600: '#b27414',
          700: '#8c5712',
          800: '#6a4210',
          900: '#4d3010',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out',
        'fade-in-up': 'fadeInUp 0.6s ease-out',
        'slide-in': 'slideIn 0.5s ease-out',
        'scale-in': 'scaleIn 0.4s ease-out',
        'shimmer': 'shimmer 2s linear infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideIn: {
          '0%': { opacity: '0', transform: 'translateX(-20px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' },
        },
      },
    },
  },
  plugins: [],
};
