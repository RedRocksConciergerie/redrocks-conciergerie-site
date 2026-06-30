# Médias locaux — `public/media/`

Visuels hébergés **localement** (fiabilité + performance, aucune dépendance CDN
tierce pour le rendu critique). Référencés dans `src/data/media.js`.

| Fichier | Usage | Remplacement |
|---------|-------|--------------|
| `hero-poster.jpg` | Image de couverture du Hero (LCP) + `og:image` | Déposez votre image (≈ 1920×1080) sous ce nom |
| `esterel-roches.jpg` | Section « Notre histoire » | idem |
| `littoral-cote-azur.jpg` | Fond de la carte des zones | idem |

## Vidéo du Hero

La vidéo de fond (`MEDIA.heroVideo`) est encore servie en externe (Pexels),
faute d'outil de compression dans l'environnement de build. Pour l'héberger
localement (recommandé pour viser Lighthouse > 90) :

1. Compressez une version **1080p H.264** (≈ 2–4 Mbps, boucle courte), idéalement
   sous **8 Mo**. Exemple avec ffmpeg :
   ```
   ffmpeg -i source.mp4 -vf "scale=-2:1080" -c:v libx264 -b:v 3M -an -movflags +faststart hero.mp4
   ```
2. Déposez le fichier ici : `public/media/hero.mp4`.
3. Dans `src/data/media.js`, remplacez la valeur de `heroVideo` par `'/media/hero.mp4'`.

À défaut de vidéo, le poster local suffit : le Hero reste élégant et plus rapide.
