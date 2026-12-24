'use strict';
// ============================================================
//  DYNASTY-DATEIEN + TERMINE (für dynasty-ranks.js und import-dynasty-list.js)
// ============================================================

const fs = require('fs');
const path = require('path');
const { load, seasonDays } = require('./dynasty-form.js');

const DATA = process.env.DYN_DATA || path.join(__dirname, '..', '..', 'data');
const FILE = {
  ranks: path.join(DATA, 'rankings.js'), rolling: path.join(DATA, 'dynasty-rolling.js'),
  hashtag: path.join(DATA, 'hashtag.js'), state: path.join(DATA, 'dynasty-state.json'),
};
const DAY = 864e5, iso = t => new Date(t).toISOString().slice(0, 10);

// ---------- Termine ----------
// Drei Stände pro Saison, immer montags vormittags: vor dem ersten Spiel, zur Hälfte und nach dem letzten Spiel
// der Regular Season. Seit 2021 begann jede Saison an dem Dienstag zwischen dem 18. und 24. Oktober und endete
// 173 Tage später an einem Sonntag, die Hälfte der Spiele ist nach 87 Tagen gespielt. Sobald Spiele da sind,
// zählt der echte erste Spieltag.
const NAME = { start: 'Start', mid: 'Mitte', end: 'Ende' };
const label = d => `${NAME[d.phase]} ${String(d.season).slice(2)}/${String(d.season + 1).slice(2)}`;
function dates(y) {
  const first = seasonDays(`${y}-${String(y + 1).slice(2)}`)[0], oct18 = Date.UTC(y, 9, 18);
  const open = first ? Date.parse(`${first}T00:00:00Z`) : oct18 + ((9 - new Date(oct18).getUTCDay()) % 7) * DAY;
  const monday = open - ((new Date(open).getUTCDay() + 6) % 7) * DAY + 8 * 36e5; // 8 Uhr UTC: 9 Uhr im Winter, 10 Uhr im Sommer
  return [['start', 0], ['mid', 91], ['end', 175]].map(([phase, d]) => ({ season: y, phase, at: monday + d * DAY }));
}
function calendar(now) { const y = new Date(now).getUTCFullYear(); return [y - 1, y, y + 1].flatMap(dates); }

// ---------- Lesen ----------
const readRanks = () => load(FILE.ranks, ['DYNASTY_PLAYERS', 'DYNASTY_META']);
const readRolling = () => load(FILE.rolling, ['DYNASTY_ROLLING']).DYNASTY_ROLLING || [];
const readState = () => JSON.parse(fs.readFileSync(FILE.state, 'utf8'));
// „01 December 2026“ / „October 23, 2026“ / „2026-10-23“ → ISO
function toIso(s) {
  if (/^\d{4}-\d{2}-\d{2}$/.test(s || '')) return s;
  const t = Date.parse(`${String(s || '').replace(/[^\w, ]/g, ' ')} UTC`);
  return Number.isNaN(t) ? null : iso(t);
}

// ---------- Schreiben ----------
function writeRanks(players, meta) {
  const de = d => (d ? d.split('-').reverse().join('.') : '?');
  fs.writeFileSync(FILE.ranks, `// ============================================================
//  MFHFBs DYNASTY RANKING
// ============================================================
//  AUTO-GENERIERT von leagues/tthq/scripts/dynasty-ranks.js (im TTHQ-Sync).
//  Durchschnitt aus drei Ranglisten: MFHFB (Beyaz), Hashtag Basketball und
//  Matt Lawson (9-Cat), neu sortiert. Neu gemischt wird dreimal pro Saison:
//  Beginn, Mitte und Ende der Regular Season. Dazwischen ändern sich nur die
//  NBA-Teams, und neue Spieler auf NBA-Kadern kommen hinten dazu.
//  Zuletzt gemischt: ${meta.date} (${meta.label}) · nächster Termin ${de(meta.next)}
//  Listen: ${meta.lists.map(l => `${l[0]} ${de(l[1])}`).join(' · ')}
//
//  Format: [rank, name, team, pos, dob]
//  dob teils aus dem Alter einer xlsx errechnet (kein exaktes Geburtsdatum).
// ============================================================

const DYNASTY_META = ${JSON.stringify(meta)};

const DYNASTY_PLAYERS = [
${players.map(p => '  ' + JSON.stringify(p)).join(',\n')}
];
`, 'utf8');
}

function writeRolling(list) {
  const PH = ['start', 'mid', 'end'];
  const sorted = list.slice().sort((a, b) => a.date.localeCompare(b.date) || PH.indexOf(a.phase) - PH.indexOf(b.phase));
  fs.writeFileSync(FILE.rolling, `// ============================================================
//  DYNASTY ROLLING RANKINGS — ARCHIV
// ============================================================
//  Verlauf der MFHFBs Dynasty Ranks (data/rankings.js), chronologisch.
//  Drei Punkte pro Saison (phase start / mid / end der Regular Season) schreibt
//  leagues/tthq/scripts/dynasty-ranks.js. Punkte ohne phase sind hochgeladene
//  Zwischenstände. Ältere Liste nachtragen: import-dynasty-list.js verlauf …
//
//  Shape: DYNASTY_ROLLING = [ { date, label, season?, phase?, ranks: {name: rank} }, ... ]
// ============================================================

const DYNASTY_ROLLING = [
${sorted.map(s => '  ' + JSON.stringify(s)).join(',\n')}
];
`, 'utf8');
}

function writeState(st) {
  // eine Zeile je Liste, damit Änderungen im Repo lesbar bleiben
  const lists = Object.entries(st.lists).map(([id, l]) => `  ${JSON.stringify(id)}: ${JSON.stringify(l)}`).join(',\n');
  fs.writeFileSync(FILE.state, `{\n"about": ${JSON.stringify(st.about)},\n"mix": ${JSON.stringify(st.mix)},\n"fixed": ${JSON.stringify(st.fixed)},\n${st.placed && Object.keys(st.placed).length ? `"placed": ${JSON.stringify(st.placed)},\n` : ''}"lists": {\n${lists}\n}\n}\n`, 'utf8');
}

module.exports = { FILE, DATA, DAY, iso, label, dates, calendar, readRanks, readRolling, readState, toIso, writeRanks, writeRolling, writeState };
