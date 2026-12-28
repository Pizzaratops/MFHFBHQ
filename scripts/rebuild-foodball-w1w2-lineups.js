// Einmal-Skript (28.12.2026): Startaufstellungen W1/W2 2026 (Foodball) für das Season Wrapped.
// ESPN kennt beide Wochen seit dem Draft-Reset vom 23.09. nicht mehr. Bekannt sind: Kader (Draft + Adds/Drops,
// siehe rebuild-foodball-w1w2-maxpf.js), Punkte je Spieler, Punkte je Position und die offizielle Teamsumme.
// Gesucht ist je Team die gültige Aufstellung, die alle Summen trifft; bei mehreren zählt die mit den meisten
// Spielern aus dem damaligen Snapshot. Ergebnis: leagues/bwp/data/frozen-lineups-2026.js
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), DATA = path.join(ROOT, 'leagues/bwp/data');
const ev = (f, n) => new Function(`${fs.readFileSync(path.join(DATA, f), 'utf8')};return ${n};`)();
const F = ev('frozen-weeks-2026.js', 'FROZEN_WEEKS_2026'), P = F.playerWeeklyPoints;
const DR = ev('draft2026.js', 'DRAFT_RESULTS_2026'), TEAMS = ev('teams.js', 'LEAGUE_TEAMS'), SNAP = ev('matchup-snapshots.js', 'MATCHUP_SNAPSHOTS')[2026];
const norm = s => String(s || '').toLowerCase().replace(/[^a-z0-9]/g, '');
const POS = { QB: 1, RB: 2, WR: 3, TE: 4, K: 5, DST: 16, 'D/ST': 16, DEF: 16 };

// Adds/Drops aus dem Max-PF-Skript übernehmen (dort von Hand aus der Recent Activity abgeschrieben)
const src = fs.readFileSync(path.join(__dirname, 'rebuild-foodball-w1w2-maxpf.js'), 'utf8');
const grab = n => new Function(`return ${src.match(new RegExp(`const ${n}=([\\s\\S]*?);\\n`))[1]};`)();
const T = grab('T'), E = { 1: grab('E1'), 2: grab('E2') };

// ESPN-IDs aus den gesicherten Rohdaten
const ids = {};
const add = e => { const p = (e.playerPoolEntry || {}).player; if (p) ids[norm(p.fullName)] = [e.playerId, p.defaultPositionId, p.proTeamId, p.fullName]; };
const PROBE = path.join(ROOT, '_probe');
fs.readdirSync(PROBE).filter(f => /^espn-91260355-(2026|2025)(-box.*)?\.json$/.test(f)).forEach(f => {
  const d = JSON.parse(fs.readFileSync(path.join(PROBE, f), 'utf8'));
  (d.teams || []).forEach(t => ((t.roster || {}).entries || []).forEach(add));
  (d.schedule || []).forEach(m => [m.home, m.away].forEach(s => s && ['rosterForCurrentScoringPeriod', 'rosterForMatchupPeriod'].forEach(k => ((s[k] || {}).entries || []).forEach(add))));
});
const A = ev('history-archive.js', 'HISTORY_ARCHIVE');
Object.values(A.seasons).forEach(S => Object.entries(S.players).forEach(([id, p]) => { if (!ids[norm(p[0])]) ids[norm(p[0])] = [Number(id), p[1], p[2], p[0]]; }));

const roster = {}; TEAMS.forEach(t => { roster[t.id] = new Map(); });
const byName = Object.fromEntries(TEAMS.map(t => [norm(t.name), t.id]));
Object.values(DR).flat().filter(Boolean).forEach(p => { if (byName[norm(p.team)]) roster[byName[norm(p.team)]].set(p.name, p.pos); });

function* pick(a, k, from = 0) { if (!k) { yield []; return; } for (let i = from; i <= a.length - k; i++) for (const r of pick(a, k - 1, i + 1)) yield [a[i], ...r]; }
const sum = a => a.reduce((s, p) => s + p.pts, 0);
const out = { season: 2026, players: {}, draft: [], weeks: {}, moves: { 1: [], 2: [] } };
let open = 0;
for (const w of [1, 2]) {
  const moved = {};
  E[w].forEach(([t, op, n, pos]) => { const r = roster[T[t]]; if (op === '+') r.set(n, pos); else r.delete(n); (moved[T[t]] = moved[T[t]] || []).push([op, n]); });
  const idOf = n => { const x = ids[norm(n)]; if (!x) { console.log('ohne ESPN-ID:', n); return null; } out.players[x[0]] = [x[3], x[1], x[2]]; return x[0]; };
  Object.entries(moved).forEach(([t, l]) => l.forEach(([op, n]) => { const id = idOf(n); if (id != null) out.moves[w].push([t, op === '+' ? 'ADD' : 'DROP', id]); }));
  out.weeks[w] = {};
  TEAMS.forEach(t => {
    const pool = [...roster[t.id]].map(([n, pos]) => ({ n, pos: POS[(P[n] || {}).pos || pos], pts: ((P[n] || {}).weeklyPoints || {})[w] || 0 }));
    const total = F.scores[w].find(x => x.teamId === t.id).points, pp = F.positionPoints[w][t.id];
    const snap = new Set(((SNAP[w][t.id] || {}).starters || []).map(s => norm(s.name)));
    const by = p => pool.filter(x => x.pos === p);
    const fit = (a, target) => Math.abs(sum(a) - target) <= 0.051 * Math.max(1, a.length) + 1e-6;
    // Ein Slot darf leer oder mit einem Spieler ohne Einsatz besetzt sein: der steht dann mit 0 Punkten da
    const sets = (p, ks, target) => ks.flatMap(k => [...pick(by(p), k)]).filter(a => fit(a, target));
    const cand = [];
    const Q = sets(1, [1, 0], pp.qbPts), R = sets(2, [3, 2, 1], pp.rbPts), W = sets(3, [3, 2, 1], pp.wrPts), TE = sets(4, [2, 1, 0], pp.tePts), KD = [...pick(by(5), 1), []].flatMap(k => [...pick(by(16), 1), []].map(d => [...k, ...d]));
    const rest = total - pp.qbPts - pp.rbPts - pp.wrPts - pp.tePts;
    const KD2 = KD.filter(a => fit(a, rest));
    Q.forEach(q => R.forEach(r => W.forEach(x => TE.forEach(te => { if (Math.max(0, r.length - 2) + Math.max(0, x.length - 2) + Math.max(0, te.length - 1) > 1) return; KD2.forEach(kd => cand.push([...q, ...r, ...x, ...te, ...kd])); }))));
    const score = a => a.length * 100 + a.filter(p => snap.has(norm(p.n))).length;
    cand.sort((a, b) => score(b) - score(a));
    const best = cand[0];
    if (!best) { open++; console.log(`W${w} ${t.name}: KEINE Lösung (${total}, ${JSON.stringify(pp)}, Rest ${rest.toFixed(2)}) Q${Q.length} R${R.length} W${W.length} T${TE.length} KD${KD2.length}`); return; }
    const ties = cand.filter(a => score(a) === score(best));
    const scoring = a => a.filter(p => p.pts > 0).map(p => p.n).sort().join();
    const amb = new Set(ties.map(scoring)).size;
    console.log(`W${w} ${t.name}: ${best.length} Starter, Δ ${(total - sum(best)).toFixed(2)}, Snapshot ${best.filter(p => snap.has(norm(p.n))).length}, Varianten mit anderen Punkten: ${amb - 1}`);
    const f = l => l.flatMap(p => { const id = idOf(p.n); return id == null ? [] : [id, p.pts]; });
    out.weeks[w][t.id] = [f(best), f(pool.filter(p => !best.includes(p)))];
  });
}
// Der echte Draft vom 02.09. (ESPN hat nach dem Reset nur noch die nachgebauten Kader als „Picks“)
const keep = new Set(ev('draft2026.js', 'DRAFT_2026_TEAMS').flatMap(t => (t.keepers || []).map(k => norm(k.name || k))));
Object.entries(DR).forEach(([rd, list]) => list.forEach((p, i) => {
  if (!p) return;
  const x = ids[norm(p.name)]; if (!x) { console.log('Draft ohne ESPN-ID:', p.name); return; }
  out.players[x[0]] = [x[3], x[1], x[2]];
  out.draft.push([(rd - 1) * 12 + i + 1, Number(rd), byName[norm(p.team)], x[0], keep.has(norm(p.name)) ? 1 : 0]);
}));
console.log('Draft', out.draft.length, 'Keeper', out.draft.filter(p => p[4]).length, 'Keeper in Runde 1–5', out.draft.filter(p => p[4] && p[1] < 6).length, 'ohne Team', out.draft.filter(p => !p[2]).length);
fs.writeFileSync(path.join(DATA, 'frozen-lineups-2026.js'), `// Aufstellungen und Kaderbewegungen W1/W2 2026, rekonstruiert (scripts/rebuild-foodball-w1w2-lineups.js): ESPN hat\n// beide Wochen beim Draft-Reset am 23.09.2026 verloren. weeks[Woche][Team] = [Starter, Bank], je [ESPN-ID, Punkte, …].\n// draft = echter Draft vom 02.09.2026: [Pick, Runde, Team, ESPN-ID, Keeper].\nconst FROZEN_LINEUPS_2026 = ${JSON.stringify(out)};\n`);
console.log(open ? `${open} Teams offen` : 'alle Aufstellungen gefunden');
