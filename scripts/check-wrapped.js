// ============================================================
//  Prüfung Season Wrapped: node scripts/check-wrapped.js
// ============================================================
//  1. Zahlen aus den Rohdaten nachgerechnet (Startelf-Summe = Spielstand, Bilanz = Tabelle, All-Play-Summe,
//     direkter Vergleich spiegelbildlich). 2. Jede Liga × Saison × Team einmal gerendert: kein Fehler,
//     kein NaN, undefined oder leerer Titel. Läuft ohne Browser und ohne Netz.
// ============================================================
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..'), rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
let bad = 0; const fail = m => { bad++; if (bad < 40) console.log('  ✗ ' + m); };

const FILES = ['teams', 'history-archive', 'history-lineups', 'league-history', 'trades', 'trades-auto', 'rosters-live', 'player-stats', 'weekly-scores', 'schedule', 'league-info', 'playoff-scores'];
function loadData(id) {
  const out = {};
  [...FILES.map(f => `leagues/${id}/data/${f}.js`), 'sports/nfl/data/trade-values.js'].forEach(f => {
    if (!fs.existsSync(path.join(ROOT, f))) return;
    const src = rd(f), n = [...src.matchAll(/^const (\w+)\s*=/gm)].map(m => m[1]);
    Object.assign(out, new Function(`${src};return {${n.join(',')}}`)());
  });
  return out;
}

(async () => {
  for (const id of ['bwp', 'dope']) {
    const data = loadData(id), sb = { console, URLSearchParams, setTimeout, localStorage: { getItem: () => null, setItem() {} }, document: { addEventListener() {}, querySelector: () => null }, addEventListener() {} };
    sb.window = sb; vm.createContext(sb);
    sb.MFHFB = { data: { load: () => Promise.resolve(data) }, };
    ['core/names.js', 'core/entries.js', 'core/charts.js', 'core/pages.js', 'sports/nfl/names.js', 'sports/nfl/matchup-engine.js', 'tools/nfl-archive.js', 'tools/nfl-draft.js', 'tools/nfl-trades.js', 'tools/nfl-wrapped.js'].forEach(f => { try { vm.runInContext(rd(f), sb, { filename: f }); } catch (e) { console.log('  (Laden) ' + f + ': ' + e.message); bad++; } });
    const M = sb.MFHFB, m = M.nflArchive.model({ data, ui: M.ui, league: { id } }), W = M.nflWrapped, B = W.base({ data, league: { id } }, m);
    console.log(`${id}: Saisons ${B.years.join(', ')}`);
    B.years.forEach(y => {
      const Y = B.seasons[y], S = Y.S; let sums = 0;
      Y.teams.forEach(t => {
        t.games.forEach(g => { if (!g.lu) return fail(`${y} W${g.w} ${t.f.name}: keine Aufstellung`); sums++; const s = g.lu.start.reduce((a, p) => a + p.pts, 0); if (Math.abs(s - g.pf) > 0.06 && Math.abs(Math.abs(s - g.pf) - 1) > 0.02) fail(`${y} W${g.w} ${t.f.name}: Startelf ${s.toFixed(2)} statt ${g.pf}`); });
        if (t.h2h.w !== t.t.w || t.h2h.l !== t.t.l) fail(`${y} ${t.f.name}: ${t.h2h.w}-${t.h2h.l} gerechnet, Tabelle ${t.t.w}-${t.t.l}`);
        if (t.act > t.opt + 0.01) fail(`${y} ${t.f.name}: mehr Punkte als möglich`);
      });
      const xw = Y.teams.reduce((a, t) => a + t.xw, 0), w = Y.teams.reduce((a, t) => a + t.h2h.w + t.h2h.t / 2, 0);
      if (Math.abs(xw - w) > 0.01) fail(`${y}: erwartete Siege ${xw} gegen echte ${w}`);
      if (new Set(Object.values(Y.awards).map(a => a.name)).size !== Y.n) fail(`${y}: Jahrbuch-Titel doppelt`);
      console.log(`  ${y}: ${sums} Aufstellungen geprüft, ${Y.trades.length} Trades, Meister ${(Y.teams.find(t => t.final === 1) || { f: { name: Y.live ? 'offen' : 'FEHLT' } }).f.name}`);
      if (!Y.live && !Y.teams.some(t => t.final === 1)) fail(`${y}: kein Meister`);
    });
    const ids = [...new Set(B.years.flatMap(y => B.seasons[y].teams.map(t => t.m)))], ly = B.years[B.years.length - 1], V = {}; ids.forEach(i => { V[i] = Object.fromEntries(W.versus(B, i, ly).list.map(r => [r.id, r])); });
    ids.forEach(a => Object.values(V[a]).forEach(r => { const q = V[r.id][a]; if (q.w !== r.l || q.l !== r.w) fail(`H2H ${a}/${r.id} nicht spiegelbildlich`); }));
    let n = 0;
    for (const y of [...B.years, ...(B.years.length > 1 ? ['alle'] : [])]) for (const i of ids) {
      if (y !== 'alle' && !B.seasons[y].teams.some(t => t.m === i)) continue;
      const key = (m.mgr[i] || {}).cur || i, ctx = { data, league: { id }, params: ['wrapped', String(y), key], store: { getJSON: (k, d) => d, setJSON() {} }, ui: M.ui, href: () => '#' };
      try {
        const h = await W.render(ctx, m); n++;
        const txt = h.replace(/<[^>]+>/g, ' '), x = h.match(/NaN|undefined|Infinity|\[object|null/);
        if (x) fail(`${y} ${key}: „${x[0]}“ in ${h.slice(Math.max(0, x.index - 90), x.index + 30).replace(/\s+/g, ' ')}`);
        if (!h.includes(`data-wrt="${key}" aria-pressed="true"`)) fail(`${y} ${key}: falsches Team gewählt`);
        if (/ \? | LEER /.test(txt)) fail(`${y} ${key}: Platzhalter im Text: ${txt.replace(/\s+/g, ' ').match(/.{60}( \? | LEER ).{20}/)}`);
      } catch (e) { fail(`${y} ${key}: ${e.stack.split('\n').slice(0, 3).join(' ')}`); }
    }
    console.log(`  ${n} Ansichten gerendert`);
  }
  console.log(bad ? `${bad} Fehler` : 'Alles in Ordnung'); process.exit(bad ? 1 : 0);
})();
