/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#F9F7FC',
        card: '#FFFFFF',
        lavender: '#EEE4F9',
        'lavender-light': '#F5EEFC',
        'lavender-dark': '#E2D4F2',
        'primary-violet': '#67379C',
        'bright-violet': '#894FBE',
        'deep-violet': '#4E2779',
        text: '#261F33',
        'muted-text': '#696077',
        border: '#D8CBE5',
        'border-light': '#E9E0F2',
        success: '#359769',
        'success-light': '#EBF7F1',
        warning: '#D6802B',
        'warning-light': '#FDF3E9',
        danger: '#CD495B',
        'danger-light': '#FDEEEF',
        info: '#4676BE',
        'info-light': '#EEF4FC',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        card: '0 4px 20px -2px rgba(103, 55, 156, 0.05), 0 2px 6px -1px rgba(0, 0, 0, 0.02)',
        'card-hover': '0 12px 32px -4px rgba(103, 55, 156, 0.12), 0 4px 12px -2px rgba(0, 0, 0, 0.03)',
        'button-violet': '0 4px 16px -2px rgba(103, 55, 156, 0.35)',
        'glow-violet': '0 0 24px -4px rgba(103, 55, 156, 0.25)',
        'glow-lavender': '0 0 20px 0 rgba(238, 228, 249, 0.8)',
        subtle: '0 1px 3px 0 rgba(0, 0, 0, 0.04), 0 1px 2px 0 rgba(0, 0, 0, 0.02)',
      },
      borderRadius: {
        '2xl': '16px',
        '3xl': '24px',
        '4xl': '32px',
      },
      animation: {
        'fade-in': 'fadeIn 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
        'slide-up': 'slideUp 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
        'slide-left': 'slideLeft 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
        'pulse-subtle': 'pulseSubtle 3s infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(12px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideLeft: {
          '0%': { transform: 'translateX(100%)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.6' },
        }
      }
    },
  },
  plugins: [],
}
