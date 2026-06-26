import { useEffect, useRef } from 'react'
import { MEDIA } from '../data/media'

export default function Hero() {
  const parallaxRef = useRef(null)

  // Léger effet parallax sur le fond vidéo (overscan de 12% pour éviter les bords visibles)
  useEffect(() => {
    const onScroll = () => {
      if (!parallaxRef.current) return
      const offset = window.scrollY * 0.2
      parallaxRef.current.style.transform = `translateY(${offset}px)`
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      aria-label="Section d'accueil"
    >
      {/* Fond — vidéo immersive (mer Méditerranée vue du ciel · Pexels CC0) */}
      {/* L'overscan -inset-[12%] laisse de la marge pour le parallax */}
      <div ref={parallaxRef} className="absolute -inset-[12%] will-change-transform">
        <video
          className="absolute inset-0 w-full h-full object-cover"
          autoPlay
          loop
          muted
          playsInline
          poster={MEDIA.heroPoster}
          aria-label="Eaux turquoise de la Méditerranée vues du ciel sur la Côte d'Azur"
        >
          <source src={MEDIA.heroVideo} type="video/mp4" />
        </video>
      </div>

      {/* Voile chaud (teinte rouge Estérel) pour l'identité de marque */}
      <div className="absolute inset-0 bg-red-deep/10 mix-blend-multiply" />

      {/* Overlay gradient bas → haut pour lisibilité du texte */}
      <div className="absolute inset-0 bg-gradient-to-t from-anthracite/85 via-anthracite/40 to-anthracite/20" />

      {/* Contenu héro */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        {/* Eyebrow */}
        <p
          className="font-sans text-xs text-gold/90 tracking-widest3 uppercase mb-6 animate-fade-in"
          style={{ animationDelay: '0.2s', opacity: 0, animationFillMode: 'forwards' }}
        >
          Côte d'Azur · Nice · Cannes · Saint-Tropez
        </p>

        {/* Titre principal */}
        <h1
          className="font-serif font-light text-cream leading-tight mb-6 animate-fade-up"
          style={{
            fontSize: 'clamp(2.5rem, 7vw, 5rem)',
            animationDelay: '0.4s',
            opacity: 0,
            animationFillMode: 'forwards',
          }}
        >
          L'art de recevoir,<br />
          <em className="text-red-light not-italic">confié à l'excellence.</em>
        </h1>

        {/* Filet doré */}
        <span
          className="gold-rule animate-fade-in"
          style={{ animationDelay: '0.8s', opacity: 0, animationFillMode: 'forwards' }}
        />

        {/* Sous-titre */}
        <p
          className="font-sans font-light text-cream/80 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mt-6 mb-10 animate-fade-up"
          style={{ animationDelay: '0.7s', opacity: 0, animationFillMode: 'forwards' }}
        >
          Conciergerie privée haut de gamme pour villas, appartements et propriétés d'exception.
          Gestion locative courte durée, discrétion absolue.
        </p>

        {/* CTA */}
        <div
          className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-up"
          style={{ animationDelay: '0.9s', opacity: 0, animationFillMode: 'forwards' }}
        >
          <a href="#contact" className="btn-primary">
            Confier mon bien
          </a>
          <a
            href="#services"
            className="inline-block px-8 py-3 border border-cream/60 text-cream font-sans font-medium text-sm tracking-widest uppercase transition-all duration-300 hover:bg-cream/10"
          >
            Découvrir nos services
          </a>
        </div>
      </div>

      {/* Indicateur de scroll */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-fade-in"
        style={{ animationDelay: '1.2s', opacity: 0, animationFillMode: 'forwards' }}>
        <span className="text-cream/40 font-sans text-xs tracking-widest uppercase">Découvrir</span>
        <div className="w-px h-10 bg-gradient-to-b from-cream/40 to-transparent animate-pulse" />
      </div>
    </section>
  )
}
