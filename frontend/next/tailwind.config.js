/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#001A35',
          900: '#002B57',
          800: '#063B70',
          700: '#0E4E8E',
          600: '#1B63AB',
        },
        ice: {
          50: '#F0F9FA',
          100: '#E0F2F4',
          200: '#C2E5E8',
          300: '#A8DADC',
          400: '#7EBDC2',
          500: '#457B9D',
          600: '#1D3557',
        },
      },
    },
  },
  plugins: [],
};
