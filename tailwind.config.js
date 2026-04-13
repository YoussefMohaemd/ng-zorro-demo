/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./src/**/*.{html,ts,scss}'],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          'Inter',
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'Roboto',
          'sans-serif',
        ],
      },

      colors: {
        bg: 'var(--bg)',
        surface: 'var(--surface)',
        surfaceSoft: 'var(--surface-soft)',
        text: 'var(--text)',
        textMuted: 'var(--text-muted)',
        border: 'var(--border)',

        primary: 'var(--primary)',
        success: 'var(--success)',
        danger: 'var(--danger)',
      },

      backgroundImage: {
        primary: 'linear-gradient(135deg, var(--primary-start), var(--primary-end))',
      },

      boxShadow: {
        glass: '0 8px 32px rgba(31, 38, 135, 0.08)',
        'glass-md': '0 20px 44px -8px rgba(31, 38, 135, 0.12)',
        'glass-lg': '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
        'glass-xl': '0 28px 60px -15px rgba(0, 0, 0, 0.22)',
        glow: '0 0 0 8px rgba(59, 130, 246, 0.12)',
        'glow-primary': '0 0 0 3px rgba(59, 130, 246, 0.3)',
        'glow-success': '0 0 0 3px rgba(16, 185, 129, 0.3)',
      },

      backdropBlur: {
        xs: '4px',
      },

      animation: {
        'fade-in': 'fadeIn 0.4s ease-out',
        'fade-in-up': 'fadeInUp 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
        shimmer: 'shimmer 1.5s infinite',
        pulseGlow: 'pulseGlow 2s ease-in-out infinite',
        scaleHover: 'scaleHover 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
      },

      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(59, 130, 246, 0.4)' },
          '50%': { boxShadow: '0 0 0 20px rgba(59, 130, 246, 0)' },
        },
      },
    },
  },
  plugins: [],
};
