# Site ESTALIA (FR / EN)

Site statique, sans étape de build : `index.html`, `legal.html`, `assets/`.

## Ce qui fonctionne déjà
- Bilingue FR/EN (bouton, ou `?lang=en`), détection de la langue du navigateur.
- Tarifs par onglets (abonnements, unité, packs, marque blanche, réseaux) et par devise (EUR, USD, GBP, AED).
- Bouton « Commander » : ouvre le lien de paiement Stripe s'il est configuré, sinon préremplit le formulaire de commande.
- Formulaire démo / commande / devis / marque blanche → Formspree (déjà branché) ou webhook n8n.
- Formulaire de brief client (n° de commande prérempli depuis l'e-mail : `#brief?order=EST-...`).
- Prise de rendez-vous (Cal.com) et espace client Stripe (factures, abonnement) : affichés dès que les liens sont renseignés.
- Mobile : barre d'action fixe, aucun défilement horizontal (testé à 390 px et 1366 px).

## À faire avant la mise en ligne (vous)
1. Compléter `assets/config.js` : e-mail, liens Stripe, Cal.com, portail client, webhooks n8n.
2. Compléter les mentions légales dans `legal.html` (champs entre crochets).
3. Remplacer les visuels de démonstration par vos films de démo (garder la mention « démonstration »).
4. Déployer : glisser le dossier sur Netlify Drop, ou `vercel deploy` depuis ce dossier.

## Tester en local
```
cd estalia/05-site && python3 -m http.server 8000
```
