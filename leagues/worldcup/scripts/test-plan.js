#!/usr/bin/env node
// Prüft den Playoff-Planer (tools/wc-plan.js) mit den echten Daten im Repo, ohne Browser.
// Usage: node leagues/worldcup/scripts/test-plan.js [ISO-Zeitpunkt]
const fs = require('fs'), path = require('path');
const R = path.resolve(__dirname, '../../..');
const X = require(path.join(R, 'tools/wc-plan.js')), { keyOf } = require(path.join(R, 'sports/nba/scripts/lib/names'));
const load = (f, n) => new Function(fs.readFileSync(path.join(R, f), 'utf8') + `\nreturn ${n};`)();
const W = 'leagues/worldcup/data/', CANON = { NOP: 'NOR', NO: 'NOR', PHX: 'PHO', WSH: 'WAS', GS: 'GSW', SA: 'SAS', NY: 'NYK', UTAH: 'UTA', BRK: 'BKN' };
const data = {
  ROSTERS_LIVE: load(W + 'rosters-live.js', 'ROSTERS_LIVE'), WC_PLAYER_POOL: load(W + 'player-pool.js', 'WC_PLAYER_POOL'), WC_SCHEDULE: load(W + 'fantasy-schedule.js', 'WC_SCHEDULE'),
  WEEK_STATS: load(W + 'week-stats.js', 'WEEK_STATS'), WC_MOVES: load(W + 'moves.js', 'WC_MOVES'), USM_SCHEDULE: load('leagues/usm/data/usm-schedule.js', 'USM_SCHEDULE'),
  LIVE_PROJECTIONS: load('sports/nba/data/live-projections.js', 'LIVE_PROJECTIONS'), NBA_INJURIES: load('sports/nba/data/injuries.js', 'NBA_INJURIES'),
};
const M = X.model({ data, key: keyOf, canon: a => CANON[String(a).toUpperCase()] || String(a).toUpperCase(), now: process.argv[2] ? Date.parse(process.argv[2]) : Date.now() });
let bad = 0; const ok = (c, t) => { if (!c) { bad++; console.log('✗', t); } };
const owned = new Set(Object.values(data.ROSTERS_LIVE).flat().map(p => p.fx));
ok(M.free.every(p => !owned.has(p.id)), 'freier Spieler steht in einem Kader');
ok(data.WC_PLAYER_POOL.every(p => (p[5] === 'T') === owned.has(p[0])), 'Pool-Status passt nicht zu den Kadern');
const top = load(W + 'rosters-live.js', 'TEAM_RECORDS_LIVE').standings.slice(0, 8).map(s => s.id).filter(i => i !== 1);
const open = M.P.filter(p => p.end > M.today), value = X.playoffValue(M, 1, top, open.filter(p => p.n > data.WC_SCHEDULE.lastRegular));
const order = [...value].sort((a, b) => a[1].loss - b[1].loss).map(x => x[0]);
open.forEach(per => {
  const m = per.matchups.find(x => x.includes(1)), opps = m ? [m[0] === 1 ? m[1] : m[0]] : top, used = M.usedAdds(1, per), adds = Math.max(0, X.ADDS - used);
  const r = X.plan(M, { me: 1, per, opps, adds, value }), p = Object.values(r.R.cats);
  ok(p.every(x => x >= 0 && x <= 1) && r.R.win >= 0 && r.R.win <= 1, `W${per.n}: Chance außerhalb 0–1`);
  ok(r.A.gp > 15 && r.A.gp < 75, `W${per.n}: ${r.A.gp} Einsätze`);
  ok(r.seq.length <= adds && new Set(r.seq.map(s => s.p)).size === r.seq.length, `W${per.n}: Folge ungültig`);
  ok(r.seq.every(s => M.gameOn(s.p, s.d) && s.d >= r.first), `W${per.n}: Add an einem Tag ohne Spiel oder in der Vergangenheit`);
  ok(!r.slot || order.indexOf(r.slot.id) < 5, `W${per.n}: will ${r.slot && r.slot.name} droppen, obwohl er in den Playoffs wichtig ist`);
  ok(!r.seqT || r.seqT.sum > -0.001, `W${per.n}: Folge schadet`);
  console.log(`W${per.n} gegen ${opps.join('/')}: ${(100 * r.R.win).toFixed(0)} % · ${r.R.sum.toFixed(1)} Kat. · ${r.A.gp.toFixed(0)} Einsätze · ${used} Adds genutzt · ${r.slot ? r.slot.name : '–'} → ${r.seq.map(s => `${s.d.slice(5)} ${s.p.name}`).join(' → ') || 'nichts'}${r.seqT ? ` (${r.seqT.sum.toFixed(2)} Kat., ${(100 * r.seqT.win).toFixed(0)} %)` : ''}`);
});
console.log(bad ? `${bad} Fehler` : '✓ alles in Ordnung');
process.exitCode = bad ? 1 : 0;
