import { useState } from 'react'
import { MEDIA } from '../data/media'

export default function Hero() {
  // Apparition douce de l'image une fois chargée ; repli sombre si erreur.
  const [loaded, setLoaded] = useState(false)
  const [failed, setFailed] = useState(false)

  return (
    <section
      id="hero"
      className="relative flex items-center justify-center overflow-hidden bg-anthracite
                 min-h-[100svh]"
      aria-label="Section d'accueil"
    >
      {/* ===== Image de fond — roches rouges de l'Estérel / Méditerranée =====
          Le fond anthracite de la section sert de repli : aucun écran blanc
          ni image cassée, même si le visuel ne charge pas. */}
      {!failed && (
        <img
          src={MEDIA.hero.src}
          srcSet={MEDIA.hero.srcSet}
          sizes="100vw"
          alt="Roches rouges de l'Estérel plongeant dans la mer Méditerranée, près de Saint-Raphaël"
          width="1920"
          height="1080"
          fetchPriority="high"
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ease-out ${
            loaded ? 'opacity-100' : 'opacity-0'
          }`}
          style={{ objectPosition: 'center' }}
        />
      )}

      {/* Overlays premium — non uniformes : on garde les roches et la mer
          lumineuses, on assombrit le centre (texte) et le bas (boutons). */}
      <div className="absolute inset-0 bg-gradient-to-t from-anthracite/85 via-anthracite/25 to-anthracite/45" />
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(43,32,28,0.42) 0%, rgba(43,32,28,0.12) 45%, rgba(43,32,28,0) 72%)',
        }}
      />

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
        <span className="w-px h-10 bg-gradient-to-b from-cream/50 to-transparent animate-pulse" />
      </div>
    </section>
  )
}
