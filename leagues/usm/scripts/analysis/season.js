#!/usr/bin/env node
// US-Manager — Saison-Rechner (24.12.2026): beste Tauschfolge bis Saisonende
//   node leagues/usm/scripts/analysis/season.js                      beste Folge + die besten ersten Tausche (je mit bester Fortsetzung)
//   node … season.js "Terrence Shannon Jr.>Toumani Camara" …         bestimmte erste Schritte vergleichen ("A>B + C>D" = zwei Trades)
//   FREE=2 (Weihnachts-Trade) · LAM=80 FP je Mio · BEAM=120 Suchbreite · FIX='{"Name":15}' eigene FP/G · TOP=20 Zeilen
// Annahmen: je Sonntag 1 Gratis-Trade zu alten Preisen (vor 22:00, wirkt sofort), Zusatz-Trades 1,5 Mio bis 14.03., All-Star-Trade
// am 14.02. Preise folgen Saisonschnitt + Projection (Formel + Transfer-Rest). Punkte = FP/G × Spiele × Verfügbarkeit.
// Lehren vom 24.12.: Die Spitze der Liste liegt immer eng beieinander (±50 FP sind Rauschen) → dann den Weg mit mehr
// sicheren Punkten und mehr Einsätzen nehmen. Zusatz-Trades für 1,5 Mio lohnen sich nur bei großen Sprüngen.
const fs = require('fs'), vm = require('vm'), ROOT = require('path').resolve(__dirname, '../../../..') + '/';
const ctx = { console, MFHFB: { ui: { esc: s => s }, pages: { register() {} } } }; ctx.window = ctx; vm.createContext(ctx);
const load = (f, ...names) => vm.runInContext(fs.readFileSync(ROOT + f, 'utf8') + ';globalThis.__d=globalThis.__d||{};' + names.map(n => `try{__d.${n}=${n}}catch(e){}`).join(';'), ctx, { filename: f });
load('core/names.js'); load('sports/nba/nba.js'); load('sports/nba/data/aliases.js', 'NAME_FIRST_ALIASES', 'NAME_AUTO_ALIASES');
for (const [f, n] of [['usm-base', 'USM_BASE'], ['usm-snapshots', 'USM_SNAPSHOTS'], ['usm-schedule', 'USM_SCHEDULE'], ['usm-live', 'USM_LIVE'], ['usm-roles', 'USM_ROLES']]) load(`leagues/usm/data/${f}.js`, n);
for (const [f, n] of [['live-projections', 'LIVE_PROJECTIONS'], ['projections-consensus', 'PROJECTIONS_CONSENSUS'], ['injuries', 'NBA_INJURIES'], ['livescores-boxscores', 'LIVESCORES_BOXSCORES']]) load(`sports/nba/data/${f}.js`, n);
load('tools/usm.js');
const d = ctx.__d, W = ctx.MFHFB.usm.buildPool(d, { get: k => k === 'horizon' ? 'game' : null, getJSON: (k, x) => x });

const env = process.env, LAM0 = +(env.LAM || 80), BEAM = +(env.BEAM || 120), FREE = +(env.FREE || 1), TOP = +(env.TOP || 20), FIX = JSON.parse(env.FIX || '{}'), TH = 0.6;
const DAY = 864e5, NOW = Date.now(), END = Date.parse('2027-04-12T12:00Z'), SUN0 = +W.upd + 10 * 36e5;
const NW = Math.max(1, Math.floor((END - SUN0) / (7 * DAY))), SUN = Array.from({ length: NW + 1 }, (_, k) => SUN0 + k * 7 * DAY);
const f = x => Math.max(0.5, -1.024 + 0.3247 * x + 0.001717 * x * x, -0.174 + 0.214 * x);
const games = {};
for (const g of d.USM_SCHEDULE.games) { const [t, a, h] = g.split(' '), x = Date.UTC(+t.slice(0, 4), +t.slice(4, 6) - 1, +t.slice(6, 8), +t.slice(8, 10), +t.slice(10, 12)); (games[a] = games[a] || []).push(x); (games[h] = games[h] || []).push(x); }
const INJ = new Map(Object.entries(d.NBA_INJURIES.players).map(([n, v]) => [ctx.MFHFB.nba.key(n), v]));
const CONS = new Map(Object.entries(d.PROJECTIONS_CONSENSUS).map(([n, v]) => [ctx.MFHFB.nba.key(n), v]));
const mineN = new Set(d.USM_LIVE.players.map(p => p.name)), CASH0 = d.USM_LIVE.team.budget;

// ---------- Spieler: Punkte je Woche und Preis je Sonntag ----------
const all = W.players.filter(p => p.team !== 'Free Agents' && p.gp > 0).map(p => {
  const k = ctx.MFHFB.nba.key(p.short), i = INJ.get(k), C = CONS.get(k), tg = games[p.abbr] || [], seen = tg.filter(t => t < NOW).length;
  const ofs = i && (i[5] || i[2] === 'OFS'), back = i && i[3] ? Date.parse(i[3] + 'T12:00Z') : i ? NOW + 14 * DAY : 0, gtd = i && (/day-to-day|questionable/i.test(i[1]) || i[2] === 'GTD');
  const c = FIX[p.short] ?? (p.fpg > 0 ? p.fpg : p.fpgAct), pri = C && C.g ? Math.max(0.55, Math.min(0.97, C.g / 82)) : 0.85;
  const av = 0.6 * Math.max(0.5, Math.min(0.97, (pri * 30 + Math.min(p.gp, seen)) / (30 + seen))) + 0.4 * 0.88;
  const cnt = (a, b) => ofs ? 0 : tg.filter(t => t >= a && t < b).reduce((s, t) => s + (back && t < back ? (gtd ? 0.5 : 0) : t < NOW + 10 * DAY ? 0.95 : av), 0);
  const V = SUN.map((s, j) => cnt(s, j < NW ? SUN[j + 1] : END) * c), F = V.slice(); for (let j = NW - 1; j >= 0; j--) F[j] += F[j + 1]; F.push(0);
  const pr = [p.sal, p.next]; let g = p.gp, s = p.fpgAct * p.gp, last = NOW;
  for (let j = 0; j <= NW; j++) { const cut = SUN[j] - 11 * 36e5, n = cnt(last, cut); g += n; s += n * c; last = Math.max(last, cut); if (j) pr.push(g >= 6 ? Math.max(0.5, f(s / g) + (p.carry || 0)) : pr[pr.length - 1]); }
  return { n: p.short, pos: p.pos, t: p.abbr, mine: mineN.has(p.name), ofs, gp: p.gp, act: p.fpgAct, c, av, V, F, pr, inj: i ? `${i[2]} ${i[3] ? i[3].slice(5) : ''} ${i[4]}` : '' };
});
const mine = all.filter(p => p.mine), keep = new Set(mine);
for (const k of [0, 1, 3, 6, 10].filter(k => k < NW)) for (const pos of ['G', 'F', 'C']) for (let lo = 2; lo < 24; lo++)
  all.filter(p => !p.mine && !p.ofs && p.gp >= 5 && p.pos === pos && p.c >= 11 && p.pr[k] >= lo && p.pr[k] < lo + 1.2)
    .sort((a, b) => (b.F[k] + 60 * (b.pr[k + 1] - b.pr[k]) - 55 * b.pr[k]) - (a.F[k] + 60 * (a.pr[k + 1] - a.pr[k]) - 55 * a.pr[k])).slice(0, 5).forEach(p => keep.add(p));
const U = [...keep], N = U.length, PO = U.map(p => 'GFC'.indexOf(p.pos)), lam = k => LAM0 * (NW - k) / NW;
const pot = U.map(p => p.pr.map((x, k) => p.pr[Math.min(p.pr.length - 1, k + 4)] - x));
const ix = n => { const i = U.findIndex(p => p.n === n); if (i >= 0) return i; throw new Error(`Spieler nicht gefunden: ${n}`); };
const posOK = r => { const c = [0, 0, 0]; r.forEach(i => c[PO[i]]++); return c[0] >= 5 && c[1] >= 5 && c[2] >= 2; };

// ---------- Suche (Beam) ab Woche k0 ----------
function run(init, k0) {
  let beam = [init];
  for (let k = k0; k < NW; k++) {
    const free = k === 0 ? FREE : new Date(SUN[k]).toISOString().slice(0, 10) === '2027-02-14' ? 2 : 1, max = free + (SUN[k] < Date.parse('2027-03-15') ? 1 : 0);
    let cur = beam.map(s => { let v = s.fp + lam(k) * s.cash; for (const i of s.r) v += U[i].F[k] + lam(k) * (U[i].pr[k + 1] - U[i].pr[k]) + TH * lam(k) * pot[i][k + 1]; return { ...s, sc: v, step: [] }; }), pool = cur.slice();
    for (let j = 0; j < max; j++) {
      const pay = j >= free ? 1.5 : 0, nx = [];
      for (const s of cur) {
        if (pay && s.cash < 1.5) continue;
        const c = [0, 0, 0], inR = new Uint8Array(N); for (const i of s.r) { c[PO[i]]++; inR[i] = 1; }
        for (const o of s.r) for (let i = 0; i < N; i++) {
          if (inR[i] || (PO[i] !== PO[o] && c[PO[o]] - 1 < (PO[o] === 2 ? 2 : 5))) continue;
          const cash = s.cash - pay + U[o].pr[k] - U[i].pr[k]; if (cash < 0.02) continue;
          nx.push([s.sc + U[i].F[k] - U[o].F[k] + TH * lam(k) * (pot[i][k + 1] - pot[o][k + 1]) + lam(k) * (cash - s.cash + (U[i].pr[k + 1] - U[i].pr[k]) - (U[o].pr[k + 1] - U[o].pr[k])), s, o, i, cash]);
        }
      }
      nx.sort((a, b) => b[0] - a[0]);
      const seen = new Set(), out = [];
      for (const [sc, s, o, i, cash] of nx) {
        const r = s.r.map(x => x === o ? i : x).sort((a, b) => a - b), key = r.join() + '|' + cash.toFixed(1);
        if (seen.has(key)) continue; seen.add(key);
        out.push({ r, cash, fp: s.fp, log: s.log, sc, step: [...s.step, `${pay ? '€ ' : ''}${U[o].n} → ${U[i].n}`] });
        if (out.length >= BEAM * 2) break;
      }
      cur = out; pool = pool.concat(out);
    }
    pool.sort((a, b) => b.sc - a.sc);
    const seen = new Set(); beam = [];
    for (const s of pool) { const key = s.r.slice().sort((a, b) => a - b).join() + '|' + s.cash.toFixed(1); if (seen.has(key)) continue; seen.add(key); beam.push({ r: s.r, cash: s.cash, fp: s.fp + s.r.reduce((a, i) => a + U[i].V[k], 0), log: [...s.log, s.step.join(' + ') || '–'] }); if (beam.length >= BEAM) break; }
  }
  beam.forEach(s => { for (const i of s.r) s.fp += U[i].V[NW]; });
  return beam.sort((a, b) => b.fp - a.fp)[0];
}
function start(list) { // erste Woche vorgegeben
  let r = mine.map(p => ix(p.n)), cash = CASH0; const log = [];
  for (let t = 0; t < list.length; t++) {
    const [a, b] = list[t].map(ix); if (t >= FREE) cash -= 1.5; if (cash < 0 || !r.includes(a)) return null;
    cash += U[a].pr[0] - U[b].pr[0]; if (cash < 0) return null;
    r = r.map(x => x === a ? b : x); log.push(`${t >= FREE ? '€ ' : ''}${U[a].n} → ${U[b].n}`);
  }
  return posOK(r) ? { r, cash, fp: r.reduce((s, i) => s + U[i].V[0], 0), log: [log.join(' + ') || '–'] } : null;
}

// ---------- Ausgabe ----------
const F = (x, n = 0) => x.toFixed(n), base = mine.reduce((s, p) => s + p.F[0], 0);
console.log(`Sync ${d.USM_LIVE.updated.slice(0, 16)} · Trades ${d.USM_LIVE.team.trades} · Cash ${CASH0} · nächster Sonntag ${new Date(SUN0).toISOString().slice(0, 10)} · ${NW} Sonntage · ohne Trades ${F(base)} FP ab dann`);
const g = mine.reduce((s, p) => s + p.gp, 0), gs = mine.reduce((s, p) => s + (games[p.t] || []).filter(t => t < NOW).length, 0);
console.log(`Einsätze: Kader hat ${F(g / gs * 100, 1)} % seiner möglichen Spiele gemacht · am wenigsten: ${mine.map(p => [p.n, p.gp / (games[p.t] || []).filter(t => t < NOW).length]).sort((a, b) => a[1] - b[1]).slice(0, 5).map(x => `${x[0]} ${F(x[1] * 100)} %`).join(', ')}`);
const args = process.argv.slice(2).map(a => a.split('+').map(t => t.split('>').map(x => x.trim())));
let list = args;
if (!list.length) {
  const b = run({ ...start([]), fp: 0, log: [] }, 0); console.log(`\n== Beste Folge: +${F(b.fp - base)} FP gegenüber keine Trades`); b.log.forEach((l, k) => console.log(new Date(SUN[k]).toISOString().slice(5, 10), l));
  const one = []; for (const o of mine) for (const i of U) { if (i.mine) continue; const s = start([[o.n, i.n]]); if (s) one.push({ o: o.n, i: i.n, q: i.F[0] - o.F[0] + LAM0 * ((i.pr[1] - i.pr[0]) - (o.pr[1] - o.pr[0]) + s.cash - CASH0) }); }
  const c = {}; list = [[], ...one.sort((a, b) => b.q - a.q).filter(x => (c[x.o] = (c[x.o] || 0) + 1) <= 6).slice(0, 40).map(x => [[x.o, x.i]])];
}
console.log('\n== Erste Schritte (Summe bis Saisonende mit bester Fortsetzung | sofortiger Punktgewinn)');
list.map(l => { const s = start(l); if (!s) return { v: -1e9, t: l.map(x => x.join(' → ')).join(' + ') + '  geht nicht (Geld/Position)' }; const b = run(s, 1); return { v: b.fp - base, t: `direkt ${F(s.r.reduce((a, i) => a + U[i].F[0], 0) - base).padStart(4)} · Cash ${F(s.cash, 2)} · ${b.log[0]}   dann ${b.log.slice(1, 4).join(' | ')}` }; })
  .sort((a, b) => b.v - a.v).slice(0, args.length || TOP).forEach(x => console.log(x.v < -1e8 ? '   –' : ('+' + F(x.v)).padStart(6), x.t));
