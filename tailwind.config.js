/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        beige: '#E6DDC4',
        darkbg: '#0F0F0F',
        darkcard: '#141414',
        bordergray: '#2A2A2A'
      },
    },
  },
  plugins: [],
};
