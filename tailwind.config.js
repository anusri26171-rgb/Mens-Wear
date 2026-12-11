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
          black: '#0B0B0B',
          charcoal: '#171717',
          red: '#E50914',
          'red-hover': '#C40812',
          white: '#FFFFFF',
          light: '#F3F3F3',
          grey: '#777777',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Oswald', 'Impact', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
