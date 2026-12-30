// ============================================================
//  FIRST DOWN KIDS — Inhalte (8–12 Jahre), alles frei erfunden
//  Maskottchen: Bruno, der Football-Dachs
// ============================================================

const KIDS_COLORS = [
  { key: 'rot', name: 'Feuerrot', jersey: '#e63946', trim: '#ffd166', helmet: '#ffd166', stripe: '#e63946', pants: '#ffffff', end: '#e63946' },
  { key: 'blau', name: 'Ozeanblau', jersey: '#1d70b8', trim: '#ffffff', helmet: '#ffffff', stripe: '#1d70b8', pants: '#ffd166', end: '#1d70b8' },
  { key: 'gruen', name: 'Froschgrün', jersey: '#2a9d4b', trim: '#fff3b0', helmet: '#fff3b0', stripe: '#2a9d4b', pants: '#ffffff', end: '#2a9d4b' },
  { key: 'lila', name: 'Zauberlila', jersey: '#7b2cbf', trim: '#ff9f1c', helmet: '#ff9f1c', stripe: '#7b2cbf', pants: '#ffffff', end: '#7b2cbf' },
];

const KIDS_TEAMS = {
  wuermer: { name: 'Wackel-Würmer', emoji: '🪱', jersey: '#f4a261', trim: '#6d4c41', helmet: '#6d4c41', stripe: '#f4a261', pants: '#fff3e0', end: '#f4a261', def: { box: 1, c2: 1.3, man: 1, blitz: 0.3 } },
  monster: { name: 'Matsch-Monster', emoji: '👾', jersey: '#6a994e', trim: '#3d2b1f', helmet: '#3d2b1f', stripe: '#a7c957', pants: '#a7c957', end: '#6a994e', def: { box: 3, c2: 0.6, man: 0.6, blitz: 0.3 } },
  kraken: { name: 'Kitzel-Kraken', emoji: '🐙', jersey: '#ff6fb5', trim: '#3a0ca3', helmet: '#3a0ca3', stripe: '#ff6fb5', pants: '#ffffff', end: '#ff6fb5', def: { box: 0.5, c2: 2, man: 2, blitz: 0.3 } },
  bienen: { name: 'Blitz-Bienen', emoji: '🐝', jersey: '#ffd60a', trim: '#1b1b1b', helmet: '#1b1b1b', stripe: '#ffd60a', pants: '#1b1b1b', end: '#1b1b1b', def: { box: 0.5, c2: 0.5, man: 0.8, blitz: 3 } },
  drachen: { name: 'Donner-Drachen', emoji: '🐉', jersey: '#c1121f', trim: '#fdf0d5', helmet: '#fdf0d5', stripe: '#c1121f', pants: '#003049', end: '#c1121f', def: { box: 1.6, c2: 1, man: 1, blitz: 1 } },
};

// Wie der Spieler die Calls sieht: drei große Knöpfe, darunter kindgerechte Varianten
const KIDS_CALLS = {
  run: { label: '🏃 Run (Laufen)', sub: { iz: 'Inside Zone: durch die Mitte', oz: 'Outside Zone: außen herum' } },
  pass: { label: '🎯 Pass (Werfen)', sub: { quick: 'Quick: ganz kurz', mid: 'Intermediate: mittel weit', deep: 'Deep: super weit' } },
  trick: { label: '🎭 Trick Play (Trick)', sub: { pa: 'Play-Action: so tun als ob, dann werfen', screen: 'Screen: Ball kurz hinter die Mauer aus Blockern' } },
};
const KIDS_LOOKS = {
  box: { t: 'Vorne stehen GANZ viele Verteidiger in der Box (dem Bereich direkt vor deinen Blockern) 😬', tip: 'Vorne ist alles voll. Hinten ist Platz: Pass (werfen)!' },
  c2: { t: 'Hinten passen zwei Safeties auf (die Aufpasser ganz hinten) 👀', tip: 'Deep (super weit) ist schwer. Vorne ist Platz: Run (laufen)!' },
  man: { t: 'Man Coverage: Jeder Receiver (Fänger) hat einen Verteidiger wie einen Schatten bei sich 👥', tip: 'Schau genau: Einer schüttelt seinen Schatten ab! Ein Run (laufen) klappt auch gut.' },
  blitz: { t: 'Blitz: Die Verteidiger wollen alle auf den QB losstürmen! 🐝', tip: 'Schnell sein! Quick Pass (ganz kurz werfen) oder Screen (Ball hinter die Mauer).' },
};
// Warum hat dein Call gepasst (oder nicht)? Für jedes Play, passend zu Brunos Tipp und zur Simulation
const KIDS_WHY = {
  box: {
    run: 'Vorne war alles voll, da kommt man schwer durch.', quick: 'Vorne waren alle, da ist Werfen richtig! Weiter hinten war sogar noch mehr Platz.', mid: 'Vorne waren alle, hinten war Platz zum Fangen!',
    deep: 'Hinten stand nur ein Aufpasser: Da lohnt sich der weite Wurf!', pa: 'Die Verteidiger vorne fallen auf den Trick rein, und hinten ist Platz!', screen: 'Vorne standen so viele, da kam auch die Mauer kaum durch.',
  },
  c2: {
    run: 'Vorne waren nur wenige, perfekt zum Laufen!', quick: 'Ganz kurz passt gleich jemand auf. Da kommst du nur ein kleines Stück voran.', mid: 'Zwischen den vorderen und den hinteren Verteidigern ist eine große Lücke. Genau da wirfst du hin!',
    deep: 'Hinten haben zwei aufgepasst. Super weit klappt da nur selten.', pa: 'Die zwei Aufpasser sind hinten geblieben, aber davor war Platz.', screen: 'Alle haben auf den Ball geschaut und waren sofort da.',
  },
  man: {
    run: 'Alle haben auf ihren Receiver (Fänger) geschaut, also Platz für den Run (zum Laufen)!', quick: 'Einer schüttelt seinen Schatten ab, und der Ball ist ganz schnell da!', mid: 'Wer seinen Schatten abschüttelt, ist frei!',
    deep: 'Weit werfen ist hier schwer: Der Schatten läuft mit, und hinten hilft noch ein Aufpasser.', pa: 'Die Schatten schauen nur auf ihren Receiver (Fänger), auf den Trick fällt kaum einer rein. Frei wird, wer seinen Schatten abschüttelt.', screen: 'Der Schatten vom Läufer läuft einfach mit.',
  },
  blitz: {
    run: 'Viele kamen nach vorne. Mal klappt es, mal nicht.', quick: 'Super Idee! Kurz und schnell: Dann ist der Ball weg, bevor die Stürmer da sind.', mid: 'Der QB hatte nur wenig Zeit. Ganz kurz ist beim Blitz am besten.',
    deep: 'Ein weiter Wurf braucht Zeit, und die gibt es beim Blitz nicht.', pa: 'Für den Trick braucht man Zeit, und die gibt es beim Blitz nicht.', screen: 'Beim Screen rennen die Blitzer (die Stürmer) einfach am Ball vorbei!',
  },
};

// Lernkarten „Football in 5 Minuten“ (Bruno erzählt)
const KIDS_LEARN = [
  { t: 'Das Ziel 🏁', x: 'Zwei Teams spielen auf einem langen Rasen. Jedes Team will den Ball ganz nach hinten in die bunte Zone tragen, die Endzone. Das ist ein Touchdown und bringt 6 Punkte. Danach gibt es meistens noch 1 Punkt mit einem Kick.', demo: { o: 'iz', d: 'c2', dec: { type: 'run', yards: 75 }, yl: 30 } },
  { t: 'Vier Versuche 🔢', x: 'Dein Team hat 4 Versuche. Schaffst du dabei 10 Yards nach vorne (ein Yard ist ungefähr ein großer Schritt), bekommst du wieder 4 neue Versuche. Die gelbe Linie zeigt dir, wo die 10 Yards geschafft sind.', demo: { o: 'iz', d: 'c2', dec: { type: 'run', yards: 11 } } },
  { t: 'Wer ist wer? 🧢', x: 'Der Quarterback (QB) ist der Chef: Er bekommt den Ball und wirft oder gibt ihn ab. Der Running Back (HB) ist der Läufer. Die Wide Receiver (WR) sind die Fänger. Vorne stehen fünf starke Blocker, die den Weg frei machen.', names: { QB: ['QB (Chef)', 'r'], HB: ['HB (Läufer)', 'l'], X: ['WR (Fänger)'], Z: ['WR (Fänger)'], C: ['5 Blocker'] } },
  { t: 'Run (Laufen) 🏃', x: 'Beim Run gibt der QB den Ball dem Running Back (dem Läufer). Der rennt durch eine Lücke. Am besten dorthin, wo kein freier Verteidiger steht! Die freien bekommen einen roten Kreis. Wer schon von einem Blocker festgehalten wird, zählt nicht.', demo: { o: 'iz', d: 'c2', lane: 'best', dec: { type: 'run', yards: 6 } } },
  { t: 'Pass (Werfen) 🎯', x: 'Beim Pass laufen die Receiver (Fänger) ihre Routen (ihre festen Laufwege). Der QB sucht den, der am meisten Platz hat, und wirft ihm den Ball zu. Fängt er ihn, geht es weiter nach vorne!', demo: { o: 'quick', d: 'c2', target: 'best', dec: { type: 'comp', yac: 4 } } },
  { t: 'Beschützt den QB! 🧱', x: 'Beim Werfen braucht der QB Zeit. Deshalb stellen sich die fünf Blocker vor ihn wie eine Mauer. Stürmt noch ein Verteidiger los, hilft der Running Back (der Läufer) und stellt sich ihm in den Weg. Das heißt Pass Protection (den QB beschützen).', prot: 'rechts' },
  { t: 'Die Verteidigung 🛡️', x: 'Die anderen wollen das verhindern. Sie halten den Läufer fest (das heißt Tackle) oder fangen den Ball selbst. Das ist eine Interception, dann haben sie den Ball!', demo: { o: 'mid', d: 'man', target: 'best', dec: { type: 'int' } } },
  { t: 'Blitz (alle stürmen los)! 🐝', x: 'Manchmal rennen ganz viele Verteidiger auf den QB zu. Das heißt Blitz. Dann muss der Ball schnell weg, sonst wird der QB umgeworfen (ein Sack).', demo: { o: 'deep', d: 'blitz', dec: { type: 'sack' } } },
  { t: 'Play-Action (so tun als ob) 🎭', x: 'Bei Play-Action tut der QB so, als würde er den Ball dem Läufer geben. Die Verteidiger rennen zum Läufer, und hinten wird es frei. Dann wirft er!', demo: { o: 'pa', d: 'box', target: 'best', dec: { type: 'comp', yac: 8 } } },
];

// Brunos Trainingslager: 5 Level
const KIDS_LEVELS = [
  { n: 1, title: 'Run oder Pass? (Laufen oder Werfen?)', badge: '🥉', badgeName: 'Erster Touchdown', opp: 'wuermer', unlock: ['iz', 'quick'],
    bruno: ['Hallo! Ich bin Bruno, der Football-Dachs 🦡. Ich zeige dir, wie Football geht!', 'Du kannst einen Run (laufen) oder einen Pass (werfen) spielen. Nach dem Snap (dem Start) bleibt das Bild stehen: Dann tippst du die Lücke oder den Receiver (Fänger) an. Wenn du unsicher bist, frag mich mit dem 💡-Knopf!'],
    drills: [{ o: 'iz', d: 'c2' }, { o: 'quick', d: 'c2' }, { o: 'quick', d: 'blitz' }] },
  { n: 2, title: 'Box Count! (Zähl die Verteidiger)', badge: '🔍', badgeName: 'Adlerauge', opp: 'monster', unlock: ['oz', 'mid', 'deep'],
    bruno: ['Schau vor dem Start, wo die Verteidiger stehen.', 'Vorne ganz viele in der Box? Dann Pass (werfen)! Hinten zwei Safeties (Aufpasser)? Dann Run (laufen)!'],
    drills: [{ o: 'iz', d: 'box' }, { o: 'deep', d: 'box' }, { o: 'oz', d: 'c2' }] },
  { n: 3, title: 'Wer ist frei?', badge: '👀', badgeName: 'Coverage-Knacker', opp: 'kraken', unlock: [],
    bruno: ['Manchmal hat jeder Receiver (Fänger) einen Verteidiger, der ihm wie ein Schatten überallhin folgt. Das heißt Man Coverage.', 'Einer schüttelt seinen Schatten immer ab. Finde ihn!'],
    drills: [{ o: 'quick', d: 'man' }, { o: 'mid', d: 'c2' }, { o: 'mid', d: 'man' }] },
  { n: 4, title: 'Blitz! (Alle stürmen los)', badge: '⚡', badgeName: 'Blitzschnell', opp: 'bienen', unlock: ['screen'],
    bruno: ['Die Blitz-Bienen stürmen ständig los! 🐝', 'Dann muss der Ball ganz schnell weg. Oder du spielst einen Screen: Der Ball geht kurz hinter eine Mauer aus Blockern, und die Blitzer (Stürmer) rennen vorbei!'],
    drills: [{ o: 'quick', d: 'blitz' }, { o: 'quick', d: 'blitz' }, { o: 'mid', d: 'blitz' }] },
  { n: 5, title: 'Das große Trick Play (der Trick)', badge: '🏆', badgeName: 'Trick-Play-Meister', opp: 'drachen', unlock: ['pa'],
    bruno: ['Jetzt lernst du meinen Lieblings-Trick: Play-Action (so tun als ob)!', 'Tu so, als ob du läufst. Wenn vorne alle zum Läufer rennen, wirfst du nach hinten. Das klappt am besten, wenn vorne ganz viele stehen!'],
    drills: [{ o: 'pa', d: 'box' }, { o: 'pa', d: 'box' }, { o: 'deep', d: 'box' }] },
];

// „Beschütze den QB!“: Das Kind ist der Running Back. k = Fall aus protCase (tree.js), a = richtige Wahl, no = Antwort auf die anderen
const KIDS_GUARD = {
  intro: ['Der QB will werfen, aber die Blitz-Bienen 🐝 wollen ihn umwerfen! Vier Bienen kommen immer. Um die kümmern sich deine fünf starken Blocker.', 'Du bist der Running Back (HB), der Helfer. Manchmal stürmt noch eine Biene los. Dann stellst du dich ihr in den Weg! Kommt keine, läufst du raus und fängst den Ball.'],
  answers: { LB2: '1️⃣ Biene 1 aufhalten', SS: '2️⃣ Biene 2 aufhalten', raus: '🏃 Keine, ich laufe raus' },
  rounds: [
    { k: 'rechts', a: 'LB2', hint: true, tip: 'Eine Biene hat einen roten Kreis. Die ist frei!',
      yes: 'Super! Du hast Biene 1 aufgehalten, und der QB konnte in Ruhe werfen.', no: { SS: 'Biene 2 ist gar nicht zum QB gelaufen, sie passt auf einen Fänger auf. Biene 1 war frei!', raus: 'Biene 1 war frei und hat den QB umgeworfen. Da musst du helfen!' } },
    { k: 'vier', a: 'raus', tip: 'Schau genau: Biene 1 und Biene 2 laufen zurück. Kein roter Kreis!',
      yes: 'Genau! Keine Biene war frei. Also läufst du raus, und der QB wirft dir den Ball zu.', no: { LB2: 'Dem QB ist nichts passiert. Aber Biene 1 ist gar nicht gekommen! Du hättest rauslaufen und den Ball fangen können.', SS: 'Dem QB ist nichts passiert. Aber Biene 2 ist gar nicht gekommen! Du hättest rauslaufen und den Ball fangen können.' } },
    { k: 'hot', a: 'LB2', tip: 'Zwei Bienen sind frei! Welche hat den kürzeren Weg zum QB?',
      yes: 'Stark! Zwei kamen, und du hast die mit dem kurzen Weg genommen. Biene 2 braucht länger. Bis dahin ist der Ball schon weg!', no: { SS: 'Fast! Biene 1 hatte den kürzeren Weg zum QB. Nimm immer die, die näher an der Mitte ist!', raus: 'Oh, zwei Bienen waren frei! Biene 1 hat den kürzesten Weg, die musst du aufhalten.' } },
    { k: 'links', a: 'raus', tip: 'Links stürmt eine Biene los. Aber vor ihr steht schon der Blocker in der Mitte!',
      yes: 'Adlerauge! Links kam eine Biene, aber die hat der Blocker in der Mitte aufgehalten. Du konntest rauslaufen.', no: { LB2: 'Dem QB ist nichts passiert. Die Biene links hat dein Blocker aufgehalten, und Biene 1 kam gar nicht. Du hättest rauslaufen können!', SS: 'Dem QB ist nichts passiert. Die Biene links hat dein Blocker aufgehalten, und Biene 2 kam gar nicht. Du hättest rauslaufen können!' } },
  ],
};

const KIDS_QUIZ = [
  { q: 'Wie viele Punkte bringt ein Touchdown?', o: ['3 Punkte', '6 Punkte', '10 Punkte'], a: 1, why: 'Ein Touchdown bringt 6 Punkte. Mit dem Kick danach meistens 7!' },
  { q: 'Wie viele Versuche hast du für 10 Yards?', o: ['2 Versuche', '4 Versuche', '10 Versuche'], a: 1, why: 'Du hast 4 Versuche. Schaffst du die 10 Yards, gibt es 4 neue!' },
  { q: 'Wer ist der Chef, der den Ball wirft?', o: ['Der Quarterback', 'Der Schiedsrichter', 'Der Trainer'], a: 0, why: 'Der Quarterback (QB) bekommt den Ball und wirft oder gibt ihn ab.' },
  { q: 'Vorne stehen GANZ viele Verteidiger. Was machst du?', o: ['Durch die Mitte laufen', 'Werfen, hinten ist Platz', 'Aufgeben'], a: 1, why: 'Wenn vorne alle stehen, ist hinten Platz. Werfen!' },
  { q: 'Was ist ein Tackle?', o: ['Ein Tanz', 'Wenn man den Läufer festhält und stoppt', 'Ein Schuh'], a: 1, why: 'Beim Tackle stoppt ein Verteidiger den Spieler mit dem Ball.' },
  { q: 'Was passiert bei einer Interception?', o: ['Die Verteidigung fängt den Ball', 'Es gibt 6 Punkte', 'Das Spiel ist vorbei'], a: 0, why: 'Fängt ein Verteidiger den Ball, gehört er jetzt seinem Team.' },
  { q: 'Alle Verteidiger stürmen los (Blitz). Was hilft?', o: ['Ganz weit werfen und lange warten', 'Ganz schnell und kurz werfen', 'Den Ball verstecken'], a: 1, why: 'Bei einem Blitz muss der Ball schnell weg. Kurz werfen!' },
  { q: 'Wo musst du den Ball hinbringen?', o: ['In die Endzone', 'Zum Trainer', 'In die Mitte'], a: 0, why: 'Die Endzone ist die bunte Zone am Ende. Dort gibt es den Touchdown.' },
  { q: 'Wozu sind die starken Blocker vorne da?', o: ['Sie fangen den Ball', 'Sie machen den Weg frei', 'Sie zählen die Punkte'], a: 1, why: 'Die Blocker schieben die Verteidiger weg, damit Läufer und QB Platz haben.' },
  { q: 'Zwei Verteidiger stürmen zum QB, du kannst nur einen aufhalten. Welchen?', o: ['Den mit dem lustigsten Helm', 'Den mit dem längsten Weg', 'Den mit dem kürzesten Weg zum QB'], a: 2, why: 'Der mit dem kürzesten Weg ist zuerst da. Bis der andere kommt, ist der Ball schon weg!' },
  { q: 'Was ist Play-Action?', o: ['So tun, als ob man läuft, und dann werfen', 'Den Ball fallen lassen', 'Weglaufen'], a: 0, why: 'Die Verteidiger rennen zum Läufer, und hinten wird es frei!' },
];
