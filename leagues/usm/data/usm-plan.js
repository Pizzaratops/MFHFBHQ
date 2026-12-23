// US-Manager — Trade-Plan (Plan-Seite usmplan). Von Claude gepflegt, Stand 23.12.2026.
// Die Werte-Tabelle rechnet die Seite selbst (Kader + P.kandidaten), hier stehen nur Plan und Text.
const USM_PLAN = {
 "stand": "2026-12-23T07:15:00+01:00",
 "bis": "10.01.",
 "daten": "Rangliste und Kader 22.12. (Spieltag 21.12.), Gehälter vom 20.12., Boxscores bis 22.12., Verletzungen 23.12.",
 "ziel": "Maximale Fantasy-Punkte und Platz 1. Teamwert nur als Mittel. Immer 1 Trade als Reserve für Ausfälle halten (Beyaz, 12.12.).",
 "basis": {
  "fp": 3312,
  "rest": 13236,
  "wert": 108.56
 },
 "ergebnis": {
  "fp": 3333,
  "rest": 13428,
  "wert": 109.28,
  "cash": 0.49
 },
 "steps": [
  {
   "date": "2026-12-20",
   "label": "So 20.12. vor 22:00 (gekaufter Trade)",
   "trade": "Trade gekauft (1,5)",
   "out": "Barnes, Scottie",
   "outSal": 13.01,
   "in": "Flagg, Cooper",
   "inSal": 12.74,
   "cashAfter": 0.44,
   "wirksam": "So 20.12. 22:00",
   "spiele": "Dallas spielte erst wieder am Mi 23.12., Barnes fehlt mindestens bis zur Untersuchung um den 27.12.",
   "warum": "Barnes verletzt und im Preis fallend (13,01 → 12,65), Flagg vor dem Sprung (12,74 → 13,80).",
   "alternativen": "Giannis (mehr FP in der ersten Woche, aber 1,9 Mio weniger Gesamtwert) · Tatum.",
   "risiko": "Flagg hatte in der Vorsaison längere Ausfälle."
  },
  {
   "date": "2026-12-20",
   "label": "So 20.12. vor 22:00 (Reserve-Trade)",
   "trade": "gehaltener Gratis-Trade",
   "out": "Beringer, Joan",
   "outSal": 3.66,
   "in": "Suggs, Jalen",
   "inSal": 3.89,
   "cashAfter": 0.21,
   "wirksam": "So 20.12. 22:00",
   "spiele": "Beringer Out (Knie), danach nur dritter Center.",
   "warum": "Größter Sprung der Woche: Suggs 3,89 → 5,39. Beringer fiel auf 3,36.",
   "alternativen": "Scheierman (+0,6) · Morant (nicht bezahlbar).",
   "risiko": "Suggs profitiert vom Ausfall von Banchero und Wagner (beide laut ESPN ab ~29.12. zurück)."
  },
  {
   "date": "2026-12-27",
   "label": "Sa 26.12. 22:00 bis So 27.12. 21:30",
   "trade": "gehaltener Gratis-Trade (neuer kommt So 22:00)",
   "out": "Mitchell, Davion",
   "outSal": 8.28,
   "in": "Ball, LaMelo",
   "inSal": 7.27,
   "cashAfter": 1.22,
   "wirksam": "So 27.12. 22:00",
   "spiele": "Bis Sonntag spielen beide 2×, danach bis 10.01. MIN und MIA je 7×.",
   "warum": "Ball 7,27 → ~7,80, Mitchell 8,28 → ~8,08: +0,7 Wert und +1,0 Cash für den nächsten Schritt. Der Tausch selbst bringt kaum Punkte (Projektion 25,7 gegen 24,3 FP/G, dafür mehr Ausfallrisiko) – er bezahlt den nächsten. Den Sprung gibt es nur an diesem Sonntag.",
   "alternativen": "Mitchell → Ausar Thompson (+2,4 FP/G, aber kein Cash) · Shannon → Camara (sicherste Punkte, kein Cash). Endgültige Wahl erst So ab 12:00 mit festen FP.",
   "risiko": "Ball: 7 Spiele Pause wegen Knöchel bis 14.12. Seine 38 FP/G seit der Rückkehr sind eine Serie, kein neues Niveau (Saison 23,6). Edwards kommt laut Shams Mitte bis Ende Januar zurück → vorher wieder verkaufen."
  },
  {
   "date": "2027-01-03",
   "label": "Sa 02.01. 22:00 bis So 03.01. 21:30 (früher, falls ein Weihnachts-Trade kommt)",
   "trade": "Gratis-Trade vom 27.12.",
   "out": "Missi, Yves",
   "outSal": 3.71,
   "in": "Camara, Toumani",
   "inSal": 4.44,
   "cashAfter": 0.49,
   "wirksam": "So 03.01. 22:00",
   "spiele": "Camara: Stammspieler, 32 Min im Schnitt, alle Spiele gemacht. Missi: Ersatz-Center, ~19 Min, fehlte schon 11-mal.",
   "warum": "Schwächsten Platz ersetzen: 14,4 → 17,2 FP/G und deutlich mehr Spiele (~+210 FP bis Saisonende). Das Geld kommt aus Mitchell → Ball.",
   "alternativen": "Shannon statt Missi abgeben (DiVincenzo und Edwards kommen im Januar zurück) · Duncan Robinson, Mikel Brown Jr., Jaren Jackson Jr. (noch Minuten-Limit).",
   "risiko": "Danach nur noch 2 Center im Kader (Minimum)."
  }
 ],
 "szenarien": [
  {
   "name": "Plan: Mitchell → Ball, dann Missi → Camara",
   "fp": 21,
   "rest": 192,
   "wert": 0.72,
   "cash": 0.49,
   "gekauft": 0,
   "trades": "27.12. + 03.01.",
   "urteil": "Punkte und Geld; jeden Sonntag bleibt um 22:00 eine Reserve."
  },
  {
   "name": "Nur Punkte: Shannon → Camara, dann Missi → Claxton",
   "fp": 16,
   "rest": 232,
   "wert": 0.05,
   "cash": 0.1,
   "gekauft": 0,
   "trades": "27.12. + 03.01.",
   "urteil": "Etwa gleich viele Punkte, aber kein Geld für spätere Schritte."
  },
  {
   "name": "Mitchell → Ausar Thompson, dann Missi → Claxton",
   "fp": 37,
   "rest": 180,
   "wert": 0.25,
   "cash": 0.17,
   "gekauft": 0,
   "trades": "27.12. + 03.01.",
   "urteil": "Gleichwertig, wenn Ball sich verletzt oder schwach spielt."
  },
  {
   "name": "Keine Trades",
   "fp": 0,
   "rest": 0,
   "wert": 0,
   "cash": 0.21,
   "gekauft": 0,
   "trades": "–",
   "urteil": "Teamwert steigt trotzdem (~+1,2 am 27.12.)."
  }
 ],
 "road": {
  "basis": {
   "gameday": "2026-12-21",
   "me": 8278,
   "top": 9106.5,
   "meG": 392,
   "topG": 419,
   "meFpg": 21.12,
   "topFpg": 21.73
  },
  "kern": "Platz 1 (MortyJerks) ist 829 FP weg, am 12.12. waren es 547. Zwei Gründe: Er hat 27 Spiele mehr (97 % der möglichen, du 91 %) und 0,6 FP/G mehr. Dein Kader projiziert jetzt 23,2 FP/G statt der bisherigen 21,1. Das reicht zum Aufholen, aber nicht zum Überholen – dafür braucht es rund 24 FP/G und mindestens 92 % der Spiele.",
  "weg": [
   {
    "wann": "Jeden Sonntag 12:00–21:30",
    "was": "Gehaltenen Trade nutzen, neuer kommt um 22:00",
    "warum": "Die FP stehen fest, die Preise sind noch alt: Steiger kaufen, Faller verkaufen. Am 20.12. brachte das ~3,2 Mio Unterschied."
   },
   {
    "wann": "Bis Mitte Januar",
    "was": "Schwächste Plätze ersetzen (Missi, Shannon, Demin)",
    "warum": "Jeder Schritt von ~14 auf ~17–18 FP/G bringt ~150–220 FP bis Saisonende."
   },
   {
    "wann": "Vor Edwards’ Rückkehr (Mitte/Ende Januar)",
    "was": "Ball wieder verkaufen",
    "warum": "Mit Edwards sinken Balls Würfe; vorher ist der Preis am höchsten."
   },
   {
    "wann": "laufend",
    "was": "Ausfälle über ~1 Woche sofort ersetzen",
    "warum": "Spiele sind der größte Hebel: 1 Prozentpunkt mehr Spiele ≈ 190 FP bis Saisonende."
   }
  ],
  "soll": [
   {
    "d": "2026-12-21",
    "gap": 829
   },
   {
    "d": "2027-01-03",
    "gap": 722
   },
   {
    "d": "2027-01-17",
    "gap": 604
   },
   {
    "d": "2027-01-31",
    "gap": 485
   },
   {
    "d": "2027-02-14",
    "gap": 366
   },
   {
    "d": "2027-02-28",
    "gap": 296
   },
   {
    "d": "2027-03-14",
    "gap": 182
   },
   {
    "d": "2027-03-28",
    "gap": 64
   },
   {
    "d": "2027-04-11",
    "gap": -61
   }
  ],
  "szenarien": [
   {
    "name": "Du 24,0 FP/G bei 92 % · er 22,3 bei 94 %",
    "ueber": "~05.04. (knapp)",
    "me": 25854,
    "top": 25792,
    "ziel": true
   },
   {
    "name": "Du 24,5 bei 93 % · er 22,3",
    "ueber": "~26.02.",
    "me": 26415,
    "top": 25792
   },
   {
    "name": "Du 24,0 bei 92 % · er 21,7 (wie bisher)",
    "ueber": "~03.03.",
    "me": 25854,
    "top": 25343
   },
   {
    "name": "Kader von heute (23,2) bei 92 % · er 22,3",
    "ueber": "nicht",
    "me": 25268,
    "top": 25792
   },
   {
    "name": "Du 24,0, aber nur 88 % der Spiele · er 22,3",
    "ueber": "nicht",
    "me": 25090,
    "top": 25792
   },
   {
    "name": "Du 24,0 bei 92 % · er 23,0",
    "ueber": "nicht",
    "me": 25854,
    "top": 26316
   }
  ],
  "bedingungen": [
   "Kader auf ≥ 24 FP/G bringen (heute 23,2) – das sind etwa 4–5 gute Tausche.",
   "Mindestens 92 % der möglichen Spiele (bisher 91 %).",
   "Den Sonntag jede Woche nutzen; Trades nicht verfallen lassen oder verpassen.",
   "Platz 1 bleibt unter ~22,5 FP/G."
  ],
  "grenzen": "Kader der Spitze nicht einsehbar; gerechnet mit seinem FP/G-Schnitt und Anteil der gespielten Spiele. Die Führung wechselt oft (seit 12.12.: BW_Allstars, SuperTrooper, MortyJerks), der Rückstand kann also auch gegen einen anderen gelten."
 },
 "beobachten": [
  "Weihnachts-Trade: 2023 gab es am 25.12. einen „Surprise Trade“, dieses Jahr sind zwei geheime Termine angekündigt. Kommt er, Mitchell → Ball sofort damit machen.",
  "Sharpe (Hüfte) und Shannon (Handgelenk): beide fraglich für die Nacht auf Do.",
  "Murray-Boyles: 37 FP/G in den letzten 4 Spielen, solange Barnes fehlt (Untersuchung ~27.12.). Behalten – auch seine Projektion (20,4) liegt über dem Preis; Minuten nach Barnes’ Rückkehr beobachten.",
  "Suggs: Banchero und Wagner laut ESPN ab ~29.12. zurück, dann weniger Würfe.",
  "Shannon: DiVincenzo (~03.01.) und Edwards (Mitte/Ende Januar) kosten Minuten.",
  "Randle: zuletzt 8 FP in 22 Min, fällt am Sonntag auf ~7,8."
 ],
 "regeln": [
  "Trades wirken täglich 22:00; Gratis-Trade und neue Gehälter So 22:00.",
  "Bestes Fenster: Sa 22:00 bis So 21:30 – Trade gilt ab So 22:00, Preise sind noch die alten.",
  "Preis = Formel + Transfer-Rest der Vorwoche + Kauf-Zuschlag bei großen Sprüngen (+0,1 ab ~1,2 Mio).",
  "Heiße Serien nicht bezahlen: Die letzten 5 Spiele sagen neben Saisonschnitt und Minuten fast nichts über die nächsten aus (981 Fälle dieser Saison).",
  "1 Trade immer als Reserve.",
  "Nach jedem Trade „Trades bestätigen“ und prüfen."
 ],
 "next": "Nächster Termin: So 27.12. ab 12:00 – FP stehen fest, dann endgültige Wahl. Eintragen bis 21:30.",
 "kandidaten": [
  "LaMelo Ball",
  "Toumani Camara",
  "Ausar Thompson",
  "Nicolas Claxton",
  "Naz Reid",
  "Mikel Brown Jr.",
  "Duncan Robinson",
  "Jaren Jackson Jr.",
  "Ryan Rollins",
  "Kingston Flemings"
 ]
};
