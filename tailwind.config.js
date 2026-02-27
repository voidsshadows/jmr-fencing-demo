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
          dark: '#2B1A10',
          wood: '#A66B1F',
          gold: '#C58A2B',
          tan: '#EED8AE',
          cream: '#F8EED9',
        },
      },
      boxShadow: {
        warm: '0 18px 45px rgba(54, 30, 12, 0.18)',
      },
      backgroundImage: {
        'hero-glow': 'radial-gradient(circle at 10% 10%, rgba(197,138,43,0.25), transparent 40%), radial-gradient(circle at 90% 90%, rgba(43,26,16,0.25), transparent 35%)',
      },
    },
  },
  plugins: [],
}
