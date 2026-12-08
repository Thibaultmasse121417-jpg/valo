# Estalia — site v11

Site de zéro, sur le modèle de deux références :
- **Accueil et Offres** : registre sombre, vidéos plein écran, grandes capitales fines (modèle Flying House Films).
- **Réalisations, Contact, Mentions légales** : registre ivoire, portfolio éditorial, serif fine en italique (modèle Salt Cinema).

Textes, vidéos, logo et nom sont propres à Estalia : rien n'est repris des sites de référence.

## Lancer
```bash
npm install
npm run dev      # développement
npm run build    # site statique dans dist/
```

## Modifier
- Coordonnées, prix, packs, formules, offre découverte, adresse du formulaire : `src/config.js` (valeurs « À VALIDER »).
- Textes : fichiers `*.html` à la racine ; en-têtes et pieds de page dans `src/partials/`.
- Styles : `src/style.css`. Comportements : `src/main.js`.

## Remplacer les vidéos

Toutes les vidéos sont dans `public/media/`. Pour en changer une, remplacez le fichier **en gardant exactement le même nom**, sans toucher au code. Chaque vidéo a une image d'attente du même nom en `.jpg` (la première image de la vidéo convient). Exportez en MP4 H.264, sans son, en 1600 à 1920 px de large, de 10 à 25 s, en boucle propre, et de préférence sous 8 Mo.

| Fichier | Où il apparaît | Format |
| --- | --- | --- |
| `hero.mp4` | Accueil, ouverture plein écran (ordinateur) | 16:9 |
| `hero-m.mp4` | Accueil, ouverture (téléphone) | 9:16 |
| `standard.mp4` | Accueil, « Un nouveau standard » | 16:9 |
| `valeur.mp4` | Accueil, « Chaque bien à sa juste valeur » ; ouverture de la page Offres | 16:9, sujet à gauche |
| `marketing.mp4` | Accueil, « Vous filmez. Nous faisons le film. » (assombrie) | 16:9 |
| `diff-1/2/3.mp4` | Accueil, les 3 cartes « La différence » ; cartes des packs | 16:9, 960 px suffisent |
| `f-maison/f-villa/f-residence.mp4` | Accueil, carrousel « Nos films signature » ; Réalisations | 16:9 (recadré en 2,4:1 dans le carrousel) |
| `f-campagne/f-loft/f-cuisine.mp4` | Réalisations, grille de films | 16:9 |
| `final.mp4` | Accueil, « La puissance du marketing cinématographique » | 16:9 |
| `s-sdb.mp4`, `s-agent.mp4` | Encadré « Premier Reel offert » ; Réalisations, formats courts | 9:16 |
| `s-visite.mp4`, `s-conseil.mp4` | Réalisations, formats courts | 9:16 |
| `split-l.mp4`, `split-r.mp4` | Réalisations, ouverture en deux vidéos côte à côte | 5:6 environ |
| `band.mp4` | Bandeau au-dessus du pied de page (Accueil, Offres) | panoramique 1920×700 |
| `p-1` à `p-8.jpg` | Réalisations, mosaïque « Images extraites » | images fixes |
| `c-bw.jpg`, `c-col.jpg` | Réalisations et Contact, les deux images d'appel | portrait |

Les titres et descriptions des films sont dans `index.html` (carrousel) et `realisations.html` (légendes).

Quand vos propres films remplaceront les démonstrations, retirez les mentions « démonstration » : pied de page (`src/partials/ft-fhf.html`, `ft-salt.html`), légendes de `realisations.html`, note du carrousel dans `index.html`, dernière question de la FAQ dans `offres.html`, et la section « Images et vidéos » des mentions légales.

Polices : Jost, Cormorant Garamond, Aileron (licences libres), au plus proche des polices payantes des références (Balto, IvyPresto).
