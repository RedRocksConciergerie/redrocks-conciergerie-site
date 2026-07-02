import { useEffect, useState } from 'react'
import { MEDIA } from '../data/media'
import { PRIMARY_CTA } from '../data/contact'

export default function Hero() {
  // La vidéo n'apparaît (en fondu) qu'une fois suffisamment chargée.
  const [videoReady, setVideoReady] = useState(false)
  // Respect de prefers-reduced-motion : on n'autoplay pas la vidéo.
  const [allowVideo, setAllowVideo] = useState(false)
  // Rendition adaptée à l'écran : 540p sur mobile, 1080p au-delà (poids réduit).
  const [videoSrc, setVideoSrc] = useState(null)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setAllowVideo(!mq.matches)
    const onChange = e => setAllowVideo(!e.matches)
    mq.addEventListener('change', onChange)
    setVideoSrc(window.matchMedia('(max-width: 767px)').matches ? MEDIA.heroVideoMobile : MEDIA.heroVideo)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  return (
    <section
      id="hero"
      className="relative min-h-[100svh] flex items-center justify-center overflow-hidden bg-anthracite"
      aria-label="Section d'accueil"
    >
      {/* ===== Fond média — image poster (base) + vidéo en fondu par-dessus =====
          Les deux utilisent exactement le même cadrage (inset-0 + object-cover),
          ce qui élimine tout saut de mise en page entre l'image et la vidéo. */}
      <div className="absolute inset-0">
        {/* Image de couverture : LCP, chargée en priorité, toujours visible dessous.
            Sert de fond de chargement ET de repli si la vidéo ne peut pas se lire. */}
        <img
          src={MEDIA.heroPoster}
          alt="Villa contemporaine avec piscine posée sur les roches rouges de l'Estérel face à la Méditerranée, au lever du soleil"
          width="1920"
          height="1080"
          fetchpriority="high"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Vidéo : apparaît en fondu d'opacité une fois prête. Désactivée si
            l'utilisateur préfère un mouvement réduit. */}
        {allowVideo && videoSrc && (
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
            <source src={videoSrc} type="video/mp4" />
          </video>
        )}
      </div>

      {/* Voilage chaud très léger (identité minérale) */}
      <div className="absolute inset-0 bg-red-deep/5 mix-blend-multiply" />

      {/* Dégradé pour la lisibilité du texte (hauteur stable, pas de saut) */}
      <div className="absolute inset-0 bg-gradient-to-t from-anthracite/85 via-anthracite/45 to-anthracite/25" />

      {/* Voile radial centré sur le bloc de texte : garantit le contraste même
          sur les frames à ciel clair, sans assombrir l'ensemble du cadre */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 75% 65% at 50% 53%, rgba(23,14,11,0.50) 0%, rgba(23,14,11,0.32) 40%, rgba(23,14,11,0.14) 68%, rgba(23,14,11,0) 92%)',
        }}
      />

      {/* ===== Contenu héro ===== */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <p
          className="font-sans text-xs md:text-sm font-medium text-gold tracking-widest3 uppercase mb-6 animate-fade-in"
          style={{
            animationDelay: '0.15s',
            opacity: 0,
            animationFillMode: 'forwards',
            textShadow: '0 1px 3px rgba(20,12,10,0.85), 0 2px 14px rgba(20,12,10,0.55)',
          }}
        >
          Conciergerie haut de gamme · Côte d'Azur
        </p>

        <h1
          className="font-serif font-light text-cream leading-tight mb-6 animate-fade-up"
          style={{
            fontSize: 'clamp(2.4rem, 6.5vw, 4.75rem)',
            animationDelay: '0.3s',
            opacity: 0,
            animationFillMode: 'forwards',
            textShadow: '0 2px 6px rgba(20,12,10,0.55), 0 6px 28px rgba(20,12,10,0.35)',
          }}
        >
          Votre bien d'exception,<br />
          <em className="text-red-light not-italic">géré sans la moindre contrainte.</em>
        </h1>

        <span
          className="gold-rule animate-fade-in"
          style={{ animationDelay: '0.7s', opacity: 0, animationFillMode: 'forwards' }}
        />

        <p
          className="font-sans font-light text-cream/90 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mt-6 mb-10 animate-fade-up"
          style={{
            animationDelay: '0.55s',
            opacity: 0,
            animationFillMode: 'forwards',
            textShadow: '0 1px 4px rgba(20,12,10,0.6)',
          }}
        >
          Nous prenons en charge votre location courte durée de A à Z, de Nice à Saint-Tropez :
          revenus optimisés, bien valorisé, voyageurs accueillis aux standards de l'hôtellerie.
        </p>

        <div
          className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-up"
          style={{ animationDelay: '0.75s', opacity: 0, animationFillMode: 'forwards' }}
        >
          <a href="#contact" className="btn-primary">
            {PRIMARY_CTA}
          </a>
          <a
            href="#services"
            className="inline-block px-8 py-3 rounded-btn border border-cream/50 text-cream font-sans font-medium
                       text-sm tracking-widest uppercase transition-all duration-300 hover:bg-cream/10 hover:border-cream"
          >
            Découvrir nos services
          </a>
        </div>

        {/* Bandeau de confiance — l'offre en une ligne, lisible dès l'arrivée */}
        <p
          className="font-sans text-xs md:text-sm text-cream/75 tracking-wider mt-9 animate-fade-in"
          style={{
            animationDelay: '0.9s',
            opacity: 0,
            animationFillMode: 'forwards',
            textShadow: '0 1px 4px rgba(20,12,10,0.6)',
          }}
        >
          Commission unique de 20 % HT&ensp;·&ensp;Ménage refacturé au réel&ensp;·&ensp;Avis voyageurs 5★
        </p>
      </div>

      {/* Indicateur de défilement — discret, sans mouvement permanent */}
      <div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center gap-2 animate-fade-in"
        style={{ animationDelay: '1.1s', opacity: 0, animationFillMode: 'forwards' }}
        aria-hidden="true"
      >
        <span className="text-cream/45 font-sans text-[0.65rem] tracking-widest uppercase">Découvrir</span>
        <span className="w-px h-10 bg-gradient-to-b from-cream/45 to-transparent" />
      </div>
    </section>
  )
}
