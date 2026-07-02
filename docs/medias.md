# Médias locaux — `public/media/`

Visuels hébergés **localement** (fiabilité + performance, aucune dépendance CDN
tierce pour le rendu critique). Référencés dans `src/data/media.js`.

| Fichier | Usage | Source |
|---------|-------|--------|
| `hero-redrocks.mp4` | Film de marque du Hero, desktop (1920×1080, 15 s, 6 plans, ~3 Mo) | Généré via Higgsfield (Seedance 2.0), compte RedRocks |
| `hero-redrocks-540.mp4` | Idem, rendition mobile (960×540, ~0,7 Mo) | idem (ré-encodée ffmpeg CRF 25) |
| `hero-redrocks-poster.jpg` | Image de couverture du Hero (LCP) + `og:image` — 1er plan de la vidéo | idem |
| `villa-esterel.jpg` | Section « Notre histoire » (villa sur les roches rouges) | Généré via Higgsfield (GPT Image 2), compte RedRocks |
| `preparation-hoteliere.jpg` | Bandeau « Consommables & préparation hôtelière » | idem |
| `littoral-esterel.jpg` | Fond de la carte des zones (littoral de Saint-Raphaël) | Pexels — Laurent Planson Crequer (photo 29068135, libre de droits) |

## Remplacer un média

Déposez le nouveau fichier ici puis mettez à jour le chemin dans
`src/data/media.js`. Pour la vidéo du Hero, fournissez les **deux renditions**
(desktop + mobile) et régénérez le poster. Exemple avec ffmpeg (installé via
`winget install Gyan.FFmpeg`) :

```
ffmpeg -i source.mp4 -an -c:v libx264 -preset slow -crf 24 -movflags +faststart hero-redrocks.mp4
ffmpeg -i source.mp4 -an -c:v libx264 -preset slow -crf 25 -vf scale=960:540 -movflags +faststart hero-redrocks-540.mp4
ffmpeg -ss 1.2 -i hero-redrocks.mp4 -frames:v 1 -q:v 3 hero-redrocks-poster.jpg
```

Visez ≤ 16 Mo pour la vidéo desktop et ≤ 6 Mo pour la mobile.
