# Site ESTALIA (FR / EN)

Site statique, sans étape de build. Design system : « scroll storytelling » luxe (encre / ivoire / or, Bodoni Moda + Archivo), conçu avec le skill ui-ux-pro-max.

| Page | Rôle |
|---|---|
| `index.html` | Accueil agences : film de démo en fond, avant/après, prestations, méthode, calculateur + tarifs, programme Fondateurs, formulaire démo/commande/devis en 2 étapes, FAQ |
| `photographes.html` | Offre marque blanche pour photographes et vidéastes (tarifs partenaires + formulaire de test) |
| `commande.html` | Espace client : brief et dépôt des fichiers, demande de modification (`?order=EST-…`, `#revision`) |
| `legal.html` | Mentions légales, CGV (résumé), confidentialité |

## Ce qui fonctionne
- Bilingue FR/EN (bouton, `?lang=en`, langue du navigateur), 4 devises (EUR, USD, GBP, AED).
- Vidéo de démonstration (16:9 en fond, 9:16 dans le téléphone) : lecture en sourdine, bouton pause, arrêt hors écran, pas d'autoplay si « réduire les animations ».
- Calculateur « combien de mandats par mois ? » → recommandation chiffrée et accès direct à l'offre.
- Bouton Commander : lien de paiement Stripe s'il est renseigné dans `assets/config.js`, sinon formulaire prérempli.
- Formulaires avec validation en ligne → Formspree (déjà branché) ou webhooks n8n ; message de confirmation.
- Prise de rendez-vous et portail client Stripe : affichés dès que les liens sont renseignés.
- Animations GSAP au défilement (chargées depuis cdnjs ; le site reste complet si le CDN ne répond pas).
- Testé (Playwright) : 4 pages × FR/EN × 390 px et 1366 px, aucune erreur JavaScript, aucun défilement horizontal.

## Médias
`assets/video/` et `assets/img/` : vidéos de démonstration montées localement (ffmpeg) à partir d'images de biens **fictifs**. La mention « biens fictifs / démonstration » est affichée et doit rester tant que ce ne sont pas de vraies réalisations autorisées.

## À faire avant la mise en ligne (vous)
1. `assets/config.js` : e-mail, liens de paiement Stripe (y compris `pack5reels`, `pack5films`, `wl_studioplus` si vous les vendez en ligne), lien de rendez-vous, portail client, webhooks n8n.
2. `legal.html` : compléter les champs entre crochets (société, RCS, hébergeur…).
3. Remplacer progressivement les démos par de vrais films clients **avec leur accord écrit**.
4. Déployer : Netlify Drop (glisser le dossier `05-site`) ou `vercel deploy`. Renseigner l'URL dans la variable n8n `ESTALIA_SITE_URL`.

## Tester en local
```
cd estalia/05-site && python3 -m http.server 8000
```
