/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#F5EFE6',
        paper: '#FBF8F3',
        ink: '#121212',
        muted: '#55524D',
        faint: '#8C877F',
        line: '#E3DCD0',
        sky: '#3B82F6',
        'sky-soft': '#D6E6FF',
        pink: '#F7A8C8',
        tang: '#FDA45C',
        lime: '#C8F07A',
        cornflower: '#9CC3FA',
      },
      fontFamily: {
        display: ['Anton', 'Impact', 'ui-sans-serif', 'sans-serif'],
        script: ['"Great Vibes"', 'cursive'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      maxWidth: { shell: '1240px', prose: '62ch' },
      boxShadow: {
        card: '0 1px 0 rgba(18,18,18,0.06), 0 18px 40px -24px rgba(18,18,18,0.35)',
        pop: '0 14px 30px -12px rgba(18,18,18,0.35)',
      },
      keyframes: {
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-8px)' } },
      },
      animation: { float: 'float 5s ease-in-out infinite' },
    },
  },
  plugins: [],
}
