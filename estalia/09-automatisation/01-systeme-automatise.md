# 09 — Système automatisé ESTALIA

> Statut : **fichiers importables prêts** (n8n + Airtable). **Configuration à faire par vous** (comptes, clés, ~3 h la première fois).
> Aucun compte n'a été créé, aucun paiement n'a été engagé.

## 1. Outils retenus (et écartés)

| Besoin | Outil retenu | Coût indicatif (à vérifier) | Pourquoi |
|---|---|---|---|
| Base de données / CRM / suivi commandes | **Airtable** | Gratuit au départ, puis ~20 $/utilisateur/mois | Une seule source de vérité, vues Kanban, formulaires, API simple |
| Automatisations | **n8n** (auto-hébergé sur un VPS ~5–6 €/mois, ou n8n Cloud) | 6 € → ~24 €/mois | Workflows importables en JSON (fournis), pas de coût par opération |
| Paiement, abonnements, factures, espace de facturation client | **Stripe** (Payment Links + Billing + Customer Portal) | Commission par transaction uniquement | Multi-devises, abonnements, portail client prêt à l'emploi |
| E-mails à froid + relances | **Instantly** (ou lemlist) | ~37 $/mois | Préchauffage, arrêt automatique sur réponse, désinscription |
| Prise de rendez-vous | **Cal.com** | Gratuit | Lien dans les e-mails et sur le site |
| Formulaires du site | Formspree (déjà branché) **ou** webhooks n8n directs | Gratuit | Le site sait poster vers n8n si l'URL est configurée |
| Fichiers clients et livraisons | **Google Drive** (un dossier par commande) + Frame.io (relecture minutée, option) | Inclus Workspace / gratuit | Simple pour les agences |
| E-mails transactionnels | SMTP Google Workspace (ou Brevo) | Inclus | Utilisé par n8n |
| Production | Fiverr (manuel) + Higgsfield (démos IA) | Variable | Voir section 4 |

**Écartés au lancement** :
- **GoHighLevel** : très complet (CRM, e-mail, SMS, agenda), mais 97 $/mois et plus, délivrabilité à froid moyenne, apprentissage long. À réévaluer à 20 clients si vous voulez tout réunir.
- **HubSpot** : excellent CRM gratuit, mais Airtable gère mieux les commandes et prestataires. HubSpot si un closer l'exige.
- **Make** : équivalent à n8n ; n8n retenu car les fichiers fournis s'importent directement et le coût ne dépend pas du nombre d'opérations.
- **Zapier** : trop cher au volume.

## 2. Le parcours complet et son niveau d'automatisation

| # | Étape | Outil | Automatisation |
|---|---|---|---|
| 1 | Prospect identifié | Airtable (score formule) + assistant/prospecteur | **Semi-automatique** (recherche humaine, score automatique) |
| 2 | Prospect contacté | Instantly (e-mail) ; Instagram/LinkedIn manuels | **Automatique** pour l'e-mail ; manuel pour les réseaux (CGU) |
| 3 | Relances | Instantly | **Automatique**, arrêt sur réponse |
| 4 | Rendez-vous organisé | Cal.com (lien dans e-mails et site) | **Automatique** |
| 5 | Le commercial conclut | Humain (script `07-vente/`) | Humain |
| 6 | Proposition envoyée | Modèle de proposition + lien de paiement Stripe | **Semi-automatique** (modèle) |
| 7 | Le client paie | Stripe Payment Link / Checkout | **Automatique** |
| 8 | Le client transmet ses fichiers | E-mail d'intégration automatique (workflow n8n 1) → formulaire brief du site → workflow 2 | **Automatique** |
| 9 | Commande attribuée à un monteur | E-mail opérations avec texte de commande Fiverr prêt à coller (workflow 2) | **Semi-automatique** : la commande Fiverr est passée à la main (pas d'API acheteur Fiverr) |
| 10 | Le monteur réalise | Fiverr | Prestataire |
| 11 | Contrôle qualité | Check-list (`11-operations/03-controle-qualite.md`) + case « QA OK » Airtable | Humain (10 min) |
| 12 | Livraison | Workflow 3 : e-mail automatique dès que « QA OK » + lien de livraison renseignés | **Automatique** |
| 13 | Demande de modification | Formulaire de modification (lien dans l'e-mail) → statut « Modification » | **Semi-automatique** |
| 14 | Abonnement / renouvellement | Workflow 4 (J+3 après livraison), Stripe Billing (renouvellement), alerte churn 21 jours | **Automatique** |

**Temps humain résiduel estimé par commande : 20–30 min** (attribution Fiverr, contrôle qualité, réponse aux modifications). Délégable à un(e) assistant(e) opérations dès 10 clients.

## 3. Fichiers fournis

```
09-automatisation/
├── n8n/
│   ├── 01-paiement-vers-commande.json   Stripe payé → commande Airtable → e-mail d'intégration
│   ├── 02-brief-vers-attribution.json   Brief reçu (webhook) → statut « Prêt à attribuer » → e-mail ops avec texte Fiverr
│   ├── 03-livraison.json                Toutes les 30 min : commandes QA OK → e-mail de livraison → marquage
│   ├── 04-upsell-et-churn.json          Chaque jour : proposition d'abonnement J+3 ; alerte abonné inactif 21 j
│   └── 05-demande-demo.json             Formulaire démo du site → prospect Airtable → accusé + alerte ops
└── airtable/
    ├── Prospects.csv  Clients.csv  Commandes.csv  Prestataires.csv  Commerciaux.csv
```

## 4. Fiverr : ce qui peut (et ne peut pas) être automatisé

- **Pas d'API officielle permettant à un acheteur de passer commande.** Les API « non officielles » et outils d'extraction reposent sur du scraping/automatisation de navigateur, très probablement contraires aux conditions de Fiverr → **à ne pas utiliser**.
- **Procédure semi-automatisée retenue** :
  1. n8n envoie à l'opérateur le **texte de commande complet** (format, durée, titres, musique, conformité, lien des fichiers).
  2. L'opérateur ouvre la conversation du prestataire titulaire et envoie une demande d'**offre personnalisée** au tarif négocié (ou commande le forfait).
  3. Il colle le **n° de commande Fiverr** dans Airtable, statut « En montage ». Une vue Airtable « En retard » signale toute commande dont l'échéance monteur est dépassée → bascule sur le secours.
  4. À la livraison Fiverr, l'opérateur télécharge, contrôle, dépose dans le dossier Drive client et coche « QA OK » : la livraison client part automatiquement.
- **Évolution** : à partir de ~30 commandes/mois, recruter 2–3 monteurs **hors Fiverr** (Malt, Upwork, recrutement direct) payés par virement, ce qui permet d'automatiser l'attribution (e-mail/Slack automatique au monteur). Ne pas « sortir » de Fiverr un vendeur rencontré sur Fiverr.

## 5. Configuration pas à pas

### A. Airtable (45 min)
1. Créer une base « ESTALIA OS ».
2. Importer chaque CSV de `airtable/` comme une table (« Importer → CSV »). Supprimer les lignes « EXEMPLE ».
3. Ajuster les types de champs :
   - `Commandes.Statut` : sélection unique (Devis, Payé - attente fichiers, Prêt à attribuer, En montage, Contrôle qualité, Livré, Modification, Clôturé, Litige).
   - `QA OK`, `E-mail livraison envoyé`, `Upsell envoyé`, `Abonnement`, `Autorisation démo`, `Opposition (ne plus contacter)` : case à cocher.
   - Dates : `Date paiement`, `Échéance client`, `Échéance monteur`, `Livré le`, `Dernière commande`.
   - `Prospects.Score` : champ **formule** :
     ```
     IF({Nb annonces 30j}>=5,20,0) + IF({Prix moyen (EUR)}>=1000000,15,0) + IF({Vidéo sur annonces}="Non",20,0)
     + IF({Instagram actif}="Oui",15,0) + IF({Rushes disponibles}="Oui",10,0) + IF({Recrute marketing}="Oui",10,0)
     + IF({Concurrent publie films}="Oui",10,0) + IF({Décideur identifié}="Oui",10,0)
     - IF({Équipe vidéo interne}="Oui",20,0) - IF({Inactif 60j}="Oui",30,0)
     ```
   - `Commandes.À l'heure` : formule `IF(AND({Livré le},{Échéance client}),IF(IS_BEFORE({Livré le},DATEADD({Échéance client},1,'days')),"Oui","Non"),"")`
   - `Commandes.Marge (EUR)` : formule `{Prix HT (EUR)}-{Coût production (EUR)}`
4. Créer les vues : Kanban « Production » (par Statut), « En retard » (filtre échéance dépassée et statut ≠ Livré/Clôturé), « Démos à produire », « Prospects score ≥ 60 ».
5. Créer un **jeton d'accès personnel** Airtable (scopes `data.records:read/write`, `schema.bases:read`) limité à la base.

### B. n8n (60 min)
1. Installer n8n (VPS avec Docker, ou n8n Cloud).
2. Variables d'environnement :
   ```
   ESTALIA_AIRTABLE_BASE_ID=appXXXXXXXXXXXXXX
   ESTALIA_FROM_EMAIL=studio@votre-domaine
   ESTALIA_OPS_EMAIL=ops@votre-domaine
   ESTALIA_SITE_URL=https://votre-domaine
   ESTALIA_BOOKING_URL=https://cal.com/estalia/15min
   ```
3. Créer les identifiants : Airtable (jeton), SMTP, Stripe (clé secrète **restreinte**).
4. Importer les 5 fichiers JSON (« Import from file »), rattacher les identifiants à chaque nœud, **tester avec des données fictives**, puis activer.
5. Copier l'URL de production des webhooks `estalia-brief` et `estalia-demo` dans `05-site/assets/config.js`.

> Les fichiers ont été générés pour les versions récentes des nœuds n8n (Airtable v2, Email Send v2, Webhook v2). Si votre version diffère, n8n peut demander de remapper certains champs à l'import : c'est normal.

### C. Stripe (45 min)
1. Créer les **produits** et **prix** (EUR, USD, GBP, AED) selon la grille internationale. Ajouter la métadonnée `offre` à chaque Payment Link (utilisée par le workflow 1).
2. Créer un **Payment Link** par offre principale (Reel, Film Signature, Film IA, Film Prestige, Pack Lancement, Pack Fondateurs 390 €, ESSENTIEL, SIGNATURE, PRESTIGE, Studio).
3. Activer : collecte de l'adresse et du **numéro de TVA**, Stripe Tax (option), reçus automatiques, **Customer Portal** (gestion d'abonnement et factures = espace client de facturation).
4. Coller les liens dans `05-site/assets/config.js`.
5. Webhook Stripe → n8n (le nœud Stripe Trigger le crée automatiquement).

### D. Instantly (30 min, après achat des domaines secondaires)
1. 2 domaines secondaires, 2 boîtes par domaine, SPF/DKIM/DMARC configurés.
2. Préchauffage **14 jours minimum** avant le premier envoi.
3. Importer les séquences de `07-vente/` ; variables = colonnes Airtable exportées.
4. Activer : arrêt sur réponse, lien de désinscription, suivi d'ouverture **désactivé** pour la délivrabilité (option).

## 6. Modèles de messages automatiques

Les textes sont dans les workflows n8n (bilingues FR/EN) :
- intégration après paiement (workflow 1) ;
- texte de commande Fiverr (workflow 2) ;
- livraison + demande de note + lien de modification (workflow 3) ;
- proposition d'abonnement J+3 (workflow 4) ;
- alerte risque de résiliation (workflow 4) ;
- accusé de réception de demande de démo (workflow 5).

## 7. Indicateurs suivis automatiquement (vues Airtable)

Délai moyen de livraison · % à l'heure · nb de modifications par commande · marge par commande · note client moyenne · démos produites/converties · MRR (somme `Prix mensuel HT` des clients actifs).
