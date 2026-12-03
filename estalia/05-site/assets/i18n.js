/* ESTALIA — textes FR / EN et données d'offres (prix HT). */
(function () {
  var P = function (eur, usd, gbp, aed) { return { EUR: eur, USD: usd, GBP: gbp, AED: aed }; };

  window.ESTALIA_PLANS = {
    subs: [
      { id: "sub_essentiel", price: P(490, 549, 429, 2190), per: true,
        fr: { name: "Essentiel", for: "Agent indépendant, petite agence", items: ["4 Reels Signature par mois", "Livraison 48 h", "Logo et coordonnées de l'agent", "Engagement 3 mois, puis mensuel"] },
        en: { name: "Essential", for: "Independent agent, small agency", items: ["4 Signature Reels per month", "48-hour delivery", "Your logo and agent details", "3-month term, then monthly"] } },
      { id: "sub_signature", price: P(1190, 1349, 1029, 5290), per: true, featured: true,
        fr: { name: "Signature", for: "Agence de 5 à 15 agents", items: ["2 Films Signature + 6 reels par mois", "Charte visuelle à vos couleurs", "Livraison 72 h, 1 modification incluse", "Point mensuel de 10 minutes"] },
        en: { name: "Signature", for: "Agency with 5–15 agents", items: ["2 Signature Films + 6 reels per month", "Your own visual style guide", "72-hour delivery, 1 revision included", "Monthly 10-minute check-in"] } },
      { id: "sub_prestige", price: P(2990, 3390, 2590, 12990), per: true,
        fr: { name: "Prestige", for: "Agence de luxe, promoteur", items: ["2 Films Prestige + 2 Films Signature", "10 reels + 1 Pack Publicité", "Priorité de livraison 48 h", "Sous-titres FR/EN inclus"] },
        en: { name: "Prestige", for: "Luxury agency, developer", items: ["2 Prestige Films + 2 Signature Films", "10 reels + 1 Ad Pack", "48-hour priority delivery", "FR/EN subtitles included"] } }
    ],
    unit: [
      { id: "reel", price: P(149, 169, 129, 690),
        fr: { name: "Reel Signature", for: "15–30 s · 9:16 · 48 h", items: ["À partir de photos ou de rushes", "Titres, musique sous licence", "1 modification incluse"] },
        en: { name: "Signature Reel", for: "15–30 s · 9:16 · 48 h", items: ["From photos or footage", "Titles, licensed music", "1 revision included"] } },
      { id: "signature", price: P(290, 329, 249, 1290), featured: true,
        fr: { name: "Film Signature", for: "60–90 s + 1 reel · 72 h", items: ["Étalonnage, titres, carton agent", "Versions 16:9 et 9:16", "1 modification incluse"] },
        en: { name: "Signature Film", for: "60–90 s + 1 reel · 72 h", items: ["Grading, titles, agent end card", "16:9 and 9:16 versions", "1 revision included"] } },
      { id: "ai", price: P(390, 449, 339, 1790),
        fr: { name: "Film IA", for: "45–60 s à partir de photos · 72 h", items: ["Mouvements de caméra générés", "Le bien n'est jamais modifié", "Mention IA conforme"] },
        en: { name: "AI Film", for: "45–60 s from photos · 72 h", items: ["Generated camera moves", "The property is never altered", "Compliant AI disclosure"] } },
      { id: "prestige", price: P(690, 790, 590, 2990),
        fr: { name: "Film Prestige", for: "2–3 min + 3 reels · 5 jours", items: ["Drone, sound design", "Sous-titres FR/EN", "2 modifications incluses"] },
        en: { name: "Prestige Film", for: "2–3 min + 3 reels · 5 days", items: ["Drone, sound design", "FR/EN subtitles", "2 revisions included"] } }
    ],
    unitMore: [
      { fr: "Montage drone", en: "Drone edit", price: P(190, 219, 169, 850) },
      { fr: "Visite montée", en: "Edited walkthrough", price: P(240, 279, 209, 1090) },
      { fr: "Pack Publicité (3 formats)", en: "Ad Pack (3 formats)", price: P(390, 449, 339, 1790) },
      { fr: "Film de présentation d'agence", en: "Agency brand film", price: P(1490, 1690, 1290, 6490) },
      { fr: "Collection Prestige (biens > 3 M€)", en: "Prestige Collection (listings above 3M)", price: P(1490, 1690, 1290, 6490) }
    ],
    packs: [
      { id: "launch", price: P(490, 549, 429, 2190), featured: true,
        fr: { name: "Lancement de mandat", for: "Un bien, tous les formats", items: ["1 Film Signature", "3 reels déclinés du même bien", "Idéal pour un nouveau mandat"] },
        en: { name: "Listing Launch", for: "One listing, every format", items: ["1 Signature Film", "3 reels cut from the same listing", "Ideal for a new listing"] } },
      { id: "pack5reels", price: P(640, 729, 559, 2790),
        fr: { name: "Pack 5 Reels", for: "Valable 6 mois", items: ["5 Reels Signature", "−14 % vs l'unité", "Sans engagement"] },
        en: { name: "5-Reel Pack", for: "Valid 6 months", items: ["5 Signature Reels", "−14% vs one-off", "No commitment"] } },
      { id: "pack5films", price: P(1250, 1429, 1090, 5390),
        fr: { name: "Pack 5 Films", for: "Valable 6 mois", items: ["5 Films Signature avec reel", "−14 % vs l'unité", "Sans engagement"] },
        en: { name: "5-Film Pack", for: "Valid 6 months", items: ["5 Signature Films with reel", "−14% vs one-off", "No commitment"] } }
    ],
    wl: [
      { id: "wl_standard", price: P(119, 129, 99, 520),
        fr: { name: "Montage Standard", for: "60–90 s + 9:16 · 48 h", items: ["Aucune mention ESTALIA", "À votre charte", "Vous facturez votre client librement"] },
        en: { name: "Standard Edit", for: "60–90 s + 9:16 · 48 h", items: ["No ESTALIA branding anywhere", "In your style", "You bill your client freely"] } },
      { id: "wl_studio", price: P(1890, 2090, 1650, 8290), per: true, featured: true,
        fr: { name: "Forfait Studio", for: "20 montages par mois", items: ["Soit 94,50 € le montage", "Livraison 48 h", "Reel marque blanche : 69 €"] },
        en: { name: "Studio Plan", for: "20 edits per month", items: ["Lowest per-edit price", "48-hour delivery", "White-label reels available"] } },
      { id: "wl_studioplus", price: P(4290, 4690, 3750, 18790), per: true, quote: true,
        fr: { name: "Forfait Studio+", for: "50 montages par mois", items: ["SLA écrit : 95 % à l'heure", "Montage Premium luxe : 199 €", "Interlocuteur dédié"] },
        en: { name: "Studio+ Plan", for: "50 edits per month", items: ["Written SLA: 95% on time", "Premium luxury edits available", "Dedicated contact"] } }
    ],
    net: [
      { id: "network", quote: true, priceText: { fr: "à partir de 4 900 € HT / mois", en: "from €4,900 / month" },
        fr: { name: "Réseaux et promoteurs", for: "Volume consolidé, plusieurs agences", items: ["21–50 vidéos/mois : −15 %", "51+ vidéos/mois : −25 %", "Charte par agence, facturation centralisée", "Pilote : 5 vidéos offertes pour 3 agences"] },
        en: { name: "Networks & developers", for: "Consolidated volume, multiple branches", items: ["21–50 videos/month: −15%", "51+ videos/month: −25%", "Style guide per branch, central billing", "Pilot: 5 free videos for 3 branches"] } }
    ]
  };

  window.ESTALIA_SERVICES = {
    fr: [
      ["Montage cinématique", "Vos rushes deviennent un film de 60 à 90 s, étalonné et rythmé."],
      ["Photos en vidéo", "Vos photos d'annonce prennent vie, sans aucun tournage."],
      ["Films IA", "Mouvements de caméra générés à partir de vos photos, bien non modifié, mention IA."],
      ["Reels Instagram & TikTok", "Formats verticaux pensés pour les réseaux, zones de sécurité respectées."],
      ["Montage drone", "Stabilisation, limites de parcelle, repères de localisation."],
      ["Visites montées", "Parcours pièce par pièce, noms des espaces, plan."],
      ["Publicités", "Trois accroches, trois formats, prêts pour vos campagnes."],
      ["Film d'agence", "Votre agence présentée avec vos propres images."],
      ["Marque blanche", "Pour photographes et vidéastes : vos couleurs, notre capacité."]
    ],
    en: [
      ["Cinematic editing", "Your footage becomes a graded, well-paced 60–90 s film."],
      ["Photos to video", "Your listing photos come to life — no shoot required."],
      ["AI films", "Camera moves generated from your photos; property untouched; AI disclosed."],
      ["Instagram & TikTok reels", "Vertical formats built for social, safe zones respected."],
      ["Drone editing", "Stabilisation, plot boundaries, location markers."],
      ["Edited walkthroughs", "Room-by-room tours, room names, floor plan."],
      ["Ads", "Three hooks, three formats, ready for your campaigns."],
      ["Agency film", "Your agency presented with your own footage."],
      ["White label", "For photographers and videographers: your brand, our capacity."]
    ]
  };

  window.ESTALIA_FAQ = {
    fr: [
      ["Faut-il organiser un tournage ?", "Non. Nous travaillons à partir de ce que vous avez déjà : photos de l'annonce, rushes, drone, visites 360. Si vous n'avez que des photos, nous proposons le Film IA ou le Reel à partir de photos."],
      ["Quels sont les délais ?", "48 h pour un reel, 72 h pour un Film Signature ou un Film IA, 5 jours ouvrés pour un Film Prestige, à réception des fichiers complets."],
      ["Combien de modifications sont incluses ?", "Une modification pour la plupart des formats, deux pour le Film Prestige, le film d'agence et la Collection Prestige. Une modification = une liste de corrections avec minutages."],
      ["À qui appartiennent les vidéos ?", "Après paiement, nous vous cédons les droits d'utilisation pour le monde entier, pendant 10 ans, pour promouvoir le bien et votre agence. La musique est sous licence commerciale."],
      ["Utilisez-vous l'intelligence artificielle ?", "Seulement quand vous l'autorisez, pour animer des photos réelles. Nous ne modifions jamais le bien (surface, vue, matériaux). Les séquences générées sont signalées, conformément aux règles de transparence en vigueur."],
      ["Qui réalise les montages ?", "Notre réseau de monteurs spécialisés, sélectionnés sur test, travaille selon notre charte. Chaque vidéo passe par notre contrôle qualité avant livraison. Vous n'avez qu'un seul interlocuteur."],
      ["Travaillez-vous à Dubaï ?", "Oui. Nous intégrons votre numéro de permis publicitaire ou votre QR code dans chaque vidéo. Le permis reste sous votre responsabilité."],
      ["Comment fonctionne l'abonnement ?", "Engagement initial de 3 mois, puis mensuel, résiliable avec 30 jours de préavis. Les crédits non utilisés sont reportables d'un mois."],
      ["Et si la vidéo ne me plaît pas ?", "Pour votre première commande : si, après la modification incluse, la vidéo ne correspond pas au brief, nous la refaisons ou nous vous remboursons."],
      ["Comment se passe la démo gratuite ?", "Vous nous envoyez le lien d'une annonce et votre accord. Nous réalisons un reel de 15 s, privé, avec un filigrane. Il n'est jamais publié."]
    ],
    en: [
      ["Do we need to organise a shoot?", "No. We work from what you already have: listing photos, footage, drone, 360 tours. If you only have photos, choose the AI Film or a photo-based Reel."],
      ["What's the turnaround?", "48 h for a reel, 72 h for a Signature or AI Film, 5 business days for a Prestige Film, once complete files are received."],
      ["How many revisions are included?", "One for most formats, two for the Prestige Film, Agency Film and Prestige Collection. A revision is one list of timestamped changes."],
      ["Who owns the videos?", "After payment we assign you usage rights worldwide for 10 years to promote the property and your agency. Music is commercially licensed."],
      ["Do you use AI?", "Only if you allow it, to animate real photos. We never alter the property (size, views, materials). Generated sequences are disclosed in line with applicable transparency rules."],
      ["Who edits the videos?", "Our network of specialist editors, selected through paid tests, working to our style guide. Every video goes through our quality check. You have one point of contact."],
      ["Do you work in Dubai?", "Yes. We place your advertising permit number or QR code in every video. The permit remains your responsibility."],
      ["How do plans work?", "3-month initial term, then monthly, cancel with 30 days' notice. Unused credits roll over one month."],
      ["What if I don't like the video?", "For your first order: if after the included revision the video doesn't match the brief, we redo it or refund you."],
      ["How does the free demo work?", "Send us a listing link and your permission. We make a private 15-second reel with a watermark. It's never published."]
    ]
  };

  window.ESTALIA_I18N = {
    en: {
      "skip": "Skip to content",
      "nav.services": "Services", "nav.work": "Demos", "nav.pricing": "Pricing", "nav.faq": "FAQ",
      "cta.demo": "Free demo",
      "hero.kicker": "Real estate film studio · France · Dubai · London",
      "hero.title": "Your images.<br>Our cinema.",
      "hero.lead": "We turn your listing photos and footage into luxury films and reels. No shoot. Delivered in 72 hours. One point of contact.",
      "hero.cta1": "Get a demo on my listing", "hero.cta2": "See pricing",
      "facts.1": "standard turnaround", "facts.2": "shoot needed", "facts.3": "titles & subtitles", "facts.4": "licensed music",
      "why.kicker": "Why",
      "why.title": "Sellers choose the agent who will present their home best.",
      "why.p1t": "Better-presented listings", "why.p1": "A film shows sellers exactly how their home will be presented — a strong argument at the valuation meeting.",
      "why.p2t": "A high-end agency image", "why.p2": "A consistent look on Instagram, the portals and your website, worthy of the homes you sell.",
      "why.p3t": "Zero management", "why.p3": "Send us the listing link. We handle editing, quality control, music and compliance.",
      "svc.kicker": "Services", "svc.title": "Everything each listing needs.",
      "how.kicker": "Process", "how.title": "Four steps, three minutes of your time.",
      "how.s1t": "You order", "how.s1": "Pay online or request a quote. You immediately receive the brief form.",
      "how.s2t": "You send your images", "how.s2": "Listing link, photos, footage or drone. Logo and agent details.",
      "how.s3t": "We edit and check", "how.s3": "Edited to our luxury style guide or yours. 15-point quality check before delivery.",
      "how.s4t": "You publish", "how.s4": "16:9 and 9:16 versions ready to post. One revision included.",
      "work.kicker": "Demos", "work.title": "The ESTALIA look.",
      "work.note": "Demo visuals made from generated or licensed images of fictional properties. These are not client projects. The best example is a demo on your own listing.",
      "work.c1": "Prestige Film — exterior opening", "work.c2": "9:16 Reel — pool", "work.c3": "Signature Film — living room",
      "work.c4": "Drone edit — estate", "work.c5": "AI Film — animated photos", "work.c6": "Edited walkthrough — apartment",
      "price.kicker": "Pricing", "price.title": "Clear prices, excluding tax.", "price.currency": "Currency",
      "tab.subs": "Plans", "tab.unit": "One-off", "tab.packs": "Packs", "tab.wl": "White label", "tab.net": "Networks",
      "price.note": "Prices exclude tax. VAT applied according to your country of establishment. Turnaround in business days from receipt of complete files.",
      "fo.kicker": "Founders programme · 20 places · until 31 March 2027",
      "fo.title": "Start with zero risk.",
      "fo.l1": "Free demo: a 15-second reel made from one of your listings, with your permission.",
      "fo.l2": "Listing Launch Pack at the Founders price for your first order.",
      "fo.l3": "First video redone or refunded if you don't like it.",
      "fo.l4": "Credited against your first month if you subscribe within 14 days.",
      "fo.l5": "Plan price locked for 12 months.",
      "fo.cta": "Request my demo", "fo.cta2": "Order the Founders pack",
      "form.kicker": "Get started", "form.title": "A demo on your listing within 24 hours.",
      "form.lead": "Share a listing link. We'll turn it into a free, private 15-second reel. You can also request a quote or place an order.",
      "form.book": "Prefer to talk directly?", "form.bookcta": "Book 15 minutes",
      "f.intent": "I would like", "f.i1": "A free demo on my listing", "f.i2": "To order a service", "f.i3": "A quote (network, developer, volume)", "f.i4": "To test white label (photographer / videographer)",
      "f.offer": "Package", "f.name": "Name", "f.company": "Agency / company", "f.email": "Work email", "f.phone": "Phone (optional)",
      "f.city": "City", "f.type": "You are", "f.t1": "Real estate agency", "f.t2": "Independent agent", "f.t3": "Developer", "f.t4": "Photographer / videographer", "f.t5": "Luxury rental manager",
      "f.listing": "Listing link", "f.volume": "New listings (or videos) per month", "f.msg": "Message (optional)",
      "f.perm": "I allow ESTALIA to use this listing's visuals to create a private, unpublished demo.",
      "f.submit": "Send", "f.privacy": "Your data is only used to answer your request. See our privacy policy.",
      "b.kicker": "Clients", "b.title": "Brief and file upload.",
      "b.lead": "After payment, fill in this form. The delivery clock starts when complete files are received.",
      "b.portal": "Client area: invoices and plan", "b.order": "Order number", "b.offer": "Package",
      "b.files": "Link to your files (Drive, Dropbox, WeTransfer)", "b.titles": "Titles and 3 key selling points",
      "b.card": "End card: agent, phone, website", "b.lang": "Title / subtitle language", "b.permit": "Permit no. / QR (Dubai)",
      "b.notes": "Mood, music, references, things to avoid",
      "b.rights": "I confirm I hold the rights to the files sent (photographer, seller, people shown).",
      "b.ai": "I allow AI animation of the photos (a discreet disclosure is added).",
      "b.portfolio": "ESTALIA may show the video in its portfolio after publication.",
      "b.submit": "Send brief",
      "faq.title": "Frequently asked questions.",
      "final.title": "Your next listing deserves a film.",
      "foot.tag": "Luxury real estate films and reels, no shoot.",
      "foot.legal": "Legal notice & terms", "foot.privacy": "Privacy",
      "foot.ai": "Some sequences may be AI-animated; they are then disclosed. We never alter the features of a property.",
      "plan.month": "/ month", "plan.ht": "excl. tax", "plan.order": "Order", "plan.subscribe": "Subscribe", "plan.quote": "Request a quote", "plan.reco": "Recommended",
      "status.sending": "Sending…", "status.ok": "Thank you — we'll get back to you within 24 business hours.", "status.err": "Sending failed. Please email us directly:", "status.invalid": "Please fill in the required fields."
    }
  };

  // Les textes FR sont ceux du HTML ; on les capture au chargement pour pouvoir revenir au français.
  window.ESTALIA_I18N.fr = {
    "plan.month": "/ mois", "plan.ht": "HT", "plan.order": "Commander", "plan.subscribe": "S'abonner", "plan.quote": "Demander un devis", "plan.reco": "Recommandé",
    "status.sending": "Envoi…", "status.ok": "Merci, nous revenons vers vous sous 24 h ouvrées.", "status.err": "L'envoi a échoué. Écrivez-nous directement :", "status.invalid": "Merci de remplir les champs obligatoires."
  };
})();
