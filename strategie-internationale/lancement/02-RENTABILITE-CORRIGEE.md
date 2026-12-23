# Rentabilité corrigée

Ce document remplace les chiffres de `execution/OFFRE-ET-RENTABILITE.md` et la section B5 de `execution/PRESTATAIRES.md`. Les calculs sont dans `execution/Execution-USA.xlsx`, onglet « Offre & rentabilité ». Ils ont été recalculés avec LibreOffice et ne contiennent aucune erreur.

## 1. Les deux incohérences corrigées

### A. Le crédit de 29 $

**Le problème.** Si les 29 $ sont déduits du pack, le client paie 29 $ puis 220 $, soit **249 $ pour 4 vidéos** (environ 62 $ la vidéo).

| Parcours | Marge totale |
|---|---|
| Test, puis pack avec crédit | **11,92 $** pour 4 vidéos |
| Le même, vendu par le commercial (après ses primes) | **−18 $** |

**La correction.** Le crédit de 29 $ ne se déduit que d'un abonnement (Studio, Pro ou Scale), commandé dans les 30 jours suivant le test. Le pack reste à 249 $, sans crédit.

| Parcours | Marge | Après primes du commercial |
|---|---|---|
| Test 29 $, puis pack 249 $ | 39,40 $ | 9,40 $ (≈ 8 €) |
| Test 29 $, puis Studio (1er mois, 761 $ après crédit) | 192,10 $ | 82,10 $ (≈ 71 €) |
| Studio les mois suivants | 254,13 $ par mois | 254,13 $ (≈ 219 €) |

**Ce que cela implique :**
- **L'objectif du test est l'abonnement.** Le pack sert de solution de repli, et il n'est rentable que s'il est vendu par vous, sans prime à payer.
- **Phrase à utiliser avec les prospects :** "Your $29 is credited on your first monthly plan."

### B. Les plafonds de prix des monteurs

**Le problème.** Deux tableaux se contredisaient. L'ancienne section B5 donnait des plafonds de 55 $, 48 $, 42 $ et 36 $, tandis que le classeur calculait 47,13 $, 45,61 $ et 40,48 $. Le pack était aussi calculé avec un monteur à 50 $, alors que son plafond était de 49,59 $.

**La correction.** Le plafond est calculé de façon exacte : c'est le prix monteur maximum qui garde **25 % de marge**. Le calcul tient compte de tous les frais :
- frais Stripe sur le prix client ;
- frais Fiverr de 5,5 % ;
- frais Fiverr de 3,50 $ sur les commandes de moins de 200 $ ;
- licence musicale ;
- réserve de 5 % pour les reprises.

| Volume | Cible à négocier | **Plafond absolu** | Marge si la cible est obtenue |
|---|---|---|---|
| Test unitaire | 50 $ | — (coût d'acquisition) | −34,56 $ |
| Pack de 3 (une commande de 3 vidéos) | 45 $ | **48,53 $** | 73,96 $ (30 %) |
| 10 vidéos par mois (Studio) | 42 $ | **47,13 $** | 254,13 $ (32 %) |
| 25 vidéos par mois (Pro) | 38 $ | **45,61 $** | 672,84 $ (36 %) |
| 50 vidéos par mois (Scale) | 34 $ | **40,48 $** | 1 170,59 $ (36 %) |
| 100 vidéos par mois | 30 $ | **40,76 $** | 2 813,46 $ (43 %) |

**Règle de négociation.** On annonce la cible. On ne dépasse jamais le plafond. Pour le Studio, le premier mois avec crédit, le plafond descend à **45,29 $**.

## 2. Primes du commercial

Ces primes sont versées sur Fiverr, **après encaissement** du paiement du client.

| Événement | Prime |
|---|---|
| Test à 29 $ payé | 10 $ |
| Pack payé | 20 $ |
| 1er mois d'abonnement Studio payé | 100 $ |
| 1er mois d'abonnement Pro ou Scale payé | 200 $ |

Une prime sur le pack plus élevée que 20 $ rendrait le parcours « test, puis pack » déficitaire. Ce barème pousse donc le commercial vers l'abonnement.

## 3. Hypothèses de frais (inchangées, à confirmer au premier paiement)

| Frais | Valeur retenue | Statut |
|---|---|---|
| Stripe, carte américaine sur un compte français | 3,25 % + 0,29 $ | À confirmer sur stripe.com/fr/pricing |
| Stripe, conversion de devise | + 2 % | Évitable en encaissant et en gardant des dollars |
| Fiverr, frais acheteur | 5,5 % + 3,50 $ sous 200 $ | À confirmer au moment de payer |
| Licence musicale | 30 $ par mois | Dans le budget : 15 € pour le premier mois de la formule Pro d'Epidemic Sound. Vérifiez qu'elle couvre la publication par vos clients |
| Change | 1 $ = 0,86 € | Hypothèse |

## 4. Offre finale à présenter

| Offre | Prix | Contenu |
|---|---|---|
| **Test** | **29 $** | 1 bien : un film de 60 à 90 s et un reel vertical. Crédité sur le premier abonnement |
| **Pack** | **249 $** | 3 biens, valable 60 jours |
| **Studio** | **790 $ / mois** | 10 biens |
| **Pro** | **1 850 $ / mois** | 25 biens |
| **Scale** | **3 250 $ / mois** | 50 biens |

- **Délai :** 3 jours ouvrés garantis, 48 h visés. **Jamais 24 h** avant 10 livraisons consécutives à l'heure.
- **Inclus :** marque blanche, musique sous licence, 2 séries de retouches.
- **Pas de vente à l'unité** en dehors du test.
- **Remise maximale :** −10 % sur un engagement de 3 mois.
