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

## Médias
Vidéos et images de démonstration montées à partir de rushs Pexels (licence Pexels), sans texte incrusté, dans `public/media/`. À remplacer par vos propres films.

Polices : Jost, Cormorant Garamond, Aileron (licences libres), au plus proche des polices payantes des références (Balto, IvyPresto).
