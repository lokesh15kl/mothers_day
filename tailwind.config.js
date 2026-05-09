/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        blush: {
          50: '#fff1f5',
          100: '#ffe4ec',
          200: '#fecddc',
          300: '#f9a8c3',
          400: '#f472aa',
          500: '#ec4c8b',
          600: '#d92f70',
          700: '#b61f5a',
          800: '#8d1c48',
          900: '#5b102d',
        },
        velvet: {
          900: '#09060d',
          800: '#130b19',
          700: '#1b1224',
          600: '#261830',
        },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 40px rgba(255, 120, 160, 0.25)',
        glass: '0 24px 80px rgba(4, 4, 10, 0.45)',
      },
      backgroundImage: {
        'hero-radial': 'radial-gradient(circle at top, rgba(255, 119, 168, 0.22), transparent 55%)',
        'soft-grid': 'linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)',
      },
      keyframes: {
        glowPulse: {
          '0%, 100%': { opacity: '0.55', transform: 'scale(1)' },
          '50%': { opacity: '0.9', transform: 'scale(1.08)' },
        },
        drift: {
          '0%, 100%': { transform: 'translate3d(0, 0, 0)' },
          '50%': { transform: 'translate3d(0, -12px, 0)' },
        },
      },
      animation: {
        glowPulse: 'glowPulse 8s ease-in-out infinite',
        drift: 'drift 12s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
