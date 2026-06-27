/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cyber: {
          bg: '#050816',
          deep: '#0A0F1F',
          purple: '#160B2E',
          panel: 'rgba(10, 15, 31, 0.72)',
          cyan: '#00F5FF',
          sky: '#38BDF8',
          pink: '#FF2E88',
          violet: '#8B5CF6',
          yellow: '#FCEE09',
          text: '#F8FAFC',
          muted: '#CBD5E1',
          faint: '#64748B',
          line: 'rgba(0, 245, 255, 0.24)',
        },
      },
      boxShadow: {
        cyber: '0 0 32px rgba(0, 245, 255, 0.16), inset 0 0 24px rgba(56, 189, 248, 0.04)',
        hover: '0 0 42px rgba(0, 245, 255, 0.24), 0 0 80px rgba(139, 92, 246, 0.12)',
        pink: '0 0 28px rgba(255, 46, 136, 0.22)',
        yellow: '0 0 22px rgba(252, 238, 9, 0.18)',
      },
      fontFamily: {
        display: ['Orbitron', 'Inter', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
