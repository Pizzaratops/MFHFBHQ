#!/usr/bin/env node
'use strict';
// ============================================================
//  NEUES ROOKIE BIG BOARD EINLESEN (xlsx, das Beyaz schickt)
// ============================================================
//  node sports/nba/scripts/import-big-board.js <datei.xlsx> --date=YYYY-MM-DD [--year=2027]
//
//  Erwartet eine Kopfzeile Rank | Player | Team. Leere Zeilen sind Tier-Grenzen.
//  Schreibt sports/nba/data/draft<Jahr>.js (DRAFT_<Jahr> + BIG_BOARD_META). Von Hand geschriebene
//  Texte der bisherigen Datei (fantasy, scouting, link, measurements, pos) wandern über den Namen mit.
//  Danach: node sports/cbb/scripts/build-bigboard-profiles.js (macht sonst der CBB Sync um 7 Uhr).
//  Braucht einmalig: npm i --no-save xlsx. Die xlsx selbst nie committen, das Repo ist öffentlich.
// ============================================================
const fs = require('fs');
const path = require('path');
const XLSX = require('xlsx');
const { keyOf, load, SPORT_DATA } = require('./lib/names.js');

const args = process.argv.slice(2), file = args.find(a => !a.startsWith('--'));
const opt = k => (args.find(a => a.startsWith(`--${k}=`)) || '').slice(k.length + 3) || null;
const fail = m => { console.error(m); process.exit(1); };
const date = opt('date'), year = opt('year') || '2027';
if (!file || !fs.existsSync(file)) fail('Aufruf: import-big-board.js <datei.xlsx> --date=YYYY-MM-DD [--year=2027]');
if (!/^\d{4}-\d{2}-\d{2}$/.test(date || '')) fail('Von wann ist das Board? Bitte --date=YYYY-MM-DD angeben.');

const wb = XLSX.readFile(file), rows = XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]], { header: 1, raw: false, defval: null, blankrows: true });
const head = rows.findIndex(r => r.some(c => /^rank$/i.test(String(c || '').trim())) && r.some(c => /^player$/i.test(String(c || '').trim())));
if (head < 0) fail('Keine Kopfzeile mit „Rank“ und „Player“ gefunden.');
const col = re => rows[head].findIndex(c => re.test(String(c || '').trim()));
const C = { rank: col(/^rank$/i), name: col(/^player$/i), team: col(/^(team|school)/i) };

const OUT = path.join(SPORT_DATA, `draft${year}.js`), V = `DRAFT_${year}`;
const old = load(OUT, [V, 'BIG_BOARD_META']), oldDate = (old.BIG_BOARD_META && old.BIG_BOARD_META.asof) || '2026-08-08';
const notes = new Map((old[V] || []).map(p => [keyOf(p.name), p]));
const list = [], seen = new Set(); let tier = 1, gap = false;
rows.slice(head + 1).forEach(r => {
  const rank = parseInt(r[C.rank], 10), name = String(r[C.name] || '').trim();
  if (!name) { gap = list.length > 0; return; }
  if (!Number.isFinite(rank)) fail(`Zeile ohne Rang: ${name}`);
  if (seen.has(keyOf(name))) fail(`Doppelt auf dem Board: ${name}`);
  if (rank !== list.length + 1) console.warn(`Rang ${rank} (${name}) steht an Stelle ${list.length + 1}`);
  if (gap) { tier++; gap = false; }
  seen.add(keyOf(name));
  const n = notes.get(keyOf(name)) || {}, p = { pick: rank, name, school: String(r[C.team] || '').trim(), tier: `Tier ${tier}` };
  if (n.pos) p.pos = n.pos;
  if (n.scouting) Object.assign(p, { measurements: n.measurements, fantasy: n.fantasy, scouting: n.scouting, link: n.link, noteAsof: n.noteAsof || oldDate });
  list.push(p);
});
if (list.length < 20) fail(`Nur ${list.length} Spieler gelesen, da stimmt etwas nicht.`);
const lost = [...notes.values()].filter(p => p.scouting && !seen.has(keyOf(p.name)));
if (lost.length) console.warn(`Text ohne Platz auf dem neuen Board (entfällt): ${lost.map(p => p.name).join(', ')}`);

const line = p => `  {${Object.entries(p).filter(([, v]) => v != null).map(([k, v]) => `${k}:${JSON.stringify(v)}`).join(', ')}},`;
fs.writeFileSync(OUT, `// ============================================================
//  MFHFB ROOKIE BIG BOARD ${year} — Rangliste von Beyaz, Stand ${date.split('-').reverse().join('.')}
// ============================================================
//  Erzeugt von sports/nba/scripts/import-big-board.js aus der Excel-Datei, Rang nicht von Hand ändern.
//  { pick Rang, name, school, tier (leere Zeile in der Excel = neues Tier), pos }, dazu bei einigen die
//  selbst geschriebenen Texte { measurements, fantasy, scouting, link } mit Stand noteAsof.
//  Stärken, Schwächen, Archetyp und NBA-Projektion: sports/cbb/data/bigboard-profiles.js
//  Gelesen von: Big Board (tools/nba-bigboard.js), College Scouting, sports/cbb/scripts/model/build-projections.py
//  (Top 20 = gehen wahrscheinlich in den Draft).
// ============================================================
const BIG_BOARD_META = ${JSON.stringify({ asof: date, year: +year, n: list.length, tiers: tier })};
const ${V} = [
${list.map(line).join('\n')}
];
`);
console.log(`${path.basename(OUT)}: ${list.length} Spieler in ${tier} Tiers, ${list.filter(p => p.scouting).length} mit eigenem Text.`);
