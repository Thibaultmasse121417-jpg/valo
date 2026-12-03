# 06 — Machine d'acquisition B2B

> Statut : **prête à configurer** (outils à créer par vous ; aucun envoi externe n'a été fait).

## 1. Cibles, par ordre de priorité

| Rang | Cible | Pourquoi | Canal principal |
|---|---|---|---|
| 1 | Photographes / vidéastes immobiliers | Volume hebdomadaire, achat rapide, marque blanche | E-mail + Instagram |
| 2 | Agences de luxe indépendantes (5–30 agents) | Marge, image, abonnement SIGNATURE | E-mail + Instagram + téléphone |
| 3 | Agents indépendants haut de gamme (top producers) | Achat rapide, Instagram très actif | Instagram + LinkedIn |
| 4 | Promoteurs (programmes neufs, off-plan) | Gros tickets | LinkedIn + e-mail + téléphone |
| 5 | Franchisés de réseaux (Sotheby's, Barnes, Engel & Völkers, Coldwell Banker…) | Porte d'entrée vers la tête de réseau | E-mail + rendez-vous |
| 6 | Gestionnaires de locations haut de gamme | Saisonnier | E-mail |

## 2. Identifier les prospects qui ont le plus de chances d'acheter

### Signaux d'achat (« qui publie souvent et a déjà des images »)

| Signal | Où le voir | Points |
|---|---|---|
| ≥ 5 nouvelles annonces dans les 30 derniers jours | Site de l'agence, portails (Property Finder, Bayut, SeLoger, Rightmove, Idealista, Zillow) | +20 |
| Prix moyen des biens ≥ 1 M€ (ou 3 M AED, 1 M£, 1 M$) | Portails | +15 |
| Photos professionnelles mais **pas de vidéo** sur la plupart des annonces | Annonces | +20 |
| Instagram actif (≥ 3 publications / 2 semaines) mais reels de faible qualité ou absents | Instagram | +15 |
| Rushes déjà disponibles (vidéos brutes, visites Matterport, drone) | Annonces, YouTube | +10 |
| Agence qui recrute un « marketing / content » | LinkedIn Jobs | +10 |
| Concurrent direct local qui publie déjà des films de qualité | Instagram | +10 |
| Décideur identifiable (fondateur, directeur, responsable marketing) | LinkedIn, site | +10 |
| Agence très grande avec équipe vidéo interne | Site, LinkedIn | −20 |
| Aucune annonce depuis 60 jours | Portails | −30 |

**Score ≥ 60 = prioritaire (démo proposée). 40–59 = séquence standard. < 40 = ignoré.**
Le calcul est automatisé dans la table Airtable « Prospects » (champ formule, voir `09-automatisation/airtable/`).

### Pour les photographes

Signaux : site/portfolio immobilier, publient des vidéos immobilières, proposent « video » dans leurs tarifs, ≥ 3 publications de biens par semaine sur Instagram, travaillent avec des agences de luxe. Bonus : sous-traitent déjà le montage (mention « edited by… »).

## 3. Sources de données (et règles d'usage)

| Source | Usage | Coût | Conformité |
|---|---|---|---|
| **Portails immobiliers** (Property Finder, Bayut, SeLoger, Rightmove, Idealista, Zillow) | Liste des agences actives, volume d'annonces | Gratuit, **recherche manuelle** ou par assistant | Pas de scraping massif (conditions des portails) |
| **Google Maps** | Agences et photographes par ville | Gratuit en manuel ; outils d'extraction (Apify, Outscraper) ~quelques dizaines d'€ | Données publiques d'entreprise ; respecter les CGU de l'outil |
| **Apollo.io** | E-mails et postes des décideurs (agences, promoteurs) | Offre gratuite limitée, puis payant | Vérifier la base légale (intérêt légitime B2B) |
| **LinkedIn (Sales Navigator en option)** | Décideurs, promoteurs, réseaux | ~80–100 €/mois (option, à partir du jour 30) | Pas d'automatisation de messages (CGU LinkedIn) |
| **Instagram** | Agents, photographes, agences | Gratuit | Messages **manuels** uniquement |
| **Annuaires professionnels** (FNAIM, Chambre immobilière monégasque, RERA/DLD, Propertymark UK, NAR/MLS locaux) | Validation des agences | Gratuit | Usage professionnel |

## 4. Outils retenus par canal (stack minimale)

| Canal | Outil | Pourquoi | Coût indicatif |
|---|---|---|---|
| Base prospects + CRM | **Airtable** | Une seule base pour prospects, clients, commandes, prestataires | Gratuit → ~20 $/utilisateur/mois |
| E-mail à froid + relances | **Instantly** (ou lemlist) | Préchauffage, rotation de boîtes, relances automatiques, désinscription | ~37 $/mois (à vérifier) |
| Domaines d'envoi | 2–3 domaines secondaires (ex. `getestalia.com`) + Google Workspace | Protéger le domaine principal | ~10 €/domaine/an + ~7 €/boîte/mois |
| Vérification d'e-mails | Fonction intégrée Instantly ou NeverBounce | Taux de rebond < 2 % | quelques € / 1 000 adresses |
| LinkedIn | Manuel (+ Sales Navigator en option) | Conforme aux CGU | 0 → ~90 €/mois |
| Instagram | Manuel, depuis le compte ESTALIA | Conforme | 0 |
| Téléphone | Ringover / Aircall (Europe) ou numéro virtuel ; **pas de robot d'appel** | Traçabilité | ~20–40 €/mois (option) |
| Prise de rendez-vous | **Cal.com** | Gratuit, lien dans chaque message | 0 |
| Démos | Production IA interne (Higgsfield) ou freelance | Voir plafond de coût | ≤ 15–40 €/démo |
| Partage des démos | Lien privé (Google Drive / Vimeo non répertorié) | Le prospect seul y a accès | 0 |

## 5. La stratégie multicanale (séquence type agence, 21 jours)

| Jour | Canal | Action |
|---|---|---|
| J0 | Instagram | Suivre le compte, aimer 2 publications récentes (pas de message) |
| J1 | E-mail | **E-mail 1** : observation précise + demande d'autorisation de démo |
| J2 | LinkedIn | Demande de connexion sans message (ou note courte personnalisée) |
| J4 | Instagram | **DM 1** court, en lien avec une annonce précise |
| J6 | E-mail | **E-mail 2** (relance, angle « vendeurs ») |
| J8 | Téléphone | Appel (France, Dubaï, Royaume-Uni uniquement ; voir conformité) |
| J11 | LinkedIn | Message après connexion acceptée |
| J14 | E-mail | **E-mail 3** : exemple de démonstration (film de démo ESTALIA) |
| J21 | E-mail | **E-mail 4** « dernier message » (rupture polie) |

Dès qu'un prospect répond : **arrêt automatique** de la séquence (Instantly) et passage en « Conversation » dans Airtable.

Textes complets : `07-vente/` (FR et EN).

## 6. La démo personnalisée (le cœur du système)

1. **Demander l'autorisation d'abord** (e-mail 1 / DM 1) : « Puis-je transformer votre annonce {{adresse/quartier}} en reel de 15 s, gratuitement, pour que vous jugiez sur pièce ? »
2. Si oui : produire en ≤ 24 h une **démo de 15 s** (IA interne à partir des photos de l'annonce, coût ≤ 15 €).
3. Livrer par **lien privé**, avec filigrane discret « Démo ESTALIA — usage interne », **jamais publiée** par ESTALIA.
4. Proposer un **appel de 15 minutes** pour la restitution (lien Cal.com).
5. En rendez-vous : vendre le **Pack Lancement de mandat (offre Fondateurs 390 €)**, puis l'abonnement.
6. Si pas de réponse après la démo : 2 relances (J+2, J+6), puis archivage.

Pourquoi demander avant : les photos appartiennent à l'agence (ou à son photographe). Une démo non sollicitée sur leurs images peut être perçue comme une utilisation non autorisée. Demander transforme la démo en premier « oui ».

**Variante sans autorisation préalable** (si taux d'acceptation < 10 %) : envoyer un **film de démonstration ESTALIA** (images sous licence) au lieu d'utiliser leurs photos.

## 7. Partenariats professionnels

| Partenaire | Proposition | Rémunération |
|---|---|---|
| Photographes immobiliers | Marque blanche (ils revendent) **ou** apport d'affaires | Marge de revente ou 15 % du 1er paiement |
| Home stagers / décorateurs | Film avant/après pour leurs clients | 10–15 % des ventes apportées |
| Agences de communication immobilière | Production vidéo sous-traitée | Tarifs marque blanche |
| Logiciels immobiliers / CRM d'agences (France, Dubaï) | Contenu, webinaire commun | Échange de visibilité |
| Formateurs et coachs d'agents | Offre dédiée à leurs élèves | 10 % récurrent 6 mois |

## 8. Programme de recommandation (clients)

- Le client recommande une agence : **1 Reel Signature offert** (coût ≈ 46 €) quand l'agence recommandée paie sa 1re commande, et **10 % de remise** pour l'agence recommandée.
- Demandé systématiquement **après la 2e livraison réussie** (pas avant).

## 9. Conformité de la prospection (à faire valider par un juriste)

| Pays | E-mail B2B | Téléphone | Règles clés |
|---|---|---|---|
| **France / UE** | Autorisé sans consentement préalable (**opt-out**) si le message est **en rapport avec la fonction** du destinataire ; information + désinscription simple dans chaque message | Autorisé ; vérifier les règles en vigueur (une évolution vers un régime de consentement pour le démarchage téléphonique est évoquée pour août 2026, **à confirmer**) | RGPD : base « intérêt légitime », information des personnes, durée de conservation (3 ans après le dernier contact), registre des traitements |
| **Royaume-Uni** | Libre vers les **personnes morales** (corporate subscribers) ; les **sole traders** et certaines partnerships = consentement requis | Vérifier le registre CTPS/TPS avant d'appeler | UK GDPR, liste d'opposition interne |
| **Émirats (Dubaï)** | B2B généralement toléré ; loi PDPL (fédérale) applicable | Usage courant (WhatsApp professionnel) | Respecter les heures et les opt-outs ; **à confirmer avec un conseil local** |
| **États-Unis** | CAN-SPAM : opt-out, adresse postale physique, objet non trompeur | **Pas d'appels automatisés** ; prudence sur les appels à froid (TCPA, règles des États, registre Do Not Call) | — |
| **Suisse / Monaco** | Règles proches de l'UE (nLPD suisse, loi monégasque) ; à confirmer | | |

Règles internes ESTALIA :
- Chaque e-mail contient : identité d'ESTALIA, raison du contact, lien de désinscription, adresse postale.
- Liste d'opposition **globale** (tous canaux) dans Airtable, vérifiée avant chaque campagne.
- Pas plus de **30–50 e-mails à froid par boîte et par jour** ; taux de rebond < 2 % ; taux de plainte < 0,1 %.
- Aucune adresse personnelle (Gmail privé, etc.) sauf si publiée par le professionnel pour son activité.
