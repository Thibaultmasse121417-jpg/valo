/*
 * ESTALIA — configuration du site (seul fichier à modifier avant mise en ligne).
 * Tout lien vide ("") masque proprement la fonctionnalité correspondante.
 */
window.ESTALIA_CONFIG = {
  email: "contact@estalia-studio.com",          // PLACEHOLDER — adresse affichée et de réponse
  // Formulaires : si un webhook n8n est renseigné, il est utilisé ; sinon Formspree (déjà configuré).
  formspree: "https://formspree.io/f/myeykand",
  n8nDemoWebhook: "",                           // ex. https://n8n.votre-domaine/webhook/estalia-demo
  n8nBriefWebhook: "",                          // ex. https://n8n.votre-domaine/webhook/estalia-brief
  booking: "",                                  // ex. https://cal.com/estalia/15min — vide = bouton masqué
  customerPortal: "",                           // lien du portail client Stripe (factures, abonnement)
  // Liens de paiement Stripe par offre et par devise. Vide = le bouton ouvre le formulaire de commande.
  stripe: {
    reel:        { EUR: "", USD: "", GBP: "", AED: "" },
    signature:   { EUR: "", USD: "", GBP: "", AED: "" },
    ai:          { EUR: "", USD: "", GBP: "", AED: "" },
    prestige:    { EUR: "", USD: "", GBP: "", AED: "" },
    launch:      { EUR: "", USD: "", GBP: "", AED: "" },
    founders:    { EUR: "", USD: "", GBP: "", AED: "" },
    sub_essentiel: { EUR: "", USD: "", GBP: "", AED: "" },
    sub_signature: { EUR: "", USD: "", GBP: "", AED: "" },
    sub_prestige:  { EUR: "", USD: "", GBP: "", AED: "" },
    wl_standard: { EUR: "", USD: "", GBP: "", AED: "" },
    wl_studio:   { EUR: "", USD: "", GBP: "", AED: "" }
  }
};
