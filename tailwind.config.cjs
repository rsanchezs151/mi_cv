/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx,jsx,js}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['system-ui', 'ui-sans-serif', 'Inter', 'sans-serif']
      },
      colors: {
        primary: {
          50: '#f0fdfa',
          100: '#ccfbf1',
          200: '#99f6e4',
          300: '#5eead4',
          400: '#2dd4bf',
          500: '#14b8a6',
          600: '#0d9488',
          700: '#0f766e',
          800: '#115e59',
          900: '#134e4a'
        },
        surface: {
          light: '#fafaf9',
          lightMuted: '#f5f5f4',
          dark: '#18181b',
          darkMuted: '#27272a'
        }
      },
      boxShadow: {
        'glow-primary': '0 0 40px rgba(20, 184, 166, 0.2)',
        'soft': '0 2px 8px rgba(0,0,0,0.04)',
        'soft-dark': '0 2px 12px rgba(0,0,0,0.25)'
      }
    }
  },
  plugins: []
};

