/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      boxShadow: {
        glow: '0 18px 45px rgba(56, 189, 248, 0.18)',
      },
      backgroundImage: {
        'hero-grid': 'radial-gradient(circle at top, rgba(148,163,184,0.08), transparent 35%), linear-gradient(135deg, #06111f 0%, #0b1730 45%, #020617 100%)',
      },
      colors: {
        brand: {
          900: '#07111F',
          800: '#0F172A',
          700: '#14233D',
          gold: '#D4AF37',
          ice: '#E5F3FF',
        },
      },
    },
  },
  plugins: [],
};
