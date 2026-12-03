# -*- coding: utf-8 -*-
"""Génère la base des 50 prospects (CSV) et les 50 messages personnalisés (Markdown).
Toutes les données proviennent de recherches web publiques du 03/12/2026 (sources dans le CSV).
Rien n'est inventé : 'non trouvé' = information non publiée dans les sources consultées."""
import csv

# (id, agence, pays, ville/zone, site, decideur, titre, prenom, contact_public, hook, pourquoi, canal, score, alerte, sources)
P = [
(1,"The Brokerage","Émirats arabes unis","Dubaï (Barsha Heights)","non confirmé","Craig Salmons (à vérifier)","Co-fondateur (source tierce)","","Tél. +971 4 425 0600 (Prospeo, à vérifier) ; formulaire Property Finder",
 "your positioning as a boutique, people-first firm since 2014 and your villa listings in Dubai Hills Estate",
 "Boutique positionnée sur la discrétion, stock de villas : un film par villa renforce le positionnement haut de gamme face aux grands réseaux.","Email/LinkedIn",62,"Nom du fondateur issu d'un agrégateur : vérifier sur LinkedIn",
 "https://www.propertyfinder.ae/en/broker/the-brokerage-1495 ; https://prospeo.io/c/the-brokerage"),
(2,"Société Real Estate","Émirats arabes unis","Dubaï (Oasis Mall, Sheikh Zayed Rd)","societerealestate.ae (domaine de l'e-mail)","Co-fondateurs (non nommés)","Co-founders","","info@societerealestate.ae (annonce Property Finder) ; RERA ORN 25717",
 "your villa at The Parkway, Dubai Hills Estate, listed at AED 56,000,000",
 "Boutique luxe créée en 2021 ; annonce à 56 M AED : un film dédié est proportionné à l'enjeu du mandat.","Email",78,"",
 "https://www.propertyfinder.ae/en/plp/buy/villa-for-sale-dubai-dubai-hills-estate-the-parkway-at-dubai-hills-15703580 ; https://www.propertyfinder.ae/en/broker/societe-real-estate-4525"),
(3,"The Luxury Address Real Estate","Émirats arabes unis","Dubaï (Palm Jumeirah)","non confirmé","Yasin Valimulla","Founder & CEO","Yasin","Profil agent Property Finder / Luxhabitat (bouton contact)",
 "The Luxury Address's focus on beachfront communities and branded residences on Palm Jumeirah",
 "Boutique sur Palm Jumeirah, biens front de mer : marché où la vidéo verticale est le format attendu par les acheteurs internationaux.","LinkedIn + email",80,"",
 "https://www.luxhabitat.ae/real-estate-agents/yasin-valimulla/ ; https://www.propertyfinder.ae/en/agent/yasin-valimulla-246808"),
(4,"Agnieszka Gomoluch Real Estate","Émirats arabes unis","Dubaï","non trouvé","Agnieszka Gomoluch","Managing Director (fondatrice)","Agnieszka","Profil Property Finder (répond « en 5 minutes ») ; BRN 49351",
 "your listings at Sadaf 7 (JBR) and AURA by Grovy (JVC)",
 "Boutique fondée par sa dirigeante, volume d'appartements : reels courts à faible coût unitaire, bon candidat abonnement Essentiel.","Property Finder / LinkedIn",58,"Ticket moyen plus bas (0,8–2 M AED) ; deux profils PF avec agences différentes",
 "https://www.propertyfinder.ae/en/broker/agnieszka-gomoluch-real-estate-l-l-c-12620 ; https://www.propertyfinder.ae/en/agent/agnieszka-gomoluch-331545"),
(5,"My Island Real Estate","Émirats arabes unis","Dubaï (Palm Jumeirah)","non trouvé","General Manager (non nommé, néerlandais)","General Manager","","Profil Property Finder",
 "your independence since 2001 and the escrow set-up through a Dubai law firm",
 "Agence indépendante depuis 2001, sans développeur exclusif : se différencier par la présentation des biens plutôt que par l'accès au neuf.","Property Finder / téléphone",55,"Décideur non nommé",
 "https://www.propertyfinder.ae/en/broker/my-island-real-estate-1261"),
(6,"Nami Haus Real Estate","Émirats arabes unis","Dubaï (Binghatti Azure, bureau 220)","non trouvé","Aida Akhmedova","Managing Director","Aida","Profil Property Finder",
 "your units at Palm Beach Towers 3 and The Edit at d3",
 "Boutique jeune (2020+) : besoin de contenu régulier pour exister face aux grandes agences.","LinkedIn + Property Finder",60,"",
 "https://www.propertyfinder.ae/en/broker/nami-haus-real-estate-l-l-c-12740 ; https://www.propertyfinder.ae/en/agent/aida-akhmedova-335037"),
(7,"Luxe Haven Real Estate","Émirats arabes unis","Dubaï (Marina Plaza, bureau 1404)","non trouvé","Adeel Malik","Managing Director (fondateur 2021, ex-Espace)","Adeel","Profil Property Finder / Luxhabitat",
 "the six-bedroom villa in Emirates Hills Sector R listed at AED 90,000,000",
 "126 annonces actives et des villas à 90 M AED : volume + ticket = candidat abonnement Signature/Prestige.","LinkedIn + email",84,"",
 "https://www.propertyfinder.ae/en/broker/luxe-haven-real-estate-4878 ; https://emirates.estate/companies/luxe-haven/"),
(8,"The Property Boutique (TPB)","Émirats arabes unis","Dubaï","non trouvé","Fondateurs (non nommés)","Founders","","Profil Property Finder",
 "your promise of a single point of contact and a founding team who were Dubai buyers and renters themselves",
 "Positionnement « expérience client » : la vidéo prolonge cette promesse auprès des acheteurs à distance.","Property Finder",50,"Décideur non nommé",
 "https://www.propertyfinder.ae/en/broker/tpb-real-estate-l-l-c-v2-180931"),
(9,"Luxury Living Real Estate","Émirats arabes unis","Dubaï (Palm Jumeirah)","non trouvé","Ly Nguyen","Founder & Director (BRN 47089)","Ly","Profil Property Finder",
 "your penthouse listings at Raffles The Palm",
 "Penthouses Palm Jumeirah = acheteurs internationaux qui visitent à distance : la vidéo raccourcit la décision.","LinkedIn + Property Finder",72,"",
 "https://propertyfinder.ae/en/agent/ly-nguyen-198218"),
(10,"K Estates","Émirats arabes unis","Dubaï Hills Estate (Park Heights Square 1, bureau 402)","non trouvé","Khaled El Sherif","Founder & CEO","Khaled","Profil Property Finder (répond « en 5 minutes »)",
 "K Estates' Rising Star of the Year 2024 award from Property Finder",
 "Agence en forte croissance, récompensée : besoin de capacité de production sans recruter.","LinkedIn + email",76,"",
 "https://www.propertyfinder.ae/en/broker/k-estates-5530 ; https://gulfnews.com/business/property/k-estates-receives-rising-star-of-the-year-2024-award-from-property-finder-1.1733725803080"),
(11,"Russell Simpson","Royaume-Uni","Londres (Chelsea, 151A Sydney Street SW3 6NT)","russellsimpson.co.uk","Bertie Russell","Managing Director","Bertie","Tél. 020 7225 0277 (Prospeo) / 020 8115 5513 (Zoopla) — à vérifier",
 "Russell Simpson's growth from Chelsea (1979) to Kensington & Notting Hill, Mayfair & Marylebone and Fulham",
 "Agence familiale en expansion multi-bureaux : homogénéiser la présentation vidéo de tous les bureaux.","Email (PECR B2B)",74,"",
 "https://primeresi.com/the-industry-is-changing-dramatically-russell-simpsons-bertie-russell-on-growing-the-family-business-the-future-of-prime-agency/ ; https://www.getagent.co.uk/branch/russell-simpson-chelsea-sw3/6723"),
(12,"McDowell Properties","Royaume-Uni","Londres (Chelsea, Kensington, Knightsbridge, Belgravia)","non confirmé","Charles McDowell","Fondateur (2002)","Charles","Non publié dans les sources — via site / LinkedIn",
 "your recent PrimeResi interview on London's off-market mansions",
 "Spécialiste de l'off-market : vidéos privées (non publiées) envoyées aux acheteurs qualifiés, format discret.","LinkedIn",64,"Contact direct non trouvé",
 "https://primeresi.com/charles-mcdowell-on-off-market-mansions-the-rebirth-of-the-trusted-advisor ; https://spears500.com/adviser/4370/charles-mcdowell"),
(13,"Wilfords London","Royaume-Uni","Londres (Kensington, Holland Street)","wilfords.com","Geoff Wilford","Co-fondateur (2011, ex-Foxtons)","Geoff","kensington@wilfords.com ; info@wilfords.com ; +44 20 7361 0400",
 "your line 'a deliberately different estate agency'",
 "Positionnement « différent » revendiqué : la vidéo cinématique est une preuve visible de cette différence.","Email (PECR B2B)",82,"",
 "https://www.wilfords.com/central-london-estate-agents/ ; https://www.wilfords.com/offices/holland-street-kensington ; https://primeresi.com/company/wilfords/"),
(14,"London House","Royaume-Uni","Londres (Marylebone)","londonhouse.co.uk","Alex Bourne & Richard Douglas","Co-fondateurs (ex-directeurs Beauchamp Estates)","Alex","alex@londonhouse.co.uk ; richard@londonhouse.co.uk (iPropertyMedia)",
 "your ambition, as you told PrimeResi, to build the best independent boutique agency in PCL",
 "Super-prime boutique : chaque mandat justifie un film.","Email (PECR B2B)",40,"ALERTE : Endole indique London House U.K Ltd en liquidation — vérifier Companies House AVANT tout contact",
 "https://primeresi.com/we-have-always-wanted-to-create-the-best-independent-boutique-agency-in-pcl-primeresi-meets-alex-bourne-richard-douglas-of-london-house ; https://open.endole.co.uk/insight/brand/359568-london-house"),
(15,"House Collective","Royaume-Uni","Londres (Primrose Hill, 31 Oval Road NW1 7EA ; Notting Hill)","housecollective.com","Jonathan Brandling-Harris","Fondateur (2018)","Jonathan","+44 20 7099 6699 (e-mail masqué sur le site)",
 "the opening of your West London office — 'From Primrose to Portobello'",
 "Ouverture d'un nouveau bureau : besoin de visibilité locale rapide, la vidéo de biens est le contenu le plus partagé.","Email (PECR B2B)",78,"",
 "https://thenegotiator.co.uk/news/house-collective-opens-in-west-london/ ; https://housecollective.com"),
(16,"Dolan Property","Espagne","Marbella (Golden Mile, Parque La Carolina local 8)","dolanproperty.es","Michael Dolan","Founder & CEO","Michael","Formulaire du site / « Ask agent » sur annonces",
 "your four-bedroom Golden Mile villa with private pool listed at €2,450,000",
 "Spécialiste Golden Mile depuis 2009, boutique : film par villa = argument pour gagner les mandats face aux réseaux.","Téléphone / LinkedIn (LSSI)",76,"Espagne : e-mail commercial non sollicité soumis à consentement (LSSI art. 21) — premier contact par téléphone/LinkedIn",
 "https://dolanproperty.es/ ; https://www.dolanproperty.es/about"),
(17,"Cilo Marbella","Espagne","Marbella (Avda Ricardo Soriano 72) & Londres","cilomarbella.com","Jason Higgs","Co-fondateur / directeur (ex-affiliate director Sotheby's)","Jason","info@cilomarbella.com ; +34 952 768 331",
 "Cilo's dual Marbella–London set-up serving international buyers",
 "Clientèle internationale qui achète à distance depuis Londres : la vidéo remplace la première visite.","Téléphone / LinkedIn (LSSI)",80,"Sources de 2017 à 2024 : vérifier les rôles actuels",
 "https://elitetraveler.com/property/cilo-marbella-the-pinnacle-of-luxury-living-in-spain ; https://www.rismedia.com/2017/09/24/cilo-marbella-luxury-living-costa-del-sol"),
(18,"Diana Morales Properties (Knight Frank associate)","Espagne","Marbella, Benahavís, Estepona","dmproperties.com","Mariano Beristain","Managing Director & Partner (2025)","Mariano","+34 952 765 138 (standard) ; formulaire",
 "your appointment as Managing Director and the new property styling department",
 "Ont créé un service de home staging : la vidéo est l'étape suivante logique pour valoriser ce travail.","Téléphone / LinkedIn (LSSI)",74,"",
 "https://www.dmproperties.com/45820-new-managing-director-partner ; https://dmproperties.com/887-diana-morales-properties-creates-a-property-styling-department"),
(19,"Nevado Realty","Espagne","Marbella (centre & Golden Mile)","non confirmé","Ginés García","Owner & CEO","Ginés","Non trouvé",
 "Nevado's focus on Marbella centre and the Golden Mile",
 "Boutique locale centrée sur deux zones premium : contenu vidéo régulier pour dominer ces zones.","Téléphone / LinkedIn (LSSI)",52,"Site et contact non confirmés",
 "https://andalucia.com/marbella/property/real-estate-agents?page=2"),
(20,"Pure Living Properties","Espagne","Marbella (Golden Mile, Sierra Blanca)","purelivingproperties.com","Javier Nieto","CEO","Javier","info@purelivingproperties.com ; +34 952 868 945",
 "the six-bedroom Sierra Blanca villa (ref. PLP05078) listed at €9,875,000",
 "Publient leur propre magazine « Pure Life » : culture du contenu, et biens à ~10 M€.","Téléphone / LinkedIn (LSSI)",84,"",
 "https://malagamls.com/forsale/sierra-blanca/villa/195-PLP05078 ; https://theolivepress.es/spain-news/2022/06/17/pure-living-offers-a-first-class-service-to-buyers-and-sellers-in-marbella-on-spains-costa-del-sol"),
(21,"Kristina Szekely International Realty","Espagne","Marbella (Puerto Banús, C/ Ribera 39G)","ksmarbella.com (annuaire)","Kristina Szekely","Fondatrice","Kristina","+34 952 81 40 40 (annuaire, à vérifier)",
 "the Marbesa villa, ref. KSSIR-27861P",
 "Agence historique haut de gamme : capacité de montage additionnelle, marque blanche.","Téléphone (LSSI)",56,"Affiliée Sotheby's : possible équipe vidéo interne",
 "https://www.malagamls.com/tillsalu/marbesa/villa/504-KSSIR-27861P ; https://www.theolivepress.es/spain-news/2022/08/13/leading-from-the-front-kristina-szekely-at-the-helm-of-the-new-marbella"),
(22,"Equus Mallorca by Alex & Britt Jolig","Espagne","Palma (Carrer de la Corderia 9) & Ibiza","non trouvé","Alex Jolig","Managing Director & Co-Founder (API 01523)","Alex","Non publié dans les sources (annuaire mallorca.com)",
 "Equus's boutique portfolio of villas and fincas across Mallorca and Ibiza",
 "Boutique sur deux îles : vidéo = vitrine pour acheteurs allemands/nordiques à distance.","Téléphone / LinkedIn (LSSI)",62,"",
 "https://www.mallorca.com/en/directory/business/equus-mallorca-by-alex-britt-jolig-luxury-real-estate-die-joligs-sl-palma"),
(23,"Balearic Properties (Savills associate)","Espagne","Majorque (Pollensa, El Toro…)","balearic-properties.com","Toni Fuster","Founder & CEO (avec Iris Grünewald)","Toni","Bureau Pollensa +34 971 53 29 84",
 "your four-bedroom El Toro listing at €9,850,000",
 "Biens à ~10 M€ et réseau Savills : besoin de volume de montage homogène.","Téléphone / LinkedIn (LSSI)",66,"Associé Savills : vérifier s'ils ont déjà un prestataire vidéo",
 "https://www.balearic-properties.com/about-us ; https://www.rightmove.co.uk/properties/172711073"),
(24,"Mallorca Luxury Estates","Espagne","Majorque","non trouvé","Dennis Heer","Fondateur (1995)","Dennis","Non publié dans les sources",
 "your 30 years on the Mallorca market since 1995",
 "Agence établie : rafraîchir la présentation des biens vers des formats sociaux.","Téléphone / LinkedIn (LSSI)",50,"Contact non trouvé",
 "https://www.mallorca.com/en/directory/business/mallorca-luxury-estates-i-dennis-heer-mallorca"),
(25,"Loop Estates Mallorca","Espagne","Majorque","non trouvé","Nils & Lars (noms non publiés)","Fondateurs","Nils","Non publié",
 "your off-market listings that aren't published anywhere else",
 "Off-market : vidéos privées envoyées individuellement aux acheteurs, sans publication.","LinkedIn / Instagram",48,"Noms et contact incomplets",
 "https://www.mallorca.com/en/directory/business/loop-estates-mallorca-sl-mallorca"),
(26,"Rasten Projects","Espagne","Majorque (Palmanova, C/ Còrdova 5)","non confirmé","André Rasten","Co-Founder & Managing Partner (avec Timo Rasten)","André","Formulaire Kyero",
 "your 'Real Estate Scouts' approach in the south-west of Mallorca",
 "Entreprise familiale 25+ ans, concept original : la vidéo prolonge leur différenciation.","Téléphone / LinkedIn (LSSI)",64,"",
 "https://www.kyero.com/en/spain/estate-agents/profile/rasten-projects-a25791"),
(27,"Mallorca Site","Espagne","Santa Ponsa","mallorcasite.com","Non nommé","Direction","","+34 971 712 165",
 "your 20+ years as boutique advisors in Mallorca since 2004",
 "Boutique établie : formats vidéo courts pour les portails internationaux.","Téléphone (LSSI)",50,"Décideur non nommé",
 "https://www.rightmove.co.uk/estate-agents/agent/Mallorca-Site-SL/Baleares-188924.html"),
(28,"Living Blue Mallorca","Espagne","Alaró, Santa Maria del Camí, Palma","livingblue-mallorca.com","Mandy Fletling","Co-fondatrice (2012, avec Claudio Martínez)","Mandy","info@livingblue-mallorca.com ; +34 971 510 609",
 "your 2025 Mallorca market year-in-review",
 "Plusieurs bureaux (Alaró, Santa Maria, Palma) : volume suffisant pour un abonnement mensuel.","Téléphone / LinkedIn (LSSI)",72,"",
 "https://www.majorcadailybulletin.com/mallorca-best-addresses/news-4/2026/07/31/144519/living-blue-mallorca-building-business-with-heart-one-home-time.html"),
(29,"Ibiza Agents Real Estate","Espagne","Ibiza (ville)","ibizaagents.com","Non nommé (agents : Maximiliano Martinez, Inma Blake)","—","","Formulaire du site",
 "your Cala Conta villa listed at €5,150,000",
 "Ventes + location saisonnière : une vidéo sert deux fois (vente et location).","Téléphone / Instagram (LSSI)",58,"Décideur non nommé",
 "https://www.thinkspain.com/spain-listings/o19700 ; https://www.jamesedition.com/offices/real_estate/ibiza-agents-real-estate-102761"),
(30,"Smart Estates Ibiza","Espagne","Ibiza (Talamanca, Cap Martinet)","non confirmé","Diego, Alessandro & Tim","Associés","Diego","Formulaire Kyero",
 "your listings around Talamanca and Cap Martinet",
 "Petite équipe de 3 associés : externaliser la vidéo plutôt que recruter.","Instagram / téléphone (LSSI)",56,"",
 "https://www.kyero.com/en/spain/estate-agents/profile/smart-estates-international-a18958"),
(31,"Ibiza Sales","Espagne","Ibiza","via about.me","Vesna Richardson","Fondatrice (2000, ex-prime London)","Vesna","Lien site depuis about.me",
 "your background in prime central London before founding Ibiza Sales in 2000",
 "Connaît les standards de présentation londoniens : sensible au niveau « prime ».","LinkedIn",56,"",
 "https://about.me/ibizasalesrealestate"),
(32,"Parkview Real Estate","Portugal","Algarve","non trouvé","Lee Figueiredo","Founder & Director (2007)","Lee","Formulaire JamesEdition",
 "Parkview's choice to stay an independent boutique focused on personal service rather than volume",
 "Boutique indépendante : la vidéo = service personnalisé visible pour les vendeurs.","Email (B2B, opt-out)",66,"",
 "https://www.jamesedition.com/agents/lee-figueiredo-2838913 ; https://www.jamesedition.com/offices/real_estate/parkview-170363"),
(33,"ONE Select Properties","Portugal","Quinta do Lago (Quinta Shopping, loja 12)","oneselectproperties.com","José Carvalho","Company Founder & Director","José","info@oneselectproperties.com ; +351 289 143 940 ; WhatsApp +351 916 358 887",
 "your Quinta do Lago portfolio, run from your office at Quinta Shopping",
 "Biens QdL / Vale do Lobo pour acheteurs britanniques : vidéo indispensable pour vendre à distance.","Email (B2B, opt-out)",80,"",
 "https://www.theportugalnews.com/news/one-select-properties-for-your-property-needs/50524 ; https://issuu.com/oneselectproperties/docs/borchura_one_2024_-_content"),
(34,"Authentic Emerald Real Estate","Portugal","Quinta do Lago (Buganvilia Plaza)","non confirmé","Roshni Matharu","CEO","Roshni","Formulaire Rightmove",
 "your Quinta do Lago positioning",
 "Positionnement luxe QdL, clientèle UK : formats Rightmove/Instagram.","Formulaire / LinkedIn",58,"",
 "https://www.rightmove.co.uk/estate-agents/agent/Authentic-Emerald-Real-Estate/Almancil-295964.html"),
(35,"ORIA Real Estate Advisors","Portugal","Lisbonne (Av. da Liberdade 245, 9E)","oriaadvisors.com","Joana Branquinho","CEO & Founder","Joana","joana.branquinho@oriaadvisors.com (LeadingRE) ; info@oriaadvisors.com ; 911 122 060",
 "ORIA's membership of LeadingRE and Luxury Portfolio",
 "Réseau Luxury Portfolio = exigences de présentation élevées ; boutique jeune (2023).","Email (B2B, opt-out)",82,"",
 "https://www.leadingre.com/en/members/oria-real-estate-advisors- ; https://www.luxuryportfolio.com/brokers/oria-advisors"),
(36,"Bellerive Properties","Suisse","Genève / Vaud","non confirmé","Anne-Sophie Zeller","Fondatrice","Anne-Sophie","Formulaire Expat.com / ImmoScout24",
 "your six-room villa in Vésenaz",
 "Boutique fondatrice, FR/EN : un seul interlocuteur francophone, argument fort pour ESTALIA.","Téléphone / LinkedIn",64,"Suisse : e-mail de masse soumis à consentement (LCD) — message individuel uniquement",
 "https://www.expat.com/en/business/143847_bellerive-properties.html ; https://www.immobilier.ch/en/agency/bellerive-properties-1691/buy/all/geneva/vesenaz/spacious-and-bright-villa-vesenaz-1485866"),
(37,"Lake Fields","Suisse","Genève (Cologny, Collonge-Bellerive, Vésenaz)","lakefields.ch","Non nommé (agent : Jimmy Marciano)","—","","Formulaire du site",
 "your focus on lakeside homes in Cologny, Collonge-Bellerive and Vésenaz",
 "Biens « pieds dans l'eau » : le drone + film est le format naturel.","Téléphone / LinkedIn",54,"Décideur non nommé",
 "https://www.jamesedition.com/offices/real_estate/lake-fields-767461"),
(38,"Bene Habitare di Francesco Ugoni","Italie","Côme (via Volta 62)","non confirmé","Francesco Ugoni","Fondateur","Francesco","Formulaire JamesEdition / LuxuryEstate",
 "your sales of Villa Passalacqua in Moltrasio and Villa La Punta in Laglio",
 "Villas historiques du lac de Côme : le film raconte l'histoire du lieu, format adapté aux biens patrimoniaux.","Téléphone / LinkedIn",68,"Italie : e-mail commercial soumis à consentement — premier contact téléphone/LinkedIn",
 "https://www.jamesedition.com/offices/real_estate/bene-habitare-di-francesco-ugoni-488539"),
(39,"Lakeside Real Estate","Italie","Lac de Côme (Argegno, Piazza Roma 4)","non confirmé","Sara Zanotta","Founder & Managing Director","Sara","sara@lakesideimmobiliare.com ; +39 366 978 6392 (article JamesEdition)",
 "your JamesEdition interview on what international buyers want in 2025",
 "Clientèle internationale explicitement ciblée : vidéo = premier contact avec le bien.","Téléphone / LinkedIn",78,"",
 "https://www.jamesedition.com/stories/?p=51597"),
(40,"Property At Lake Como (Marco Badalla)","Italie","Lac de Côme","non confirmé","Marco Badalla","Fondateur de la marque","Marco","Page broker Luxury Portfolio",
 "your Luxury Portfolio membership",
 "Membre Luxury Portfolio : standards de présentation élevés.","LinkedIn",52,"Contact non trouvé",
 "https://www.luxuryportfolio.com/fr/luxury-homes-for-sale/broker/marco-badalla-property-at-lake-como"),
(41,"DesSire Greece","Grèce","Grèce (Halkidiki, îles, Riviera athénienne)","non confirmé","Dessi Dimova","Fondatrice","Dessi","Formulaire JamesEdition",
 "Villa Marelia and Villa Sylvara in Kassandra",
 "Villas + investissements hôteliers : la vidéo sert aussi la mise en location.","LinkedIn",62,"Grèce : e-mail commercial soumis à consentement",
 "https://www.jamesedition.com/agents/dessi-dimova-2437336 ; https://www.jamesedition.com/real_estate/kassandra-greece/villa-marelia-18693835"),
(42,"Greek Exclusive Properties","Grèce","Mykonos, Santorin, Riviera athénienne","greekexclusiveproperties.com","Kostas Taralas","Owner & Founder","Kostas","info@greekexclusiveproperties.com",
 "your portfolio of seafront villas across Mykonos, Santorini and the Athens Riviera",
 "Catalogue étendu sur trois destinations : volume récurrent = abonnement.","LinkedIn / téléphone",66,"",
 "https://www.greekexclusiveproperties.com/about/"),
(43,"Luxe Living Realty","États-Unis","Miami Beach (1680 Michigan Ave, Suite 100)","dorapuig.com","Dora Puig","Founder & Principal Broker","Dora","dora@dorapuig.com ; 305.613.2118 (Master Brokers Forum, source ancienne)",
 "your property lounges in Miami Beach, South of Fifth and Fisher Island",
 "Lieux physiques de présentation : écrans + réseaux = besoin constant de films.","Email (CAN-SPAM)",76,"",
 "https://masterbrokersforum.com/mbf-miami-chapter-members/dora-puig.htm ; https://therealdeal.com/miami/2023/11/08/dora-puig-to-open-fisher-island-brokerage-office"),
(44,"Luxury Living International","États-Unis","Miami & Chicago","luxurylivinginternational.io","Kristine Farra","Founder & CEO","Kristine","press@luxurylivinginternational.io ; (305) 889-8400",
 "your expansion from Chicago into the South Florida market",
 "Expansion sur un nouveau marché : contenu vidéo pour se faire connaître vite.","Email (CAN-SPAM)",70,"Seule adresse publiée = presse",
 "https://tampafp.com/?p=264455 ; https://southfloridaagentmagazine.com/whos-who-2025/kristine-farra/"),
(45,"Premier Estate Properties","États-Unis","Floride (Fort Lauderdale, Las Olas)","premierestateproperties.com","Joseph Liguori","Co-fondateur (1993)","Joseph","866.281.3884 ; formulaire",
 "your Premier MarkeTrac Minute series",
 "Produisent déjà du contenu vidéo et ne vendent que du 1 M$+ : besoin de capacité, pas de conviction.","Email (CAN-SPAM)",74,"Probable prestataire existant : vendre la capacité / marque blanche",
 "https://premierestateproperties.com/?p=106551 ; https://www.leadingre.com/members/premier-estate-properties-inc"),
(46,"Mayfair Property Group","Afrique du Sud","Le Cap (Soho on Strand, 128 Strand St)","non confirmé","George Norris","Fondateur","George","Profil Private Property",
 "your Atlantic Seaboard focus",
 "Atlantic Seaboard = acheteurs européens à distance.","LinkedIn (POPIA : une seule demande de consentement)",58,"",
 "https://www.privateproperty.co.za/estate-agency/mayfair-property-group/7865"),
(47,"Hardie Property","Afrique du Sud","Le Cap (Constantia → Atlantic Seaboard)","hardieproperty.com","Richard Hardie","Fondateur (2020)","Richard","richard@hardieproperty.com ; +27 76 252 7254 (article sponsorisé) ; Instagram @hardieproperty",
 "your boutique lifestyle development in Fresnaye",
 "Expansion récente (Constantia → Atlantic Seaboard) et lancement d'un développement : besoin de contenu pour vendre sur plan.","Email (demande de consentement POPIA)",72,"",
 "https://property24.com/articles/hardie-property-launches-a-boutique-lifestyle-development-in-fresnaye/31358 ; https://www.property24.com/articles/dear-cape-town-hardie-property-has-you-covered-from-constantia-to-the-atlantic-seaboard-sunsets/32436"),
(48,"Prestige Property Bali","Indonésie","Bali (Uluwatu, Bingin, Ungasan, Canggu)","prestigepropertybali.com","Giuseppe Coluccelli","CEO & Founder (2022)","Giuseppe","contact@prestigepropertybali.com ; WhatsApp +62 823-2255-4909",
 "your clifftop ocean-view villas in Uluwatu and Bingin",
 "Acheteurs 100 % étrangers et à distance : la vidéo est souvent le seul « premier passage ».","Email + WhatsApp",74,"Fondateur italien : message possible en italien",
 "https://prestigepropertybali.com/about-prestige-property-bali"),
(49,"Bali Exception","Indonésie","Bali (Umalas)","baliexception.com","Non nommé (fondée en 2013)","—","","salesadmin@baliexception.com (ancienne fiche, à vérifier)",
 "your five-bedroom freehold villa in Umalas (BE-1050)",
 "Catalogue étendu sur plusieurs zones de Bali : volume de reels.","Email + WhatsApp",62,"",
 "https://baliexception.com/properties/for-sale/villa/freehold/umalas/exquisite-5-bedroom-villa-for-sale-freehold-in-umalas-bali-be-1050"),
(50,"Bali Home Immo","Indonésie","Bali (Canggu, Uluwatu, Ubud)","bali-home-immo.com","Non nommé","—","","Formulaire / bureau Jalan Pantai Berawa 18, Canggu",
 "your three offices in Canggu, Uluwatu and Ubud",
 "Multi-bureaux, vente + location : volume élevé de reels courts.","Formulaire / WhatsApp",56,"Décideur non nommé",
 "https://bali-home-immo.com/contact"),
]

assert len(P) == 50, len(P)

with open("01-prospects-50.csv", "w", newline="", encoding="utf-8") as f:
    w = csv.writer(f)
    w.writerow(["#","Agence","Pays","Ville / zone","Site","Décideur","Fonction","Contact public (tel que publié)","Élément de personnalisation","Pourquoi ils ont besoin de nous","Canal 1er contact","Score /100","Alerte / à vérifier","Vidéo actuelle (à constater)","Statut","Sources"])
    for p in sorted(P, key=lambda x: -x[12]):
        w.writerow([p[0],p[1],p[2],p[3],p[4],p[5],p[6],p[8],p[9],p[10],p[11],p[12],p[13],"à vérifier (site + Instagram)","À contacter",p[14]])

def msg(p):
    first = p[7] or "there"
    hook = p[9]
    return f"""**Subject:** {p[1]} — a 15-second reel, on us?

Hi {first},

I came across {hook}.

I run ESTALIA, a small studio that turns existing listing photos into short cinematic reels — no shoot, nothing for your team to organise.

Would you like me to turn one of your current listings into a 15-second vertical reel, free, within 48 hours? You pick the listing. It stays private: you decide whether it is ever posted.

A simple "yes + listing link" is enough.

[Your name] — ESTALIA
[website] · [phone]
If you'd rather not hear from me again, just reply "no" and I won't follow up."""

with open("02-messages-personnalises.md", "w", encoding="utf-8") as f:
    f.write("# 50 messages de prospection personnalisés (EN)\n\n")
    f.write("> **Statut : prêts à envoyer, NON envoyés.** Aucun contact n'a été pris. Avant envoi : (1) vérifier le contact et le décideur (colonne « Alerte »), (2) ouvrir le site et l'Instagram de l'agence, constater s'ils publient déjà des vidéos, et ajuster la 1re phrase si besoin, (3) respecter le canal indiqué (Espagne, Italie, Grèce, Suisse : pas d'e-mail commercial à froid → appel ou LinkedIn avec le même texte, raccourci).\n\n")
    f.write("Règle d'écriture : on ne prétend jamais avoir constaté un manque de vidéo. On cite un élément public réel (bien, actualité, positionnement) et on propose un test gratuit **sur autorisation**.\n\n")
    f.write("Version LinkedIn / appel (≤ 300 caractères) : *« Hi {first}, I saw {hook}. I turn listing photos into 15-second cinematic reels, no shoot. Could I make one for one of your listings, free and private, so you can judge? »*\n\n---\n\n")
    for p in sorted(P, key=lambda x: -x[12]):
        f.write(f"## {p[0]}. {p[1]} — {p[3]} (score {p[12]})\n\n")
        f.write(f"- **À :** {p[5]} — {p[6]}\n- **Canal :** {p[11]}\n- **Contact :** {p[8]}\n")
        if p[13]:
            f.write(f"- **⚠ Avant envoi :** {p[13]}\n")
        f.write(f"- **Sources :** {p[14]}\n\n")
        f.write(msg(p) + "\n\n")
        short = f"Hi {p[7] or 'there'}, I saw {p[9]}. I turn listing photos into 15-second cinematic reels, no shoot. Could I make one for one of your listings, free and private, so you can judge?"
        f.write(f"*LinkedIn / script d'appel ({len(short)} car.) :* {short}\n\n---\n\n")
print("ok", len(P))
