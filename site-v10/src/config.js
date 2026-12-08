/**
 * CONFIGURATION CENTRALE — ESTALIA
 * -----------------------------------------------------------------------------
 * Tout ce qui relève d'une décision commerciale est ici : marque, coordonnées,
 * prix, conditions de l'offre découverte, nombre d'allers-retours, liens.
 * Les pages HTML lisent ces valeurs au moment du build (balises {{ … }}) et le
 * JavaScript les lit au chargement (calculateur, formulaires).
 *
 * ⚠️  Les valeurs marquées « À VALIDER » sont des propositions de départ, pas
 *     des engagements : ajustez-les avant la mise en ligne.
 * -----------------------------------------------------------------------------
 */

export const config = {
  brand: {
    name: 'Estalia',
    wordmark: 'ESTALIA',
    baseline: 'Post-production immobilière',
    url: 'https://estalia-studio.vercel.app', // À VALIDER : domaine définitif
  },

  contact: {
    email: 'contact@estalia-studio.com', // À VALIDER
    phone: '', // laissez vide pour ne rien afficher
    city: 'France · production à distance',
    instagram: '', // ex. https://instagram.com/estalia — vide = masqué
    linkedin: '',
  },

  // Endpoint du formulaire (Formspree, Getform, Basin…). Si l'envoi échoue,
  // le site ouvre automatiquement un e-mail prérempli vers contact.email.
  formEndpoint: 'https://formspree.io/f/myeykand',

  // Lien de prise de rendez-vous (Calendly, Cal.com…). Vide = bouton masqué,
  // la demande de rendez-vous passe alors par le formulaire.
  bookingUrl: '',

  // ---------------------------------------------------------------- offre
  // Offre découverte : titre, accroche et conditions sont entièrement libres.
  discovery: {
    enabled: true,
    title: 'Votre premier Reel est offert', // À VALIDER
    short: 'Premier Reel offert',
    lead:
      "Envoyez-nous les rushs d'un bien. Nous en faisons un Reel monté, étalonné et titré à vos couleurs. Vous jugez sur pièce, sans moyen de paiement et sans engagement.",
    conditions: [
      // À VALIDER — une ligne par condition
      'Une démonstration par agence',
      'Un Reel vertical de 30 secondes maximum',
      "À partir de 10 minutes de rushs au plus, pour un seul bien",
      "Livré avec une mention Estalia, retirée dès votre première commande",
      'Délai de livraison communiqué à réception des rushs',
    ],
  },

  // Allers-retours inclus par vidéo (À VALIDER)
  revisions: { unit: 2, monthly: 3 },

  // Délais : jamais garantis sur le site, toujours confirmés au devis.
  delivery: {
    note: 'Délai confirmé à chaque commande, selon le volume et le format.',
  },

  // ---------------------------------------------------------------- prix
  // Montants HT en euros. « units » = nombre d'unités de production
  // consommées dans une formule mensuelle (un Reel = 1 unité).
  currency: '€ HT',
  services: [
    {
      id: 'film', name: 'Film cinématographique', price: 390, units: 2, // À VALIDER
      duration: '60 à 90 s', formats: '16:9 · 2,39:1', media: 'film-maison-de-verre',
      text: "Le film de prestige d'un bien : un vrai récit, de la lumière du matin jusqu'à la dernière pièce. Pour les mandats qui méritent plus qu'une visite.",
      deliverables: ['Montage narratif', 'Étalonnage cinéma', 'Musique sous licence et design sonore', 'Titrage à votre charte', 'Version 16:9 et extrait vertical'],
    },
    {
      id: 'reel', name: 'Reel', price: 190, units: 1, // À VALIDER
      duration: '20 à 45 s', formats: '9:16', media: 'reel-lumiere',
      text: "Le format qui circule. Un montage vertical rythmé, pensé pour arrêter le pouce : accroche dans les premières secondes, titres animés, fin d'appel à l'action.",
      deliverables: ['Montage vertical rythmé', 'Titres animés', 'Musique tendance sous licence', 'Sous-titres incrustés', 'Couverture pour la grille Instagram'],
    },
    {
      id: 'visite', name: 'Visite immobilière', price: 340, units: 2, // À VALIDER
      duration: '1 min 30 à 3 min', formats: '16:9', media: 'visite-residence',
      text: "La visite pièce par pièce, chapitrée et lisible, pour les portails et votre site. L'acquéreur comprend les volumes et la circulation avant de se déplacer.",
      deliverables: ['Parcours logique pièce par pièce', 'Chapitres et surfaces à l’écran', 'Étalonnage homogène', 'Musique discrète', 'Version portails et version site'],
    },
    {
      id: 'agent', name: "Présentation d'agent", price: 290, units: 2, // À VALIDER
      duration: '30 à 60 s', formats: '9:16 · 16:9', media: 'agent-presentation',
      text: "Votre conseiller face caméra, mis en valeur comme un intervenant de documentaire : habillage, nom, spécialité. De quoi installer la confiance avant le premier appel.",
      deliverables: ['Montage face caméra', 'Nettoyage et mixage de la voix', 'Habillage nom et fonction', 'Sous-titres', 'Versions verticale et horizontale'],
    },
    {
      id: 'pub', name: 'Vidéo publicitaire', price: 350, units: 2, // À VALIDER
      duration: '15 à 30 s', formats: '4:5 · 9:16 · 16:9', media: 'pub-agence',
      text: "Une annonce construite pour la diffusion payante : accroche immédiate, message unique, fin claire. Déclinée dans les formats de Meta, Google et YouTube.",
      deliverables: ['Script de montage orienté conversion', 'Trois formats de diffusion', 'Titres et carton final', 'Musique libre pour la publicité', 'Deux variantes d’accroche'],
    },
    {
      id: 'social', name: 'Contenus réseaux sociaux', price: 140, units: 1, // À VALIDER
      duration: '8 à 20 s', formats: '1:1 · 4:5 · 9:16', media: 'social-coup-de-coeur',
      text: "Coups de cœur, nouveautés, « vendu », teasers : les formats courts qui font vivre votre compte entre deux films, toujours dans la même identité.",
      deliverables: ['Montage court', 'Gabarits à votre charte', 'Formats carré, portrait et story', 'Sous-titres', 'Couverture'],
    },
  ],

  packs: [
    {
      name: 'Lancement de mandat', price: 690, // À VALIDER
      text: 'Tout ce qu’il faut pour sortir un bien proprement, le même jour, sur tous vos canaux.',
      items: ['1 film cinématographique', '2 Reels', '1 format court « nouveauté »'],
    },
    {
      name: 'Pack 5 Reels', price: 850, // À VALIDER
      text: 'Cinq Reels à utiliser sur les biens de votre choix, sur six mois.',
      items: ['5 Reels', 'Charte de titrage enregistrée', 'Valable 6 mois'],
    },
    {
      name: 'Pack 10 vidéos', price: 2390, // À VALIDER
      text: 'Dix unités de production à répartir librement entre films, Reels et visites.',
      items: ['10 unités de production', 'Film = 2 unités · Reel = 1 unité', 'Valable 12 mois'],
    },
  ],

  monthly: [
    {
      name: 'Essentiel', units: 4, price: 640, // À VALIDER
      text: 'Pour une agence qui veut une présence vidéo régulière sur ses meilleurs mandats.',
    },
    {
      name: 'Agence', units: 8, price: 1180, // À VALIDER
      text: 'Pour publier chaque semaine et accompagner chaque nouveau mandat d’un film.',
    },
    {
      name: 'Réseau', units: 16, price: 2190, // À VALIDER
      text: 'Pour plusieurs agences ou une équipe de mandataires sous une même identité.',
    },
  ],
  monthlyTerms: 'Sans engagement de durée, résiliable d’un mois sur l’autre. Unités non utilisées reportées sur le mois suivant.', // À VALIDER
};

export const fmtPrice = (n) => new Intl.NumberFormat('fr-FR').format(n) + ' €';
