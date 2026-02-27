/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        heading: ['Cinzel', 'serif'],
        body: ['Inter', 'sans-serif'],
      },
      colors: {
        brand: {
          dark: '#0b1a2f',
          deep: '#102544',
          accent: '#1e4e8c',
          light: '#4f86c6',
          soft: '#eef4fb',
          muted: '#44556f',
          line: '#d7e3f3',
        },
      },
      boxShadow: {
        warm: '0 18px 45px rgba(8, 24, 49, 0.24)',
      },
    },
  },
  plugins: [],
}
