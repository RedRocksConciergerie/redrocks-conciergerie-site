import { useReveal } from '../hooks/useReveal'
import { MEDIA } from '../data/media'

// Ordre officiel des destinations, identique sur tout le site :
// Nice, Cannes, Fréjus, Saint-Raphaël, Sainte-Maxime, Saint-Tropez.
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
    name: 'Fréjus',
    description: 'Cité romaine, port de plaisance et accès direct au massif de l\'Estérel.',
    badge: 'Patrimoine',
  },
  {
    name: 'Saint-Raphaël',
    description: 'Porte du massif de l\'Estérel, berceau de RedRocks, entre mer et roches rouges.',
    badge: 'Notre terroir',
    featured: true,
  },
  {
    name: 'Sainte-Maxime',
    description: 'Face à Saint-Tropez, calme, mer cristalline et marina de plaisance.',
    badge: 'Balnéaire',
  },
  {
    name: 'Saint-Tropez',
    description: 'Village mythique, vieux port et plages légendaires. L\'excellence à l\'état pur.',
    badge: 'Exclusif',
  },
]

// Points de la carte stylisée — itinéraire côtier d'est en ouest (Nice → Saint-Tropez),
// espacés et libellés alternés (haut/bas) pour éviter tout chevauchement.
const MAP_POINTS = [
  { x: 78,  y: 160, label: 'Nice',          above: true  },
  { x: 208, y: 182, label: 'Cannes',        above: false },
  { x: 338, y: 200, label: 'Fréjus',        above: true  },
  { x: 462, y: 216, label: 'Saint-Raphaël', above: false },
  { x: 590, y: 234, label: 'Sainte-Maxime', above: true  },
  { x: 718, y: 256, label: 'Saint-Tropez',  above: false },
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
            De Nice à Saint-Tropez, notre réseau couvre six destinations emblématiques de la Riviera française.
          </p>
        </div>

        {/* Carte stylisée — littoral réel + tracé des villes superposé */}
        <div className="reveal reveal-delay-2 mb-14">
          <div
            className="group relative w-full max-w-3xl mx-auto rounded-card overflow-hidden"
            style={{ aspectRatio: '16/7' }}
          >
            {/* Fond carte — roches rouges de l'Estérel face à la Méditerranée */}
            <img
              src={MEDIA.zonesCoast}
              alt="Roches rouges du massif de l'Estérel plongeant dans la mer Méditerranée, à Saint-Raphaël"
              loading="lazy"
              width="1600"
              height="900"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
            />
            {/* Voile sombre chaud pour la lisibilité du tracé et des libellés */}
            <div
              className="absolute inset-0"
              style={{
                background: 'linear-gradient(135deg, rgba(30,20,16,0.72) 0%, rgba(43,32,28,0.55) 50%, rgba(30,20,16,0.72) 100%)',
              }}
            />
            {/* Itinéraire côtier stylisé (Nice → Saint-Tropez) + points des villes */}
            <svg
              className="absolute inset-0 w-full h-full"
              viewBox="0 0 800 350"
              preserveAspectRatio="xMidYMid meet"
            >
              <path
                d="M 36 152 Q 140 168 208 182 Q 336 202 462 216 Q 592 232 764 262"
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
                    y={above ? y - 15 : y + 24}
                    fill="#FAF4EF"
                    fontSize="15"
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
