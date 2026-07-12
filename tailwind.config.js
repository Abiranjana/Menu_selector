/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          DEFAULT: '#C8840A',
          light: '#E5A820',
          dark: '#A66D08',
          50: '#FDF6EC',
          100: '#FAE8C8',
          200: '#F5D08F',
          300: '#E5B44A',
          400: '#D49A1F',
          500: '#C8840A',
          600: '#A66D08',
          700: '#845706',
          800: '#634005',
          900: '#422A03',
        },
        cream: {
          DEFAULT: '#FDF6EC',
          dark: '#F5EDDE',
          darker: '#EDE3CE',
        },
        forest: {
          DEFAULT: '#2E7D52',
          light: '#3A9D68',
          dark: '#245F3F',
          50: '#ECFDF3',
          100: '#D1FAE5',
          200: '#A7F3D0',
          500: '#2E7D52',
          600: '#245F3F',
          700: '#1B4830',
        },
        charcoal: {
          DEFAULT: '#1A1A1A',
          light: '#333333',
          lighter: '#555555',
        },
        muted: {
          DEFAULT: '#8E8E8E',
          light: '#B0B0B0',
          dark: '#6E6E6E',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'card': '0 1px 3px rgba(0, 0, 0, 0.06), 0 1px 2px rgba(0, 0, 0, 0.04)',
        'card-hover': '0 10px 25px rgba(0, 0, 0, 0.08), 0 4px 10px rgba(0, 0, 0, 0.04)',
        'elevated': '0 20px 40px rgba(0, 0, 0, 0.1)',
      },
      borderRadius: {
        'xl': '12px',
        '2xl': '16px',
        '3xl': '24px',
      },
      letterSpacing: {
        'widest-plus': '0.2em',
      },
      animation: {
        'fade-in': 'fadeIn 0.4s ease-out',
        'slide-up': 'slideUp 0.4s ease-out',
        'slide-in-right': 'slideInRight 0.3s ease-out',
        'scale-in': 'scaleIn 0.3s ease-out',
        'pulse-soft': 'pulseSoft 2s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideInRight: {
          '0%': { opacity: '0', transform: 'translateX(20px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.7' },
        },
      },
    },
  },
  plugins: [],
};
