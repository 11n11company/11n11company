/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        alabaster: {
          DEFAULT: '#F8F6F1',
          soft: '#FAF9F5',
          card: '#FFFFFF',
          border: '#E9E4D8',
          'border-light': '#F0ECE3',
        },
        ink: {
          DEFAULT: '#181714',
          muted: '#5C5850',
          dim: '#8F8A7F',
        },
        obsidian: {
          DEFAULT: '#181714',
          elevated: '#F3F0E8',
          surface: '#FFFFFF',
          border: '#E9E4D8',
          'border-light': '#F0ECE3',
        },
        ivory: {
          DEFAULT: '#181714',
          muted: '#5C5850',
          dim: '#8F8A7F',
        },
        gold: {
          DEFAULT: '#C5A56A',
          light: '#DFC592',
          dark: '#A38348',
          muted: 'rgba(197, 165, 106, 0.14)',
        },
        agency: {
          bg: '#F8F6F1',
          'bg-subtle': '#F3F0E8',
          'bg-muted': '#FFFFFF',
          black: '#181714',
          dark: '#262420',
          muted: '#5C5850',
          secondary: '#8F8A7F',
          border: '#E9E4D8',
          'border-light': '#F0ECE3',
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
