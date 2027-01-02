// ============================================================
//  Teamakten — Inhalte
// ============================================================
//  Je NFL-Team: Was wurde vor der Saison gesagt, was gilt jetzt, was folgt daraus.
//  Oberfläche: app.js. Prüfen: node teamakten/check.js
//
//  Neues Team: unten in `teams` einen Block ergänzen. Mehr ist nicht nötig, Reiter,
//  Filter und Tabellen entstehen daraus.
//    claims   gilt: 'ja' | 'teils' | 'nein' | 'offen'
//    ranks    Platz in der Liga (1 = bester Wert), Reihenfolge wie `metrics`:
//             [Platz 2025, Wert 2025, Platz 2026, Wert 2026]
//  In Texten: [[Begriff]] oder [[Begriff|sichtbarer Text]] zeigt die Erklärung aus `terms`.
//
//  Zahlen: nflverse Play-by-Play, FTN-Charting, Snap Counts (eigene Auswertung).
//  Öffentliche Seite: nichts Privates eintragen (Fantasy-Aufstellungen, Gegner, Adressen).
// ============================================================

window.MFHFB = window.MFHFB || {};
MFHFB.teamakten = {
  season: 2026,
  stand: 'Week 16',
  updated: '2.1.2027',

  terms: {
    'EPA': 'Expected Points Added: Wie viele Punkte ein Spielzug im Schnitt wert ist. Plus hilft der Offense, Minus der Defense.',
    'Erfolgsquote': 'Anteil der Spielzüge, die die Lage der Offense verbessern, also eine positive EPA haben.',
    'Play-Action': 'Der Quarterback täuscht eine Übergabe an den Running Back an und wirft dann.',
    'Snap': 'Ein Spielzug. Der Snap-Anteil sagt, bei wie vielen Spielzügen ein Spieler auf dem Feld stand.',
    'Down': 'Ein Versuch. Die Offense hat vier Versuche für zehn Yards.',
    'Drive': 'Ein Angriff: alle Spielzüge, bis der Ball wieder wechselt.',
    'Tight End': 'Mischung aus Blocker und Passempfänger, steht meist neben der Offensive Line.',
    'Pass Rusher': 'Verteidiger, der beim Pass auf den Quarterback losgeht.',
    'Manndeckung': 'Jeder Verteidiger folgt einem bestimmten Gegenspieler.',
    'Zone': 'Jeder Verteidiger bewacht einen Bereich des Feldes statt eines Gegenspielers.',
    'Cover 3': 'Zonendeckung mit drei Verteidigern in der Tiefe.',
    'Dropback': 'Jeder Spielzug, bei dem der Quarterback werfen will, auch wenn er am Ende läuft oder gesackt wird.',
    'Sack': 'Der Quarterback wird mit dem Ball hinter der Linie zu Boden gebracht.',
    'Offensive Line': 'Die fünf Blocker vor dem Quarterback.',
    'Linebacker': 'Verteidiger in der zweiten Reihe, zwischen Defensive Line und den Spielern in der Tiefe.',
    'PPR': 'Fantasy-Wertung, bei der jeder gefangene Pass einen Punkt extra bringt.',
    'Ballgewinn': 'Interception oder eroberter Fumble.',
    'Anspiel': 'Ein Pass in Richtung dieses Spielers, gefangen oder nicht (englisch: Target).',
  },

  // [Name, Erklärung]. Reihenfolge gilt für `ranks` jedes Teams
  metrics: [
    ['Punkte pro Spiel', 'Erzielte Punkte pro Spiel'],
    ['Punkte zugelassen', 'Zugelassene Punkte pro Spiel, weniger ist besser'],
    ['Pass-Offense', 'EPA pro Dropback'],
    ['Lauf-Offense', 'EPA pro Lauf'],
    ['Erfolgreiche Läufe', 'Anteil der Läufe mit positiver EPA'],
    ['Erster Drive', 'Punkte im ersten Angriff des Spiels'],
    ['Schutz vor Sacks', 'Sacks pro Dropback der eigenen Offense, weniger ist besser'],
    ['Pass-Defense', 'Zugelassene EPA pro Dropback, weniger ist besser'],
    ['Lauf-Defense', 'Zugelassene EPA pro Lauf, weniger ist besser'],
    ['Sacks der Defense', 'Sacks pro Spiel'],
    ['Ballgewinne', 'Interceptions und eroberte Fumbles pro Spiel'],
  ],

  teams: [
    {
      key: 'bears', abbr: 'CHI', name: 'Chicago Bears', nick: 'Bears', record: '12-3', record25: '11-6',
      coach: 'Ben Johnson', c: '#d4561c', cDark: '#f58a4f',
      lead: 'Johnson wirft, wenn alle den Lauf erwarten, und die Defense ist viel besser als vorhergesagt.',
      keys: [
        ['Zwei Gewohnheiten halten seit drei Jahren', 'Bei 2. [[Down]] und kurzem Weg passt keiner öfter als Ben Johnson, bei 3. Down und 3 bis 6 Yards läuft keiner öfter. Das galt schon 2024 in Detroit.'],
        ['Die Defense hat sich gedreht', 'Von Rang 23 auf Rang 10 bei den zugelassenen Punkten. Vier [[Pass Rusher]] reichen jetzt für Druck, 2025 reichten sie nicht.'],
        ['Das Laufspiel ist unsicherer geworden', 'Nur noch 42 % [[Erfolgsquote|erfolgreiche Läufe]] (Rang 19). 2025 waren es 49 % (Rang 3).'],
      ],
      claims: [
        { say: 'Johnson passt bei 2. Down und 1 bis 2 Yards, wenn alle den Lauf erwarten.', gilt: 'ja',
          now: '2024 bis 2026 jedes Jahr Rang 1, aktuell passt er in 50 % der Fälle.',
          so: 'Meist ist es [[Play-Action]] (69 % dieser Pässe). Loveland und Swift sind mit je vier [[Anspiel|Anspielen]] die häufigsten Ziele.' },
        { say: 'Bei 3. Down und 3 bis 6 Yards lässt er öfter laufen als andere.', gilt: 'ja',
          now: '2024 bis 2026 jedes Jahr Rang 1, aktuell läuft er in 24 % der Fälle.',
          so: 'Klappt es nicht ganz, spielt er oft auch den vierten Versuch aus (Rang 5).' },
        { say: 'Der erste Angriff sitzt.', gilt: 'teils',
          now: '2026 ja: 3,6 Punkte im Schnitt (Rang 2). 2025 waren es nur 1,6 (Rang 25).',
          so: 'Eine frühe Führung ist gut möglich, der Wert schwankt aber von Jahr zu Jahr stark.' },
        { say: 'Nach der Pause wird die Offense besser.', gilt: 'nein',
          now: 'Das war nur 2025 so (Rang 20 vor, Rang 3 nach der Pause). 2026 liegen beide Hälften auf Rang 11.',
          so: 'Kein Muster. Auch ligaweit sagt so ein Unterschied nichts über die nächsten Spiele.' },
        { say: 'Die Defense bleibt eine der schlechtesten.', gilt: 'nein',
          now: '21,1 zugelassene Punkte pro Spiel (Rang 10), gegen den Pass Rang 8.',
          so: 'Die meisten [[Sack|Sacks]] kommen von J. Simmons (7), Sweat und Booker (je 6). Angreifbar bleibt sie mit dem Lauf (Rang 20).' },
        { say: 'Die vielen Ballgewinne gehen zurück.', gilt: 'ja',
          now: 'Von 1,9 auf 1,4 pro Spiel (Rang 1 auf Rang 11).',
          so: 'Die Passabwehr trägt sich inzwischen selbst: Ohne [[Ballgewinn|Ballgewinne]] gerechnet steht sie auf Rang 9, 2025 war es Rang 27.' },
        { say: 'Johnson setzt gern zwei oder drei Tight Ends ein.', gilt: 'ja',
          now: 'Im Schnitt 1,6 [[Tight End|Tight Ends]] pro Spielzug (Rang 7). 2025 standen bei 45 % der Spielzüge mindestens zwei auf dem Feld.',
          so: 'Gegen Detroit fehlen Kmet, Roush und Carlson. Übrig sind Loveland, Qadir Ismail und Hayden Large.' },
        { say: 'Gegen Manndeckung ist Loveland der Beste.', gilt: 'offen',
          now: 'Gut war er 2025, den Ball bekam er dort aber seltener: bei 14 % der [[Dropback|Dropbacks]], gegen [[Zone]] bei 23 %. Odunze: 27 % und 20 %.',
          so: 'Solche Unterschiede halten selten über eine Saison hinaus. Daten zur Deckung gibt es für 2026 noch nicht.' },
      ],
      ranks: [
        [9, '25,9', 7, '27,1'], [23, '24,4', 10, '21,1'], [8, '+0,10', 13, '+0,08'], [5, '+0,04', 11, '+0,01'], [3, '49 %', 19, '42 %'],
        [25, '1,6', 2, '3,6'], [3, '3,7 %', 15, '6,3 %'], [19, '+0,05', 8, '−0,02'], [19, '−0,01', 20, '−0,03'], [22, '2,1', 6, '2,8'], [1, '1,9', 11, '1,4'],
      ],
    },
    {
      key: 'lions', abbr: 'DET', name: 'Detroit Lions', nick: 'Lions', record: '12-3', record25: '9-8',
      coach: 'Dan Campbell', c: '#0076b6', cDark: '#4db2ec',
      lead: 'Das Laufspiel ist wieder stark, hängt aber an Penei Sewell. Und der fehlt.',
      keys: [
        ['Repariert, aber nur mit Sewell', 'Bis Week 12 liefen die Lions für 5,1 Yards pro Lauf. In den vier Spielen ohne Penei Sewell waren es 3,8.'],
        ['Die Deckung wechselte mitten in der Saison', 'In den ersten drei Spielen war es fast jeden zweiten Pass [[Cover 3]]. Ab Week 5 verdoppelte sich die [[Manndeckung]] etwa.'],
        ['Der Coordinator brachte die Aufstellung mit, nicht die Ziele', 'Drew Petzing stellt auch in Detroit oft zwei [[Tight End|Tight Ends]] auf. Die Pässe gehen aber an andere.'],
      ],
      claims: [
        { say: 'Das Laufspiel wird repariert.', gilt: 'ja',
          now: '47 % [[Erfolgsquote|erfolgreiche Läufe]] (Rang 2), 2025 waren es 40 % (Rang 25). Bei Läufen ab 10 Yards sind sie Rang 1.',
          so: 'Das galt vor allem, solange Sewell spielte.' },
        { say: 'Gut läuft es nur hinter Sewell.', gilt: 'ja',
          now: 'Vor seinem Ausfall 50 % erfolgreiche Läufe, in den vier Spielen seitdem 38 %.',
          so: 'Gibbs fiel von 5,4 auf 3,8 Yards pro Lauf. Seine 205 Yards im Hinspiel gegen Chicago entstanden mit Sewell.' },
        { say: 'Detroit spielt viel Manndeckung, obwohl die Cornerbacks schwach sind.', gilt: 'teils',
          now: 'Zuerst nicht: 48 % [[Cover 3]] in den ersten drei Spielen. Ab Week 5 hat sich die Manndeckung laut Next Gen Stats etwa verdoppelt.',
          so: 'Ohne Brian Branch und Kerby Joseph ist offen, ob wieder mehr [[Zone]] kommt.' },
        { say: 'Beim 1. Down bleiben drei Linebacker auf dem Feld, getragen von Jack Campbell.', gilt: 'teils',
          now: '2025 war das gegen drei Receiver bei 52 % der Spielzüge so (Rang 1). 2026 ist es seltener.',
          so: 'Campbell fehlt. Seit Week 13 holten [[Tight End|Tight Ends]] 16 [[PPR]]-Punkte pro Spiel gegen Detroit, der Ligaschnitt ist 13. Das sind nur vier Spiele.' },
        { say: 'Petzing kann Laufspiel, beim Pass helfen andere.', gilt: 'ja',
          now: 'Lauf-Offense von Rang 13 auf 5. Auch die Aufstellung zog mit um: 1,6 Tight Ends pro Spielzug (Rang 5), 2025 in Arizona ebenfalls 1,6 (Rang 3).',
          so: 'Die Ziele zogen nicht mit um: In Arizona gingen 33 bis 35 % der Pässe an Tight Ends, in Detroit 22 %. Das lag wohl an Trey McBride.' },
        { say: 'Die Line braucht gute Ersatzleute.', gilt: 'ja',
          now: 'Jeder fehlende Stammspieler der [[Offensive Line]] kostet ein Team im Schnitt gut einen Punkt pro Spiel (5.680 Team-Spiele seit 2016).',
          so: 'Das gilt auch für Chicago: Ohne Darnell Wright sinkt die Siegchance um etwa 3 Prozentpunkte.' },
      ],
      ranks: [
        [4, '28,3', 5, '27,9'], [22, '24,3', 13, '21,9'], [5, '+0,15', 4, '+0,17'], [13, '−0,01', 5, '+0,03'], [25, '40 %', 2, '47 %'],
        [8, '3,0', 22, '1,7'], [16, '6,2 %', 10, '5,6 %'], [14, '+0,02', 17, '+0,05'], [20, '0,00', 17, '−0,03'], [4, '2,9', 1, '3,6'], [18, '1,1', 25, '0,9'],
      ],
    },
  ],

  // Welche Trainer-Gewohnheiten halten? r = Zusammenhang gerade/ungerade Wochen, 288 Team-Saisons 2018–2026
  habits: [
    ['Passquote beim 1. Down', 0.58, 'Hält gut'],
    ['Pass oder Lauf bei 3. Down und 3 bis 6 Yards', 0.46, 'Hält gut'],
    ['Vierter Versuch ausgespielt', 0.30, 'Hält etwas'],
    ['Punkte im ersten Angriff', 0.24, 'Hält etwas'],
    ['Pass bei 2. Down und 1 bis 2 Yards', 0.21, 'Hält etwas'],
    ['1. Viertel besser als der Rest', 0.05, 'Zufall'],
    ['2. Halbzeit besser als die 1.', 0.01, 'Zufall'],
  ],

  general: [
    ['Muster zeigen den Spielplan, nicht den Sieger', 'Wir haben 16 Duelle von Trainer-Mustern in 1.436 Team-Spielen getestet. 15 davon machten die Prognose nicht besser.'],
    ['Aufstellungen ziehen eher mit um als Ziele', 'Drew Petzing brachte seine zwei [[Tight End|Tight Ends]] aus Arizona mit nach Detroit, die vielen Pässe auf sie aber nicht. Wer den Ball bekommt, hängt an den Spielern.'],
    ['Ballgewinne halten nicht', 'Viele [[Ballgewinn|Ballgewinne]] in der ersten Saisonhälfte sagen fast nichts über die zweite (320 Team-Saisons).'],
    ['Bei Tight Ends zählt der Anteil an den Pässen', 'In 3.480 Spielen half er der Prognose am meisten. Viel [[Manndeckung]] beim Gegner machte keinen Unterschied (1.301 Spiele).'],
  ],

  game: {
    title: 'Lions bei den Bears', when: 'Sonntag, 3.1.2027, 22:25 Uhr', tip: 'Unser Tipp: Bears 27:24, Siegchance rund 67 %',
    points: [
      ['Chicago mit dem Ball', 'Bei kurzem 2. [[Down]] ist [[Play-Action]] auf Loveland oder Swift wahrscheinlich. Ohne Campbell ist die Mitte bei Detroit anfälliger.'],
      ['Detroit mit dem Ball', 'Der Lauf wäre gegen Chicagos Defense der richtige Hebel (Rang 20). Ohne Sewell fehlt dafür der wichtigste Blocker.'],
      ['Colston Loveland', 'Unsere Rechnung sieht ihn bei rund 12 [[PPR]]-Punkten. Die Spanne ist groß: Bei ähnlichen Prognosen lag die Hälfte der Ergebnisse zwischen 6 und 15.'],
    ],
  },

  sources: [
    ['Bootleg Football', 'Die Aussagen stammen aus den Saisonvorschauen vom Sommer 2026 von Brett Kollmann und EJ Snyder. Ihr Podcast, ihr Projekt. Hier sinngemäß auf Deutsch zusammengefasst.', 'https://www.youtube.com/watch?v=xs-E7vDi_v8', 'Folge zu den Lions'],
    ['nflverse', 'Play-by-Play, Spielplan und Snap-Daten. Alle Auswertungen daraus sind unsere.', 'https://github.com/nflverse', 'nflverse'],
    ['FTN Data', 'Charting zu Play-Action und Pass Rushern, über nflverse, Lizenz CC-BY-SA 4.0.', 'https://www.ftnfantasy.com', 'FTN'],
    ['FOX Sports', 'Zahlen von Next Gen Stats zu Detroits Deckung in der Saison 2026.', 'https://www.foxsports.com/stories/nfl/how-the-detroit-lions-defense-transformed-into-capable-unit-ahead-of-matchup-vs-bears', 'Artikel'],
  ],
};
