/** @type {import('tailwindcss').Config} */
// IJF Foundation design system.
// Structure and proportions follow the Zaidan Home V2 reference (Outfit display type,
// DM Sans body, square-cornered controls, deep-colour feature bands and pastel tiles);
// the palette is drawn from the IJF logo: navy blue, coral red and sun yellow.
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    screens: {
      xs: '400px',
      sm: '640px',
      md: '768px',
      lg: '1024px',
      xl: '1280px',
      '2xl': '1536px',
    },
    extend: {
      colors: {
        ink: { DEFAULT: '#15233D', soft: '#3D4556', mute: '#5B6375' },
        deep: { DEFAULT: '#0F3A63', 900: '#0A2A4A', 800: '#0D3257', 700: '#16507F' },
        brand: { blue: '#0D497F', red: '#EE3924', sun: '#F9A51A' },
        sun: { DEFAULT: '#FFD166', soft: '#FFE9A8', deep: '#F2B632' },
        coral: { DEFAULT: '#EE3924', dark: '#C42A17', soft: '#FDE2DC' },
        sky: '#D8E9F7',
        mint: '#DDF0E6',
        lilac: '#E7E1F6',
        cream: '#FFF5D6',
        mist: '#F5F6F8',
        line: '#E0E0E0',
      },
      fontFamily: {
        display: ['"Outfit Variable"', 'Outfit', 'system-ui', 'sans-serif'],
        sans: ['"DM Sans Variable"', '"DM Sans"', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        // fluid scale measured from the reference at 1440px
        display: ['clamp(2.6rem, 7.6vw, 7rem)', { lineHeight: '1.09', letterSpacing: '-0.01em' }],
        'h1-page': ['clamp(2.5rem, 5.6vw, 4.75rem)', { lineHeight: '1.1', letterSpacing: '-0.01em' }],
        'h2-xl': ['clamp(2.1rem, 3.9vw, 3.375rem)', { lineHeight: '1.19' }],
        h2: ['clamp(1.95rem, 3.4vw, 3rem)', { lineHeight: '1.21' }],
        h3: ['clamp(1.3rem, 1.8vw, 1.625rem)', { lineHeight: '1.38' }],
        lead: ['clamp(1rem, 1.25vw, 1.125rem)', { lineHeight: '1.6' }],
      },
      maxWidth: {
        site: '1320px',
        prose: '44rem',
      },
      transitionTimingFunction: {
        out: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      keyframes: {
        marquee: { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
        spin: { to: { transform: 'rotate(360deg)' } },
      },
      animation: {
        marquee: 'marquee 38s linear infinite',
        'spin-slow': 'spin 18s linear infinite',
      },
    },
  },
  plugins: [],
};
