import type { Config } from 'tailwindcss';

/**
 * Yahweh Kitchens & Interiors — editorial design tokens.
 * Mirrors the CSS custom properties declared in src/styles/index.css.
 */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#F5F2EC',
        sand: '#E9E2D7',
        ink: '#242321',
        stone: '#77736D',
        mist: '#B8B2A8',
        bronze: {
          DEFAULT: '#A77B57',
          dark: '#8E6544',
        },
        rust: '#9B4A2F',
        hairline: 'rgba(36, 35, 33, 0.12)',
        'hairline-dark': 'rgba(245, 242, 236, 0.14)',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Manrope', 'Inter', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        display: '-0.02em',
        eyebrow: '0.2em',
      },
      maxWidth: {
        editorial: '1380px',
        measure: '38rem',
      },
      borderRadius: {
        hair: '2px',
      },
      transitionTimingFunction: {
        architectural: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      screens: {
        xs: '400px',
      },
    },
  },
  plugins: [],
} satisfies Config;
