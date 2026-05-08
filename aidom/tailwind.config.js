/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],

  theme: {
    extend: {
      colors: {
        brand: {
          primary: "#F6C000",
          secondary: "#4E3A00",
          bg: "#F7F6DC",
          surface: "#F5F2D8",
          input: "#ECE9D5",
          border: "#A68D43",
        },
      },

      fontFamily: {
        pretendard: ["Pretendard", "sans-serif"],
      },

      borderRadius: {
        mobile: "16px",
      },
    },
  },

  plugins: [],
};
