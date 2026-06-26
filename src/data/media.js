/**
 * Médias du site — URLs externes (Unsplash + Pexels)
 * ---------------------------------------------------
 * Toutes les ressources sont des liens DIRECTS, libres de droits
 * (licence Unsplash gratuite / Pexels CC0). Aucun téléchargement local.
 *
 * Pour remplacer un visuel : changez simplement l'URL ci-dessous.
 * Les images Unsplash acceptent des paramètres de redimensionnement :
 *   ?auto=format&fit=crop&q=80&w=1600   (w = largeur en px, q = qualité)
 */

// Base CDN Unsplash (sans paramètres)
const u = (id, w = 1600, q = 80) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&q=${q}&w=${w}`

export const MEDIA = {
  /* HERO — vidéo plein cadre (Pexels, CC0)
     Vue aérienne des eaux turquoise méditerranéennes · A.S. Kacar · 2560×1440 */
  heroVideo: 'https://videos.pexels.com/video-files/34349611/14552730_2560_1440_30fps.mp4',

  /* Image de secours / poster pendant le chargement de la vidéo
     Côte d'Azur vue aérienne (Saint-Jean-Cap-Ferrat) · Antoine Contenseau */
  heroPoster: u('photo-1701362611184-41ca0368311c', 1920, 70),

  /* ABOUT — visuel vertical 4/5
     Villa de luxe, piscine surplombant la Méditerranée · Margo Evardson */
  aboutVilla: u('photo-1765999906700-2d4dfd392966', 1200),

  /* ZONES — fond de la « carte » côtière
     Littoral azuréen vu du ciel · Antoine Contenseau */
  zonesCoast: u('photo-1701362611184-41ca0368311c', 1600, 75),
}
