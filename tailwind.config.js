/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        graycolor: "#2A2A2A",
        primarycolor: "#FF6000",
        greyG75: "#B3B3B3",
        linkColor: "#939393", //FFEFE6
        gray1: "#FFEFE6",
        blackColor: "#1A2716",
      }
    },
  },
  plugins: [],
}

