import { useReveal } from '../hooks/useReveal'

// Réponses fondées sur les conditions réelles du contrat — aucune promesse inventée.
const FAQ = [
  {
    q: 'Quels types de biens gérez-vous ?',
    a: 'Villas, appartements et résidences secondaires destinés à la location courte durée, sur la Côte d\'Azur — de Nice à Saint-Tropez.',
  },
  {
    q: 'Combien coûte votre accompagnement ?',
    a: 'Une commission de 20 % HT sur le chiffre d\'affaires locatif net (hors frais de ménage, taxes de séjour et cautions). Le ménage et la blanchisserie sont refacturés au coût réel, sans marge. Le détail figure dans la section Tarifs.',
  },
  {
    q: 'Suis-je engagé sur une longue durée ?',
    a: 'Le contrat initial est de 12 mois, avec un engagement minimum de 6 mois, puis résiliable avec un préavis d\'un mois.',
  },
  {
    q: 'Qui encaisse les loyers ?',
    a: 'Les loyers vous sont versés directement par les plateformes. RedRocks n\'encaisse aucun loyer à votre place.',
  },
  {
    q: 'Comment mon bien est-il protégé ?',
    a: 'Sélection des voyageurs, coordination de prestataires de confiance, contrôle du logement après chaque séjour et prise en charge rapide de tout incident. Les dépenses d\'urgence sont plafonnées à 150 € TTC sans votre accord préalable.',
  },
  {
    q: 'Gérez-vous le ménage et la maintenance ?',
    a: 'Oui : ménage et blanchisserie entre chaque séjour, réassort des consommables, et coordination des artisans (plomberie, électricité, serrurerie) lorsque c\'est nécessaire.',
  },
]

export default function Faq() {
  const ref = useReveal()

  return (
    <section id="faq" className="py-28 bg-sand" aria-labelledby="faq-title">
      <div ref={ref} className="max-w-3xl mx-auto px-6">

        {/* En-tête */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="section-eyebrow reveal">Questions fréquentes</p>
          <span className="gold-rule reveal reveal-delay-1" />
          <h2 id="faq-title" className="section-title mt-4 reveal reveal-delay-1">
            Vos questions, <em className="text-anthracite not-italic">nos réponses</em>
          </h2>
        </div>

        {/* Accordéon — éléments natifs <details> (accessibles, sans JS) */}
        <div className="divide-y divide-stone border-y border-stone reveal reveal-delay-2">
          {FAQ.map(({ q, a }) => (
            <details key={q} className="group py-5">
              <summary className="flex items-center justify-between gap-6 cursor-pointer list-none
                                   font-serif text-lg text-anthracite marker:hidden">
                {q}
                <svg
                  viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"
                  className="w-5 h-5 flex-shrink-0 text-red-deep transition-transform duration-300 group-open:rotate-180"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                </svg>
              </summary>
              <p className="font-sans font-light text-sm text-anthracite/70 leading-relaxed mt-4 pr-10">
                {a}
              </p>
            </details>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12 reveal reveal-delay-3">
          <p className="font-sans text-sm text-anthracite/70 mb-5">Une autre question ? Parlons-en directement.</p>
          <a href="#contact" className="btn-primary">Estimer le potentiel de mon bien</a>
        </div>

      </div>
    </section>
  )
}
