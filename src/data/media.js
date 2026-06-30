/**
 * Médias du site
 * --------------
 * Images hébergées LOCALEMENT dans `public/media/` (fiabilité + performance :
 * aucune dépendance à un CDN tiers pour le rendu critique).
 * Sources d'origine libres de droits — Unsplash (licence gratuite) / Pexels (CC0).
 *
 * Pour remplacer un visuel : déposez votre fichier dans `public/media/`
 * et mettez à jour le chemin ci-dessous.
 */
export const MEDIA = {
  /* HERO — vidéo plein cadre (Pexels, CC0) — vue aérienne des eaux turquoise
     méditerranéennes. Servie en externe tant qu'une version compressée locale
     n'est pas fournie (voir public/media/README). */
  heroVideo: 'https://videos.pexels.com/video-files/34349611/14552730_2560_1440_30fps.mp4',

  /* HERO — poster (= 1re frame de la vidéo) : LCP, image locale, affichage immédiat. */
  heroPoster: '/media/hero-poster.jpg',

  /* « NOTRE HISTOIRE » — roches rouges méditerranéennes (origine du nom « RedRocks »). */
  historyRocks: '/media/esterel-roches.jpg',

  /* ZONES — fond de la « carte » côtière : littoral azuréen aérien. */
  zonesCoast: '/media/littoral-cote-azur.jpg',
}
