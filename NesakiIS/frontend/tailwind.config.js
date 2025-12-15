/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", // This line is required to scan all your React components
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};
