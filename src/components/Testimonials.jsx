import { useReveal } from '../hooks/useReveal'

// Témoignages placeholder — à remplacer par de vrais avis
const TESTIMONIALS = [
  {
    quote: 'RedRocks gère notre villa depuis 8 mois. La disponibilité de l\'équipe et le soin apporté à chaque détail ont dépassé nos attentes. Nos revenus locatifs ont augmenté de 35 % en haute saison.',
    author: 'Sophie M.',
    location: 'Propriétaire · Saint-Raphaël',
    rating: 5,
  },
  {
    quote: 'Une équipe sérieuse, discrète, et vraiment professionnelle. La gestion des annonces et l\'accueil des voyageurs sont irréprochables. Je peux enfin profiter de ma propriété sans aucun souci logistique.',
    author: 'Éric & Claire B.',
    location: 'Propriétaires · Cannes',
    rating: 5,
  },
  {
    quote: 'Jonathan et son équipe sont réactifs, transparents et passionnés par ce qu\'ils font. Je recommande RedRocks à tous les propriétaires qui cherchent un partenaire de confiance sur la Côte d\'Azur.',
    author: 'Laurent V.',
    location: 'Propriétaire · Saint-Tropez',
    rating: 5,
  },
]

function StarRating({ count }) {
  return (
    <div className="flex gap-1 mb-5" aria-label={`Note : ${count} étoiles sur 5`}>
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 text-gold">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  )
}

export default function Testimonials() {
  const ref = useReveal()

  return (
    <section id="temoignages" className="py-28 bg-cream" aria-labelledby="testimonials-title">
      <div ref={ref} className="max-w-7xl mx-auto px-6">

        {/* En-tête */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="section-eyebrow reveal">Ils nous font confiance</p>
          <span className="gold-rule reveal reveal-delay-1" />
          <h2 id="testimonials-title" className="section-title mt-4 reveal reveal-delay-1">
            La parole de<br />
            <em className="text-anthracite not-italic">nos propriétaires</em>
          </h2>
          <p className="font-sans text-xs text-anthracite/40 mt-3 italic reveal reveal-delay-2">
            Témoignages représentatifs — nous contacter pour des références vérifiées.
          </p>
        </div>

        {/* Cartes */}
        <div className="grid md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <blockquote
              key={t.author}
              className={`reveal reveal-delay-${i + 1} bg-white rounded-card p-8 border border-stone
                          hover:border-stone-dk hover:shadow-soft hover:-translate-y-1 transition-all duration-300`}
            >
              <StarRating count={t.rating} />
              {/* Guillemet */}
              <span className="font-serif text-5xl text-red-light/60 leading-none block -mt-2 mb-2">"</span>
              <p className="font-sans font-light text-anthracite/80 leading-relaxed text-sm mb-6 italic">
                {t.quote}
              </p>
              {/* Auteur */}
              <footer className="border-t border-stone pt-5">
                <p className="font-serif text-base text-anthracite">{t.author}</p>
                <p className="font-sans text-xs text-gold tracking-wider uppercase mt-0.5">{t.location}</p>
              </footer>
            </blockquote>
          ))}
        </div>

      </div>
    </section>
  )
}
