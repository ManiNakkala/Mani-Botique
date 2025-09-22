/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'cream': {
          50: '#FAF7F2',
          100: '#F5F0E8',
          200: '#E8DDD0',
          300: '#DBC9B8',
          400: '#CEB6A0',
          500: '#C1A288',
          600: '#B08E70',
          700: '#8B6F58',
          800: '#6B5540',
          900: '#4A3A28'
        },
        'peach': {
          50: '#FFEEE6',
          100: '#FFE0D1',
          200: '#FFBFA3',
          300: '#FF9E75',
          400: '#FF7D47',
          500: '#FF5C19',
          600: '#E63E00',
          700: '#B82F00',
          800: '#8A2300',
          900: '#5C1700'
        },
        'rose-gold': {
          50: '#FDF2F8',
          100: '#FCE7F3',
          200: '#FBCFE8',
          300: '#F9A8D4',
          400: '#F472B6',
          500: '#E8B4B8',
          600: '#DB7093',
          700: '#BE5A83',
          800: '#A1457A',
          900: '#7F3572'
        },
        'gold': {
          50: '#FEFCF0',
          100: '#FEF8E1',
          200: '#FDF0C4',
          300: '#FCE7A6',
          400: '#FBDE88',
          500: '#D4AF37',
          600: '#B8941F',
          700: '#9C7A07',
          800: '#806000',
          900: '#644700'
        }
      },
      fontFamily: {
        serif: ['Playfair Display', 'serif'],
        sans: ['Inter', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'scale-in': 'scaleIn 0.2s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.95)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
      }
    },
  },
  plugins: [],
};