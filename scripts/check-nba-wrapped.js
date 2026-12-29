// ============================================================
//  Prüfung League History + Season Wrapped (9-Cat): node scripts/check-nba-wrapped.js
// ============================================================
//  1. Zahlen: Kategorien je Duell aus den Wochensummen = ESPN-Ergebnis, Spieler-Summe = Wochensumme, Bilanz = Tabelle,
//     Stärke im Schnitt genau 4,5, Glück in Summe 0, direkter Vergleich spiegelbildlich, Endplätze = league.finalPlaces.
//  2. Jeden Reiter in jeder Einstellung und jedes Wrapped (Saison × Team) rendern: kein NaN, undefined oder leerer Titel.
//  Läuft ohne Browser und ohne Netz.
// ============================================================
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..'), rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
let bad = 0; const fail = m => { bad++; if (bad < 40) console.log('  ✗ ' + m); };
const sb = { console, URLSearchParams, setTimeout, localStorage: { getItem: () => null, setItem() {} }, document: { addEventListener() {}, querySelector: () => null }, addEventListener() {}, location: { hostname: 'x', search: '', hash: '' }, matchMedia: () => ({ matches: false, addEventListener() {} }) };
sb.window = sb; vm.createContext(sb);
const run = f => { try { vm.runInContext(rd(f), sb, { filename: f }); } catch (e) { console.log(`  (Laden) ${f}: ${e.message}`); bad++; } };
['core/names.js', 'core/entries.js', 'core/data.js', 'core/charts.js', 'core/pages.js', 'sports/nba/nba.js', 'sports/nfl/names.js', 'tools/nfl-archive.js', 'tools/nfl-wrapped.js', 'tools/nba-archive.js', 'tools/nba-wrapped.js', 'js/leagues.js'].forEach(run);
const M = sb.MFHFB, LEAGUES = vm.runInContext('LEAGUES', sb);

(async () => {
  for (const league of LEAGUES.filter(l => l.sport === 'nba' && l.historyArchive)) {
    const ev = f => (fs.existsSync(path.join(ROOT, f)) ? M.data._evaluate(rd(f), f) : {}), file = n => ev(`leagues/${league.key}/data/${n}.js`);
    const data = Object.assign({}, file('teams-rosters'), file('rosters-live'), file('rankings'), file('history-archive'), file('trade-history'), file('history-trades'), file('history-lineups'), ev('sports/nba/data/aliases.js'));
    M.data.load = () => Promise.resolve(data); M.nba.init(data);
    const AR = M.nbaArchive, m = AR.model({ data }), V = AR.values(m, data.HISTORY_LINEUPS);
    m.years.forEach((y, yi) => {
      const Y = m.seasons[y], S = Y.S; let n = 0, off = 0;
      Y.teams.forEach(t => {
        t.games.forEach(g => {
          n++; const s = AR.CATS.map((_, i) => AR.beats(g.mine, g.theirs, i)), w = s.filter(x => x === 1).length, l = s.filter(x => x === 0).length;
          if (w !== g.cw || l !== g.cl) { off++; if (off <= 4) console.log(`    ${y} W${g.w} ${t.name}: gerechnet ${w}-${l}, ESPN ${g.cw}-${g.cl}`); }
          const r = V[y].W[g.w][t.tid].reduce((a, p) => a.map((x, i) => x + p.r[i]), Array(12).fill(0));
          if (r.some((x, i) => i && Math.abs(x - g.sums[i]) > 15)) fail(`${y} W${g.w} ${t.name}: Spielersumme ${r} statt ${g.sums}`);
        });
        if (['w', 'l', 't'].some(k => t.rec[k] !== t.s[k])) fail(`${y} ${t.name}: Bilanz ${t.rec.w}-${t.rec.l}-${t.rec.t}, Tabelle ${t.s.w}-${t.s.l}-${t.s.t}`);
      });
      if (off > 4) fail(`${y}: ${off} von ${n} Ergebnissen weichen ab`);
      Object.entries(Y.weeks).forEach(([w, l]) => { const a = l.reduce((s, g) => s + g.x, 0) / l.length; if (Math.abs(a - 4.5) > 1e-9) fail(`${y} W${w}: Stärke im Schnitt ${a}`); });
      const luck = Y.teams.reduce((a, t) => a + t.luck, 0); if (Math.abs(luck) > 0.01) fail(`${y}: Glück in Summe ${luck}`);
      if (!Y.live) { if (!Y.teams.some(t => t.final === 1)) fail(`${y}: kein Meister`); const FP = league.finalPlaces; if (FP) Y.teams.forEach(t => { const p = (FP[t.f.id] || [])[yi]; if (p != null && p !== t.final) fail(`${y} ${t.name}: Endplatz ${t.final}, bestätigt ${p}`); }); }
      const W = M.nbaWrapped.season(m, V, y); if (new Set(Object.values(W.awards).map(a => a.name)).size !== Y.n) fail(`${y}: Jahrbuch-Titel doppelt`);
      const top = Y.teams.flatMap(t => t.players).sort((a, b) => b.v - a.v).slice(0, 5);
      console.log(`  ${y}: ${n} Teamwochen, ${W.trades.length} Trades, Meister ${(Y.teams.find(t => t.final === 1) || { name: 'offen' }).name}, MVPs ${top.map(p => `${p.name} ${p.v.toFixed(1)}`).join(', ')}`);
    });
    const vs = {}; m.list.forEach(f => { vs[f.id] = Object.fromEntries(M.nbaWrapped.versus(m, f, 9999).list.map(r => [r.f.id, r])); });
    m.list.forEach(f => Object.values(vs[f.id]).forEach(r => { const q = vs[r.f.id][f.id]; if (q.w !== r.l || q.t !== r.t || q.c.w !== r.c.l) fail(`H2H ${f.label}/${r.f.label} nicht spiegelbildlich`); }));
    m.years.forEach(y => { const h = m.seasons[y].hand || []; if (!h.length) return; const T = AR.trades(m.seasons[y]); console.log(`  ${y}: ${h.length} Trades von Hand, ${T.filter(t => t.pk && !t.hand).length} davon bei ESPN gefunden, ${T.filter(t => t.hand).length} ergänzt`); h.forEach(x => x.s.forEach(q => { if (q.ids.length !== q.pl.length) console.log(`    Spieler nicht im Archiv: ${q.pl.join(', ')}`); })); });
    let views = 0;
    const view = async (name, params, hist) => {
      const ctx = { data, league, params, store: { getJSON: k => (k === 'history' ? hist : {}), setJSON() {} }, ui: M.ui, href: () => '#' };
      try { const h = await AR.render(ctx); views++; const x = h.match(/NaN|undefined|Infinity|\[object|null/); if (x) fail(`${name}: „${x[0]}“ in ${h.slice(Math.max(0, x.index - 120), x.index + 30).replace(/\s+/g, ' ')}`); if (/Spieler \d{3,}/.test(h)) fail(`${name}: Spieler ohne Namen (${h.match(/Spieler \d{3,}/)[0]})`); if (params[0] === 'wrapped' && !h.includes(`data-wrt="${params[2]}" aria-pressed="true"`)) fail(`${name}: falsches Team gewählt`); } catch (e) { fail(`${name}: ${e.stack.split('\n').slice(0, 3).join(' ')}`); }
    };
    for (const t of AR.TABS.filter(t => t.id !== 'wrapped')) for (const y of ['alle', ...m.years]) await view(`${t.id} ${y}`, [t.id], { pfY: y, wiY: y, drY: y, mvY: y, bkY: y, h2hPo: y === 'alle' ? '1' : '0', ov: y === 'alle' ? 'seed' : 'final', wiC: AR.CATS[m.years.indexOf(y) + 1] });
    for (const y of m.years) for (const t of m.seasons[y].teams) await view(`wrapped ${y} ${t.name}`, ['wrapped', AR.keyOfYear(y), String(t.f.id)], {});
    for (const f of m.list) await view(`wrapped alle ${f.label}`, ['wrapped', 'alle', String(f.id)], {});
    console.log(`${league.key}: ${views} Ansichten gerendert`);
  }
  console.log(bad ? `${bad} Fehler` : 'Alles in Ordnung'); process.exit(bad ? 1 : 0);
})();
