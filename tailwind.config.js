/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#0B0B0F',
        panel: '#121218',
        panelHover: '#1A1A22',
        amberAccent: '#F59E0B',
        orangeAccent: '#F97316'
      },
      fontFamily: {
        jakarta: ['"Plus Jakarta Sans"', 'sans-serif']
      }
    }
  },
  plugins: []
};
