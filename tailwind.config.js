/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ['class'],
  content: [
    './index.html',
    './src/**/*.{ts,tsx,js,jsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        // HYPHENE Design System
        hyphene: {
          navy: 'var(--hyphene-navy)',
          blue: 'var(--hyphene-blue)',
          'blue-light': 'var(--hyphene-blue-light)',
          'navy-dark': 'var(--surface)',
        },
        surface: {
          DEFAULT: 'var(--surface)',
          card: 'var(--surface-card)',
          raised: 'var(--surface-raised)',
          border: 'var(--surface-border)',
          hover: 'var(--surface-hover)',
        },
        brand: {
          primary: 'var(--hyphene-blue)',
          secondary: 'var(--hyphene-navy)',
          accent: 'var(--hyphene-blue-light)',
        },
        claimpilot: {
          DEFAULT: 'var(--claimpilot)',
          dark: 'var(--claimpilot-dark)',
          light: 'var(--claimpilot-light)',
        },
        nurseops: {
          DEFAULT: 'var(--nurseops)',
          dark: 'var(--nurseops-dark)',
          light: 'var(--nurseops-light)',
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'claimpilot-gradient': 'linear-gradient(135deg, #1B2A4A 0%, #3B9ED4 100%)',
        'nurseops-gradient': 'linear-gradient(135deg, #1B2A4A 0%, #3B9ED4 100%)',
        'hyphene-gradient': 'linear-gradient(135deg, #0F1623 0%, #1B2A4A 50%, #3B9ED4 100%)',
        'card-gradient': 'linear-gradient(135deg, rgba(21,30,45,0.9) 0%, rgba(26,36,56,0.8) 100%)',
      },
      boxShadow: {
        'glow-blue': '0 0 20px rgba(59,158,212,0.3)',
        'glow-purple': '0 0 20px rgba(124,58,237,0.3)',
        'card': '0 4px 24px rgba(0,0,0,0.4)',
        'card-hover': '0 8px 40px rgba(0,0,0,0.6)',
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-out',
        'slide-in': 'slideIn 0.3s ease-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'count-up': 'countUp 1s ease-out',
        'pulse-slow': 'pulse 3s infinite',
        'shimmer': 'shimmer 2s infinite',
      },
      keyframes: {
        fadeIn: { from: { opacity: '0' }, to: { opacity: '1' } },
        slideIn: { from: { transform: 'translateX(-10px)', opacity: '0' }, to: { transform: 'translateX(0)', opacity: '1' } },
        slideUp: { from: { transform: 'translateY(10px)', opacity: '0' }, to: { transform: 'translateY(0)', opacity: '1' } },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      borderRadius: {
        lg: '0.75rem',
        xl: '1rem',
        '2xl': '1.25rem',
      },
    },
  },
  plugins: [],
}
