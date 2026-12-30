/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          red: '#0A0A0C',
          'red-dark': '#27272A',
          'red-soft': '#F4F4F5',
          black: '#0A0A0C',
          ink: '#17171B',
          muted: '#525560',
          dim: '#7A7E89',
          border: '#E6E8ED',
          surface: '#F7F8FA',
        },
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', '"Inter"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', '"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        'float-pill': '0 14px 34px -10px rgba(10, 10, 12, 0.12), 0 2px 6px rgba(10, 10, 12, 0.04)',
      }
    },
  },
  plugins: [],
}
