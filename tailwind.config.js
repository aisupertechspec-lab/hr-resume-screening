/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#e7ecf3',
          100: '#c3cfe0',
          200: '#9bafc9',
          300: '#7290b2',
          400: '#5479a1',
          500: '#366290',
          600: '#2f5783',
          700: '#264870',
          800: '#1e3a5e',
          900: '#0b1a33',
          950: '#060e1f',
        },
        cyan: {
          50: '#ecfeff',
          100: '#cffafe',
          200: '#a5f3fc',
          300: '#67e8f9',
          400: '#22d3ee',
          500: '#06b6d4',
          600: '#0891b2',
          700: '#0e7490',
          800: '#155e75',
          900: '#164e63',
        },
      },
      boxShadow: {
        'cyan-glow': '0 0 20px rgba(6, 182, 212, 0.25)',
        'cyan-glow-lg': '0 0 40px rgba(6, 182, 212, 0.3)',
        'navy-lg': '0 10px 40px rgba(11, 26, 51, 0.15)',
      },
    },
  },
  plugins: [],
};
