/**
 * Films de démonstration.
 * Tous ont été montés, étalonnés et titrés par Estalia à partir de rushs
 * libres de droits publiés sur Pexels (licence Pexels : usage commercial
 * autorisé, sans attribution obligatoire). Nous créditons quand même les
 * vidéastes. Les biens, prix et personnes montrés sont fictifs ou anonymes.
 * Remplacez ces entrées par vos propres réalisations dès que vos clients
 * vous autorisent à les diffuser.
 */
export const films = [
  {
    slug: 'film-maison-de-verre',
    title: 'La Maison de verre',
    kind: 'Film cinématographique',
    cat: 'film',
    ratio: '2,39:1',
    orient: 'land',
    pitch:
      "Un plan d'ouverture au ras du parquet, puis la maison se découvre dans l'ordre où on la vivrait. Étalonnage chaud, cadre cinémascope, cartons en Didone.",
    bestFor: 'Mandats exclusifs, biens d’architecte, lancement sur le site de l’agence',
    credits: 'Rushs : Kindel Media (Pexels)',
  },
  {
    slug: 'reel-lumiere',
    title: 'Lumière traversante',
    kind: 'Reel',
    cat: 'reel',
    ratio: '9:16',
    orient: 'port',
    pitch:
      'Le même bien, en vertical : une accroche dès la première seconde, une caractéristique par plan, un carton final qui appelle la visite.',
    bestFor: 'Instagram, TikTok, YouTube Shorts, statuts WhatsApp',
    credits: 'Rushs : Kindel Media (Pexels)',
  },
  {
    slug: 'film-villa-tropicale',
    title: 'Villa Ombre & Lagon',
    kind: 'Film de prestige',
    cat: 'film',
    ratio: '2,39:1',
    orient: 'land',
    pitch:
      "Des toits vus du ciel jusqu'à la terrasse ombragée. Un montage lent, qui prend le temps d'installer une atmosphère avant de montrer les volumes.",
    bestFor: 'Résidences secondaires, biens de vacances, clientèle internationale',
    credits: 'Rushs Pexels n° 10975123, 16580831, 15556052, 16106215, 11630727',
  },
  {
    slug: 'visite-residence',
    title: 'Résidence des Pins',
    kind: 'Visite immobilière',
    cat: 'visite',
    ratio: '16:9',
    orient: 'land',
    pitch:
      'Six chapitres numérotés, de l’entrée à la salle de bains. Un parcours fidèle aux circulations réelles, pour que l’acquéreur arrive à la visite en connaissant déjà le plan.',
    bestFor: 'Portails immobiliers, fiche annonce, envoi aux acquéreurs à distance',
    credits: 'Rushs Pexels : Kindel Media, n° 855250',
  },
  {
    slug: 'agent-presentation',
    title: 'Prénom Nom, conseillère',
    kind: "Présentation d'agent",
    cat: 'agent',
    ratio: '9:16',
    orient: 'port',
    pitch:
      'Un habillage sobre qui présente la personne avant l’agence : nom, fonction, une phrase. Pensé pour l’onglet « équipe » et les réseaux personnels des conseillers.',
    bestFor: 'Recrutement de mandats, page équipe, LinkedIn',
    credits: 'Rushs Pexels n° 7646611, 8814190',
  },
  {
    slug: 'pub-agence',
    title: 'Ce bien attendait son film',
    kind: 'Vidéo publicitaire',
    cat: 'pub',
    ratio: '4:5',
    orient: 'tall',
    pitch:
      'Une annonce de notoriété pour une agence : trois secondes d’accroche, une promesse, un carton final. Livrée en 4:5, 9:16 et 16:9.',
    bestFor: 'Campagnes Meta et Google, prospection vendeurs, estimation offerte',
    credits: 'Rushs Pexels n° 16580831, 7578552, 16106215, 3773486, 7842372',
  },
  {
    slug: 'social-coup-de-coeur',
    title: 'Coup de cœur de la semaine',
    kind: 'Contenu réseaux sociaux',
    cat: 'social',
    ratio: '1:1',
    orient: 'square',
    pitch:
      'Un format court et récurrent qui donne un rendez-vous à votre audience. Même gabarit chaque semaine, seul le bien change.',
    bestFor: 'Grille Instagram, page Facebook, newsletter',
    credits: 'Rushs Pexels n° 7842372, 3773486, 5644364',
  },
];

export const byCat = {
  all: 'Tout',
  film: 'Films',
  reel: 'Reels',
  visite: 'Visites',
  agent: 'Agents',
  pub: 'Publicité',
  social: 'Réseaux',
};
