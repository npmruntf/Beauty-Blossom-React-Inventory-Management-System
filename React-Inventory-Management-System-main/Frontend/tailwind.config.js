/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        blossom: {
          50: "#FFF8F7",
          100: "#FCEAE7",
          200: "#F4CCC4",
          300: "#DEA99F",
          400: "#C98278",
          500: "#A85F58",
          600: "#854740",
          700: "#68352F",
          800: "#4D2925",
          900: "#351D1A"
        },
        sage: {
          50: "#F6F8F5",
          100: "#EAF0E7",
          200: "#CEDCC8",
          300: "#AABFA2",
          400: "#829D79",
          500: "#667E5F",
          600: "#506449",
          700: "#3F4F39",
          800: "#303B2C",
          900: "#242C21"
        }
      },
      boxShadow: {
        soft: "0 10px 30px rgba(76, 62, 54, 0.08)",
      }
    },
  },
  plugins: [
    require("@tailwindcss/forms"),
  ],
};
