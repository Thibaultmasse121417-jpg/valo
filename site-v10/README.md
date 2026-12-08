# Estalia — site v10 « La salle de montage »

Site vitrine et d'acquisition d'un studio de production et post-production vidéo immobilière à distance.

## Lancer

```bash
npm install
npm run dev       # développement
npm run build     # génère dist/ (site statique, déployable partout)
npm run preview   # sert dist/
```

Stack : Vite (multi-pages), JavaScript natif, GSAP (ScrollTrigger, SplitText), Lenis. Polices auto-hébergées (Bodoni Moda, Archivo, DM Mono — SIL OFL).

## Où modifier quoi

| Quoi | Où |
|---|---|
| Nom, e-mail, téléphone, lien d'agenda, endpoint formulaire | `src/config.js` |
| Offre découverte (titre, conditions, activation) | `src/config.js` → `discovery` |
| Prix, unités, packs, formules mensuelles, retouches | `src/config.js` |
| Films de démonstration (titres, crédits, formats) | `src/films.js` + `public/media/` |
| Textes des pages | `*.html` à la racine, blocs partagés dans `src/partials/` |

Toutes les valeurs commerciales sont regroupées dans `src/config.js` et marquées **À VALIDER** : rien n'est figé dans le HTML.

## À valider avant la mise en ligne

- Tarifs, packs, formules mensuelles et conditions de l'offre découverte (`src/config.js`).
- Endpoint Formspree (`formEndpoint`) : repris du dépôt existant, à vérifier. En cas d'échec d'envoi, le formulaire propose un repli par e-mail.
- `bookingUrl` vide : le bouton « Réserver un créneau » reste masqué tant qu'aucun lien n'est renseigné.
- Mentions légales : champs entre crochets à compléter (`mentions-legales.html`).

## Médias

Les vidéos sont des **démonstrations** montées pour ce site à partir de rushs Pexels (licence Pexels : modification et usage commercial autorisés). Elles sont signalées comme telles sur le site. Les numéros des clips utilisés figurent dans les mentions légales. À remplacer par vos propres réalisations dès que possible.

## Documentation

- `docs/01-analyse-references.md` — analyse des sites de référence
- `docs/02-synthese-et-direction.md` — positionnement, direction artistique, parcours de conversion
- `docs/captures-references/` — captures des références
