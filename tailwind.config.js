/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
    },
    extend: {
      colors: {
        'mystery': {
          950: '#0F172A',
          900: '#1E293B',
          800: '#334155',
          700: '#475569',
          600: '#64748B',
        },
        'gold': {
          400: '#FBBF24',
          500: '#F59E0B',
          600: '#D97706',
        },
        'crimson': {
          500: '#DC2626',
          600: '#B91C1C',
        },
      },
      fontFamily: {
        'display': ['"ZCOOL XiaoWei"', 'serif'],
        'body': ['"Noto Sans SC"', 'sans-serif'],
      },
      boxShadow: {
        'gold-glow': '0 0 20px rgba(245, 158, 11, 0.3)',
        'card': '0 10px 40px -10px rgba(0, 0, 0, 0.5)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-up': 'slideUp 0.4s ease-out',
        'pulse-gold': 'pulseGold 2s infinite',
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
        pulseGold: {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(245, 158, 11, 0.4)' },
          '50%': { boxShadow: '0 0 0 10px rgba(245, 158, 11, 0)' },
        },
      },
    },
  },
  plugins: [],
};
