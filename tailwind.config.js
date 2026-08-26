/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
    "./lib/**/*.{js,jsx}",
    "./services/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: "#665CF6",
        brandDark: "#5548E8",
        cloud: "#F6F7FB",
        line: "#EAECF0",
        ink: "#101828",
        muted: "#667085",
        mint: "#17B897"
      },
      boxShadow: {
        card: "0 10px 35px rgba(16,24,40,.06)"
      }
    }
  },
  plugins: []
};
