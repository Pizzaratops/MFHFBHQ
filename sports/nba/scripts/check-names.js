#!/usr/bin/env node
'use strict';
// ============================================================
//  NAMENSPRÜFUNG — findet neue Schreibweisen, bevor sie Schaden machen
// ============================================================
//  Seit 24.12.2026 im NBA Sync. Anlass: „Herb Jones“ und „Herbert Jones“ liefen zwei Monate lang als zwei Spieler.
//
//  Vergleicht jede fremde Quelle (Hashtag, Basketball Monster, nba.com, OpenRAPM, basketball.de, Fantrax, NBA-Draft,
//  eigene Listen) mit den NBA-Kadern von ESPN. Fehlt dort ein Kaderspieler und steht dafür ein Unbekannter mit
//  ähnlichem Namen drin, ist es fast immer dieselbe Person.
//    - gleiches NBA-Team, sonst niemand in Frage → kommt von selbst in die Alias-Liste
//      (sports/nba/data/aliases.js, NAME_AUTO_ALIASES) und gilt ab dem nächsten Schritt überall
//    - unsicher → sports/nba/data/name-check.js, der Wächter zeigt es unter „Unter der Haube“ (keine Mail)
//  Lag sie daneben: Zeile aus NAME_AUTO_ALIASES löschen und den Namen in NAME_APART eintragen.
//
//  Gegenprobe am 24.12.2026 mit leerer Alias-Liste und der alten Regel: 15 von 15 bekannten Fällen gefunden
//  (Alexandre Sarr, Nicolas Claxton, Carlton Carrington, Herb Jones …), kein falscher.
//
//  Usage: node sports/nba/scripts/check-names.js [--probe]   (--probe: nur anzeigen)
// ============================================================

const fs = require('fs');
const path = require('path');
const NAMES = require('../../../core/names.js');
const { load, keyOf, SPORT_DATA } = require('./lib/names');

const ROOT = path.join(__dirname, '..', '..', '..'), probe = process.argv.includes('--probe');
const ALIAS_FILE = path.join(SPORT_DATA, 'aliases.js'), OUT = path.join(SPORT_DATA, 'name-check.js');
const CANON = { NOP: 'NOR', NO: 'NOR', PHX: 'PHO', WSH: 'WAS', GS: 'GSW', SA: 'SAS', NY: 'NYK', UTAH: 'UTA', BRK: 'BKN' };
const canon = a => { const u = String(a || '').toUpperCase(); return CANON[u] || u; };
const flip = n => { const i = n.indexOf(','); return i < 0 ? n : `${n.slice(i + 1).trim()} ${n.slice(0, i).trim()}`; };

// ---------- ESPN-Kader ----------
const R = (load(path.join(SPORT_DATA, 'nba-rosters.js'), ['NBA_ROSTERS']).NBA_ROSTERS || { teams: {} }).teams;
const espn = Object.entries(R).flatMap(([t, l]) => l.map(p => ({ name: p.n, team: canon(t), key: keyOf(p.n) })));
if (espn.length < 350) { console.log(`NBA-Kader unvollständig (${espn.length} Spieler), keine Prüfung.`); process.exit(0); }
const known = new Set(espn.map(p => p.key));
const lastOf = k => k.slice(k.lastIndexOf(' ') + 1), common = {}; // wie oft ein Nachname in der NBA vorkommt
espn.forEach(p => { common[lastOf(p.key)] = (common[lastOf(p.key)] || 0) + 1; });
const A = load(ALIAS_FILE, ['NAME_AUTO_ALIASES', 'NAME_APART']), apart = new Set((A.NAME_APART || []).map(NAMES.plain));

// ---------- Quellen: [Name, NBA-Team oder null] ----------
const sport = (f, n) => load(path.join(SPORT_DATA, f), [n])[n], league = (l, f, n) => load(path.join(ROOT, 'leagues', l, 'data', f), [n])[n];
const latest = prefix => {
  const dir = path.join(__dirname, 'data', 'projection-sources');
  const f = fs.existsSync(dir) ? fs.readdirSync(dir).filter(x => x.startsWith(`${prefix}-`) && x.endsWith('.json')).sort().pop() : null;
  return f ? Object.entries(JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'))).map(([n, v]) => [n, v.team]) : [];
};
const state = (() => { try { return JSON.parse(fs.readFileSync(path.join(ROOT, 'leagues', 'tthq', 'data', 'dynasty-state.json'), 'utf8')).lists || {}; } catch (e) { return {}; } })();
const draft = sport('nba-draft.js', 'NBA_DRAFT') || {}, lastDraft = Object.keys(draft).sort().pop();
const SOURCES = {
  'Hashtag-Rangliste': () => (league('tthq', 'hashtag.js', 'HASHTAG_RANKINGS') || []).filter(r => r[2] !== 'DRA').map(r => [r[1], r[2]]),
  'Hashtag-Projections': () => latest('hashtag'),
  'Basketball Monster': () => latest('bbm'),
  'nba.com': () => Object.entries((sport('pbp-insights.js', 'PBP_INSIGHTS') || {}).players || {}).map(([n, p]) => [n, p.team]),
  OpenRAPM: () => (sport('openrapm.js', 'OPENRAPM') || []).filter(x => x.c).map(x => [x.n, null]),
  'basketball.de': () => (((league('usm', 'usm-snapshots.js', 'USM_SNAPSHOTS') || []).slice(-1)[0] || {}).players || []).map(p => [flip(p[0]), p[1]]),
  Fantrax: () => (league('worldcup', 'player-pool.js', 'WC_PLAYER_POOL') || []).map(p => [p[1], p[2]]),
  'NBA-Draft': () => (draft[lastDraft] || []).filter(p => p.pick).map(p => [p.name, p.team]),
  'Eigene Rangliste': () => Object.keys((state.mfhfb || {}).ranks || {}).map(n => [n, null]),
  'Matt Lawson': () => Object.keys((state.matt || {}).ranks || {}).map(n => [n, null]),
};

// ---------- Ähnlichkeit ----------
function distance(a, b) {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 0; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[a.length][b.length];
}
// 'fast gleich' (Tippfehler, fehlender Namensteil, andere Reihenfolge) · 'nachname' (gleicher Nachname; bei Jones, Williams
// und Co. muss auch der erste Buchstabe stimmen) · null
function alike(a, b) {
  const x = a.split(' '), y = b.split(' '), short = x.length < y.length ? x : y, long = short === x ? y : x;
  if (short.length > 1 && short.every(w => long.includes(w))) return 'fast gleich';
  if (Math.min(a.length, b.length) > 7 && distance(a.replace(/ /g, ''), b.replace(/ /g, '')) <= 2) return 'fast gleich';
  const l = lastOf(a);
  return l === lastOf(b) && (a[0] === b[0] || (common[l] || 0) < 3) ? 'nachname' : null;
}

// ---------- Vergleich: eine Quelle ([Name, Team], …) gegen die Kader ----------
function compare(label, rows, safe, open) {
  // Team-Bezeichnung der Quelle („Milwaukee Bucks“, „NO“) → ESPN-Kürzel, gelernt aus den Spielern, die schon passen
  const votes = {}, byKey = new Map(espn.map(p => [p.key, p.team]));
  rows.forEach(([n, t]) => { const e = byKey.get(keyOf(n)); if (e && t) { votes[t] = votes[t] || {}; votes[t][e] = (votes[t][e] || 0) + 1; } });
  const teamOf = t => { const v = Object.entries(votes[t] || {}).sort((a, b) => b[1] - a[1])[0]; return v ? v[0] : canon(t); };
  const here = new Set(rows.map(r => keyOf(r[0]))), strangers = rows.filter(r => !known.has(keyOf(r[0])) && !apart.has(NAMES.plain(r[0]))), missing = espn.filter(p => !here.has(p.key));
  strangers.forEach(([name, team]) => {
    const k = keyOf(name), t = team ? teamOf(team) : '', hits = missing.map(p => ({ p, how: alike(k, p.key), same: !!t && t === p.team })).filter(h => h.how && (h.same || h.how === 'fast gleich'));
    if (!hits.length) return;
    const best = hits.filter(h => h.same && h.how === 'fast gleich').concat(hits.filter(h => h.same)), one = [...new Set((best.length ? best : hits).map(h => h.p.key))];
    const rivals = strangers.filter(s => s[0] !== name && alike(keyOf(s[0]), one[0]) && (!s[1] || teamOf(s[1]) === (missing.find(p => p.key === one[0]) || {}).team)); // noch ein Unbekannter, der passen könnte
    const target = missing.find(p => p.key === one[0]);
    if (one.length === 1 && best.length && !rivals.length) safe.set(NAMES.plain(name), { to: NAMES.plain(target.name), name, target, label });
    else open.push({ quelle: label, name, team: t || null, vielleicht: one.map(x => { const p = missing.find(q => q.key === x); return `${p.name} (${p.team})`; }) });
  });
}
const safe = new Map(), open = [];
module.exports = { compare, espn, SOURCES };
if (require.main !== module) return; // für den Test (core/names-test.js)
for (const [label, get] of Object.entries(SOURCES)) {
  let rows = [];
  try { rows = get().filter(r => r[0]); } catch (e) { console.log(`${label}: nicht lesbar (${e.message})`); }
  if (rows.length >= 30) compare(label, rows, safe, open);
}

if (probe) {
  console.log(`${espn.length} Kaderspieler, ${Object.keys(SOURCES).length} Quellen.`);
  safe.forEach(v => console.log(`  sicher   ${v.label}: ${v.name} = ${v.target.name} (${v.target.team})`));
  open.forEach(o => console.log(`  unsicher ${o.quelle}: ${o.name}${o.team ? ` (${o.team})` : ''} ~ ${o.vielleicht.join(', ')}`));
  process.exit(0);
}

// ---------- Schreiben ----------
const auto = { ...A.NAME_AUTO_ALIASES };
const fresh = [...safe.entries()].filter(([from, v]) => auto[from] !== v.to);
if (fresh.length) {
  fresh.forEach(([from, v]) => { auto[from] = v.to; });
  const src = fs.readFileSync(ALIAS_FILE, 'utf8'), head = 'const NAME_AUTO_ALIASES = {', i = src.indexOf(head), j = src.indexOf('\n};', i);
  if (i < 0 || j < 0) { console.error('aliases.js: NAME_AUTO_ALIASES nicht gefunden.'); process.exit(1); }
  const q = x => JSON.stringify(x), notes = Object.fromEntries((src.slice(i, j).match(/^ {2}"[^"]+": .*$/gm) || []).map(l => [JSON.parse(l.match(/"[^"]+"/)[0]), l]));
  const day = new Date().toISOString().slice(0, 10).split('-').reverse().join('.');
  const lines = Object.keys(auto).sort().map(from => (notes[from] && !fresh.some(([x]) => x === from) ? notes[from] : `  ${q(from)}: ${q(auto[from])}, // ${(safe.get(from) || {}).label || ''}, ${day}`));
  fs.writeFileSync(ALIAS_FILE, `${src.slice(0, i)}${head}\n${lines.join('\n')}${src.slice(j)}`, 'utf8');
}
const list = open.sort((a, b) => a.quelle.localeCompare(b.quelle) || a.name.localeCompare(b.name));
const old = (load(OUT, ['NAME_CHECK']).NAME_CHECK || {}).open || null;
if (JSON.stringify(old) !== JSON.stringify(list)) {
  fs.writeFileSync(OUT, `// AUTO-GENERIERT von sports/nba/scripts/check-names.js: Namen, die vielleicht denselben Spieler meinen. Nicht von Hand editieren.\nconst NAME_CHECK = ${JSON.stringify({ open: list }, null, 1)};\n`, 'utf8');
}
console.log(`Namensprüfung: ${fresh.length ? `neu zugeordnet: ${fresh.map(([, v]) => `${v.name} = ${v.target.name}`).join(', ')}` : 'keine neuen Schreibweisen'}${list.length ? `, unklar: ${list.map(o => `${o.name} (${o.quelle})`).join(', ')}` : ''}.`);
