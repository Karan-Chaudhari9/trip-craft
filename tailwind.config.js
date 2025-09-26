/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'light-blue': '#8ECAE6',
        'medium-blue': '#219EBC',
        'deep-navy': '#023047',
        'warm-orange': '#FFB703',
        'bright-orange': '#FB8500',
        'light-gray': '#F8F9FA',
      }
    },
  },
  plugins: [],
} 