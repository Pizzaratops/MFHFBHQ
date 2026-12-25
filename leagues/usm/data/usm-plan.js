// US-Manager — Trade-Plan (Plan-Seite usmplan). Von Claude gepflegt, Stand 25.12.2026.
// Die Werte-Tabelle, die Abstände und der Tempo-Vergleich rechnet die Seite selbst, hier stehen nur Plan und Text.
// annahmen: eigene FP/G für Spieler, deren Rolle die Daten noch nicht zeigen (nutzt analysis/season.js).
const USM_PLAN = {
 "stand": "2026-12-25T06:46:01.000Z",
 "bis": "17.01.",
 "daten": "Rangliste und Kader 25.12. 06:29 (Spieltag 23.12.), Gehälter vom 20.12., Boxscores bis 23.12., Verletzungen und News 25.12.",
 "ziel": "Maximale Fantasy-Punkte und Platz 1. Teamwert nur als Mittel. Immer 1 Trade als Reserve für Ausfälle halten (Beyaz, 12.12.).",
 "basis": {
  "fp": 3604,
  "rest": 11849,
  "wert": 109.18
 },
 "ergebnis": {
  "fp": 3778,
  "rest": 12520,
  "wert": 109.8,
  "cash": 0.67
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
   "alternativen": "Mitchell → Gobert (8,28 → 5,69), wenn du Doncic behalten willst: Gobert spielt gerade 36 bis 40 Minuten, weil Ersatzcenter Beringer fehlt, und steigt am Sonntag auf ~6,2. Auf 14 Tage +31 FP und 0,9 Mio, bis Saisonende im Schnitt ~30 FP hinter Jokic. Danach geht am 03.01. Shannon → Naz Reid. · Shannon → Camara zuerst: Eine Woche warten kostet bei Shannon ~20 FP (spielt wenig) bis ~65 (fehlt ganz), bei Doncic ~30 (zurück am Montag) bis ~100 (erst am Freitag). · Doncic → Towns: 3,5 Mio frei, dafür sofort weniger Punkte.",
   "risiko": "Jokic war zuletzt schwächer (letzte 10 Spiele 33,6 FP/G, Saison 38,1). Bleibt er bei 35,5 und spielt Doncic schon am Montag wieder, sind es nur ~+40 FP. In 24 ähnlichen Fällen (Oberschenkelprellung, 2010–2017) fehlten 11 Spieler nur ein Spiel, 13 länger."
  },
  {
   "date": "2027-01-03",
   "label": "Sa 02.01. 22:00 bis So 03.01. 21:30",
   "trade": "Gratis-Trade vom 27.12.",
   "out": "Shannon Jr., Terrence",
   "outSal": 4.09,
   "in": "Camara, Toumani",
   "inSal": 4.57,
   "cashAfter": 0.54,
   "wirksam": "So 03.01. 22:00",
   "spiele": "Shannon hat 23 von 31 Spielen gemacht, Camara alle 30.",
   "warum": "DiVincenzo ist zurück, Mitte bis Ende Januar kommt auch Edwards. Shannon ist deshalb jetzt mit 12 statt 15,2 FP/G gerechnet und damit der schwächste Platz im Kader. Camara: 17,7 FP/G und fast jedes Spiel, ~+340 FP bis Saisonende.",
   "alternativen": "Suggs → Naz Reid (~6,0 → ~6,3, ~+240 FP) · Missi → Camara (~+310 FP, aber nur 0,08 Mio Puffer).",
   "risiko": "Kommen Morant (Nase) und Lillard (Wade, kein Termin) zurück, wird Camaras Rolle kleiner. Gerechnet ist deshalb mit 17,7 FP/G, nicht mit den 19,4 der letzten 10 Spiele. Beim Geld bleiben 0,5 Mio Puffer."
  },
  {
   "date": "2027-01-10",
   "label": "Sa 09.01. 22:00 bis So 10.01. 21:30",
   "trade": "Gratis-Trade vom 03.01.",
   "out": "Missi, Yves",
   "outSal": 3.67,
   "in": "Wagler, Keaton",
   "inSal": 3.23,
   "cashAfter": 0.98,
   "wirksam": "So 10.01. 22:00",
   "spiele": "Missi hat 20 von 32 Spielen gemacht, Wagler 28 von 29.",
   "warum": "~+120 FP bis Saisonende, fast nur durch mehr Spiele, und 0,4 Mio mehr für den Suggs-Tausch.",
   "alternativen": "Morez Johnson Jr. (~3,0, macht 0,6 Mio frei) · Risacher (~3,9, ~+190 FP, dann reicht das Geld nicht für Naz Reid) · Flemings (~3,9, ~+155 FP).",
   "risiko": "Wagler fehlt gerade mit der Leiste. Spielt er bis dahin nicht wieder, wird es Morez Johnson Jr."
  },
  {
   "date": "2027-01-17",
   "label": "Sa 16.01. 22:00 bis So 17.01. 21:30",
   "trade": "Gratis-Trade vom 10.01.",
   "out": "Suggs, Jalen",
   "outSal": 6.14,
   "in": "Reid, Naz",
   "inSal": 6.46,
   "cashAfter": 0.67,
   "wirksam": "So 17.01. 22:00",
   "spiele": "Suggs hat 21 von 29 Spielen gemacht, Reid alle 29.",
   "warum": "~+210 FP bis Saisonende: erwartet 22,4 statt 20,6 FP/G und fast jedes Spiel. Den Sprung auf ~6,0 am 27.12. nimmt Suggs vorher noch mit.",
   "alternativen": "Alexander-Walker (~6,9, ~+230 FP, dann bleiben 0,2 Mio) · Gobert (~6,3).",
   "risiko": "Kommen Wagner und Banchero früher zurück, kann Suggs fallen. Dann diesen Tausch vorziehen."
  }
 ],
 "szenarien": [
  {
   "name": "Plan: Doncic → Jokic, Shannon → Camara, Missi → Wagler, Suggs → Naz Reid",
   "fp": 174,
   "rest": 671,
   "wert": 0.62,
   "cash": 0.67,
   "gekauft": 0,
   "trades": "25.12. · 03.01. · 10.01. · 17.01.",
   "urteil": "Meiste Punkte ohne gekauften Trade. Ab Sonntag steht wieder eine Reserve."
  },
  {
   "name": "Mit Weihnachts-Trade: heute auch Mitchell → Naz Reid, dann Shannon → Rollins, Missi → Camara, Suggs → Alexander-Walker",
   "fp": 227,
   "rest": 826,
   "wert": 1.45,
   "cash": 0.52,
   "gekauft": 0,
   "trades": "25.12. (2×) · 03.01. · 10.01. · 17.01.",
   "urteil": "Nur falls basketball.de einen Trade verschenkt: ~+210 FP und 0,8 Mio mehr."
  },
  {
   "name": "Camara zuerst: Shannon → Camara, Doncic → Jokic, Missi → Wagler, Suggs → Naz Reid",
   "fp": 129,
   "rest": 671,
   "wert": 0.7,
   "cash": 0.75,
   "gekauft": 0,
   "trades": "25.12. · 03.01. · 10.01. · 17.01.",
   "urteil": "~45 FP weniger, wenn Doncic am Mittwoch zurück ist. Spielt er schon am Montag, ist es fast gleich."
  },
  {
   "name": "Doncic behalten: Mitchell → Gobert, Shannon → Naz Reid, Missi → Wagler, Suggs → Alexander-Walker",
   "fp": 107,
   "rest": 704,
   "wert": 1.53,
   "cash": 0.24,
   "gekauft": 0,
   "trades": "25.12. · 03.01. · 10.01. · 17.01.",
   "urteil": "~35 FP weniger als der Plan, dafür 0,9 Mio mehr Teamwert. Stärkster Tausch für die nächsten 14 Tage."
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
    "was": "Doncic, Shannon, Missi und Suggs ersetzen",
    "warum": "Sie haben 83 %, 74 %, 63 % und 72 % ihrer Spiele gemacht. Zusammen ~+840 FP bis Saisonende."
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
  "Doncic: heute Out (Prellung am rechten Oberschenkel), „day-to-day“. Sein offizieller Status für Mo 28.12. 03:00 gegen Memphis kommt bis So 27.12. 02:00 (Meldefrist Sa 17:00 in Los Angeles), das Update am Spieltag So 20:00–22:00. Bis So 21:30 bekommst du noch 14,77 für ihn, danach ~14,4.",
  "Weihnachts-Trade: 2023 gab es am 25.12. einen „Surprise Trade“, für 2026 ist nichts angekündigt. Heute um 06:29 stand das Konto bei 1 Trade. Zeigt es 2 an: zusätzlich Mitchell → Naz Reid (8,28 → 6,07).",
  "Shannon: auch heute Out (Handgelenk). DiVincenzo gibt heute sein Saisondebüt, Edwards soll Mitte bis Ende Januar folgen. Dann wird es eng mit Minuten, deshalb nur noch 12 FP/G gerechnet.",
  "Camara: spielt Sa 19:00 in Washington. Morant ist mit gebrochener Nase fraglich, Lillard wartet auf die Freigabe der NBA-Ärzte (Wade, kein Termin).",
  "Murray-Boyles: ist im Kader und springt am Sonntag von 4,51 auf ~5,6 (5,3–5,9 je nach Spiel in Orlando, So 01:00). Barnes wird um den 27.12. neu untersucht, das ist noch kein Rückkehrtermin. Leonard fehlt bis Ende Februar. Behalten.",
  "Suggs: Wagner kehrt nächste Woche ins Training zurück, Banchero rechnet selbst mit etwa zwei Wochen. Bis dahin steigt Suggs eher weiter.",
  "Ware und Burries: Bei Milwaukee fehlen Herro, Jaquez, Ament, LeVert und bis ~12.01. Turner. Bis dahin viele Minuten."
 ],
 "regeln": [
  "Trades wirken täglich 22:00; Gratis-Trade und neue Gehälter So 22:00.",
  "Bestes Fenster: Sa 22:00 bis So 21:30 – Trade gilt ab So 22:00, Preise sind noch die alten.",
  "Preis = Formel + Transfer-Rest der Vorwoche + Kauf-Zuschlag bei großen Sprüngen (+0,1 ab ~1,2 Mio).",
  "Heiße Serien nicht bezahlen: Wer in den letzten 5 Spielen mindestens 5 Minuten mehr spielte, machte kurz 19,3 statt 13,8 FP, in den 14 Tagen danach aber nur 14,6 (106 Fälle dieser Saison). Sicher ist nur der Preissprung am nächsten Sonntag.",
  "Rückkehrer nicht überbewerten: Kommt ein Mitspieler zurück, landet ein Spieler im Schnitt bei der Projektion, nicht bei seinem Wert „mit ihm“ (1.113 Fälle aus 14 Spielzeiten).",
  "Einsätze zählen: Bei gleichem Preis den Spieler nehmen, der jedes Spiel macht.",
  "Zusatz-Trade für 1,5 Mio nur, wenn Sprung und Punkte klar mehr bringen (gerade nicht).",
  "Reihenfolge: Zuerst den Tausch machen, bei dem eine Woche Warten mehr Punkte kostet.",
  "1 Trade immer als Reserve.",
  "Nach jedem Trade „Trades bestätigen“ und prüfen."
 ],
 "next": "Nächster Termin: heute vor 22:00 Doncic → Jokic. Danach Sa 02.01. 22:00 bis So 03.01. 21:30.",
 "kandidaten": [
  "Nikola Jokic",
  "Toumani Camara",
  "Naz Reid",
  "Keaton Wagler",
  "Morez Johnson Jr.",
  "Nickeil Alexander-Walker",
  "Rudy Gobert",
  "Kingston Flemings",
  "Zaccharie Risacher",
  "Ryan Rollins",
  "LaMelo Ball",
  "Charles Bassey"
 ],
 "annahmen": {
  "Terrence Shannon Jr.": 12
 }
};
