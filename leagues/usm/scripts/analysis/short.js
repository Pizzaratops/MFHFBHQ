#!/usr/bin/env node
// US-Manager — Kurzfrist-Rechner (25.12.2026): Welche Tausche bringen in den nächsten 1–3 Wochen am meisten?
//   node leagues/usm/scripts/analysis/short.js            beste Tausche für 14 Tage, je Zugang nur der beste Abgang
//   J=1|2|3 Wochen · HEUTE=1 schon heute eintragen · LAMB=70 FP je Mio · TOP=28 Zeilen · RET/FIX wie in season.js
// „FP“ und „Mio“ sind der Unterschied zum abgegebenen Spieler (Punkte im Zeitraum, Preisentwicklung bis dahin).
// Lehre vom 25.12.: Steigende Minuten oder Usage allein sagen fast nichts über die nächsten 14 Tage (106 bzw. 65 Fälle) →
// sicher ist nur der Preissprung am nächsten Sonntag, deshalb vor So 22:00 kaufen.
const fs = require('fs'), vm = require('vm'), ROOT = require('path').resolve(__dirname, '../../../..') + '/';
const ctx = { console, MFHFB: { ui: { esc: s => s }, pages: { register() {} } } }; ctx.window = ctx; vm.createContext(ctx);
const load = (f, ...names) => vm.runInContext(fs.readFileSync(ROOT + f, 'utf8') + ';globalThis.__d=globalThis.__d||{};' + names.map(n => `try{__d.${n}=${n}}catch(e){}`).join(';'), ctx, { filename: f });
load('core/names.js'); load('sports/nba/nba.js'); load('sports/nba/data/aliases.js', 'NAME_FIRST_ALIASES', 'NAME_AUTO_ALIASES');
for (const [f, n] of [['usm-base', 'USM_BASE'], ['usm-snapshots', 'USM_SNAPSHOTS'], ['usm-schedule', 'USM_SCHEDULE'], ['usm-live', 'USM_LIVE'], ['usm-roles', 'USM_ROLES'], ['usm-plan', 'USM_PLAN']]) load(`leagues/usm/data/${f}.js`, n);
for (const [f, n] of [['live-projections', 'LIVE_PROJECTIONS'], ['projections-consensus', 'PROJECTIONS_CONSENSUS'], ['injuries', 'NBA_INJURIES'], ['livescores-boxscores', 'LIVESCORES_BOXSCORES']]) load(`sports/nba/data/${f}.js`, n);
load('tools/usm.js');
const d = ctx.__d, W = ctx.MFHFB.usm.buildPool(d, { get: k => k === 'horizon' ? 'game' : null, getJSON: (k, x) => x });

const env = process.env, LAM0 = +(env.LAM || 80), BEAM = +(env.BEAM || 120), FREE = +(env.FREE || 1), TOP = +(env.TOP || 20), FIX = { ...((d.USM_PLAN || {}).annahmen || {}), ...JSON.parse(env.FIX || '{}') }, TH = 0.6;
const DAY = 864e5, NOW = Date.now(), END = Date.parse('2027-04-12T12:00Z'), SUN0 = +W.upd + 10 * 36e5;
const NW = Math.max(1, Math.floor((END - SUN0) / (7 * DAY))), SUN = Array.from({ length: NW + 1 }, (_, k) => SUN0 + k * 7 * DAY);
const f = x => Math.max(0.5, -1.024 + 0.3247 * x + 0.001717 * x * x, -0.174 + 0.214 * x);
const games = {};
for (const g of d.USM_SCHEDULE.games) { const [t, a, h] = g.split(' '), x = Date.UTC(+t.slice(0, 4), +t.slice(4, 6) - 1, +t.slice(6, 8), +t.slice(8, 10), +t.slice(10, 12)); (games[a] = games[a] || []).push(x); (games[h] = games[h] || []).push(x); }
const INJ = new Map(Object.entries(d.NBA_INJURIES.players).map(([n, v]) => [ctx.MFHFB.nba.key(n), v.slice()]));
for (const [n, dt] of Object.entries(JSON.parse(env.RET || '{}'))) { const k = ctx.MFHFB.nba.key(n), v = INJ.get(k) || ['', 'Out', 'OUT', null, 'eigene Angabe', 0, '']; v[1] = 'Out'; v[2] = 'OUT'; v[3] = dt; INJ.set(k, v); }
// nächstes 22:00 Berlin: ab dann gilt ein heute eingetragener Trade
const T22 = (() => { const p = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Berlin', hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(NOW), h = +p.find(x => x.type === 'hour').value, m = +p.find(x => x.type === 'minute').value; return NOW - NOW % 6e4 + ((22 - h + (h >= 22 ? 24 : 0)) * 60 - m) * 6e4; })();
const CONS = new Map(Object.entries(d.PROJECTIONS_CONSENSUS).map(([n, v]) => [ctx.MFHFB.nba.key(n), v]));
const mineN = new Set(d.USM_LIVE.players.map(p => p.name)), CASH0 = d.USM_LIVE.team.budget;

// ---------- Spieler: Punkte je Woche und Preis je Sonntag ----------
const all = W.players.filter(p => p.team !== 'Free Agents' && p.gp > 0).map(p => {
  const k = ctx.MFHFB.nba.key(p.short), i = INJ.get(k), C = CONS.get(k), tg = games[p.abbr] || [], seen = tg.filter(t => t < NOW).length;
  const ofs = i && (i[5] || i[2] === 'OFS'), back = i && i[3] ? Date.parse(i[3] + 'T12:00Z') : i ? NOW + 14 * DAY : 0, gtd = i && (/day-to-day|questionable/i.test(i[1]) || i[2] === 'GTD');
  const c = FIX[p.short] ?? (p.fpg > 0 ? p.fpg : p.fpgAct), pri = C && C.g ? Math.max(0.55, Math.min(0.97, C.g / 82)) : 0.85;
  const av = 0.6 * Math.max(0.5, Math.min(0.97, (pri * 30 + Math.min(p.gp, seen)) / (30 + seen))) + 0.4 * 0.88;
  const cnt = (a, b) => ofs ? 0 : tg.filter(t => t >= a && t < b).reduce((s, t) => s + (back && t < back ? (gtd ? 0.5 : 0) : t < NOW + 10 * DAY ? 0.95 : av), 0);
  const pre = env.HEUTE === '1' ? cnt(T22, SUN0) * c : 0;
  const V = SUN.map((s, j) => cnt(s, j < NW ? SUN[j + 1] : END) * c), F = V.slice(); for (let j = NW - 1; j >= 0; j--) F[j] += F[j + 1]; F.push(0);
  const pr = [p.sal, p.next]; let g = p.gp, s = p.fpgAct * p.gp, last = NOW;
  for (let j = 0; j <= NW; j++) { const cut = SUN[j] - 11 * 36e5, n = cnt(last, cut); g += n; s += n * c; last = Math.max(last, cut); if (j) pr.push(g >= 6 ? Math.max(0.5, f(s / g) + (p.carry || 0)) : pr[pr.length - 1]); }
  return { n: p.short, pos: p.pos, t: p.abbr, mine: mineN.has(p.name), ofs, gp: p.gp, act: p.fpgAct, c, av, pre, V, F, pr, inj: i ? `${i[2]} ${i[3] ? i[3].slice(5) : ''} ${i[4]}` : '' };
});

const LAMB = +(env.LAMB || 70), J = +(env.J || 2), F1 = (x, k = 1) => x == null || Number.isNaN(x) ? '–' : x.toFixed(k), mine = all.filter(p => p.mine);
const cnt = (a, b, t) => (games[t] || []).filter(x => x >= a && x < b).length, val = p => (env.HEUTE === '1' ? p.pre : 0) + p.V.slice(0, J).reduce((x, y) => x + y, 0);
const C0 = { G: 0, F: 0, C: 0 }; mine.forEach(p => C0[p.pos]++);
// Minuten: Saison gegen die letzten Boxscores (14 Tage)
const mins = new Map(); for (const day of Object.keys(d.LIVESCORES_BOXSCORES.nba).sort()) for (const g of d.LIVESCORES_BOXSCORES.nba[day].games || []) if (g.completed) for (const s of ['away', 'home']) for (const p of g[s].players || []) if (p.min > 0) { const k = ctx.MFHFB.nba.key(p.name); (mins.get(k) || mins.set(k, []).get(k)).push(p.min); }
const pairs = [];
for (const o of mine) for (const i of all) {
  if (i.mine || i.ofs || i.gp < 6 || o.pr[0] + CASH0 - i.pr[0] < 0) continue;
  const c = { ...C0 }; c[o.pos]--; c[i.pos]++; if (c.G < 5 || c.F < 5 || c.C < 2) continue;
  const dF = val(i) - val(o), dM = (i.pr[J] - i.pr[0]) - (o.pr[J] - o.pr[0]); pairs.push({ o, i, dF, dM, q: dF + LAMB * dM });
}
console.log(`Zeitraum: ${J} Woche(n) ab So ${new Date(SUN0).toISOString().slice(0, 10)}, ${env.HEUTE === '1' ? 'heute' : 'am Sonntag'} eingetragen · Wert = FP + ${LAMB} je Mio`);
const seen = new Set();
pairs.sort((a, b) => b.q - a.q).filter(x => !seen.has(x.i.n) && seen.add(x.i.n)).slice(0, +(env.TOP || 28)).forEach(x => {
  const w = W.players.find(p => p.short === x.i.n), l = (mins.get(ctx.MFHFB.nba.key(x.i.n)) || []).slice(-5);
  console.log(`${F1(x.q, 0).padStart(4)}  ${x.o.n} → ${x.i.n}`.padEnd(50), x.i.pos, x.i.t, `FP ${x.dF >= 0 ? '+' : ''}${F1(x.dF, 0)} · Mio ${x.dM >= 0 ? '+' : ''}${F1(x.dM, 2)} | Preis ${x.i.pr.slice(0, 4).map(v => F1(v, 2)).join(' → ')} | Spiele ${SUN.slice(0, J).map((s, k) => cnt(s, SUN[k + 1], x.i.t)).join('+')} | erwartet ${F1(x.i.c)} (Ø ${F1(x.i.act)}) | Min ${F1(w && w.min, 0)}, zuletzt ${l.length ? F1(l.reduce((a, y) => a + y, 0) / l.length, 0) : '–'} ${x.i.inj}`);
});
