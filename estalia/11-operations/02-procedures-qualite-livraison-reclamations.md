# Procédures opérationnelles : contrôle qualité, livraison, modifications, réclamations

> Statut : **prêt**. Applicable par vous ou par un(e) assistant(e) opérations dès le premier jour.

## 1. Cycle de vie d'une commande (statuts Airtable)

`Devis → Payé - attente fichiers → Prêt à attribuer → En montage → Contrôle qualité → Livré → (Modification → Livré) → Clôturé` · exception : `Litige`

| Statut | Qui | Délai max | Action |
|---|---|---|---|
| Payé - attente fichiers | Automatique | Relance J+1 et J+3 si pas de fichiers | E-mail d'intégration (n8n 1) |
| Prêt à attribuer | Opérateur | **2 h ouvrées** | Commande Fiverr au titulaire (texte fourni par n8n 2) |
| En montage | Monteur | Échéance monteur = échéance client − 24 h | Si pas de nouvelles à mi-délai : message ; si retard : secours |
| Contrôle qualité | Opérateur | **4 h ouvrées** | Check-list section 2 |
| Livré | Automatique | — | E-mail de livraison (n8n 3) |
| Modification | Opérateur | 2 h pour transmettre, 24–48 h pour livrer | Section 4 |
| Clôturé | Automatique après 7 jours sans demande | — | Proposition d'abonnement (n8n 4) |

## 2. Check-list de contrôle qualité (10 minutes, à cocher dans Airtable)

**Technique**
- [ ] Formats et résolutions conformes au brief (16:9 + 9:16), fichiers lisibles sur mobile.
- [ ] Pas de filigrane, pas de crédit monteur, pas de logo tiers.
- [ ] Son : pas de saturation, fondu de fin, niveau homogène.
- [ ] Zones de sécurité des reels respectées (aucun texte masqué par l'interface Instagram/TikTok).

**Contenu**
- [ ] Orthographe et chiffres vérifiés (adresse, surface, prix, téléphone) contre le brief.
- [ ] Carton final complet ; **QR / numéro de permis présent pour Dubaï**.
- [ ] Mention IA présente si des plans sont générés ou animés par IA.
- [ ] Aucune modification non demandée du bien (mobilier ajouté, vue modifiée, etc.).
- [ ] Visages et plaques floutés si demandé.

**Style**
- [ ] Ouverture forte (meilleur plan en premier).
- [ ] Étalonnage naturel, verticales droites, pas de saturation.
- [ ] Rythme conforme au gabarit, transitions sobres.
- [ ] Typographie conforme à la charte (client ou ESTALIA).

**Droits**
- [ ] Nom du titre musical + licence reçus du monteur et enregistrés dans la commande.

Règle : **un seul point technique ou de contenu non conforme = retour au monteur** (dans le cadre des modifications Fiverr incluses). Le client ne doit jamais voir une erreur détectable par cette liste.

## 3. Procédure de livraison
1. Télécharger les fichiers Fiverr, renommer : `ESTALIA_{{client}}_{{bien}}_{{format}}_v1.mp4`.
2. Déposer dans le dossier Drive de la commande (`Clients/{{client}}/{{n° commande}}/Livraison`), partage « toute personne disposant du lien — lecteur ».
3. Coller le lien dans Airtable (`Lien livraison`), cocher `QA OK`, statut `Livré` → **e-mail automatique** au client (n8n 3).
4. Marque blanche : vérifier l'absence de toute mention ESTALIA, y compris dans les **noms de fichiers et métadonnées** (renommer avec le nom du partenaire).
5. Abonnés : poster aussi le lien dans le canal partagé (WhatsApp Business / Slack Connect) si le client l'a demandé.

## 4. Gestion des modifications
1. Le client remplit le formulaire de modification (lien dans l'e-mail) : **une liste unique** avec minutages.
2. L'opérateur vérifie : modification incluse ? (1 ou 2 selon l'offre) / hors périmètre (changement de brief) ?
   - Incluse : transmettre au monteur dans la conversation Fiverr (modification incluse du forfait Fiverr) ; délai 24–48 h.
   - Hors forfait : envoyer un lien de paiement (39 € Reel / 69 € autres) avant exécution.
   - Changement de brief : nouveau devis.
3. Après livraison de la v2 : contrôle qualité complet à nouveau.
4. Indicateur suivi : **nombre moyen de modifications par commande** (objectif < 0,3). Au-delà de 0,5 pour un monteur → changement de titulaire.

## 5. Procédure de réclamation et de remboursement

| Étape | Délai | Action |
|---|---|---|
| Réception | — | Statut `Litige`, accusé de réception sous **4 h ouvrées** : « Nous avons bien reçu votre message, je reviens vers vous avec une solution avant {{date}}. » |
| Analyse | 1 jour ouvré | Comparer livrable / brief / échanges. Classer : erreur ESTALIA, Éléments insuffisants, préférence subjective, retard. |
| Proposition | 2 jours ouvrés max | Voir grille ci-dessous |
| Clôture | — | Note dans Airtable + cause racine (monteur, brief, QA) |

| Cas | Solution |
|---|---|
| Erreur factuelle (texte, chiffre, logo) | Correction gratuite sous 24 h, hors compteur de modifications |
| Retard > 48 h imputable à ESTALIA | 20 % remboursés ou 1 Reel offert (abonnés) — art. 6 CGV |
| Première commande non conforme au brief après modifications | **Refaite par un autre monteur, ou remboursée** (garantie art. 9) |
| Éléments du client insuffisants (photos floues, rushes tremblés) | Expliquer, proposer une version adaptée ; pas de remboursement si signalé avant production |
| Préférence subjective hors brief | Modification payante ou nouvelle version à −50 % (geste commercial, plafonné) |
| Réclamation de droits d'auteur / musique | Retrait immédiat, fournir la licence, remplacer la musique sous 24 h |

**Remboursement** : via Stripe (remboursement total ou partiel), délai de 5 à 10 jours selon la banque. Ouvrir en parallèle un litige Fiverr ou une demande d'annulation si la faute vient du monteur (dans les délais Fiverr).

## 6. Plan de continuité (prestataires de secours)
- Chaque catégorie a **1 titulaire + 2 secours testés**.
- Bascule automatique sur le secours si : pas de réponse en 6 h, retard annoncé, ou 2 refus QA consécutifs.
- Pic de volume (> 15 commandes/semaine) : répartir entre titulaire et secours 1 dès l'attribution.
- Garder **un monteur francophone (Malt)** pour les reprises urgentes et les clients exigeants.

## 7. Indicateurs opérationnels (revue hebdomadaire de 15 min)
| Indicateur | Objectif |
|---|---|
| Livraisons à l'heure | ≥ 95 % |
| Modifications par commande | < 0,3 |
| Note client moyenne | ≥ 4,6 / 5 |
| Délai d'attribution (prêt → commandé) | < 2 h ouvrées |
| Marge brute moyenne | ≥ 55 % |
| Réclamations | < 3 % des commandes |
