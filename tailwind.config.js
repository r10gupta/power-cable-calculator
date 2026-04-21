/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        nokia: {
          blue: '#124191',
          'blue-dark': '#0d2e6a',
          'blue-light': '#1a5abf',
          'blue-50': '#e8f0fc',
          'blue-100': '#c5d8f7',
          cyan: '#00b8f1',
          gray: '#f4f5f7',
          'gray-dark': '#2d3748',
          'gray-mid': '#718096',
          success: '#2ea84a',
          warning: '#f59e0b',
          danger: '#e53e3e',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        'nokia': '0 4px 24px rgba(18,65,145,0.12)',
        'nokia-lg': '0 8px 40px rgba(18,65,145,0.18)',
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-out',
        'slide-in': 'slideIn 0.35s ease-out',
        'pulse-soft': 'pulseSoft 2s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideIn: {
          '0%': { opacity: '0', transform: 'translateX(-16px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.75' },
        }
      }
    },
  },
  plugins: [],
}
