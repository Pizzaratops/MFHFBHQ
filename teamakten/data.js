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
    'RPO': 'Run-Pass-Option: Der Quarterback entscheidet erst nach dem Snap, ob er den Ball übergibt oder wirft.',
    'Screen': 'Kurzer Pass hinter die Linie, vor dem Empfänger laufen schon Blocker.',
    'Luftyards': 'So weit fliegt der Ball vor dem Fang, gemessen ab der Linie.',
    'Under Center': 'Der Quarterback steht direkt hinter dem Center. Bei der Shotgun steht er ein paar Yards dahinter.',
    'Blitz': 'Die Defense schickt zusätzliche Verteidiger auf den Quarterback.',
    'Fullback': 'Kräftiger Vorblocker im Backfield, heute selten geworden.',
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
      coach: 'Dan Campbell', c: '#0076b6', cDark: '#4db2ec', video: 'https://www.youtube.com/watch?v=xs-E7vDi_v8',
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
    {
      key: 'giants', abbr: 'NYG', name: 'New York Giants', nick: 'Giants', record: '8-6-1', record25: '4-13',
      coach: 'John Harbaugh', c: '#1f4fbf', cDark: '#86a3f8', video: 'https://www.youtube.com/watch?v=5w4p9JAmKOo',
      lead: 'Sie gewinnen die knappen Spiele, werfen tief und laufen bei kurzem Weg fast immer.',
      keys: [
        ['Doppelt so viele Siege, aber kaum besser', 'In engen Spielen (höchstens 8 Punkte Abstand) steht es 7-3-1, 2025 war es 1-7. Bei der Punktdifferenz ging es nur von Rang 22 auf Rang 21.'],
        ['Harbaugh brachte seine Handschrift mit', 'Bei 3. [[Down]] und 1 bis 2 Yards laufen die Giants in 89 % der Fälle, öfter als alle anderen. Auch Baltimore lag da von 2018 bis 2025 jedes Jahr unter den ersten drei.'],
        ['Skattebo ist die Nummer 1, teilt aber', 'Im Schnitt spielt er 58 % der Spielzüge, seit Tracys Rückkehr in Week 14 noch 47 %. Das ist typisch für Harbaugh: In Baltimore spielte seine Nummer 1 seit 2016 jedes Jahr weniger als bei den meisten Teams (Rang 24 bis 32).'],
      ],
      claims: [
        { say: 'Harbaugh und Greg Roman setzen auf schwere Aufstellungen.', gilt: 'ja',
          now: '1,7 [[Tight End|Tight Ends]] und [[Fullback|Fullbacks]] pro Spielzug (Rang 5), 2025 waren es 1,4 (Rang 19). Harbaughs Ravens lagen 2025 auf Rang 1.',
          so: 'Der Gewinner ist Isaiah Likely: 879 Yards und 10 Touchdowns, nur ein Tight End hat mehr Touchdowns.' },
        { say: 'Die Offense wird zu verspielt: viele RPOs und Screens, wenig tiefe Pässe.', gilt: 'nein',
          now: 'Das Gegenteil. [[RPO|RPOs]] fielen von 12 % auf 5 % (Rang 2 auf 13). Im Schnitt fliegen Pässe 10,2 [[Luftyards]] weit, so viel wie bei keinem anderen Team.',
          so: 'Der Ertrag ist nur Mittelmaß: Bei Pässen ab 20 Luftyards liegen sie nach [[EPA]] auf Rang 19.' },
        { say: 'Die Aufstellung verrät, ob Lauf oder Pass kommt.', gilt: 'nein',
          now: '[[Under Center]] laufen sie 44 Prozentpunkte öfter als aus der Shotgun. Ligaweit sind es 47.',
          so: 'Verräterisch ist die Distanz. Bei 2. Down und 3 bis 6 Yards passen nur zwei Teams seltener.' },
        { say: 'Dennard Wilson lässt wenig blitzen.', gilt: 'nein',
          now: 'Nur in den ersten drei Spielen (26 %, Rang 22). Seit dem Kreuzbandriss von Brian Burns kommt der [[Blitz]] bei 41 % der Pässe (Rang 3).',
          so: 'Ein Coach ändert seine Gewohnheit, wenn das Personal fehlt. Mit Blitz steht die Defense in dieser Zeit auf Rang 19.' },
        { say: 'Ohne Dexter Lawrence muss D.J. Reader die Mitte halten.', gilt: 'ja',
          now: 'Sie hält deutlich besser. Die Laufabwehr stieg nach [[EPA]] von Rang 32 auf Rang 8.',
          so: 'Nach Yards pro Lauf ist es nur Rang 20. Lange Läufe gibt es seltener: 10 statt 16 % gehen über mindestens 10 Yards.' },
        { say: 'Arvell Reese wird als Linebacker etwas Besonderes.', gilt: 'ja',
          now: 'Er verpasst fast keinen Spielzug und kommt auf 5,5 [[Sack|Sacks]] und 2 Interceptions.',
          so: 'Nur Abdul Carter hat im Team mehr Sacks (6).' },
        { say: 'Malik Nabers könnte sechs bis acht Spiele fehlen.', gilt: 'nein',
          now: 'Er hat alle 15 Spiele gemacht: 134 [[Anspiel|Anspiele]] (Rang 7 der Receiver) und 1.045 Yards.',
          so: 'Er und Likely bekommen zusammen mehr als die Hälfte der Pässe.' },
        { say: 'Malachi Fields fängt drei bis vier Bälle pro Spiel, zwei davon sind groß.', gilt: 'teils',
          now: 'Rund zwei Fänge pro Spiel, dafür 17 Yards pro Fang (553 Yards).',
          so: 'Er steht bei über 80 % der Spielzüge auf dem Feld und ist klar die Nummer 2 der Receiver.' },
        { say: 'Die Offensive Line ist gut besetzt.', gilt: 'teils',
          now: 'Andrew Thomas überzeugt. Insgesamt reicht es nur zu Rang 25 beim Schutz vor Sacks und Rang 20 bei erfolgreichen Läufen.',
          so: 'Center Schmitz fehlte neun Spiele, am Sonntag fehlt Francis Mauigoa.' },
        { say: 'Jaxson Dart könnte unter den neuen Coaches zurückfallen.', gilt: 'offen',
          now: 'Er verletzte sich in Week 2 am Knie, nach 39 [[Dropback|Dropbacks]]. Seitdem spielten Winston und McCarthy.',
          so: 'Jetzt fehlt auch McCarthy (Daumen). In Dallas startet Jameis Winston.' },
        { say: 'Beim Verspielen von Führungen kann es nicht schlimmer werden.', gilt: 'ja',
          now: '2025 verloren sie fünf Spiele nach zweistelliger Führung, mehr als alle anderen. 2026 war es eins von acht.',
          so: 'Auf enge Siege ist aber kein Verlass, sie halten ligaweit nicht.' },
        { say: 'Es werden fünf bis neun Siege.', gilt: 'ja',
          now: '8-6-1 bei zwei ausstehenden Spielen.',
          so: 'Gewinnen sie in Dallas und Washington siegt nicht, sind sie Meister der NFC East.' },
      ],
      ranks: [
        [17, '22,4', 21, '21,6'], [26, '25,8', 20, '23,0'], [19, '+0,03', 17, '+0,04'], [15, '−0,01', 20, '−0,06'], [19, '42 %', 20, '42 %'],
        [13, '2,6', 24, '1,5'], [23, '7,7 %', 25, '7,9 %'], [16, '+0,04', 22, '+0,06'], [32, '+0,13', 8, '−0,05'], [15, '2,3', 24, '2,0'], [25, '0,9', 11, '1,4'],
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
    ['Aufstellung und Tempo ziehen mit dem Coach um', 'Das sagt Bootleg Football, und unser Test passt dazu: Bei 16 Wechseln von Head Coaches seit 2016 kamen schwere Aufstellungen (r = 0,62) und die Zahl der Spielzüge (0,61) mit, Vorlieben für Lauf oder Pass kaum (0,2 bis 0,3). Die Stichprobe ist klein.'],
    ['Die Ziele ziehen nicht mit um', 'Drew Petzing brachte seine zwei [[Tight End|Tight Ends]] aus Arizona mit nach Detroit, die vielen Pässe auf sie aber nicht. Wer den Ball bekommt, hängt an den Spielern.'],
    ['Ballgewinne halten nicht', 'Viele [[Ballgewinn|Ballgewinne]] in der ersten Saisonhälfte sagen fast nichts über die zweite (320 Team-Saisons).'],
    ['Enge Siege halten nicht', 'Wer in der ersten Saisonhälfte die knappen Spiele gewinnt, tut das in der zweiten nicht öfter (r = 0,07, 572 Team-Saisons). Die Punktdifferenz hält deutlich besser (0,50).'],
    ['Bei Tight Ends zählt der Anteil an den Pässen', 'In 3.480 Spielen half er der Prognose am meisten. Viel [[Manndeckung]] beim Gegner machte keinen Unterschied (1.301 Spiele).'],
  ],

  // Nächstes Spiel, erscheint bei allen Teams aus `teams`
  games: [
    {
      teams: ['bears', 'lions'],
      title: 'Lions bei den Bears', when: 'Sonntag, 3.1.2027, 22:25 Uhr', tip: 'Unser Tipp: Bears 27:24, Siegchance rund 67 %',
      points: [
        ['Chicago mit dem Ball', 'Bei kurzem 2. [[Down]] ist [[Play-Action]] auf Loveland oder Swift wahrscheinlich. Ohne Campbell ist die Mitte bei Detroit anfälliger.'],
        ['Detroit mit dem Ball', 'Der Lauf wäre gegen Chicagos Defense der richtige Hebel (Rang 20). Ohne Sewell fehlt dafür der wichtigste Blocker.'],
        ['Colston Loveland', 'Unsere Rechnung sieht ihn bei rund 12 [[PPR]]-Punkten. Die Spanne ist groß: Bei ähnlichen Prognosen lag die Hälfte der Ergebnisse zwischen 6 und 15.'],
      ],
    },
    {
      teams: ['giants'],
      title: 'Giants bei den Cowboys', when: 'Sonntag, 3.1.2027, 19:00 Uhr', tip: 'Die Buchmacher sehen Dallas knapp vorn, rund 58 %',
      points: [
        ['New York mit dem Ball', 'Dallas hat die schwächste Laufabwehr der Liga (155 Yards pro Spiel). Das passt zu schweren Aufstellungen und Läufen bei kurzem Weg.'],
        ['Dallas mit dem Ball', 'Der Pass um Dak Prescott ist stark (Rang 5). Gegen den [[Blitz]] war es nur Rang 13, solche Unterschiede halten aber selten. CeeDee Lamb fehlt wohl nach einer Gehirnerschütterung.'],
        ['Cam Skattebo', 'Unsere Rechnung sieht ihn bei 12 bis 14 [[PPR]]-Punkten. Der Gegner hilft, die Aufteilung mit Tracy bremst.'],
      ],
    },
  ],

  sources: [
    ['Bootleg Football', 'Die Aussagen stammen aus den Saisonvorschauen vom Sommer 2026 von Brett Kollmann und EJ Snyder. Ihr Podcast, ihr Projekt. Hier sinngemäß auf Deutsch zusammengefasst. Ihre Ränge können leicht abweichen, weil sie zum Beispiel Läufe des Quarterbacks anders zählen.', '', ''],
    ['nflverse', 'Play-by-Play, Spielplan und Snap-Daten. Alle Auswertungen daraus sind unsere.', 'https://github.com/nflverse', 'nflverse'],
    ['FTN Data', 'Charting zu Play-Action, RPOs, Screens und Blitzes, über nflverse, Lizenz CC-BY-SA 4.0.', 'https://www.ftnfantasy.com', 'FTN'],
    ['FOX Sports', 'Zahlen von Next Gen Stats zu Detroits Deckung in der Saison 2026.', 'https://www.foxsports.com/stories/nfl/how-the-detroit-lions-defense-transformed-into-capable-unit-ahead-of-matchup-vs-bears', 'Artikel'],
    ['Giants.com', 'Verletzungen und Playoff-Szenarien vor Week 17.', 'https://www.giants.com/news/injury-report-statuses-for-giants-vs-cowboys-week-17', 'Report vom 1.1.2027'],
  ],
};
