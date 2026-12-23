# Opérations : de la commande à la livraison

> **Mise à jour du 23/12/2026.** Pendant la phase pilote, aucun délai de 24 h ni livraison « overnight » n'est promis : on garantit 3 jours ouvrés et on vise 48 h. L'offre de lancement a changé : premier montage à $29, pack de 3 vidéos à $249, abonnements à $790, $1 850 et $3 250. Les messages à jour sont dans `execution/MESSAGES-TOP30.md` et `execution/OFFRE-ET-RENTABILITE.md`.

Pilotage en français. Les blocs en anglais sont à copier tels quels vers les clients, les monteurs ou les commerciaux.

---

## A. Processus complet

| # | Étape | Qui | Outil | Délai |
|---|---|---|---|---|
| 1 | Le client remplit le formulaire de commande (EN) et dépose ses rushs | Client | Formulaire Tally ou Google Forms, dossier de dépôt Google Drive ou Dropbox | — |
| 2 | Création automatique de la commande dans l'onglet *Commandes* du cockpit, avec un numéro `EST-AAMM-###` | Automatisation D1 | Make ou Zapier, offre gratuite | Immédiat |
| 3 | Vérification des rushs : quantité, résolution, logo, consignes. Si quelque chose manque, réponse type C1. | Vous | — | Moins de 2 h |
| 4 | Attribution au monteur principal, avec le brief (section B). Commande passée **sur Fiverr**. | Vous | Fiverr, commande personnalisée | Moins de 2 h |
| 5 | Montage | Monteur | — | Moins de 14 h |
| 6 | Contrôle qualité avec la grille de la section C. Retour au monteur si une case n'est pas validée. | Vous, puis un chef monteur plus tard | Frame.io ou Google Drive | Moins de 2 h |
| 7 | Livraison au client : lien de visionnage et fichiers (réponse type C2) | Vous | Google Drive, Frame.io | Avant 7 h, heure du client |
| 8 | Retouches : 2 séries incluses, retour sous 12 h | Monteur | — | Moins de 12 h |
| 9 | Validation, puis décompte du crédit ou facture à l'unité | Automatisation D3 | Stripe | Immédiat |
| 10 | Relance de satisfaction à J+3, puis demande de recommandation au 3e mois | Automatisation D5 | E-mail | — |

**Calendrier d'une journée type, en heure française.** Les clients américains envoient leurs rushs entre 1 h et 4 h du matin, heure de Paris, soit le soir chez eux. Vous lancez les commandes à 8 h, le monteur livre vers 18 h, vous contrôlez et livrez avant 20 h, soit 14 h à New York et 11 h à Los Angeles. Pour une livraison « au réveil » du client, une livraison avant 13 h, heure de Paris, suffit pour la côte Est.

---

## B. Brief pour le monteur (EN)

```
ESTALIA · EDIT BRIEF · Order {{order_id}}

CLIENT BRAND: {{client_brand}}   (white-label: NEVER show "Estalia" anywhere)
DELIVERABLE: {{deliverable}}  (Listing video 60-120s / Reel 30-60s / Cinematic 2-3 min)
DEADLINE: {{deadline}} (Paris time)
FOOTAGE: {{footage_link}}
LOGO + END CARD: {{logo_link}}  · Agent name/phone on end card: {{end_card_text}}

STYLE
- Pace: calm, elegant, no flash transitions, no zoom punches
- Order: exterior arrival → living spaces → kitchen → primary suite → views/outdoor → exterior wide
- Color: natural, warm whites, no crushed blacks, consistent across shots
- Stabilize shaky clips, cut any clip with visible people/plates unless requested
- Speed ramps only on drone shots, max 1-2

MUSIC
- Licensed for commercial social + web + MLS use. Send the license/track ID with delivery.
- Mood: {{music_mood}}

TEXT
- Opening title: {{title_text}} · Font: clean sans-serif, white, small
- No price unless provided

EXPORTS
- 16:9 1920x1080 H.264 · 9:16 1080x1920 · 1:1 1080x1080 (if Reel or requested)
- File names: {{order_id}}_16x9.mp4 / _9x16.mp4 / _1x1.mp4

DELIVERY: upload to {{delivery_folder}} and reply with the music license.
Two revision rounds are included in your fee.
```

**Brief du montage test, pour sélectionner les monteurs.** Utilisez les rushs libres de droits déjà dans `scratchpad/raw`, ou ceux de votre choix. Commandez la même vidéo de 60 s et le même Reel aux 4 candidats, avec le brief ci-dessus et `{{client_brand}} = "Demo Realty"`.

**Grille de sélection (note sur 5 pour chaque critère) :**
- respect du brief ;
- étalonnage ;
- rythme et sélection des plans ;
- licence musicale fournie ;
- respect du délai.

Gardez les 2 meilleurs.

---

## C. Contrôle qualité et réponses types

### Grille de contrôle (à valider avant chaque livraison)

- [ ] Aucune mention d'Estalia : ni en texte, ni dans les métadonnées, ni dans le nom des fichiers.
- [ ] Logo et carton de fin du client corrects, coordonnées de l'agent vérifiées.
- [ ] Aucun visage ni plaque d'immatriculation reconnaissable, sauf demande contraire.
- [ ] Pas de plan tremblé, pas de saut de couleur entre deux plans.
- [ ] La musique s'arrête proprement à la fin ; pas de pic de son.
- [ ] Les formats demandés sont tous présents et nommés correctement.
- [ ] La preuve de licence musicale est archivée dans le dossier de la commande.
- [ ] Les durées sont conformes : Reel ≤ 60 s, vidéo d'annonce 60–120 s.

### C1. Rushs incomplets (EN)

```
Hi {{first_name}}, thanks for the upload! Before we start: we're missing
{{missing_item}}. Could you add it to the same folder? We'll start as soon
as it's in and still deliver within 3 business days of receiving it.
```

### C2. Livraison (EN)

```
Hi {{first_name}}, your edit for {{address}} is ready: {{review_link}}
Files (16:9 / 9:16 / 1:1): {{download_link}}
Two revision rounds are included, so just reply with timestamps and changes.
Credits remaining this month: {{credits_left}}.
```

### C3. Retard (EN)

```
Hi {{first_name}}, a quick heads-up: your edit for {{address}} will arrive
{{new_time}} instead of {{original_time}}. Sorry for the delay. This one's
rush fee is waived / one credit is on us.
```

---

## D. Automatisations

Elles sont décrites pas à pas. Je ne les ai **pas activées** : il faut d'abord créer les comptes, et certains outils deviennent payants au-delà de leur offre gratuite.

| # | Déclencheur | Action | Outil |
|---|---|---|---|
| D1 | Formulaire de commande envoyé | Créer une ligne dans *Commandes* avec un numéro, créer le dossier `EST-AAMM-###/rushs` et `/livraison`, vous envoyer un e-mail en français : « Nouvelle commande de {{client}} : {{livrable}}, à livrer avant {{échéance}} ». | Tally ou Google Forms → Make ou Zapier → Google Sheets et Drive |
| D2 | Un fichier arrive dans `/livraison` | Vous envoyer une notification : « Montage reçu, à contrôler ». Passer la commande au statut « Contrôle qualité ». | Drive → Make |
| D3 | Statut « Validé » dans *Commandes* | Décompter le crédit du client, ou créer la facture Stripe à l'unité ; e-mail de livraison C2 | Sheets → Make → Stripe et Gmail |
| D4 | Réponse positive à une campagne de prospection | Passer le prospect à l'étape « Réponse » dans *Pipeline* et vous alerter | Outil d'envoi (webhook) → Make → Sheets ou HubSpot |
| D5 | J+3 après livraison, puis tous les 90 jours | E-mail de satisfaction, puis demande de recommandation (EN) | Make, avec un délai |
| D6 | Chaque lundi à 8 h | Vous envoyer un résumé en français : CA du mois, marge, commandes en retard, crédits restants par client, pipeline par étape | Make → Sheets → Gmail |

**Ordre de mise en place.** D1 et D3 d'abord, car elles évitent les oublis de facturation. D6 ensuite, puis D2, D4 et D5.

---

## E. Annonces de recrutement (EN)

À publier seulement avec votre accord. Sur Fiverr, on ne publie pas d'annonce : on contacte des vendeurs existants et on leur demande une commande personnalisée.

### E1. Prise de rendez-vous (Fiverr ou Upwork)

```
Appointment setter: real estate photographers (US), commission-based

We're a white-label real estate video editing studio. We need a native or
fluent US English caller to book 15-minute demo calls (or $29 test edits)
with real estate photographers and videographers in the US.

You'll get: a lead list, call script, objection handling, CRM access.
Compliance: manual dialing to published business numbers only, no
autodialers, no texts without consent, honor every do-not-call request.

Pay: $120 trial package (10 hours of calling) + $50 per demo call HELD
with a qualified photographer (offers video, 5+ listings/month).
Bonus: $100 when a booked prospect starts a paid plan.

Please share: US time zone availability, prior B2B calling experience,
and a 60-second voice recording of you reading our opener.
```

### E2. Closer à la commission (Upwork, LinkedIn)

```
Commission-only closer: B2B creative services (US real estate)

Inbound and booked demo calls with real estate photographers and luxury
agents. You run the call, send the proposal, and onboard the client.

Pay: 15% of cash collected in the client's first 3 months, then 5% for as
long as they stay a client. Paid monthly, on collected revenue only.
Average plan: $790-$3,250/month.

Requirements: US-based or US-fluent, proven SaaS/agency/creative-services
closing experience, comfortable with Zoom and a shared CRM.
```

### E3. Monteur (demande de commande personnalisée sur Fiverr)

```
Hi! We're a real estate video studio looking for a long-term editor for
10-50 listing videos and Reels per month, white-label, 14-hour turnaround.
Could we start with a paid test (one 60s listing video + one Reel from the
same footage)? If it works, we'd like a volume rate for ongoing work. All
orders through Fiverr.
```

---

## F. Accord de marque blanche : points à faire figurer

Pour le contrat avec un photographe client. **À faire relire par un juriste.**

1. **Confidentialité.** Estalia ne contacte jamais directement les agents du photographe et n'utilise pas ses vidéos dans son portfolio sans accord écrit.
2. **Propriété.** Les rushs et le montage final appartiennent au photographe dès le paiement.
3. **Musique.** Elle est fournie sous licence commerciale ; l'identifiant du morceau est remis avec chaque livraison.
4. **Délais.** Pendant le pilote : 3 jours ouvrés garantis, 48 h visés. Un délai de 24 h ne sera proposé qu'après 10 livraisons consécutives à l'heure. Au-delà de 1 jour ouvré de retard du fait d'Estalia, le crédit est offert.
5. **Retouches.** 2 séries incluses ; au-delà, 25 $ par série.
6. **Paiement.** Les formules se paient d'avance chaque mois. Les crédits non utilisés sont reportés d'un mois seulement.
7. **Résiliation.** Sans engagement de durée, avec un préavis de 15 jours avant la date de renouvellement.
8. **Droit applicable et facturation.** Facture émise depuis la France, sans TVA française pour un client professionnel hors de l'Union européenne. **À valider avec votre expert-comptable.**

---

## G. Routine de pilotage (en français)

| Quand | Quoi | Durée |
|---|---|---|
| Chaque matin | Lancer les commandes reçues dans la nuit, vérifier les livraisons du jour | 30 min |
| Chaque fin d'après-midi | Contrôle qualité et livraisons | 1 h |
| Lundi | Lire le résumé D6, faire le point avec le commercial (taux de rendez-vous, démonstrations réalisées) | 45 min |
| 1er du mois | Mettre à jour les onglets *Tableau de bord* et *Projection* avec les chiffres réels ; décider du réinvestissement selon la règle du rapport, section 7 | 1 h |
