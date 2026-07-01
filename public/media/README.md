# Médias locaux — `public/media/`

Visuels hébergés **localement** (fiabilité + performance, aucune dépendance CDN
tierce pour le rendu critique). Référencés dans `src/data/media.js`.

| Fichier | Usage | Source (libre de droits) |
|---------|-------|--------------------------|
| `hero-esterel.mp4` | Vidéo du Hero, desktop (1920×1080, 22 s, ~16 Mo) | Pexels — Elisabeth Crevolin (vidéo 4205047) |
| `hero-esterel-540.mp4` | Vidéo du Hero, mobile (960×540, ~5 Mo) | idem (ré-encodée ffmpeg CRF 25) |
| `hero-poster.jpg` | Image de couverture du Hero (LCP) + `og:image` — frame extraite de la vidéo | idem |
| `esterel-roches.jpg` | Section « Notre histoire » | Unsplash |
| `littoral-esterel.jpg` | Fond de la carte des zones (littoral de Saint-Raphaël) | Pexels — Laurent Planson Crequer (photo 29068135) |

## Remplacer un média

Déposez le nouveau fichier ici puis mettez à jour le chemin dans
`src/data/media.js`. Pour la vidéo du Hero, fournissez les **deux renditions**
(desktop + mobile). Exemple avec ffmpeg (installé via `winget install Gyan.FFmpeg`) :

```
ffmpeg -i source.mp4 -an -c:v libx264 -preset slow -crf 24 -movflags +faststart hero-esterel.mp4
ffmpeg -i source.mp4 -an -c:v libx264 -preset slow -crf 25 -vf scale=960:540 -movflags +faststart hero-esterel-540.mp4
ffmpeg -ss 1 -i hero-esterel.mp4 -frames:v 1 -q:v 3 hero-poster.jpg
```

Visez ≤ 16 Mo pour la vidéo desktop et ≤ 6 Mo pour la mobile.
