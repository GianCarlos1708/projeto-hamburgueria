// tailwind.config.js
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./**/*.{html,js}"],

  theme: {
    extend: {
      backgroundImage: {
        // MUDE ESTA LINHA: use o caminho relativo que o output.css já está gerando
        "home":"url('../Assets/bg.png')", // <-- Mude de '/assets/bg.jpg' para '../assets/bg.jpg'
      }
    },
  },
  plugins: [],
}