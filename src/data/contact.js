/**
 * Coordonnées de contact — SOURCE UNIQUE
 * --------------------------------------
 * Pour activer le téléphone et/ou WhatsApp : renseignez simplement les valeurs
 * ci-dessous. Tant qu'une valeur vaut `null`, l'élément correspondant reste
 * masqué sur le site (aucun faux numéro affiché).
 *
 *  phone     : numéro affiché + lien `tel:` (ex. '+33 6 12 34 56 78')
 *  whatsapp  : numéro international SANS '+' ni espaces (ex. '33612345678')
 */
export const CONTACT = {
  email: 'contact@redrocksconciergerie.com',
  phone: null,        // ← à renseigner quand disponible
  whatsapp: null,     // ← à renseigner quand disponible (format '33XXXXXXXXX')
  instagram: 'https://www.instagram.com/redrocks_conciergerie/',
}

// Construit un lien wa.me à partir du numéro WhatsApp, avec message pré-rempli.
export const whatsappLink = (text = 'Bonjour RedRocks, je souhaite des informations.') =>
  CONTACT.whatsapp
    ? `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`
    : null

// Libellé d'appel à l'action principal, identique sur tout le site.
export const PRIMARY_CTA = 'Estimer le potentiel de mon bien'
