#!/usr/bin/env node
// ============================================================
//  First Down: Selbsttest für Playbook, Modell und Lernbereich (seit 22.12.2026)
// ============================================================
//  node sports/nfl/scripts/check-first-down.js          prüfen (Exit 1 bei Fehlern)
//  node sports/nfl/scripts/check-first-down.js --fit    FD_FIT für lernen.js neu ausgeben
//
//  Geprüft wird:
//   1. Jede Formation hat elf Mann, davon mindestens sieben an der Line, und die Defense elf
//   2. FD_FIT (lernen.js) stimmt mit dem Modell überein
//   3. Zu jedem Play gegen jede Coverage gibt es einen Erklärtext
//   4. Seiten im Lernbereich: Links, Glossar-Begriffe und Knöpfe zeigen auf etwas, das es gibt
//   5. Spielzüge am Rand des Felds: keine unmöglichen Yards, kein Touchdown nach Fumble
//   6. Beste Gap = die Seite, für die der Run gezeichnet ist (Power, Toss und Outside Zone rechts, Iso links)
//   7. Key-Verteidiger (FD_KEY): In beiden Fällen ist die Route frei, auf die der Text zeigt, und die andere gedeckt
//   8. Löcher der Coverages: Die richtige Antwort passt laut Modell, die falschen nicht
//  19. Pass Protection (cases in lernen.js): Jeder Angreifer hat einen Blocker, nur der Freie nicht
//   9. Spieler antippen (jobs.js): Jeder Spieler hat in jedem Spielzug einen Satz zum Job und zu dem, was er gerade tut
//  10. Kleine Bilder der Plays und Coverages (mini.js) sind vollständig
//  11. Blick des QB (FDJOBS.eyes): Texte ohne Lücken, die Blicke folgen lückenlos aufeinander und enden beim Ziel
//  12. Rat an die Defense: Wo fast sicher ein Pass kommt, steht „8 in der Box“ nie an erster Stelle; gegen reine Runs immer
//  13. Tendencies (FDMODEL.adaptD/adaptO): Wer dasselbe callt, wird laut Modell schlechter, der Konter aus dem Hinweis besser
//  14. Quiz (quiz.js): Fragen vollständig, die richtige Antwort ist laut Modell gut, die falschen sind es nicht, „Nachlesen“ führt auf die passende Seite
//  15. Reads (reads.js): Rückmeldung zu jeder Auswahl ohne Lücken, und sie passt zum Urteil ✅ oder ❌
//  16. „NFL aktuell“ (liga.js): Jede Zeile hat eine Seite, Zahlen in data/nfl-week.js und die richtige Reihenfolge; bei Bye, Saisonbeginn oder ohne Daten bleibt sie heil oder weg
//  17. Die vier Seiten: gleiche Skript-Version, alle Dateien da, Reiter überall gleich benannt und gleich angeordnet
//  18. Blocking-Regeln bei Runs: Jeder Blocker hat ein Ziel, niemand wird vergessen, Double Teams und Lead Blocker stimmen, und im Bild kommen sie dort auch an
// ============================================================
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const DIR = path.join(__dirname, '../../../first-down');
const names = ['FD_NODES', 'FD_OFF', 'FD_GLOSSARY', 'FD_PLAYBOOK', 'FD_FIT', 'FD_COVER', 'FD_AIM', 'FD_SHOW', 'FD_KEY', 'FD_KEYBEST', 'protCase', 'KIDS_GUARD', 'KIDS_QUIZ'];
const code = ['tree.js', 'playbook.js', 'sim.js', 'mini.js', 'model.js', 'lernen.js', 'jobs.js', 'quiz.js', 'reads.js', 'liga.js', 'kids-data.js'].map(f => fs.readFileSync(path.join(DIR, f), 'utf8')).join('\n') + `\n;window.X = { ${names.join(', ')} };`;
const win = { FDVIEW: { view: 'top' } }, ctx = vm.createContext({ window: win, document: { createElement: () => ({}) }, console, setTimeout: () => 0 });
vm.runInContext(code, ctx, { filename: 'first-down' });
const { FDSIM: S, FDMODEL: M, FDJOBS: J, X } = win, plays = Object.keys(S.OPLAYS), defs = Object.keys(S.DCALLS), st = { down: 1, toGo: 10 };
let bad = 0; const err = m => { bad++; console.log('✗ ' + m); };

// 1. Formationen
plays.forEach(o => {
  const s = S.staticSim(o, 'c2', 1), P = s.frames[0].P, off = s.actors.filter(a => a.side === 'off'), line = off.filter(a => P[a.id][1] >= -1.05).length;
  if (off.length !== 11) err(`${o}: ${off.length} Mann in der Offense`);
  if (line < 7) err(`${o}: nur ${line} Mann an der Line (verbotene Formation)`);
  defs.forEach(d => { const n = S.staticSim(o, d, 1).actors.filter(a => a.side === 'def').length; if (n !== 11) err(`${o} gegen ${d}: ${n} Verteidiger`); });
});
// 2. Bewertung
const fit = {}; plays.forEach(o => { fit[o] = defs.filter(d => M.judge(plays, o, d, st).ok); });
if (process.argv.includes('--fit')) { console.log(plays.map(o => `  ${o}: '${fit[o].join(' ')}',`).join('\n')); process.exit(0); }
plays.forEach(o => { const have = (X.FD_FIT[o] || '').split(' '); defs.forEach(d => { if (have.includes(d) !== fit[o].includes(d)) err(`FD_FIT ${o}/${d}: Tabelle ${have.includes(d) ? 'gut' : 'schwer'}, Modell ${fit[o].includes(d) ? 'gut' : 'schwer'} (Wert ${M.callValue(o, d, st).toFixed(2)})`); }); });
// 3. Texte
plays.forEach(o => defs.forEach(d => { if (!M.whyOf(o, d)) err(`Kein Erklärtext: ${o} gegen ${d}`); }));
// 4. Lernbereich
const N = X.FD_NODES, terms = Object.keys(X.FD_GLOSSARY).map(k => k.toLowerCase());
const glossary = (where, str) => (str.match(/\{([^{}|"]+)(\|[^{}"]+)?\}/g) || []).forEach(t => { const k = t.slice(1, -1).split('|')[0].trim().toLowerCase(); if (!terms.includes(k)) err(`${where}: Glossar-Begriff „${k}“ fehlt`); });
const linked = new Set(['o-start', 'd-start']);
Object.keys(N).forEach(id => {
  const n = N[id], str = JSON.stringify(n, (k, v) => k === 'diagram' ? { caption: v.caption } : v);
  (n.choices || []).forEach(c => { linked.add(c.to); if (!N[c.to]) err(`${id}: Link auf „${c.to}“ gibt es nicht`); });
  if (n.see && !N[n.see]) err(`${id}: see „${n.see}“ gibt es nicht`);
  glossary(id, str);
  if (n.play && !S.OPLAYS[n.play]) err(`${id}: Play „${n.play}“ gibt es nicht`);
  if (n.cover && !X.FD_COVER[n.cover]) err(`${id}: Coverage „${n.cover}“ gibt es nicht`);
  (n.vs || []).forEach(o => { if (!S.OPLAYS[o]) err(`${id}: vs „${o}“ gibt es nicht`); });
  if (n.play && !n.diagram && !S.DCALLS[n.start] && !(/^key[12]$/.test(n.start) && X.FD_KEY[n.play])) err(`${id}: start fehlt`);
});
Object.keys(N).forEach(id => { if (!linked.has(id)) err(`${id}: von keiner Seite aus erreichbar`); });
plays.forEach(o => { if (!N[S.OPLAYS[o].node]) err(`${o}: Lernseite „${S.OPLAYS[o].node}“ gibt es nicht`); });
defs.forEach(d => { if (!N[S.DCALLS[d].node]) err(`${d}: Lernseite „${S.DCALLS[d].node}“ gibt es nicht`); });
Object.keys(X.FD_COVER).forEach(d => { const c = X.FD_COVER[d].n; if (c && c[0] + c[1] + c[2] !== 11) err(`FD_COVER ${d}: ergibt nicht elf Mann`); });
Object.keys(X.FD_AIM).forEach(k => { const [o] = k.split('/'), F = X.FD_OFF[S.formOf(o)]; X.FD_AIM[k].forEach(id => { if (!F[id]) err(`FD_AIM ${k}: ${id} steht nicht in der Formation`); }); });
Object.keys(X.FD_SHOW).forEach(k => { const [o, d] = k.split('/'), good = (X.FD_FIT[o] || '').split(' ').includes(d); if (good !== (X.FD_SHOW[k] === 'td')) err(`FD_SHOW ${k}: „${X.FD_SHOW[k]}“ passt nicht zum Urteil ${good ? 'gut' : 'schwer'}`); });
// 5. Randfälle
plays.forEach(o => defs.forEach(d => [1, 4, 97].forEach(yl => {
  const run = S.OPLAYS[o].kind === 'run';
  (run ? [{ type: 'run', yards: 40 }, { type: 'fumble', yards: 40 }, { type: 'fumble', yards: -4 }] : [{ type: 'comp', yac: 0 }, { type: 'comp', yac: 60 }, { type: 'sack' }]).forEach(dec => {
    const s = S.buildSim(o, d, dec, yl, { seed: 7 }), t = `${o}/${d} ab der ${yl}, ${dec.type}`;
    if (s.yards > 100 - yl) err(`${t}: ${s.yards} Yards`);
    if (dec.type === 'fumble' && (s.td || s.safety)) err(`${t}: Punkte nach Fumble`);
    if (dec.type === 'comp' && yl + s.yards < 1) err(`${t}: Pass endet hinter der eigenen Goal Line`);
  });
})));
// 6. Beste Gap: gegen normale Coverages zeigt sie dorthin, wo der Run gezeichnet ist
[['power', 'R'], ['toss20', 'R'], ['oz', 'R'], ['iso', 'L'], ['iz', 'M', 16], ['iz13', 'M'], ['insert', 'M'], ['draw', 'M']].forEach(([o, want, min]) => ['man', 'c2', 'c4'].forEach(d => {
  let hit = 0; for (let s = 1; s <= 40; s++) if (S.readOptions(o, d, s * 7919).best === want) hit++;
  if (hit < (min || 28)) err(`${o} gegen ${d}: Die beste Gap ist nur in ${hit} von 40 Fällen ${S.LANE_NAMES ? S.LANE_NAMES[want] : want}`);
}));
// 18. Blocking-Regeln (Draw ausgenommen: Dort lässt die Line die Rusher erst kommen)
{
  const LEAD = { power: { FB: ['DE', 'LB', 'S'], LG: ['LB'] }, iso: { FB: ['LB'] }, insert: { TE: ['LB'] }, toss20: { H: ['DE', 'NB', 'LB', 'S'] } }; // wen der Lead Blocker nehmen darf
  plays.filter(o => S.OPLAYS[o].kind === 'run' && o !== 'draw').forEach(o => defs.forEach(d => {
    const N = 20, reach = {}; let two = 0;
    for (let n = 1; n <= N; n++) {
      const s = S.buildSim(o, d, { type: 'run', yards: 5 }, 25, { seed: n * 104729 }), B = s.blocks, t = `Blocking ${o}/${d}`;
      if (!B) return err(`${t}: keine Regeln`);
      const lab = {}, X0 = s.frames[0].P; s.actors.forEach(a => { lab[a.id] = a.lab; });
      const line = s.actors.filter(a => a.side === 'def' && X0[a.id][1] <= 2.7 && Math.abs(X0[a.id][0] - 26.65) < 13 && a.lab !== 'CB' && !(a.spec && a.spec.zone)).map(a => a.id), on = id => Object.keys(B.man).filter(b => B.man[b] === id), led = B.leads.map(l => l[1]);
      const open = line.filter(id => !on(id).length && !led.includes(id)), blockers = s.actors.filter(a => a.side === 'off' && ['T', 'G', 'C'].includes(a.lab)).map(a => a.id);
      // Einer darf frei bleiben: der Blitzer ganz außen, gegen den die Blocker nicht reichen
      if (open.length > 1 || open.some(id => Math.abs(X0[id][0] - 26.65) < 5.5)) err(`${t}: ${open.join(', ')} an der Line bleibt frei`);
      blockers.forEach(b => { if (!B.man[b] && !B.climb[b] && !B.leads.some(l => l[0] === b) && d !== 'fire') err(`${t}: ${b} hat keinen Gegner`); });
      line.forEach(id => { if (on(id).length > 2 || (on(id).length && led.includes(id))) err(`${t}: zu viele Blocker gegen ${id}`); });
      two += line.filter(id => lab[id] === 'DT' && on(id).length === 2).length;
      const L = LEAD[o] || {}; if (B.leads.length !== Object.keys(L).length && !(o === 'toss20' && d === 'fire')) err(`${t}: ${B.leads.length} Lead Blocker statt ${Object.keys(L).length}`);
      B.leads.forEach(([b, x]) => { if (!L[b] || !(L[b].includes(lab[x]) || (d === 'c0' && lab[x] === 'S'))) err(`${t}: ${b} blockt ${x}`); }); // Cover 0: Alle Linebacker blitzen, dann kann auch ein Safety übrig bleiben
      const all = B.leads.concat(Object.entries(B.man), Object.entries(B.climb)), end = s.frames.findIndex(f => f.t >= s.labelAt);
      const near = ([b, x]) => { let m = 99; s.frames.slice(0, end).forEach(f => { m = Math.min(m, Math.hypot(f.P[b][0] - f.P[x][0], f.P[b][1] - f.P[x][1])); }); return m; };
      all.forEach(p => { const k = p.join('→'); (reach[k] = reach[k] || []).push(near(p)); });
      Object.keys(B.man).forEach(b => { if (near([b, B.man[b]]) > 1.4) err(`${t}: ${b} erreicht ${B.man[b]} nicht (${near([b, B.man[b]]).toFixed(1)} yd)`); });
      B.leads.forEach(p => { if (near(p) > 2.2) err(`${t}: Lead Blocker ${p.join('→')} kommt nicht an (${near(p).toFixed(1)} yd)`); });
    }
    if (['man', 'press', 'c2', 'c3', 'c4', 'box'].includes(d) && two < N) err(`Blocking ${o}/${d}: nur ${two} Double Teams in ${N} Spielzügen`);
    if (process.argv.includes('--blocks')) console.log(o, d, 'Double Teams je Spielzug', (two / N).toFixed(1), Object.keys(reach).map(k => `${k} ${(reach[k].reduce((a, b) => a + b) / reach[k].length).toFixed(1)}`).join(', '));
  }));
}
// 19. Pass Protection: Jeder Angreifer trifft auf einen Blocker, nur wer in free steht, bleibt frei. Der Ball ist weg, bevor der Freie da ist
{
  const far = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  const prot = (t, g) => {
    const sim = S.sketchSim(g), P = T => sim.frames[Math.min(sim.frames.length - 1, Math.round(T / sim.dt))].P, end = g.sack ? g.sack.at : g.ball[0][2], A = P(end), B = P(Math.max(end, 2.1)); // Beim Hot-Pass ist der Ball weg, bevor alle Blocks stehen
    Object.keys(g.dpaths).filter(k => g.dpaths[k].path && g.defF[k][1] + g.dpaths[k].path[g.dpaths[k].path.length - 1][1] < 0).forEach(k => {
      const met = Object.keys(g.paths).filter(b => g.paths[b].block && far(B[b], B[k]) < 1.7), qb = far(A.QB, A[k]), free = g.free.includes(k);
      if (process.argv.includes('--blocks')) console.log(t, k, 'geblockt von', met.join(', ') || 'niemandem', '· bis zum QB', qb.toFixed(1));
      if (free === met.length > 0) err(`${t}: ${k} ${free ? 'soll frei sein, trifft aber auf ' + met : 'hat keinen Blocker'}`);
      if (g.sack && g.sack.by === k ? qb > 1.5 : qb < 1.6) err(`${t}: ${k} ist beim Ende ${qb.toFixed(1)} yd vom QB weg`);
    });
    return sim;
  };
  Object.keys(N).filter(id => N[id].cases).forEach(id => N[id].cases.forEach(c => { glossary(`${id}/${c.key}`, c.x + Object.values(c.diagram.tell).join(' ')); prot(`${id}/${c.key}`, c.diagram); }));
  // Kids, „Beschütze den QB!“: jede Wahl in jeder Runde. Bis zum Standbild sieht alles gleich aus, einen Sack gibt es nur nach einer falschen Wahl
  const G = X.KIDS_GUARD, stop = Number((fs.readFileSync(path.join(DIR, 'kids.js'), 'utf8').match(/STOP = ([\d.]+)/) || [])[1]);
  G.rounds.forEach(q => { const first = []; Object.keys(G.answers).forEach(a => {
    const t = `Kids Beschützen ${q.k}/${a}`, g = X.protCase(q.k, a, stop), sim = prot(t, g); first.push(JSON.stringify(sim.frames.slice(0, Math.round(stop / sim.dt) + 1).map(f => f.P)));
    if (a === q.a ? g.sack || !q.yes : !q.no[a]) err(`${t}: Ausgang oder Text passt nicht`);
  }); if (new Set(first).size !== 1) err(`Kids Beschützen ${q.k}: Das Bild vor der Wahl verrät die Antwort`); });
  X.KIDS_QUIZ.forEach(q => { if (!q.o[q.a] || !q.why) err(`Kids-Quiz: „${q.q}“ ohne richtige Antwort`); });
}
// 7. Key-Verteidiger
Object.keys(X.FD_KEY).forEach(o => {
  const K = X.FD_KEY[o], F = X.FD_OFF[S.formOf(o)], D = S.defense(K.cover, F, null, false).F;
  (K.ids || []).forEach(id => { if (!D[id]) err(`FD_KEY ${o}: ${id} steht nicht in der Defense`); });
  if (K.cases.length !== 2) err(`FD_KEY ${o}: ${K.cases.length} Fälle statt 2`);
  K.cases.forEach((c, i) => {
    const t = `FD_KEY ${o} Fall ${i + 1} („${c.chip}“)`; glossary(t, c.x);
    [c.go, c.alt].forEach(id => { if (id && !F[id]) err(`${t}: ${id} steht nicht in der Formation`); });
    const b = X.FD_KEYBEST(o, i); // Abstand in Yards beim Fang
    if (!(b.go >= 2.5)) err(`${t}: ${c.go} ist nicht frei (${b.go.toFixed(1)} yd)`);
    if (c.alt && !(b.alt <= Math.min(2.2, b.go / 2))) err(`${t}: ${c.alt} ist nicht gedeckt (${b.alt.toFixed(1)} yd)`);
  });
});
// 8. Löcher
defs.forEach(d => {
  const C = X.FD_COVER[d], q = C && C.quiz, good = o => (X.FD_FIT[o] || '').split(' ').includes(d);
  if (!q || !C.holes || !C.holesText) return err(`FD_COVER ${d}: Löcher oder Frage fehlen`);
  glossary(`FD_COVER ${d}`, C.holesText + q.x);
  C.holes.forEach(h => { if (h[0] - h[2] < -0.5 || h[0] + h[2] > 53.8 || h[1] + h[3] > 26 || h[1] - h[3] < -10) err(`FD_COVER ${d}: Loch „${h[4]}“ ragt aus dem Bild`); });
  if (!q.opts.includes(q.right)) err(`FD_COVER ${d}: richtige Antwort steht nicht zur Wahl`);
  q.opts.forEach(o => { if (!S.OPLAYS[o]) err(`FD_COVER ${d}: Play „${o}“ gibt es nicht`); else if (good(o) !== (o === q.right)) err(`FD_COVER ${d}: Antwort „${o}“ ist laut Modell ${good(o) ? 'gut' : 'schwer'}`); });
});
// 9. Spieler antippen
plays.forEach(o => defs.forEach(d => {
  const run = S.OPLAYS[o].kind === 'run', s = S.buildSim(o, d, run ? { type: 'run', yards: 5 } : { type: 'comp', yac: 3 }, 25, { seed: 104729 }), dg = S.diagOf(o), last = s.frames.length - 1, routes = {};
  (s.routes || []).forEach(r => { routes[r.id] = r.name; });
  const players = s.actors.map(a => ({ id: a.id, side: a.side, lab: a.lab, start: s.frames[0].P[a.id], spec: a.side === 'off' ? (dg.paths || {})[a.id] : {}, job: a.spec, route: routes[a.id] })), hand = (dg.ball || []).find(b => b[0] === 'hand');
  const sc = { players, pos: (p, t) => s.frames[Math.max(0, Math.min(last, Math.round(t / s.dt)))].P[p.id], snap: 0, moves: true, zones: X.FD_COVER[d].zones,
    info: { kind: run ? 'run' : 'pass', o, cover: d, fake: (dg.ball || []).some(b => b[0] === 'fake'), target: s.target, tThrow: run ? 0 : s.tDec, tCatch: run ? 0 : s.tCatch, result: s.type, carrier: run ? (hand ? hand[1] : 'HB') : null, blocks: s.blocks, tHand: s.tDec, tEnd: s.labelAt, label: '+5 Yards' } };
  players.forEach(p => {
    const t = `${o}/${d} ${p.id}`, name = J.title(p, sc).name, job = J.job(p, sc), now = [0, 0.4, 1, 1.6, 2.4, s.labelAt, s.end].map(x => J.now(p, x, sc));
    if (!name || !job) err(`${t}: Name oder Job fehlt`);
    const all = [name, job].concat(now.map(n => n ? n.text : '')).join(' '); glossary(t, all);
    if (/undefined|NaN|null/.test(all)) err(`${t}: Lücke im Text (${all.slice(0, 120)})`);
    if (now.some(n => !n)) err(`${t}: Was macht er gerade? Kein Text`);
  });
}));
// 10. Kleine Bilder
plays.concat(defs).forEach(k => {
  const run = plays.includes(k) && S.OPLAYS[k].kind === 'run', svg = win.FDMINI.card('o', k), want = run ? 'm-run' : plays.includes(k) ? 'm-main' : 'm-def';
  if (/NaN|undefined|Infinity/.test(svg) || !svg.includes('<svg') || !svg.includes(want)) err(`FDMINI ${k}: Bild unvollständig`);
});
// 11. Blick des QB
plays.forEach(o => defs.forEach(d => [1, 2, 3, 4].forEach(k => {
  const seed = k * 7919 + 13, run = S.OPLAYS[o].kind === 'run', ro = M.scoreRead(S.readOptions(o, d, seed), st, o, d), sack = !run && k === 4, pick = sack || !ro ? null : k === 1 ? M.bestOf(ro) : ro.opts[k % ro.opts.length];
  const s = S.buildSim(o, d, run ? { type: 'run', yards: 4 } : { type: sack ? 'sack' : k === 3 ? 'int' : 'comp', yac: 2 }, 25, Object.assign({ seed }, !pick ? {} : run ? { lane: pick.x } : { target: pick.id }));
  const E = J.eyes(o, ro, pick, s), t = `Blick ${o}/${d} #${k}`, L = E.looks || [], all = [E.text].concat(J.after(o, E.text, pick, s), L.map(l => l.text)).join(' ');
  if (/undefined|NaN|null/.test(all)) err(`${t}: ${all.slice(0, 120)}`); glossary(t, all);
  L.forEach((l, i) => { if (l.t1 - l.t0 < 0.3 || (i && Math.abs(l.t0 - L[i - 1].t1) > 1e-6)) err(`${t}: Zeiten passen nicht`); });
  if (!run && !sack && (!L.length || L[L.length - 1].id !== s.target)) err(`${t}: Der Blick endet nicht beim Ziel des Wurfs`);
  if (run && !E.text) err(`${t}: Text zur Gap fehlt`);
})));
// 12. Rat an die Defense
Array.from(new Set(plays.map(o => S.formOf(o)))).forEach(f => [{ down: 1, toGo: 10 }, { down: 2, toGo: 8 }, { down: 3, toGo: 12 }, { down: 3, toGo: 1 }].forEach(s => ['pass', 'run'].forEach(kind => {
  const mix = {}; plays.filter(o => S.formOf(o) === f && S.OPLAYS[o].kind === kind).forEach(o => { mix[o] = 1; }); if (!Object.keys(mix).length) return;
  const g = M.goodDefs(mix, s), t = `Defense gegen ${f} (${kind}) bei ${s.down} & ${s.toGo}`;
  if (!g.length) err(`${t}: kein guter Call`); if (kind === 'pass' && g[0] === 'box') err(`${t}: Rat „8 in der Box“ trotz Pass`); if (kind === 'run' && !g.includes('box')) err(`${t}: „8 in der Box“ fehlt`);
})));
// 13. Tendencies: der Gegner stellt sich auf dich ein
{
  const WD = { box: 1, c2: 1, man: 1, blitz: 1, c3: 0.2, c4: 0.15, press: 0.15, fire: 0.1, c0: 0.05 }, WO = {}; plays.forEach(o => { WO[o] = 1; });
  const mean = (w, f) => { const k = Object.keys(w), sum = k.reduce((a, x) => a + w[x], 0); return k.reduce((a, x) => a + w[x] * f(x), 0) / sum; }, isRun = o => S.OPLAYS[o].kind === 'run', runs = plays.filter(isRun);
  // Wert der Calls ks gegen die Auswahl des Gegners, nachher minus vorher (aus Sicht der Offense)
  const diff = (A, w, ks, v) => { const w2 = M.shift(Object.assign({}, w), A); return ks.reduce((a, k) => a + mean(w2, x => v(k, x)) - mean(w, x => v(k, x)), 0) / ks.length; };
  const vD = (o, d) => M.callValue(o, d, st), vO = (d, o) => M.callValue(o, d, st);
  const test = (name, A, key, w, v, worse, better, sign) => {
    if (!A || A.key.split(':')[0] !== key) return err(`Tendencies ${name}: Reaktion ${A ? A.key : 'fehlt'}, erwartet ${key}`);
    glossary(`Tendencies ${name}`, A.text + A.tip); if (/undefined|NaN/.test(A.text + A.tip)) err(`Tendencies ${name}: Lücke im Text`);
    if (sign * diff(A, w, worse, v) > -0.01) err(`Tendencies ${name}: ${worse.join(', ')} wird nicht schlechter`);
    if (better && sign * diff(A, w, better, v) < 0.01) err(`Tendencies ${name}: Der Konter ${better.join(', ')} wird nicht besser`);
  };
  test('Run', M.adaptD(['iz', 'oz', 'power', 'iso', 'iz'], WD), 'run', WD, vD, runs, ['pa', 'pa13'], 1);
  test('tief', M.adaptD(['deep', 'iz', 'verts', 'mid', 'deep'], WD), 'deep', WD, vD, ['deep'], runs, 1);
  test('kurz', M.adaptD(['quick', 'stick', 'iz', 'screen', 'quick', 'stick'], WD), 'short', WD, vD, ['quick', 'stick', 'screen'], ['mid', 'flood'].concat(runs), 1);
  test('nur Pass', M.adaptD(['mid', 'smash', 'quick', 'flood', 'deep', 'mesh'], WD), 'pass', WD, vD, ['deep'], runs, 1);
  plays.forEach(o => { const a = isRun(o) ? 'mid' : 'iz', b = o === 'deep' ? 'smash' : 'flood'; test(`dreimal ${o}`, M.adaptD([o, a, o, o === 'flood' ? 'smash' : b, o], WD), 'same', WD, vD, [o], null, 1); });
  test('Box', M.adaptO(['box', 'c2', 'box', 'box'], WO), 'box', WO, vO, ['box'], null, -1);
  test('Blitz', M.adaptO(['blitz', 'c2', 'c0', 'fire'], WO), 'blitz', WO, vO, ['blitz', 'c0', 'fire'], null, -1);
  test('zwei tief', M.adaptO(['c2', 'c4', 'c2', 'c2'], WO), 'two', WO, vO, ['c2', 'c4'], ['box'], -1);
  test('Man', M.adaptO(['man', 'press', 'man', 'man'], WO), 'man', WO, vO, ['man'], null, -1);
  [['iz', 'quick', 'pa', 'mid', 'power'], ['iz', 'quick', 'iz']].forEach(h => { const A = M.adaptD(h, WD); if (A) err(`Tendencies: ${h.join(', ')} ist gemischt oder zu kurz, trotzdem Reaktion ${A.key}`); });
  [['c3', 'box', 'c2', 'blitz', 'man'], ['c3', 'c3', 'c3', 'c3']].forEach(h => { const A = M.adaptO(h, WO); if (A) err(`Tendencies: ${h.join(', ')}, trotzdem Reaktion ${A.key}`); });
}
// 14. Quiz: 60 Runden je Übung mit festem Zufall
{
  let s = 4711; const rnd = () => { s = (s * 16807) % 2147483647; return s / 2147483647; }, Q = win.FDQUIZ, file = path.join(DIR, 'data/nfl-week.js');
  let nfl = null; try { nfl = vm.runInNewContext(fs.readFileSync(file, 'utf8') + '\n;FD_NFL'); } catch (e) { err('Quiz: data/nfl-week.js nicht lesbar'); }
  Object.keys(Q.MODES).forEach(m => { for (let k = 0; k < 60; k++) { const L = Q.round(m, rnd, nfl); if (L.length !== 12) err(`Quiz ${m}: ${L.length} Fragen`); L.forEach(q => {
    const t = `Quiz ${q.kind} „${q.q}“ (${q.opts.join(' / ')})`, all = [q.q].concat(q.opts, q.whys).join(' ');
    if (/undefined|NaN|null|Infinity/.test(all)) err(`${t}: Lücke im Text`);
    if (q.opts.length !== 3 || new Set(q.opts).size !== 3 || !q.opts[q.a] || q.whys.length !== 3 || q.whys.some(w => !w)) err(`${t}: Antworten oder Begründungen unvollständig`);
    if (q.kind === 'cover' && q.opts[q.a] !== S.DCALLS[q.look[1]].name) err(`${t}: falsche Lösung`);
    const pg = Q.page(q), [pid, pkey] = pg ? pg[0].split('/') : []; // „Nachlesen“ führt auf eine Seite mit genau diesem Knopf
    if (!pg !== ['rule', 'nfl'].includes(q.kind)) err(`${t}: Lernseite ${pg ? 'zu viel' : 'fehlt'}`);
    if (pg && (!N[pid] || !pg[1] || (pkey && !(N[pid].forms ? N[pid].forms.some(f => f.key === pkey) : N[pid].play && S.DCALLS[pkey])))) err(`${t}: Lernseite „${pg[0]}“ gibt es nicht`);
    if (q.kind === 'call' || q.kind === 'defense') {
      const s2 = { down: q.st[0], toGo: q.st[1], yl: 35 }, good = q.kind === 'call' ? M.goodCalls(plays, q.look[1], s2) : null;
      if (good) q.play.forEach((o, i) => { if (good.includes(o) !== (i === q.a)) err(`${t}: ${o} ist laut Modell ${good.includes(o) ? 'gut' : 'schlecht'}`); });
      if (q.kind === 'defense' && /fast immer ein Pass/.test(q.whys[0]) && q.opts[q.a] === S.DCALLS.box.name) err(`${t}: 8 in der Box gegen einen sicheren Pass`);
    }
  }); } });
}
// 15. Reads: jede Auswahl in jeder Kombination
plays.forEach(o => defs.forEach(d => [1, 2, 3].forEach(k => {
  const seed = k * 6151 + 5, s2 = [{ down: 1, toGo: 10, yl: 40 }, { down: 3, toGo: 4, yl: 40 }, { down: 3, toGo: 12, yl: 40 }][k - 1], ro = M.scoreRead(S.readOptions(o, d, seed), s2, o, d), R = win.FDREADS; if (!ro) return;
  ro.opts.concat(null).forEach(p => {
    const ok = M.goodRead(ro, p), text = R.feedback(ro, p, s2), run = ro.kind === 'run', t = `Read ${o}/${d} #${k} ${p ? p.id : 'zu spät'}`;
    const all = [text, R.luck(ro, p, { type: 'inc', yards: 0 }, s2), R.luck(ro, p, { type: run ? 'run' : 'comp', yards: 14 }, s2), R.luck(ro, p, { type: 'run', yards: -1 }, s2)].join(' ');
    if (/undefined|NaN|null|Infinity/.test(all)) err(`${t}: Lücke im Text (${all.slice(0, 140)})`);
    if (/^Gute/.test(text) !== ok) err(`${t}: Urteil ${ok ? 'gut' : 'schlecht'}, Text „${text}“`);
  });
})));
// 16. „NFL aktuell“: Zeilen aus den Wochendaten
const G = win.FDLIGA, W = require(path.join(DIR, 'data/nfl-week.js')), HOLE = /undefined|NaN|null|Infinity|\[object/, bye = Object.assign({}, W, { games: [] });
Object.keys(G.LINES).concat(Object.keys(G.STARS)).forEach(id => {
  const t = `NFL aktuell ${id}`, l = G.line(id, W), P = G.LINES[id]; if (!N[id]) return err(`${t}: Seite gibt es nicht`);
  if (G.line(id, null) || G.line(id, { teams: W.teams })) err(`${t}: Zeile ohne Daten`);
  if (!l) { if (W.week > 7) err(`${t}: keine Zeile trotz Daten`); return; } // am Saisonanfang fehlen Zeilen mit Absicht
  glossary(t, l.text); if (HOLE.test(l.text + l.duel)) err(`${t}: Lücke im Text (${l.text} ${l.duel})`);
  const off = G.line(id, bye).duel; if (/gegen/.test(off) || !/Bears/.test(off)) err(`${t}: Bye Week („${off}“)`);
  if (!P) return;
  const s = W.liga[P[1]], v = Object.values(s.v), top = v.slice().sort((x, y) => P[3] ? x - y : y - x)[0];
  if (!(s.avg > Math.min(...v) && s.avg < Math.max(...v))) err(`${t}: Ligaschnitt ${s.avg} liegt nicht zwischen den Teams`);
  if (!l.text.includes(`: <b>${W.teams[Object.keys(s.v).find(k => s.v[k] === top)].nick}</b>`)) err(`${t}: Falsches Team vorne (${l.text})`);
  const few = Object.assign({}, W, { liga: Object.assign({}, W.liga, { [P[1]]: { avg: s.avg, v: Object.fromEntries(Object.entries(s.v).slice(0, 10)) } }) }); if (G.line(id, few)) err(`${t}: Zeile mit nur zehn Teams`);
});
Object.keys(W.liga || {}).forEach(k => { if (!Object.values(G.LINES).some(P => P[1] === k)) err(`nfl-week.js: liga.${k} braucht keine Seite`); });
// 17. Seiten: Version, Dateien, Reiter
{
  const html = {}; ['index', 'karriere', 'spiel', 'kids'].forEach(p => { html[p] = fs.readFileSync(path.join(DIR, p + '.html'), 'utf8'); });
  const ver = new Set(Object.values(html).flatMap(t => (t.match(/\?v=\w+/g) || []))); if (ver.size !== 1) err(`Skript-Versionen gemischt: ${[...ver].join(', ')}`);
  Object.keys(html).forEach(p => { (html[p].match(/(?:src|href)="[^":#]+\.(?:js|css)/g) || []).map(x => x.split('"')[1]).forEach(f => { if (!fs.existsSync(path.join(DIR, f))) err(`${p}.html: ${f} gibt es nicht`); }); });
  const tabs = p => (html[p].match(/<nav class="fd-side"[\s\S]*?<\/nav>/) || [''])[0].match(/<span>[^<]+<\/span>/g).join(' '); ['karriere', 'spiel'].forEach(p => { if (tabs(p) !== tabs('index')) err(`${p}.html: Reiter anders als im Lernbereich (${tabs(p)})`); });
}
console.log(bad ? `${bad} Fehler` : `✓ ${plays.length} Plays, ${defs.length} Coverages, ${Object.keys(N).length} Seiten: alles in Ordnung`);
process.exit(bad ? 1 : 0);
