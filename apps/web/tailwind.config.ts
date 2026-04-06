import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: 'class',
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ['Lora', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        primary: {
          DEFAULT: '#1B3A6B',
          50: '#EEF3FB',
          100: '#D4E1F5',
          200: '#A9C2EB',
          300: '#7EA4E0',
          400: '#5385D5',
          500: '#2867CA',
          600: '#1B3A6B',
          700: '#142D52',
          800: '#0D1F3A',
          900: '#071222',
        },
        accent: {
          DEFAULT: '#C9A84C',
          50: '#FBF6EA',
          100: '#F5E9C8',
          200: '#EBD291',
          300: '#E0BC5A',
          400: '#C9A84C',
          500: '#A8893E',
          600: '#876A30',
          700: '#664B22',
          800: '#452C14',
          900: '#240D06',
        },
        surface: {
          DEFAULT: '#F7F4EF',
          dark: '#1C1917',
        },
        parchment: '#F7F4EF',
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '112': '28rem',
        '128': '32rem',
      },
      borderRadius: {
        'xl': '0.75rem',
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
      boxShadow: {
        'parchment': '0 2px 8px rgba(27, 58, 107, 0.08)',
        'gold': '0 2px 12px rgba(201, 168, 76, 0.25)',
      },
    },
  },
  plugins: [],
}

export default config
