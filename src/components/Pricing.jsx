import { useReveal } from '../hooks/useReveal'

// Offre volontairement simple : une commission, le ménage au réel. Les
// modalités fines (contrat) restent dans la FAQ pour ne pas charger l'offre.
const PRICING_ITEMS = [
  {
    label: 'Commission de gestion',
    value: '20 % HT',
    detail: 'Une commission unique sur votre chiffre d\'affaires locatif net. Pas d\'abonnement, pas de frais de dossier : nous ne gagnons que lorsque vous gagnez.',
    highlight: true,
  },
  {
    label: 'Ménage & blanchisserie',
    value: 'Au réel',
    detail: 'Refacturés à prix coûtant, sans marge. Chaque intervention entre les séjours est organisée, contrôlée et coordonnée par RedRocks.',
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

        {/* Note de réassurance */}
        <div className="mt-8 p-6 bg-red-light/15 border-l-2 border-red-deep reveal reveal-delay-3">
          <p className="font-sans text-sm text-anthracite/75 leading-relaxed">
            <strong className="text-anthracite font-medium">Vos loyers restent chez vous :</strong> les plateformes
            vous versent directement vos revenus. RedRocks n'encaisse aucun loyer pour votre compte et vous adresse
            une facture mensuelle récapitulative, claire et détaillée.
          </p>
        </div>

        {/* CTA */}
        <div className="text-center mt-12 reveal reveal-delay-3">
          <a href="#contact" className="btn-primary">
            Confier mon bien
          </a>
        </div>

      </div>
    </section>
  )
}
