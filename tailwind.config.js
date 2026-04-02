/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cockpit: {
          bg: '#0B0F14',
          panel: '#121821',
          surface: '#1A2230',
          primary: '#00A8FF',
          secondary: '#A259FF',
          accent: '#00FFB2',
          warning: '#FFD166',
          border: '#2A3445',
          textPrimary: '#EAF2FF',
          textSecondary: '#A8B3C7',
          textMuted: '#5B6575',
          textInput: '#0B0F14',
        },
      },
      boxShadow: {
        'cockpit-glow':
          '0 0 20px rgba(0, 168, 255, 0.35), 0 0 40px rgba(0, 168, 255, 0.15)',
        'cockpit-glow-lg':
          '0 0 28px rgba(0, 168, 255, 0.5), 0 0 56px rgba(0, 168, 255, 0.22)',
        'cockpit-inset': 'inset 0 2px 8px rgba(0, 0, 0, 0.55)',
        'cockpit-glow-danger':
          '0 0 20px rgba(220, 38, 38, 0.4), 0 0 36px rgba(220, 38, 38, 0.18)',
      },
      transitionTimingFunction: {
        cockpit: 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
    },
  },
  plugins: [],
}
