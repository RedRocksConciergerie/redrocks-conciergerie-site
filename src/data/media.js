/**
 * Médias du site — URLs externes (Unsplash + Pexels)
 * ---------------------------------------------------
 * Toutes les ressources sont des liens DIRECTS, libres de droits
 * (licence Unsplash gratuite / Pexels CC0). Aucun téléchargement local.
 *
 * Pour remplacer un visuel : changez simplement l'URL ci-dessous.
 */

// Base CDN Unsplash (sans paramètres) — w = largeur, q = qualité
const u = (id, w = 1600, q = 80, extra = '') =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&q=${q}&w=${w}${extra}`

export const MEDIA = {
  /* HERO — vidéo plein cadre (Pexels, CC0)
     Vue aérienne des eaux turquoise méditerranéennes · A.S. Kacar · 2560×1440 */
  heroVideo: 'https://videos.pexels.com/video-files/34349611/14552730_2560_1440_30fps.mp4',

  /* HERO — poster = image officielle de CETTE vidéo (même cadrage/scène).
     Comme le poster et la 1re frame de la vidéo sont identiques, la transition
     image→vidéo est invisible : plus aucun « flash » au chargement. */
  heroPoster: 'https://images.pexels.com/videos/34349611/aerial-beach-blue-sea-coastal-34349611.jpeg?auto=compress&cs=tinysrgb&w=1920',

  /* « NOTRE HISTOIRE » — roches rouges méditerranéennes (Rocce Rosse, Arbatax,
     Sardaigne) : même roche rouge porphyrique que l'Estérel, plongeant dans la
     mer azur. Raconte l'origine du nom « RedRocks ». · Jürgen Scheeff */
  historyRocks: u('photo-1574014809010-eee047c196ab', 1200, 80, '&h=1500'),

  /* ZONES — fond de la « carte » côtière · littoral azuréen aérien · A. Contenseau */
  zonesCoast: u('photo-1701362611184-41ca0368311c', 1600, 75),
}
