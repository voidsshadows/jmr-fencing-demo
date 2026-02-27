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
          dark: '#1f2937',
          accent: '#8b5e3c',
          soft: '#f7f4f1',
          muted: '#4b5563',
          line: '#e5e7eb',
        },
      },
      boxShadow: {
        warm: '0 18px 45px rgba(0,0,0,0.14)',
      },
    },
  },
  plugins: [],
}
