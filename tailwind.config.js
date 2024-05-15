/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      // Google Fonts
      fontFamily: {
        roboto: '"Roboto", sans-serif'
      }
    },
  },
  plugins: [
    require('daisyui'),
  ],
}

