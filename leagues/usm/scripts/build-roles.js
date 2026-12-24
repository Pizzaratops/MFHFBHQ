#!/usr/bin/env node
// Rollen-Abhängigkeiten und Foul-Quoten für den US-Manager.
//
// 1) Rollen: Welche Spieler punkten gerade nur deshalb so viel (oder so wenig), weil ein Mitspieler fehlt bzw.
//    gerade zurückgekommen ist? Split nach echter Anwesenheit: Spiele MIT und OHNE den Mitspieler (nur gemeinsame
//    Zeit im selben Team). Bis 24.12.2026 zählte das Meldedatum der ESPN-Liste als Ausfall-Beginn – das springt bei
//    jeder Statusänderung nach vorn, deshalb fehlten u. a. Suggs (ohne Wagner/Banchero) und Rollins (ohne Jaquez/Herro).
//    - kind 'out'  = Mitspieler steht auf der Verletzungsliste (Out) und fehlte im letzten Teamspiel
//    - kind 'back' = Mitspieler fehlte in ≥ 3 der letzten 9 Teamspiele und hat zuletzt wieder gespielt
//    Markiert wird, wenn sich FP/G um ≥ 5 und Minuten um ≥ 4 unterscheiden (je ≥ 3 Spiele pro Seite, Spieler ab 9 FP/G).
//    Wichtig für die Deutung (Test 24.12.2026: 1.113 Fälle aus 14 Spielzeiten + 100 Paare dieser Saison): Nach der
//    Rückkehr landen Spieler im Schnitt beim Saisonschnitt bzw. der Projection, NICHT beim Wert „mit ihm“.
// 2) Fouls: Projections und Boxscores enthalten keine Fouls (−0,5 FP je Foul). Aus den offiziellen Manager-FP des
//    letzten Gehalts-Snapshots minus Boxscore-Punkte ergibt sich die echte Foul-Quote je Minute (gedämpft mit 300 min
//    Positionsschnitt). Vorher galt ein fester Wert je Position (G 0,061 · F 0,072 · C 0,101), Fehler bis 0,9 FP/G.
//
// Quellen: Tages-CSVs sports/nba/scripts/data/daily-9cat_nba_YYYY-MM-DD.csv (alle Spieler je Tag), Verletzungsliste
// sports/nba/data/injuries.js, leagues/usm/data/usm-snapshots.js.
//
// Ausgabe: leagues/usm/data/usm-roles.js → const USM_ROLES = { updated, players: { "Vorname Nachname": [ … ] },
//          pfBase: { G, F, C }, pf: { schluessel: Fouls je Minute } }

const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '../../..');
const DIR = path.join(ROOT, 'sports/nba/scripts/data');
const OUT = path.join(ROOT, 'leagues/usm/data/usm-roles.js');

function load(file, name) {
  const s = fs.readFileSync(path.join(ROOT, file), 'utf8');
  const ctx = {};
  new Function('ctx', s.replace(/^const (\w+)/mg, 'ctx.$1'))(ctx);
  return ctx[name];
}
const { keyOf: norm } = require('../../../sports/nba/scripts/lib/names');
const TEAM = { SA: 'SAS', NY: 'NYK', GS: 'GSW', NO: 'NOP', UTAH: 'UTA', WSH: 'WAS', PHO: 'PHX' };
const team = t => TEAM[t] || t;
const fpOf = r => r.PTS + r.REB + 1.5 * r.AST + 2 * r.STL + 2 * r.BLK - 2 * r.TO - 0.5 * (r.FGA - r.FGM) - 0.5 * (r.FTA - r.FTM);

// --- Spiele je Spieler aus den CSVs
const games = new Map(); // norm(name) -> [{d, team, min, fp, name}]
const teamDates = new Map(); // team -> Set(d)
for (const f of fs.readdirSync(DIR).filter(f => /^daily-9cat_nba_\d{4}-\d\d-\d\d\.csv$/.test(f)).sort()) {
  const d = f.slice(15, 25);
  const lines = fs.readFileSync(path.join(DIR, f), 'utf8').trim().split('\n');
  const h = lines[0].split(',');
  for (const l of lines.slice(1)) {
    const c = l.match(/("[^"]*"|[^,]+)/g); if (!c) continue;
    const o = {}; h.forEach((k, i) => { o[k] = (c[i] || '').replace(/"/g, ''); });
    const r = { name: o.Name, team: team(o.Team), min: +o.MIN };
    if (!(r.min > 0)) continue;
    for (const k of ['PTS', 'REB', 'AST', 'STL', 'BLK', 'TO', 'FGM', 'FGA', 'FTM', 'FTA']) r[k] = +o[k] || 0;
    const k = norm(r.name);
    if (!games.has(k)) games.set(k, []);
    games.get(k).push({ d, team: r.team, min: r.min, fp: fpOf(r), name: r.name });
    if (!teamDates.has(r.team)) teamDates.set(r.team, new Set());
    teamDates.get(r.team).add(d);
  }
}

// --- Foul-Quote je Spieler: offizielle Manager-FP (Snapshot) gegen Boxscore-Punkte derselben Spiele
const PF_FALLBACK = { G: 0.081, F: 0.086, C: 0.102 }, PF_PRIOR_MIN = 300;
const snaps = load('leagues/usm/data/usm-snapshots.js', 'USM_SNAPSHOTS') || [], snap = snaps[snaps.length - 1];
const pf = {}, pfBase = { ...PF_FALLBACK }, posOf = {};
if (snap) {
  const flip = n => { const i = n.indexOf(','); return i < 0 ? n.trim() : n.slice(i + 1).trim() + ' ' + n.slice(0, i).trim(); };
  const rows = [];
  for (const [name, , pos, , , fp, fpg] of snap.players) {
    const k = norm(flip(name));
    posOf[k] = pos;
    if (!(fp > 0 && fpg > 0)) continue;
    const l = (games.get(k) || []).filter(g => g.d < snap.date), gp = Math.round(fp / fpg);
    const min = l.reduce((s, g) => s + g.min, 0), raw = l.reduce((s, g) => s + g.fp, 0);
    if (Math.abs(l.length - gp) > 1 || min < 60) continue; // fehlt ein Spiel in den Boxscores, passt die Differenz nicht
    const rate = 2 * (raw - fp) / min;
    if (rate > 0.01 && rate < 0.3) rows.push({ k, pos, min, rate });
  }
  for (const p of ['G', 'F', 'C']) {
    const l = rows.filter(r => r.pos === p), m = l.reduce((s, r) => s + r.min, 0);
    if (m > 5000) pfBase[p] = +(l.reduce((s, r) => s + r.rate * r.min, 0) / m).toFixed(4);
  }
  rows.forEach(r => { pf[r.k] = +((r.rate * r.min + pfBase[r.pos] * PF_PRIOR_MIN) / (r.min + PF_PRIOR_MIN)).toFixed(4); });
}

// --- wer hat in welchem Teamspiel gespielt?
const byGame = new Map(); // team|d -> Set(key)
games.forEach((l, k) => l.forEach(g => { const q = g.team + '|' + g.d; if (!byGame.has(q)) byGame.set(q, new Set()); byGame.get(q).add(k); }));
const has = (t, d, k) => { const s = byGame.get(t + '|' + d); return !!s && s.has(k); };

const inj = (load('sports/nba/data/injuries.js', 'NBA_INJURIES') || {}).players || {};
const avg = a => a.length ? a.reduce((s, x) => s + x, 0) / a.length : 0;
const stat = (a, k) => ({ g: a.length, min: +avg(a.map(x => x.min)).toFixed(1), fpg: +avg(a.map(x => x.fp - 0.5 * (pf[k] ?? pfBase[posOf[k]] ?? pfBase.F) * x.min)).toFixed(1) }); // inkl. Fouls = Manager-FP
const out3 = new Map(); // key -> [Status, Rückkehr] (nur Out)
for (const [name, v] of Object.entries(inj)) if (/out/i.test(v[1] || '')) out3.set(norm(name), { name, status: v[1], ret: v[3] || null });

// Mitspieler mit echter Rolle (≥ 24 min, ≥ 15 FP/G im aktuellen Team), die fehlen oder gerade zurück sind
const mates = []; // {key, name, team, kind, ret, first}
for (const [k, l] of games) {
  const t = l[l.length - 1].team, own = l.filter(g => g.team === t);
  if (own.length < 3 || avg(own.map(g => g.min)) < 24 || avg(own.map(g => g.fp)) < 15) continue;
  const days = [...(teamDates.get(t) || [])].sort(), last = days[days.length - 1], recent = days.slice(-9);
  const o = out3.get(k), name = own[own.length - 1].name, first = own[0].d;
  if (o && !has(t, last, k)) mates.push({ key: k, name, team: t, kind: 'out', status: o.status, ret: o.ret, first });
  else if (days.slice(-2).some(d => has(t, d, k)) && recent.filter(d => d >= first && !has(t, d, k)).length >= 3) mates.push({ key: k, name, team: t, kind: 'back', status: null, ret: null, first });
}

const players = {};
for (const m of mates) {
  for (const [k, gl] of games) {
    if (k === m.key || gl[gl.length - 1].team !== m.team) continue;
    // nur die Zeit, in der beide im Team waren (Mitspieler kam per Trade: ab seinem ersten Spiel hier)
    const start = m.first > [...teamDates.get(m.team)].sort()[4] ? m.first : '';
    const own = gl.filter(g => g.team === m.team && g.d >= start);
    const withM = own.filter(g => has(m.team, g.d, m.key)), without = own.filter(g => !has(m.team, g.d, m.key));
    if (withM.length < 3 || without.length < 3) continue;
    const a = stat(withM, k), b = stat(without, k);
    const dFp = b.fpg - a.fpg, dMin = b.min - a.min;
    if (Math.abs(dFp) < 5 || Math.abs(dMin) < 4 || Math.sign(dFp) !== Math.sign(dMin) || avg(gl.map(g => g.fp)) < 9) continue;
    const name = own[own.length - 1].name;
    (players[name] = players[name] || []).push({ mate: m.name, kind: m.kind, status: m.status, ret: m.ret, with: a, without: b });
  }
}

const out = `// Rollen-Abhängigkeiten (automatisch, leagues/usm/scripts/build-roles.js). Nicht von Hand bearbeiten.\n`
  + `// kind 'out' = Mitspieler fehlt aktuell, 'back' = Mitspieler ist gerade zurück; with/without = Spiele mit/ohne ihn.\n`
  + `// pf = Fouls je Minute je Spieler (Schlüssel aus core/names.js), pfBase = Schnitt je Position.\n`
  + `const USM_ROLES = ${JSON.stringify({ updated: new Date().toISOString(), players, pfBase }, null, 1).replace(/\n\}$/, '')},\n "pf": ${JSON.stringify(pf)}\n};\n`;
fs.writeFileSync(OUT, out);
const n = Object.keys(players).length;
console.log(`USM_ROLES: ${n} Spieler markiert (${mates.length} Mitspieler geprüft) · Foul-Quote für ${Object.keys(pf).length} Spieler, Schnitt je Minute G ${pfBase.G} · F ${pfBase.F} · C ${pfBase.C}`);
for (const [p, l] of Object.entries(players).slice(0, 80)) for (const r of l) console.log(`  ${p}: ${r.kind === 'out' ? 'ohne' : 'mit Rückkehr von'} ${r.mate} — mit ${r.with.fpg} FP/G (${r.with.min} min, ${r.with.g} Sp.) · ohne ${r.without.fpg} (${r.without.min} min, ${r.without.g} Sp.)`);
