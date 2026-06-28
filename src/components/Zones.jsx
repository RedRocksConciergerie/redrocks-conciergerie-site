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

export default function Zones() {
  const ref = useReveal()

  return (
    <section id="zones" className="py-28 bg-cream" aria-labelledby="zones-title">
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
            {/* Fond carte — photo aérienne du littoral azuréen (Unsplash) */}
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
            {/* Ligne côtière stylisée */}
            <svg
              className="absolute inset-0 w-full h-full opacity-30"
              viewBox="0 0 800 350"
              preserveAspectRatio="xMidYMid meet"
            >
              <path
                d="M 50 280 Q 150 240 200 260 Q 280 240 350 200 Q 420 170 480 190 Q 560 180 620 160 Q 700 140 750 150"
                fill="none"
                stroke="#C8A06A"
                strokeWidth="2"
                strokeDasharray="8 4"
              />
              {/* Points des villes */}
              {[
                { x: 180, y: 255, label: 'Nice' },
                { x: 305, y: 218, label: 'Cannes' },
                { x: 430, y: 188, label: 'St-Tropez' },
                { x: 490, y: 192, label: 'Ste-Maxime' },
                { x: 560, y: 178, label: 'St-Raphaël' },
                { x: 620, y: 165, label: 'Fréjus' },
              ].map(({ x, y, label }) => (
                <g key={label}>
                  <circle cx={x} cy={y} r="5" fill="#B23A2E" />
                  <circle cx={x} cy={y} r="10" fill="#B23A2E" fillOpacity="0.3" />
                  <text
                    x={x}
                    y={y - 16}
                    fill="#FAF4EF"
                    fontSize="11"
                    fontFamily="Inter, sans-serif"
                    textAnchor="middle"
                    fontWeight="400"
                    letterSpacing="1"
                  >
                    {label.toUpperCase()}
                  </text>
                </g>
              ))}
              {/* Mer */}
              <text x="400" y="320" fill="#C8A06A" fontSize="12" fontFamily="Georgia, serif"
                textAnchor="middle" fontStyle="italic" opacity="0.6">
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
