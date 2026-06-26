# RedRocks Conciergerie — Site vitrine

Site one-page premium pour **RedRocks Conciergerie**, conciergerie privée haut de gamme sur la Côte d'Azur.

Stack : **React 18 + Vite 5 + Tailwind CSS 3**

---

## Installation & lancement

```bash
# 1. Aller dans le dossier du projet
cd redrocks-site

# 2. Installer les dépendances
npm install

# 3. Lancer en développement (hot reload)
npm run dev
# → http://localhost:5173

# 4. Build de production
npm run build

# 5. Prévisualiser le build
npm run preview
```

---

## Structure du projet

```
redrocks-site/
├── public/
│   ├── logo-dark.svg        ← Logo blanc (fond sombre) — REMPLACER par le vrai PNG/SVG
│   ├── logo-light.svg       ← Logo noir (fond clair)  — REMPLACER par le vrai PNG/SVG
│   └── favicon.svg          ← Favicon — personnaliser si besoin
│
├── src/
│   ├── components/
│   │   ├── Header.jsx       ← Navigation sticky, logo, burger mobile
│   │   ├── Hero.jsx         ← Section d'accueil immersive + parallax
│   │   ├── About.jsx        ← Présentation RedRocks + chiffres clés
│   │   ├── Services.jsx     ← 6 cartes de prestations (tirées du contrat)
│   │   ├── Zones.jsx        ← Carte SVG + grille des 6 villes
│   │   ├── WhyUs.jsx        ← 6 arguments différenciants (fond sombre)
│   │   ├── Pricing.jsx      ← Tarifs contractuels présentés avec élégance
│   │   ├── Testimonials.jsx ← 3 témoignages placeholder
│   │   ├── Contact.jsx      ← Formulaire + coordonnées
│   │   └── Footer.jsx       ← Logo, nav, zones, légaux
│   ├── hooks/
│   │   └── useReveal.js     ← Hook IntersectionObserver (scroll reveal)
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css            ← Tailwind + tokens CSS personnalisés
│
├── tailwind.config.js       ← Palette couleurs + typo (tokens centralisés)
├── index.html               ← SEO meta, Open Graph, JSON-LD LocalBusiness
└── vite.config.js
```

---

## Personnalisations essentielles

### 1. Logos
Remplacer les fichiers SVG placeholder par vos vrais logos :
- `public/logo-dark.svg` → logo **blanc** (utilisé sur header transparent + footer sombre)
- `public/logo-light.svg` → logo **noir/anthracite** (utilisé sur header scrollé)

Formats acceptés : SVG (recommandé) ou PNG avec fond transparent.

### 2. Photos
Remplacer les fonds dégradés placeholder par de vraies photos :

**Les visuels sont déjà intégrés** via des URLs externes libres de droits
(Unsplash — licence gratuite ; Pexels — CC0). Toutes les URLs sont centralisées
dans **`src/data/media.js`** : changez une URL à cet endroit pour remplacer un visuel.

| Clé `media.js` | Composant | Visuel actuel | Source |
|----------------|-----------|---------------|--------|
| `heroVideo`  | `Hero.jsx`  | Vidéo mer Méditerranée vue du ciel (2560×1440) | Pexels · A.S. Kacar |
| `heroPoster` | `Hero.jsx`  | Poster/fallback côte d'Azur aérienne | Unsplash · A. Contenseau |
| `aboutVilla` | `About.jsx` | Villa de luxe & piscine sur la mer | Unsplash · M. Evardson |
| `zonesCoast` | `Zones.jsx` | Littoral azuréen (fond de carte) | Unsplash · A. Contenseau |

Pour utiliser vos **propres** photos : placez-les dans `public/` et remplacez la
valeur correspondante par `/ma-photo.jpg` dans `media.js`.

> ⚠️ **Performance** : la vidéo hero pèse ~36 Mo (UHD 1440p). Le poster s'affiche
> immédiatement, mais pour viser Lighthouse > 90 vous pouvez héberger une version
> 720p/1080p compressée localement et pointer `heroVideo` dessus.

### 3. Formulaire de contact
Dans `Contact.jsx`, ligne `fetch('https://formspree.io/f/YOUR_FORM_ID', ...)` :
- Créer un compte sur [formspree.io](https://formspree.io)
- Remplacer `YOUR_FORM_ID` par votre identifiant de formulaire
- Ou adapter pour EmailJS / votre propre API

### 4. Réseaux sociaux
Dans `Footer.jsx`, remplacer les `href: '#'` par vos vraies URLs Instagram et LinkedIn.

### 5. Numéro de téléphone
Dans `Contact.jsx`, remplacer `'Sur demande'` par votre numéro réel.

### 6. Mentions légales
Créer les pages `/mentions-legales` et `/confidentialite` (liens en bas de footer).

---

## Palette de couleurs (tailwind.config.js)

| Token | Valeur | Usage |
|-------|--------|-------|
| `red-deep` | `#B23A2E` | CTA, accents principaux |
| `red-warm` | `#C75B45` | Survols, dégradés |
| `red-light` | `#E3A493` | Terracotta poudré, bordures douces |
| `cream` | `#FAF4EF` | Fond de page, texte sur sombre |
| `anthracite` | `#2B201C` | Texte principal, sections sombres |
| `gold` | `#C8A06A` | Filets, détails de luxe, badges |
| `sand` | `#F0E6DC` | Fond secondaire (sections alternées) |

---

## SEO & performances

- Balises `<meta>` et Open Graph configurées dans `index.html`
- Données structurées **JSON-LD LocalBusiness** avec zones et activité
- Images : ajouter `loading="lazy"` sur les `<img>` (déjà présent sur le logo)
- Polices Google Fonts préchargées via `<link rel="preconnect">`
- Visez un score Lighthouse > 90 en production après ajout des vraies photos

---

## Déploiement recommandé

| Plateforme | Commande | Notes |
|------------|----------|-------|
| **Vercel** | `vercel deploy` | Zéro config, CDN mondial |
| **Netlify** | drag & drop du dossier `dist/` | Simple et rapide |
| **OVH / hébergement classique** | Upload `dist/` en FTP | Après `npm run build` |
