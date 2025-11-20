/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    screens: {
      ssm: { min: "400px" },
      sm: { min: "575px" },
      md: { min: "768px" },
      "2md": { max: "767px" },
      "2sm": { max: "575px" },
      lg: { min: "992px" },
      xl: { min: "1200px" },
      "2xl": { min: "1536px" },
    },
    extend: {
      fontFamily: {
        sans: ["Open Sans", "sans-serif"],
        exo: ["Exo", "sans-serif"],
      },
      colors: {
        grey: "#7a7977",
        afterHovergrey: "#211e19",
        secondary: "#aba294",
        redorange: "hsl(2,45%,64%)",
      },

      container: {
        center: true,
      },
      boxShadow: {
        cardShadow: "-4px 0 14px 6px rgba(0,0,0,.43)",
      },
    },
  },
  plugins: [],
};
