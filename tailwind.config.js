/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#FFFBF3',
        paper: '#FFFDF8',
        ink: '#18122E',
        inksoft: '#4A4560',
        line: '#EDE6DA',
        electric: '#2563EB',
        violet2: '#7C3AED',
        coral: '#FF5A3C',
        emerald2: '#059669',
        indigo2: '#4F46E5',
        cyan2: '#0891B2',
        purple2: '#9333EA',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Fraunces', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(24,18,46,.04), 0 12px 32px -12px rgba(24,18,46,.12)',
        lift: '0 2px 4px rgba(24,18,46,.05), 0 24px 48px -16px rgba(24,18,46,.18)',
        glow: '0 12px 40px -8px rgba(124,58,237,.35)',
      },
      borderRadius: { '4xl': '2rem' },
    },
  },
  plugins: [],
};
