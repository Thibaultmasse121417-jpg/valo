# Obligations administratives, fiscales et juridiques — à valider par un professionnel

> Statut : **liste de contrôle**. Rien de ceci n'est un avis juridique ou fiscal. À faire valider par un **expert-comptable** (statut, TVA, facturation) et un **avocat** (contrats, RGPD, propriété intellectuelle), idéalement en un seul rendez-vous de cadrage (budget indicatif : quelques centaines d'euros).

## 1. Statut juridique — recommandation

| Phase | Recommandation | Raison |
|---|---|---|
| Test (≤ 2–3 mois, < 5 000 € de CA/mois) | **Micro-entreprise acceptable** | Création gratuite et immédiate |
| Dès ~5 000 €/mois ou première grosse vente internationale | **SASU à l'IS** (ou EURL) | En micro, les cotisations (21,2 % en 2026, à confirmer) portent sur le CA **brut**, alors que ~35–40 % du CA repart en sous-traitance ; plafond de 83 600 € HT/an atteint dès ~7 000 €/mois ; crédibilité auprès des réseaux et à l'international |

Comparatif détaillé : onglet « Statuts juridiques » du modèle financier.
**Ma recommandation : créer directement une SASU** si vous visez 10 000 €/mois dans les 6 mois, pour éviter une migration en cours de route.

## 2. Création et immatriculation
- [ ] Vérifier la disponibilité du nom (INPI, EUIPO, recherche d'antériorité) — risque identifié avec RESTALIA/VESTALIA/CESTALIA.
- [ ] Dépôt de marque ESTALIA (classes probables 35, 41, 42 — à confirmer par le conseil) **après** l'avis d'antériorité.
- [ ] Immatriculation via le guichet unique (formalites.entreprise.gouv.fr). Code APE probable : 59.12Z (post-production) — à confirmer.
- [ ] Compte bancaire professionnel (Qonto, Shine, banque traditionnelle) multi-devises si possible.
- [ ] Assurance **responsabilité civile professionnelle** couvrant la propriété intellectuelle et l'atteinte à l'image.

## 3. TVA et facturation
- [ ] **Franchise en base** (micro) : seuils 2026 pour les services 37 500 € / 41 250 € (à confirmer). Au-delà, TVA dès le dépassement.
- [ ] Ventes de services B2B :
  - clients **France** : TVA française 20 % ;
  - clients **UE** professionnels : autoliquidation par le client (mention « Autoliquidation », numéros de TVA des deux parties), **déclaration européenne de services (DES)** mensuelle ;
  - clients **hors UE** (Dubaï, Royaume-Uni, États-Unis, Suisse, Monaco*) : services B2B en principe **hors champ** de la TVA française (art. 259 CGI). *Monaco est assimilé à la France pour la TVA → TVA française applicable. À vérifier.
- [ ] **Achats de services à l'étranger** (Fiverr, outils SaaS hors UE) : autoliquidation de la TVA par ESTALIA si assujettie ; conserver les factures Fiverr.
- [ ] **Émirats** : TVA EAU 5 % ; en règle générale autoliquidée par le client professionnel immatriculé ; vérifier s'il existe une obligation d'immatriculation d'ESTALIA aux EAU (a priori non sans établissement). À confirmer.
- [ ] **Facturation électronique** : réception obligatoire pour toutes les entreprises françaises depuis le 1er septembre 2026 ; émission obligatoire pour les PME et micro-entreprises à partir du 1er septembre 2027 (calendrier à confirmer). Choisir une plateforme agréée compatible Stripe.
- [ ] Mentions obligatoires sur les factures, numérotation continue, conservation 10 ans.

## 4. Impôts et cotisations
- [ ] SASU : IS 15 % jusqu'à 42 500 € de bénéfice (sous conditions), 25 % au-delà ; dividendes au prélèvement forfaitaire unique (taux 2026 à confirmer) ; salaire du dirigeant soumis aux cotisations assimilé salarié.
- [ ] CFE (cotisation foncière des entreprises) à partir de la 2e année.
- [ ] Paiements en devises : écarts de change à comptabiliser.

## 5. Prospection et données personnelles (RGPD)
- [ ] **Registre des traitements** : prospects, clients, commandes, prestataires, commerciaux.
- [ ] **Base légale** de la prospection B2B : intérêt légitime ; mention d'information et désinscription dans chaque message ; liste d'opposition globale.
- [ ] Durée de conservation des prospects : 3 ans après le dernier contact.
- [ ] **Politique de confidentialité** sur le site (existe déjà dans le repo Next.js, à adapter à `05-site/`).
- [ ] **Transferts hors UE** : outils américains (Airtable, Instantly, Stripe…) → vérifier les mécanismes (Data Privacy Framework, clauses types) ; freelances hors UE via Fiverr → à traiter dans la politique et le DPA.
- [ ] Contrats de sous-traitance de données (art. 28) avec les commerciaux et l'assistant(e).
- [ ] Royaume-Uni : PECR + UK GDPR ; États-Unis : CAN-SPAM (adresse physique, opt-out sous 10 jours ouvrés) ; Émirats : PDPL fédérale (à confirmer avec un conseil local).

## 6. Propriété intellectuelle et contenus
- [ ] **Cession de droits** conforme à l'article L.131-3 du Code de la propriété intellectuelle (chaque droit cédé mentionné, étendue, destination, lieu, durée) — fait dans les CGV, à valider.
- [ ] **Chaîne de droits avec les monteurs** : vérifier, sur chaque fiche Fiverr, que l'acheteur reçoit bien les droits (par défaut oui, sauf mention contraire) ; acheter l'option « Commercial Use » si proposée ; conserver les preuves (capture de la fiche, messages).
- [ ] **Musique** : n'accepter que des titres de bibliothèques dont la licence couvre les **projets clients** et la diffusion publicitaire (vérifier les conditions exactes : Artlist, Epidemic Sound, Musicbed, etc.). Garder une trace (titre + licence) par commande.
- [ ] **Photos des annonces** (démos) : demander l'autorisation avant de produire ; filigrane ; pas de publication.
- [ ] **Droit à l'image** des biens : en France, le propriétaire d'un bien ne peut s'opposer à son image que s'il subit un « trouble anormal » ; mais pour un bien en vente, l'agence doit avoir l'accord du vendeur (mandat) — c'est la garantie demandée au Client.
- [ ] **IA** : AI Act art. 50 — mention des contenus générés ou manipulés (applicable depuis le 2 août 2026) ; ne jamais modifier les caractéristiques du bien (risque de pratique commerciale trompeuse pour l'agence).
- [ ] **Dubaï** : permis Trakheesi / QR Madmoun sur les publicités ; règles UAE Media Council pour les réseaux sociaux (depuis février 2026, à confirmer) → responsabilité du client, rappelée dans les CGV ; prévoir l'emplacement QR dans les gabarits.

## 7. Vente internationale
- [ ] Devises : Stripe multi-devises ; compte multi-devises (Wise Business, Qonto) pour limiter les frais de change.
- [ ] Conditions générales en anglais (fait) ; contrats signés électroniquement.
- [ ] Pas d'établissement à l'étranger au lancement (pas de bureau, pas de salarié) pour éviter un « établissement stable » — à confirmer si un commercial résident aux Émirats signe des contrats au nom d'ESTALIA.

## 8. Calendrier des rendez-vous professionnels
| Quand | Qui | Sujet |
|---|---|---|
| Semaine 1 | Expert-comptable | Statut, TVA internationale, facturation électronique, Fiverr (autoliquidation) |
| Semaine 1–2 | Conseil en propriété industrielle | Antériorité ESTALIA, dépôt de marque |
| Semaine 2–3 | Avocat (droit du numérique) | CGV, cession de droits, DPA, contrats commerciaux |
| Avant toute vente à Dubaï | Conseil local ou chambre de commerce franco-émirienne | PDPL, publicité immobilière, TVA EAU |
