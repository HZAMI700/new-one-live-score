/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#0a0e17',
        surface: '#121a2b',
        surfaceLight: '#1a2438',
        border: '#2a3548',
        text: {
          primary: '#f0f4f8',
          secondary: '#8b9ab4',
          muted: '#5a6a7f',
        },
        accent: {
          football: '#22c55e',
          basketball: '#f97316',
          tennis: '#eab308',
          cricket: '#06b6d4',
          volleyball: '#ec4899',
          default: '#6366f1',
        },
        live: '#ef4444',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'pulse-live': 'pulse-live 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'score-flash': 'score-flash 0.6s ease-out',
      },
      keyframes: {
        'pulse-live': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.5' },
        },
        'score-flash': {
          '0%': { transform: 'scale(1)', opacity: '1' },
          '50%': { transform: 'scale(1.2)', opacity: '1' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};