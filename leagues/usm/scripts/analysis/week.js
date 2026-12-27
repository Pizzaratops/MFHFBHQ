#!/usr/bin/env node
// US-Manager — Wochen-Analyse für die Prüfliste (23.12.2026)
//   node leagues/usm/scripts/analysis/week.js [Zeilen]
//   FIX='{"Terrence Shannon Jr.":13.5}'  Rollen-Korrekturen (FP/G) · LAM=60 FP je Mio · HAVE="Name,Name" Kader übersteuern
// 1) Kader mit erwartetem Gehalt am nächsten Sonntag  2) alle 1:1-Tausche (auch über Positionen)
// 3) beste Folge über drei Sonntage: So 1 zu alten Preisen (Sprung mitnehmen), danach zu neuen Preisen.
// Lehre 23.12.: Trades sind knapper als Geld – immer die Folge ansehen, nicht nur den einzelnen Tausch.
const fs = require('fs'), vm = require('vm'), ROOT = require('path').resolve(__dirname, '../../../..') + '/';
const ctx = { console, MFHFB: { ui: { esc: s => s }, pages: { register() {} } } }; ctx.window = ctx; vm.createContext(ctx);
const load = (f, ...names) => vm.runInContext(fs.readFileSync(ROOT + f, 'utf8') + ';globalThis.__d=globalThis.__d||{};' + names.map(n => `try{__d.${n}=${n}}catch(e){}`).join(';'), ctx, { filename: f });
load('core/names.js'); load('sports/nba/nba.js'); load('sports/nba/data/aliases.js', 'NAME_FIRST_ALIASES', 'NAME_AUTO_ALIASES');
load('leagues/usm/data/usm-base.js', 'USM_BASE'); load('leagues/usm/data/usm-snapshots.js', 'USM_SNAPSHOTS'); load('leagues/usm/data/usm-schedule.js', 'USM_SCHEDULE');
load('leagues/usm/data/usm-live.js', 'USM_LIVE'); load('leagues/usm/data/usm-roles.js', 'USM_ROLES');
load('sports/nba/data/live-projections.js', 'LIVE_PROJECTIONS'); load('sports/nba/data/projections-consensus.js', 'PROJECTIONS_CONSENSUS');
load('sports/nba/data/injuries.js', 'NBA_INJURIES'); load('sports/nba/data/livescores-boxscores.js', 'LIVESCORES_BOXSCORES');
load('tools/usm.js');
const d = ctx.__d, W = ctx.MFHFB.usm.buildPool(d, { get: k => k === 'horizon' ? 'week' : null, getJSON: (k, x) => x });

const DAY = 864e5, END = Date.parse('2027-04-12T12:00Z'), LAM = +(process.env.LAM || 60), N = +(process.argv[2] || 20);
const FIX = JSON.parse(process.env.FIX || '{}'), INJ = d.NBA_INJURIES.players;
const PEND = Date.parse(W.date + 'T00:00Z') < +W.upd - 7.5 * DAY; // Stichtag vorbei → feste neue Gehälter (So 22:00)
const games = {};
for (const g of d.USM_SCHEDULE.games) { const [t, a, h] = g.split(' '), x = Date.UTC(+t.slice(0, 4), +t.slice(4, 6) - 1, +t.slice(6, 8), +t.slice(8, 10), +t.slice(10, 12)); (games[a] = games[a] || []).push(x); (games[h] = games[h] || []).push(x); }
const SUN = [0, 1, 2].map(k => +W.upd + 10 * 36e5 + k * 7 * DAY); // Sonntage 22:00 Berlin (Winter)
const NEAR = SUN[0] + 14 * DAY;                                    // bis hier Verletzungsliste, danach Verfügbarkeit
const mineN = new Set(d.USM_LIVE.players.map(p => p.name)), have = process.env.HAVE ? new Set(process.env.HAVE.split(',').map(s => s.trim())) : null;
const rows = W.players.filter(p => p.team !== 'Free Agents' && p.gp > 0).map(p => {
  const i = INJ[p.short] || INJ[p.short + ' Jr.'] || INJ[p.short.replace(/ Jr\.$/, '')];
  const out = i && (i[5] || i[2] === 'OFS'), back = i && i[3] ? Date.parse(i[3] + 'T12:00Z') : i ? Date.now() + 14 * DAY : 0, gtd = i && (/day-to-day|questionable/i.test(i[1]) || i[2] === 'GTD');
  const proj = FIX[p.short] ?? (p.fpg > 0 ? p.fpg : p.fpgAct), av = Math.min(0.95, (Math.min(0.95, Math.max(0.6, p.av || 0.85)) + 0.9) / 2);
  const cnt = (a, b) => out ? 0 : (games[p.abbr] || []).filter(t => t >= a && t < b).reduce((s, t) => s + (back && t < back ? (gtd ? 0.5 : 0) : 1), 0);
  const val = a => { const m = Math.max(a, NEAR); return cnt(a, m) * 0.95 * proj + cnt(m, END) * av * proj; };
  return { n: p.short, pos: p.pos, t: p.abbr, sal: PEND ? p.nowSal : p.sal, np: p.next, J: p.next - (PEND ? p.nowSal : p.sal), gp: p.gp, act: p.fpgAct, proj, av: p.av, out, late: back > SUN[0] + 10 * DAY, V: SUN.map(val), V0: val(Date.now()), inj: i ? `${i[2]} ${i[3] ? i[3].slice(5) : ''} ${i[4]}` : '', mine: have ? have.has(p.short) : mineN.has(p.name) };
});
const mine = rows.filter(r => r.mine), CASH = d.USM_LIVE.team.budget, F = (x, k = 2) => x.toFixed(k);
const ok = s => { const c = { G: 0, F: 0, C: 0 }; s.forEach(r => c[r.pos]++); return c.G >= 5 && c.F >= 5 && c.C >= 2; };
console.log(`Sync ${d.USM_LIVE.updated} · Trades ${d.USM_LIVE.team.trades} · Cash ${CASH} · Snapshot ${W.date} · Boxscores bis ${W.boxLast} · nächster Stichtag ${W.upd.toISOString()}`);
console.log('\n== Kader (sortiert nach Rest-FP)');
mine.slice().sort((a, b) => a.V[0] - b.V[0]).forEach(r => console.log(r.pos, r.n.padEnd(22), r.t, F(r.sal).padStart(5), '→', F(r.np).padStart(5), (r.J >= 0 ? '+' : '') + F(r.J), '| real', F(r.act, 1), 'proj', F(r.proj, 1), 'av', F(r.av), '| Rest', F(r.V[0], 0).padStart(4), r.inj));
console.log('Teamwert', F(mine.reduce((s, r) => s + r.sal, 0)), '→', F(mine.reduce((s, r) => s + r.np, 0)));

const pool = rows.filter(r => !r.mine && r.proj >= 11 && r.gp >= 5 && !r.out && !r.late), one = [];
for (const o of mine) for (const i of pool) {
  const c = CASH + o.sal - i.sal; if (c < 0 || !ok(mine.filter(r => r !== o).concat(i))) continue;
  one.push({ o, i, c, fp: i.V[0] - o.V[0], J: i.J - o.J, s: i.V[0] - o.V[0] + LAM * (i.J - o.J + o.sal - i.sal) });
}
console.log(`\n== 1:1 am nächsten Sonntag vor 22:00 (Bewertung = FP + ${LAM}·(Sprung + Cash))`);
const seen = {}; one.sort((a, b) => b.s - a.s).filter(t => (seen[t.i.n] = (seen[t.i.n] || 0) + 1) <= 2).slice(0, N).forEach(t => console.log(F(t.s, 0).padStart(4), '| FP', F(t.fp, 0).padStart(4), 'Sprung', F(t.J).padStart(5), 'Cash', F(t.c), '|', t.o.n, '→', t.i.n, t.i.t, t.i.pos, `proj ${F(t.i.proj, 1)} real ${F(t.i.act, 1)}`, t.i.inj));

let beam = [{ ros: mine, cash: CASH, fp: 0, log: [] }];
for (let k = 0; k < 3; k++) {
  const nx = [];
  for (const s of beam) {
    nx.push({ ...s, log: [...s.log, '–'] });
    for (const o of s.ros) for (const i of pool) {
      if (s.ros.includes(i)) continue;
      const c = s.cash + (k ? o.np - i.np : o.sal - i.sal); if (c < 0.02) continue;
      const ros = s.ros.filter(r => r !== o).concat(i); if (!ok(ros)) continue;
      nx.push({ ros, cash: c, fp: s.fp + i.V[k] - o.V[k], log: [...s.log, `${o.n} → ${i.n}`] });
    }
  }
  nx.sort((a, b) => (b.fp + 1.1 * LAM * b.cash) - (a.fp + 1.1 * LAM * a.cash));
  const dup = new Set(), first = {}; beam = [];
  for (const s of nx) { const key = s.ros.map(r => r.n).sort().join(); if (dup.has(key)) continue; dup.add(key); first[s.log[0]] = (first[s.log[0]] || 0) + 1; if (first[s.log[0]] > 25) continue; beam.push(s); if (beam.length >= 1200) break; }
}
console.log('\n== Beste Folge über drei Sonntage je erstem Tausch'); const f1 = new Set();
beam.sort((a, b) => (b.fp + LAM * b.cash) - (a.fp + LAM * a.cash)).filter(s => !f1.has(s.log[0]) && f1.add(s.log[0])).slice(0, Math.min(N, 14)).forEach(s => console.log('FP', F(s.fp, 0).padStart(4), 'Cash', F(s.cash), '|', s.log.join('  |  ')));
