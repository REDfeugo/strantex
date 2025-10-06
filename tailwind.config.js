module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          100: "#E9F2FF",
          500: "#0C66E4",
          600: "#0055CC",
        },
        neutral: {
          100: "#F4F5F7",
          700: "#344563",
          900: "#091E42",
        },
        success: "#22A06B",
        danger: "#EF5C48",
        warning: "#F5CD47",
        purple: "#8270DB",
      },
    },
  },
  plugins: [],
};
