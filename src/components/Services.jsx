import { useReveal } from '../hooks/useReveal'
import { MEDIA } from '../data/media'

// Services extraits de l'Article 4 du contrat
const SERVICES = [
  {
    category: 'Commercialisation',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-7 h-7">
        <path strokeLinecap="round" strokeLinejoin="round"
          d="M2.25 7.5l10.5-6 10.5 6M2.25 7.5v9l10.5 6m0-15v15m0 0l10.5-6V7.5" />
      </svg>
    ),
    items: [
      'Création et optimisation des annonces',
      'Gestion multiplateforme (Airbnb, Booking, Abritel, VRBO)',
      'Gestion du calendrier de disponibilités',
      'Optimisation tarifaire selon la saison et la demande',
    ],
  },
  {
    category: 'Relation Voyageurs',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-7 h-7">
        <path strokeLinecap="round" strokeLinejoin="round"
          d="M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193-.34.027-.68.052-1.02.072v3.091l-3-3c-1.354 0-2.694-.055-4.02-.163a2.115 2.115 0 01-.825-.242m9.345-8.334a2.126 2.126 0 00-.476-.095 48.64 48.64 0 00-8.048 0c-1.131.094-1.976 1.057-1.976 2.192v4.286c0 .837.46 1.58 1.155 1.951m9.345-8.334V6.637c0-1.621-1.152-3.026-2.76-3.235A48.455 48.455 0 0011.25 3c-2.115 0-4.198.137-6.24.402-1.608.209-2.76 1.614-2.76 3.235v6.226c0 1.621 1.152 3.026 2.76 3.235.577.075 1.157.14 1.74.194V20.25L9 17.25h.008" />
      </svg>
    ),
    items: [
      'Communication personnalisée avant le séjour',
      'Assistance voyageurs pendant le séjour',
      'Gestion et réponse aux avis',
    ],
  },
  {
    category: 'Exploitation',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-7 h-7">
        <path strokeLinecap="round" strokeLinejoin="round"
          d="M8.25 21v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21m0 0h4.5V3.545M12.75 21h7.5V10.75M2.25 21h1.5m18 0h-18M2.25 9l4.5-1.636M18.75 3l-1.5.545m0 6.205l3 1m1.5.5l-1.5-.5M6.75 7.364V3h-3v18m3-13.636l10.5-3.819" />
      </svg>
    ),
    items: [
      'Coordination des arrivées et départs',
      'Gestion autonome via boîte à clés / serrure connectée',
      'Coordination et suivi des prestataires',
      'Signalement et gestion des incidents',
    ],
  },
  {
    category: 'Ménage & Entretien',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-7 h-7">
        <path strokeLinecap="round" strokeLinejoin="round"
          d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
      </svg>
    ),
    items: [
      'Organisation du ménage entre chaque séjour',
      'Blanchisserie et remise en état du linge',
      'Contrôle du logement post-séjour',
      'Consommables et préparation hôtelière',
    ],
  },
  {
    category: 'Urgences & Maintenance',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-7 h-7">
        <path strokeLinecap="round" strokeLinejoin="round"
          d="M11.42 15.17L17.25 21A2.652 2.652 0 0021 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 11-3.586-3.586l6.837-5.63m5.108-.233c.55-.164 1.163-.188 1.743-.14a4.5 4.5 0 004.486-6.336l-3.276 3.277a3.004 3.004 0 01-2.25-2.25l3.276-3.276a4.5 4.5 0 00-6.336 4.486c.091 1.076-.071 2.264-.904 2.95l-.102.085m-1.745 1.437L5.909 7.5H4.5L2.25 3.75l1.5-1.5L7.5 4.5v1.409l4.26 4.26m-1.745 1.437l1.745-1.437m6.615 8.206L15.75 15.75M4.867 19.125h.008v.008h-.008v-.008z" />
      </svg>
    ),
    items: [
      'Prise en charge rapide des urgences',
      'Intervention sous 150 € sans accord préalable',
      'Coordination plombiers, électriciens, serruriers',
      'Accompagnement dans les démarches assurance',
    ],
  },
  {
    category: 'Gestion & Reporting',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-7 h-7">
        <path strokeLinecap="round" strokeLinejoin="round"
          d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
      </svg>
    ),
    items: [
      'Exclusivité de gestion sur toutes les plateformes',
      'Facture mensuelle récapitulative',
      'Information du propriétaire sur tout incident',
      'Confidentialité contractuelle garantie',
    ],
  },
]

export default function Services() {
  const ref = useReveal()

  return (
    <section id="services" className="py-28 bg-sand" aria-labelledby="services-title">
      <div ref={ref} className="max-w-7xl mx-auto px-6">

        {/* En-tête */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="section-eyebrow reveal">Ce que nous faisons</p>
          <span className="gold-rule reveal reveal-delay-1" />
          <h2 id="services-title" className="section-title mt-4 reveal reveal-delay-1">
            Des prestations <em className="text-anthracite not-italic">complètes</em>
          </h2>
          <p className="font-sans font-light text-anthracite/70 mt-5 leading-relaxed reveal reveal-delay-2">
            RedRocks Conciergerie prend en charge l'intégralité de l'exploitation de votre bien,
            de la visibilité en ligne jusqu'à la clé remise entre les mains du voyageur.
          </p>
        </div>

        {/* Grille de cartes */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, i) => (
            <article
              key={service.category}
              className={`service-card group reveal reveal-delay-${(i % 3) + 1}`}
            >
              {/* Icône */}
              <div className="text-red-deep mb-5 transition-transform duration-300 group-hover:scale-110">
                {service.icon}
              </div>
              {/* Filet doré */}
              <span className="block w-8 h-px bg-gold mb-4" />
              {/* Titre catégorie */}
              <h3 className="font-serif text-xl text-anthracite mb-4 font-medium">
                {service.category}
              </h3>
              {/* Liste des prestations */}
              <ul className="space-y-2">
                {service.items.map(item => (
                  <li key={item} className="flex items-start gap-3 font-sans text-sm text-anthracite/70 leading-snug">
                    <span className="mt-1.5 block w-1 h-1 rounded-full bg-red-deep flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        {/* Bandeau — consommables & préparation hôtelière */}
        <div className="mt-12 bg-white border border-stone overflow-hidden reveal reveal-delay-2">
          <div className="md:grid md:grid-cols-5">
            {/* Visuel */}
            <div className="md:col-span-2 relative min-h-56 md:min-h-full">
              <img
                src={MEDIA.hotelPrep}
                alt="Serviettes blanches impeccables, savons et eucalyptus sur une tablette en marbre, préparés avant l'arrivée des voyageurs"
                loading="lazy"
                width="1600"
                height="905"
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>
            {/* Texte */}
            <div className="md:col-span-3 p-8 md:p-10">
              <span className="block w-8 h-px bg-gold mb-4" />
              <h3 className="font-serif text-xl text-anthracite font-medium leading-snug mb-4">
                Consommables & préparation hôtelière
              </h3>
              <div className="font-sans font-light text-sm text-anthracite/70 leading-relaxed space-y-3">
                <p>
                  Chaque arrivée bénéficie d'une préparation aux standards de l'hôtellerie :
                  shampoing, gel douche, savon pour les mains, papier toilette, éponges, liquide
                  vaisselle et sacs-poubelle sont contrôlés à chaque passage, avec un suivi
                  régulier des stocks et du réassort.
                </p>
                <p>
                  L'approvisionnement est organisé selon les besoins réels de votre logement et
                  les modalités définies ensemble — pour que vos voyageurs ne manquent jamais de
                  l'essentiel, sans gaspillage ni dépense superflue.
                </p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
