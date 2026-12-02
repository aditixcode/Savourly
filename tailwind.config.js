/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        basil: {
          forest: '#174C3C',
          'forest-hover': '#103A2D',
          sage: '#A8C686',
          'pale-sage': '#E8EDE5',
          ivory: '#F7F5EB',
          gold: '#E6B88A',
          charcoal: '#252923',
          muted: '#596154',
          border: '#DCE3D8',
        },
      },
      fontFamily: {
        sans: ['"Manrope"', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Fraunces"', 'Georgia', 'serif'],
        hand: ['"Caveat"', 'cursive'],
      },
      boxShadow: {
        card: '0 4px 20px -4px rgba(23, 76, 60, 0.07)',
        'card-hover': '0 14px 32px -8px rgba(23, 76, 60, 0.14)',
        float: '0 10px 26px -6px rgba(23, 76, 60, 0.28)',
      },
    },
  },
  plugins: [],
};
