// US-Manager — Trade-Plan (Plan-Seite usmplan). Von Claude gepflegt, Stand 25.12.2026.
// Die Werte-Tabelle, die Abstände und der Tempo-Vergleich rechnet die Seite selbst, hier stehen nur Plan und Text.
const USM_PLAN = {
 "stand": "2026-12-25T05:42:19.458Z",
 "bis": "17.01.",
 "daten": "Rangliste und Kader 25.12. 06:29 (Spieltag 23.12.), Gehälter vom 20.12., Boxscores bis 23.12., Verletzungen und News 25.12.",
 "ziel": "Maximale Fantasy-Punkte und Platz 1. Teamwert nur als Mittel. Immer 1 Trade als Reserve für Ausfälle halten (Beyaz, 12.12.).",
 "basis": {
  "fp": 3635,
  "rest": 11952,
  "wert": 109.53
 },
 "ergebnis": {
  "fp": 3812,
  "rest": 12553,
  "wert": 109.88,
  "cash": 0.09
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
   "date": "2026-12-25",
   "label": "Heute, Fr 25.12. vor 22:00",
   "trade": "gehaltener Gratis-Trade (neuer kommt So 22:00)",
   "out": "Doncic, Luka",
   "outSal": 14.77,
   "in": "Jokic, Nikola",
   "inSal": 13.96,
   "cashAfter": 1.02,
   "wirksam": "Fr 25.12. 22:00",
   "spiele": "Jokic spielt heute Nacht um 04:30 bei Golden State, das zählt schon (~36 FP). Doncic fehlt heute sicher, seine nächste Chance ist Mo 28.12. 03:00 gegen Memphis. Klappt es heute nicht: Bis So 21:30 gelten dieselben Preise, dann fehlt nur das Spiel heute Nacht.",
   "warum": "Pro Spiel liegen beide fast gleichauf (erwartet 37,6 und 39,2 FP/G), aber Jokic hat alle 28 Spiele gemacht und Doncic 25 von 30. Die Prellung ist seine zweite Verletzung am rechten Bein im Dezember, und sein Preis fällt am Sonntag auf ~14,4. Bis Saisonende ~+180 FP, dazu 0,8 Mio für Camara am 03.01.",
   "alternativen": "Shannon → Camara zuerst: bringt bis zum 03.01. fast nichts, weil Minnesota nächste Woche viermal spielt und Portland dreimal · Mitchell → Naz Reid zuerst: bis Saisonende gleich gut, hilft aber nicht, falls Doncic länger fehlt · Doncic → Towns: 3,5 Mio frei, dafür sofort weniger Punkte.",
   "risiko": "Jokic war zuletzt schwächer (letzte 10 Spiele 33,6 FP/G, Saison 38,1). Bleibt er bei 35,5 und spielt Doncic schon am Montag wieder, sind es nur ~+40 FP. Fehlt Doncic bis zum 4. Januar, sind es ~+330."
  },
  {
   "date": "2027-01-03",
   "label": "Sa 02.01. 22:00 bis So 03.01. 21:30",
   "trade": "Gratis-Trade vom 27.12.",
   "out": "Missi, Yves",
   "outSal": 3.63,
   "in": "Camara, Toumani",
   "inSal": 4.57,
   "cashAfter": 0.08,
   "wirksam": "So 03.01. 22:00",
   "spiele": "Missi hat 20 von 32 Spielen gemacht, Camara alle 30.",
   "warum": "~+310 FP bis Saisonende: erwartet 17,7 statt 14,4 FP/G und fast jedes Spiel. Bis dahin bleibt der Trade vom Sonntag die Reserve.",
   "alternativen": "Kostet Camara ab So 22:00 mehr als ~4,65, reicht das Geld nicht. Dann Suggs → Naz Reid (~6,0 → ~6,3, ~+240 FP) mit 0,7 Mio Puffer.",
   "risiko": "Kommen Morant (Nase) und Lillard (Wade, kein Termin) zurück, wird Camaras Rolle kleiner. Gerechnet ist deshalb mit 17,7 FP/G, nicht mit den 19,4 der letzten 10 Spiele."
  },
  {
   "date": "2027-01-10",
   "label": "Sa 09.01. 22:00 bis So 10.01. 21:30",
   "trade": "Gratis-Trade vom 03.01.",
   "out": "Shannon Jr., Terrence",
   "outSal": 4.2,
   "in": "Flemings, Kingston",
   "inSal": 3.87,
   "cashAfter": 0.41,
   "wirksam": "So 10.01. 22:00",
   "spiele": "Shannon hat 23 von 31 Spielen gemacht, Flemings 25 von 28.",
   "warum": "Kleiner Gewinn (~+80 FP), aber er macht die 0,3 Mio frei, die für Suggs → Naz Reid fehlen.",
   "alternativen": "Wagler (~3,2, macht 1,0 Mio frei, gerade mit der Leiste raus) · Risacher (~3,9, ~+120 FP, dann muss für Suggs ein Guard kommen) · Morez Johnson Jr. (~3,0).",
   "risiko": "DiVincenzo kommt zurück und kostet Shannon eher Minuten, sein Preis kann bis dahin fallen."
  },
  {
   "date": "2027-01-17",
   "label": "Sa 16.01. 22:00 bis So 17.01. 21:30",
   "trade": "Gratis-Trade vom 10.01.",
   "out": "Suggs, Jalen",
   "outSal": 6.14,
   "in": "Reid, Naz",
   "inSal": 6.46,
   "cashAfter": 0.09,
   "wirksam": "So 17.01. 22:00",
   "spiele": "Suggs hat 21 von 29 Spielen gemacht, Reid alle 29.",
   "warum": "~+210 FP bis Saisonende: erwartet 22,4 statt 20,6 FP/G und fast jedes Spiel. Den Sprung auf ~6,0 am 27.12. nimmt Suggs vorher noch mit.",
   "alternativen": "Alexander-Walker (~6,9, ~+230 FP, braucht 0,5 Mio mehr) · Gobert (~6,3).",
   "risiko": "Kommen Wagner und Banchero früher zurück, kann Suggs fallen. Dann diesen Tausch vorziehen."
  }
 ],
 "szenarien": [
  {
   "name": "Plan: Doncic → Jokic, Missi → Camara, Shannon → Flemings, Suggs → Naz Reid",
   "fp": 177,
   "rest": 601,
   "wert": 0.35,
   "cash": 0.09,
   "gekauft": 0,
   "trades": "25.12. · 03.01. · 10.01. · 17.01.",
   "urteil": "Meiste Punkte ohne gekauften Trade. Ab Sonntag steht wieder eine Reserve."
  },
  {
   "name": "Mit Weihnachts-Trade: heute auch Mitchell → Naz Reid, dann Missi → Gobert, Shannon → Flemings, Suggs → Alexander-Walker",
   "fp": 218,
   "rest": 709,
   "wert": 1.13,
   "cash": 0.22,
   "gekauft": 0,
   "trades": "25.12. (2×) · 03.01. · 10.01. · 17.01.",
   "urteil": "Nur falls basketball.de einen Trade verschenkt: ~+150 FP und 0,8 Mio mehr."
  },
  {
   "name": "Shannon → Camara zuerst, dann Missi → Wagler, Doncic → Jokic, Suggs → Naz Reid",
   "fp": 117,
   "rest": 568,
   "wert": 0.5,
   "cash": 0.9,
   "gekauft": 0,
   "trades": "25.12. · 03.01. · 10.01. · 17.01.",
   "urteil": "Camara zuerst, wie am 24.12. geplant: ~90 FP weniger, weil Jokic erst zwei Wochen später kommt."
  },
  {
   "name": "Mitchell → Naz Reid zuerst, dann Missi → Camara, Doncic → Jokic, Suggs → Alexander-Walker",
   "fp": 139,
   "rest": 523,
   "wert": 0.88,
   "cash": 1.38,
   "gekauft": 0,
   "trades": "25.12. · 03.01. · 10.01. · 17.01.",
   "urteil": "Mehr Geld für später, weniger Punkte. Mit weiteren Tauschen bis April gleichwertig."
  },
  {
   "name": "Keine Trades",
   "fp": 0,
   "rest": 0,
   "wert": 0,
   "cash": 0.21,
   "gekauft": 0,
   "trades": "–",
   "urteil": "Teamwert steigt trotzdem (~+1,4 am 27.12.)."
  }
 ],
 "road": {
  "kern": "Pro Spiel hältst du mit den Top 10 mit, dir fehlen Spiele: Die 15 Spieler im Kader haben nur 89 % ihrer möglichen Spiele gemacht, nach den vier geplanten Tauschen wären es 96 %. Platz 1 ist weit weg, dafür bräuchte es ab jetzt etwa 25–26 FP/G. Realistisch sind mit einem guten Tausch pro Woche die Top 50, mit Glück die Top 25.",
  "weg": [
   {
    "wann": "Jeden Sonntag 12:00–21:30",
    "was": "Gehaltenen Trade nutzen, neuer kommt um 22:00",
    "warum": "Die FP stehen fest, die Preise sind noch alt: Steiger kaufen, Faller verkaufen. Seit den beiden Trades vom 20.12. holst du auf die Top 10 auf."
   },
   {
    "wann": "Bis 17.01.",
    "was": "Doncic, Missi, Shannon und Suggs ersetzen",
    "warum": "Sie haben 83 %, 63 %, 74 % und 72 % ihrer Spiele gemacht. Zusammen ~+780 FP bis Saisonende."
   },
   {
    "wann": "Danach",
    "was": "Demin (77 % der Spiele) und einen der 8-Mio-Spieler verbessern",
    "warum": "Alexander-Walker, Gobert und Fears bringen für weniger Geld fast so viel wie Mitchell und McDaniels."
   },
   {
    "wann": "laufend",
    "was": "Ausfälle über ~1 Woche sofort ersetzen",
    "warum": "1 Prozentpunkt mehr Spiele ≈ 180 FP bis Saisonende."
   }
  ],
  "szenarien": [
   {
    "name": "24 FP/G, aber nur 88 % der Spiele",
    "sub": "so lief es seit dem 13.12.",
    "platz": 129,
    "von": 56,
    "bis": 240,
    "top25": "1 %",
    "eins": "0 %"
   },
   {
    "name": "23,5 FP/G bei 94 %",
    "platz": 60,
    "von": 21,
    "bis": 136,
    "top25": "15 %",
    "eins": "0 %"
   },
   {
    "name": "24 FP/G bei 94 %",
    "sub": "Ziel: jede Woche ein guter Tausch",
    "platz": 39,
    "von": 11,
    "bis": 99,
    "top25": "30 %",
    "eins": "< 1 %",
    "ziel": true
   },
   {
    "name": "24,5 FP/G bei 94 %",
    "platz": 23,
    "von": 5,
    "bis": 65,
    "top25": "55 %",
    "eins": "2 %"
   },
   {
    "name": "25 FP/G bei 95 %",
    "platz": 8,
    "von": 1,
    "bis": 31,
    "top25": "85 %",
    "eins": "12 %"
   },
   {
    "name": "25,5 FP/G bei 95 %",
    "platz": 4,
    "von": 1,
    "bis": 21,
    "top25": "93 %",
    "eins": "23 %"
   }
  ],
  "grenzen": "Simulation gegen 700 Teams: heutiger Punktestand plus das Tempo ihrer Ranggruppe seit Ende November, dazu +0,3 FP/G, weil alle Kader besser werden. „Platz“ ist der mittlere Endplatz, darunter der Bereich in 8 von 10 Fällen. Fremde Kader sind nicht einsehbar. Bis zum 23.12. stand hier eine zu optimistische Rechnung: Sie setzte die Spitze mit 22,3 FP/G an, tatsächlich schafft sie 23–24."
 },
 "beobachten": [
  "Doncic: heute Out (Prellung am rechten Oberschenkel), nach der Untersuchung am Donnerstag „day-to-day“. Nächste Chancen: Mo 28.12. 03:00 gegen Memphis, Mi 30.12. gegen Houston.",
  "Weihnachts-Trade: 2023 gab es am 25.12. einen „Surprise Trade“, für 2026 ist nichts angekündigt. Heute um 06:29 stand das Konto bei 1 Trade. Zeigt es 2 an: zusätzlich Mitchell → Naz Reid (8,28 → 6,07).",
  "Shannon: auch heute Out (Handgelenk). DiVincenzo soll heute sein Saisondebüt geben.",
  "Camara: spielt Sa 19:00 in Washington. Morant ist mit gebrochener Nase fraglich, Lillard wartet auf die Freigabe der NBA-Ärzte (Wade, kein Termin).",
  "Murray-Boyles: Barnes wird um den 27.12. neu untersucht, das ist noch kein Rückkehrtermin. Leonard fehlt bis Ende Februar. Behalten.",
  "Suggs: Wagner kehrt nächste Woche ins Training zurück, Banchero rechnet selbst mit etwa zwei Wochen. Bis dahin steigt Suggs eher weiter.",
  "Ware und Burries: Bei Milwaukee fehlen Herro, Jaquez, Ament, LeVert und bis ~12.01. Turner. Bis dahin viele Minuten."
 ],
 "regeln": [
  "Trades wirken täglich 22:00; Gratis-Trade und neue Gehälter So 22:00.",
  "Bestes Fenster: Sa 22:00 bis So 21:30 – Trade gilt ab So 22:00, Preise sind noch die alten.",
  "Preis = Formel + Transfer-Rest der Vorwoche + Kauf-Zuschlag bei großen Sprüngen (+0,1 ab ~1,2 Mio).",
  "Heiße Serien nicht bezahlen: Die letzten 5 Spiele sagen neben Saisonschnitt und Minuten fast nichts über die nächsten aus (981 Fälle dieser Saison).",
  "Rückkehrer nicht überbewerten: Kommt ein Mitspieler zurück, landet ein Spieler im Schnitt bei der Projektion, nicht bei seinem Wert „mit ihm“ (1.113 Fälle aus 14 Spielzeiten).",
  "Einsätze zählen: Bei gleichem Preis den Spieler nehmen, der jedes Spiel macht.",
  "Zusatz-Trade für 1,5 Mio nur, wenn Sprung und Punkte klar mehr bringen (gerade nicht).",
  "Reihenfolge: Von zwei gleich guten Tauschen zuerst den nehmen, der bis zum nächsten Sonntag mehr Punkte bringt.",
  "1 Trade immer als Reserve.",
  "Nach jedem Trade „Trades bestätigen“ und prüfen."
 ],
 "next": "Nächster Termin: heute vor 22:00 Doncic → Jokic. Danach Sa 02.01. 22:00 bis So 03.01. 21:30.",
 "kandidaten": [
  "Nikola Jokic",
  "Toumani Camara",
  "Naz Reid",
  "Kingston Flemings",
  "Zaccharie Risacher",
  "Nickeil Alexander-Walker",
  "Rudy Gobert",
  "Keaton Wagler",
  "Morez Johnson Jr.",
  "Ryan Rollins"
 ]
};
