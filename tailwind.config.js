/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        pine: { DEFAULT: '#06392F', deep: '#042A23', line: '#1F5A4C' },
        leaf: '#0B6B54',
        gold: { DEFAULT: '#FFB81C', soft: '#FFD877' },
        mint: '#CFE8DC',
        mist: '#EFF5F2',
        line: '#D3E0DA',
        ink: { DEFAULT: '#10211C', soft: '#465A52' },
      },
      fontFamily: {
        sans: ['"Instrument Sans"', 'Alexandria', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
