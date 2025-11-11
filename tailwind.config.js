/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}", // angular templates and ts standalone components
  ],
  theme: {
    extend: {
      colors: {
        primary: '#0f172a', // dark navy
        accent: '#0ea5a4',  // teal-ish
        surface: '#f8fafc', // light background
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
