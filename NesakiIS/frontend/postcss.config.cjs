module.exports = {
  plugins: {
    "@tailwindcss/postcss": {}, // CRITICAL FIX: Use the correctly scoped package name
    autoprefixer: {},
  },
};
