/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'romantic-pink': '#FFD1DC',
        'soft-pink': '#fbcfe8',
        'deep-pink': '#db2777',
        'romantic-purple': '#c084fc',
        'midnight': '#0f172a',
      },
      fontFamily: {
        'heading': ['"Dancing Script"', 'cursive'],
        'body': ['Outfit', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
