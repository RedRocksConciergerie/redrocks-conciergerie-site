/**
 * Logo officiel RedRocks Conciergerie.
 * Centralise les chemins et les dimensions intrinsèques (anti-CLS).
 *
 *  variant : 'white' (fonds sombres) | 'black' (fonds clairs)
 *  type    : 'full'  (monogramme + texte) | 'mark' (monogramme seul)
 *  La taille se contrôle via className (ex. "h-12 md:h-14").
 */
const SOURCES = {
  full: {
    white: '/redrocks-logo-white-transparent.png',
    black: '/redrocks-logo-black-transparent.png',
    w: 977, h: 454,
  },
  mark: {
    white: '/redrocks-mark-white-transparent.png',
    black: '/redrocks-mark-black-transparent.png',
    w: 505, h: 298,
  },
}

export default function Logo({
  variant = 'black',
  type = 'full',
  className = '',
  alt = 'RedRocks Conciergerie',
  priority = false,
}) {
  const s = SOURCES[type]
  return (
    <img
      src={s[variant]}
      alt={alt}
      width={s.w}
      height={s.h}
      loading={priority ? 'eager' : 'lazy'}
      fetchpriority={priority ? 'high' : undefined}
      decoding="async"
      className={`w-auto object-contain select-none ${className}`}
      draggable="false"
    />
  )
}
