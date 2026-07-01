import { useReveal } from '../hooks/useReveal'
import { MEDIA } from '../data/media'

export default function About() {
  const ref = useReveal()

  return (
    <section id="about" className="py-28 bg-cream" aria-labelledby="about-title">
      <div ref={ref} className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">

          {/* Texte */}
          <div>
            <p className="section-eyebrow reveal">Notre histoire</p>
            <span className="gold-rule reveal reveal-delay-1 mx-0" />
            <h2 id="about-title" className="section-title mt-4 mb-8 reveal reveal-delay-1">
              Née des roches rouges<br />
              <em className="text-anthracite not-italic">de l'Estérel</em>
            </h2>
            <div className="space-y-5 font-sans font-light text-anthracite/80 leading-relaxed text-base reveal reveal-delay-2">
              <p>
                RedRocks Conciergerie tire son nom et son âme des roches rouges du massif de l'Estérel —
                ces falaises minérales qui plongent dans la Méditerranée entre Saint-Raphaël et Cannes,
                symboles d'une Côte d'Azur authentique, lumineuse et intemporelle.
              </p>
              <p>
                Née sur la Côte d'Azur, RedRocks Conciergerie accompagne les propriétaires de biens
                d'exception dans la gestion locative courte durée : de la mise en ligne de l'annonce
                à l'accueil des voyageurs, en passant par l'optimisation tarifaire et la coordination
                de chaque prestataire. Cette connaissance intime du territoire nourrit une vision
                exigeante du métier, où chaque détail compte.
              </p>
              <p>
                Notre promesse : vous libérer de toutes les contraintes opérationnelles, tout en
                préservant l'image et la valeur de votre propriété. Discrétion, rigueur et
                réactivité sont les trois piliers de chaque engagement.
              </p>
            </div>

            <div className="mt-10 reveal reveal-delay-3">
              <a href="#contact" className="btn-primary">Estimer le potentiel de mon bien</a>
            </div>
          </div>

          {/* Visuels / chiffres clés */}
          <div className="reveal reveal-delay-2">
            {/* Visuel — roches rouges méditerranéennes (origine du nom « RedRocks ») */}
            <div className="aspect-[4/5] relative overflow-hidden group">
              <img
                src={MEDIA.historyRocks}
                alt="Roches rouges plongeant dans la mer Méditerranée, à l'image du massif de l'Estérel près de Saint-Raphaël"
                loading="lazy"
                width="1200"
                height="1500"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
              />
              {/* Voile chaud très léger pour l'harmonie chromatique */}
              <div className="absolute inset-0 bg-gradient-to-t from-anthracite/25 via-transparent to-transparent" />
              {/* Filet doré décoratif en bas à droite */}
              <div className="absolute bottom-6 right-6 w-16 h-px bg-gold" />
              <div className="absolute bottom-6 right-6 w-px h-16 bg-gold" />
            </div>

            {/* Bandeau de chiffres clés */}
            <div className="grid grid-cols-3 border-t border-l border-stone">
              {[
                { value: '6',   label: 'Destinations Côte d\'Azur' },
                { value: '5★',  label: 'Avis voyageurs vérifiés'   },
                { value: '20%', label: 'Commission HT'             },
              ].map(({ value, label }) => (
                <div key={label} className="border-r border-b border-stone p-6 text-center">
                  <p className="font-serif text-3xl text-red-deep font-light">{value}</p>
                  <p className="font-sans text-xs text-anthracite/60 tracking-wider uppercase mt-1">{label}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
