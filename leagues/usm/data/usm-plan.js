// US-Manager — Trade-Plan (Plan-Seite usmplan). Von Claude gepflegt, Stand 23.12.2026.
// Die Werte-Tabelle rechnet die Seite selbst (Kader + P.kandidaten), hier stehen nur Plan und Text.
const USM_PLAN = {
 "stand": "2026-12-23T05:42:07.490Z",
 "bis": "10.01.",
 "daten": "Rangliste und Kader 22.12. (Spieltag 21.12.), Gehälter vom 20.12., Boxscores bis 22.12., Verletzungen 23.12.",
 "ziel": "Maximale Fantasy-Punkte und Platz 1. Teamwert nur als Mittel. Immer 1 Trade als Reserve für Ausfälle halten (Beyaz, 12.12.).",
 "basis": {
  "fp": 3312,
  "rest": 13236,
  "wert": 108.56
 },
 "ergebnis": {
  "fp": 3314,
  "rest": 13688,
  "wert": 108.61,
  "cash": 0.13
 },
 "steps": [
  {
   "done": true,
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
   "done": true,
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
   "out": "Shannon Jr., Terrence",
   "outSal": 4.24,
   "in": "Camara, Toumani",
   "inSal": 4.42,
   "cashAfter": 0.03,
   "wirksam": "So 27.12. 22:00",
   "spiele": "Bis Sonntag spielen beide noch 2× – Warten kostet nur ~10 FP und hält die Reserve für Ausfälle. Kommt der Weihnachts-Trade, sofort damit machen.",
   "warum": "Shannon (15,0 FP/G in 25 Min) verliert Minuten, sobald DiVincenzo (~03.01.) und Edwards (Mitte bis Ende Januar) zurück sind. Camara ist Stammspieler mit 32 Min und hat alle 29 Spiele gemacht: ~+150 FP bis Saisonende, bei kleinerer Shannon-Rolle eher +230.",
   "alternativen": "John Collins 4,31 (etwas mehr Wert, aber Duren und Cunningham kommen zurück) · Mitchell → LaMelo Ball (+0,7 Wert und +1,0 Cash, aber keine Punkte) · Mitchell → Naz Reid (macht 2,2 Mio frei).",
   "risiko": "Danach nur 0,03 Cash. Lillard soll um den 02.01. zurückkommen, das kostet Camara eher Würfe als Minuten."
  },
  {
   "date": "2027-01-03",
   "label": "Sa 02.01. 22:00 bis So 03.01. 21:30",
   "trade": "Gratis-Trade vom 27.12.",
   "out": "Missi, Yves",
   "outSal": 3.71,
   "in": "Maluach, Khaman",
   "inSal": 3.3,
   "cashAfter": 0.44,
   "wirksam": "So 03.01. 22:00",
   "spiele": "Maluach: ~23 Min zuletzt, 29 Spiele. Missi: ~19 Min zuletzt, nur 19 Spiele.",
   "warum": "Missi hat den niedrigsten Restwert im Kader. Der Tausch bringt ~+130 FP, vor allem durch mehr Spiele, und macht 0,4 Mio für Naz Reid frei.",
   "alternativen": "Risacher, Shead, LaRavia (alle 3,4–3,8 Mio und ähnlich stark).",
   "risiko": "Mark Williams (Schulter) soll Anfang Februar zurückkommen, dann weniger Minuten für Maluach."
  },
  {
   "date": "2027-01-10",
   "label": "Sa 09.01. 22:00 bis So 10.01. 21:30",
   "trade": "Gratis-Trade vom 03.01.",
   "out": "Suggs, Jalen",
   "outSal": 5.84,
   "in": "Reid, Naz",
   "inSal": 6.16,
   "cashAfter": 0.13,
   "wirksam": "So 10.01. 22:00",
   "spiele": "Reid: 36 Min zuletzt, 28 Spiele. Suggs: 20 Spiele.",
   "warum": "Suggs nimmt am 27.12. noch den Sprung auf ~5,84 mit. Danach kommen Banchero und Wagner zurück (ESPN ~29.12.), dann bekommt er weniger Würfe. Reid: 21,8 FP/G Projektion und fast jedes Spiel, ~+180 FP.",
   "alternativen": "Daniss Jenkins, Gobert (~5,7–5,8), falls Reid zu teuer wird.",
   "risiko": "Fällt Suggs bis dahin unter ~5,7, reicht es nicht für Reid."
  }
 ],
 "szenarien": [
  {
   "name": "Plan: Shannon → Camara, Missi → Maluach, Suggs → Naz Reid",
   "fp": 2,
   "rest": 452,
   "wert": 0.05,
   "cash": 0.13,
   "gekauft": 0,
   "trades": "27.12. · 03.01. · 10.01.",
   "urteil": "Meiste Punkte, jeder Schritt lohnt sich auch allein. Jeden Sonntag bleibt eine Reserve."
  },
  {
   "name": "Mitchell → Naz Reid, Missi → Jenkins, Shannon → Camara",
   "fp": 42,
   "rest": 391,
   "wert": 0.29,
   "cash": 0.19,
   "gekauft": 0,
   "trades": "27.12. · 03.01. · 10.01.",
   "urteil": "Fast gleich gut; Suggs bleibt im Kader."
  },
  {
   "name": "Geld zuerst: Mitchell → LaMelo Ball, Missi → Camara, Suggs → Naz Reid",
   "fp": 23,
   "rest": 372,
   "wert": 0.72,
   "cash": 0.18,
   "gekauft": 0,
   "trades": "27.12. · 03.01. · 10.01.",
   "urteil": "Mehr Teamwert, aber der erste Trade bringt keine Punkte. Lohnt sich erst, wenn Ball ~28 FP/G hält."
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
  "kern": "Platz 1 (MortyJerks) ist 829 FP weg, am 12.12. waren es 547. Zwei Gründe: Er hat 27 Spiele mehr (97 % der möglichen, du 91 %) und 0,6 FP/G mehr. Dein Kader projiziert jetzt 23,2 FP/G statt der bisherigen 21,1, mit dem Plan 23,5. Das reicht zum Aufholen, aber noch nicht zum Überholen – dafür braucht es rund 24 FP/G und mindestens 92 % der Spiele.",
  "weg": [
   {
    "wann": "Jeden Sonntag 12:00–21:30",
    "was": "Gehaltenen Trade nutzen, neuer kommt um 22:00",
    "warum": "Die FP stehen fest, die Preise sind noch alt: Steiger kaufen, Faller verkaufen. Am 20.12. brachte das ~3,2 Mio Unterschied."
   },
   {
    "wann": "Bis 10.01.",
    "was": "Shannon, Missi und Suggs ersetzen",
    "warum": "Die drei Plätze mit den meisten Ausfällen bzw. schrumpfender Rolle: zusammen ~+450 FP bis Saisonende."
   },
   {
    "wann": "Danach",
    "was": "Demin und einen der 8-Mio-Spieler verbessern",
    "warum": "Demin (~11,6 FP/G) ist der nächste schwache Platz; Geld kommt aus den Sonntags-Sprüngen."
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
  "Weihnachts-Trade: 2023 gab es am 25.12. einen „Surprise Trade“, dieses Jahr sind zwei geheime Termine angekündigt. Kommt er, Shannon → Camara sofort damit machen.",
  "Sharpe (Hüfte) und Shannon (Handgelenk): beide fraglich für die Nacht auf Do.",
  "Murray-Boyles: 37 FP/G in den letzten 4 Spielen, solange Barnes fehlt (Untersuchung ~27.12.). Behalten – auch seine Projektion (20,4) liegt über dem Preis.",
  "Suggs: Banchero und Wagner laut ESPN ab ~29.12. zurück, dann weniger Würfe.",
  "Randle: zuletzt 8 FP in 22 Min, fällt am Sonntag auf ~7,8.",
  "LaMelo Ball: 38 FP/G seit der Rückkehr am 14.12. Hält er das bis Sonntag, wird Mitchell → Ball gleichwertig."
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
  "Toumani Camara",
  "Khaman Maluach",
  "Naz Reid",
  "John Collins",
  "LaMelo Ball",
  "Daniss Jenkins",
  "Ausar Thompson",
  "Zaccharie Risacher",
  "Jamal Shead",
  "Rudy Gobert"
 ]
};
