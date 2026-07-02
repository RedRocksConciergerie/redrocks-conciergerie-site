import { useReveal } from '../hooks/useReveal'
import { PRIMARY_CTA } from '../data/contact'

/* Bandeau de conversion — rouge profond identitaire, placé après le
   territoire pour relancer l'action avant la FAQ et le contact. */
export default function CtaBand() {
  const ref = useReveal()

  return (
    <section className="bg-red-deep" aria-label="Estimation gratuite">
      <div ref={ref} className="max-w-7xl mx-auto px-6 py-20 md:py-24 text-center">
        <p className="section-eyebrow text-gold reveal">Estimation gratuite</p>
        <span className="gold-rule reveal reveal-delay-1" />
        <h2 className="font-serif text-3xl md:text-5xl text-cream leading-tight font-light mt-4 reveal reveal-delay-1">
          Et si votre bien donnait<br />
          <em className="not-italic text-cream/90">sa pleine mesure ?</em>
        </h2>
        <p className="font-sans font-light text-cream/80 mt-5 max-w-xl mx-auto leading-relaxed reveal reveal-delay-2">
          Recevez une estimation personnalisée de vos revenus locatifs,
          sans engagement. Réponse sous 48 h ouvrées.
        </p>
        <div className="mt-9 reveal reveal-delay-3">
          <a
            href="#contact"
            className="inline-block px-8 py-3 rounded-btn bg-cream text-red-deep font-sans font-medium text-sm
                       tracking-widest uppercase transition-all duration-300 hover:bg-white hover:shadow-soft hover:-translate-y-px"
          >
            {PRIMARY_CTA}
          </a>
        </div>
      </div>
    </section>
  )
}
