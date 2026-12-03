# Brief de montage et formulaire d'intégration client

> Statut : **prêt**. Le formulaire d'intégration est intégré au site (`05-site/`, section « Brief ») et alimente Airtable via n8n (workflow 2).

## A. Formulaire d'intégration client (FR / EN)

**1. Commande**
- N° de commande (prérempli depuis l'e-mail) / Order number
- Offre / Package

**2. Le bien / The property**
- Lien de l'annonce / Listing URL
- Ville, quartier / City, area
- Type de bien, surface, chambres / Type, size, bedrooms
- 3 points forts à mettre en avant / 3 key selling points
- Prix à afficher ? (oui/non) / Show price? (yes/no)

**3. Fichiers / Files**
- Lien de téléchargement (Drive, Dropbox, WeTransfer) / Upload link
- Contenu : photos / rushes / drone / plan / logo / Content checklist

**4. Habillage / Branding**
- Logo (lien), couleurs, police si charte / Logo, colours, font
- Carton final : nom de l'agent, téléphone, e-mail, site / Agent end card
- **Dubaï : numéro de permis Trakheesi + QR code** / Dubai permit number + QR
- Langue des titres, sous-titres / Title language, subtitles

**5. Style**
- Ambiance : calme et élégante / dynamique / contemporaine / Mood
- Musique : piano / cordes / électro douce / sans préférence / Music
- Références (liens vers des vidéos qui vous plaisent) / References
- À éviter / Things to avoid

**6. Droits et conformité / Rights & compliance**
- ☐ Je confirme détenir les droits sur les fichiers transmis (photographe, vendeur, personnes visibles). / I confirm I hold the rights to the files.
- ☐ J'autorise / ☐ je n'autorise pas ESTALIA à montrer la vidéo dans son portfolio après publication. / Portfolio permission.
- ☐ Flouter les visages et plaques d'immatriculation / Blur faces and plates
- ☐ Usage de l'IA autorisé pour animer les photos (mention ajoutée) / AI animation allowed (disclosure added)

## B. Brief de montage (transmis au monteur, en anglais)

```
ESTALIA EDIT BRIEF — Order {{order_id}}
Package: {{offer}}            Deadline: {{48/72 h}}            Revisions included: {{1/2}}

DELIVERABLES
- Master 16:9, {{60–90 s}}, 1920×1080 (4K if source allows), H.264, high bitrate
- Reel 9:16, {{15–30 s}}, 1080×1920, safe zones respected (top 250 px / bottom 350 px free of text)
- No watermark, no editor credit, no logo other than the client's.

STYLE (ESTALIA luxury style guide)
- Pacing: calm, 3–5 s per shot (master); 1–2 s (reel). Open on the strongest exterior or view shot.
- Grade: natural, warm-neutral, straight verticals, no oversaturation, no heavy vignette.
- Titles: thin serif (Bodoni Moda or similar), off-white #F5F1EA, fade-in, small; no 3D, no flashy transitions.
- Transitions: straight cuts and soft dissolves only. Subtle speed ramps allowed on reels only.
- Sound: music licensed for the end client's commercial use (send track name + licence), gentle fade-out.

CONTENT
- Opening title: {{area / property name}}
- Key features (lower thirds): {{feature 1}} · {{feature 2}} · {{feature 3}}
- End card (3 s): client logo, {{agent name}}, {{phone}}, {{website}} {{+ Dubai permit no. / QR}}
- AI disclosure (if AI used): small text "AI-animated sequences" on end card.
- Do NOT alter the property (no added furniture, views, pools, materials) unless explicitly requested as virtual staging (then label it).

FILES: {{files_link}}
REFERENCES: {{reference_links}}
CLIENT NOTES: {{notes}}
```

## C. Gabarits de durée par offre

| Offre | Master | Reels | Plans | Titres |
|---|---|---|---|---|
| Reel Signature | — | 1 × 15–30 s | 10–18 | Accroche + carton final |
| Film Signature | 60–90 s | 1 × 15–30 s | 18–30 | Titre, 3 points forts, carton |
| Film IA | 45–60 s | 1 × 15 s | 12–20 photos animées | Idem + mention IA |
| Film Prestige | 2–3 min | 3 × 15–30 s | 35–60 | Chapitres par espace, sous-titres FR/EN |
| Visite montée | 1–3 min | — | Pièce par pièce | Noms des pièces, plan |
| Pack Publicité | — | 3 × 15 s (9:16, 1:1, 16:9) | — | 3 accroches différentes, appel à l'action |
