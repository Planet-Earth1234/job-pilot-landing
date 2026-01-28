import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0B0E14',
          50: '#1a1f28',
          100: '#151a22',
          200: '#12161d',
          300: '#0F1319',
          400: '#0B0E14',
          500: '#09 0C11',
          600: '#070A0F',
          700: '#05080C',
          800: '#030609',
          900: '#010305',
        },
        cyan: {
          DEFAULT: '#22D3EE',
          50: '#E5F9FD',
          100: '#CCF3FB',
          200: '#99E7F7',
          300: '#66DBF3',
          400: '#33CFEF',
          500: '#22D3EE',
          600: '#0BA5C7',
          700: '#087B95',
          800: '#055164',
          900: '#032832',
        },
        teal: {
          DEFAULT: '#00FF7F',
          50: '#E5FFF4',
          100: '#CCFFE9',
          200: '#99FFD3',
          300: '#66FFBD',
          400: '#33FFA7',
          500: '#00FF7F',
          600: '#00CC66',
          700: '#00994C',
          800: '#006633',
          900: '#003319',
        },
      },
      fontFamily: {
        sans: [
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'Inter',
          'Geist',
          '"Helvetica Neue"',
          'Arial',
          'sans-serif',
        ],
      },
      animation: {
        'gradient-x': 'gradient-x 3s ease infinite',
        'speed-lines': 'speed-lines 2s linear infinite',
        'float': 'float 6s ease-in-out infinite',
        'glow-pulse': 'glow-pulse 2s ease-in-out infinite',
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'scale-in': 'scaleIn 0.3s ease-out',
      },
      keyframes: {
        'gradient-x': {
          '0%, 100%': {
            'background-position': '0% 50%',
          },
          '50%': {
            'background-position': '100% 50%',
          },
        },
        'speed-lines': {
          '0%': {
            transform: 'translateX(0)',
          },
          '100%': {
            transform: 'translateX(100px)',
          },
        },
        'float': {
          '0%, 100%': {
            transform: 'translateY(0)',
          },
          '50%': {
            transform: 'translateY(-10px)',
          },
        },
        'glow-pulse': {
          '0%, 100%': {
            'box-shadow': '0 0 20px rgba(34, 211, 238, 0.2)',
          },
          '50%': {
            'box-shadow': '0 0 40px rgba(34, 211, 238, 0.4)',
          },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.9)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(circle at center, var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
      backdropBlur: {
        xs: '2px',
      },
      boxShadow: {
        'glow-cyan': '0 0 20px rgba(34, 211, 238, 0.3)',
        'glow-cyan-lg': '0 0 30px rgba(34, 211, 238, 0.4)',
        'glow-teal': '0 0 20px rgba(0, 255, 127, 0.3)',
        'glow-teal-lg': '0 0 30px rgba(0, 255, 127, 0.4)',
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      maxWidth: {
        '8xl': '88rem',
        '9xl': '96rem',
      },
    },
  },
  plugins: [],
};

export default config;