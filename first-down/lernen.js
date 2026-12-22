// ============================================================
//  FIRST DOWN — Lernbereich, Teil 2 (22.12.2026)
//  Passkonzepte, Draw/Toss, Coverages, Formationen, „Was schlägt was?“
// ============================================================
//  Ergänzt FD_NODES aus tree.js. Nur index.html lädt diese Datei. Neue Felder:
//   play:  Play aus FDSIM.OPLAYS  → Leiste „Gegen welche Coverage?“ unter dem Feld
//   cover: Coverage aus FDSIM.DCALLS → Leiste „Was machen diese Plays damit?“, Auswahl in vs
//   start: Knopf, der beim Öffnen aktiv ist (ohne eigenes diagram Pflicht bei play)
//   forms: Formationen zum Durchtippen
//   nfl:   Kasten „Aus der NFL“
//  Die Spielzüge in den Leisten kommen aus der Simulation (sim.js), die Begründungen
//  aus playbook.js (why): dieselben wie in Karriere und NFL-Woche.
// ============================================================

// Welches Play ist gegen welche Coverage gut (1st & 10)? Aus model.js berechnet, damit die
// Seite nicht erst rechnen muss. Prüfen nach Änderungen am Modell: node sports/nfl/scripts/check-first-down.js
const FD_FIT = {
  iz: 'man press c2 c4 c0 fire', oz: 'man press c2 c4 fire', power: 'man press c2 c4 fire', iso: 'man press c2 c4 fire',
  draw: 'man press c2 c4 blitz c0 fire', toss20: 'man press c2 c4', iz13: 'man press c2 c4 c0 fire',
  quick: 'man press c3 c4 blitz c0 fire', stick: 'man c3 c4 blitz c0 fire box', mid: 'man press c2 c3 c4 fire box',
  mesh: 'man press c2 c3 c4 c0', smash: 'man c2 c3 c4 fire box', flood: 'man press c2 c3 c4 fire box',
  deep: 'press c3 c0 box', verts: 'man press c2 c3 c0 fire box', screen: 'blitz c0', pa: 'man c2 c3 fire box', pa13: 'man press box',
};

// Coverages im Überblick: wie viele greifen an, decken kurz (oder Man), stehen tief. zones: [x, d, Breite, Höhe, Name]
const FD_COVER = {
  c0: { n: [6, 5, 0], node: 'd-c0' },
  man: { n: [4, 6, 1], node: 'd-man' },
  press: { n: [4, 6, 1], node: 'd-press' },
  c2: { n: [4, 5, 2], node: 'd-zone', zones: [[8, 4.5, 6.5, 3.2, 'Flat'], [45.3, 4.5, 6.5, 3.2, 'Flat'], [17.5, 8.5, 5, 3.2, 'Hook'], [35.8, 8.5, 5, 3.2, 'Hook'], [26.65, 10.5, 4.2, 3.4, 'Mitte'], [13, 19, 11.5, 4.6, 'tiefe Hälfte'], [40.3, 19, 11.5, 4.6, 'tiefe Hälfte']] },
  c3: { n: [4, 4, 3], node: 'd-c3', zones: [[8.4, 17.5, 7.6, 5, 'tiefes Drittel'], [26.65, 19, 9, 5, 'tiefes Drittel'], [44.9, 17.5, 7.6, 5, 'tiefes Drittel'], [9.5, 5.6, 7, 3.3, 'Curl/Flat'], [43.8, 5.6, 7, 3.3, 'Curl/Flat'], [21.3, 8, 4.8, 3.3, 'Hook'], [32, 8, 4.8, 3.3, 'Hook']] },
  c4: { n: [4, 3, 4], node: 'd-c4', zones: [[7.2, 16.5, 6.4, 5, 'Viertel'], [20.2, 16.5, 6.2, 5, 'Viertel'], [33.1, 16.5, 6.2, 5, 'Viertel'], [46.1, 16.5, 6.4, 5, 'Viertel'], [13, 6, 7, 3.3, 'kurz'], [26.65, 7, 5.6, 3.3, 'kurz'], [40.3, 6, 7, 3.3, 'kurz']] },
  blitz: { n: [6, 4, 1], node: 'd-blitz' },
  fire: { n: [5, 3, 3], node: 'd-fire', zones: [[8.4, 17.5, 7.6, 5, 'tiefes Drittel'], [26.65, 18.6, 9, 5, 'tiefes Drittel'], [44.9, 17.5, 7.6, 5, 'tiefes Drittel'], [14.5, 6.6, 6.2, 3.3, 'kurz'], [27.6, 6.4, 5, 3.1, 'kurz'], [38.8, 6.6, 5.4, 3.3, 'kurz']] },
  box: { n: null, node: 'd-box' },
};

// Welcher Receiver steht in der Vorführung im Mittelpunkt? Allgemein und für einzelne Coverages (passend zum Erklärtext)
const FD_AIM = {
  quick: ['X', 'SL'], mid: ['X'], deep: ['Z', 'X'], pa: ['Z', 'X'], verts: ['SL', 'TE'], smash: ['SL', 'TE'], mesh: ['SL2', 'TE'], flood: ['SL', 'TE'], stick: ['TE', 'SL'], pa13: ['X', 'TE3'],
  'smash/c4': ['X', 'Z'], 'smash/press': ['X', 'Z'], 'quick/fire': ['Z', 'SL', 'TE'], 'quick/c3': ['Z', 'SL', 'TE'], 'quick/c4': ['Z', 'SL', 'TE'], 'quick/c2': ['SL', 'TE'],
  'stick/fire': ['SL'], 'stick/box': ['SL'], 'stick/c2': ['SL'], 'flood/c4': ['TE', 'SL'], 'deep/c3': ['SL'], 'pa13/press': ['X'], 'pa13/box': ['X'], 'quick/box': ['SL', 'TE'],
};
// Abweichendes Ende der Vorführung: td = hinten steht niemand mehr, short = kommt an, bringt aber wenig
const FD_SHOW = { 'deep/c0': 'td', 'verts/c0': 'td', 'draw/c0': 'td', 'quick/box': 'short' };

Object.assign(FD_NODES, {

  // ================= OFFENSE =================
  'o-concepts': {
    side: 'off', title: 'Passkonzepte', kicker: 'Pass · Routen im Zusammenspiel',
    text: 'Ein {Passkonzept|Konzept} kombiniert zwei bis vier {Route|Routen} so, dass ein bestimmter Verteidiger in Not kommt: Deckt er die eine Route, ist die andere frei. Der {QB} sucht deshalb nicht das ganze Feld ab. Er schaut auf diesen einen Verteidiger und wirft dahin, wo der nicht ist.',
    why: 'Jede {Coverage} hat eine Schwachstelle. Ein gutes Konzept zielt genau darauf.',
    list: [
      'Gegen {Man Coverage}: Receiver kreuzen lassen (Mesh).',
      'Gegen {Zone Coverage}: eine Seite überladen (Smash, Flood) oder die Tiefe (Four Verts).',
      'Gegen den {Blitz}: Ball schnell weg (Stick).',
    ],
    ask: 'Welches Konzept willst du sehen?',
    play: 'smash', start: 'c2', only: true,
    choices: [
      { to: 'o-pass-stick', label: 'Stick', sub: 'Schnell: Hitch oder Flat' },
      { to: 'o-pass-mesh', label: 'Mesh', sub: 'Zwei Crosser kreuzen sich' },
      { to: 'o-pass-smash', label: 'Smash', sub: 'Hitch kurz, Corner dahinter' },
      { to: 'o-pass-flood', label: 'Flood', sub: 'Drei Etagen auf einer Seite' },
      { to: 'o-pass-verts', label: 'Four Verts', sub: 'Vier Receiver laufen tief' },
      { to: 'matrix', label: 'Was schlägt was?', sub: 'Alle Plays gegen alle Coverages', ghost: true },
    ],
    see: 'd-coverage',
  },

  'o-pass-stick': {
    side: 'off', title: 'Stick', kicker: 'Passkonzept · 0–7 Yards', play: 'stick', start: 'c3',
    text: 'Drei Receiver stehen auf einer Seite ({Trips}). Der innerste, meist der {TE}, läuft sechs Yards und dreht sich um ({Hitch}). Der mittlere geht in die {Flat}, der äußere läuft tief und nimmt seinen {CB} mit. Der {QB} schaut auf den Verteidiger zwischen Hitch und Flat: Geht der nach außen, kommt der Ball auf den Hitch. Bleibt er innen, kommt er in die Flat.',
    who: 'Ziel: der TE innen oder der mittlere Receiver. Auf der anderen Seite läuft X einen {Slant} als Ausweg. Der {HB} blockt.',
    why: 'Nach anderthalb Sekunden ist der Ball weg. Das hilft gegen den {Blitz} und gegen tiefe Zonen wie {Cover 3} und {Cover 4}.',
    risk: 'Gegen {Cover 2} steht der {CB|Cornerback} genau in der Flat. Und bei 3rd & 9 reichen sechs Yards nicht.',
    nfl: 'Ein Klassiker der West Coast Offense und bis heute einer der beliebtesten schnellen Pässe der Liga. Viele Teams haben ihn für ihren {TE} im Programm.',
    result: 'Typisch: 5–7 Yards → 2nd & 3 bis 5.',
    choices: [{ to: 'o-concepts', label: 'Anderes Konzept', sub: 'Zurück zu „Passkonzepte“' }],
    see: 'd-c4',
  },

  'o-pass-mesh': {
    side: 'off', title: 'Mesh', kicker: 'Passkonzept · Kreuzen', play: 'mesh', start: 'man',
    text: 'Zwei Receiver laufen flach von links und rechts aufeinander zu und kreuzen sich so eng, dass kein Verteidiger dazwischen passt. In {Man Coverage} müssen ihre Gegenspieler hinterher und stehen sich im Weg. Einer der beiden {Crosser} kommt fast immer frei.',
    who: 'Ziel: einer der Crosser, hier der {TE} von links und ein Receiver aus dem {Bunch} rechts. Dazu laufen eine {Corner}-Route und eine Route in die {Flat}.',
    why: 'Stark gegen {Man Coverage} und {Press Man}. Gegen {Zone Coverage} setzen sich die Crosser einfach in die Lücke zwischen zwei Verteidigern.',
    risk: 'Die Kreuzung braucht rund zwei Sekunden, gegen einen {Blitz} ist das oft zu lang. Und wer beim Kreuzen absichtlich einen Verteidiger wegblockt, kassiert eine Strafe (Offensive Pass Interference).',
    nfl: 'Kommt aus dem College: BYU spielte Mesh in den 1980ern, danach wurde es zum Herzstück der Air Raid Offense von Hal Mumme und Mike Leach. Heute haben es auch viele NFL-Teams im Playbook.',
    result: 'Typisch: 5–10 Yards. Nach dem Fang ist oft noch Platz.',
    choices: [{ to: 'o-concepts', label: 'Anderes Konzept', sub: 'Zurück zu „Passkonzepte“' }],
    see: 'd-man',
  },

  'o-pass-smash': {
    side: 'off', title: 'Smash', kicker: 'Passkonzept · High-Low außen', play: 'smash', start: 'c2',
    text: 'Auf jeder Seite arbeiten zwei Receiver zusammen: Der äußere läuft einen kurzen {Hitch}, der innere dahinter eine {Corner}-Route nach außen. Der {CB|Cornerback} kann nur eine davon nehmen. Geht er nach vorne zum Hitch, ist hinter ihm die Corner-Route frei. Lässt er sich fallen, fängt der Hitch.',
    who: 'Ziel: zuerst die Corner-Route ({Slot|Slot-Receiver} oder {TE}), sonst der Hitch außen.',
    why: 'Das klassische Mittel gegen {Cover 2}: Dort bleibt der Cornerback kurz, und der {S|Safety} kommt von innen zu spät. Zwei Routen in zwei Tiefen gegen einen Verteidiger nennt man {High-Low}.',
    risk: 'Die Corner-Route braucht Zeit, gegen einen {Blitz} wird es eng. Und {Press Man} erdrückt den kurzen Hitch.',
    nfl: 'Steht bei praktisch jedem NFL-Team im Playbook, sobald ein Gegner viel Cover 2 spielt.',
    result: 'Typisch: rund 12 Yards auf die Corner-Route, 5 Yards auf den Hitch.',
    choices: [{ to: 'o-concepts', label: 'Anderes Konzept', sub: 'Zurück zu „Passkonzepte“' }],
    see: 'd-zone',
  },

  'o-pass-flood': {
    side: 'off', title: 'Flood', kicker: 'Passkonzept · Drei Etagen', play: 'flood', start: 'c3',
    text: 'Drei Receiver greifen aus {Trips} dieselbe Seite an, jeder in einer anderen Tiefe: ganz tief ({Go}), in der Mitte ({Corner}, rund 13 Yards) und kurz ({Flat}). Die Seite wird überflutet, denn in vielen Zonen decken dort nur zwei Verteidiger.',
    who: 'Ziel: am liebsten die mittlere Route. Der {QB} liest von tief nach kurz. Auf der anderen Seite läuft X einen {Dig}.',
    why: 'Stark gegen {Cover 3}: Der {CB|Cornerback} muss mit dem Go nach hinten, und vorne ist ein einziger Verteidiger für zwei Receiver zuständig.',
    risk: 'In {Man Coverage} bringt das Überladen nichts extra, da muss ein Receiver sein Duell gewinnen. Und der Ball braucht gut zwei Sekunden: zu lang gegen einen {Blitz}.',
    nfl: 'Viele Teams nennen es Sail. Die Chiefs haben damit {TE} Travis Kelce auf der mittleren Route freigespielt.',
    result: 'Typisch: 10–14 Yards → neuer 1st & 10.',
    choices: [{ to: 'o-concepts', label: 'Anderes Konzept', sub: 'Zurück zu „Passkonzepte“' }],
    see: 'd-c3',
  },

  'o-pass-verts': {
    side: 'off', title: 'Four Verts', kicker: 'Passkonzept · Alle tief', play: 'verts', start: 'c3',
    text: 'Vier Receiver laufen gleichzeitig tief: außen zwei {Go|Go-Routen}, innen zwei {Seam|Seams}. Der {QB} schaut auf den {S|Safety} in der Mitte. Der kann nur einer Seam folgen, also geht der Ball auf die andere.',
    who: 'Ziel: meistens eine der Seams ({Slot} oder {TE}). Nur der {HB} bleibt als Blocker hinten.',
    why: 'Einfache Rechnung: {Cover 3} hat hinten drei Mann für vier Routen, {Cover 2} sogar nur zwei.',
    risk: 'Das dauert über zwei Sekunden, da ist ein {Blitz} oft schneller. Und gegen {Cover 4} steht es hinten vier gegen vier.',
    nfl: 'Ein Grundpfeiler von Air Raid und Run-and-Shoot. Viele andere Plays dort sind nur Antworten darauf, wie Defenses Four Verts stoppen wollen.',
    result: 'Ergebnis: 15–25 Yards oder {Incomplete}.',
    choices: [{ to: 'o-concepts', label: 'Anderes Konzept', sub: 'Zurück zu „Passkonzepte“' }],
    see: 'd-c4',
  },

  'o-pass-pa13': {
    side: 'off', title: 'Play-Action Shot', kicker: 'Pass · Run-Fake aus 13 Personnel', play: 'pa13', start: 'box',
    text: 'Drei {TE|Tight Ends} stehen auf dem Feld, alle rechnen mit einem Run. Der {QB} zeigt den {Handoff} aber nur und wirft dann tief: Der einzige {WR} läuft einen {Post}, ein Tight End kreuzt darunter quer über das Feld.',
    who: 'Ziel: der Post. Nimmt ihn der {S|Safety} weg, ist der {Crosser} darunter frei. Alle anderen blocken.',
    why: 'Gegen 8 in der {Box} steht hinten nur noch ein Safety. Der kann nur eine der beiden Routen nehmen.',
    risk: 'Nur zwei Receiver laufen Routen. Bleiben zwei Safeties tief ({Cover 2}, {Cover 4}), ist beides schwer.',
    nfl: 'Post plus tiefer Crosser heißt bei vielen Teams Yankee. Und schwere Formationen mit mehreren Tight Ends sind seit 2025 wieder im Trend.',
    result: 'Ergebnis: 20+ Yards oder {Incomplete}.',
    choices: [{ to: 'o-pass-pa', label: 'Normale Play-Action', sub: 'Aus 11 Personnel' }, { to: 'o-pass', label: 'Andere Passart', sub: 'Zurück zu „Pass“' }],
    see: 'd-box',
  },

  'o-run-draw': {
    side: 'off', title: 'Draw', kicker: 'Run · Pass-Fake', play: 'draw', start: 'blitz',
    text: 'Sieht erst aus wie ein Pass: Der {QB} geht zurück, die {Offensive Line} weicht nach hinten, die Receiver laufen los. Dann bekommt der {HB} doch den Ball und läuft durch die Mitte, vorbei an den {Pass Rusher|Pass Rushern}, die schon auf dem Weg zum QB sind.',
    who: 'Blocken: Die Linemen lassen die Rusher erst kommen und schieben sie dann aus der Mitte. Der {HB} wartet eine Sekunde und startet erst dann.',
    why: 'Bestraft eine Defense, die nur noch den QB jagt. Darum kommt der Draw gern bei {Third-and-long} und gegen den {Blitz}.',
    risk: 'Stehen trotzdem acht Mann in der {Box}, ist die Mitte zu, Fake hin oder her.',
    nfl: 'Wer ihn erfunden hat, ist umstritten. Bei den Browns soll er in den 1940ern aus Versehen entstanden sein: QB Otto Graham geriet unter Druck und drückte Marion Motley den Ball in die Hand, der lief weit. Auch bei den Bears erzählt man sich, die Idee sei von dort.',
    result: 'Typisch: 4–6 Yards, gegen einen Blitz manchmal viel mehr.',
    choices: [{ to: 'o-run', label: 'Anderer Run', sub: 'Zurück zu „Run“' }],
    see: 'd-blitz',
  },

  'o-run-toss': {
    side: 'off', title: 'Toss', kicker: 'Run · Schnell nach außen', play: 'toss20', start: 'man',
    text: 'Der {QB} wirft dem {HB} den Ball kurz zur Seite, statt ihn zu übergeben ({Toss}). So ist der Ball schneller außen. Der zweite Running Back läuft vorneweg und räumt den ersten Verteidiger weg.',
    who: 'Blocken: Die Linemen laufen gemeinsam zur Seite wie bei Outside Zone, der zweite Back ist der {Lead Blocker}, die {WR} halten ihre Cornerbacks fest.',
    why: 'Gut gegen {Man Coverage}: Dort laufen die Verteidiger außen mit ihren Receivern weg, und der HB hat die Ecke für sich.',
    risk: 'Kommt außen ein Blitzer durch, gibt es schnell Raumverlust. Und wird der kurze Wurf fallen gelassen, darf jeder den Ball aufnehmen ({Fumble}).',
    nfl: 'Die 49ers spielten im November 2025 gegen die Rams genau so eine Version: zwei Backs, der QB in der {Shotgun}.',
    result: 'Typisch: 3–5 Yards, an der Seitenlinie manchmal ein langer Lauf.',
    choices: [{ to: 'o-run', label: 'Anderer Run', sub: 'Zurück zu „Run“' }],
    see: 'd-man',
  },

  'o-forms': {
    side: 'off', title: 'Formationen', kicker: 'Wer steht wo?',
    text: 'Die Zahl sagt, wer auf dem Feld steht ({Personnel}): erste Ziffer Running Backs, zweite Ziffer {TE|Tight Ends}, der Rest sind {WR|Wide Receiver}. Dazu kommt, wie sie sich aufstellen. Tippe die Formationen unter dem Feld durch.',
    why: 'Jede Formation verrät etwas: Viele Backs und Tight Ends sprechen für einen Run, drei Receiver eher für einen Pass. Gute Offenses spielen deshalb aus jeder Formation beides.',
    forms: [
      { key: '11', off: 'gun11', label: '11 Personnel', x: '<b>11 Personnel:</b> 1 HB, 1 TE, 3 WR. Die Standardformation der NFL, von hier geht alles. Der {QB} steht in der {Shotgun}.' },
      { key: '21', off: 'i21', label: '21 (I-Formation)', x: '<b>21 Personnel, I-Formation:</b> 2 Backs ({FB} vor dem {HB}), 1 TE, 2 WR, der QB {Under Center}. Meistens kommt ein Run oder Play-Action.' },
      { key: '13', off: 'h13', label: '13 Personnel', x: '<b>13 Personnel:</b> 1 HB, 3 TE, nur 1 WR. Sehr schwer, gut für kurze Distanzen. Oder für einen tiefen Shot, wenn alle den Run erwarten.' },
      { key: '20', off: 'p20', label: '20 Personnel', x: '<b>20 Personnel:</b> 2 Running Backs neben dem QB, kein TE, 3 WR. Gut für schnelle Läufe nach außen wie den {Toss}.' },
      { key: 'trips', off: 'trips', label: 'Trips', x: '<b>{Trips}:</b> 3 Receiver auf einer Seite, hier der TE und zwei WR. Die Defense muss sich verschieben. Gut für Stick und Flood.' },
      { key: 'bunch', off: 'bunch', label: 'Bunch', x: '<b>{Bunch}:</b> 3 WR eng im Dreieck, der TE steht links an der Line. Beim Loslaufen stehen sie den Verteidigern im Weg. Gut für Mesh, unangenehm für {Press Man}.' },
    ],
    choices: [{ to: 'o-start', label: 'Zurück zur Entscheidung', sub: 'Run oder Pass?' }, { to: 'o-positions', label: 'Wer steht da?', sub: 'Die Positionen kurz erklärt', ghost: true }],
    see: 'd-start',
  },

  'matrix': {
    side: 'off', title: 'Was schlägt was?', kicker: 'Spickzettel', wide: true, matrix: true,
    text: 'Jedes Play gegen jede {Coverage} bei 1st & 10. Tippe ein Feld an, dann siehst du es auf dem Platz und warum es klappt oder nicht.',
    choices: [{ to: 'o-concepts', label: 'Passkonzepte', sub: 'Stick, Mesh, Smash, Flood, Four Verts' }, { to: 'd-coverage', label: 'Coverages', sub: 'Cover 0 bis Cover 4' }],
    see: 'd-coverage',
  },

  // ================= DEFENSE =================
  'd-press': {
    side: 'def', title: 'Press Man', kicker: 'Coverage · Man, ganz eng', cover: 'press', vs: ['mesh', 'deep', 'verts', 'smash', 'screen'], routes: 'mid',
    text: 'Auch hier hat jeder seinen Receiver. Aber die {CB|Cornerbacks} stehen vor dem Snap direkt vor ihnen und stoßen sie beim Loslaufen an. Erlaubt ist das nur auf den ersten fünf Yards. Ein {S|Safety} sichert tief in der Mitte ab.',
    why: 'Kurze Pässe leben vom Timing. Wer am Anfang gestört wird, kommt zu spät, und der {QB} muss den Ball halten.',
    risk: 'Gewinnt der Receiver den ersten Schritt, läuft der Cornerback nur noch hinterher: Dann wird es tief gefährlich. Auch {Mesh} aus dem {Bunch} hilft, weil niemand richtig an die drei engen Receiver herankommt.',
    nfl: 'Ein Markenzeichen der „Legion of Boom“: Seattles Cornerbacks um Richard Sherman standen eng an der Line, dahinter spielten sie meistens Cover 3. Press geht also auch mit Zone Coverage.',
    result: 'Gelingt es: {Incomplete} oder {Sack}. Sonst: ein Big Play.',
    caption: 'Die Cornerbacks stehen Nase an Nase mit ihren Receivern und stören sie beim Loslaufen. Ein Safety bleibt tief.',
    choices: [{ to: 'd-coverage', label: 'Andere Coverage', sub: 'Zurück zu „Pass Defense“' }],
    see: 'o-pass-mesh',
  },

  'd-c3': {
    side: 'def', title: 'Zone: Cover 3', crumb: 'Cover 3', kicker: 'Coverage · 3 tief, 4 kurz', cover: 'c3', vs: ['flood', 'verts', 'mid', 'quick', 'iz', 'screen', 'pa13'],
    text: 'Drei Verteidiger teilen sich die Tiefe: die beiden {CB|Cornerbacks} außen, ein {S|Safety} in der Mitte. Vier decken die kurzen Zonen. Der zweite Safety steht dafür weiter vorne und hilft auch gegen den Run.',
    why: 'Der Allrounder: sieben Mann nah genug für den Run, trotzdem drei Mann tief.',
    risk: 'Vier Verteidiger für die ganze Breite sind wenig. Frei sind oft die {Flat}, die {Seam|Seams} und die Lücke zwischen kurz und tief. {Flood} und {Four Verts} zielen genau darauf.',
    nfl: 'Die meistgespielte Coverage der NFL, rund ein Drittel aller Pässe. Mit ihr ließen die Seahawks („Legion of Boom“) von 2012 bis 2015 viermal in Folge die wenigsten Punkte zu.',
    result: 'Gelingt es: ein kurzer Gewinn vor der Defense. Sonst: ein Pass in die Lücke.',
    caption: 'Drei Mann teilen sich hinten das Feld, vier decken kurz. Die Cornerbacks gehen sofort nach hinten.',
    choices: [{ to: 'd-coverage', label: 'Andere Coverage', sub: 'Zurück zu „Pass Defense“' }],
    see: 'o-pass-flood',
  },

  'd-c4': {
    side: 'def', title: 'Zone: Cover 4', crumb: 'Cover 4', kicker: 'Coverage · 4 tief, 3 kurz', cover: 'c4', vs: ['stick', 'mid', 'draw', 'verts', 'deep', 'pa'],
    text: 'Vier Verteidiger teilen sich die Tiefe, beide {CB|Cornerbacks} und beide {S|Safeties}. Jeder nimmt ein Viertel, deshalb heißt sie auch Quarters. Nur drei bleiben für die kurzen Zonen.',
    why: 'Lange Pässe gehen fast nicht. Gut bei {Third-and-long} oder kurz vor Schluss, wenn nur noch der große Wurf hilft.',
    risk: 'Kurz ist viel Platz: {Stick} und andere schnelle Pässe bringen ihre Yards fast immer. Und gegen den Run fehlt vorne ein Mann.',
    nfl: 'Im Kommen: 2025 spielten die NFL-Teams Cover 4 bei gut 17 % der Pässe, in den Jahren davor waren es knapp 14 %.',
    result: 'Gelingt es: nichts Langes. Dafür gibt es vorne oft 5 Yards.',
    caption: 'Vier Mann stehen tief, jeder bewacht ein Viertel des Felds. Vorne bleiben nur drei.',
    choices: [{ to: 'd-coverage', label: 'Andere Coverage', sub: 'Zurück zu „Pass Defense“' }],
    see: 'o-pass-stick',
  },

  'd-disguise': {
    side: 'def', title: 'Disguise', kicker: 'Coverage · Tarnung',
    text: 'Vor dem Snap zeigt die Defense ein Bild, danach spielt sie etwas anderes. Hier stehen zwei {S|Safeties} tief wie bei {Cover 2}. Mit dem Snap läuft einer nach vorne, der andere in die Mitte: Es ist {Cover 3}.',
    why: 'Der {QB} plant seinen Wurf nach dem, was er sieht. Stimmt das Bild nicht, wirft er in eine volle Zone oder hält den Ball zu lange.',
    risk: 'Die Verteidiger starten vom falschen Platz. Ist einer zu spät, steht seine Zone offen.',
    nfl: 'Gehört heute zum Alltag: Viele Teams zeigen vor dem Snap zwei tiefe Safeties und spielen danach Cover 3 oder Man.',
    ask: 'In der Karriere taucht Disguise ab Woche 4 auf.',
    diagram: {
      off: 'gun11', def: 'nickel', snap: 1.2, zones: FD_COVER.c3.zones,
      paths: {
        LT: { block: true, path: [[0, -1.3]] }, LG: { block: true, path: [[0, -1.3]] }, C: { block: true, path: [[0, -1.3]] }, RG: { block: true, path: [[0, -1.3]] }, RT: { block: true, path: [[0, -1.3]] },
        QB: { path: [[0, -2.2]] }, HB: { block: true, path: [[1.4, 0.6]] },
        X: { path: [[0, 6], [0.4, 5]] }, SL: { path: [[0, 9], [-6, 15]] }, TE: { path: [[0, 9], [9, 15]] }, Z: { path: [[0, 6], [-0.4, 5]] },
      },
      dpaths: {
        LE: { delay: 1.2, path: [[0.36, -1.2], [1.2, -2.2]] }, DT1: { delay: 1.2, path: [[0.1, -1.2], [0.3, -2.2]] }, DT2: { delay: 1.2, path: [[-0.1, -1.2], [-0.3, -2.2]] }, RE: { delay: 1.2, path: [[-0.36, -1.2], [-1.2, -2.2]] },
        FS: { delay: 1.0, path: [[8.6, 5]] }, SS: { delay: 1.0, path: [[5.5, -7.2]] }, CB1: { delay: 1.2, path: [[3, 9.5]] }, CB2: { delay: 1.2, path: [[-3.6, 8.6]] },
        NB: { delay: 1.2, path: [[-3, 0.8]] }, LB1: { delay: 1.2, path: [[-2.6, 3]] }, LB2: { delay: 1.2, path: [[2.4, 3]] },
      },
      ball: [['pass', 'CB2', 2.0, 0.75]], note: { at: 2.8, text: 'Interception!', bad: true },
      caption: 'Der QB sieht Cover 2 und wirft die Corner-Route. Aber es ist Cover 3: Der Cornerback wartet hinten schon und fängt den Ball.',
    },
    choices: [{ to: 'd-c3', label: 'Cover 3', sub: 'So sieht sie ohne Tarnung aus' }, { to: 'd-coverage', label: 'Andere Coverage', sub: 'Zurück zu „Pass Defense“' }],
    see: 'o-pass',
  },

  'd-c0': {
    side: 'def', title: 'Cover 0 Blitz', kicker: 'Pass Rush · alles auf eine Karte', cover: 'c0', vs: ['quick', 'screen', 'draw', 'deep', 'mid', 'flood'], routes: 'mid',
    text: 'Sechs Verteidiger stürmen los, die anderen fünf decken Man. Hinten steht niemand mehr: null {S|Safeties} tief, daher der Name.',
    why: 'Sechs Angreifer gegen fünf oder sechs Blocker: Einer kommt fast immer durch, und zwar schnell.',
    risk: 'Entwischt ein Receiver, ist hinter ihm niemand mehr. Ein kurzer Pass, ein {Screen} oder ein {Draw} kann direkt zum Touchdown werden.',
    nfl: 'Selten: 2025 nur bei 4,5 % der Snaps. Bekannt dafür wurde Brian Flores in Miami. Heute ist er Defensive {Coordinator} der Vikings, und die blitzen 2026 so oft wie kein anderes Team.',
    result: 'Gelingt es: Sack oder ein überhasteter Wurf. Sonst: freie Bahn bis zur Endzone.',
    caption: 'Beide Linebacker rücken an die Line und greifen mit an. Hinten bleibt niemand als Absicherung.',
    choices: [{ to: 'd-pressure', label: 'Andere Idee', sub: 'Zurück zu „Pass Rush“' }],
    see: 'o-pass-quick',
  },

  'd-fire': {
    side: 'def', title: 'Fire Zone', kicker: 'Pass Rush · Zone-Blitz', cover: 'fire', vs: ['draw', 'flood', 'quick', 'screen', 'deep'],
    text: 'Ein {Blitz} mit Netz: Fünf greifen an, darunter ein {LB|Linebacker} und der {NB|Nickelback}. Dafür lässt sich auf der anderen Seite ein {DE} fallen, statt den QB zu jagen. Dahinter decken sechs in Zonen: drei tief, drei kurz.',
    why: 'Der {QB} sieht den Blitz und will schnell den {Slant} werfen. Genau dort wartet aber ein Verteidiger.',
    risk: 'Drei Mann für alle kurzen Zonen: Die {Flat|Flats} sind offen, und beim {Draw} laufen die Blitzer am Ball vorbei.',
    nfl: 'Dick LeBeau machte den Zone-Blitz in den 1980ern bei den Bengals groß. Später gewann er damit als Defensive {Coordinator} der Steelers zwei Super Bowls.',
    result: 'Gelingt es: Sack oder ein Wurf in die Falle. Sonst: ein freier Mann in der Flat.',
    caption: 'Linebacker und Nickelback blitzen, der Defensive End gegenüber lässt sich fallen. Drei Mann bleiben tief.',
    choices: [{ to: 'd-pressure', label: 'Andere Idee', sub: 'Zurück zu „Pass Rush“' }],
    see: 'o-run-draw',
  },
});

// Vorhandene Seiten bekommen dieselbe Leiste unter dem Feld (eigene Skizze bleibt der Einstieg)
Object.entries({
  'o-run-iz': { play: 'iz' }, 'o-run-oz': { play: 'oz' }, 'o-run-power': { play: 'power' }, 'o-run-iso': { play: 'iso' },
  'o-pass-quick': { play: 'quick' }, 'o-pass-mid': { play: 'mid' }, 'o-pass-deep': { play: 'deep' }, 'o-pass-screen': { play: 'screen' }, 'o-pass-pa': { play: 'pa' },
  'd-box': { cover: 'box', vs: ['pa', 'deep', 'pa13', 'stick', 'iz', 'power'] },
  'd-man': { cover: 'man', vs: ['mesh', 'stick', 'toss20', 'deep', 'screen'] },
  'd-zone': { crumb: 'Cover 2', cover: 'c2', vs: ['smash', 'flood', 'mid', 'iz', 'stick', 'deep'] },
  'd-blitz': { cover: 'blitz', vs: ['quick', 'stick', 'screen', 'draw', 'deep', 'pa'] },
}).forEach(([id, x]) => Object.assign(FD_NODES[id], x));

if (typeof module !== 'undefined') module.exports = { FD_FIT, FD_COVER, FD_AIM, FD_SHOW };
