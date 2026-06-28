import { useEffect, useState } from 'react'
import { MEDIA } from '../data/media'

export default function Hero() {
  // La vidéo n'apparaît (en fondu) qu'une fois suffisamment chargée.
  const [videoReady, setVideoReady] = useState(false)
  // Respect de prefers-reduced-motion : on n'autoplay pas la vidéo.
  const [allowVideo, setAllowVideo] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setAllowVideo(!mq.matches)
    const onChange = e => setAllowVideo(!e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  return (
    <section
      id="hero"
      className="relative min-h-[100svh] flex items-center justify-center overflow-hidden bg-anthracite"
      aria-label="Section d'accueil"
    >
      {/* ===== Fond média — image poster (base) + vidéo en fondu par-dessus =====
          Les deux utilisent exactement le même cadrage (inset-0 + object-cover) :
          la transition image→vidéo est invisible, sans flash ni saut. */}
      <div className="absolute inset-0">
        {/* Image de couverture : LCP, chargée en priorité, toujours visible dessous.
            Sert de fond de chargement ET de repli si la vidéo ne peut pas se lire. */}
        <img
          src={MEDIA.heroPoster}
          alt="Littoral de la Côte d'Azur et eaux turquoise de la Méditerranée vus du ciel"
          width="1920"
          height="1080"
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Vidéo : apparaît en fondu une fois prête. Désactivée si mouvement réduit. */}
        {allowVideo && (
          <video
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-[1200ms] ease-out ${
              videoReady ? 'opacity-100' : 'opacity-0'
            }`}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            aria-hidden="true"
            tabIndex={-1}
            onCanPlay={() => setVideoReady(true)}
            onError={() => setVideoReady(false)}
          >
            <source src={MEDIA.heroVideo} type="video/mp4" />
          </video>
        )}
      </div>

      {/* Voilage chaud très léger (identité minérale) */}
      <div className="absolute inset-0 bg-red-deep/5 mix-blend-multiply" />

      {/* Dégradé pour la lisibilité du texte (hauteur stable, pas de saut) */}
      <div className="absolute inset-0 bg-gradient-to-t from-anthracite/85 via-anthracite/40 to-anthracite/25" />

      {/* ===== Contenu héro ===== */}
      <div className="relative z-10 text-center px-6 max-w-3xl mx-auto">
        {/* Surtitre */}
        <p
          className="font-sans text-xs text-gold/90 tracking-widest3 uppercase mb-6 animate-fade-in"
          style={{ animationDelay: '0.1s', opacity: 0, animationFillMode: 'forwards' }}
        >
          Conciergerie privée · Saint-Raphaël & Côte d'Azur
        </p>

        {/* Titre */}
        <h1
          className="font-serif font-light text-cream leading-[1.05] mb-6 animate-fade-up"
          style={{
            fontSize: 'clamp(2.4rem, 6vw, 4.75rem)',
            animationDelay: '0.25s',
            opacity: 0,
            animationFillMode: 'forwards',
          }}
        >
          Votre bien,<br />
          <em className="text-terracotta not-italic">confié à l'excellence.</em>
        </h1>

        {/* Filet doré */}
        <span
          className="gold-rule animate-fade-in"
          style={{ animationDelay: '0.5s', opacity: 0, animationFillMode: 'forwards' }}
        />

        {/* Sous-titre */}
        <p
          className="font-sans font-light text-cream/85 text-base md:text-xl max-w-2xl mx-auto leading-relaxed mt-6 mb-10 animate-fade-up"
          style={{ animationDelay: '0.45s', opacity: 0, animationFillMode: 'forwards' }}
        >
          Conciergerie privée haut de gamme pour villas, appartements et propriétés d'exception.
          Gestion locative courte durée, excellence opérationnelle et discrétion absolue.
        </p>

        {/* Boutons */}
        <div
          className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-up"
          style={{ animationDelay: '0.65s', opacity: 0, animationFillMode: 'forwards' }}
        >
          <a href="#contact" className="btn-primary">
            Confier mon bien
          </a>
          <a
            href="#services"
            className="inline-block px-8 py-3 rounded-btn border border-cream/60 text-cream font-sans font-medium
                       text-sm tracking-widest uppercase transition-all duration-300
                       hover:bg-cream/15 hover:border-cream"
          >
            Découvrir nos services
          </a>
        </div>
      </div>

      {/* Indicateur de défilement — discret */}
      <div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-fade-in"
        style={{ animationDelay: '1s', opacity: 0, animationFillMode: 'forwards' }}
        aria-hidden="true"
      >
        <span className="text-cream/50 font-sans text-[0.65rem] tracking-widest uppercase">Découvrir</span>
        <span className="w-px h-10 bg-gradient-to-b from-cream/50 to-transparent" />
      </div>
    </section>
  )
}
