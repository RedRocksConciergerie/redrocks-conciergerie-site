import { useReveal } from '../hooks/useReveal'

// Étapes d'accompagnement — reflètent fidèlement les prestations du contrat.
const STEPS = [
  {
    number: '01',
    title: 'Estimation & stratégie',
    body: 'Nous étudions votre bien, son potentiel locatif et le marché local, puis définissons ensemble une stratégie de revenus claire et réaliste.',
  },
  {
    number: '02',
    title: 'Mise en ligne & commercialisation',
    body: 'Annonce optimisée, diffusion multiplateforme (Airbnb, Booking, Abritel) et tarification dynamique pour maximiser vos réservations.',
  },
  {
    number: '03',
    title: 'Accueil & séjours',
    body: 'Communication avec les voyageurs, arrivées et départs, ménage et linge : chaque séjour est suivi de bout en bout par notre équipe.',
  },
  {
    number: '04',
    title: 'Suivi & reporting',
    body: 'Coordination des prestataires, gestion des incidents et reporting mensuel transparent : vous gardez la maîtrise, sans la charge.',
  },
]

export default function Process() {
  const ref = useReveal()

  return (
    <section id="methode" className="py-28 bg-cream" aria-labelledby="methode-title">
      <div ref={ref} className="max-w-7xl mx-auto px-6">

        {/* En-tête */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="section-eyebrow reveal">Comment ça marche</p>
          <span className="gold-rule reveal reveal-delay-1" />
          <h2 id="methode-title" className="section-title mt-4 reveal reveal-delay-1">
            Une méthode <em className="text-anthracite not-italic">simple et cadrée</em>
          </h2>
          <p className="font-sans font-light text-anthracite/70 mt-5 leading-relaxed reveal reveal-delay-2">
            De la première estimation au reporting mensuel, chaque étape est balisée.
            Vous savez toujours où en est votre bien.
          </p>
        </div>

        {/* Étapes */}
        <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
          {STEPS.map((step, i) => (
            <li key={step.number} className={`reveal reveal-delay-${(i % 4) + 1} relative`}>
              {/* Filet de liaison (desktop) */}
              {i < STEPS.length - 1 && (
                <span className="hidden lg:block absolute top-5 left-12 right-[-1.5rem] h-px bg-stone" aria-hidden="true" />
              )}
              {/* Numéro */}
              <span className="relative inline-flex items-center justify-center w-10 h-10 rounded-full
                               bg-red-deep/10 text-red-deep font-serif text-lg mb-5">
                {i + 1}
              </span>
              <h3 className="font-serif text-xl text-anthracite mb-3 font-medium">{step.title}</h3>
              <p className="font-sans text-sm text-anthracite/70 leading-relaxed">{step.body}</p>
            </li>
          ))}
        </ol>

        {/* CTA */}
        <div className="text-center mt-16 reveal reveal-delay-3">
          <a href="#contact" className="btn-primary">Estimer le potentiel de mon bien</a>
        </div>

      </div>
    </section>
  )
}
