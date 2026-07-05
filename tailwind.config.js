/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        neon: {
          emerald: '#10b981',
          cyan: '#06b6d4',
          yellow: '#eab308',
        },
        dark: {
          900: '#030712',
          800: '#111827',
          700: '#1f2937',
          600: '#374151',
        },
      },
      animation: {
        'pulse-ring': 'pulse-ring 2s ease-in-out infinite',
        'energy-pulse': 'energy-pulse 2s ease-in-out infinite',
        'range-glow': 'range-glow 3s ease-in-out infinite',
      },
      keyframes: {
        'pulse-ring': {
          '0%, 100%': { transform: 'scale(0.95)', opacity: '0.5' },
          '50%': { transform: 'scale(1)', opacity: '0.8' },
        },
        'energy-pulse': {
          '0%, 100%': { opacity: '0.3' },
          '50%': { opacity: '1' },
        },
        'range-glow': {
          '0%, 100%': { strokeOpacity: '0.8' },
          '50%': { strokeOpacity: '1' },
        },
      },
      fontFamily: {
        orbitron: ['Orbitron', 'sans-serif'],
      },
    },
  },
  plugins: [],
};