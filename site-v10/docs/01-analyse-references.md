# Phase 1 — Immersion dans les références

Consultation réalisée le 8 décembre 2026 avec Chromium (Playwright), en 1440 × 900 (ordinateur) et 390 × 844 (iPhone). Pour chaque page : captures du premier écran et de la page complète après défilement, relevé des polices réellement chargées, des tailles calculées, des vidéos intégrées, des formulaires et des bibliothèques d'animation.
Captures du premier écran : `docs/captures-references/`.

**Les dix pages étaient accessibles.** Une limite : House of Advanced révèle ses sections au défilement, donc certaines zones apparaissent vides sur la capture pleine page. Je les ai analysées à partir du texte et des captures de chaque écran.

---

## Flying House Films — positionnement haut de gamme (Webflow)

| | |
|---|---|
| Typo | **Balto** en graisse 200 (ultra-fine) et en capitales : H1 à 140 px, interlettrage −5 px. Sous-titres de 20 à 34 px en graisse 300. |
| Couleurs | Bleu nuit `#091724`, texte crème. Pas de couleur d'accent : ce sont les images qui colorent la page. |
| Composition | Une succession d'**écrans pleine largeur, chacun porté par une vidéo** (6 MP4 en lecture auto, muets et en boucle, plus 3 iframes Vimeo). Le texte est toujours centré, ou calé à droite par-dessus l'image. |
| Navigation | Logo centré, quatre liens répartis sur toute la largeur. Sur mobile : icônes enveloppe et téléphone de part et d'autre du logo. |
| Persuasion | Le désir avant la preuve : « Luxury isn't just seen, it's felt ». L'autorité est empruntée à leurs films publicitaires (Porsche, Nike). Bandeau de logos (Sotheby's, Compass…), puis témoignages en carrousel. |
| Conversion | Un seul appel à l'action, répété six fois : « Book a private consultation ». Le « View the work » secondaire est en contour. Newsletter en pied de page. |
| Ce que je retiens | La vidéo plein écran comme langage principal. Une typo d'affiche très fine. La discipline d'un appel à l'action unique. |
| À éviter | Le texte centré sur toute la page devient monotone. Plusieurs fonds (bleu à rayures, gris à ombres de palmes) relèvent du décor de template. |

## House of Advanced — positionnement haut de gamme (site sur mesure + Lenis)

| | |
|---|---|
| Typo | **IvyPresto Display** en graisse 100 (titres de 36 à 77 px, interlettrage négatif) avec des **mots en italique** (« end-to-end », « Formula », « in touch »). Texte courant en Gotham. Sur-titres en petites capitales très espacées, précédés d'un losange. |
| Couleurs | Alternance noir `#0A0A0A` et blanc pur, sans accent. |
| Composition | Hero en vidéo 2160p avec le fondateur à l'image. Section « Founders ». Chiffres clés, études de cas avec 3 indicateurs chacune, feuille de route en 5 étapes (« scroll to travel the road »), films sélectionnés (un grand plus deux petits), tableau comparatif face à une agence classique, FAQ. Le pied de page se termine sur le **logotype en très grand**. |
| Défilement | Lenis (défilement amorti) et révélations progressives. |
| Persuasion | Le diagnostic comme porte d'entrée : « Request your audit ». La preuve est chiffrée (€60M+, coût par lead). Les avis Google et Trustpilot sont sourcés. |
| Ce que je retiens | Le contraste serif fine / italique. Les sur-titres « éditoriaux ». La méthode présentée comme un parcours. Le logotype géant en signature. |

## Akary Studio — modèle économique et acquisition (Framer)

| | |
|---|---|
| Typo | **Geist** en graisse 600, très resserrée (H1 à 84 px, interlettrage −3,4 px ; slogan à 144 px). Geist Mono pour le **timecode** du hero (`01:00:08:14`). |
| Couleurs | Anthracite `#161617`, accent **ambre** sur les boutons, les prix et le plan mis en avant. |
| Hero | Vidéo d'intérieur classique, titre « Real estate, edited like cinema. », chiffres qui défilent (200+, $65M, 24h, 5 styles). |
| Portfolio | **Mur de Reels verticaux sur deux rangées** qui défilent en sens inverse, étiquetés par style (Cinematic, Agent on camera, Kinetic titles, Speed ramp, AI/VFX). La page Work est classée par style, avec des compteurs (174 vidéos) et un projet phare documenté (bien, valeur, style, format, délai). |
| Modèle | **À l'unité (dès 100 $) ou forfaits mensuels** : Solo 5, Agent 10, Team 20, Studio 30, plus Enterprise sur devis. Chaque forfait affiche « Valeur » barrée et « Vous payez ». Sélecteur « Which one are you? » par profil. Bascule Mensuel / À l'unité. Calculateur « Find your price » à curseur. Tableau comparatif. Vidéos non utilisées reportées d'un mois. Parrainage. |
| Rassurance | Trois garanties : « 24 hours, or it's free », « Love it, or don't pay » (aperçu filigrané avant paiement), « Your first edit is free ». Rareté : « December: room for 20 more videos ». |
| Offre découverte | Page dédiée : 3 étapes, encadré « **The fair print** » (un essai par entreprise, Reel de 30 s maximum à partir de 10 min de rushs, livré en 48 h après les clients payants, crédit Akary en filigrane). Formulaire : nom, e-mail, site, profil, lien des rushs, lien de l'annonce, style, notes, case d'acceptation des conditions. |
| Ce que je retiens | Toute l'architecture commerciale : essai gratuit encadré, forfaits par volume, calculateur, garanties, aperçu filigrané. |
| À éviter | Le style Framer très standard (cartes arrondies, pastille « Most chosen »), exactement le vocabulaire visuel interdit par le brief. |

## Vistia — discours pour le marché français (React + Lenis)

| | |
|---|---|
| Typo | **Bebas Neue** en capitales (H1 à 72 px), JetBrains Mono pour les métadonnées techniques (« 4K · 24 IPS », coordonnées GPS), Manrope pour le texte. Accent jaune. |
| Discours | Promesse frontale et chiffrée : « Un vrai mini-film, pas des photos animées », « dès 499 € », « livré en 48h ». Formats exprimés en vocabulaire de diffusion (9:16 Reels, Shorts, Stories). Sections par cible : agences, hôtels, hébergements, chacune avec son appel à l'action (« Recevoir un devis agence »). |
| Avant / après | Quatre photos qui deviennent « 45 secondes de film ». |
| Offres | Trois paliers (1 vidéo à 499 €, pack 3 à 1 260 €, pack 10 à 3 790 €), avec le prix unitaire dégressif affiché. |
| Formulaire | Nom, établissement, e-mail, téléphone, **type de projet**, **offre souhaitée** (préremplie avec les packs), lien, message, case « J'ai déjà les photos ». Mention RGPD lisible sous le bouton. |
| SEO local | Pages par ville et guides (« prix vidéo immobilière »…). |
| Ce que je retiens | Le ton direct et concret, les prix TTC lisibles, les formats parlés comme l'agent les publie, la FAQ « avant de demander un devis », la mention RGPD. |

## Salt Cinema — storytelling du portfolio (Squarespace)

| | |
|---|---|
| Typo | IvyPresto graisse 100 avec **italique dans les titres** (« Real Estate *Listing Videos* »). Sur-titres « DALLAS » en capitales. Fond crème `#B9A590` / ivoire. |
| Portfolio | Grille de vidéos 16:9 à deux colonnes, chacune légendée « **Nom du bien • Valeur** » puis « AGENT \| AGENCE ». Galeries photo en mosaïque asymétrique. Courts formats avec l'audience obtenue. |
| Récit | **Étude de cas « Custom Projects »** : livrables listés (1 film de lancement de 3 min, 20 Reels, 60 photos), contexte, puis résultats. |
| Ce que je retiens | La légende éditoriale de chaque film et la liste de livrables façon générique. |

## YAGA — storytelling et offres de post-production (site sur mesure)

| | |
|---|---|
| Typo | Manrope fine (350–400) très resserrée (titres à 80 px, interlettrage −6 px). Sur-titres numérotés « 01 / ATMOSPHERE SHIFT ». |
| Couleurs | Vert profond `#061511`, accent menthe. |
| Composition | Hero-illustration : **une maison en fil de fer** dont les fenêtres sont les rubriques. Offres présentées en **liste de lignes numérotées** plutôt qu'en cartes (Listing, Listing Campaign, Signature…). Idée « **01 → MANY** » : une source de rushs, plusieurs déclinaisons. Processus en 4 temps. **Paiement par jalons** (100 % à validation pour un film seul ; 50 % + 50 % pour les packs). Musique originale. |
| Portfolio | Chaque film a une fiche : durée et ratio (« 1:15 · 16:9 »), catégorie, pitch, « BEST FOR », crédits (« Filmed by … · Post-production by YAGA »), et mention honnête « FICTIONAL PROPERTY ». |
| Ce que je retiens | Le positionnement « département de production » plutôt que « monteur ». Les offres en liste. Le « un tournage → plusieurs formats ». Les fiches techniques des films. L'**honnêteté sur les démos**. |

## Synthèse des versions mobiles

Toutes les références gardent la vidéo en plein écran sous la barre de navigation et utilisent un menu burger, à l'exception de Flying House Films. Les titres passent sur 3 à 5 lignes, en 44–56 px. Akary et Vistia empilent leurs deux boutons. Aucune n'a de barre d'action collante en bas d'écran : c'est une opportunité.

## Technologies observées

- Webflow avec jQuery (Flying House Films), Framer avec Motion (Akary), Squarespace (Salt) ;
- React + **Lenis** (Vistia) et site sur mesure + **Lenis** (House of Advanced) ;
- vidéos en MP4 hébergées sur un CDN, lues en `autoplay muted loop playsinline`, et Vimeo pour les films longs.
