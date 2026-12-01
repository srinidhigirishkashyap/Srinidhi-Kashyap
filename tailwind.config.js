/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    screens: {
      sm: '640px',
      md: '768px',
      lg: '1000px',
      xl: '1280px',
      '2xl': '1536px',
    },
    extend: {
      colors: {
        navy: {
          DEFAULT: '#101820',
          dark: '#0A0F14',
          surface: '#151F2A',
          card: '#1B2633',
          border: '#243242',
        },
        ivory: {
          DEFAULT: '#F7F6F2',
          soft: '#FAF9F6',
          dark: '#EAE7DE',
        },
        gold: {
          DEFAULT: '#C5A46D',
          light: '#E6D7BD',
          hover: '#D4B782',
          dark: '#9E804D',
          subtle: 'rgba(197, 164, 109, 0.12)',
          border: 'rgba(197, 164, 109, 0.28)',
        },
        slate: {
          muted: '#687586',
          light: '#8C9BAE',
          dark: '#4B5563',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', '"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Inter"', '"Manrope"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        subtle: '0 4px 20px -2px rgba(16, 24, 32, 0.05)',
        card: '0 8px 30px -4px rgba(16, 24, 32, 0.08)',
        gold: '0 8px 24px -4px rgba(197, 164, 109, 0.18)',
      },
    },
  },
  plugins: [],
};
