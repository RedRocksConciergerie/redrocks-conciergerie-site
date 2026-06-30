import { useReveal } from '../hooks/useReveal'

/* Avis réels publiés par des voyageurs sur Airbnb (séjours dans les logements
   gérés par RedRocks à Saint-Raphaël). Orthographe légèrement corrigée, propos
   et sens préservés. Ce sont des avis de VOYAGEURS — la satisfaction des
   voyageurs est la meilleure preuve de la qualité de gestion pour un propriétaire. */
const TESTIMONIALS = [
  {
    quote: 'Nous avons passé un séjour absolument merveilleux ! Le logement est parfaitement équipé, confortable et idéalement situé, tout près d\'une magnifique plage. Nous avons vraiment apprécié la réactivité et la gentillesse de l\'hôte, toujours très arrangeant. Une superbe expérience que nous recommandons les yeux fermés !',
    author: 'Jean-Baptiste',
    location: 'Voyageur · Saint-Raphaël',
    date: 'Juin 2026',
    rating: 5,
  },
  {
    quote: 'Tout s\'est très bien passé ! Hôte réactif et très gentil. Nous recommandons cet hébergement les yeux fermés !',
    author: 'Sophia',
    location: 'Voyageuse · Saint-Raphaël',
    date: 'Avril 2026',
    rating: 5,
  },
  {
    quote: 'Superbe emplacement, rien à redire, le logement était nickel. Je le conseille fortement.',
    author: 'Gaëtan',
    location: 'Voyageur · Saint-Raphaël',
    date: 'Juin 2026',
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
          <p className="section-eyebrow reveal">Avis vérifiés</p>
          <span className="gold-rule reveal reveal-delay-1" />
          <h2 id="testimonials-title" className="section-title mt-4 reveal reveal-delay-1">
            La parole de<br />
            <em className="text-anthracite not-italic">nos voyageurs</em>
          </h2>
          <p className="font-sans font-light text-anthracite/70 mt-5 leading-relaxed reveal reveal-delay-2">
            Des séjours sans fausse note, c'est aussi votre meilleure garantie de revenus.
            Voici ce que disent les voyageurs accueillis dans les biens que nous gérons.
          </p>
          <p className="inline-flex items-center gap-2 mt-5 font-sans text-xs text-anthracite/55 tracking-wider uppercase reveal reveal-delay-2">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="w-4 h-4 text-red-deep">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Avis publiés sur Airbnb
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
              <span className="font-serif text-5xl text-red-light/60 leading-none block -mt-2 mb-2" aria-hidden="true">"</span>
              <p className="font-sans font-light text-anthracite/80 leading-relaxed text-sm mb-6 italic">
                {t.quote}
              </p>
              {/* Auteur */}
              <footer className="border-t border-stone pt-5 flex items-end justify-between gap-4">
                <div>
                  <p className="font-serif text-base text-anthracite">{t.author}</p>
                  <p className="font-sans text-xs text-gold tracking-wider uppercase mt-0.5">{t.location}</p>
                </div>
                <span className="font-sans text-xs text-anthracite/40 whitespace-nowrap">{t.date}</span>
              </footer>
            </blockquote>
          ))}
        </div>

      </div>
    </section>
  )
}
