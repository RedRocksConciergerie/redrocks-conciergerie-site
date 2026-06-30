import { useReveal } from '../hooks/useReveal'
import { MEDIA } from '../data/media'

const ZONES = [
  {
    name: 'Nice',
    description: 'Capitale de la Côte d\'Azur, ville d\'art et de lumière, promenade des Anglais.',
    badge: 'Métropole',
  },
  {
    name: 'Cannes',
    description: 'Festival, glamour et Croisette — l\'une des destinations les plus prisées d\'Europe.',
    badge: 'Prestige',
  },
  {
    name: 'Saint-Tropez',
    description: 'Village mythique, vieux port et plages légendaires. L\'excellence à l\'état pur.',
    badge: 'Exclusif',
  },
  {
    name: 'Sainte-Maxime',
    description: 'Face à Saint-Tropez, calme, mer cristalline et marina de plaisance.',
    badge: 'Balnéaire',
  },
  {
    name: 'Saint-Raphaël',
    description: 'Porte du massif de l\'Estérel, berceau de RedRocks, entre mer et roches rouges.',
    badge: 'Notre terroir',
    featured: true,
  },
  {
    name: 'Fréjus',
    description: 'Cité romaine, port de plaisance et accès direct au massif de l\'Estérel.',
    badge: 'Patrimoine',
  },
]

// Points de la carte stylisée — espacés et libellés alternés (haut/bas) pour
// éviter tout chevauchement, en desktop comme en mobile.
const MAP_POINTS = [
  { x: 95,  y: 258, label: 'NICE',        above: true  },
  { x: 225, y: 234, label: 'CANNES',      above: false },
  { x: 355, y: 212, label: 'ST-TROPEZ',   above: true  },
  { x: 470, y: 198, label: 'STE-MAXIME',  above: false },
  { x: 595, y: 180, label: 'ST-RAPHAËL',  above: true  },
  { x: 715, y: 164, label: 'FRÉJUS',      above: false },
]

export default function Zones() {
  const ref = useReveal()

  return (
    <section id="zones" className="py-28 bg-sand" aria-labelledby="zones-title">
      <div ref={ref} className="max-w-7xl mx-auto px-6">

        {/* En-tête */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="section-eyebrow reveal">Notre territoire</p>
          <span className="gold-rule reveal reveal-delay-1" />
          <h2 id="zones-title" className="section-title mt-4 reveal reveal-delay-1">
            Présents sur toute<br />
            <em className="text-anthracite not-italic">la Côte d'Azur</em>
          </h2>
          <p className="font-sans font-light text-anthracite/70 mt-5 leading-relaxed reveal reveal-delay-2">
            De Nice à Fréjus, notre réseau couvre les destinations les plus recherchées de la Riviera française.
          </p>
        </div>

        {/* Carte stylisée — littoral réel + tracé des villes superposé */}
        <div className="reveal reveal-delay-2 mb-14">
          <div
            className="group relative w-full max-w-3xl mx-auto rounded-card overflow-hidden"
            style={{ aspectRatio: '16/7' }}
          >
            {/* Fond carte — photo aérienne du littoral azuréen */}
            <img
              src={MEDIA.zonesCoast}
              alt="Littoral de la Côte d'Azur vu du ciel"
              loading="lazy"
              width="1600"
              height="700"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
            />
            {/* Voile sombre pour la lisibilité du tracé et des libellés */}
            <div
              className="absolute inset-0"
              style={{
                background: 'linear-gradient(135deg, rgba(13,30,46,0.78) 0%, rgba(26,42,58,0.62) 50%, rgba(43,32,28,0.7) 100%)',
              }}
            />
            {/* Ligne côtière stylisée + points des villes */}
            <svg
              className="absolute inset-0 w-full h-full"
              viewBox="0 0 800 350"
              preserveAspectRatio="xMidYMid meet"
            >
              <path
                d="M 40 285 Q 160 250 230 232 Q 340 212 470 198 Q 600 182 760 158"
                fill="none"
                stroke="#C8A06A"
                strokeWidth="2"
                strokeDasharray="8 4"
                opacity="0.55"
              />
              {MAP_POINTS.map(({ x, y, label, above }) => (
                <g key={label}>
                  <circle cx={x} cy={y} r="10" fill="#B23A2E" fillOpacity="0.25" />
                  <circle cx={x} cy={y} r="4.5" fill="#B23A2E" />
                  <text
                    x={x}
                    y={above ? y - 14 : y + 22}
                    fill="#FAF4EF"
                    fontSize="13"
                    fontFamily="Inter, sans-serif"
                    textAnchor="middle"
                    fontWeight="500"
                    letterSpacing="0.5"
                  >
                    {label}
                  </text>
                </g>
              ))}
              <text x="400" y="332" fill="#C8A06A" fontSize="13" fontFamily="Georgia, serif"
                textAnchor="middle" fontStyle="italic" opacity="0.7">
                Méditerranée
              </text>
            </svg>
          </div>
        </div>

        {/* Grille des villes */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {ZONES.map((zone, i) => (
            <div
              key={zone.name}
              className={`reveal reveal-delay-${(i % 3) + 1} relative p-7 rounded-card border transition-all duration-300
                ${zone.featured
                  ? 'border-red-deep bg-red-deep text-cream hover:-translate-y-1 hover:shadow-soft'
                  : 'border-stone bg-white hover:border-stone-dk hover:shadow-soft hover:-translate-y-1'
                }`}
            >
              {/* Badge */}
              <span className={`font-sans text-xs tracking-widest uppercase mb-2 block ${
                zone.featured ? 'text-gold' : 'text-gold'
              }`}>
                {zone.badge}
              </span>
              {/* Nom */}
              <h3 className={`font-serif text-2xl font-light mb-3 ${
                zone.featured ? 'text-cream' : 'text-anthracite'
              }`}>
                {zone.name}
              </h3>
              {/* Description */}
              <p className={`font-sans text-sm leading-relaxed ${
                zone.featured ? 'text-cream/80' : 'text-anthracite/65'
              }`}>
                {zone.description}
              </p>
              {/* Filet décoratif */}
              <span className={`absolute bottom-5 right-5 block w-8 h-px ${
                zone.featured ? 'bg-gold/60' : 'bg-red-light'
              }`} />
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
