/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          navy:       '#14213D', // deep navy — primary dark canvas & ink
          navyLight:  '#1C2D52', // elevated navy — cards on dark sections
          navyDeep:   '#0E172C', // deepest navy — subtle contrast bars
          cream:      '#F4EDE0', // warm cream — primary light canvas & light text
          creamLight: '#FAF6EE', // soft ivory — elevated cards on cream sections
          coral:      '#FF6B5B', // vibrant coral — primary accent & CTAs
          coralDeep:  '#E04F40', // refined coral — accessible text on cream
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'hero-mesh': 'radial-gradient(at 50% 0%, rgba(255,107,91,0.12) 0px, transparent 60%), radial-gradient(at 100% 20%, rgba(244,237,224,0.08) 0px, transparent 50%), radial-gradient(at 0% 50%, rgba(255,107,91,0.08) 0px, transparent 55%)',
        'card-gradient': 'linear-gradient(135deg, rgba(244,237,224,0.06) 0%, rgba(255,107,91,0.02) 100%)',
        'glow-gradient': 'linear-gradient(90deg, #FF6B5B 0%, #F4EDE0 50%, #14213D 100%)',
        'btn-gradient': 'linear-gradient(135deg, #FF6B5B 0%, #E85A4A 100%)',
      },
      boxShadow: {
        'glow-coral': '0 12px 32px -8px rgba(255,107,91,0.45)',
        'glow-navy':  '0 20px 45px -15px rgba(20,33,61,0.22)',
        'glass':      '0 8px 32px 0 rgba(14,23,44,0.35)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'shimmer': 'shimmer 2.5s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-10px)' },
        },
        shimmer: {
          '0%':   { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        }
      }
    },
  },
  plugins: [],
}
