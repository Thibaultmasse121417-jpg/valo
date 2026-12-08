/**
 * CONFIGURATION — ESTALIA
 * Marque, coordonnées, prix et conditions. Les pages lisent ces valeurs au build.
 * Les valeurs marquées « À VALIDER » sont des propositions : ajustez-les avant la mise en ligne.
 */
export const config = {
  brand: { name: 'Estalia', wordmark: 'ESTALIA', sub: 'STUDIO' },
  contact: {
    email: 'contact@estalia-studio.com', // À VALIDER
    phone: '', // vide = masqué
    zone: 'Partout en France, à distance',
  },
  formEndpoint: 'https://formspree.io/f/myeykand', // À VALIDER
  discovery: {
    title: 'Votre premier Reel est offert', // À VALIDER
    conditions: [
      'Une démonstration par agence',
      'Un Reel vertical de 30 secondes maximum',
      'À partir de 10 minutes de rushs au plus, pour un seul bien',
      'Mention Estalia retirée dès votre première commande',
    ],
  },
  services: [ // prix HT, À VALIDER
    { id: 'film', name: 'Film signature', price: 390, meta: '60 à 90 s · 16:9', text: "Le film de prestige d'un bien : un récit, de la lumière du matin à la dernière pièce." },
    { id: 'reel', name: 'Reel', price: 190, meta: '20 à 45 s · 9:16', text: "Le format vertical qui circule, pensé pour arrêter le défilement dès la première seconde." },
    { id: 'visite', name: 'Visite filmée', price: 340, meta: '1 min 30 à 3 min · 16:9', text: "La visite pièce par pièce, fluide et lisible, pour les portails et votre site." },
    { id: 'agent', name: "Portrait d'agent", price: 290, meta: '30 à 60 s · 9:16 et 16:9', text: "Votre conseiller face caméra, mis en valeur avec élégance pour installer la confiance." },
    { id: 'pub', name: 'Film publicitaire', price: 350, meta: '15 à 30 s · 4:5, 9:16, 16:9', text: "Une annonce construite pour la diffusion payante, déclinée dans chaque format." },
    { id: 'social', name: 'Contenus réseaux', price: 140, meta: '8 à 20 s · 1:1, 4:5, 9:16', text: "Nouveautés, coups de cœur, biens vendus : vos formats courts, dans une même identité." },
  ],
  packs: [ // À VALIDER
    { name: 'Lancement de mandat', price: 690, media: 'diff-1', text: '1 film signature, 2 Reels et 1 format court pour sortir un bien sur tous vos canaux.' },
    { name: 'Pack 5 Reels', price: 850, media: 'diff-2', text: 'Cinq Reels à utiliser sur les biens de votre choix, valables six mois.' },
    { name: 'Pack 10 vidéos', price: 2390, media: 'diff-3', text: 'Dix unités à répartir entre films, Reels et visites, valables douze mois.' },
  ],
  monthly: [ // À VALIDER
    { name: 'Essentiel', price: 640, text: '4 unités de production par mois' },
    { name: 'Agence', price: 1180, text: '8 unités de production par mois' },
    { name: 'Réseau', price: 2190, text: '16 unités de production par mois' },
  ],
  monthlyTerms: 'Sans engagement de durée. Un film compte pour deux unités, un Reel pour une. Unités non utilisées reportées sur le mois suivant.', // À VALIDER
};
export const fmt = (n) => new Intl.NumberFormat('fr-FR').format(n).replace(/ /g, ' ') + ' €';
