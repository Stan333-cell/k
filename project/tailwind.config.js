/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#0C0B0F',
        void: '#17151C',
        gunmetal: '#1E1E27',
        ivory: '#EDE8E1',
        dusk: '#A8A09A',
        steel: '#8A96A2',
        chrome: '#BDC8D1',
        'brand-amber': '#C8911A',
        'brand-molten': '#E8B84B',
        'brand-bronze': '#7A5410',
      },
      fontFamily: {
        display: ['Bebas Neue', 'Oswald', 'sans-serif'],
        body: ['DM Sans', 'Inter', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-forge': 'linear-gradient(to right, #7A5410, #C8911A, #E8B84B, #F0CB72)',
      },
    },
  },
  plugins: [],
};
