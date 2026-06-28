/**
 * Médias du site — URLs externes (Unsplash) libres de droits
 * (licence Unsplash gratuite). Aucun téléchargement local requis.
 *
 * Pour remplacer un visuel : changez l'URL ci-dessous.
 */

// Base CDN Unsplash — w = largeur, q = qualité
const u = (id, w = 1600, q = 80, extra = '') =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&q=${q}&w=${w}${extra}`

// Image responsive Unsplash : renvoie { src, srcSet } pour un <img> performant
const responsive = (id, q = 60, widths = [1280, 1920, 2400]) => ({
  src: u(id, widths[1], q),
  srcSet: widths.map(w => `${u(id, w, q)} ${w}w`).join(', '),
})

export const MEDIA = {
  /* HERO — image principale : roches rouges méditerranéennes plongeant dans
     une mer turquoise (massif de l'Estérel / Côte d'Azur). Photo réelle,
     licence Unsplash libre · Ronald Vermeijs.
     ----------------------------------------------------------------------
     Pour utiliser VOTRE propre photo de Saint-Raphaël (Le Dramont, Agay,
     Cap Roux…) : déposez le fichier dans public/ (ex. hero-esterel-redrocks.webp)
     puis remplacez la ligne ci-dessous par :
       hero: { src: '/hero-esterel-redrocks.webp', srcSet: undefined },
  */
  hero: responsive('photo-1764340267547-ba9f653e32d1', 60),

  /* « NOTRE HISTOIRE » — roches rouges (Rocce Rosse, Sardaigne) · J. Scheeff */
  historyRocks: u('photo-1574014809010-eee047c196ab', 1200, 80, '&h=1500'),

  /* ZONES — fond de la « carte » côtière · littoral azuréen aérien · A. Contenseau */
  zonesCoast: u('photo-1701362611184-41ca0368311c', 1600, 75),
}
