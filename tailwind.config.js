/** @type {import('tailwindcss').Config} */
export default {
    content: [
      "./index.html",
      "./src/**/*.{js,jsx,ts,tsx}"
    ],
    darkMode: 'class', // pakai class 'dark'
    theme: {
      extend: {
        fontFamily: {
          manrope: ['Manrope', 'sans-serif']
        },
        colors: {
          primary: '#5044E5',
        },
      },
    },
    plugins: [],
  }
  