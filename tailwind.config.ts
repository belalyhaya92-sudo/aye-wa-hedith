import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        cream: '#F7F1E6',
        paper: '#F7F7F7',
        highlight: '#C08950',
        'base-brown': '#493127',
        calm: '#EADFC9',
        'secondary-text': '#8A6A55',
        'dark-brown': '#2E1F18',
      },
      fontFamily: {
        tajawal: ['Tajawal', 'sans-serif'],
        amiri: ['Amiri', 'serif'],
      },
    },
  },
  plugins: [],
};
export default config;
