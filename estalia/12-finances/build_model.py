"""Génère estalia-modele-financier.xlsx (toutes les cellules calculées sont des formules).

Usage : python3 build_model.py
Toutes les hypothèses sont dans l'onglet « Hypothèses » (cellules jaunes) : modifiez-les
dans Excel/LibreOffice, le reste se recalcule.
"""
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.utils import get_column_letter
from openpyxl.worksheet.datavalidation import DataValidation
from openpyxl.formatting.rule import CellIsRule

OUT = "estalia-modele-financier.xlsx"

INK = "111111"
GOLD = "B08D57"
INPUT = PatternFill("solid", fgColor="FFF4CC")
HEAD = PatternFill("solid", fgColor="111111")
SUB = PatternFill("solid", fgColor="EFEAE2")
WHITE = Font(color="FFFFFF", bold=True)
BOLD = Font(bold=True)
TITLE = Font(bold=True, size=14)
thin = Side(style="thin", color="D9D4CC")
BOX = Border(left=thin, right=thin, top=thin, bottom=thin)
EUR = '#,##0" €";[Red]-#,##0" €"'
EUR2 = '#,##0.00" €";[Red]-#,##0.00" €"'
PCT = "0.0%"

wb = Workbook()


def header(ws, row, labels, widths=None):
    for i, lab in enumerate(labels, start=1):
        c = ws.cell(row=row, column=i, value=lab)
        c.fill = HEAD
        c.font = WHITE
        c.alignment = Alignment(wrap_text=True, vertical="center")
        c.border = BOX
    if widths:
        for i, w in enumerate(widths, start=1):
            ws.column_dimensions[get_column_letter(i)].width = w


# ---------------------------------------------------------------- Hypothèses
H = wb.active
H.title = "Hypothèses"
H["A1"] = "ESTALIA — Hypothèses du modèle (cellules jaunes = modifiables)"
H["A1"].font = TITLE
H["A2"] = "Toutes les valeurs sont des HYPOTHÈSES de travail, pas des résultats. À confirmer : frais Fiverr et Stripe au moment du paiement, taux URSSAF/IS avec l'expert-comptable."
H["A2"].alignment = Alignment(wrap_text=True)
H.merge_cells("A2:D2")
H.row_dimensions[2].height = 45
hyp = [
    ("fx", "Taux de change : 1 USD = x EUR", 0.90, "Hypothèse prudente ; ajuster au cours du jour"),
    ("fiverr_pct", "Frais de service acheteur Fiverr (%)", 0.055, "5,5 % selon plusieurs sources 2026, à vérifier au paiement"),
    ("fiverr_small", "Frais petite commande Fiverr (USD, commandes < 200 $)", 3.5, "Seuil et montant divergents selon les sources"),
    ("stripe_pct", "Frais Stripe moyens (% mix cartes EEE / internationales)", 0.025, "1,5 % EEE standard ; ~3,15–3,25 % international"),
    ("stripe_fix", "Frais Stripe fixes par paiement (EUR)", 0.25, "stripe.com/fr/pricing"),
    ("rev_pct", "Provision modifications (% du coût de production)", 0.05, "Modifications hors forfait du monteur"),
    ("ops_cost", "Coût opérationnel par commande (EUR) : brief, QA, livraison", 8, "≈ 20 min d'assistant à 24 €/h"),
    ("comm_pct", "Commission commerciale (% du CA encaissé)", 0.10, "Si la vente est faite par un commercial externe"),
    ("cac_unit", "CAC alloué par commande unitaire (EUR)", 60, "CAC client 180 € réparti sur 3 commandes"),
    ("cac_pack", "CAC alloué par pack (EUR)", 120, ""),
    ("cac_sub", "CAC alloué par mois d'abonnement (EUR)", 58, "CAC 350 € réparti sur 6 mois de vie moyenne"),
    ("cac_wl", "CAC alloué par montage marque blanche (EUR)", 12, "CAC photographe 360 € réparti sur ~30 montages"),
    ("fixed", "Charges fixes mensuelles au lancement (EUR)", 350, "Outils + banque + assurance RC Pro + comptable"),
    ("is_low", "Impôt sur les sociétés taux réduit", 0.15, "Jusqu'à 42 500 € de bénéfice (conditions à vérifier)"),
    ("is_cap", "Plafond du taux réduit d'IS (EUR/an)", 42500, ""),
    ("is_high", "Impôt sur les sociétés taux normal", 0.25, ""),
    ("micro_rate", "Cotisations micro-entreprise BIC prestations (%)", 0.212, "21,2 % (2026) ; à confirmer sur urssaf.fr"),
    ("micro_cap", "Plafond CA micro-entreprise services (EUR/an)", 83600, "2026–2028"),
]
header(H, 4, ["Clé", "Hypothèse", "Valeur", "Commentaire / source"], [14, 60, 14, 70])
NAMES = {}
for i, (key, lab, val, com) in enumerate(hyp, start=5):
    H.cell(row=i, column=1, value=key)
    H.cell(row=i, column=2, value=lab)
    c = H.cell(row=i, column=3, value=val)
    c.fill = INPUT
    c.border = BOX
    if isinstance(val, float) and val < 1:
        c.number_format = PCT if key != "fx" else "0.00"
    H.cell(row=i, column=4, value=com)
    NAMES[key] = f"Hypothèses!$C${i}"


def N(k):
    return NAMES[k]


# ---------------------------------------------------------------- Offres
O = wb.create_sheet("Offres & marges")
O["A1"] = "ESTALIA — Économie unitaire de chaque offre (EUR HT)"
O["A1"].font = TITLE
cols = ["Offre", "Type", "Prix de vente HT", "Prix Fiverr cible (USD)", "Coût prod. hors Fiverr (EUR)",
        "Coût de production (EUR)", "Frais de transaction", "Provision modifications", "Coût ops",
        "MARGE BRUTE", "Marge brute %", "CAC alloué", "Commission commerciale", "MARGE OPÉRATIONNELLE",
        "Marge opé. %", "Seuil de rentabilité (unités/mois pour couvrir les charges fixes)"]
header(O, 3, cols, [34, 14, 12, 12, 12, 13, 12, 12, 10, 13, 10, 10, 12, 15, 10, 22])
O.row_dimensions[3].height = 60
# (nom, type, prix, fiverr_usd, extra_eur)  type: unit / pack / sub / wl
offers = [
    ("Reel Signature (photos ou rushes → 9:16, 15–30 s)", "unit", 149, 45, 0),
    ("Film Signature (60–90 s + 1 reel)", "unit", 290, 90, 0),
    ("Film IA (photos → film 45–60 s + 1 reel)", "unit", 390, 110, 0),
    ("Film Prestige (2–3 min + 3 reels + drone + sous-titres)", "unit", 690, 220, 10),
    ("Montage drone", "unit", 190, 60, 0),
    ("Visite montée (walkthrough)", "unit", 240, 80, 0),
    ("Pack Publicité (3 déclinaisons Meta/TikTok)", "unit", 390, 120, 0),
    ("Film de présentation d'agence", "unit", 1490, 400, 20),
    ("Collection Prestige (biens > 3 M€)", "unit", 1490, 420, 20),
    ("Pack Lancement de mandat (Film Signature + 3 reels)", "pack", 490, 150, 0),
    ("Pack 5 Reels (validité 6 mois)", "pack", 640, 225, 0),
    ("Pack 5 Films Signature (validité 6 mois)", "pack", 1250, 450, 0),
    ("Abonnement ESSENTIEL (4 reels/mois)", "sub", 490, 180, 0),
    ("Abonnement SIGNATURE (2 films + 6 reels/mois)", "sub", 1190, 450, 0),
    ("Abonnement PRESTIGE (2 Prestige + 2 Signature + 10 reels + 1 pack pub)", "sub", 2990, 1150, 20),
    ("Marque blanche — Reel", "wl", 69, 25, 0),
    ("Marque blanche — Montage Standard 60–90 s", "wl", 119, 50, 0),
    ("Marque blanche — Montage Premium luxe", "wl", 199, 95, 0),
    ("Marque blanche — Forfait Studio (20 montages/mois)", "wl_sub", 1890, 900, 0),
    ("Marque blanche — Forfait Studio+ (50 montages/mois)", "wl_sub", 4290, 2250, 0),
]
cac_key = {"unit": "cac_unit", "pack": "cac_pack", "sub": "cac_sub", "wl": "cac_wl", "wl_sub": "cac_sub"}
start = 4
for i, (name, typ, price, usd, extra) in enumerate(offers, start=start):
    r = i
    O.cell(row=r, column=1, value=name)
    O.cell(row=r, column=2, value=typ)
    c = O.cell(row=r, column=3, value=price); c.fill = INPUT
    c = O.cell(row=r, column=4, value=usd); c.fill = INPUT
    c = O.cell(row=r, column=5, value=extra); c.fill = INPUT
    # Coût de production = (USD*(1+fee) + small fee si < 200 $) * fx + extra
    # Pour packs/abonnements, le prix USD est la somme de plusieurs commandes : frais petite commande
    # approximés par commande de moins de 200 $ (≈ 1 par tranche de 100 $).
    O.cell(row=r, column=6, value=(
        f"=(D{r}*(1+{N('fiverr_pct')})+IF(D{r}<200,{N('fiverr_small')},ROUNDUP(D{r}/100,0)*{N('fiverr_small')}*0.5))*{N('fx')}+E{r}"))
    O.cell(row=r, column=7, value=f"=C{r}*{N('stripe_pct')}+{N('stripe_fix')}")
    O.cell(row=r, column=8, value=f"=F{r}*{N('rev_pct')}")
    mult = {"unit": 1, "pack": 2, "sub": 3, "wl": 1, "wl_sub": 6}[typ]
    O.cell(row=r, column=9, value=f"={N('ops_cost')}*{mult}")
    O.cell(row=r, column=10, value=f"=C{r}-F{r}-G{r}-H{r}-I{r}")
    O.cell(row=r, column=11, value=f"=J{r}/C{r}")
    O.cell(row=r, column=12, value=f"={N(cac_key[typ])}")
    O.cell(row=r, column=13, value=f"=C{r}*{N('comm_pct')}")
    O.cell(row=r, column=14, value=f"=J{r}-L{r}-M{r}")
    O.cell(row=r, column=15, value=f"=N{r}/C{r}")
    O.cell(row=r, column=16, value=f"=IF(J{r}>0,ROUNDUP({N('fixed')}/J{r},0),\"n/a\")")
    for col in (3, 5, 6, 7, 8, 9, 10, 12, 13, 14):
        O.cell(row=r, column=col).number_format = EUR
    for col in (11, 15):
        O.cell(row=r, column=col).number_format = PCT
    for col in range(1, 17):
        O.cell(row=r, column=col).border = BOX
    O.cell(row=r, column=10).font = BOLD
    O.cell(row=r, column=14).font = BOLD
last_offer = start + len(offers) - 1
O.conditional_formatting.add(f"K{start}:K{last_offer}", CellIsRule(operator="lessThan", formula=["0.5"], fill=PatternFill("solid", fgColor="F8D7DA")))
note = last_offer + 2
O.cell(row=note, column=1, value="Lecture : marge brute = prix − production − frais de paiement − provision modifications − coût ops. "
       "Marge opérationnelle = marge brute − CAC alloué − commission commerciale. Le seuil de rentabilité indique combien d'unités de l'offre "
       "couvrent à elles seules les charges fixes mensuelles.").alignment = Alignment(wrap_text=True)
O.merge_cells(start_row=note, start_column=1, end_row=note, end_column=16)
O.row_dimensions[note].height = 40
O.freeze_panes = "B4"

# ---------------------------------------------------------------- Grille internationale
G = wb.create_sheet("Grille internationale")
G["A1"] = "Prix publics par devise (HT, arrondis psychologiques — pas une conversion automatique)"
G["A1"].font = TITLE
header(G, 3, ["Offre", "EUR (France, Monaco, Suisse*)", "USD (États-Unis)", "GBP (Royaume-Uni)", "AED (Dubaï)"], [52, 18, 16, 16, 16])
grid = [
    ("Reel Signature", 149, 169, 129, 690),
    ("Film Signature", 290, 329, 249, 1290),
    ("Film IA", 390, 449, 339, 1790),
    ("Film Prestige", 690, 790, 590, 2990),
    ("Montage drone", 190, 219, 169, 850),
    ("Visite montée", 240, 279, 209, 1090),
    ("Pack Publicité", 390, 449, 339, 1790),
    ("Film de présentation d'agence", 1490, 1690, 1290, 6490),
    ("Collection Prestige", 1490, 1690, 1290, 6490),
    ("Pack Lancement de mandat", 490, 549, 429, 2190),
    ("Pack 5 Reels", 640, 729, 559, 2790),
    ("Pack 5 Films Signature", 1250, 1429, 1090, 5390),
    ("Abonnement ESSENTIEL / mois", 490, 549, 429, 2190),
    ("Abonnement SIGNATURE / mois", 1190, 1349, 1029, 5290),
    ("Abonnement PRESTIGE / mois", 2990, 3390, 2590, 12990),
    ("Marque blanche — Reel", 69, 75, 59, 299),
    ("Marque blanche — Standard", 119, 129, 99, 520),
    ("Marque blanche — Premium", 199, 219, 169, 870),
    ("Marque blanche — Studio (20/mois)", 1890, 2090, 1650, 8290),
    ("Marque blanche — Studio+ (50/mois)", 4290, 4690, 3750, 18790),
]
for i, row in enumerate(grid, start=4):
    for j, v in enumerate(row, start=1):
        c = G.cell(row=i, column=j, value=v)
        c.border = BOX
        if j > 1:
            c.number_format = "#,##0"
G.cell(row=len(grid) + 5, column=1, value="* Suisse : possibilité d'afficher en CHF (≈ EUR). Dubaï : 5 % de TVA EAU gérée en autoliquidation par le client si ESTALIA n'est pas immatriculée aux EAU — à valider avec l'expert-comptable.")

# ---------------------------------------------------------------- Simulations
S = wb.create_sheet("Simulations")
S["A1"] = "Simulations mensuelles par nombre de clients actifs — 3 scénarios (HYPOTHÈSES, pas des prévisions garanties)"
S["A1"].font = TITLE
S["A3"] = "Paramètres par scénario"
S["A3"].font = BOLD
header(S, 4, ["Paramètre", "Prudent", "Réaliste", "Ambitieux", "Commentaire"], [44, 14, 14, 14, 60])
params = [
    ("CA moyen par client actif / mois (EUR HT)", 350, 650, 1000, "Mix unités + abonnements + marque blanche"),
    ("Coût de production (% du CA)", 0.42, 0.37, 0.34, "Baisse avec les tarifs dégressifs négociés"),
    ("Frais de paiement (% du CA)", 0.03, 0.025, 0.022, ""),
    ("Part du CA vendue par commerciaux externes", 0.5, 0.6, 0.7, "Le reste : fondateur, recommandations, entrant"),
    ("Commission commerciale (% du CA vendu par eux)", 0.15, 0.12, 0.10, ""),
    ("Marketing / prospection (EUR par client actif)", 40, 30, 25, "Démos, données, publicité test"),
]
for i, (lab, a, b, c_, com) in enumerate(params, start=5):
    S.cell(row=i, column=1, value=lab)
    for j, v in enumerate((a, b, c_), start=2):
        cell = S.cell(row=i, column=j, value=v)
        cell.fill = INPUT
        cell.border = BOX
        cell.number_format = PCT if isinstance(v, float) and v < 1 else EUR
    S.cell(row=i, column=5, value=com)

S["A12"] = "Effectif et outils selon le palier (identique pour les 3 scénarios)"
S["A12"].font = BOLD
header(S, 13, ["Clients actifs", "Outils / logiciels (EUR/mois)", "Équipe hors fondateur (EUR/mois)", "Autres charges fixes (EUR/mois)", "Composition de l'équipe"])
tiers = [
    (5, 150, 0, 200, "Fondateur seul + monteurs Fiverr"),
    (10, 200, 400, 200, "Assistant(e) opérations à temps partiel (freelance)"),
    (20, 300, 900, 250, "Assistant(e) opérations + contrôle qualité freelance"),
    (50, 600, 3600, 400, "Responsable opérations, assistant(e), monteur QA"),
    (100, 1000, 7500, 700, "+ chargé(e) de clientèle, 2e assistant(e)"),
    (200, 1800, 14500, 1200, "Équipe de 6–7 personnes (majoritairement freelances)"),
]
for i, row in enumerate(tiers, start=14):
    for j, v in enumerate(row, start=1):
        c = S.cell(row=i, column=j, value=v)
        if j in (2, 3, 4):
            c.fill = INPUT
            c.number_format = EUR
        c.border = BOX

S["A21"] = "Résultats"
S["A21"].font = BOLD
res_cols = ["Scénario", "Clients actifs", "Chiffre d'affaires / mois", "Coûts de production", "Frais de paiement",
            "Commissions commerciales", "Marketing / prospection", "Outils", "Équipe", "Autres charges fixes",
            "Résultat avant impôt / mois", "Marge nette avant impôt %", "IS estimé / mois (SASU)", "Bénéfice après IS / mois",
            "CA annualisé", "Bénéfice après IS annualisé"]
header(S, 22, res_cols, None)
S.row_dimensions[22].height = 45
for idx, w in enumerate([12, 10, 16, 14, 12, 14, 14, 10, 12, 12, 16, 12, 14, 16, 16, 18], start=1):
    S.column_dimensions[get_column_letter(idx)].width = max(S.column_dimensions[get_column_letter(idx)].width or 0, w)
r = 23
for sc_i, sc in enumerate(["Prudent", "Réaliste", "Ambitieux"]):
    col = get_column_letter(2 + sc_i)  # B, C, D
    for t_i in range(len(tiers)):
        tr = 14 + t_i
        S.cell(row=r, column=1, value=sc)
        S.cell(row=r, column=2, value=f"=A{tr}")
        S.cell(row=r, column=3, value=f"=B{r}*${col}$5")
        S.cell(row=r, column=4, value=f"=C{r}*${col}$6")
        S.cell(row=r, column=5, value=f"=C{r}*${col}$7")
        S.cell(row=r, column=6, value=f"=C{r}*${col}$8*${col}$9")
        S.cell(row=r, column=7, value=f"=B{r}*${col}$10")
        S.cell(row=r, column=8, value=f"=B{tr}")
        S.cell(row=r, column=9, value=f"=C{tr}")
        S.cell(row=r, column=10, value=f"=D{tr}")
        S.cell(row=r, column=11, value=f"=C{r}-SUM(D{r}:J{r})")
        S.cell(row=r, column=12, value=f"=IF(C{r}=0,0,K{r}/C{r})")
        S.cell(row=r, column=13, value=(f"=IF(K{r}<=0,0,(MIN(K{r}*12,{N('is_cap')})*{N('is_low')}"
                                         f"+MAX(K{r}*12-{N('is_cap')},0)*{N('is_high')})/12)"))
        S.cell(row=r, column=14, value=f"=K{r}-M{r}")
        S.cell(row=r, column=15, value=f"=C{r}*12")
        S.cell(row=r, column=16, value=f"=N{r}*12")
        for cc in range(1, 17):
            cell = S.cell(row=r, column=cc)
            cell.border = BOX
            if cc >= 3:
                cell.number_format = PCT if cc == 12 else EUR
        if sc_i % 2 == 1:
            for cc in range(1, 17):
                S.cell(row=r, column=cc).fill = SUB
        S.cell(row=r, column=14).font = BOLD
        r += 1
S.cell(row=r + 1, column=1, value=("Notes : la rémunération du fondateur n'est pas déduite (salaire ou dividendes à arbitrer). "
                                     "IS calculé sur le résultat annualisé. TVA neutre (montants HT). Ces simulations sont des hypothèses."))
S.freeze_panes = "A23"

# ---------------------------------------------------------------- Objectifs CA
T = wb.create_sheet("Objectifs 10-30-50k")
T["A1"] = "Combien de clients pour 10 000 €, 30 000 € et 50 000 € de CA mensuel ?"
T["A1"].font = TITLE
header(T, 3, ["Objectif CA / mois", "Clients nécessaires (prudent)", "Clients nécessaires (réaliste)", "Clients nécessaires (ambitieux)",
              "Exemple de mix réaliste"], [20, 18, 18, 18, 80])
targets = [
    (10000, "6 abonnés Signature + 4 Essentiel + 1 photographe Studio + ~6 commandes unitaires"),
    (30000, "12 Signature + 3 Prestige + 6 Essentiel + 3 photographes Studio + unités"),
    (50000, "18 Signature + 6 Prestige + 8 Essentiel + 4 Studio + 1 Studio+ + 1 contrat réseau"),
]
for i, (t, mix) in enumerate(targets, start=4):
    T.cell(row=i, column=1, value=t).number_format = EUR
    for j, col in enumerate("BCD", start=2):
        T.cell(row=i, column=j, value=f"=ROUNDUP(A{i}/Simulations!{col}$5,0)")
    T.cell(row=i, column=5, value=mix)

# ---------------------------------------------------------------- Démo coût max
D = wb.create_sheet("Coût max démo")
D["A1"] = "Coût maximal acceptable d'une démonstration gratuite"
D["A1"].font = TITLE
header(D, 3, ["Paramètre", "Prospect abonnement", "Prospect ponctuel", "Commentaire"], [52, 20, 20, 60])
drows = [
    ("CA mensuel ou par commande (EUR)", 490, 290, "Essentiel / Film Signature"),
    ("Marge brute %", 0.60, 0.62, "Onglet Offres & marges"),
    ("Durée de vie (mois) ou nombre de commandes", 6, 2.5, "Hypothèse"),
    ("Ratio LTV / CAC visé", 3, 3, "Règle de prudence"),
    ("Part du CAC consacrée aux démos", 0.5, 0.5, "Le reste : données, outils, commissions"),
    ("Taux de conversion démo → client", 0.15, 0.15, "À mesurer dès les 20 premières démos"),
]
for i, (lab, a, b, com) in enumerate(drows, start=4):
    D.cell(row=i, column=1, value=lab)
    for j, v in enumerate((a, b), start=2):
        c = D.cell(row=i, column=j, value=v)
        c.fill = INPUT
        c.number_format = PCT if isinstance(v, float) and v < 1 else "#,##0.0"
    D.cell(row=i, column=4, value=com)
D["A11"] = "Valeur vie client (marge brute)"
D["A12"] = "CAC maximal"
D["A13"] = "Budget démos par client gagné"
D["A14"] = "COÛT MAXIMAL D'UNE DÉMO"
for col in "BC":
    D[f"{col}11"] = f"={col}4*{col}5*{col}6"
    D[f"{col}12"] = f"={col}11/{col}7"
    D[f"{col}13"] = f"={col}12*{col}8"
    D[f"{col}14"] = f"={col}13*{col}9"
    for rr in (11, 12, 13, 14):
        D[f"{col}{rr}"].number_format = EUR2
    D[f"{col}14"].font = BOLD
D["A14"].font = BOLD
D["A16"] = ("Règle opérationnelle : démo IA interne (≤ 15 €) pour tout prospect qualifié ; démo montée par un freelance (≤ 40 €) "
            "uniquement pour un prospect ≥ 5 mandats/mois ou un photographe à fort volume.")
D["A16"].alignment = Alignment(wrap_text=True)
D.merge_cells("A16:D16")
D.row_dimensions[16].height = 40

# ---------------------------------------------------------------- Tableau de bord
B = wb.create_sheet("Tableau de bord")
B["A1"] = "Tableau de bord financier mensuel — saisir les montants réels (cellules jaunes)"
B["A1"].font = TITLE
months = ["Mois 1", "Mois 2", "Mois 3", "Mois 4", "Mois 5", "Mois 6", "Mois 7", "Mois 8", "Mois 9", "Mois 10", "Mois 11", "Mois 12"]
header(B, 3, ["Ligne"] + months + ["Total"], [34] + [11] * 12 + [13])
lines = [
    ("CA ponctuel (unités + packs)", True),
    ("CA abonnements (MRR)", True),
    ("CA marque blanche", True),
    ("CHIFFRE D'AFFAIRES TOTAL", False),
    ("Coûts de production (Fiverr / freelances)", True),
    ("Frais de paiement", True),
    ("Commissions commerciales", True),
    ("Démos gratuites", True),
    ("Outils et logiciels", True),
    ("Équipe (freelances ops/QA)", True),
    ("Autres charges (banque, assurance, comptable)", True),
    ("TOTAL CHARGES", False),
    ("RÉSULTAT AVANT IMPÔT", False),
    ("Marge brute %", False),
    ("Nouveaux clients", True),
    ("Clients actifs fin de mois", True),
    ("Clients perdus (churn)", True),
    ("Taux de churn %", False),
    ("CA moyen par client actif", False),
]
for i, (lab, is_in) in enumerate(lines, start=4):
    B.cell(row=i, column=1, value=lab).font = BOLD if not is_in else Font()
    for m in range(2, 14):
        L = get_column_letter(m)
        c = B.cell(row=i, column=m)
        if is_in:
            c.value = 0
            c.fill = INPUT
        elif lab == "CHIFFRE D'AFFAIRES TOTAL":
            c.value = f"=SUM({L}4:{L}6)"
        elif lab == "TOTAL CHARGES":
            c.value = f"=SUM({L}8:{L}14)"
        elif lab == "RÉSULTAT AVANT IMPÔT":
            c.value = f"={L}7-{L}15"
        elif lab == "Marge brute %":
            c.value = f"=IF({L}7=0,0,({L}7-{L}8-{L}9)/{L}7)"
        elif lab == "Taux de churn %":
            c.value = f"=IF({L}19+{L}20=0,0,{L}20/({L}19+{L}20))"
        elif lab == "CA moyen par client actif":
            c.value = f"=IF({L}19=0,0,{L}7/{L}19)"
        c.number_format = PCT if "%" in lab else ("0" if lab in ("Nouveaux clients", "Clients actifs fin de mois", "Clients perdus (churn)") else EUR)
        c.border = BOX
    if "%" not in lab and lab not in ("CA moyen par client actif",):
        B.cell(row=i, column=14, value=f"=SUM(B{i}:M{i})").number_format = EUR if "Clients" not in lab and "clients" not in lab else "0"
B.freeze_panes = "B4"

# ---------------------------------------------------------------- Suivi commandes
C = wb.create_sheet("Suivi commandes")
C["A1"] = "Tableau de suivi des commandes (copie de secours hors Airtable)"
C["A1"].font = TITLE
ccols = ["N° commande", "Date", "Client", "Pays", "Offre", "Prix HT (EUR)", "Payé ?", "Fichiers reçus ?", "Monteur (Fiverr)",
         "N° commande Fiverr", "Coût production (EUR)", "Échéance client", "Statut", "QA OK ?", "Nb modifications", "Livré le",
         "À l'heure ?", "Marge (EUR)", "Note client /5", "Upsell proposé ?"]
header(C, 3, ccols, [12, 11, 22, 10, 26, 11, 8, 10, 16, 14, 12, 12, 18, 8, 10, 11, 9, 11, 9, 10])
dv_status = DataValidation(type="list", formula1='"Devis,Payé - attente fichiers,Prêt à attribuer,En montage,Contrôle qualité,Livré,Modification,Clôturé,Litige"', allow_blank=True)
dv_yes = DataValidation(type="list", formula1='"Oui,Non"', allow_blank=True)
C.add_data_validation(dv_status)
C.add_data_validation(dv_yes)
for rr in range(4, 204):
    dv_status.add(f"M{rr}")
    for colL in ("G", "H", "N", "T"):
        dv_yes.add(f"{colL}{rr}")
    C[f"Q{rr}"] = f'=IF(OR(L{rr}="",P{rr}=""),"",IF(P{rr}<=L{rr},"Oui","Non"))'
    C[f"R{rr}"] = f'=IF(F{rr}="","",F{rr}-K{rr})'
    C[f"F{rr}"].number_format = EUR
    C[f"K{rr}"].number_format = EUR
    C[f"R{rr}"].number_format = EUR
C.freeze_panes = "A4"

# ---------------------------------------------------------------- Suivi commerciaux
K = wb.create_sheet("Suivi commerciaux")
K["A1"] = "Tableau de suivi des commerciaux (hebdomadaire)"
K["A1"].font = TITLE
kcols = ["Semaine", "Commercial", "Marché", "Prospects contactés", "Réponses", "Taux de réponse", "Démos acceptées",
         "RDV tenus", "Propositions envoyées", "Ventes", "CA signé (EUR)", "CA encaissé (EUR)", "Commission due (EUR)",
         "Taux RDV→vente", "Commentaire"]
header(K, 3, kcols, [10, 18, 12, 12, 10, 10, 12, 10, 12, 8, 13, 13, 13, 12, 30])
for rr in range(4, 104):
    K[f"F{rr}"] = f'=IF(D{rr}>0,E{rr}/D{rr},"")'
    K[f"F{rr}"].number_format = PCT
    K[f"M{rr}"] = f'=IF(L{rr}="","",L{rr}*{N("comm_pct")})'
    K[f"M{rr}"].number_format = EUR
    K[f"N{rr}"] = f'=IF(H{rr}>0,J{rr}/H{rr},"")'
    K[f"N{rr}"].number_format = PCT
    for colL in ("K", "L"):
        K[f"{colL}{rr}"].number_format = EUR
K.freeze_panes = "A4"

# ---------------------------------------------------------------- Statuts
J = wb.create_sheet("Statuts juridiques")
J["A1"] = "Comparatif des statuts (synthèse — à valider avec un expert-comptable)"
J["A1"].font = TITLE
header(J, 3, ["Critère", "Micro-entreprise", "EURL (IS)", "SASU (IS)"], [34, 44, 44, 44])
rows = [
    ("Plafond de CA", "83 600 € HT/an (services, 2026)", "Aucun", "Aucun"),
    ("Charges sociales", "21,2 % du CA (pas des bénéfices)", "TNS ≈ 40–45 % de la rémunération", "Assimilé salarié ≈ 75–80 % du net ; 0 si pas de salaire"),
    ("Déduction des coûts de sous-traitance", "NON — cotisations sur le CA brut", "Oui", "Oui"),
    ("Impôt", "IR (versement libératoire possible)", "IS 15 % / 25 %", "IS 15 % / 25 %"),
    ("Dividendes", "—", "Soumis aux cotisations TNS au-delà de 10 % du capital + CCA", "Prélèvement forfaitaire unique (≈ 30–31,4 %, à confirmer)"),
    ("Crédibilité grands comptes / international", "Faible", "Bonne", "Très bonne"),
    ("Coût de création / gestion", "Quasi nul", "≈ 1 000–2 000 €/an de comptabilité", "≈ 1 200–2 500 €/an de comptabilité"),
    ("Adapté à ESTALIA ?", "Uniquement pour tester 1–3 mois (sous-traitance ≈ 35–40 % du CA → cotisations sur un CA non margé)",
     "Bonne option si le fondateur veut se rémunérer régulièrement", "RECOMMANDÉ dès ~5 000 € de CA/mois ou dès la 1re vente internationale importante"),
]
for i, row in enumerate(rows, start=4):
    for j, v in enumerate(row, start=1):
        c = J.cell(row=i, column=j, value=v)
        c.alignment = Alignment(wrap_text=True, vertical="top")
        c.border = BOX
    J.row_dimensions[i].height = 48

wb.save(OUT)
print("OK ->", OUT)
