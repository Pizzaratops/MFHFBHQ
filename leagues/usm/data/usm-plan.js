// US-Manager — Trade-Plan (Plan-Seite usmplan). Von Claude gepflegt, Stand 20.12.2026.
const USM_PLAN = {
 "stand": "2026-12-20T14:30:00+01:00",
 "bis": "03.01.",
 "daten": "Rangliste 19.12. (Spieltag 18.12.), Boxscores bis 19.12., ESPN-Verletzungen 20.12. 04:00, Gehälter laut Formel ab 20.12. 22:00 (Stichtag vorbei, FP fix). Barnes: Knie überstreckt (MRT), Out auch So gegen HOU.",
 "ziel": "Maximale Fantasy-Punkte und Platz 1. Teamwert nur als Mittel. Immer 1 Trade als Reserve für Ausfälle halten (Beyaz, 12.12.).",
 "basis": {
  "fp": 1952,
  "rest": 0,
  "wert": 106.72
 },
 "ergebnis": {
  "fp": 2073,
  "rest": 230,
  "wert": 107.23,
  "cash": 0.3
 },
 "steps": [
  {
   "date": "2026-12-12",
   "label": "Sa 12.12. (gehaltener Trade)",
   "trade": "Reserve-Trade",
   "out": "Flagg, Cooper",
   "outSal": 12.67,
   "in": "Barnes, Scottie",
   "inSal": 12.05,
   "cashAfter": 1.67,
   "wirksam": "Sa 12.12. 22:00",
   "spiele": "Bis zum Stichtag 13.12. spielte keiner der beiden; Torontos Spiel So 21:30 in OKC zählt schon für Barnes.",
   "warum": "Barnes stand nach 48 und 59 FP vor dem Sprung von 12,05 auf ~13,02, Flagg bleibt bei ~12,76 → +0,9 Teamwert. Cash steigt auf 1,67 (Kauf-Trade möglich). Pro Spiel gleich stark, Toronto hat mehr Spiele als Dallas.",
   "alternativen": "Davion Mitchell → Reaves (+1,15 Geld, aber Reaves-Rolle hängt an Doncics Ausfall) · Missi → Poeltl (+0,59) · Demin → Mikel Brown (+0,53, kein Puffer).",
   "risiko": "Barnes fehlte im November mehrere Spiele; seit der Rückkehr voll belastet."
  },
  {
   "date": "2026-12-20",
   "label": "So 20.12. vor 22:00 (gehaltener Trade)",
   "trade": "Reserve-Trade (Gratis-Trade kommt 22:00 als neue Reserve)",
   "out": "Barnes, Scottie",
   "outSal": 13.01,
   "in": "Antetokounmpo, Giannis",
   "inSal": 14.38,
   "cashAfter": 0.3,
   "wirksam": "So 20.12. 22:00",
   "spiele": "Barnes fehlt sicher bis einschl. So (HOU). Giannis spielt schon Mo 00:00 (MIA) für uns – das ginge mit einem Trade nach 22:00 verloren.",
   "warum": "Barnes fällt laut Formel 13,01 → ~12,66 (Verletzte werden zusätzlich verkauft), Giannis steigt 14,38 → ~14,54: +0,51 Mio Gesamtwert. Giannis 40,7 FP/G gegen Barnes 34,9; bis 03.01. ~+120 FP (Barnes schon optimistisch ab 22.12. gerechnet), Rest-Saison ~+230 FP.",
   "alternativen": "Barnes → Flagg (+1,36 Mio, 37,4 FP/G, Dallas erst wieder Mi, nur 6 Spiele bis 03.01.) · Barnes → Tatum (+0,81 Mio, 34,7 FP/G, Cash danach 3,07).",
   "risiko": "Giannis hatte diese Saison Leiste, Achilles, Zeh (je kurz). MIA Mo/Di Back-to-back. Cash danach nur 0,30."
  },
  {
   "date": "2026-12-27",
   "label": "So 27.12.",
   "trade": "Gratis-Trade 20.12. bleibt Reserve",
   "out": "Beringer oder Missi",
   "outSal": 3.47,
   "in": "offen (Prüfliste)",
   "inSal": 0,
   "cashAfter": 0.3,
   "wirksam": "Mo 28.12. 22:00",
   "spiele": "Beringer Out bis ~25.12. (Knie).",
   "warum": "Nur tauschen, wenn Beringer länger fehlt oder ein Rückkehrer vor dem 6. Spiel günstig ist. Queen derzeit kein Ziel: zuletzt nur 16–18 Min.",
   "alternativen": "Lendeborg (fällt 8,04 → ~7,53, zuletzt schwach) als Geldquelle prüfen.",
   "risiko": "Wenig Cash: Upgrades nur über Verkauf eines fallenden Spielers."
  }
 ],
 "szenarien": [
  {
   "name": "c) Plan: Barnes → Giannis heute vor 22:00",
   "fp": 121,
   "rest": 230,
   "wert": 0.51,
   "cash": 0.3,
   "gekauft": 0,
   "trades": "20.12. Barnes → Giannis · Gratis-Trade bleibt Reserve",
   "urteil": "Meiste FP; Barnes-Ausfall sofort gelöst, Reserve ab 22:00 wieder da."
  },
  {
   "name": "a) Barnes → Flagg",
   "fp": 12,
   "rest": 100,
   "wert": 1.36,
   "cash": 1.94,
   "gekauft": 0,
   "trades": "20.12. Barnes → Flagg",
   "urteil": "Meiste Geld, aber Dallas spielt erst Mi und hat weniger Spiele."
  },
  {
   "name": "b) Barnes → Tatum",
   "fp": 49,
   "rest": 0,
   "wert": 0.81,
   "cash": 3.07,
   "gekauft": 0,
   "trades": "20.12. Barnes → Tatum",
   "urteil": "Gleich stark wie Barnes, viel Cash für spätere Schritte."
  },
  {
   "name": "d) Keine Trades",
   "fp": 0,
   "rest": 0,
   "wert": 0,
   "cash": 1.67,
   "gekauft": 0,
   "trades": "–",
   "urteil": "Barnes fällt aus und verliert Wert."
  }
 ],
 "road": {
  "basis": {
   "gameday": "2026-12-12",
   "me": 6903.5,
   "top": 7450.5,
   "meG": 332,
   "topG": 353,
   "meFpg": 20.79,
   "topFpg": 21.11
  },
  "kern": "Platz 1 ist jetzt SuperTrooper (8.556,5); Rückstand 741 FP (Soll für 20.12. waren ~445 – Ausfälle Doncic, Barnes, Shannon, Beringer, Mitchell). Er hat ~24 Spiele mehr (395 gegen 371) und 21,66 gegen 21,06 FP/G. Mit Giannis projiziert der Kader ~23,0 FP/G. Überholen geht nur mit mehr Spielen: Ausfälle sofort ersetzen.",
  "weg": [
   {
    "wann": "So 20.12. vor 22:00",
    "was": "Barnes → Giannis",
    "warum": "Verletzten Star gegen den stärksten bezahlbaren F tauschen, +0,51 Mio."
   },
   {
    "wann": "laufend",
    "was": "Volumen: 1 Trade als Reserve",
    "warum": "Jeder Ausfall über ~1 Woche sofort ersetzen – Spiele sind der größte Hebel."
   },
   {
    "wann": "Ende Dezember / Januar",
    "was": "Beringer, Demin, Missi ersetzen",
    "warum": "Die drei schwächsten Plätze (11–14 FP/G). Geld aus fallenden Spielern (Lendeborg) oder Sprung-Radar."
   },
   {
    "wann": "laufend",
    "was": "Sprung-Radar nutzen",
    "warum": "Rückkehrer vor dem 6. Spiel kaufen bringt Teamwert."
   }
  ],
  "soll": [
   {
    "d": "2026-12-20",
    "gap": 741
   },
   {
    "d": "2027-01-03",
    "gap": 600
   },
   {
    "d": "2027-01-17",
    "gap": 430
   },
   {
    "d": "2027-02-01",
    "gap": 250
   },
   {
    "d": "2027-02-21",
    "gap": 0
   },
   {
    "d": "2027-03-15",
    "gap": -260
   },
   {
    "d": "2027-04-11",
    "gap": -560
   }
  ],
  "szenarien": [
   {
    "name": "Er 21,1 FP/G · du 92 % Spiele + Queen",
    "ueber": "~20.01.",
    "me": 25202,
    "top": 24018,
    "ziel": true
   },
   {
    "name": "Er 21,5 · du 92 % + Queen",
    "ueber": "~28.01.",
    "me": 25202,
    "top": 24324
   },
   {
    "name": "Er 22,0 · du 92 % + Queen",
    "ueber": "~15.02.",
    "me": 25202,
    "top": 24717
   },
   {
    "name": "Er 22,5 · du 92 % + Queen",
    "ueber": "~26.03.",
    "me": 25202,
    "top": 25110
   },
   {
    "name": "Er 21,1 · du 86 % (bisher) + Queen",
    "ueber": "~21.02.",
    "me": 24414,
    "top": 24018
   },
   {
    "name": "Er 21,5 · du 86 % + Queen",
    "ueber": "~26.03.",
    "me": 24414,
    "top": 24324
   },
   {
    "name": "Er 21,1 · keine Trades mehr, 86 %",
    "ueber": "~24.03.",
    "me": 24120,
    "top": 24018
   },
   {
    "name": "Er 21,1 · du 80 % Spiele",
    "ueber": "nicht",
    "me": 22853,
    "top": 24018
   }
  ],
  "bedingungen": [
   "Ausfälle über ~1 Woche sofort ersetzen (deshalb die Reserve) – Ziel ≥ 92 % der möglichen Spiele.",
   "Doncic ab ~14.12. zurück; Shannon und Beringer (Knie) nur kurz raus.",
   "Missi → Queen am 20.12.; danach Demin/Beringer ersetzen, sobald das Geld reicht.",
   "Der Spitzenreiter bleibt unter ~22 FP/G und ~6,5 Spielen pro Tag."
  ],
  "grenzen": "Kader des Spitzenreiters nicht einsehbar; Szenarien über seinen FP/G-Schnitt und sein bisheriges Tempo (6,54 Spiele/Tag). Deine Werte: Projection pro Spiel × Spielplan × Verfügbarkeit (≥ 85 %). Spitzenreiter wechselt (BW_Allstars, MortyJerks, FStoffers liegen 50 FP auseinander)."
 },
 "werte": {
  "tage": [
   "13.12.",
   "20.12.",
   "27.12.",
   "03.01."
  ],
  "spieler": [
   {
    "name": "Darius Acuff Jr.",
    "pos": "G",
    "team": "SAC",
    "real": 26,
    "proj": 26.7,
    "val": [
     8.65,
     8.68,
     8.7,
     8.73
    ],
    "inj": ""
   },
   {
    "name": "Luka Doncic",
    "pos": "G",
    "team": "LAL",
    "real": 40.4,
    "proj": 41.7,
    "val": [
     14.91,
     14.99,
     15.03,
     15.08
    ],
    "inj": "GTD"
   },
   {
    "name": "Brayden Burries",
    "pos": "G",
    "team": "MIL",
    "real": 16.7,
    "proj": 17.3,
    "val": [
     4.93,
     4.95,
     4.97,
     4.99
    ],
    "inj": ""
   },
   {
    "name": "Terrence Shannon Jr.",
    "pos": "G",
    "team": "MIN",
    "real": 15.2,
    "proj": 15.9,
    "val": [
     4.35,
     4.37,
     4.39,
     4.41
    ],
    "inj": "Out bis 14.12."
   },
   {
    "name": "Egor Demin",
    "pos": "G",
    "team": "BKN",
    "real": 10,
    "proj": 11.5,
    "val": [
     2.27,
     2.36,
     2.42,
     2.47
    ],
    "inj": ""
   },
   {
    "name": "Davion Mitchell",
    "pos": "G",
    "team": "MIA",
    "real": 24.8,
    "proj": 24.4,
    "val": [
     8.23,
     8.21,
     8.19,
     8.18
    ],
    "inj": ""
   },
   {
    "name": "Yaxel Lendeborg",
    "pos": "F",
    "team": "GSW",
    "real": 24.6,
    "proj": 25.2,
    "val": [
     8.05,
     8.08,
     8.11,
     8.13
    ],
    "inj": ""
   },
   {
    "name": "Collin Murray-Boyles",
    "pos": "F",
    "team": "TOR",
    "real": 15,
    "proj": 16.4,
    "val": [
     4.17,
     4.25,
     4.31,
     4.34
    ],
    "inj": "GTD"
   },
   {
    "name": "Jaden McDaniels",
    "pos": "F",
    "team": "MIN",
    "real": 24.2,
    "proj": 24.9,
    "val": [
     8.05,
     8.07,
     8.09,
     8.11
    ],
    "inj": ""
   },
   {
    "name": "Julius Randle",
    "pos": "F",
    "team": "BKN",
    "real": 24.6,
    "proj": 26.4,
    "val": [
     8.2,
     8.3,
     8.38,
     8.44
    ],
    "inj": ""
   },
   {
    "name": "Scottie Barnes",
    "pos": "F",
    "team": "TOR",
    "real": 36.1,
    "proj": 36.5,
    "val": [
     13.02,
     13.05,
     13.08,
     13.09
    ],
    "inj": ""
   },
   {
    "name": "Yves Missi",
    "pos": "C",
    "team": "NOP",
    "real": 13.7,
    "proj": 14.1,
    "val": [
     3.73,
     3.77,
     3.79,
     3.81
    ],
    "inj": ""
   },
   {
    "name": "Day'Ron Sharpe",
    "pos": "C",
    "team": "BKN",
    "real": 20.8,
    "proj": 22.2,
    "val": [
     6.56,
     6.63,
     6.68,
     6.73
    ],
    "inj": ""
   },
   {
    "name": "Joan Beringer",
    "pos": "C",
    "team": "MIN",
    "real": 13.9,
    "proj": 14.9,
    "val": [
     3.7,
     3.74,
     3.77,
     3.8
    ],
    "inj": "Out bis 14.12."
   },
   {
    "name": "Kel'el Ware",
    "pos": "C",
    "team": "MIL",
    "real": 18.1,
    "proj": 20.5,
    "val": [
     5.81,
     5.89,
     5.96,
     6.03
    ],
    "inj": ""
   },
   {
    "name": "Derik Queen",
    "pos": "C",
    "team": "NOP",
    "real": 17.5,
    "proj": 18.2,
    "val": [
     5.22,
     5.26,
     5.28,
     5.3
    ],
    "inj": ""
   },
   {
    "name": "Mikel Brown Jr.",
    "pos": "G",
    "team": "BKN",
    "real": 13.8,
    "proj": 15.8,
    "val": [
     3.87,
     3.99,
     4.07,
     4.13
    ],
    "inj": ""
   },
   {
    "name": "Jakob Poeltl",
    "pos": "C",
    "team": "TOR",
    "real": 17.9,
    "proj": 19.4,
    "val": [
     5.4,
     5.48,
     5.54,
     5.58
    ],
    "inj": ""
   }
  ]
 },
 "beobachten": [
  "Barnes (Knie überstreckt): Rückkehr offen; Toronto spielt Mi/Do, dann 27.12.",
  "Doncic: Pause im Back-to-back, wohl Di 22.12. zurück.",
  "Davion Mitchell (Oberschenkel, GTD).",
  "Shannon (Handgelenk) und Beringer (Knie, bis ~25.12.).",
  "Queen: zuletzt nur 16–18 Min – kein Kaufziel mehr.",
  "Lendeborg fällt 8,04 → ~7,53, zuletzt 6 und 15 Punkte."
 ],
 "regeln": [
  "Trades wirken täglich 22:00; Gratis-Trade und neue Gehälter So 22:00 → Sonntags-Trade wirkt Mo 22:00.",
  "Gehälter gelten eine Woche; Neuberechnung ab 6 Spielen, Stichtag So ~12:00 (FP-Update).",
  "Preis = Formel + Transfer-Rest der Vorwoche + ~0,11 je 100 neue Netto-Transfers.",
  "1 Trade (oder ≥ 1,5 Cash) immer als Reserve.",
  "Nach jedem Trade „Trades bestätigen“ und prüfen."
 ],
 "next": "Sonntag 20.12.: Barnes → Giannis bis 21:30 eintragen und bestätigen. Danach So 27.12. Prüfliste für Beringer/Missi."
};
