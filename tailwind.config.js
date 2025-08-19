/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class', // 👈 this is the key
  content: [
    './app/**/*.{js,ts,jsx,tsx}', 
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {},
  },
  plugins: [require('@tailwindcss/line-clamp')],
}
