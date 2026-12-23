# Procédure : le commercial transforme un appel en commande test payée, sans rendez-vous

## Ce que vous faites, et ce que vous ne faites pas

**Le commercial gère, en anglais :**
- l'appel ;
- l'email de commande ;
- la relance ;
- les réponses simples (R1 à R5).

**Vous n'intervenez qu'à quatre moments, sans parler anglais :**
1. Stripe vous envoie l'email « Paiement reçu ».
2. Vous récupérez les fichiers déposés par le client et vous commandez le montage au monteur sur Fiverr. Le brief type est en section 4 ; il se colle tel quel.
3. Vous contrôlez la vidéo avec la grille de 10 points.
4. Vous envoyez l'email de livraison (modèle L1, en section 4).

**Le commercial ne fait jamais :**
- de remise ;
- de promesse de 24 h ;
- de paiement en dehors de Stripe ;
- de SMS ;
- d'appel automatisé.

**Ce qu'il faut lui donner** (via la page de commande Fiverr, une fois la commande passée) :

| Élément | Comment le créer |
|---|---|
| L'accès à la boîte **sales@[votre-domaine]** | Un utilisateur Google Workspace |
| La Google Sheet « Pipeline » | Une copie des rangs qui lui sont attribués, depuis l'onglet « Classement vente » |
| Le lien Stripe à 29 $ et le lien de dépôt Dropbox | Voir les étapes du document 01 |
| Ce document | La partie en anglais, ci-dessous |

---

## 1. SALES PLAYBOOK (EN, for the caller)

### Your goal
Turn a call into a **paid $29 test order** (payment + clips uploaded). No meetings and no demos: the test is the demo.

### Who you're calling
Owner-operated US real estate photo and video companies that already sell listing videos. Your Google Sheet gives you the company, phone, website, what they charge for video and the turnaround they promise. **Read those two columns before dialing.**

### Rules (non-negotiable)
- Manual dialing only, to the published business number. No autodialer, no prerecorded messages, no SMS.
- Call 9am–5pm in the prospect's local time, Monday to Friday.
- Anyone who asks not to be contacted: mark **"Do not contact"** in the sheet immediately and never call or email again.
- Never promise 24-hour delivery. Our promise is **3 business days, usually 48 hours.**
- Prices are fixed. No discounts beyond what's written here.
- Never say we have clients we don't have. We're a new studio. If asked: "We're new to the US market, which is why the first edit is $29."
- The prospect list is confidential. Use it only for Estalia and delete your copy when the engagement ends.

### Call script (under 2 minutes)

```
OPENER
"Hi, is this [owner name / the owner]? This is [your name] with Estalia
Studio. Quick one, I'll take 60 seconds: I saw you offer listing videos
at [their price / with [their turnaround] delivery]. Who does your
editing today?"

LISTEN. Then:

PITCH
"We're a white-label editing team for real estate photographers. You
upload the clips, we send back the listing film and a vertical reel in
your style, with your logo, in 3 business days, usually 48 hours. Your
agents never see our name."

CLOSE
"Easiest way to judge is one real listing: it's $29, and the $29 is
credited on your first monthly plan if you continue. Can I email you the
link now? What's the best email?"

→ Send email T1 while still on the phone, if possible.
```

### Qualifying (ask only if the conversation allows)
1. "Roughly how many listing videos do you deliver a month?" (note the number)
2. "What turnaround do you promise agents on video?"

**Disqualify politely** if:
- they sell no video;
- they make fewer than 2 videos a month;
- every video must be delivered within 24 hours.

In that case: "Then we're probably not a fit right now, thanks for your time."

### Objections

| They say | You say |
|---|---|
| "I edit myself." | "Totally. Most owners we talk to do. The test just shows what an extra 2–3 hours per listing feels like, for $29." |
| "I already have an editor." | "Great. Keep them. A lot of studios use us for overflow weeks. Want the $29 link so you have a backup ready?" |
| "I need 24 hours." | "We commit to 3 business days and usually deliver in 48 hours. We won't promise 24 until we've proven it on your files." |
| "How much after the test?" | "$249 for a 3-video pack, or monthly plans from $790 for 10 listings. Your $29 is credited on your first plan." |
| "What about music?" | "Licensed for your agents' use: MLS, website, social." |
| "Send me info." | "Sure. I'll send the info with the $29 link, so you can try it on your next shoot." → send T1 |
| "Who are your clients?" | "We're new to the US market, which is exactly why the first edit is $29 on your own footage." |

### Emails you send (from sales@)

**T1: Order (immediately after a yes or a "send me info")**
```
Subject: Your $29 test edit – Estalia Studio

Hi [First name],

Thanks for your time today. Here's everything for your test:

1. Pay the $29 test: [STRIPE LINK $29]
2. Send your raw clips the way you usually do (WeTransfer, Dropbox or
   Google Drive link, reply to this email), or upload them here:
   [DROPBOX REQUEST LINK]. Please add your logo and a link to one of
   your videos whose style we should match.
3. You'll receive a horizontal film + a vertical reel within 3 business
   days of upload.

Your $29 is credited on your first monthly plan (code TEST29).

[Your name] · Estalia Studio
[Postal address]
Privacy: [link] · Reply "no thanks" and we won't contact you again.
```

**T2: Reminder (2 business days later, only if not paid; sent once)**
```
Subject: Re: Your $29 test edit – Estalia Studio

Hi [First name], just making sure this didn't get buried. The $29 test
link is here: [STRIPE LINK $29]. If now isn't the right time, no problem.
```

**T3: Conversion (3 business days after delivery)**
```
Subject: How did the test edit land?

Hi [First name],

Hope the edit worked for you. If you'd like to keep going:
- 3-video pack: $249 → [STRIPE LINK $249]
- Studio, 10 listings/month: $790, enter code TEST29 to get your $29
  back on the first month → [STRIPE LINK STUDIO]
- Pro, 25 listings/month: $1,850 → [STRIPE LINK PRO]

Any changes you'd want on the next one? Just reply here.
```

**If they reply with a question:** use answers R2 to R5 (see `04-TOP10-ET-MESSAGES.md`). Anything else, forward to the founder with "QUESTION" in the subject and tell the prospect: "Good question. Let me check and get back to you today."

### What you log (same day, one row per company)
- Date called
- Outcome: no answer / voicemail / conversation / T1 sent / paid / not interested / do not contact
- Owner name and email
- Videos per month
- Turnaround promised
- Notes

### Your pay
Fiverr package (agreed upfront), plus bonuses paid weekly through Fiverr after the client's payment clears:

| Event | Bonus |
|---|---|
| Paid test | $10 |
| Paid pack | $20 |
| First month of the $790 plan | $100 |
| First month of the $1,850 or $3,250 plan | $200 |

---

## 2. Votre partie, en français

| Quand | Ce que vous faites | Délai |
|---|---|---|
| Email Stripe « Paiement reçu » de 29 $ | Inscrivez « Test payé » dans le CRM. Attendez la notification Dropbox du dépôt | — |
| Notification Dropbox « fichiers déposés » | Commandez le montage au monteur sur Fiverr avec le brief B1 (section 4). Joignez les fichiers, le logo, la vidéo de style du client et un morceau téléchargé sur Epidemic Sound | Le jour même |
| Le monteur livre (sous 48 h) | Contrôle en 10 points (section 3). Une retouche si besoin | 30 min |
| Après le contrôle | Envoyez le lien Google Drive avec le modèle L1 (section 4). Ce n'est **qu'un copier-coller** | ≤ 3 jours ouvrés après le dépôt |
| 3 jours ouvrés après la livraison | Le commercial envoie T3. Si le Top 10 vient de vous, c'est vous qui l'envoyez | — |
| Paiement d'un pack ou d'un abonnement | Inscrivez-le dans le CRM, prévenez le commercial pour sa prime, commandez au monteur au tarif négocié | — |

## 3. Contrôle qualité en 10 points (5 minutes par vidéo)

1. Aucun logo, filigrane ni mention du monteur. Vérifiez aussi dans les propriétés du fichier : champs « Auteur » et « Commentaires ».
2. Le logo du client figure sur le carton de fin.
3. Les deux formats sont livrés : horizontal 16:9 et vertical 9:16.
4. Durée : film de 60 à 90 s, reel de 20 à 30 s.
5. L'image est stable, les lignes verticales sont droites.
6. Les couleurs sont naturelles, le ciel n'est pas saturé.
7. Le son est propre, la musique ne sature pas.
8. Le nom du morceau et la licence sont fournis.
9. Pas de plan flou ni de reflet du caméraman.
10. Le style ressemble à la vidéo de référence du client.

## 4. Textes prêts à coller

**B1 : brief envoyé au monteur pour chaque commande client (anglais)**
```
New client order – [CLIENT CODE, e.g. C01] (white-label)
Files: [Dropbox folder link]
Style reference: [client's video link]
Deliver: 60–90s horizontal film (16:9) + 20–30s vertical reel (9:16)
End card: attached logo, 3 seconds
Music: use the attached track (licensed by Estalia); do not add other music
No watermark / credit / metadata with your name
Deadline: 48 hours from now
```

**L1 : livraison au client (anglais)**
```
Subject: Your edit is ready – [listing address]

Hi [First name],

Your edit is ready: [Google Drive link]
- Horizontal film (16:9) and vertical reel (9:16)
- Music: [track name], licensed for your agents' use

Two revision rounds are included: just reply with your notes.

[First name] · Estalia Studio
```
