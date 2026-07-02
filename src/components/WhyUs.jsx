import { useReveal } from '../hooks/useReveal'

const ARGUMENTS = [
  {
    number: '01',
    title: 'Discrétion absolue',
    body: 'Vos données, vos revenus, votre propriété : chaque information est traitée avec la plus stricte confidentialité. Notre engagement contractuel l\'atteste.',
  },
  {
    number: '02',
    title: 'Réactivité maîtrisée',
    body: 'Urgences, incidents, questions voyageurs : chaque situation est prise en charge rapidement, selon un protocole clair, pour protéger votre bien et préserver l\'expérience de vos locataires.',
  },
  {
    number: '03',
    title: 'Réseau local d\'experts',
    body: 'Prestataires de ménage, plombiers, électriciens, serruriers : nous mobilisons un réseau de confiance sélectionné sur la Côte d\'Azur pour chaque intervention.',
  },
  {
    number: '04',
    title: 'Service sur-mesure',
    body: 'Chaque propriété est unique. Nous adaptons notre approche à votre bien, à vos objectifs et à vos contraintes — sans forfaits rigides ni solutions génériques.',
  },
  {
    number: '05',
    title: 'Optimisation tarifaire',
    body: 'Vos tarifs sont ajustés régulièrement selon la saisonnalité, la demande, les événements locaux et les performances de votre logement — pour le meilleur équilibre entre occupation et revenu par séjour.',
  },
  {
    number: '06',
    title: 'Transparence totale',
    body: 'Facturation mensuelle claire, communication proactive sur chaque incident, et dépenses autonomes plafonnées à 150 € TTC sans accord préalable.',
  },
]

export default function WhyUs() {
  const ref = useReveal()

  return (
    <section id="why-us" className="py-28 bg-anthracite" aria-labelledby="why-us-title">
      <div ref={ref} className="max-w-7xl mx-auto px-6">

        {/* En-tête */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="section-eyebrow text-gold reveal">Nos engagements</p>
          <span className="gold-rule reveal reveal-delay-1" />
          <h2 id="why-us-title" className="section-title mt-4 text-cream reveal reveal-delay-1">
            Pourquoi confier votre bien<br />
            <em className="text-red-light not-italic">à RedRocks ?</em>
          </h2>
        </div>

        {/* Grille */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/5">
          {ARGUMENTS.map((arg, i) => (
            <div
              key={arg.number}
              className={`reveal reveal-delay-${(i % 3) + 1} bg-anthracite p-10 group
                          hover:bg-red-deep/10 transition-colors duration-300`}
            >
              {/* Numéro — gagne en présence au survol */}
              <span className="font-serif text-5xl text-red-deep/30 font-light leading-none block mb-5
                               group-hover:text-red-deep/60 transition-colors duration-300">
                {arg.number}
              </span>
              {/* Filet — s'allonge doucement au survol */}
              <span className="block w-8 h-px bg-gold mb-5 transition-all duration-300 ease-out group-hover:w-14" />
              {/* Titre — léger décalage au survol */}
              <h3 className="font-serif text-xl text-cream mb-3 font-normal transition-transform duration-300 ease-out group-hover:translate-x-1">
                {arg.title}
              </h3>
              {/* Corps */}
              <p className="font-sans text-sm text-cream/60 leading-relaxed">{arg.body}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
