/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],

  theme: {
    extend: {
      colors: {
        brand: {
          primary: "#F6C000",
          secondary: "#5A4700",
          bg: "#F7F4D8",
          surface: "#F3F0D2",
          input: "#ECE8D5",
          border: "#786100",
          page: "#F4F4F4",
        },
      },

      fontFamily: {
        pretendard: ["Pretendard", "sans-serif"],
      },

      fontSize: {
        hero: [
          "28px",
          {
            lineHeight: "140%",
            fontWeight: "700",
          },
        ],

        title: [
          "22px",
          {
            lineHeight: "140%",
            fontWeight: "700",
          },
        ],

        body: [
          "16px",
          {
            lineHeight: "150%",
            fontWeight: "500",
          },
        ],

        caption: [
          "14px",
          {
            lineHeight: "140%",
            fontWeight: "500",
          },
        ],

        button: [
          "18px",
          {
            lineHeight: "100%",
            fontWeight: "700",
          },
        ],
      },

      borderRadius: {
        card: "28px",
        button: "20px",
        input: "16px",
        nav: "32px",
      },

      spacing: {
        safe: "24px",
      },
    },
  },

  plugins: [],
};
