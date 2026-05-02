/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'dark-blue':  '#002B7F',
        'nfl-red':    '#CE1126',
        'light-blue': '#003DA5',
        'tsa-yellow': '#FCD116',
      },
      fontFamily: {
        ntf:   ['"Ntf Grand"', 'Impact', 'sans-serif'],
        rubik: ['Rubik', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
