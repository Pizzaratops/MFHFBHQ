// ============================================================
//  FIRST DOWN — Quiz „Was jetzt?“: Fragen, jede Runde neu gemischt (23.12.2026)
// ============================================================
//  window.FDQUIZ = { MODES, round(modus, zufall, nflDaten) → zwölf Fragen, page(frage) → passende Lernseite [Adresse, Name] oder null }
//  Die Fragen entstehen aus Playbook, Modell (gleiche Bewertung wie im Spiel) und den Wochendaten der NFL,
//  veralten also nicht. Anzeige und Klicks: game.js. Kein DOM hier, damit der Selbsttest alles prüfen kann.
//  Frage: { kind, q, opts: [Text], a: richtige Antwort, whys: [Text je Antwort], look: [Play, Coverage], st: [Down, Distanz],
//    side, play: [Key je Antwort, zum Ausprobieren], rings: [Figuren, auf die es ankommt], route: Figur, deren Route zu sehen ist }
//  Lädt nach model.js.
// ============================================================
(function () {
  'use strict';
  const { OPLAYS, DCALLS, buildSim, formOf, baseOf } = window.FDSIM, FM = window.FDMODEL;
  const PLAYS = Object.keys(OPLAYS), COVS = Object.keys(DCALLS), isRun = o => OPLAYS[o].kind === 'run';
  const DN = ['', '1st', '2nd', '3rd', '4th'], sit = st => `${DN[st.down]} & ${st.toGo}`;

  // ---------- Coverage erkennen ----------
  // not: sieht zu ähnlich aus oder wäre auch richtig (Cover 0 ist auch ein Blitz). tell: Daran erkennst du sie
  const LOOK = {
    box: { not: ['man', 'press'], tell: ['SS', 'FS'] }, c2: { not: ['c4'], tell: ['FS', 'SS'] }, c4: { not: ['c2'], tell: ['FS', 'SS', 'CB1', 'CB2'] },
    c3: { not: ['fire'], tell: ['FS', 'CB1', 'CB2'] }, man: { not: ['press', 'box', 'blitz'], tell: ['CB1', 'CB2', 'FS'] }, press: { not: ['man', 'c0'], tell: ['CB1', 'CB2'] },
    blitz: { not: ['man', 'press', 'fire'], tell: ['LB1', 'NB'] }, c0: { not: ['blitz', 'man', 'press'], tell: ['LB1', 'LB2', 'FS', 'SS'] }, fire: { not: ['blitz', 'c3'], tell: ['LB1', 'NB', 'CB1', 'CB2'] },
  };
  function cover(R) {
    const d = R.deck('cover', COVS), L = FM.lookOf(d), others = R.mix(COVS.filter(k => k !== d && LOOK[d].not.indexOf(k) < 0)).slice(0, 2);
    const o = R.opts(d, others); return { kind: 'cover', q: 'Was zeigt dir die Defense?', look: ['iz', d], opts: o.map(k => DCALLS[k].name), a: o.indexOf(d), whys: o.map(k => `<b>${DCALLS[d].name}:</b> ${L.desc} ${L.tip}${k === d ? '' : `<br>Zum Vergleich <b>${DCALLS[k].name}:</b> ${FM.lookOf(k).desc}`}`), rings: LOOK[d].tell };
  }

  // ---------- Offense: Was callst du? ----------
  const DOWNS = [[1, 10], [1, 10], [2, 10], [2, 5], [2, 2], [3, 1], [3, 4], [3, 8], [3, 12]].map(([down, toGo]) => ({ down, toGo, yl: 35 }));
  function call(R) {
    for (let n = 0; n < 40; n++) {
      const d = R.deck('call', COVS), st = R.pick(DOWNS), v = o => FM.callValue(o, d, st), good = FM.goodCalls(PLAYS, d, st).sort((a, b) => v(b) - v(a));
      // Nur, was klar zu den Besten gehört und grundsätzlich zur Defense passt (dann stimmt die Begründung). Play-Action bei 3rd & long glaubt keiner
      const fits = good.filter(o => v(o) >= v(good[0]) - 0.1 && FM.judge(PLAYS, o, d, st).fits && !(st.down === 3 && st.toGo >= 8 && baseOf(o) === 'pa')).slice(0, 4); if (!fits.length) continue;
      const right = R.pick(fits), bad = R.mix(PLAYS.filter(o => good.indexOf(o) < 0 && v(o) < v(right) - 0.3));
      if (bad.length < 2) continue;
      const w1 = bad[0], w2 = bad.find(o => isRun(o) !== isRun(w1)) || bad[1], o = R.opts(right, [w1, w2]);
      return { kind: 'call', q: `${sit(st)}. Das siehst du vor dem Snap. Was callst du?`, look: ['iz', d], st: [st.down, st.toGo], side: 'off', opts: o.map(k => OPLAYS[k].name), a: o.indexOf(right), play: o,
        whys: o.map(k => {
          if (k === right) return `<b>${OPLAYS[right].name}:</b> ${FM.whyOf(right, d)}`;
          const t = FM.callText(Object.assign(FM.judge(PLAYS, k, d, st), { best: [] }), k, d, st), far = isRun(k) && st.down === 3 && st.toGo >= 8 && !/zu selten/.test(t);
          return `<b>${OPLAYS[k].name}:</b> ${t}${far ? ` ${st.toGo} Yards schafft ein Run nur selten.` : ''}<br><b>${OPLAYS[right].name}:</b> ${FM.whyOf(right, d)}`;
        }), rings: LOOK[d].tell };
    }
    return cover(R);
  }

  // ---------- Defense: Was callst du? ----------
  // Wie oft kommt welches Play? Bei kurzer Distanz mehr Runs, bei langer mehr Pässe
  const MIX = { iz: 2, insert: 0.8, oz: 1.2, power: 1.5, iso: 1.5, draw: 0.4, iz13: 1.5, toss20: 1.5, quick: 1.5, mid: 1.5, deep: 0.8, screen: 0.8, pa: 1, verts: 0.4, smash: 0.5, pa13: 0.5, stick: 1, flood: 1, mesh: 1 };
  const mixOf = st => { const m = {}; PLAYS.forEach(o => { const r = isRun(o); m[o] = (MIX[o] || 1) * (st.toGo <= 2 ? (r ? 1.8 : 0.6) : st.toGo >= 7 && st.down > 1 ? (r ? 0.25 : 1.2) : 1); }); return m; };
  const JOB = { box: 'Acht Mann vorne: Gegen den Run bist du in der Überzahl.', c2: 'Zwei Safeties tief, die Cornerbacks lauern kurz außen.', c3: 'Drei teilen sich die Tiefe, vier decken kurz: Nichts geht lang.', c4: 'Vier Mann tief: Der Ball bleibt vor dir.',
    man: 'Jeder hat seinen Mann, kurze Pässe werden eng.', press: 'Die Cornerbacks stören die Routen schon beim Start.', blitz: 'Sechs Rusher: Der QB hat kaum Zeit.', c0: 'Sechs Rusher und keiner tief: Der QB muss sofort werfen.', fire: 'Fünf Rusher, dahinter Zone Coverage: Druck, ohne hinten alles aufzumachen.' };
  const FORMS = Array.from(new Set(PLAYS.map(formOf)));
  function defense(R) {
    for (let n = 0; n < 40; n++) {
      const f = R.deck('defense', FORMS), o0 = R.pick(PLAYS.filter(o => formOf(o) === f)), st = R.pick(DOWNS), e = FM.expect(mixOf(st), o0), os = Object.keys(e.mix), sum = os.reduce((a, o) => a + e.mix[o], 0);
      const v = d => os.reduce((a, o) => a + e.mix[o] * FM.callValue(o, d, st), 0) / sum, good = FM.goodDefs(e.mix, st), right = R.pick(good.slice(0, 2)), bad = R.mix(COVS.filter(d => good.indexOf(d) < 0 && v(d) > v(right) + 0.2 && (e.run > 0.25 || d !== 'box')));
      if (bad.length < 2 || (right === 'box' && e.run < 0.5)) continue;
      const o = R.opts(right, bad.slice(0, 2)), p = Math.round(e.run * 10) * 10, what = p >= 90 ? 'fast immer ein Run' : p >= 60 ? 'meistens ein Run' : p > 40 ? 'Run oder Pass, beides ist möglich' : p > 10 ? 'meistens ein Pass' : 'fast immer ein Pass';
      return { kind: 'defense', q: `Du bist die Defense, ${sit(st)}. So steht die Offense. Was callst du?`, look: [o0, 'c2'], st: [st.down, st.toGo], side: 'def', opts: o.map(k => DCALLS[k].name), a: o.indexOf(right), play: o,
        whys: o.map(k => { // falsche Antwort: das Play, das ihr am meisten wehtut (Begründung aus Sicht der Offense)
          const hurt = os.slice().sort((a, b) => e.mix[b] * FM.callValue(b, k, st) - e.mix[a] * FM.callValue(a, k, st))[0];
          return `${FM.formTxt(o0)} bei ${sit(st).replace('&', '&amp;')}: ${what}.<br>${k === right ? '' : `<b>${DCALLS[k].name}</b> gegen ${OPLAYS[hurt].name}: ${FM.whyOf(hurt, k)}<br>`}<b>${DCALLS[right].name}:</b> ${JOB[right]}`; }) };
    }
    return cover(R);
  }

  // ---------- Formation erkennen ----------
  const FORM = {
    gun11: ['11 Personnel (Shotgun)', 'Ein Running Back, ein Tight End, drei Receiver, der QB steht 5 Yards hinter dem Center. Daraus geht alles, meistens kommt ein Pass.', ['X', 'SL', 'Z', 'TE'], ['wing11']],
    wing11: ['11 Personnel, Tight End als Wing', 'Der Tight End steht nicht an der Line, sondern einen Schritt dahinter. Von dort kann er durch die Mitte vorneweg blocken.', ['TE'], ['gun11']],
    i21: ['21 Personnel (I-Formation)', 'Zwei Running Backs hintereinander, der Fullback vorne. Das riecht nach einem Run.', ['FB', 'HB'], []],
    h13: ['13 Personnel', 'Drei Tight Ends und nur ein Receiver: sehr schwer, sehr nah an der Line. Ein Run oder ein tiefer Pass nach dem Run-Fake.', ['TE', 'TE2', 'TE3'], []],
    p20: ['20 Personnel', 'Zwei Running Backs neben dem QB, kein Tight End. Der zweite Back blockt oft vorneweg.', ['HB', 'H'], []],
    trips: ['Trips', 'Drei Receiver stehen auf einer Seite. Dort hat die Defense schnell einen zu wenig.', ['TE', 'SL', 'Z'], ['gun11']],
    bunch: ['Bunch', 'Drei Receiver eng im Dreieck: Ihre Verteidiger stehen sich beim Loslaufen im Weg.', ['SL', 'SL2', 'Z'], ['gun11']],
  };
  function form(R) {
    const f = R.deck('form', FORMS.filter(k => FORM[k])), o = R.opts(f, R.mix(FORMS.filter(k => k !== f && FORM[k] && FORM[f][3].indexOf(k) < 0)).slice(0, 2));
    return { kind: 'form', q: 'Welche Formation ist das?', look: [PLAYS.find(p => formOf(p) === f), 'c2'], opts: o.map(k => FORM[k][0]), a: o.indexOf(f), whys: o.map(k => `<b>${FORM[f][0]}:</b> ${FORM[f][1]}${k === f ? '' : `<br>Zum Vergleich <b>${FORM[k][0]}:</b> ${FORM[k][1].replace(/^([^.]*\.).*$/, '$1')}`}`), rings: FORM[f][2] };
  }

  // ---------- Route erkennen ----------
  const ROUTE = {
    SLANT: ['Slant', 'Zwei, drei Schritte gerade, dann schräg nach innen. Der Ball ist sofort weg.'], HITCH: ['Hitch', 'Fünf, sechs Yards gerade, dann umdrehen und zum QB schauen.'], FLAT: ['Flat', 'Kurz nach außen Richtung Seitenlinie, meistens als sichere Option.'],
    DRAG: ['Drag', 'Flach quer über das Feld. Stark gegen Man Coverage, weil der Verteidiger hinterherlaufen muss.'], DIG: ['Dig', 'Zehn bis fünfzehn Yards gerade, dann im rechten Winkel nach innen.'], COMEBACK: ['Comeback', 'Tief anlaufen, abstoppen und zur Seitenlinie zurückkommen.'],
    CORNER: ['Corner', 'Gerade, dann schräg nach außen Richtung Ecke der Endzone.'], POST: ['Post', 'Gerade, dann schräg zur Mitte, Richtung Torstangen.'], GO: ['Go', 'Einfach so schnell wie möglich geradeaus.'],
  };
  let spots = null;
  function route(R) {
    if (!spots) { spots = {}; PLAYS.filter(o => !isRun(o)).forEach(o => buildSim(o, 'c2', { type: 'inc' }, 25, { seed: 7 }).routes.forEach(r => { if (ROUTE[r.name]) (spots[r.name] = spots[r.name] || []).push([o, r.id]); })); }
    const n = R.deck('route', Object.keys(spots)), [o0, id] = R.pick(spots[n]), o = R.opts(n, R.mix(Object.keys(ROUTE).filter(k => k !== n)).slice(0, 2));
    return { kind: 'route', q: 'Welche Route läuft dieser Receiver?', look: [o0, 'c2'], route: id, opts: o.map(k => ROUTE[k][0]), a: o.indexOf(n), whys: o.map(k => `<b>${ROUTE[n][0]}:</b> ${ROUTE[n][1]}${k === n ? '' : `<br>Zum Vergleich <b>${ROUTE[k][0]}:</b> ${ROUTE[k][1]}`}`), rings: [id] };
  }

  // ---------- Regeln und Begriffe (fest) ----------
  const RULES = [
    ['Wer darf keinen Vorwärtspass fangen?', 'Der Center', ['Der Tight End', 'Der Halfback'], 'Die fünf Offensive Linemen sind keine erlaubten Passempfänger. TE, HB, FB und WR dürfen fangen.'],
    ['Was heißt „11 Personnel“?', '1 Running Back, 1 Tight End, 3 Receiver', ['1 Receiver, 1 Tight End, 3 Running Backs', '11 Spieler stehen auf dem Feld'], 'Erste Ziffer = Running Backs, zweite = Tight Ends. Der Rest der fünf Plätze sind Wide Receiver.'],
    ['Was heißt „3rd & 8“?', 'Dritter Versuch, noch 8 Yards bis zum First Down', ['Dritter Versuch, Ball an der 8-Yard-Linie', 'Drittes Viertel, noch 8 Minuten zu spielen'], 'Schafft die Offense die 8 Yards nicht, bleibt nur noch der vierte Versuch, und da wird meistens gepuntet.'],
    ['Was passiert nach einem Incomplete Pass?', 'Der Ball geht zurück, ein Down ist verbraucht', ['Weiter geht es dort, wo der Ball aufkam', 'Die Defense bekommt sofort den Ball'], 'Kein Raumgewinn, aber ein Versuch weniger. Außerdem stoppt die Uhr.'],
    ['Ein Guard läuft hinter der Line zur anderen Seite und blockt dort vorneweg. Wie heißt das?', 'Pull', ['Blitz', 'Screen'], 'Typisch für Power: Der Guard „pullt“ und steht an der Lücke als Extra-Blocker.'],
    ['Wie viele Spieler der Offense müssen beim Snap mindestens an der Line of Scrimmage stehen?', 'Sieben', ['Fünf', 'Neun'], 'Die fünf Offensive Linemen und mindestens zwei weitere, meistens ein Tight End und ein Receiver.'],
    ['Der Ballträger wird in der eigenen Endzone getackelt. Was ist das?', 'Ein Safety: 2 Punkte für die Defense', ['Ein Touchdown: 6 Punkte für die Defense', 'Nichts, der Versuch wird wiederholt'], 'Die Defense bekommt 2 Punkte und danach auch noch den Ball.'],
    ['Wie viele Punkte bringt ein Touchdown ohne Extrapunkt?', '6', ['7', '3'], 'Danach kommt der Extrapunkt (Kick, 1 Punkt) oder die 2-Point Conversion.'],
    ['Der Ball liegt an der gegnerischen 30. Wie lang ist das Field Goal?', '47 Yards', ['30 Yards', '37 Yards'], '30 Yards bis zur Endzone, dazu 10 Yards Endzone und 7 Yards, weil der Ball weiter hinten gehalten wird.'],
    ['Was ist eine Hot Route?', 'Eine schnelle Route, falls die Defense blitzt', ['Die tiefste Route im ganzen Playbook', 'Eine Route, die nur der Running Back läuft'], 'Wo der Blitzer herkommt, fehlt hinten jemand. Genau dorthin geht der schnelle Pass.'],
    ['Was ist ein Disguise?', 'Die Defense zeigt etwas anderes, als sie spielt', ['Die Defense wechselt vor dem Snap alle aus', 'Die Defense stellt sich zu elft an die Line'], 'Oft verschiebt sich ein Safety kurz vor oder nach dem Snap in die Box oder nach hinten.'],
    ['Was misst EPA?', 'Wie viel ein Spielzug in Punkten wert war', ['Wie viele Yards nach dem Fang dazukamen', 'Wie lange der QB den Ball gehalten hat'], 'Expected Points Added. Drei Yards bei 3rd & 2 sind mehr wert als acht Yards bei 3rd & 15.'],
    ['Man oder Zone Coverage: Was stimmt?', 'In Man folgt jeder seinem Receiver', ['In Zone folgt jeder seinem Receiver', 'In Man bewacht jeder einen Bereich'], 'In Zone bewacht jeder einen Bereich. Gegen Man suchst du den Gewinner des Duells, gegen Zone die Lücke.'],
    ['Warum hilft Play-Action?', 'Die Linebacker machen einen Schritt zum Run', ['Die Receiver dürfen früher loslaufen', 'Der QB darf dann über die Line laufen'], 'Dahinter wird es frei. Am besten klappt es, wenn die Defense den Run fürchtet, also gegen 8 in der Box.'],
    ['Was ist ein Sack?', 'Der QB wird mit Ball hinter der Line gestoppt', ['Dem Läufer wird der Ball weggeschlagen', 'Ein Pass wird schon an der Line abgewehrt'], 'Das kostet Yards und einen Versuch. Je länger der QB den Ball hält, desto wahrscheinlicher.'],
    ['Du zählst die tiefen Safeties. Was ist die Faustregel?', 'Zwei tief: laufen. Einer tief: werfen.', ['Zwei tief: werfen. Einer tief: laufen.', 'Egal wie viele: immer zuerst laufen.'], 'Steht nur ein Safety tief, ist vorne ein Mann mehr. Stehen zwei tief, fehlt vorne einer.'],
    ['Wer ist der Key bei einem Passkonzept?', 'Der Verteidiger, auf den der QB schaut', ['Der Receiver, der den Ball bekommt', 'Der Blocker direkt vor dem QB'], 'Deckt der Key die eine Route, ist die andere frei. Er entscheidet, wohin der Ball geht.'],
    ['Was ist die Box?', 'Der Bereich direkt vor der Offensive Line', ['Der Schutzraum rund um den werfenden QB', 'Der Raum kurz vor der Seitenlinie'], 'Je mehr Verteidiger dort stehen, desto schwerer wird ein Run. Der Schutzraum um den QB heißt Pocket, der Raum außen Flat.'],
  ];
  function rule(R) {
    const r = R.deck('rule', RULES), o = R.opts(r[1], r[2]);
    return { kind: 'rule', q: r[0], opts: o, a: o.indexOf(r[1]), whys: o.map(() => r[3]) };
  }

  // ---------- Aus der NFL: Saisonwerte der Teams (data/nfl-week.js, jede Woche neu) ----------
  const pct = v => `${Math.round(v * 100)} %`, sgn = v => `${v > 0 ? '+' : v < 0 ? '−' : ''}${Math.abs(v).toFixed(2).replace('.', ',')}`;
  // [Frage, Wert, Mindestabstand zum Zweiten, Anzeige, Liga-Schnitt, Was folgt daraus?]
  const STATS = [
    ['Welche Defense blitzt am häufigsten?', t => t.def.blitz, 0.06, pct, l => l.blitz, 'Gegen viele Blitzes helfen Quick Pass, Screen und Draw.'],
    ['Welche Defense stellt bei 1st und 2nd Down am häufigsten acht oder mehr Mann in die Box?', t => t.def.box8, 0.03, pct, l => l.box8, 'Gegen so eine Defense lohnt sich Play-Action.'],
    ['Welche Offense spielt bei ihren Pässen am häufigsten Play-Action?', t => t.off.pa, 0.05, pct, l => l.pa, 'Die Linebacker müssen bei jedem Handoff-Fake aufpassen.'],
    ['Welche Offense wirft am häufigsten einen Screen?', t => t.off.screen, 0.035, pct, l => l.screen, 'Wer gegen sie blitzt, läuft leicht am Ball vorbei.'],
    ['Welche Offense läuft bei normaler Distanz am häufigsten?', t => 1 - t.off.passRate.normal, 0.06, pct, l => 1 - l.passRate, 'Gegen so eine Offense darf die Box nicht zu leer sein.'],
    ['Welche Offense wirft am häufigsten tief?', t => t.off.depth.deep, 0.04, pct, null, 'Zwei Safeties tief sind dagegen eine gute Idee.'],
    ['Welche Defense kommt am häufigsten zum Sack?', t => t.def.sackRate, 0.015, v => `${(v * 100).toFixed(1).replace('.', ',')} %`, l => l.sackRate, 'Der Ball muss gegen sie schnell raus.'],
    ['Welche Offense ist beim Run am besten (EPA pro Lauf)?', t => t.off.epaRun, 0.05, sgn, l => l.epaRun, 'Plus heißt: Ein Lauf bringt im Schnitt mehr Punkte, als er kostet.'],
    ['Welche Defense lässt beim Pass am wenigsten zu (EPA pro Dropback)?', t => -t.def.epaPass, 0.06, v => sgn(-v), l => -l.epaPass, 'Je kleiner die Zahl, desto besser für die Defense.'],
  ];
  function nfl(R) {
    const N = R.nfl; if (!N || !N.teams) return rule(R);
    const all = Object.keys(N.teams), week = (N.games || []).filter(g => N.teams[g.away] && N.teams[g.home]);
    for (let n = 0; n < 60; n++) {
      const S = R.deck('nfl', STATS), g = week.length && R.pick([1, 0]) ? R.pick(week) : null, three = (g ? [g.away, g.home] : []).concat(R.mix(all.filter(k => !g || (k !== g.away && k !== g.home)))).slice(0, 3);
      const val = k => S[1](N.teams[k]), by = three.slice().sort((a, b) => val(b) - val(a)); if (!(val(by[0]) - val(by[1]) >= S[2])) continue;
      const o = R.opts(by[0], by.slice(1)), lg = S[4] && S[4](N.league), nick = k => N.teams[k].nick;
      return { kind: 'nfl', q: `NFL-Saison ${N.season}: ${S[0]}`, opts: o.map(nick), a: o.indexOf(by[0]), whys: o.map(() => `${by.map(k => `${nick(k)} ${S[3](val(k))}`).join(', ')}${lg != null ? ` (Liga ${S[3](lg)})` : ''}, Stand ${N.asof.split('-').reverse().join('.')}. ${S[5]}`) };
    }
    return rule(R);
  }

  // ---------- Eine Runde ----------
  const KIND = { cover, call, defense, form, route, rule, nfl }, times = (k, n) => Array(n).fill(k);
  const MODES = {
    mix: { name: 'Alles', kinds: times('cover', 3).concat(times('call', 3), times('defense', 2), ['form', 'route', 'rule', 'nfl']) },
    cover: { name: 'Coverages', kinds: times('cover', 12) },
    call: { name: 'Calls', kinds: times('call', 7).concat(times('defense', 5)) },
    form: { name: 'Routen', kinds: times('route', 7).concat(times('form', 5)) },
    nfl: { name: 'NFL', kinds: times('nfl', 12) },
  };
  const NAMES = { cover: 'Coverage lesen', call: 'Offense callen', defense: 'Defense callen', form: 'Formation', route: 'Route', rule: 'Regeln', nfl: 'NFL' };
  function round(mode, rnd, data) {
    rnd = rnd || Math.random; const decks = {};
    const R = {
      nfl: data, pick: l => l[Math.floor(rnd() * l.length)], mix: l => { const a = l.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; },
      deck: (k, l) => { if (!decks[k] || !decks[k].length) decks[k] = R.mix(l); return decks[k].pop(); }, // erst alles einmal, dann von vorne
      opts: (right, wrong) => R.mix([right].concat(wrong)),
    };
    const seen = {}, out = [];
    R.mix((MODES[mode] || MODES.mix).kinds).forEach(k => {
      let q = null; for (let n = 0; n < 12; n++) { q = KIND[k](R); const id = q.q + (q.look || []).join() + (q.route || '') + q.opts.slice().sort().join(); if (!seen[id]) { seen[id] = 1; break; } }
      out.push(Object.assign(q, { seed: Math.floor(rnd() * 1e9) }));
    });
    return out;
  }
  // Wo steht das im Lernbereich? Regeln und NFL-Zahlen haben keine eigene Seite
  const FORM_PAGE = { wing11: 'wing', gun11: '11', i21: '21', h13: '13', p20: '20', trips: 'trips', bunch: 'bunch' };
  function page(q) {
    const o = q.look && q.look[0], d = q.look && q.look[1], right = q.play && q.play[q.a];
    if (q.kind === 'cover') return [DCALLS[d].node, DCALLS[d].name];
    if (q.kind === 'call') return [`${OPLAYS[right].node}/${d}`, `${OPLAYS[right].name} gegen ${DCALLS[d].name}`];
    if (q.kind === 'defense') return [DCALLS[right].node, DCALLS[right].name];
    if (q.kind === 'form') return [`o-forms/${FORM_PAGE[formOf(o)]}`, q.opts[q.a]];
    if (q.kind === 'route') return [OPLAYS[o].node, `${OPLAYS[o].name} mit dieser Route`];
    return null;
  }
  window.FDQUIZ = { MODES, NAMES, round, page };
})();
