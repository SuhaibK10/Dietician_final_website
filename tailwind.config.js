/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        bg:   { DEFAULT: '#060606', 2: '#0c0c0c', 3: '#121212' },
        card: { DEFAULT: '#151515', 2: '#1a1a1a' },
        gold: { DEFAULT: '#c8a55a', light: '#e6cc83', dark: '#9a7d3a', glow: 'rgba(200,165,90,.12)' },
        mint: '#6ec89b',
        txt:  { DEFAULT: '#f2ede5', 2: '#a09890', 3: '#5c5550' },
      },
      fontFamily: {
        serif: ['Playfair Display', 'Georgia', 'serif'],
        sans:  ['Outfit', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        float:   { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-8px)' } },
        marquee: { '0%': { transform: 'translateX(0)' }, '100%': { transform: 'translateX(-50%)' } },
      },
      animation: {
        float:   'float 4.5s ease-in-out infinite',
        'float-slow': 'float 6s ease-in-out 1.5s infinite',
        marquee: 'marquee 40s linear infinite',
      },
    },
  },
  plugins: [],
};
