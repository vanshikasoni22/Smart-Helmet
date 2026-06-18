/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          50:  '#EFF4FB',
          100: '#D6E4F0',
          200: '#ADC8E2',
          300: '#7AABC9',
          400: '#4A8DB3',
          500: '#2563EB',
          600: '#1D4ED8',
          700: '#1E3A8A',
          800: '#1E2E5A',
          900: '#0F2D52',
          950: '#091929',
        },
        gov: {
          bg:        '#F8FAFC',
          card:      '#FFFFFF',
          border:    '#E2E8F0',
          divider:   '#CBD5E1',
          text:      '#1E293B',
          muted:     '#64748B',
          light:     '#94A3B8',
          primary:   '#0F2D52',
          accent:    '#2563EB',
          success:   '#16A34A',
          warning:   '#D97706',
          danger:    '#DC2626',
          pending:   '#EA580C',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'card':  '0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04)',
        'panel': '0 4px 6px -1px rgba(0,0,0,0.05), 0 2px 4px -1px rgba(0,0,0,0.04)',
        'modal': '0 10px 25px rgba(0,0,0,0.08)',
      },
      animation: {
        'fade-in':    'fadeIn 0.3s ease',
        'count-up':   'countUp 0.6s ease',
        'slide-in-r': 'slideInRight 0.25s ease',
      },
      keyframes: {
        fadeIn: {
          '0%':   { opacity: '0', transform: 'translateY(6px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideInRight: {
          '0%':   { opacity: '0', transform: 'translateX(20px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
      }
    },
  },
  plugins: [],
}
