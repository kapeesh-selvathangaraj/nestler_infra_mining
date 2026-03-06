/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'display': ['Playfair Display', 'serif'],
        'mono': ['DM Mono', 'monospace'],
        'sans': ['DM Sans', 'sans-serif'],
      },
      colors: {
        stone: {
          50: '#fafaf9',
          100: '#f5f5f4',
          200: '#e7e5e4',
          300: '#d6d3d1',
          400: '#a8a29e',
          500: '#78716c',
          600: '#57534e',
          700: '#44403c',
          800: '#292524',
          900: '#1c1917',
          950: '#0c0a09',
        },
        amber: {
          50: '#fffbeb',
          100: '#fef3c7',
          200: '#fde68a',
          300: '#fcd34d',
          400: '#fbbf24',
          500: '#f59e0b',
          600: '#d97706',
          700: '#b45309',
          800: '#92400e',
          900: '#78350f',
          950: '#451a03',
        }
      },
      animation: {
        'crystal-float': 'cf 6s ease-in-out infinite',
        'crystal-float-2': 'cf2 8s ease-in-out infinite 1.2s',
        'crystal-float-3': 'cf 7s ease-in-out infinite .6s',
        'glint': 'glint 2.4s ease-in-out infinite',
        'slide-in': 'slideIn 0.25s ease',
        'fade-out': 'fadeOut 0.4s ease 3.8s forwards',
      },
      keyframes: {
        cf: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' }
        },
        cf2: {
          '0%, 100%': { transform: 'translateY(-4px)' },
          '50%': { transform: 'translateY(6px)' }
        },
        glint: {
          '0%, 100%': { opacity: '.3' },
          '50%': { opacity: '1' }
        },
        rot: {
          'from': { transform: 'rotate(0deg)' },
          'to': { transform: 'rotate(360deg)' }
        },
        slideIn: {
          'from': { opacity: '0', transform: 'translateY(-10px)' },
          'to': { opacity: '1', transform: 'none' }
        },
        fadeOut: {
          '0%': { opacity: '1' },
          '80%': { opacity: '1' },
          '100%': { opacity: '0' }
        }
      }
    },
  },
  plugins: [],
}
