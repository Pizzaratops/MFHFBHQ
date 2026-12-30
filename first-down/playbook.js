// First Down: erweitertes Playbook (Formationen, Spielzüge, Defense-Calls)
// Koordinaten wie in tree.js: x = Yards von links (0–53,3, Mitte 26,65), d = Yards vor (+) / hinter (−) der Line of Scrimmage.
// Wird vor sim.js geladen; sim.js übernimmt FD_PLAYBOOK in OPLAYS/DCALLS.

// ---------- Formationen ----------
const FD_OL = { LT: [22.65, -0.9, 'T'], LG: [24.65, -0.9, 'G'], C: [26.65, -0.8, 'C'], RG: [28.65, -0.9, 'G'], RT: [30.65, -0.9, 'T'] };
Object.assign(FD_OFF, {
  // Immer genau elf Mann, davon mindestens sieben an der Line (d ≥ −1), sonst wäre die Formation verboten.
  // Prüfen: node sports/nfl/scripts/check-first-down.js
  // 11 Personnel, Trips rechts: TE und zwei WR auf der rechten Seite, X allein links
  trips: Object.assign({}, FD_OL, {
    TE: [35.5, -1.5, 'TE'], QB: [26.65, -5, 'QB'], HB: [28.8, -5, 'HB'],
    X: [4.5, -0.8, 'WR'], SL: [41.5, -1.5, 'WR'], Z: [48, -0.8, 'WR'],
  }),
  // 11 Personnel, Bunch rechts: drei WR eng im Dreieck, der TE links an der Line
  bunch: Object.assign({}, FD_OL, {
    TE: [20.6, -1.0, 'TE'], QB: [26.65, -5, 'QB'], HB: [24.6, -5, 'HB'],
    Z: [40.5, -0.8, 'WR'], SL: [42.2, -2.3, 'WR'], SL2: [38.8, -2.3, 'WR'],
  }),
  // 13 Personnel: 1 RB, 3 TE, 1 WR, QB unter dem Center
  h13: Object.assign({}, FD_OL, {
    TE: [32.8, -1.0, 'TE'], TE2: [20.5, -1.0, 'TE'], TE3: [35.2, -2.3, 'TE'], QB: [26.65, -1.6, 'QB'], HB: [26.65, -6.5, 'HB'],
    X: [6, -1.6, 'WR'],
  }),
  // 11 Personnel, der TE steht einen Schritt hinter der Line (Wing): von dort blockt er durch die Mitte (Insert)
  wing11: Object.assign({}, FD_OL, {
    TE: [32.4, -2.7, 'TE'], QB: [26.65, -5, 'QB'], HB: [24.6, -5, 'HB'],
    X: [4.5, -0.8, 'WR'], SL: [13, -1.5, 'WR'], Z: [47.5, -0.8, 'WR'],
  }),
  // 20 Personnel: 2 RB nebeneinander in der Shotgun, 3 WR, kein TE
  p20: Object.assign({}, FD_OL, {
    QB: [26.65, -5, 'QB'], HB: [24.3, -5.2, 'HB'], H: [29.0, -5.2, 'FB'],
    X: [4.5, -0.8, 'WR'], SL: [13, -1.5, 'WR'], Z: [47.5, -0.8, 'WR'],
  }),
});

const blk = path => ({ block: true, path });
const OL_RUN_R = (dx, dd) => ({ LT: blk([[dx, dd]]), LG: blk([[dx, dd + 0.1]]), C: blk([[dx, dd + 0.1]]), RG: blk([[dx, dd + 0.1]]), RT: blk([[dx, dd + 0.1]]) });
const OL_PRO = { LT: blk([[0, -1.3]]), LG: blk([[0, -1.3]]), C: blk([[0, -1.3]]), RG: blk([[0, -1.3]]), RT: blk([[0, -1.3]]) };
const OL_PA = { LT: blk([[0.9, 0.8]]), LG: blk([[0.9, 0.9]]), C: blk([[0.8, 0.9]]), RG: blk([[0.8, 0.9]]), RT: blk([[0.8, 0.9]]) };

// ---------- Spielzüge ----------
// base: Grund-Play fürs Ergebnis-Modell; vs: Bonus/Malus gegen bestimmte Defense-Calls
// (Pass: Completion-Quote ±, Lauf: Yards ±); air: typische Wurftiefe; show/fit: Vorführung in der Karriere („Neu im Playbook“).
const FD_PLAYBOOK = {
  plays: {
    verts: {
      kind: 'pass', show: 'c3', fit: 'stark gegen Cover 3 und Cover 0', name: 'Four Verts', short: 'Vier Receiver laufen tief · 11 Personnel', icon: '🚀', node: 'o-pass-verts', base: 'deep', air: 20,
      vs: { press: 0.10, c0: 0.14, man: 0.05, box: 0.05, blitz: 0.04, c3: 0.05, c2: -0.06, c4: -0.10 },
      diagram: {
        off: 'gun11', paths: Object.assign({}, OL_PRO, {
          QB: { path: [[0, -3]] }, HB: blk([[1.4, 0.6]]),
          X: { path: [[0, 25]] }, SL: { path: [[1.5, 8], [2, 24]] }, TE: { path: [[0.5, 8], [1, 22]] }, Z: { path: [[0, 25]] },
        }),
        ball: [['pass', 'SL', 2.2, 0.9]],
      },
    },
    smash: {
      kind: 'pass', show: 'c2', fit: 'stark gegen Cover 2', name: 'Smash', short: 'Hitch kurz + Corner dahinter · 11 Personnel', icon: '🎯', node: 'o-pass-smash', base: 'mid', air: 10,
      vs: { c2: 0.10, c4: 0.04, c3: 0.02, man: -0.04, press: -0.06 },
      diagram: {
        off: 'gun11', paths: Object.assign({}, OL_PRO, {
          QB: { path: [[0, -2.2]] }, HB: blk([[1.4, 0.6]]),
          X: { path: [[0, 6], [0.4, 5]] }, SL: { path: [[0, 9], [-6, 15]] }, TE: { path: [[0, 9], [9, 15]] }, Z: { path: [[0, 6], [-0.4, 5]] },
        }),
        ball: [['pass', 'SL', 1.9, 0.75]],
      },
    },
    mesh: {
      kind: 'pass', show: 'man', fit: 'stark gegen Man und Press', name: 'Mesh aus Bunch', short: 'Zwei Crosser kreuzen sich · Bunch rechts', icon: '✖️', node: 'o-pass-mesh', base: 'mid', air: 6,
      vs: { man: 0.09, press: 0.11, blitz: 0.05, c0: 0.06, c2: -0.02, fire: -0.03 },
      diagram: {
        off: 'bunch', paths: Object.assign({}, OL_PRO, {
          QB: { path: [[0, -2.2]] }, HB: blk([[1.4, 0.6]]),
          Z: { path: [[0, 10], [5, 16]] }, SL: { path: [[4, 1.8], [9, 2.8]] }, SL2: { path: [[-2, 5.5], [-20, 7]] },
          TE: { path: [[2, 3.6], [18, 4.6]] },
        }),
        ball: [['pass', 'SL2', 2.0, 0.6]],
      },
    },
    flood: {
      kind: 'pass', show: 'c3', fit: 'stark gegen Cover 3 und Cover 2', name: 'Flood aus Trips', short: 'Drei Etagen auf einer Seite · Trips rechts', icon: '🌊', node: 'o-pass-flood', base: 'mid', air: 13,
      vs: { c3: 0.09, fire: 0.06, c4: 0.03, man: -0.03, press: -0.04 },
      diagram: {
        off: 'trips', paths: Object.assign({}, OL_PRO, {
          QB: { path: [[0, -2.8]] }, HB: blk([[-1.4, 0.6]]),
          Z: { path: [[0, 24]] }, SL: { path: [[0, 10], [6, 14]] }, TE: { path: [[3, 1.8], [9, 4]] }, X: { path: [[0, 12], [11, 12]] },
        }),
        ball: [['pass', 'SL', 2.3, 0.8]],
      },
    },
    stick: {
      kind: 'pass', show: 'c3', fit: 'schnell weg: gegen Blitz und tiefe Zonen', name: 'Stick aus Trips', short: 'Schneller Hitch + Flat · Trips rechts', icon: '📍', node: 'o-pass-stick', base: 'quick', air: 6,
      vs: { c3: 0.06, c2: 0.03, c4: 0.04, box: 0.02, press: -0.05 },
      diagram: {
        off: 'trips', paths: Object.assign({}, OL_PRO, {
          QB: { path: [[0, -1.5]] }, HB: blk([[-1.4, 0.6]]),
          Z: { path: [[0, 22]] }, TE: { path: [[0, 7.5], [1.2, 6.8]] }, SL: { path: [[2, 2], [7, 4]] }, X: { path: [[0.8, 3], [7, 8]] },
        }),
        ball: [['pass', 'TE', 1.4, 0.45]],
      },
    },
    pa13: {
      kind: 'pass', show: 'box', fit: 'stark gegen 8 in der Box', name: 'Play-Action Shot (13)', short: 'Run-Fake, tiefer Post · 3 TE', icon: '🎭', node: 'o-pass-pa13', base: 'pa', air: 18,
      vs: { box: 0.08, c0: 0.08, press: 0.05, man: 0.03, c2: -0.05, c4: -0.06 },
      diagram: {
        off: 'h13', paths: Object.assign({}, OL_PA, {
          TE: blk([[0.6, 0.8]]), TE2: blk([[0.6, 0.8]]),
          QB: { path: [[0.4, -0.6, 0.35], [0, -6.5]] }, HB: { delay: 0.15, path: [[1.2, 3], [1.5, 4.5]] },
          TE3: { path: [[-2, 5], [-20, 13]] }, X: { path: [[0, 11], [8, 22]] },
        }),
        ball: [['fake', 'HB', 0.7], ['pass', 'X', 2.7, 1.0]],
      },
    },
    iz13: {
      kind: 'run', show: 'c4', fit: 'für 1 bis 2 Yards', name: 'Inside Zone (13)', short: 'Mit 3 TE durch die Mitte drücken', icon: '🦬', node: 'o-run-iz', base: 'iz',
      vs: { box: 1.0, blitz: 0.5, c0: 0.4, c2: -0.3, c4: -0.2 },
      diagram: {
        off: 'h13', paths: Object.assign({}, OL_RUN_R(1.1, 1.1), {
          TE: blk([[1, 1.3]]), TE2: blk([[1, 1.3]]), TE3: blk([[1.2, 1.5]]), X: blk([[0, 4]]),
          QB: { path: [[0.6, -1.2], [-0.8, -2]] }, HB: { delay: 0.2, path: [[1.4, 2.5], [3.5, 6.5], [4, 12]] },
        }),
        ball: [['hand', 'HB', 0.8]],
      },
    },
    insert: {
      kind: 'run', show: 'c2', fit: 'stark gegen 2 Safeties tief', name: 'Insert', short: 'Tight End blockt durch die Mitte vorneweg', icon: '🪛', node: 'o-run-insert', base: 'iz',
      vs: { box: -0.8, blitz: -0.3, c0: -0.4, fire: -0.2 },
      diagram: {
        off: 'wing11', paths: {
          LT: blk([[-1.2, 0.8], [-0.9, 1.3]]), LG: blk([[0.4, 0.9], [-0.2, 3.8]]), C: blk([[-0.4, 0.8], [-0.1, 1.6]]), RG: blk([[1.0, 0.8], [1.5, 1.6]]), RT: blk([[1.8, 0.8], [2.2, 1.5]]),
          TE: { block: true, delay: 0.05, path: [[-4.5, 0.9], [-3.4, 5.4]] },
          QB: { delay: 0.85, path: [[-1.8, -0.6]] }, HB: { delay: 0.3, path: [[2.5, 1.6], [3.5, 5.8], [3.7, 11.5]] },
          X: blk([[0, 4]]), SL: blk([[1, 5]]), Z: blk([[0, 4.5]]),
        },
        ball: [['hand', 'HB', 0.85]],
      },
    },
    toss20: {
      kind: 'run', show: 'man', fit: 'stark gegen Man und Press', name: 'Toss (20)', short: 'Ball schnell nach außen, 2. RB blockt vorneweg', icon: '🌪️', node: 'o-run-toss', base: 'oz',
      vs: { box: 0.6, man: 0.4, press: 0.5, c3: 0.2, c2: -0.2, fire: -0.4 },
      diagram: {
        off: 'p20', paths: Object.assign({}, OL_RUN_R(2.6, 0.6), {
          QB: { path: [[0.5, -0.3]] }, H: { block: true, delay: 0.1, path: [[4.5, 2], [11, 5]] }, HB: { delay: 0.15, path: [[4.5, 0], [12.5, 3], [14, 10]] },
          X: blk([[0, 4]]), SL: blk([[0.6, 4.5]]), Z: blk([[-0.5, 5]]),
        }),
        ball: [['hand', 'HB', 0.5]],
      },
    },
    draw: {
      kind: 'run', show: 'blitz', fit: 'stark gegen den Blitz', name: 'Draw', short: 'Pass-Fake, dann doch ein Run · 11 Personnel', icon: '🪤', node: 'o-run-draw', base: 'iz',
      vs: { blitz: 1.6, c0: 2.2, fire: 1.2, c2: 0.4, c4: 0.3, box: -0.6 },
      diagram: {
        off: 'gun11', paths: {
          LT: blk([[0, -1.1, 0.5], [0.4, 0.8]]), LG: blk([[0, -1.1, 0.5], [0.4, 0.9]]), C: blk([[0, -1.1, 0.5], [0.3, 0.9]]), RG: blk([[0, -1.1, 0.5], [0.3, 0.9]]), RT: blk([[0, -1.1, 0.5], [0.2, 0.8]]),
          TE: blk([[0, -1, 0.4], [0.5, 1.5]]), QB: { path: [[0, -2.2, 0.3]] },
          HB: { delay: 0.95, path: [[1.6, 0.6], [2.1, 5.5], [2.4, 11]] },
          X: blk([[0, 7]]), SL: blk([[0.5, 7]]), Z: blk([[0, 7]]),
        },
        ball: [['hand', 'HB', 1.1]],
      },
    },
  },
  // Defense-Calls: base = Mischung bestehender Calls fürs Ergebnis-Modell
  defs: {
    c3: { name: 'Cover 3', short: '1 Safety tief, 3 Mann teilen hinten das Feld', icon: '🔺', node: 'd-c3', mix: { box: 0.45, c2: 0.55 } },
    c4: { name: 'Cover 4 (Quarters)', short: '4 Mann tief, kaum etwas geht lang', icon: '🧊', node: 'd-c4', mix: { c2: 0.8, box: 0.2 } },
    press: { name: 'Press Man', short: 'CBs direkt am Receiver, 1 Safety tief', icon: '🤜', node: 'd-press', mix: { man: 1 } },
    c0: { name: 'Cover 0 Blitz', short: '6 Rusher, keiner bleibt tief!', icon: '💣', node: 'd-c0', mix: { blitz: 0.8, man: 0.2 } },
    fire: { name: 'Fire Zone', short: 'Zone-Blitz: 5 Rusher, dahinter Zone Coverage', icon: '🔥', node: 'd-fire', mix: { blitz: 0.5, c2: 0.5 } },
  },
  // Wie die neuen Defense-Calls die Grund-Plays zusätzlich verändern (nach dem Mischen)
  defMods: {
    press: { quick: { c: -0.05 }, mid: { c: -0.02 }, deep: { c: 0.08, bp: 0.05 }, pa: { c: 0.03, sack: 0.05 } },
    c0: { quick: { c: 0.02, yac: 1.5 }, deep: { c: 0.12, bp: 0.10, yac: 11, sack: 0.02 }, mid: { sack: 0.05 }, pa: { sack: 0.04, c: 0.04 }, screen: { yac: 2 }, run: { sd: 1, bp: 0.04 } },
    fire: { quick: { c: -0.07, int: 0.01 }, screen: { c: -0.05 }, deep: { c: -0.05 } },
    c3: { deep: { c: -0.04 }, run: { m: -0.25 } },
    c4: { deep: { c: -0.08 }, run: { m: 0.3 } },
  },
  // Was die Defense vor dem Snap zeigt („Du siehst …“ in Karriere und NFL-Woche)
  looks: {
    box: { title: '8 in der Box', desc: 'Ein Safety ist nach vorne gerückt, nur einer steht tief.', tip: 'Vorne viele, hinten einer: werfen, am besten tief oder per Play-Action.' },
    c2: { title: '2 Safeties tief', desc: 'Beide Safeties stehen weit hinten, die Cornerbacks rund 5 Yards vor den Receivern.', tip: 'Tief ist es dicht, vorne fehlt ein Mann: laufen oder in die Mitte zwischen die Reihen werfen.' },
    man: { title: 'Cornerbacks eng am Mann', desc: 'Die Verteidiger stehen direkt vor ihren Receivern, ein Safety tief.', tip: 'Man Coverage: Einer muss sein Duell gewinnen. Kurze Routen mit Richtungswechsel, Mesh oder ein Run.' },
    blitz: { title: 'Linebacker an der Line', desc: 'Ein Linebacker und noch ein Verteidiger stehen ganz vorne: Ein Blitz droht.', tip: 'Der Ball muss schnell weg: Quick Game oder Screen.' },
    c3: { title: '1 Safety tief, Cornerbacks weit weg', desc: 'Ein Safety steht mittig tief, die Cornerbacks halten viel Abstand.', tip: 'Cover 3: Die kurzen Pässe vor den Cornerbacks und Flood an der Seite sind offen.' },
    c4: { title: '2 Safeties tief, Cornerbacks mit Abstand', desc: 'Vier Verteidiger stehen hinten, vorne ist Platz.', tip: 'Cover 4: Tief geht nichts. Laufen oder kurz und mittel werfen.' },
    press: { title: 'Cornerbacks direkt an der Line', desc: 'Die Cornerbacks stehen Nase an Nase mit den Receivern, ein Safety tief.', tip: 'Press Man: Wer am Cornerback vorbeikommt, ist tief frei. Mesh aus dem Bunch hilft auch.' },
    c0: { title: 'Kein Safety tief!', desc: 'Zwei Linebacker stehen an der Line, und hinten steht niemand mehr.', tip: 'Cover 0: Quick Game, Screen oder Draw. Oder tief, denn dort hilft niemand.' },
    fire: { title: 'Blitz-Look, aber Cornerbacks weit weg', desc: 'Ein Linebacker und noch ein Verteidiger stehen an der Line, die Cornerbacks halten Abstand.', tip: 'Fire Zone: Hinter den Blitzern steht Zone Coverage. Vorsicht beim Slant; die Flats und der Draw sind offen.' },
  },
  // Warum passt der Call (oder nicht)? Gesucht wird erst das Play, dann sein Grund-Play, dann run/pass.
  // Die Aussagen sind gegen die Simulation geprüft (Räume und Fangchancen, 22.12.2026).
  why: {
    box: {
      run: 'Gegen 8 in der Box hat der Run kaum Platz: ein Verteidiger mehr, als es Blocker gibt.', draw: 'Der Pass-Fake hilft wenig, wenn trotzdem acht Mann vorne stehen.',
      pass: 'Nur ein Safety tief: Hinter der Box ist Platz für Pässe.', quick: 'Der kurze Pass ist sicher, aber hinter der Box wäre noch mehr Platz.', stick: 'Die Box wartet auf den Run, da kommt der schnelle Pass an die Seite gerade recht.', mesh: 'Vorne stehen acht Mann, genau dort, wo sich die Crosser kreuzen. Weiter hinten wäre mehr Platz.',
      deep: 'Nur ein Safety tief: Genau dafür ist der tiefe Ball da.', pa: 'Die Box beißt auf den Run-Fake an, dahinter ist Platz.', screen: 'Der Screen kommt am ersten Mann vorbei, aber vorne stehen noch genug andere.',
    },
    c2: {
      run: 'Zwei Safeties stehen tief, vorne fehlt ein Mann: gute Zeit für einen Run.', draw: 'Die Linebacker lassen sich in ihre Zonen fallen: Platz für den Draw.',
      pass: 'Zwei Safeties tief: Lange Pässe sind schwer, die Lücke liegt in der Mitte.', quick: 'Die Cornerbacks lauern kurz außen: Kurze Pässe bringen wenig.', stick: 'Stick lebt vom Platz kurz außen, und genau dort steht bei Cover 2 der Cornerback.',
      mid: 'Der Dig landet zwischen Linebackern und Safeties: die klassische Lücke der Cover 2.', smash: 'Smash ist für Cover 2 gemacht: Der Hitch hält den Cornerback vorne, dahinter ist die Corner-Route frei.', flood: 'Drei Routen auf einer Seite: Cornerback und Safety können nicht alle decken.', mesh: 'Gegen Zone Coverage setzen sich die Crosser in die Lücken zwischen den Linebackern.',
      deep: 'Zwei Safeties tief: Der lange Ball ist zugestellt.', verts: 'Vier tiefe Routen, aber nur zwei tiefe Safeties: Einer ist meistens frei.', pa: 'Die Safeties bleiben tief, doch die Route quer hinter den Linebackern kommt frei.', pa13: 'Zwei Safeties tief: Der tiefe Shot ist zugestellt.', screen: 'Die Zone Coverage schaut auf den Ball und tackelt den Screen sofort.',
    },
    man: {
      run: 'Die Verteidiger schauen auf ihre Receiver: Platz für den Run.', draw: 'Die Verteidiger laufen mit ihren Receivern weg: Platz für den Draw.',
      pass: 'Man Coverage: Wer sein Duell gewinnt, ist frei.', quick: 'Gegen Man Coverage muss der Receiver sein Duell gewinnen: Slants sind dafür gemacht.', stick: 'Kurze Routen mit schnellem Richtungswechsel: Einer schüttelt seinen Verteidiger ab.', mesh: 'Mesh ist für Man Coverage gemacht: Die Crosser laufen sich gegenseitig frei.', smash: 'Die Corner-Route läuft vom Verteidiger weg und wird gegen Man oft frei.', flood: 'Flood ist eigentlich für Zonen gedacht. Gegen Man reicht es, wenn einer der vier sein Duell gewinnt.',
      deep: 'Eins gegen eins in der Tiefe, aber ein Safety hilft hinten: hopp oder top.', verts: 'Vier Duelle in der Tiefe, aber ein Safety hilft: Einer muss klar gewinnen.', pa: 'Der Fake hilft gegen Man wenig, aber die Route quer über das Feld schüttelt ihren Verteidiger oft ab.', screen: 'Der Verteidiger des HB läuft einfach mit: Der Screen bringt wenig.',
    },
    blitz: {
      run: 'Blitzer stehen in den Lücken: hopp oder top.', draw: 'Draw gegen Blitz: Die Rusher laufen am HB vorbei, dahinter ist Platz.',
      pass: 'Gegen den Blitz muss der Ball schnell weg, lange Routen haben keine Zeit.', quick: 'Hot Route: Der Ball ist weg, bevor der Blitz ankommt.', stick: 'Nach anderthalb Sekunden ist der Ball weg: schnell genug gegen den Blitz.', mesh: 'Die Crosser kommen frei, aber der Ball muss vorher raus sein.',
      deep: 'Tiefe Routen brauchen Zeit, und die fehlt gegen sechs Rusher.', pa: 'Der Fake kostet Zeit, die der QB gegen einen Blitz nicht hat.', screen: 'Screen gegen Blitz: Die Verteidiger rennen am Ball vorbei.',
    },
    c3: {
      run: 'Cover 3 bringt sieben Mann nach vorne: Laufen geht, ist aber kein Selbstläufer.',
      pass: 'Cover 3: drei Mann tief, vier darunter. Die Lücken liegen dazwischen.', quick: 'Die Cornerbacks stehen weit weg: Die kurzen Pässe davor sind offen.', stick: 'Ein Verteidiger gegen zwei kurze Routen: Frei ist die, die er nicht nimmt.', mid: 'Drei Mann tief, vier darunter: Der Dig landet genau dazwischen.', smash: 'Die Cornerbacks stehen tief: Mal ist der Hitch davor frei, mal die Corner-Route des Tight Ends.', flood: 'Flood ist für Cover 3 gemacht: drei Routen auf einer Seite gegen zwei Zonen.', mesh: 'Die Crosser setzen sich in die Lücken zwischen den Zonen.',
      deep: 'Post und Go laufen in die drei tiefen Zonen. Frei ist meistens die kürzere Route davor.', verts: 'Drei tiefe Zonen gegen vier tiefe Routen: Einer ist meistens frei.', pa: 'Die Linebacker müssen auf den Run achten: Dahinter wird es frei.', pa13: 'Der Safety in der Mitte wartet schon auf den Post: kein sicherer Treffer.', screen: 'Die Zonen-Verteidiger sehen den Screen kommen.',
    },
    c4: {
      run: 'Vier Mann stehen hinten, vorne ist Platz: gute Zeit für einen Run.',
      pass: 'Vier Mann tief: Kurze und mittlere Pässe sind der Weg.', quick: 'Vier Mann tief: Die kurzen Pässe davor sind offen.', stick: 'Vier Mann tief, nur drei kurz: Stick findet fast immer jemanden.', mid: 'Zwischen Linebackern und den vier tiefen Verteidigern ist Platz.', smash: 'Die Corner-Route ist zu, der kurze Hitch davor ist frei.', flood: 'Ganz tief ist zu, aber die kürzeren Routen der Flood-Seite sind offen.', mesh: 'Vier Mann tief: Unten haben die Crosser Platz.',
      deep: 'Gegen vier tiefe Verteidiger hat ein langer Ball kaum eine Chance.', pa: 'Die Safeties bleiben tief, der Fake bringt wenig.', screen: 'Die Zone Coverage schaut auf den Ball und reagiert sofort auf den Screen.',
    },
    press: {
      run: 'Die Cornerbacks sind mit den Receivern beschäftigt: Platz für den Run.',
      pass: 'Press Man: Die Routen werden am Anfang gestört, danach muss einer sein Duell gewinnen.', quick: 'Press Man stört kurze Routen. Wer trotzdem vorbeikommt, ist sofort frei.', stick: 'Press Man stört die Routen am Anfang, und Stick lebt vom schnellen Timing.', mesh: 'Bunch gegen Press: An die drei engen Receiver kommt niemand richtig heran, und die Crosser laufen sich frei.', smash: 'Der kurze Hitch wird vom Press erdrückt.', flood: 'Flood ist eigentlich für Zonen gedacht. Gegen Man reicht es, wenn einer der vier sein Duell gewinnt.',
      deep: 'Wer den Press schlägt, läuft dem Cornerback davon: Tiefe Routen sind die Antwort.', pa: 'Die Verteidiger kleben an ihren Receivern, nicht am Run, und der Press kostet zusätzlich Zeit.', pa13: 'Schlägt der Receiver seinen Cornerback, steht tief nur noch ein Safety.', screen: 'Der Verteidiger des HB läuft einfach mit: Der Screen bringt wenig.',
    },
    c0: {
      run: 'Alle stürmen in die Lücken: entweder gar nichts oder ein langer Run.', draw: 'Draw gegen Cover 0: Ist der HB durch die erste Reihe, steht hinten niemand mehr.',
      pass: 'Sechs Rusher: Für Routen, die lange brauchen, fehlt die Zeit.', quick: 'Cover 0: Der Ball ist sofort raus, und hinten hilft niemand.', stick: 'Schnell raus und kein Safety dahinter: Stick passt.', mesh: 'Die Crosser kommen frei, und hinten hilft niemand. Der Ball muss nur raus sein, bevor der Blitz da ist.',
      deep: 'Kein Safety tief: Gewinnt ein Receiver sein Duell, ist es ein Touchdown.', pa: 'Der Fake kostet Zeit, und sechs Rusher sind schneller.', screen: 'Screen gegen Cover 0: Alle rennen am Ball vorbei.',
    },
    fire: {
      run: 'Blitzer stehen in den Lücken, dahinter ist aber Platz.', toss20: 'Außen kommt schon der Blitzer: Der Toss läuft ihm in die Arme.', draw: 'Draw gegen Fire Zone: Die Blitzer laufen am HB vorbei.',
      pass: 'Fire Zone: Nur drei Mann decken kurz, dazwischen sind Lücken.', quick: 'Fire Zone: Auf den schnellen Slant wartet ein Verteidiger. Frei sind die kurzen Routen außen.', stick: 'Der Hitch läuft in eine Falle, die Flat ist offen.', smash: 'Die Cornerbacks stehen tief: Mal ist der Hitch davor frei, mal die Corner-Route des Tight Ends.', mid: 'Hält die Line, kommen die Routen hinter den drei kurzen Verteidigern frei.', flood: 'Drei kurze Zonen für das ganze Feld: Auf der Flood-Seite ist einer frei.', mesh: 'Drei Mann decken kurz und stehen genau in der Mitte: Da bleibt für die Crosser wenig Platz.',
      deep: 'Drei Mann tief: Lange Bälle sind schwer, und der Druck kommt schnell.', verts: 'Vier tiefe Routen gegen drei tiefe Verteidiger, aber der Druck kommt schnell.', pa: 'Die kurzen Zonen beißen auf den Fake an, aber der Druck kommt schnell.', pa13: 'Drei Mann tief und schneller Druck: Der Shot kommt selten an.', screen: 'Der Defensive End, der sich fallen lässt, steht genau im Screen.',
    },
  },
};
if (typeof module !== 'undefined') module.exports = { FD_PLAYBOOK };
