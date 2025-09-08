/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./src/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        ivory: "#FFFFF0",
        "brand-pink": "#ff6b9a",
        "brand-blue": "#4f8cff",
        "brand-mustard": "#D1A12A"
      }
    }
  },
  plugins: []
};
