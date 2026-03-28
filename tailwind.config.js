/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{vue,js,ts}',
  ],
  theme: {
    extend: {
      colors: {
        // Palette Performance
        brand: {
          red: '#E63946',
          orange: '#FF6B35',
          dark: '#0D0D0D',
          darker: '#080808',
          surface: '#1A1A1A',
          card: '#222222',
          border: '#2E2E2E',
          muted: '#888888',
          light: '#F1F1F1',
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-brand': 'linear-gradient(135deg, #E63946 0%, #FF6B35 100%)',
        'gradient-dark': 'linear-gradient(180deg, #1A1A1A 0%, #0D0D0D 100%)',
      },
    },
  },
  plugins: [],
}
