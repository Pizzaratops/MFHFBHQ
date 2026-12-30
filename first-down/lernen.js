// ============================================================
//  FIRST DOWN — Lernbereich, Teil 2 (22.12.2026)
//  Passkonzepte, Draw/Toss, Coverages, Formationen, „Was schlägt was?“
// ============================================================
//  Ergänzt FD_NODES aus tree.js. Nur index.html lädt diese Datei. Neue Felder:
//   play:  Play aus FDSIM.OPLAYS  → Leiste „Gegen welche Coverage?“ unter dem Feld
//   cover: Coverage aus FDSIM.DCALLS → Leiste „Was machen diese Plays damit?“, Auswahl in vs
//   start: Knopf, der beim Öffnen aktiv ist (ohne eigenes diagram Pflicht bei play)
//   forms: Formationen zum Durchtippen · cases: Fälle zum Durchtippen, jeder mit eigenem diagram
//   FD_KEY: der Verteidiger, auf den der QB schaut, mit beiden Fällen (Knöpfe key1 und key2)
//   FD_COVER.holes/quiz: die Löcher der Coverage und eine Frage dazu (Knopf „Löcher“)
//   nfl:   Kasten „Aus der NFL“
//  Die Spielzüge in den Leisten kommen aus der Simulation (sim.js), die Begründungen
//  aus playbook.js (why): dieselben wie in Karriere und NFL-Woche.
// ============================================================

// Welches Play ist gegen welche Coverage gut (1st & 10)? Aus model.js berechnet, damit die
// Seite nicht erst rechnen muss. Prüfen nach Änderungen am Modell: node sports/nfl/scripts/check-first-down.js
const FD_FIT = {
  iz: 'man press c2 c4 c0 fire', oz: 'man press c2 c4 fire', power: 'man press c2 c4 fire', iso: 'man press c2 c4 fire',
  insert: 'man press c2 c4 fire',
  draw: 'man press c2 c4 blitz c0 fire', toss20: 'man press c2 c4', iz13: 'man press c2 c4 c0 fire',
  quick: 'man press c3 c4 blitz c0 fire', stick: 'man c3 c4 blitz c0 fire box', mid: 'man press c2 c3 c4 fire box',
  mesh: 'man press c2 c3 c4 c0', smash: 'man c2 c3 c4 fire box', flood: 'man press c2 c3 c4 fire box',
  deep: 'press c3 c0 box', verts: 'man press c2 c3 c0 fire box', screen: 'blitz c0', pa: 'man c2 c3 fire box', pa13: 'man press box',
};

// Coverages im Überblick: wie viele greifen an, decken kurz (oder Man), stehen tief. zones: [x, d, Breite, Höhe, Name]
// holes: Löcher [x, d, Breite, Höhe, Name, Tiefe des Namens], holesText und quiz dazu.
// run: Laufwege im Bild mit den Löchern (nur in Man Coverage: Dort entstehen die Löcher erst durch die Receiver)
const FD_COVER = {
  c0: { n: [6, 5, 0], node: 'd-c0', holes: [[26.65, 17.5, 24.8, 6.4, 'niemand tief', 21.8]], run: { X: [[0, 21]], SL: [[0.5, 21]], TE: [[0, 19]], Z: [[0, 21]] },
    holesText: 'Das Loch ist riesig: Hinter den fünf Man-Verteidigern steht niemand mehr. Der {QB} muss nur schnell genug sein.',
    quiz: { q: 'Hinten ist alles offen, aber der QB hat kaum Zeit. Was hilft?', opts: ['flood', 'quick', 'smash'], right: 'quick', x: 'Der Ball ist nach gut einer Sekunde weg. Gewinnt der Receiver sein Duell, ist vor ihm niemand mehr.' } },
  man: { n: [4, 6, 1], node: 'd-man', holes: [[26.65, 4.4, 12.5, 2.6, 'quer durch die Mitte', 8.2], [5.4, 18, 5, 6, 'eins\ngegen eins', 21.2], [47.9, 18, 5, 6, 'eins\ngegen eins', 21.2]], run: { X: [[0, 21]], SL: [[1.5, 3.2], [24, 5.6]], TE: [[-1, 5], [-18, 4.6]], Z: [[0, 21]] },
    holesText: 'Feste Löcher gibt es in {Man Coverage} nicht, die Verteidiger laufen ja mit. Schwer wird es für sie, wenn Receiver quer durch die Mitte kreuzen. Und außen hilft der {S|Safety} zu spät: Dort steht es eins gegen eins.',
    quiz: { q: 'Welches Konzept lässt die Verteidiger ineinanderlaufen?', opts: ['screen', 'deep', 'mesh'], right: 'mesh', x: 'Zwei {Crosser} kreuzen sich eng. Einer der beiden Verteidiger bleibt im Verkehr hängen.' } },
  press: { n: [4, 6, 1], node: 'd-press', holes: [[5.4, 17.5, 5, 6.6, 'hinter\ndem CB', 21.2], [47.9, 17.5, 5, 6.6, 'hinter\ndem CB', 21.2]], run: { X: [[0, 21]], SL: [[0, 6], [-0.4, 5.4]], TE: [[0, 6], [0.4, 5.4]], Z: [[0, 21]] },
    holesText: 'Die {CB|Cornerbacks} stehen ganz vorne. Kommt der Receiver an ihnen vorbei, ist außen dahinter viel Platz: Der {S|Safety} steht in der Mitte und hat einen weiten Weg.',
    quiz: { q: 'Der Receiver kommt am Cornerback vorbei. Was lohnt sich jetzt?', opts: ['smash', 'deep', 'screen'], right: 'deep', x: 'Der Cornerback läuft nur noch hinterher. Jetzt lohnt sich der lange Ball.' } },
  c2: { n: [4, 5, 2], node: 'd-zone', holes: [[4.7, 12.4, 4.4, 3.4, 'Sideline'], [48.6, 12.4, 4.4, 3.4, 'Sideline'], [26.65, 19.4, 3.6, 5, 'Mitte']],
    holesText: 'Zwei Löcher: außen an der Seitenlinie zwischen {CB|Cornerback} und {S|Safety}, und tief in der Mitte zwischen den beiden Safeties.',
    quiz: { q: 'Welches Konzept trifft das Loch an der Sideline?', opts: ['smash', 'stick', 'quick'], right: 'smash', x: 'Der {Hitch} hält den Cornerback vorne, die {Corner}-Route läuft genau in das Loch dahinter.' },
    zones: [[8, 4.5, 6.5, 3.2, 'Flat'], [45.3, 4.5, 6.5, 3.2, 'Flat'], [17.5, 8.5, 5, 3.2, 'Hook'], [35.8, 8.5, 5, 3.2, 'Hook'], [26.65, 10.5, 4.2, 3.4, 'Mitte'], [13, 19, 11.5, 4.6, 'tiefe Hälfte'], [40.3, 19, 11.5, 4.6, 'tiefe Hälfte']] },
  c3: { n: [4, 4, 3], node: 'd-c3', holes: [[4.6, 2.2, 4.3, 2.3, 'Flat'], [48.7, 2.2, 4.3, 2.3, 'Flat'], [17.1, 17.5, 3.1, 5.6, 'Seam'], [36.2, 17.5, 3.1, 5.6, 'Seam']],
    holesText: 'Kurz außen in der {Flat} kommt der Verteidiger erst von innen angelaufen. Und tief liegen zwischen den drei Dritteln die beiden {Seam|Seams}.',
    quiz: { q: 'Welches Konzept schickt zwei Receiver in die Seams?', opts: ['screen', 'verts', 'power'], right: 'verts', x: 'Vier Receiver laufen tief, hinten stehen aber nur drei Mann. In einer der beiden Seams ist fast immer einer frei.' },
    zones: [[8.4, 17.5, 7.6, 5, 'tiefes Drittel'], [26.65, 19, 9, 5, 'tiefes Drittel'], [44.9, 17.5, 7.6, 5, 'tiefes Drittel'], [9.5, 5.6, 7, 3.3, 'Curl/Flat'], [43.8, 5.6, 7, 3.3, 'Curl/Flat'], [21.3, 8, 4.8, 3.3, 'Hook'], [32, 8, 4.8, 3.3, 'Hook']] },
  c4: { n: [4, 3, 4], node: 'd-c4', holes: [[4.6, 3.4, 4.3, 3, 'Flat'], [48.7, 3.4, 4.3, 3, 'Flat']],
    holesText: 'Tief ist alles zu. Offen sind die beiden {Flat|Flats}: Dort steht niemand, und die {CB|Cornerbacks} sind zehn Yards weiter hinten.',
    quiz: { q: 'Welcher Pass holt sich den Platz vor den vier tiefen Verteidigern?', opts: ['deep', 'verts', 'stick'], right: 'stick', x: 'Der Ball ist nach anderthalb Sekunden bei einem Receiver, der vier bis sechs Yards tief steht. Bis die tiefen Verteidiger da sind, ist er längst gefangen.' },
    zones: [[7.2, 16.5, 6.4, 5, 'Viertel'], [20.2, 16.5, 6.2, 5, 'Viertel'], [33.1, 16.5, 6.2, 5, 'Viertel'], [46.1, 16.5, 6.4, 5, 'Viertel'], [13, 6, 7, 3.3, 'kurz'], [26.65, 7, 5.6, 3.3, 'kurz'], [40.3, 6, 7, 3.3, 'kurz']] },
  blitz: { n: [6, 4, 1], node: 'd-blitz', holes: [[14.6, 5.4, 7, 3.2, 'hier fehlt einer', 9.7], [35.4, -5.2, 5.8, 2.5, 'hinter den\nBlitzern']], run: { X: [[0, 21]], SL: [[0.6, 6.4], [1, 5.8]], TE: [[0, 14]], Z: [[0, 21]] },
    holesText: 'Wo ein Blitzer herkommt, fehlt er hinten. Hier ist links im {Slot} Platz. Und hinter den Blitzern ist auch niemand mehr: Dort landet der {Screen}.',
    quiz: { q: 'Sechs stürmen los. Welcher Pass nutzt den Platz hinter ihnen?', opts: ['deep', 'smash', 'screen'], right: 'screen', x: 'Die Blitzer rennen am {HB} vorbei. Er fängt den kurzen Ball und hat drei Blocker vor sich.' } },
  fire: { n: [5, 3, 3], node: 'd-fire', holes: [[4.6, 3.2, 4.3, 2.9, 'Flat'], [48.7, 3.2, 4.3, 2.9, 'Flat']],
    holesText: 'Nur drei Verteidiger decken kurz, und sie stehen innen, um den schnellen {Slant} abzufangen. Außen sind beide {Flat|Flats} leer.',
    quiz: { q: 'Welches Konzept schickt sicher jemanden in die leere Flat?', opts: ['flood', 'deep', 'mesh'], right: 'flood', x: 'Drei Receiver auf einer Seite, einer davon läuft direkt in die {Flat}. Dort deckt ihn niemand.' },
    zones: [[8.4, 17.5, 7.6, 5, 'tiefes Drittel'], [26.65, 18.6, 9, 5, 'tiefes Drittel'], [44.9, 17.5, 7.6, 5, 'tiefes Drittel'], [14.5, 6.6, 6.2, 3.3, 'kurz'], [27.6, 6.4, 5, 3.1, 'kurz'], [38.8, 6.6, 5.4, 3.3, 'kurz']] },
  box: { n: null, node: 'd-box', holes: [[10.5, 18, 9.5, 6, 'tief', 22], [42.8, 18, 9.5, 6, 'tief', 22]], run: { X: [[1.5, 21]], SL: [[0, 19]], Z: [[-3, 21]] },
    holesText: 'Acht Mann stehen vorne, tief bleibt nur ein {S|Safety}. Links und rechts von ihm ist die ganze Tiefe offen.',
    quiz: { q: 'Alle warten auf den Run. Was bestraft das am meisten?', opts: ['iz', 'pa', 'power'], right: 'pa', x: 'Der Fake zieht die {LB|Linebacker} noch einen Schritt nach vorne. Dahinter ist der Receiver allein.' } },
};

// Welcher Receiver steht in der Vorführung im Mittelpunkt? Allgemein und für einzelne Coverages (passend zum Erklärtext)
const FD_AIM = {
  quick: ['X', 'SL'], mid: ['X'], deep: ['Z', 'X'], pa: ['Z', 'X'], verts: ['SL', 'TE'], smash: ['SL', 'TE'], mesh: ['SL2', 'TE'], flood: ['SL', 'TE'], stick: ['TE', 'SL'], pa13: ['X', 'TE3'],
  'smash/c4': ['X', 'Z'], 'smash/press': ['X', 'Z'], 'quick/fire': ['Z', 'SL', 'TE'], 'quick/c3': ['Z', 'SL', 'TE'], 'quick/c4': ['Z', 'SL', 'TE'], 'quick/c2': ['SL', 'TE'],
  'stick/fire': ['SL'], 'stick/box': ['SL'], 'stick/c2': ['SL'], 'flood/c4': ['TE', 'SL'], 'deep/c3': ['SL'], 'pa13/press': ['X'], 'pa13/box': ['X'], 'quick/box': ['SL', 'TE'],
};
// Abweichendes Ende der Vorführung: td = hinten steht niemand mehr, short = kommt an, bringt aber wenig
const FD_SHOW = { 'deep/c0': 'td', 'verts/c0': 'td', 'draw/c0': 'td', 'quick/box': 'short' };

// ---------- Key-Verteidiger ----------
// Auf wen schaut der QB nach dem Snap? Zwei Fälle, zwei Antworten. Die Bilder kommen aus der Simulation,
// nur die Aufgabe des Key-Verteidigers wird vorgegeben (def ändert die Aufgaben, paths die Laufwege der Offense).
//   ids: der Key (leer = wer den Zielreceiver deckt) · go: wohin der Ball geht · alt: die andere Route des Konflikts
const keyZone = (x, d, rx) => ({ zone: [x, d, rx || 6.5, false, 0] }), keyDeep = (x, d, rx) => ({ zone: [x, d, rx || 9.5, true, 11] }), keyWay = (path, delay, speed) => ({ path, delay, speed });
// Man Coverage: Die Verteidiger von win verlieren ihr Duell, die von lose bleiben dran
const keyBeat = (pk, win, lose) => Object.keys(pk.specs).forEach(k => {
  const f = pk.specs[k].follow; if (!f || (win.indexOf(f) < 0 && lose.indexOf(f) < 0)) return;
  pk.specs[k] = Object.assign({}, pk.specs[k], { beat: win.indexOf(f) >= 0 ? 3.4 : 0 });
});
const FD_KEY = {
  quick: { cover: 'c3', ids: ['NB'], who: 'Der Nickelback', dem: 'den Nickelback', cases: [
    { chip: 'geht nach außen', tag: 'geht raus', go: 'X', alt: 'SL', yac: 4, def: pk => { pk.specs.NB = keyZone(7.5, 3.5); }, x: 'Er geht mit dem {Slot}-Receiver nach außen. Innen ist der Weg für den {Slant} frei.' },
    { chip: 'bleibt innen', tag: 'bleibt innen', go: 'SL', alt: 'X', yac: 4, def: pk => { pk.specs.NB = keyZone(12.5, 6.4, 3.4); }, x: 'Er steht genau im Weg des {Slant}. Dafür hat der {Slot}-Receiver außen Platz.' },
  ] },
  stick: { cover: 'c3', ids: ['NB'], who: 'Der Nickelback', dem: 'den Nickelback', cases: [
    { chip: 'geht nach außen', tag: 'geht raus', go: 'TE', alt: 'SL', yac: 2, def: pk => { pk.specs.NB = keyZone(47, 3.5); }, x: 'Er geht mit in die {Flat}. Innen dreht sich der {TE} um und ist frei: Ball auf den {Hitch}.' },
    { chip: 'bleibt innen', tag: 'bleibt innen', go: 'SL', alt: 'TE', yac: 4, def: pk => { pk.specs.NB = keyZone(37.8, 6, 3.6); }, x: 'Er bleibt beim {Hitch}. Außen ist niemand mehr: Ball in die {Flat}.' },
  ] },
  mid: { cover: 'c3', ids: ['LB1'], who: 'Der Linebacker', dem: 'den Linebacker links', cases: [
    { chip: 'geht auf den TE', tag: 'geht zum TE', go: 'X', alt: 'TE', yac: 3, def: pk => { pk.specs.LB1 = keyZone(24.5, 6.2, 6); }, x: 'Er nimmt den {TE} vor sich. Hinter ihm geht die Lücke für den {Dig} auf.' },
    { chip: 'lässt sich fallen', tag: 'sinkt nach hinten', go: 'TE', alt: 'X', yac: 4, def: pk => { pk.specs.LB1 = keyWay([[-3.5, 3.4], [-9, 6.4]], 0.5, 4.6); }, x: 'Er sinkt genau in die Bahn des {Dig}. Vor ihm ist der {TE} frei: weniger Yards, aber sicher.' },
  ] },
  deep: { cover: 'box', ids: ['FS'], who: 'Der Safety', dem: 'den einzigen tiefen Safety', cases: [
    { chip: 'kommt nach vorne', tag: 'kommt vor', go: 'Z', alt: 'SL', yac: 2, def: pk => { keyBeat(pk, ['Z'], ['SL', 'X']); pk.specs.FS = keyWay([[-3, 0], [-9, -1.6]], 0.9, 5); }, x: 'Er springt auf den {Slot}-Receiver. Hinter ihm ist die Mitte offen: Ball auf den {Post}.' },
    { chip: 'bleibt tief', tag: 'bleibt tief', go: 'SL', alt: 'Z', yac: 3, def: pk => { keyBeat(pk, ['SL'], ['Z', 'X']); pk.specs.FS = keyDeep(36, 19, 10); }, x: 'Er bleibt beim {Post}. Davor ist der {Slot}-Receiver frei: elf Yards statt Big Play, aber sicher.' },
  ] },
  pa: { cover: 'box', ids: ['LB1', 'LB2'], who: 'Die Linebacker', dem: 'die beiden Linebacker', cases: [
    { chip: 'beißen an', tag: 'beißen an', go: 'Z', alt: null, yac: 6, def: pk => { keyBeat(pk, ['Z'], ['SL', 'X']); }, x: 'Sie laufen nach vorne zum vermeintlichen Run. Hinter ihnen kreuzt der Receiver völlig frei.' },
    { chip: 'bleiben hinten', tag: 'bleiben hinten', go: 'HB', alt: 'Z', yac: 4, paths: { HB: { delay: 0.2, path: [[2.4, 0.3], [3.8, 4.2], [3.6, 8.4]] } }, def: pk => { keyBeat(pk, [], ['Z', 'SL', 'X']); pk.specs.LB1 = keyWay([[-1, 5.5]], 0.5, 4.6); pk.specs.LB2 = keyWay([[3.2, 6]], 0.5, 4.6); }, x: 'Sie fallen nicht darauf rein und stehen in der Wurfbahn. Dann ist vor ihnen Platz: kurz zum {HB}, das ist der {Checkdown}.' },
  ] },
  pa13: { cover: 'box', ids: ['FS'], who: 'Der Safety', dem: 'den einzigen tiefen Safety', cases: [
    { chip: 'kommt nach vorne', tag: 'kommt vor', go: 'X', alt: 'TE3', yac: 1, def: pk => { keyBeat(pk, ['X'], ['TE3']); pk.specs.FS = keyWay([[-4, -1.5], [-8.5, -3.5]], 1, 4.6); }, x: 'Er geht auf den {Crosser}. Hinter ihm ist niemand mehr: Ball auf den {Post}.' },
    { chip: 'bleibt tief', tag: 'bleibt tief', go: 'TE3', alt: 'X', yac: 5, def: pk => { keyBeat(pk, ['TE3'], ['X']); pk.specs.FS = keyDeep(15, 20, 14); }, x: 'Er bleibt beim {Post}. Darunter ist der {Crosser} frei.' },
  ] },
  mesh: { cover: 'man', ids: null, who: 'Der Verteidiger', dem: 'die Verteidiger der beiden Crosser', cases: [
    { chip: 'vom TE bleibt hängen', tag: 'bleibt hängen', go: 'TE', alt: 'SL2', yac: 5, def: pk => { keyBeat(pk, ['TE'], ['SL2', 'Z', 'SL']); }, x: 'Der {CB} kommt beim Kreuzen nicht durch. Der {TE} läuft ihm davon: Ball zum TE.' },
    { chip: 'vom WR bleibt hängen', tag: 'bleibt hängen', go: 'SL2', alt: 'TE', yac: 5, def: pk => { keyBeat(pk, ['SL2'], ['TE', 'Z', 'SL']); }, x: 'Diesmal steckt der Verteidiger des Receivers fest. Also geht der Ball zum anderen {Crosser}.' },
  ] },
  smash: { cover: 'c2', ids: ['CB1'], who: 'Der Cornerback', dem: 'den Cornerback links', cases: [
    { chip: 'bleibt vorne', tag: 'bleibt vorne', go: 'SL', alt: 'X', yac: 2, def: () => {}, x: 'Er bleibt beim {Hitch}. Hinter ihm ist die {Corner}-Route frei, der {S|Safety} kommt zu spät.' },
    { chip: 'lässt sich fallen', tag: 'geht nach hinten', go: 'X', alt: 'SL', yac: 3, def: pk => { pk.specs.CB1 = keyWay([[1.5, 3.5], [3.4, 8.6]], 0.35, 5.6); }, x: 'Er läuft mit der {Corner}-Route nach hinten. Vorne steht der {Hitch} ganz allein.' },
  ] },
  flood: { cover: 'c3', ids: ['NB'], who: 'Der Nickelback', dem: 'den Nickelback', cases: [
    { chip: 'geht in die Flat', tag: 'geht in die Flat', go: 'SL', alt: 'TE', yac: 2, def: pk => { pk.specs.NB = keyZone(44.5, 3.5); }, x: 'Er nimmt den kurzen Receiver, und der {CB} ist mit dem {Go} tief. Dazwischen ist die {Corner}-Route frei.' },
    { chip: 'lässt sich fallen', tag: 'geht nach hinten', go: 'TE', alt: 'SL', yac: 6, def: pk => { pk.specs.NB = keyWay([[2.6, 4.2], [5.4, 7.6]], 0.45, 5); }, x: 'Er sinkt unter die {Corner}-Route. Damit ist die {Flat} leer: kurzer Pass zum {TE}, der noch Platz zum Laufen hat.' },
  ] },
  verts: { cover: 'c3', ids: ['FS'], who: 'Der Safety', dem: 'den Safety in der Mitte', cases: [
    { chip: 'geht nach links', tag: 'geht nach links', go: 'TE', alt: 'SL', yac: 3, def: pk => { pk.specs.FS = keyDeep(17, 19); }, x: 'Er folgt der linken {Seam}. Rechts läuft der {TE} allein durch die Naht.' },
    { chip: 'geht nach rechts', tag: 'geht nach rechts', go: 'SL', alt: 'TE', yac: 2, def: pk => { pk.specs.FS = keyDeep(33.5, 19); }, x: 'Er folgt der rechten {Seam}. Links ist der {Slot}-Receiver frei.' },
  ] },
};

// Aus 30 Varianten das klarste Bild: Das Ziel ist frei, die andere Route zu (app.js zeigt es, der Selbsttest prüft es)
function FD_KEYBEST(o, i) {
  const K = FD_KEY[o], c = K.cases[i], mod = { def: c.def, paths: c.paths }; let best = null;
  for (let n = 1; n <= 30; n++) {
    const ro = window.FDSIM.readOptions(o, K.cover, n * 104729, mod), sep = id => { const q = ro.opts.find(x => x.id === id); return q ? q.sep : NaN; };
    const go = sep(c.go), alt = c.alt ? sep(c.alt) : 0, v = Math.min(go, 5.5) - Math.max(alt, 0.8) * 1.3;
    if (!best || v > best.v + 0.01) best = { v, go, alt, seed: n * 104729, mod };
  }
  return best;
}

// ---------- Pass Protection ----------
// Fünf Fälle aus derselben Aufstellung: Vier Linemen kommen immer, dazu der linke LB, der rechte LB oder der rechte LB mit dem Safety.
// free: wer keinen Blocker hat (prüft der Selbsttest), tell: Texte beim Antippen eines Spielers
function protCase(k) {
  const F = Object.assign({}, FD_DEF.nickel, { FS: [25, 14, 'S'], SS: [38, 4.5, 'S'] }), L = k === 'links', R = k === 'rechts' || k === 'hot' || k === 'fehler', S = k === 'hot' || k === 'fehler';
  const rush = 'Pass Rush: Er will so schnell wie möglich zum {QB}. Er kommt immer.';
  const tell = {
    LT: 'Nimmt den linken {DE}.', LG: 'Nimmt den linken {DT}.' + (L ? '' : ' Weil der linke {LB} nicht kommt, hilft ihm der Center.'), RG: 'Nimmt den rechten {DT}. Er hat keine Hilfe.', RT: 'Nimmt den rechten {DE}. Er hat keine Hilfe.',
    C: 'Gibt den {Snap}. Danach achtet er auf den linken {LB}. ' + (L ? 'Der blitzt, also blockt er ihn.' : 'Der blitzt nicht, also hilft er links gegen den {DT}.'),
    HB: { vier: 'Schaut zuerst auf den rechten {LB}. Der kommt nicht, also läuft er raus und ist kurz anspielbar.', links: 'Schaut auf den rechten {LB}. Der kommt nicht, also läuft er raus und ist kurz anspielbar.', rechts: 'Sein Mann ist der rechte {LB}. Der blitzt, also blockt er ihn.', hot: 'Zwei kommen auf seiner Seite. Er nimmt den inneren, den {LB}, weil der den kürzeren Weg zum {QB} hat.', fehler: 'Zwei kommen auf seiner Seite. Er nimmt den äußeren, und das ist der Fehler: Innen ist der Weg frei.' }[k],
    LE: rush, DT1: rush, DT2: rush, RE: rush,
    LB1: L ? '{Blitz}: Er stürmt durch die Mitte. Für ihn ist der Center zuständig.' : 'Lässt sich fallen und deckt die Mitte. Vor dem Snap weiß die Offense das nicht.',
    LB2: R ? '{Blitz}: Er stürmt zwischen Guard und Tackle durch. ' + (k === 'fehler' ? 'Niemand blockt ihn.' : 'Für ihn ist der {HB} zuständig.') : 'Lässt sich fallen und deckt kurz rechts. Der {HB} hat ihn trotzdem im Blick.',
    SS: S ? '{Blitz} von außen. ' + (k === 'hot' ? 'Für ihn hat die Offense keinen Blocker mehr. Dafür fehlt er beim {TE}.' : 'Der {HB} nimmt ihn auf, aber der falsche Mann bleibt frei.') : '{Man Coverage}: Er folgt dem {TE}.',
  };
  const paths = {
    LT: { block: true, path: [[-0.5, -1.6], [-0.2, -3.0]] }, LG: { block: true, path: [[0.1, -1.2], [L ? -0.2 : 0.2, -2.6]] }, C: { block: true, path: L ? [[-0.3, -1.1], [-0.1, -2.6]] : [[-0.4, -1.1], [-0.6, -2.7]] },
    RG: { block: true, path: [[0, -1.2], [-0.3, -2.6]] }, RT: { block: true, path: [[0.7, -1.6], [0.5, -3.0]] },
    QB: { path: [[0, -1.6]] },
    X: { path: [[0, 11], [9, 11.5]] }, SL: { path: [[0, 5.5], [-0.3, 4.8]] }, Z: { path: [[0, 14]] }, TE: { path: S ? [[0.6, 3], [6, 4.6]] : [[0.4, 8], [0.4, 12]] },
    HB: k === 'rechts' || k === 'hot' ? { block: true, path: [[2.0, 1.0], [4.6, 1.2]] } : k === 'fehler' ? { block: true, path: [[2.0, 1.0], [6.9, 0.2]] } : { path: [[1.6, 0.9, 0.45], [9.0, -0.5], [13.0, 3.5]] },
  };
  const dpaths = {
    LE: { path: [[0.0, -2.6], [1.0, -4.8]] }, DT1: { path: [[-0.7, -1.6], [-0.9, -3.5]] }, DT2: { path: [[-0.5, -1.6], [-1.0, -3.5]] }, RE: { path: [[-0.4, -2.6], [-2.2, -4.8]] },
    LB1: L ? { delay: 0.1, path: [[1.9, -4.0], [2.4, -7.2]] } : { delay: 0.3, path: [[-1.5, 3.5]] },
    LB2: k === 'fehler' ? { delay: 0.1, speed: 5.8, path: [[0.8, -4.4], [0.2, -7.4], [-2.4, -11.2]] } : R ? { delay: 0.1, path: [[0.8, -4.4], [0.3, -7.4]] } : { delay: 0.3, path: [[2.0, 3.0]] },
    SS: k === 'hot' ? { path: [[-2.4, -5.2], [-6, -9.4], [-9.6, -10.6]] } : k === 'fehler' ? { path: [[-2.4, -5.2], [-5.4, -8.6]] } : { follow: 'TE', lag: 0.25, off: [0.4, 1.3] },
    CB1: { follow: 'X', lag: 0.3, off: [0.3, 1.4] }, NB: { follow: 'SL', lag: 0.3, off: [1.4, 3.4] }, CB2: { follow: 'Z', lag: 0.2, off: [-0.3, 1.6] }, FS: { delay: 0.3, path: [[1.6, 4]] },
  };
  return {
    off: 'gun11', defF: F, snap: 0.9, paths, dpaths, tell, free: S ? [k === 'hot' ? 'SS' : 'LB2'] : [],
    ball: k === 'fehler' ? [] : [k === 'hot' ? ['pass', 'TE', 1.15, 0.4] : k === 'rechts' ? ['pass', 'SL', 1.9, 0.45] : ['pass', 'HB', 2.6, 0.4]],
    sack: k === 'fehler' ? { by: 'LB2', at: 2.25 } : null,
  };
}

Object.assign(FD_NODES, {

  // ================= OFFENSE =================
  'o-concepts': {
    side: 'off', title: 'Passkonzepte', kicker: 'Pass · Routen im Zusammenspiel',
    text: 'Ein {Passkonzept|Konzept} kombiniert zwei bis vier {Route|Routen} so, dass ein bestimmter Verteidiger in Not kommt: Deckt er die eine Route, ist die andere frei. Der {QB} sucht deshalb nicht das ganze Feld ab. Er schaut auf diesen einen Verteidiger, seinen {Key}, und wirft dahin, wo der nicht ist.',
    why: 'Jede {Coverage} hat eine Schwachstelle. Ein gutes Konzept zielt genau darauf.',
    list: [
      'Gegen {Man Coverage}: Receiver kreuzen lassen (Mesh).',
      'Gegen {Zone Coverage}: eine Seite überladen (Smash, Flood) oder die Tiefe (Four Verts).',
      'Gegen den {Blitz}: Ball schnell weg (Stick).',
    ],
    ask: 'Welches Konzept willst du sehen?',
    play: 'smash', start: 'key1', only: true,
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
    side: 'off', title: 'Stick', kicker: 'Passkonzept · 0–7 Yards', play: 'stick', start: 'key1',
    text: 'Drei Receiver stehen auf einer Seite ({Trips}). Der innerste, meist der {TE}, läuft sechs Yards und dreht sich um ({Hitch}). Der mittlere geht in die {Flat}, der äußere läuft tief und nimmt seinen {CB} mit. Der {Key} ist der Verteidiger zwischen Hitch und Flat: Geht er nach außen, kommt der Ball auf den Hitch. Bleibt er innen, geht der Ball in die Flat.',
    who: 'Ziel: der TE innen oder der mittlere Receiver. Auf der anderen Seite läuft X einen {Slant} als Ausweg. Der {HB} blockt.',
    why: 'Nach anderthalb Sekunden ist der Ball weg. Das hilft gegen den {Blitz} und gegen tiefe Zonen wie {Cover 3} und {Cover 4}.',
    risk: 'Gegen {Cover 2} steht der {CB|Cornerback} genau in der Flat. Und bei 3rd & 9 reichen sechs Yards nicht.',
    nfl: 'Ein Klassiker der West Coast Offense und bis heute einer der beliebtesten schnellen Pässe der Liga. Viele Teams haben ihn für ihren {TE} im Programm.',
    result: 'Typisch: 5–7 Yards → 2nd & 3 bis 5.',
    choices: [{ to: 'o-concepts', label: 'Anderes Konzept', sub: 'Zurück zu „Passkonzepte“' }],
    see: 'd-c4',
  },

  'o-pass-mesh': {
    side: 'off', title: 'Mesh', kicker: 'Passkonzept · Kreuzen', play: 'mesh', start: 'key1',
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
    side: 'off', title: 'Smash', kicker: 'Passkonzept · High-Low außen', play: 'smash', start: 'key1',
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
    side: 'off', title: 'Flood', kicker: 'Passkonzept · Drei Etagen', play: 'flood', start: 'key1',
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
    side: 'off', title: 'Four Verts', kicker: 'Passkonzept · Alle tief', play: 'verts', start: 'key1',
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
    side: 'off', title: 'Play-Action Shot', kicker: 'Pass · Run-Fake aus 13 Personnel', play: 'pa13', start: 'key1',
    text: 'Drei {TE|Tight Ends} stehen auf dem Feld, alle rechnen mit einem Run. Der {QB} zeigt den {Handoff} aber nur und wirft dann tief: Der einzige {WR} läuft einen {Post}, ein Tight End kreuzt darunter quer über das Feld.',
    who: 'Ziel: der Post. Nimmt ihn der {S|Safety} weg, ist der {Crosser} darunter frei. Alle anderen blocken.',
    why: 'Gegen 8 in der {Box} steht hinten nur noch ein Safety. Der kann nur eine der beiden Routen nehmen.',
    risk: 'Nur zwei Receiver laufen Routen. Bleiben zwei Safeties tief ({Cover 2}, {Cover 4}), ist beides schwer.',
    nfl: 'Post plus tiefer Crosser heißt bei vielen Teams Yankee. Und schwere Formationen mit mehreren Tight Ends sind seit 2025 wieder im Trend.',
    result: 'Ergebnis: 20+ Yards oder {Incomplete}.',
    choices: [{ to: 'o-pass-pa', label: 'Normale Play-Action', sub: 'Aus 11 Personnel' }, { to: 'o-pass', label: 'Andere Passart', sub: 'Zurück zu „Pass“' }],
    see: 'd-box',
  },

  'o-run-insert': {
    side: 'off', title: 'Insert', kicker: 'Run · TE als Lead Blocker', play: 'insert', start: 'c2',
    text: 'Der {TE} steht nicht an der Line, sondern einen Schritt dahinter. Nach dem {Snap} läuft er nach innen, geht durch die {Gap|A-Gap} neben dem Center und blockt den {LB}, den die Line absichtlich frei lässt ({Insert}). Der {HB} läuft direkt hinter ihm her.',
    who: 'Blocken: {Double Team} am linken {DT}, die anderen Linemen haben je einen Gegner. Der {TE} ist der {Lead Blocker}, also das, was bei Iso der {FB} macht.',
    why: 'Ein Run mit Vorblocker, ohne dass ein Fullback auf dem Feld steht. Mit drei Receivern rechnet die Defense eher mit einem Pass und stellt weniger Leute in die {Box}.',
    risk: 'Der TE braucht einen Moment, bis er innen ist. Steht bei einem {Blitz} schon jemand in der Lücke, kommt er zu spät.',
    nfl: 'Bears-Coach Ben Johnson ließ Insert schon 2024 bei den Lions spielen, damals noch als Offensive Coordinator. Ein {TE}, der hinter der Line steht, nahm dort den mittleren {LB}.',
    result: 'Typisch: 3–5 Yards → 2nd & 5 bis 7.',
    choices: [{ to: 'o-run-iso', label: 'Zum Vergleich: Iso', sub: 'Dasselbe mit Fullback' }, { to: 'o-run', label: 'Anderer Run', sub: 'Zurück zu „Run“' }],
    see: 'd-zone',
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
      { key: 'wing', off: 'wing11', label: 'TE als Wing', x: '<b>11 Personnel, TE als Wing:</b> Dieselben Spieler, aber der {TE} steht einen Schritt hinter der Line. Von dort kann er vorneweg blocken, zum Beispiel beim {Insert}.' },
      { key: '21', off: 'i21', label: '21 (I-Formation)', x: '<b>21 Personnel, I-Formation:</b> 2 Backs ({FB} vor dem {HB}), 1 TE, 2 WR, der QB {Under Center}. Meistens kommt ein Run oder Play-Action.' },
      { key: '13', off: 'h13', label: '13 Personnel', x: '<b>13 Personnel:</b> 1 HB, 3 TE, nur 1 WR. Sehr schwer, gut für kurze Distanzen. Oder für einen tiefen Shot, wenn alle den Run erwarten.' },
      { key: '20', off: 'p20', label: '20 Personnel', x: '<b>20 Personnel:</b> 2 Running Backs neben dem QB, kein TE, 3 WR. Gut für schnelle Läufe nach außen wie den {Toss}.' },
      { key: 'trips', off: 'trips', label: 'Trips', x: '<b>{Trips}:</b> 3 Receiver auf einer Seite, hier der TE und zwei WR. Die Defense muss sich verschieben. Gut für Stick und Flood.' },
      { key: 'bunch', off: 'bunch', label: 'Bunch', x: '<b>{Bunch}:</b> 3 WR eng im Dreieck, der TE steht links an der Line. Beim Loslaufen stehen sie den Verteidigern im Weg. Gut für Mesh, unangenehm für {Press Man}.' },
    ],
    choices: [{ to: 'o-start', label: 'Zurück zur Entscheidung', sub: 'Run oder Pass?' }, { to: 'o-positions', label: 'Wer steht da?', sub: 'Die Positionen kurz erklärt', ghost: true }],
    see: 'd-start',
  },

  // Pass Protection: Half Slide mit sechs Blockern. Aufstellung immer gleich, erst nach dem Snap zeigt sich, wer kommt (protCase)
  'o-pass-protect': {
    side: 'off', title: 'Pass Protection: Wer nimmt wen?', crumb: 'Pass Protection', kicker: 'Pass · Blocken für den QB',
    text: 'Beim Pass blocken meistens sechs: die fünf Mann der {Offensive Line} und der {HB}. Vor dem Snap sagen {QB} und Center an, wer wen nimmt. Hier spielt die Line einen {Half Slide}: Die Line kümmert sich um die vier vorne und den linken {LB}, der HB um den rechten. Tippe unter dem Feld durch, wer wirklich kommt. Vor dem Snap sieht es jedes Mal gleich aus.',
    list: [
      'Erst zählen: Wie viele können kommen, und wie viele Blocker haben wir auf dieser Seite?',
      'Der HB blockt von innen nach außen. Durch die Mitte ist der Weg zum QB am kürzesten.',
      'Kommt einer mehr, als Blocker da sind, muss der Ball schnell weg ({Hot Route}).',
    ],
    why: 'Ein Pass klappt nur, wenn der QB Zeit hat. Dafür muss jeder Blocker schon vor dem Snap wissen, wer sein Mann ist.',
    risk: 'Bleibt der HB zum Blocken, fehlt er als Anspielstation. Läuft er gleich eine Route, blocken nur fünf.',
    nfl: 'Wie viel am {HB} hängt, zeigte ein Testspiel der Giants im August 2026: Tyrone Tracy rutschte beim Blocken aus, und Vikings-{S|Safety} Jay Ward traf Quarterback Jaxson Dart mit voller Wucht. Dart musste zum Check auf eine Gehirnerschütterung, durfte danach aber weiterspielen.',
    cases: [
      { key: 'vier', label: 'Nur vier kommen', x: '<b>Nur vier kommen:</b> Beide {LB} lassen sich fallen. Der Center hilft beim linken {DT}. Der {HB} schaut kurz, ob sein Linebacker kommt, und läuft dann raus: Jetzt ist er der {Checkdown}.', diagram: protCase('vier') },
      { key: 'links', label: 'Linker LB blitzt', x: '<b>Linker LB blitzt:</b> Um den kümmert sich die Line. Der Center geht nach links und nimmt ihn auf. Der {HB} hat damit nichts zu tun.', diagram: protCase('links') },
      { key: 'rechts', label: 'Rechter LB blitzt', x: '<b>Rechter LB blitzt:</b> Das ist der Mann des {HB}. Er läuft vor dem {QB} vorbei und stellt sich ihm in den Weg. Sechs Blocker gegen fünf Angreifer: Das geht auf.', diagram: protCase('rechts') },
      { key: 'hot', label: 'LB und Safety', x: '<b>LB und Safety blitzen rechts:</b> Zwei kommen, aber dort ist nur der {HB} übrig. Er nimmt den inneren, also den {LB}. Der {S|Safety} bleibt frei. Deshalb wirft der {QB} sofort zum {TE}: Genau dort, wo der Safety herkam, ist jetzt Platz.', diagram: protCase('hot') },
      { key: 'fehler', label: 'HB nimmt den Falschen', x: '<b>Der Fehler:</b> Dieselben zwei blitzen, aber der {HB} geht nach außen zum {S|Safety}. Innen kommt der {LB} frei durch, und der {QB} hält den Ball zu lange: {Sack}.', diagram: protCase('fehler') },
    ],
    choices: [{ to: 'o-pass', label: 'Zurück zu „Pass“', sub: 'Welche Art Pass?' }, { to: 'o-pass-screen', label: 'Screen', sub: 'Die Blitzer absichtlich durchlassen', ghost: true }],
    see: 'd-blitz',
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

if (typeof module !== 'undefined') module.exports = { FD_FIT, FD_COVER, FD_AIM, FD_SHOW, FD_KEY };
