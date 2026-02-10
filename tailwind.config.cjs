/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#07070B',
        night: '#0B0B14',
        violet: {
          900: '#12071F',
          800: '#1B0B2E',
          700: '#2A0F46',
          600: '#3B1363'
        },
        neon: {
          500: '#B6FF3B',
          400: '#C9FF71',
          300: '#D8FFA1'
        }
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(182,255,59,0.25), 0 0 40px rgba(182,255,59,0.15)',
        card: '0 10px 40px rgba(0,0,0,0.55)'
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui']
      },
      keyframes: {
        floaty: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' }
        },
        pulseGlow: {
          '0%, 100%': { opacity: 0.6 },
          '50%': { opacity: 1 }
        }
      },
      animation: {
        floaty: 'floaty 6s ease-in-out infinite',
        pulseGlow: 'pulseGlow 3s ease-in-out infinite'
      }
    }
  },
  plugins: []
}
