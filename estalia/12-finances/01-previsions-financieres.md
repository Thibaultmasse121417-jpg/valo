# 12 — Prévisions financières ESTALIA

> Statut : **terminé** (modèle recalculable). Fichier : `estalia-modele-financier.xlsx` (régénérable avec `python3 build_model.py`).
> **Ce sont des simulations à partir d'hypothèses, pas des prévisions garanties.** Les cellules jaunes de l'onglet « Hypothèses » et « Simulations » sont modifiables.

## Contenu du classeur

| Onglet | Contenu |
|---|---|
| Hypothèses | Change, frais Fiverr et Stripe, CAC, commission, charges fixes, IS, micro-entreprise |
| Offres & marges | Prix, coût de production, frais, marge brute, CAC, commission, marge opérationnelle, seuil de rentabilité — 20 offres |
| Grille internationale | Prix EUR / USD / GBP / AED |
| Simulations | 5, 10, 20, 50, 100, 200 clients × 3 scénarios |
| Objectifs 10-30-50k | Nombre de clients nécessaires par scénario |
| Coût max démo | Calcul du coût maximal d'une démonstration gratuite |
| Tableau de bord | P&L mensuel sur 12 mois à remplir avec les chiffres réels |
| Suivi commandes | Tableau de suivi (validation de listes, marge et ponctualité calculées) |
| Suivi commerciaux | Activité hebdomadaire et commissions |
| Statuts juridiques | Micro-entreprise vs EURL vs SASU |

## Hypothèses des scénarios

| | Prudent | Réaliste | Ambitieux |
|---|---|---|---|
| CA moyen par client actif / mois | 350 € | 650 € | 1 000 € |
| Coût de production (% CA) | 42 % | 37 % | 34 % |
| Frais de paiement (% CA) | 3,0 % | 2,5 % | 2,2 % |
| Part du CA vendue par des commerciaux | 50 % | 60 % | 70 % |
| Commission commerciale | 15 % | 12 % | 10 % |
| Marketing / prospection par client actif | 40 € | 30 € | 25 € |

Équipe et outils selon le palier (identiques dans les 3 scénarios) : de 350 €/mois (5 clients, fondateur seul) à 17 500 €/mois (200 clients, équipe de 6–7 personnes majoritairement freelances).

## Résultats mensuels (EUR HT)

Colonnes : CA · production · commissions · charges (marketing + outils + équipe + autres) · résultat avant IS (après frais de paiement) · marge · IS estimé (SASU) · bénéfice après IS · bénéfice après IS annualisé.

| Scénario | Clients | CA/mois | Production | Commissions | Charges | Résultat avant IS | Marge | IS | Après IS | Annualisé |
|---|---|---|---|---|---|---|---|---|---|---|
| Prudent | 5 | 1 750 | 735 | 131 | 550 | 281 | 16 % | 42 | 239 | 2 869 |
| Prudent | 10 | 3 500 | 1 470 | 262 | 1 200 | 462 | 13 % | 69 | 393 | 4 718 |
| Prudent | 20 | 7 000 | 2 940 | 525 | 2 250 | 1 075 | 15 % | 161 | 914 | 10 965 |
| Prudent | 50 | 17 500 | 7 350 | 1 312 | 6 600 | 1 712 | 10 % | 257 | 1 456 | 17 468 |
| Prudent | 100 | 35 000 | 14 700 | 2 625 | 13 200 | 3 425 | 10 % | 514 | 2 911 | 34 935 |
| Prudent | 200 | 70 000 | 29 400 | 5 250 | 25 500 | 7 750 | 11 % | 1 583 | 6 167 | 74 000 |
| **Réaliste** | 5 | 3 250 | 1 202 | 234 | 500 | 1 232 | 38 % | 185 | 1 047 | 12 569 |
| **Réaliste** | 10 | 6 500 | 2 405 | 468 | 1 100 | 2 364 | 36 % | 355 | 2 010 | 24 118 |
| **Réaliste** | 20 | 13 000 | 4 810 | 936 | 2 050 | 4 879 | 38 % | 866 | 4 013 | 48 161 |
| **Réaliste** | 50 | 32 500 | 12 025 | 2 340 | 6 100 | 11 222 | 35 % | 2 451 | 8 771 | 105 252 |
| **Réaliste** | 100 | 65 000 | 24 050 | 4 680 | 12 200 | 22 445 | 35 % | 5 257 | 17 188 | 206 255 |
| **Réaliste** | 200 | 130 000 | 48 100 | 9 360 | 23 500 | 45 790 | 35 % | 11 093 | 34 697 | 416 360 |
| Ambitieux | 5 | 5 000 | 1 700 | 350 | 475 | 2 365 | 47 % | 355 | 2 010 | 24 123 |
| Ambitieux | 10 | 10 000 | 3 400 | 700 | 1 050 | 4 630 | 46 % | 803 | 3 827 | 45 920 |
| Ambitieux | 20 | 20 000 | 6 800 | 1 400 | 1 950 | 9 410 | 47 % | 1 998 | 7 412 | 88 940 |
| Ambitieux | 50 | 50 000 | 17 000 | 3 500 | 5 850 | 22 550 | 45 % | 5 283 | 17 267 | 207 200 |
| Ambitieux | 100 | 100 000 | 34 000 | 7 000 | 11 700 | 45 100 | 45 % | 10 921 | 34 179 | 410 150 |
| Ambitieux | 200 | 200 000 | 68 000 | 14 000 | 22 500 | 91 100 | 46 % | 22 421 | 68 679 | 824 150 |

La rémunération du fondateur n'est **pas** déduite (à arbitrer entre salaire et dividendes avec l'expert-comptable).

## Combien de clients pour 10 k€, 30 k€, 50 k€ par mois ?

| Objectif | Prudent | Réaliste | Ambitieux |
|---|---|---|---|
| 10 000 €/mois | 29 clients | 16 clients | 10 clients |
| 30 000 €/mois | 86 clients | 47 clients | 30 clients |
| 50 000 €/mois | 143 clients | 77 clients | 50 clients |

**Lecture :**
- Le levier principal n'est pas le nombre de clients mais le **CA par client** : passer de 350 € à 650 € (vendre SIGNATURE plutôt qu'ESSENTIEL, ajouter la marque blanche Studio) divise par deux le nombre de clients nécessaires.
- Le scénario prudent reste **positif** à chaque palier, mais avec une marge faible (10–16 %) : il correspond à une clientèle majoritairement ponctuelle et à des tarifs Fiverr non négociés.
- Le scénario réaliste donne ~35 % de marge avant impôt, cohérent avec une agence de services sous-traités bien gérée.

## Comparaison des modèles économiques

| Modèle | Avantages | Inconvénients | Place chez ESTALIA |
|---|---|---|---|
| Vente à l'unité | Simple, achat rapide | Pas de récurrence, CAC répété | Porte d'entrée |
| Packs prépayés | Trésorerie d'avance | Récurrence non garantie | Transition vers l'abonnement |
| **Abonnements** | MRR prévisible, valeur vie client élevée | Exige des délais irréprochables | **Cœur du modèle** |
| **Marque blanche** | Volume, CAC très faible, pas de marketing grand public | Marge plus faible (43–47 %) | **Socle de volume** |
| Accords réseaux | Gros volumes, longue durée | Cycle de vente long, négociation de prix | Phase d'échelle |

## Statuts juridiques (synthèse)

| | Micro-entreprise | EURL (IS) | SASU (IS) |
|---|---|---|---|
| Plafond | 83 600 € HT/an | Aucun | Aucun |
| Cotisations | 21,2 % du **CA brut** | TNS sur rémunération | Assimilé salarié sur salaire ; 0 sans salaire |
| Sous-traitance déductible | Non | Oui | Oui |
| Recommandation | Test de 1–3 mois uniquement | Possible | **Recommandé** |

Exemple : à 6 500 €/mois de CA (réaliste, 10 clients), la micro-entreprise coûterait ~1 380 €/mois de cotisations calculées sur le CA, alors que ~2 400 € repartent en production. En SASU, l'IS porte sur ~2 360 € de résultat (≈ 355 €). **Chiffres indicatifs, à valider par l'expert-comptable.**

## Indicateurs à suivre chaque mois (onglet « Tableau de bord »)

CA total et MRR · marge brute % · CAC par canal · taux de conversion démo → client · churn mensuel · CA moyen par client · délai et ponctualité de livraison · trésorerie disponible.
