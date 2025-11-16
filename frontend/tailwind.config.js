/** @type {import('tailwindcss').Config} */
export default {
    darkMode: "class",
    content: [
      "./index.html",
      "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
      extend: {
        colors: {
          "dark-bg-primary": "#0f0f0f", // your custom color
        },
      },
    },
    plugins: [],
  };
  