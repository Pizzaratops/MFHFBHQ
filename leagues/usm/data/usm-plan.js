// US-Manager — Trade-Plan (Plan-Seite usmplan). Von Claude gepflegt, Stand 24.12.2026.
// Die Werte-Tabelle, die Abstände und der Tempo-Vergleich rechnet die Seite selbst, hier stehen nur Plan und Text.
const USM_PLAN = {
 "stand": "2026-12-24T15:59:48.556Z",
 "bis": "10.01.",
 "daten": "Rangliste und Kader 24.12. (Spieltag 23.12.), Gehälter vom 20.12., Boxscores bis 23.12., Verletzungen und News 24.12.",
 "ziel": "Maximale Fantasy-Punkte und Platz 1. Teamwert nur als Mittel. Immer 1 Trade als Reserve für Ausfälle halten (Beyaz, 12.12.).",
 "basis": {
  "fp": 2628,
  "rest": 13028,
  "wert": 109.35
 },
 "ergebnis": {
  "fp": 2643,
  "rest": 13564,
  "wert": 109.69,
  "cash": 0.11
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
   "spiele": "Bis So 22:00 hat jeder nur noch ein Spiel: Shannon Sa 02:00 gegen Oklahoma (fraglich), Camara Sa 19:00 in Washington. Warten kostet ~10–15 FP und hält die Reserve, falls Doncic (Oberschenkel) länger fehlt.",
   "warum": "Shannon hat 8 von 31 Spielen verpasst, am 23.12. fehlte er wieder (Handgelenk), und DiVincenzo gibt am 25.12. sein Saisondebüt. Camara ist Stammspieler und hat alle 30 Spiele gemacht. Erwartet 17,7 statt 15,2 FP/G, zusammen mit den Einsätzen ~+210 FP bis Saisonende.",
   "alternativen": "Mitchell → Gobert oder Naz Reid (macht 2,4–2,8 Mio für Missi → Reid am 03.01. frei; bis Saisonende gleichwertig, aber weniger sichere Punkte) · Missi → Flemings 3,55 (dann ist Camara am 03.01. zu teuer).",
   "risiko": "Danach nur 0,03 Cash. Lillard (Wade) soll um den 02.01. zurückkommen: Ohne ihn machte Camara 19,4 FP/G, mit ihm 13,6. Gerechnet ist mit 17,7, denn nach solchen Rückkehren landen Spieler im Schnitt bei der Projektion."
  },
  {
   "date": "2027-01-03",
   "label": "Sa 02.01. 22:00 bis So 03.01. 21:30",
   "trade": "Gratis-Trade vom 27.12.",
   "out": "Missi, Yves",
   "outSal": 3.63,
   "in": "Maluach, Khaman",
   "inSal": 3.25,
   "cashAfter": 0.41,
   "wirksam": "So 03.01. 22:00",
   "spiele": "Missi hat nur 20 von 32 Spielen gemacht, Maluach alle 30.",
   "warum": "Niedrigster Restwert im Kader. Der Tausch bringt ~+110 FP, fast nur durch mehr Spiele, und macht 0,4 Mio für Naz Reid frei.",
   "alternativen": "Keaton Wagler 3,13 (~+140 FP, aber gerade mit der Leiste raus) · Morez Johnson Jr. 2,93 · Draymond Green 3,47.",
   "risiko": "Mark Williams (Schulter) soll Anfang Februar zurückkommen, dann weniger Minuten für Maluach."
  },
  {
   "date": "2027-01-10",
   "label": "Sa 09.01. 22:00 bis So 10.01. 21:30",
   "trade": "Gratis-Trade vom 03.01.",
   "out": "Suggs, Jalen",
   "outSal": 6.08,
   "in": "Reid, Naz",
   "inSal": 6.39,
   "cashAfter": 0.11,
   "wirksam": "So 10.01. 22:00",
   "spiele": "Suggs hat 8 von 29 Spielen verpasst, Reid keines.",
   "warum": "Suggs nimmt am 27.12. noch den Sprung auf ~6,0 mit. Reid: 22,4 statt 20,6 FP/G erwartet und fast jedes Spiel, ~+230 FP bis Saisonende.",
   "alternativen": "Alexander-Walker (~6,9, gleich stark, braucht mehr Geld) · Doncic → Jokic (~+110 FP und 0,7 Mio, vor allem wenn Doncic angeschlagen bleibt) · Gobert (~6,3).",
   "risiko": "Das Geld reicht nur knapp. Fällt Suggs unter ~6,0, wird es Gobert oder Doncic → Jokic."
  }
 ],
 "szenarien": [
  {
   "name": "Plan: Shannon → Camara, Missi → Maluach, Suggs → Naz Reid",
   "fp": 15,
   "rest": 537,
   "wert": 0.34,
   "cash": 0.11,
   "gekauft": 0,
   "trades": "27.12. · 03.01. · 10.01.",
   "urteil": "Meiste sichere Punkte: ersetzt die drei Spieler mit den meisten Ausfällen. Jeden Sonntag bleibt eine Reserve."
  },
  {
   "name": "Mit Weihnachts-Trade: Shannon → Camara und Mitchell → Naz Reid, dann Missi → Rollins, Suggs → Gobert",
   "fp": 62,
   "rest": 615,
   "wert": 1.16,
   "cash": 0.65,
   "gekauft": 0,
   "trades": "27.12. (2×) · 03.01. · 10.01.",
   "urteil": "Nur falls basketball.de einen Trade verschenkt. ~+130 FP und 0,5 Mio mehr als der Plan."
  },
  {
   "name": "Mitchell → Gobert, Missi → Naz Reid, Shannon → Wagler",
   "fp": 60,
   "rest": 398,
   "wert": 1.13,
   "cash": 1.1,
   "gekauft": 0,
   "trades": "27.12. · 03.01. · 10.01.",
   "urteil": "Mehr Geld für später, dafür weniger sichere Punkte. Mit weiteren Tauschen bis April gleichwertig."
  },
  {
   "name": "Doncic → Jokic, Missi → Camara, Shannon → Maluach",
   "fp": 32,
   "rest": 421,
   "wert": 0.22,
   "cash": 0.98,
   "gekauft": 0,
   "trades": "27.12. · 03.01. · 10.01.",
   "urteil": "Die bessere Wahl, falls Doncic länger ausfällt."
  },
  {
   "name": "Keine Trades",
   "fp": 0,
   "rest": 0,
   "wert": 0,
   "cash": 0.21,
   "gekauft": 0,
   "trades": "–",
   "urteil": "Teamwert steigt trotzdem (~+1,5 am 27.12.)."
  }
 ],
 "road": {
  "kern": "Pro Spiel hältst du mit den Top 10 mit, dir fehlen Spiele: Die 15 Spieler im Kader haben nur 89 % ihrer möglichen Spiele gemacht, nach den drei geplanten Tauschen wären es 95 %. Platz 1 ist weit weg, dafür bräuchte es ab jetzt etwa 25–26 FP/G. Realistisch sind mit einem guten Tausch pro Woche die Top 50, mit Glück die Top 25.",
  "weg": [
   {
    "wann": "Jeden Sonntag 12:00–21:30",
    "was": "Gehaltenen Trade nutzen, neuer kommt um 22:00",
    "warum": "Die FP stehen fest, die Preise sind noch alt: Steiger kaufen, Faller verkaufen. Seit den beiden Trades vom 20.12. holst du auf die Top 10 auf."
   },
   {
    "wann": "Bis 10.01.",
    "was": "Shannon, Missi und Suggs ersetzen",
    "warum": "Sie haben 74 %, 63 % und 72 % ihrer Spiele gemacht. Zusammen ~+550 FP bis Saisonende."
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
  "Doncic: Prellung am rechten Oberschenkel (23.12.), fraglich für Fr 25.12. gegen Philadelphia, keine MRT-Untersuchung geplant. Fällt er länger aus: Doncic → Jokic statt Shannon → Camara.",
  "Weihnachts-Trade: 2023 gab es am 25.12. einen „Surprise Trade“, für 2026 ist nichts angekündigt. Kommt er, zusätzlich Mitchell → Naz Reid (8,28 → 6,07).",
  "Shannon: am 23.12. kurzfristig Out (Handgelenk). DiVincenzo debütiert am 25.12. mit Minutenlimit.",
  "Murray-Boyles: Barnes wird am Wochenende neu untersucht (frühestens Mo 28.12. zurück), Leonard fehlt laut ESPN bis Ende Februar. Behalten.",
  "Suggs: Wagner soll nächste Woche wieder trainieren, Banchero kommt frühestens nach Neujahr. Bis dahin steigt Suggs eher weiter.",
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
  "1 Trade immer als Reserve.",
  "Nach jedem Trade „Trades bestätigen“ und prüfen."
 ],
 "next": "Nächster Termin: So 27.12. ab 12:00 – FP stehen fest, dann endgültige Wahl. Eintragen bis 21:30.",
 "kandidaten": [
  "Toumani Camara",
  "Khaman Maluach",
  "Keaton Wagler",
  "Naz Reid",
  "Rudy Gobert",
  "Ryan Rollins",
  "Nikola Jokic",
  "Nickeil Alexander-Walker",
  "Morez Johnson Jr.",
  "Kingston Flemings"
 ]
};
