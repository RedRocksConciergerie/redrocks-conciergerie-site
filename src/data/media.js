/**
 * Médias du site
 * --------------
 * Tous les médias sont hébergés LOCALEMENT dans `public/media/` (fiabilité +
 * performance : aucune dépendance à un CDN tiers pour le rendu critique).
 * Sources d'origine libres de droits — Unsplash (licence gratuite) / Pexels.
 *
 * Pour remplacer un visuel : déposez votre fichier dans `public/media/`
 * et mettez à jour le chemin ci-dessous.
 */
export const MEDIA = {
  /* HERO — vidéo plein cadre (Pexels, Elisabeth Crevolin) : roches rouges de
     l'Estérel au soleil couchant face à la Méditerranée. 1080p desktop,
     rendition 540p pour mobile (poids réduit). */
  heroVideo: '/media/hero-esterel.mp4',
  heroVideoMobile: '/media/hero-esterel-540.mp4',

  /* HERO — poster (= frame de la vidéo) : LCP, image locale, affichage immédiat. */
  heroPoster: '/media/hero-poster.jpg',

  /* « NOTRE HISTOIRE » — roches rouges méditerranéennes (origine du nom « RedRocks »). */
  historyRocks: '/media/esterel-roches.jpg',

  /* ZONES — fond de la « carte » côtière : littoral de l'Estérel à Saint-Raphaël
     (Pexels, Laurent Planson Crequer). */
  zonesCoast: '/media/littoral-esterel.jpg',
}
