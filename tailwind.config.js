/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Palette RedRocks — sobre, minérale, inspirée de l'Estérel
        // Le rouge/terracotta est un ACCENT, pas une dominante.
        red: {
          deep:  '#9A3526', // rouge minéral profond (légèrement bordeaux) — CTA, accents
          warm:  '#BC5740', // survols (variante plus chaude)
          light: '#E3A493', // terracotta poudré — touches douces
        },
        terracotta: '#CB6645', // terracotta lumineux — accent de titre sur fond sombre (Hero)
        cream:      '#FAF4EF', // ivoire — fond de page
        sand:       '#F1E9DF', // beige sable — fond secondaire
        stone:      '#E4DACE', // gris pierre clair — bordures, séparateurs
        'stone-dk': '#CBBCAB', // gris pierre soutenu — bordures actives
        anthracite: '#2B201C', // anthracite chaud — texte, sections sombres
        gold:       '#C8A06A', // or discret — filets, détails (parcimonie)
      },
      fontFamily: {
        serif: ['Cormorant Garamond', 'Georgia', 'serif'],
        sans:  ['Inter', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        widest2: '0.2em',
        widest3: '0.3em',
      },
      borderRadius: {
        // Rayons modérés et cohérents
        card: '4px',
        btn:  '3px',
      },
      boxShadow: {
        // Ombres très légères
        soft:   '0 1px 2px rgba(43,32,28,0.04), 0 10px 30px -18px rgba(43,32,28,0.18)',
        'soft-lg': '0 2px 4px rgba(43,32,28,0.05), 0 20px 44px -24px rgba(43,32,28,0.22)',
      },
      transitionDuration: {
        400: '400ms',
      },
      animation: {
        'fade-up': 'fadeUp 0.7s ease forwards',
        'fade-in': 'fadeIn 0.6s ease forwards',
      },
      keyframes: {
        fadeUp: {
          '0%':   { opacity: '0', transform: 'translateY(24px)' },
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
