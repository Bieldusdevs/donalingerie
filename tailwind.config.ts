import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        gold: {
          DEFAULT: '#D4AF37',
          light: '#E9D488',
          soft: '#C9B458',
          dark: '#A8862A',
        },
        champagne: {
          DEFAULT: '#F7F1E8',
          light: '#FBF8F2',
          dark: '#EFE6D8',
        },
        noir: {
          DEFAULT: '#1A1A1A',
          soft: '#2A2A2A',
          muted: '#6B6B6B',
        },
      },
      fontFamily: {
        serif: ['var(--font-playfair)', 'Georgia', 'serif'],
        display: ['var(--font-cormorant)', 'Georgia', 'serif'],
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        poppins: ['var(--font-poppins)', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        luxe: '0.35em',
      },
      boxShadow: {
        luxe: '0 24px 60px -18px rgba(26, 26, 26, 0.18)',
        'luxe-sm': '0 10px 30px -12px rgba(26, 26, 26, 0.14)',
        'gold-glow': '0 0 50px rgba(212, 175, 55, 0.28)',
        'gold-soft': '0 8px 40px -8px rgba(212, 175, 55, 0.35)',
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(120deg, #A8862A 0%, #D4AF37 35%, #F3E2A0 55%, #D4AF37 75%, #A8862A 100%)',
        'champagne-radial': 'radial-gradient(ellipse at top, #FBF8F2 0%, #F7F1E8 55%, #EFE6D8 100%)',
        'noir-fade': 'linear-gradient(180deg, rgba(26,26,26,0) 0%, rgba(26,26,26,0.65) 100%)',
      },
      keyframes: {
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(28px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.85', transform: 'scale(1.04)' },
        },
      },
      animation: {
        'fade-up': 'fadeUp 0.8s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        shimmer: 'shimmer 4s linear infinite',
        marquee: 'marquee 32s linear infinite',
        float: 'float 6s ease-in-out infinite',
        'pulse-soft': 'pulseSoft 2.4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}

export default config
