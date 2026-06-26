/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Palette RedRocks — roches rouges de l'Estérel
        red: {
          deep:    '#B23A2E', // rouge profond / terre cuite — CTA, accents
          warm:    '#C75B45', // rouge-orangé chaud — dégradés, survols
          light:   '#E3A493', // terracotta poudré — fonds doux
          muted:   '#D4806D', // intermédiaire
        },
        cream:   '#FAF4EF', // fond de page — respiration
        anthracite: '#2B201C', // texte principal
        gold:    '#C8A06A', // or discret — filets, détails de luxe
        sand:    '#F0E6DC', // fond secondaire légèrement plus soutenu
      },
      fontFamily: {
        serif: ['Cormorant Garamond', 'Georgia', 'serif'],
        sans:  ['Inter', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        widest2: '0.2em',
        widest3: '0.3em',
      },
      animation: {
        'fade-up':   'fadeUp 0.7s ease forwards',
        'fade-in':   'fadeIn 0.6s ease forwards',
        'parallax':  'parallax linear',
      },
      keyframes: {
        fadeUp: {
          '0%':   { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
