# Phase 2 et 3 : synthèse et direction artistique

## 1. Ce que chaque référence apporte au site

| Rôle | Référence | Ce que je reprends (l'idée, pas la forme) |
|---|---|---|
| Positionnement haut de gamme | Flying House Films | La vidéo plein écran comme langage principal, la retenue typographique et un appel à l'action principal répété. |
| Positionnement haut de gamme | House of Advanced | La serif fine avec des mots en italique, les sur-titres éditoriaux, la méthode racontée comme un parcours et le logotype géant en signature. |
| Modèle économique | Akary Studio | Essai gratuit encadré par des conditions explicites, choix entre l'unité, les packs et le mensuel, calculateur, aperçu avant validation et sélection par profil. |
| Storytelling et portfolio | YAGA | « Département de production externalisé », offres présentées en liste, principe « 1 tournage → plusieurs formats », fiches techniques des films et honnêteté sur les démonstrations. |
| Storytelling et portfolio | Salt Cinema | Une légende éditoriale pour chaque film et la liste des livrables présentée comme un générique. |
| Marché français | Vistia | Ton direct, prix lisibles, formats nommés comme l'agent les publie, FAQ « avant de demander un devis » et mention RGPD visible. |

## 2. Positionnement

**Estalia est le département de post-production externalisé des agences immobilières.** L'agence tourne (ou fait tourner), nous livrons des films. Le discours ne parle jamais de « montage vidéo pas cher » : il parle de valoriser les mandats, de se distinguer des concurrents et d'image de marque.

Règles éditoriales :

- aucun client, témoignage, chiffre de résultat, délai garanti ni volume de projets inventé ;
- les délais sont toujours « confirmés au devis » ;
- les prix, le nombre d'allers-retours et les conditions de l'offre découverte sont réunis dans `src/config.js` et marqués **À VALIDER** ;
- chaque vidéo est identifiée comme une démonstration réalisée à partir de rushs libres de droits (licence Pexels), avec le nom des vidéastes.

## 3. Direction artistique : « La salle de montage »

Le site n'imite pas une agence immobilière. Il emprunte son vocabulaire au **cinéma et à la post-production**, le métier qu'il vend.

**Dispositifs signature**, chacun ayant une fonction :

1. **Le cadre cinémascope.** Des bandes noires s'ouvrent sur la vidéo du hero et se referment sur chaque film en 2,39:1. Elles signifient « ceci est un film, pas une visite ».
2. **Le timecode.** Il est indexé sur le défilement, dans l'en-tête. Le visiteur « lit » la page comme une bobine, et les sections sont numérotées comme des séquences (`SÉQ. 03`).
3. **La timeline de montage.** La méthode est présentée comme une piste vidéo, une piste audio et une tête de lecture qui avance avec le défilement : on comprend le fonctionnement sans icône.
4. **Le volet avant / après.** Le même plan est montré en rush plat (profil LOG) puis étalonné et cadré, avec un séparateur que l'on fait glisser.
5. **Le générique.** Les offres et le pied de page sont composés comme un générique de fin. La page se termine sur le logotype en très grand.

**Typographie**

- *Bodoni Moda*, Didone à contraste élevé : titres, en romain et en italique pour les mots qui portent l'émotion. Elle évoque l'affiche et le magazine plutôt que l'agence web.
- *Archivo* en chasse variable : texte courant en chasse normale, sur-titres et « crédits » en capitales et en chasse large, comme les cartons de générique.
- *DM Mono* : timecodes, ratios, durées et métadonnées techniques.

**Couleurs**

| Rôle | Couleur |
|---|---|
| Noir pellicule | `#0E0D0B` |
| Ivoire papier | `#EFE8DC` |
| Gris argentique | `#8E887D` |
| Os (sections claires) | `#E7E0D3` |
| Rouge tally | `#D2452B` |

Le rouge tally, c'est la lampe d'enregistrement des caméras. Il est réservé au point REC, au timecode et aux états actifs.

**Interdits respectés** : pas de dégradés violets ou bleus, pas de cartes arrondies (angles droits et filets de 1 px), pas d'icônes décoratives (seulement des flèches typographiques), pas de badges marketing, pas de grille systématique à trois colonnes (on alterne liste, bande horizontale, colonne collante, table de montage et volet).

**Mouvement** : GSAP + ScrollTrigger pour les révélations ligne à ligne et l'épinglage, Lenis pour le défilement amorti. Courbes `expo.out` / `power3.inOut`, durées de 0,9 à 1,4 s. Tout est désactivé si l'utilisateur a demandé à réduire les animations (`prefers-reduced-motion`).

## 4. Le tunnel de vente

| Étape | Où ? |
|---|---|
| 1. Impressionner | Hero cinémascope, showreel en plein écran |
| 2. Montrer | Bande « Bobines », films lisibles dans un lecteur plein écran, page Réalisations |
| 3. Bénéfices pour l'agence | Section « Ce que ça change », en colonne collante |
| 4. Avant / après | Volet LOG / étalonné, et comparaison « Rushs reçus / film livré » |
| 5. Simplicité | Timeline de montage en 4 pistes |
| 6. Rassurer | Engagements de méthode, FAQ, crédits |
| 7. Démonstration personnalisée | Offre découverte avec conditions modifiables, page `demo.html` |
| 8. Convertir | Formules (à l'unité, packs, mensuel), calculateur, devis qualifié et rendez-vous (`contact.html`) |

Sur mobile, une barre d'action collante en bas d'écran (« Démo offerte » / « Devis ») apparaît après le hero.
