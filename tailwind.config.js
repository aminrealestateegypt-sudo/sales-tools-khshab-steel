/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        gold: {
          DEFAULT: '#C9A96E',
          light:   '#D4B87F',
          dark:    '#A8843E',
          muted:   'rgba(201,169,110,0.65)',
          subtle:  'rgba(201,169,110,0.14)',
          border:  'rgba(201,169,110,0.2)',
          border2: 'rgba(201,169,110,0.4)',
        },
        ink: {
          950: '#0A0A0A',
          900: '#111111',
          800: '#1A1A1A',
          700: '#222222',
          600: '#2A2A2A',
          500: '#363636',
          400: '#484848',
          300: '#5A5A5A',
          200: '#888888',
        },
        cream: {
          DEFAULT: '#F5F0E8',
          muted:   'rgba(245,240,232,0.7)',
          subtle:  'rgba(245,240,232,0.4)',
        },
        status: {
          available: '#7FE8A0',
          reserved:  '#C9A96E',
          sold:      '#E87F7F',
          blue:      '#93C5FD',
          purple:    '#D8B4FE',
          green:     '#86EFAC',
        }
      },
      fontFamily: {
        arabic: ['Cairo', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
