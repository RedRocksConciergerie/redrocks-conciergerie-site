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
  /* HERO — film de marque 15 s en 6 plans (généré via Higgsfield/Seedance 2.0) :
     villa sur les roches rouges, intérieurs préparés, terrasse au crépuscule,
     final sur l'Estérel. 1080p desktop, rendition 540p pour mobile. */
  heroVideo: '/media/hero-redrocks.mp4',
  heroVideoMobile: '/media/hero-redrocks-540.mp4',

  /* HERO — poster (= 1er plan de la vidéo) : LCP, image locale, affichage immédiat.
     Nom versionné (« redrocks ») : l'ancien hero-poster.jpg est en cache immuable
     1 an chez les visiteurs du site précédent. */
  heroPoster: '/media/hero-redrocks-poster.jpg',

  /* « NOTRE HISTOIRE » — villa contemporaine au-dessus des roches rouges de
     l'Estérel (générée via Higgsfield/GPT Image 2, direction RedRocks). */
  historyRocks: '/media/villa-esterel.jpg',

  /* SERVICES — préparation hôtelière : linge blanc, savons, marbre
     (générée via Higgsfield/GPT Image 2, direction RedRocks). */
  hotelPrep: '/media/preparation-hoteliere.jpg',

  /* ZONES — fond de la « carte » côtière : littoral de l'Estérel à Saint-Raphaël
     (Pexels, Laurent Planson Crequer). */
  zonesCoast: '/media/littoral-esterel.jpg',
}
