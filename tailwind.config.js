/**** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f2f9ff',
          100: '#e6f2ff',
          200: '#bfe0ff',
          300: '#99cdff',
          400: '#4da8ff',
          500: '#1a8cff',
          600: '#0072f0',
          700: '#0059bf',
          800: '#00408f',
          900: '#00285f',
        }
      }
    },
  },
  plugins: [],
};
