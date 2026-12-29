#!/usr/bin/env node
'use strict';
// ============================================================
//  NEUE DYNASTY-LISTE EINLESEN (xlsx/csv, die Beyaz schickt)
// ============================================================
//  node leagues/tthq/scripts/import-dynasty-list.js matt    <datei> [--date=YYYY-MM-DD] [--sheet=Categories]
//      Matt Lawson, Tab „Categories“ (9-Cat). Ersetzt den Tab „Matt“ auf der Seite.
//  node leagues/tthq/scripts/import-dynasty-list.js mfhfb   <datei> [--date=…]
//      Beyaz' eigene Rangliste. Ersetzt die MFHFB-Liste im Mix. Geht auch ohne Kopfzeile mit
//      zwei Spalten: Rang | „Name (TEAM - POS)“.
//  node leagues/tthq/scripts/import-dynasty-list.js verlauf <datei> --date=… --phase=start|mitte|ende
//      Alte Rangliste nur als Punkt im Verlauf nachtragen, ohne Einfluss auf den Mix.
//
//  Das Datum steht oft im Dateinamen („Updated October 23, 2026“) und wird sonst
//  verlangt. Gemischt wird hier nichts: Das macht dynasty-ranks.js zum nächsten der
//  drei Termine, bis 21 Tage nach einem Termin sofort im nächsten TTHQ-Sync.
//  Braucht einmalig: npm i --no-save xlsx
// ============================================================

const fs = require('fs');
const path = require('path');
const XLSX = require('xlsx');
const { keyOf } = require('./lib/dynasty-form.js');
const D = require('./lib/dynasty-files.js');

const args = process.argv.slice(2), [kind, file] = args.filter(a => !a.startsWith('--'));
const opt = k => (args.find(a => a.startsWith(`--${k}=`)) || '').slice(k.length + 3) || null;
const fail = msg => { console.error(msg); process.exit(1); };
if (!['matt', 'mfhfb', 'verlauf'].includes(kind) || !file || !fs.existsSync(file)) fail('Aufruf: import-dynasty-list.js matt|mfhfb|verlauf <datei.xlsx> [--date=YYYY-MM-DD] [--sheet=…]');

const inName = (path.basename(file).replace(/_+/g, ' ').match(/([A-Z][a-z]+)\s+(\d{1,2})\s*,?\s+(20\d\d)/) || []).slice(1);
const date = opt('date') || (inName.length ? D.toIso(`${inName[0]} ${inName[1]} ${inName[2]}`) : null);
if (!/^\d{4}-\d{2}-\d{2}$/.test(date || '')) fail('Von wann ist die Liste? Bitte --date=YYYY-MM-DD angeben.');

// ---------- Tabelle lesen: Kopfzeile mit „Rank“ und „Player“ suchen ----------
const wb = XLSX.readFile(file, { cellDates: true });
const sheet = opt('sheet') || (kind === 'matt' ? wb.SheetNames.find(n => /^categories$/i.test(n.trim())) : wb.SheetNames[0]);
if (!sheet || !wb.Sheets[sheet]) fail(`Tab „${opt('sheet') || 'Categories'}“ fehlt. Vorhanden: ${wb.SheetNames.join(', ')}`);
const table = XLSX.utils.sheet_to_json(wb.Sheets[sheet], { header: 1, raw: false, defval: null, dateNF: 'yyyy-mm-dd' });
// Ohne Kopfzeile, zwei Spalten: Rang | „Victor Wembanyama (SA - F,C)“ → in das übliche Format bringen
const PLAIN = /^(.+?)\s*\(([A-Z]{2,4})\s*-\s*([A-Z,\/ ]+)\)$/, plain = r => Number.isFinite(parseInt(r[0], 10)) && String(r[1] || '').trim().match(PLAIN);
if (table.filter(plain).length > table.length * 0.8) {
  const rows = table.map(r => [r, plain(r)]), bad = rows.filter(([r, m]) => !m && r.some(c => c != null)).map(([r]) => r.join(' | '));
  if (bad.length) console.warn(`Nicht lesbar: ${bad.join('; ')}`);
  table.splice(0, table.length, ['Rank', 'Player', 'Team', 'Pos'], ...rows.filter(x => x[1]).map(([r, m]) => [r[0], m[1], m[2], m[3].replace(/\s*,\s*/g, '/')]));
}
const head = table.findIndex(r => r.some(c => /^rank$/i.test(String(c || '').trim())) && r.some(c => /^player$/i.test(String(c || '').trim())));
if (head < 0) fail('Keine Kopfzeile mit „Rank“ und „Player“ gefunden.');
const col = re => table[head].findIndex(c => re.test(String(c || '').trim()));
const C = { rank: col(/^rank$/i), name: col(/^player$/i), team: col(/^team/i), pos: col(/^pos/i), dob: col(/birth/i) };

const { DYNASTY_PLAYERS } = D.readRanks(), known = new Map();
DYNASTY_PLAYERS.forEach(p => { if (!known.has(keyOf(p[1]))) known.set(keyOf(p[1]), p[1]); });
const ranks = {}, extra = {}, cell = (r, i) => (i < 0 || r[i] == null ? '' : String(r[i]).trim());
let skipped = 0;
table.slice(head + 1).forEach(r => {
  const rank = parseInt(cell(r, C.rank), 10), raw = cell(r, C.name);
  if (!raw || !Number.isFinite(rank)) return;
  if (/^[A-Z]{3}$/.test(raw)) { skipped++; return; } // verrutschte Zeile: Team-Kürzel statt Name
  const name = known.get(keyOf(raw)) || raw;
  if (name in ranks) return;
  ranks[name] = rank;
  if (!known.has(keyOf(raw))) { const t = Date.parse(cell(r, C.dob)); extra[name] = [cell(r, C.pos), Number.isNaN(t) ? null : D.iso(t + 12 * 36e5)]; }
});
const n = Object.keys(ranks).length;
if (n < 200) fail(`Nur ${n} Spieler gelesen, das passt nicht. Nichts geschrieben.`);

// Passt die Liste grob zur Rangliste? Schützt vor dem falschen Tab (z. B. Punkte-Liga)
const top = Object.entries(ranks).sort((a, b) => a[1] - b[1]).slice(0, 100), pos = new Map(DYNASTY_PLAYERS.map(p => [p[1], p[0]]));
const near = top.filter(([x]) => (pos.get(x) || 9999) <= 200).length;
if (near < 75) fail(`Nur ${near} der ersten 100 Spieler stehen bei uns unter den ersten 200. Falscher Tab oder andere Namen? Nichts geschrieben.`);

if (kind === 'verlauf') {
  const phase = { start: 'start', mitte: 'mid', ende: 'end' }[opt('phase')];
  if (!phase) fail('Bitte --phase=start, mitte oder ende angeben.');
  const y = Number(date.slice(0, 4)) - (Number(date.slice(5, 7)) >= 9 ? 0 : 1), label = D.label({ season: y, phase });
  D.writeRolling(D.readRolling().filter(s => !(s.season === y && s.phase === phase)).concat({ date, label, season: y, phase, ranks }));
  console.log(`${label} (${date}) im Verlauf: ${n} Spieler.`);
} else {
  const st = D.readState(), old = st.lists[kind];
  if (old && old.date > date) fail(`Vorhanden ist schon ein neuerer Stand (${old.date}). Nichts geschrieben.`);
  st.lists[kind] = { date, asOf: date, ranks, ...(Object.keys(extra).length ? { extra } : {}) };
  D.writeState(st);
  if (kind === 'matt') {
    const src = fs.readFileSync(D.FILE.hashtag, 'utf8'), at = src.search(/const MATT_(META|RANKS) = \{/);
    if (at < 0) fail('MATT_RANKS nicht in hashtag.js gefunden.');
    fs.writeFileSync(D.FILE.hashtag, `${src.slice(0, at)}const MATT_META = ${JSON.stringify({ date })};\n\nconst MATT_RANKS = {\n${Object.entries(ranks).map(([x, r]) => `  ${JSON.stringify(x)}:${r}`).join(',\n')}\n};\n`, 'utf8');
  }
  console.log(`${kind === 'matt' ? 'Matt Lawson' : 'MFHFB'}: ${n} Spieler, Stand ${date} (vorher ${old ? old.date : 'nichts'})${Object.keys(extra).length ? `, neu dabei: ${Object.keys(extra).slice(0, 12).join(', ')}` : ''}${skipped ? `, ${skipped} verrutschte Zeilen übersprungen` : ''}.`);
}
