// US-Manager — Trade-Plan (Plan-Seite usmplan). Von Claude gepflegt, Stand 13.12.2026.
const USM_PLAN = {
 "stand": "2026-12-13T13:30:00+01:00",
 "bis": "03.01.",
 "daten": "Rangliste 13.12. (Spieltag 12.12.), Boxscores bis 12.12., ESPN-Verletzungen 13.12. 05:00, Gehälter laut Formel ab 13.12. 22:00 (Stichtag vorbei, FP fix)",
 "ziel": "Maximale Fantasy-Punkte und Platz 1. Teamwert nur als Mittel. Immer 1 Trade als Reserve für Ausfälle halten (Beyaz, 12.12.).",
 "basis": {
  "fp": 3235,
  "rest": 13981,
  "wert": 106.34
 },
 "ergebnis": {
  "fp": 3274,
  "rest": 14234,
  "wert": 107.83,
  "cash": 0.18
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
   "label": "So 20.12. nach 22:00",
   "trade": "1 von 2 Trades (1 bleibt Reserve)",
   "out": "Missi, Yves",
   "outSal": 3.77,
   "in": "Queen, Derik",
   "inSal": 5.26,
   "cashAfter": 0.18,
   "wirksam": "Mo 21.12. 22:00",
   "spiele": "Gleiches Team (NOP), es geht kein Spiel verloren. NOP 3 Spiele bis 27.12.",
   "warum": "Missi ist Backup (zuletzt 13–20 Min, 6–13 FP) und verliert jede Woche Wert (5,16 → 3,73). Queen ist Starter (15–31 Min, ~18 FP/G Projection). +~250 FP Rest-Saison. Gratis-Trade 13.12. wird gehalten → am 20.12. sind 2 Trades da, einer bleibt Reserve.",
   "alternativen": "Poeltl (TOR, ~5,48, 19,4 FP/G Projection) wenn das Budget reicht · Hayes (UTA, ~5,07) · sofort heute statt am 20.12.: +~22 FP, aber diese Woche ohne Reserve.",
   "risiko": "Queens Minuten schwanken (15–31). Am 20.12. Preise und Rolle neu prüfen (Prüfliste)."
  }
 ],
 "szenarien": [
  {
   "name": "c) Plan: Missi → Queen am 20.12., 1 Trade Reserve",
   "fp": 39,
   "rest": 253,
   "wert": 1.49,
   "cash": 0.18,
   "gekauft": 0,
   "trades": "12.12. Flagg → Barnes (erledigt) · 20.12. Missi → Queen",
   "urteil": "Sicher: jede Woche ein Trade für Ausfälle offen."
  },
  {
   "name": "a) Missi → Queen schon heute",
   "fp": 61,
   "rest": 253,
   "wert": 1.49,
   "cash": 0.18,
   "gekauft": 0,
   "trades": "13.12. Missi → Queen",
   "urteil": "+~22 FP mehr, aber bis 20.12. nur der Kauf-Trade (1,5) als Reserve – Cash 1,67 reicht genau dafür."
  },
  {
   "name": "b) Keine Trades",
   "fp": 0,
   "rest": 0,
   "wert": 0,
   "cash": 1.67,
   "gekauft": 0,
   "trades": "–",
   "urteil": "Missi bleibt das schwächste Glied und verliert weiter Wert."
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
  "kern": "Rückstand 547 FP auf Platz 1 (BW_Allstars). Davon ~440 FP aus Volumen (21 Spiele weniger: 332 gegen 353) und ~105 aus Qualität (20,79 gegen 21,11 FP/G). Der jetzige Kader projiziert aber ~22,9 FP/G – pro Spiel bist du ab jetzt besser. Entscheidend ist das Volumen: Bei 86 % Spielen (bisheriges Tempo) gehst du erst im März vorbei, bei 92 % schon Mitte/Ende Januar.",
  "weg": [
   {
    "wann": "laufend",
    "was": "Volumen: 1 Trade als Reserve",
    "warum": "Jeder Ausfall über ~1 Woche sofort ersetzen. 6 Prozentpunkte mehr Spiele (86 → 92 %) bringen ~+800 FP Rest-Saison – mehr als jeder Einzeltausch."
   },
   {
    "wann": "So 20.12.",
    "was": "Missi → Queen",
    "warum": "Schwächstes Glied raus, +~250 FP Rest-Saison, gleiches Team."
   },
   {
    "wann": "Ende Dezember / Januar",
    "was": "Demin und Beringer ersetzen",
    "warum": "Die beiden schwächsten Plätze (11,5 und 14,9 FP/G). Dafür Geld aus steigenden Werten (Barnes, Randle, Lendeborg, Ware) oder einem fallenden Spieler (Davion Mitchell) holen."
   },
   {
    "wann": "laufend",
    "was": "Sprung-Radar nutzen",
    "warum": "Rückkehrer vor dem 6. Spiel kaufen bringt Teamwert, wenn ein Gratis-Trade übrig ist."
   },
   {
    "wann": "~20.01.",
    "was": "Überholen (Ziel-Szenario)",
    "warum": "Bei 92 % Volumen und er bei 21,1 FP/G."
   }
  ],
  "soll": [
   {
    "d": "2026-12-13",
    "gap": 547
   },
   {
    "d": "2026-12-20",
    "gap": 445
   },
   {
    "d": "2027-01-03",
    "gap": 245
   },
   {
    "d": "2027-01-20",
    "gap": 0
   },
   {
    "d": "2027-02-15",
    "gap": -375
   },
   {
    "d": "2027-03-15",
    "gap": -780
   },
   {
    "d": "2027-04-11",
    "gap": -1170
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
  "Doncic (GTD): Rückkehr ~14.12.",
  "Shannon und Beringer (Knie, Out bis ~14.12.): dauert es länger → Reserve-Trade nutzen.",
  "Murray-Boyles (GTD).",
  "Queen: Minuten bis 20.12. (Starter oder Bank?).",
  "Davion Mitchell fällt (8,84 → 8,23): Verkaufskandidat, wenn ein Upgrade Geld braucht."
 ],
 "regeln": [
  "Trades wirken täglich 22:00; Gratis-Trade und neue Gehälter So 22:00 → Sonntags-Trade wirkt Mo 22:00.",
  "Gehälter gelten eine Woche; Neuberechnung ab 6 Spielen, Stichtag So ~12:00 (FP-Update).",
  "Preis = Formel + Transfer-Rest der Vorwoche + ~0,11 je 100 neue Netto-Transfers.",
  "1 Trade (oder ≥ 1,5 Cash) immer als Reserve.",
  "Nach jedem Trade „Trades bestätigen“ und prüfen."
 ],
 "next": "Sonntagscheck 20.12. nach 22:00: Prüfliste für Missi → Queen mit echten Preisen."
};
