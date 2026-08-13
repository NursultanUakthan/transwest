/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: '1.25rem', sm: '1.5rem', lg: '2rem', xl: '2.5rem' },
      screens: { '2xl': '1320px' },
    },
    extend: {
      colors: {
        ink: {
          DEFAULT: '#0A1220',
          900: '#0A1220',
          800: '#111C2E',
          700: '#1A283E',
          600: '#27384F',
        },
        brand: {
          50: '#EEF4FF',
          100: '#D9E5FF',
          200: '#B7CDFF',
          300: '#8AACFF',
          400: '#5583F5',
          500: '#2E5CE0',
          600: '#1C43BC',
          700: '#163496',
          800: '#132A78',
          900: '#0F2260',
        },
        signal: {
          DEFAULT: '#FFC629',
          400: '#FFD65C',
          500: '#FFC629',
          600: '#E5A800',
        },
        steel: {
          50: '#F6F7F9',
          100: '#ECEEF2',
          200: '#DCE0E7',
          300: '#BFC6D2',
          400: '#939DAF',
          500: '#6C778B',
          600: '#515B6D',
          700: '#3E4757',
          800: '#2A3140',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      letterSpacing: { tightest: '-0.045em' },
      maxWidth: { '8xl': '90rem' },
      boxShadow: {
        card: '0 1px 2px rgba(10,18,32,.04), 0 8px 24px -12px rgba(10,18,32,.18)',
        lift: '0 24px 60px -24px rgba(10,18,32,.45)',
      },
      backgroundImage: {
        'grid-fade':
          'linear-gradient(to bottom, rgba(255,255,255,.06) 1px, transparent 1px), linear-gradient(to right, rgba(255,255,255,.06) 1px, transparent 1px)',
      },
      keyframes: {
        rise: { '0%': { opacity: 0, transform: 'translateY(18px)' }, '100%': { opacity: 1, transform: 'none' } },
        marquee: { '0%': { transform: 'translateX(0)' }, '100%': { transform: 'translateX(-50%)' } },
      },
      animation: {
        rise: 'rise .6s cubic-bezier(.22,1,.36,1) both',
        marquee: 'marquee 32s linear infinite',
      },
    },
  },
  plugins: [],
}
