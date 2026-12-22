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
// ============================================================
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const DIR = path.join(__dirname, '../../../first-down');
const names = ['FD_NODES', 'FD_OFF', 'FD_GLOSSARY', 'FD_PLAYBOOK', 'FD_FIT', 'FD_COVER', 'FD_AIM', 'FD_SHOW'];
const code = ['tree.js', 'playbook.js', 'sim.js', 'model.js', 'lernen.js'].map(f => fs.readFileSync(path.join(DIR, f), 'utf8')).join('\n') + `\n;window.X = { ${names.join(', ')} };`;
const win = {}, ctx = vm.createContext({ window: win, document: { createElement: () => ({}) }, console, setTimeout: () => 0 });
vm.runInContext(code, ctx, { filename: 'first-down' });
const { FDSIM: S, FDMODEL: M, X } = win, plays = Object.keys(S.OPLAYS), defs = Object.keys(S.DCALLS), st = { down: 1, toGo: 10 };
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
const linked = new Set(['o-start', 'd-start']);
Object.keys(N).forEach(id => {
  const n = N[id], str = JSON.stringify(n, (k, v) => k === 'diagram' ? { caption: v.caption } : v);
  (n.choices || []).forEach(c => { linked.add(c.to); if (!N[c.to]) err(`${id}: Link auf „${c.to}“ gibt es nicht`); });
  if (n.see && !N[n.see]) err(`${id}: see „${n.see}“ gibt es nicht`);
  (str.match(/\{([^{}|"]+)(\|[^{}"]+)?\}/g) || []).forEach(t => { const k = t.slice(1, -1).split('|')[0].trim().toLowerCase(); if (!terms.includes(k)) err(`${id}: Glossar-Begriff „${k}“ fehlt`); });
  if (n.play && !S.OPLAYS[n.play]) err(`${id}: Play „${n.play}“ gibt es nicht`);
  if (n.cover && !X.FD_COVER[n.cover]) err(`${id}: Coverage „${n.cover}“ gibt es nicht`);
  (n.vs || []).forEach(o => { if (!S.OPLAYS[o]) err(`${id}: vs „${o}“ gibt es nicht`); });
  if (n.play && !n.diagram && !S.DCALLS[n.start]) err(`${id}: start fehlt`);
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
[['power', 'R'], ['toss20', 'R'], ['oz', 'R'], ['iso', 'L'], ['iz', 'M', 16], ['iz13', 'M'], ['draw', 'M']].forEach(([o, want, min]) => ['man', 'c2', 'c4'].forEach(d => {
  let hit = 0; for (let s = 1; s <= 40; s++) if (S.readOptions(o, d, s * 7919).best === want) hit++;
  if (hit < (min || 28)) err(`${o} gegen ${d}: Die beste Gap ist nur in ${hit} von 40 Fällen ${S.LANE_NAMES ? S.LANE_NAMES[want] : want}`);
}));
console.log(bad ? `${bad} Fehler` : `✓ ${plays.length} Plays, ${defs.length} Coverages, ${Object.keys(N).length} Seiten: alles in Ordnung`);
process.exit(bad ? 1 : 0);
