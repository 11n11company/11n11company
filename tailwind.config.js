/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: {
          DEFAULT: '#070709',
          elevated: '#0E0E12',
          surface: '#141419',
          border: '#22222A',
          'border-light': '#2E2E38',
        },
        ivory: {
          DEFAULT: '#F5F2EB',
          muted: '#A19E95',
          dim: '#6E6B64',
        },
        gold: {
          DEFAULT: '#C9A96E',
          light: '#E2C992',
          dark: '#9B7E46',
          muted: 'rgba(201, 169, 110, 0.14)',
        },
        agency: {
          bg: '#070709',
          'bg-subtle': '#0E0E12',
          'bg-muted': '#141419',
          black: '#F5F2EB',
          dark: '#141419',
          muted: '#A19E95',
          secondary: '#6E6B64',
          border: '#22222A',
          'border-light': '#2E2E38',
        }
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', '"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
        editorial: ['"Cormorant Garamond"', 'Georgia', 'serif'],
      },
      letterSpacing: {
        'widest-editorial': '0.2em',
        'widest-subtle': '0.15em',
      },
      boxShadow: {
        'subtle-device': '0 25px 50px -12px rgba(0, 0, 0, 0.08)',
        'phone-device': '0 25px 50px -12px rgba(0, 0, 0, 0.2)',
      }
    },
  },
  plugins: [],
}
