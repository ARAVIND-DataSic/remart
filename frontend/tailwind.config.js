/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#0F766E',
        secondary: '#14B8A6',
        accent: '#F97316',
        canvas: '#F8FAFC',
        ink: '#0F172A',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 12px 35px rgba(15, 23, 42, 0.08)',
        card: '0 8px 24px rgba(15, 118, 110, 0.10)',
      },
    },
  },
  plugins: [],
};
