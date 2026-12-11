/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0A0A0A',
        panel: '#111111',
        paper: '#F5F5F5',
        muted: '#A3A3A3',
        acid: '#CCFF00',
        line: '#292929',
      },
      fontFamily: {
        display: ['Archivo Black', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
};