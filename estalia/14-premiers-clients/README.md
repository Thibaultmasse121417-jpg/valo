# 14 — Signer les 10 premiers clients

| Fichier | Contenu | Statut |
|---|---|---|
| `01-prospects-50.csv` | 50 agences réelles (UAE, UK, ES, PT, CH, IT, GR, US, ZA, ID), triées par score : décideur, contact **tel que publié**, élément de personnalisation, raison du besoin, canal, alertes, sources | Prêt, à vérifier avant envoi |
| `02-messages-personnalises.md` | 50 messages EN, chacun avec une version courte pour LinkedIn ou un appel | Prêts, **non envoyés** |
| `03-prestataires-acquisition-fiverr.md` | Listes de leads, setters, callers et closers : liens, prix, briefs, rémunération | Prêt, personne contacté |
| `04-monteurs-marque-blanche.md` | 5 monteurs et 2 remplaçants, message marque blanche, test noté /20 | Prêt, personne contacté |
| `05-offre-test-puis-abonnement.md` | Reel offert, puis mois « payé si publié », puis abonnement | Prêt |
| `06-technique-de-vente.md` | « Le film d'abord » et l'angle « gagner des mandats » | Prêt |
| `07-systeme-delegation-marge.md` | Flux de délégation et calcul de marge | Prêt |
| `08-campagne-test-300.md` | Budget ligne par ligne, calendrier, seuils de décision | Prêt, dépenses à valider |
| `09-actions-aujourdhui.md` | Plan d'action du jour | À faire par vous |
| `build_prospects.py` | Régénère le CSV et les messages après modification des données | Outil |

## Limites (à lire)
- **Ce qui n'a pas pu être fait** : le réseau de cet environnement bloque l'ouverture des sites, d'Instagram et de Fiverr. Toutes les données viennent de résultats de recherche web, avec leurs sources. Je n'ai donc **pas pu constater** si chaque agence publie déjà des vidéos. Les messages ne le prétendent jamais, et la colonne « Vidéo actuelle » est à remplir.
- **Contacts** : uniquement les coordonnées publiées dans les sources, sans aucun e-mail deviné. « Non trouvé » signifie que le contact n'était pas publié dans les sources.
- **Conformité** (à faire valider, ce n'est pas un avis juridique) :
  - Espagne, Italie, Grèce et Suisse : pas d'e-mail commercial à froid ; premier contact par téléphone ou LinkedIn.
  - Royaume-Uni (PECR, sociétés), États-Unis (CAN-SPAM), Émirats et Portugal (B2B) : e-mail individuel possible, avec désinscription.
  - Afrique du Sud (POPIA) : une seule demande de consentement.
