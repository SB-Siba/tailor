import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        burgundy: {
          DEFAULT: '#421626',
          deep: '#2D0E19',
          light: '#5A2035',
        },
        wine: {
          DEFAULT: '#681F3C',
          muted: '#7D2C4C',
        },
        gold: {
          DEFAULT: '#C8A66A',
          light: '#DFC38F',
          dark: '#A38249',
        },
        ivory: {
          DEFAULT: '#F8F3EA',
          warm: '#F2E9DA',
          pure: '#FDFBF7',
        },
        rose: {
          DEFAULT: '#D9A8AE',
          soft: '#E7C5C9',
          dusty: '#B77F86',
        },
        charcoal: {
          DEFAULT: '#252024',
          soft: '#3B3439',
          muted: '#61585E',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        script: ['"Great Vibes"', 'cursive'],
      },
      backgroundImage: {
        'royal-gradient': 'linear-gradient(135deg, #421626 0%, #681F3C 55%, #2D0E19 100%)',
        'ivory-gradient': 'linear-gradient(180deg, #FDFBF7 0%, #F8F3EA 50%, #F2E9DA 100%)',
        'gold-sheen': 'linear-gradient(110deg, #A38249 0%, #C8A66A 45%, #DFC38F 60%, #C8A66A 100%)',
      },
      boxShadow: {
        editorial: '0 24px 60px -18px rgba(66, 22, 38, 0.16)',
        gold: '0 10px 30px -10px rgba(200, 166, 106, 0.35)',
      },
      borderRadius: {
        editorial: '0.25rem',
      },
    },
  },
  plugins: [],
};

export default config;
