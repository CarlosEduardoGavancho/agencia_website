import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        playfair: ['var(--font-playfair)', 'serif'],
        lato: ['var(--font-lato)', 'sans-serif'],
      },
      colors: {
        charcoal: '#2a2d32', stone: '#87908f', olive: '#6e7049',
        earth: '#413d24', sand: '#f4e4ca', terracotta: '#894c2d',
      },
    },
  },
  plugins: [],
};
export default config;
