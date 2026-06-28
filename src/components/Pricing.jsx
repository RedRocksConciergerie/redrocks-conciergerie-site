import { useReveal } from '../hooks/useReveal'

// Tarifs issus de l'Article 6 du contrat (présentés avec tact)
const PRICING_ITEMS = [
  {
    label: 'Commission de gestion',
    value: '20 % HT',
    detail: 'Du chiffre d\'affaires locatif brut (hors frais de ménage, taxes de séjour et cautions). Calculée uniquement sur vos revenus réels.',
    highlight: true,
  },
  {
    label: 'Ménage & blanchisserie',
    value: 'Coût réel',
    detail: 'Refacturés à prix coûtant sans marge. Les interventions entre chaque séjour sont organisées et coordonnées par RedRocks.',
    highlight: false,
  },
  {
    label: 'Remise de clés physique',
    value: 'À partir de 20 € HT',
    detail: 'Lorsqu\'une présence physique est nécessaire (badge, télécommande, accès spécifique). Selon contraintes horaires et distance.',
    highlight: false,
  },
  {
    label: 'Dépenses d\'urgence',
    value: 'Autonomie jusqu\'à 150 € TTC',
    detail: 'Intervention immédiate sans accord préalable pour protéger votre bien. Au-delà, votre accord est requis (sauf urgence avérée).',
    highlight: false,
  },
]

export default function Pricing() {
  const ref = useReveal()

  return (
    <section id="tarifs" className="py-28 bg-sand" aria-labelledby="pricing-title">
      <div ref={ref} className="max-w-5xl mx-auto px-6">

        {/* En-tête */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="section-eyebrow reveal">Transparence tarifaire</p>
          <span className="gold-rule reveal reveal-delay-1" />
          <h2 id="pricing-title" className="section-title mt-4 reveal reveal-delay-1">
            Une rémunération<br />
            <em className="text-anthracite not-italic">simple et juste</em>
          </h2>
          <p className="font-sans font-light text-anthracite/70 mt-5 leading-relaxed reveal reveal-delay-2">
            Nos honoraires sont directement indexés sur la performance de votre bien.
            Nous gagnons quand vous gagnez.
          </p>
        </div>

        {/* Tableau tarifaire */}
        <div className="border border-stone reveal reveal-delay-2">
          {PRICING_ITEMS.map((item, i) => (
            <div
              key={item.label}
              className={`flex flex-col md:flex-row md:items-start gap-4 md:gap-8 p-8 transition-colors duration-300
                ${item.highlight ? 'bg-red-deep text-cream' : 'bg-white hover:bg-sand'}
                ${i < PRICING_ITEMS.length - 1 ? 'border-b border-stone' : ''}
              `}
            >
              {/* Valeur tarifaire */}
              <div className="md:w-52 flex-shrink-0">
                <p className={`font-serif text-2xl font-light ${item.highlight ? 'text-cream' : 'text-red-deep'}`}>
                  {item.value}
                </p>
                <p className={`font-sans text-xs tracking-widest uppercase mt-1 ${
                  item.highlight ? 'text-gold' : 'text-gold'
                }`}>
                  {item.label}
                </p>
              </div>

              {/* Séparateur vertical */}
              <span className={`hidden md:block w-px self-stretch ${
                item.highlight ? 'bg-cream/20' : 'bg-red-light/30'
              }`} />

              {/* Détail */}
              <p className={`font-sans font-light text-sm leading-relaxed ${
                item.highlight ? 'text-cream/85' : 'text-anthracite/70'
              }`}>
                {item.detail}
              </p>
            </div>
          ))}
        </div>

        {/* Note légale */}
        <div className="mt-8 p-6 bg-red-light/15 border-l-2 border-red-deep reveal reveal-delay-3">
          <p className="font-sans text-sm text-anthracite/75 leading-relaxed">
            <strong className="text-anthracite font-medium">Durée d'engagement :</strong> contrat initial de 12 mois,
            avec un engagement minimum de 6 mois. Résiliation possible avec un préavis d'1 mois à l'issue de la
            période minimale. Révision tarifaire avec préavis de 30 jours.
          </p>
          <p className="font-sans text-sm text-anthracite/75 leading-relaxed mt-2">
            <strong className="text-anthracite font-medium">Facturation :</strong> facture mensuelle récapitulative,
            règlement sous 15 jours. Les loyers sont versés directement par les plateformes au propriétaire —
            RedRocks n'encaisse aucun loyer pour votre compte.
          </p>
        </div>

        {/* CTA */}
        <div className="text-center mt-12 reveal reveal-delay-3">
          <a href="#contact" className="btn-primary">
            Demander un devis personnalisé
          </a>
        </div>

      </div>
    </section>
  )
}
