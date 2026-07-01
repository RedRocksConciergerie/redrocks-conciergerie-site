import { useState } from 'react'
import { useReveal } from '../hooks/useReveal'
import { CONTACT, whatsappLink } from '../data/contact'

const INITIAL = { name: '', email: '', phone: '', subject: 'Estimation gratuite', message: '', consent: false }

// Icônes des coordonnées
const IconMail = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
    <path strokeLinecap="round" strokeLinejoin="round"
      d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
  </svg>
)
const IconPhone = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
    <path strokeLinecap="round" strokeLinejoin="round"
      d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
  </svg>
)
const IconPin = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
  </svg>
)

export default function Contact() {
  const ref = useReveal()
  const [form, setForm] = useState(INITIAL)
  const [status, setStatus] = useState('idle') // idle | sending | success | error

  const handleChange = e => {
    const { name, type, value, checked } = e.target
    setForm(f => ({ ...f, [name]: type === 'checkbox' ? checked : value }))
  }

  // Endpoint Formspree du formulaire RedRocks
  const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xqevpoql'

  const handleSubmit = async e => {
    e.preventDefault()
    setStatus('sending')
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...form, consent: form.consent ? 'oui' : 'non' }),
      })
      if (res.ok) {
        setStatus('success')
        setForm(INITIAL)
      } else {
        const data = await res.json().catch(() => null)
        if (data?.errors?.length) {
          console.error('Formspree :', data.errors.map(err => err.message).join(', '))
        }
        setStatus('error')
      }
    } catch (err) {
      console.error('Erreur réseau lors de l\'envoi du formulaire :', err)
      setStatus('error')
    }
  }

  // Coordonnées affichées — téléphone et WhatsApp seulement s'ils sont renseignés.
  const details = [
    { icon: <IconMail />, label: 'Email', value: CONTACT.email, href: `mailto:${CONTACT.email}` },
    CONTACT.phone && {
      icon: <IconPhone />, label: 'Téléphone', value: CONTACT.phone,
      href: `tel:${CONTACT.phone.replace(/\s/g, '')}`,
    },
    CONTACT.whatsapp && {
      icon: <IconPhone />, label: 'WhatsApp', value: 'Discuter sur WhatsApp',
      href: whatsappLink(), external: true,
    },
    {
      icon: <IconPin />, label: 'Zone',
      value: 'Nice · Cannes · Fréjus · Saint-Raphaël · Sainte-Maxime · Saint-Tropez', href: null,
    },
  ].filter(Boolean)

  return (
    <section id="contact" className="py-28 bg-anthracite" aria-labelledby="contact-title">
      <div ref={ref} className="max-w-7xl mx-auto px-6">

        <div className="grid lg:grid-cols-2 gap-16 items-start">

          {/* Bloc info */}
          <div>
            <p className="section-eyebrow text-gold reveal">Parlons de votre bien</p>
            <span className="gold-rule reveal reveal-delay-1 mx-0" />
            <h2 id="contact-title" className="section-title mt-4 text-cream reveal reveal-delay-1">
              Estimez le potentiel<br />
              <em className="text-red-light not-italic">de votre propriété</em>
            </h2>
            <p className="font-sans font-light text-cream/70 mt-6 leading-relaxed reveal reveal-delay-2">
              Recevez une estimation personnalisée et sans engagement. Premier échange gratuit —
              parce que la confiance se construit avant tout contrat.
            </p>

            <ul className="mt-10 space-y-5 reveal reveal-delay-2">
              {details.map(({ icon, label, value, href, external }) => (
                <li key={label} className="flex items-start gap-4">
                  <span className="text-gold mt-0.5 flex-shrink-0">{icon}</span>
                  <div>
                    <p className="font-sans text-xs text-gold/70 tracking-widest uppercase mb-0.5">{label}</p>
                    {href
                      ? <a
                          href={href}
                          {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                          className="font-sans text-sm text-cream/85 hover:text-cream transition-colors"
                        >{value}</a>
                      : <p className="font-sans text-sm text-cream/85">{value}</p>
                    }
                  </div>
                </li>
              ))}
            </ul>

            {/* Mention confidentialité */}
            <div className="mt-10 p-5 border border-white/10 reveal reveal-delay-3">
              <p className="font-sans text-xs text-cream/50 leading-relaxed">
                <strong className="text-cream/70 font-medium">Confidentialité :</strong> vos informations sont
                traitées exclusivement pour répondre à votre demande et ne sont jamais revendues ni transmises
                à des tiers à des fins commerciales. Détail dans notre{' '}
                <a href="/confidentialite.html" className="underline hover:text-cream/80 transition-colors">
                  politique de confidentialité
                </a>.
              </p>
            </div>
          </div>

          {/* Formulaire */}
          <div className="reveal reveal-delay-2">
            {status === 'success' ? (
              <div className="p-10 border border-gold/30 text-center">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"
                  className="w-10 h-10 text-gold mx-auto mb-4">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                </svg>
                <h3 className="font-serif text-2xl text-cream mb-3">Message envoyé</h3>
                <p className="font-sans text-sm text-cream/60">
                  Nous vous répondrons dans les meilleurs délais. À très bientôt.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="grid sm:grid-cols-2 gap-4">
                  {/* Nom */}
                  <div>
                    <label htmlFor="name" className="block font-sans text-xs text-gold/80 tracking-widest uppercase mb-2">
                      Nom complet *
                    </label>
                    <input
                      id="name" name="name" type="text" required autoComplete="name"
                      value={form.name} onChange={handleChange}
                      placeholder="Jean Dupont"
                      className="w-full bg-white/5 border border-white/15 text-cream placeholder:text-cream/30
                                 font-sans text-sm px-4 py-3 outline-none focus:border-gold transition-colors"
                    />
                  </div>
                  {/* Email */}
                  <div>
                    <label htmlFor="email" className="block font-sans text-xs text-gold/80 tracking-widest uppercase mb-2">
                      Email *
                    </label>
                    <input
                      id="email" name="email" type="email" required autoComplete="email"
                      value={form.email} onChange={handleChange}
                      placeholder="jean@exemple.com"
                      className="w-full bg-white/5 border border-white/15 text-cream placeholder:text-cream/30
                                 font-sans text-sm px-4 py-3 outline-none focus:border-gold transition-colors"
                    />
                  </div>
                  {/* Téléphone */}
                  <div>
                    <label htmlFor="phone" className="block font-sans text-xs text-gold/80 tracking-widest uppercase mb-2">
                      Téléphone
                    </label>
                    <input
                      id="phone" name="phone" type="tel" autoComplete="tel"
                      value={form.phone} onChange={handleChange}
                      placeholder="+33 6 00 00 00 00"
                      className="w-full bg-white/5 border border-white/15 text-cream placeholder:text-cream/30
                                 font-sans text-sm px-4 py-3 outline-none focus:border-gold transition-colors"
                    />
                  </div>
                  {/* Objet */}
                  <div>
                    <label htmlFor="subject" className="block font-sans text-xs text-gold/80 tracking-widest uppercase mb-2">
                      Objet
                    </label>
                    <div className="relative">
                      <select
                        id="subject" name="subject"
                        value={form.subject} onChange={handleChange}
                        className="w-full bg-white/5 border border-white/15 text-cream
                                   font-sans text-sm px-4 py-3 pr-10 outline-none focus:border-gold transition-colors
                                   appearance-none cursor-pointer"
                      >
                        <option value="Estimation gratuite" className="bg-anthracite">Estimation gratuite</option>
                        <option value="Confier mon bien" className="bg-anthracite">Confier mon bien</option>
                        <option value="Information tarifs" className="bg-anthracite">Information tarifs</option>
                        <option value="Autre" className="bg-anthracite">Autre</option>
                      </select>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"
                        className="w-4 h-4 text-gold/70 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none"
                        aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Message */}
                <div className="mt-4">
                  <label htmlFor="message" className="block font-sans text-xs text-gold/80 tracking-widest uppercase mb-2">
                    Votre bien & votre projet *
                  </label>
                  <textarea
                    id="message" name="message" required rows={5}
                    value={form.message} onChange={handleChange}
                    placeholder="Décrivez votre bien, sa localisation, et vos attentes…"
                    className="w-full bg-white/5 border border-white/15 text-cream placeholder:text-cream/30
                               font-sans text-sm px-4 py-3 outline-none focus:border-gold transition-colors resize-none"
                  />
                </div>

                {/* Consentement RGPD */}
                <div className="mt-5 flex items-start gap-3">
                  <input
                    id="consent" name="consent" type="checkbox" required
                    checked={form.consent} onChange={handleChange}
                    className="mt-0.5 w-4 h-4 flex-shrink-0 appearance-none border border-white/25 bg-white/5
                               checked:bg-gold checked:border-gold cursor-pointer
                               focus:outline-none focus-visible:ring-1 focus-visible:ring-gold transition-colors"
                  />
                  <label htmlFor="consent" className="font-sans text-xs text-cream/50 leading-relaxed cursor-pointer">
                    J'accepte que mes informations soient utilisées pour traiter ma demande,
                    conformément à la{' '}
                    <a href="/confidentialite.html" className="underline hover:text-cream/80 transition-colors">
                      politique de confidentialité
                    </a>. *
                  </label>
                </div>

                {/* Erreur */}
                {status === 'error' && (
                  <p className="font-sans text-xs text-red-light mt-3" role="alert">
                    Une erreur est survenue. Veuillez réessayer ou nous écrire directement à {CONTACT.email}.
                  </p>
                )}

                {/* Soumission */}
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="mt-6 w-full btn-primary disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {status === 'sending' ? 'Envoi en cours…' : 'Demander mon estimation'}
                </button>

                <p className="font-sans text-xs text-cream/30 mt-4 text-center">
                  Réponse sous 48 h ouvrées · Sans engagement · Confidentialité assurée
                </p>
              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  )
}
