// tailwind.config.js
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,jsx,ts,tsx}", // ✅ important pour scanner tes fichiers JSX
      ],
    theme: {
      extend: {
        colors: {   // ✅ mettre "colors" et pas "color"
          primary: "#ff8901",
          secondary: "#fb923c",
        },
        container: {
          center: true,
          padding: {
            DEFAULT: "1rem",
            sm: "2rem",
            lg: "4rem",
            xl: "5rem",
            "2xl": "6rem",
          },
        },
      },
    },
    plugins: [],
  }
  