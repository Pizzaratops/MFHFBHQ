#!/usr/bin/env node
// ============================================================
//  DYNASTY BOARD + VERLAUF — zwei feste Stände pro Saison
// ============================================================
//  Schreibt sports/nfl/data/dynasty-board.js neu und hält denselben Stand als
//  Punkt in sports/nfl/data/dynasty-rolling.js fest, für beide Football-Ligen:
//    Saisonstart = Dienstag vor Week 1, Saisonende = Dienstag nach Week 18.
//  Mehr Punkte soll es pro Saison nicht geben (sonst wird der Verlauf zu voll).
//  Ein weiterer Lauf für dieselbe Saison und Phase ersetzt den vorhandenen Punkt.
//
//  Die Ränge kommen aus sync-trade-values.js (TV_RANKS): dieselben Quellen und
//  dieselbe Mischung wie im Trade Analyzer, nur als Platz statt als Wert.
//
//  Usage (Workflow nfl-trade-values.yml, jeden Dienstag):
//    node sports/nfl/scripts/snapshot-dynasty.js ranks.json auto    schreibt nur, wenn ein Termin fällig ist
//    node sports/nfl/scripts/snapshot-dynasty.js ranks.json start   sofort (bis 60 Tage um den Termin)
//    node sports/nfl/scripts/snapshot-dynasty.js ranks.json ende    ebenso
// ============================================================

const fs = require('fs');
const path = require('path');

const DATA = process.env.DYN_DATA || path.join(__dirname, '..', 'data');
const BOARD = path.join(DATA, 'dynasty-board.js'), ROLLING = path.join(DATA, 'dynasty-rolling.js');
const DAY = 864e5;
const LABEL = { start: 'Saisonstart', end: 'Saisonende' };
const [, , ranksFile, mode = 'auto'] = process.argv;
const now = process.env.DYN_NOW ? Date.parse(process.env.DYN_NOW) : Date.now();
const iso = t => new Date(t).toISOString().slice(0, 10);
const load = (file, name) => (fs.existsSync(file) ? new Function(`${fs.readFileSync(file, 'utf8')};return ${name};`)() : []);
const normKey = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
  .replace(/\b(jr|sr|ii|iii|iv|v)\b\.?/g, '').replace(/[^a-z0-9]/g, '');

// Week 1 beginnt am Donnerstag nach Labor Day (erster Montag im September), Week 18 endet 17 Wochen später.
const kickoff = y => Date.UTC(y, 8, 4 + (8 - new Date(Date.UTC(y, 8, 1)).getUTCDay()) % 7);
const dates = y => [{ season: y, phase: 'start', at: kickoff(y) - 2 * DAY }, { season: y, phase: 'end', at: kickoff(y) + 124 * DAY }];
const RETRY = 21; // Tage, in denen ein verpasster Termin nachgeholt wird (drei Dienstage)

const fail = msg => { console.error(msg); process.exit(1); };
const done = msg => { console.log(msg); process.exit(0); };

if (!['auto', 'start', 'ende'].includes(mode)) fail(`Unbekannter Modus „${mode}“ (auto, start oder ende).`);
const rolling = load(ROLLING, 'DYNASTY_ROLLING');
const year = new Date(now).getUTCFullYear(), all = [year - 1, year, year + 1].flatMap(dates);
let target;
if (mode === 'auto') {
  target = all.find(d => now >= d.at && now < d.at + RETRY * DAY);
  const have = target && rolling.find(s => s.season === target.season && s.phase === target.phase);
  if (!target || (have && Date.parse(have.date) >= target.at)) done(`Dynasty Board: nichts fällig, nächster Termin ${iso(all.find(d => d.at > now).at)}.`);
} else {
  target = all.filter(d => d.phase === (mode === 'ende' ? 'end' : 'start')).sort((a, b) => Math.abs(now - a.at) - Math.abs(now - b.at))[0];
  if (Math.abs(now - target.at) > 60 * DAY) fail(`${LABEL[target.phase]} ${target.season} (${iso(target.at)}) ist mehr als 60 Tage entfernt, nichts geschrieben.`);
}
const label = `${LABEL[target.phase]} ${target.season}`;

if (!ranksFile || !fs.existsSync(ranksFile)) fail(`${label} ist fällig, aber die Ränge fehlen (sync-trade-values.js mit TV_RANKS).`);
const R = JSON.parse(fs.readFileSync(ranksFile, 'utf8'));
if (R.sources.length < 4 || R.players.length < 300) fail(`${label}: nur ${R.sources.length} Quellen / ${R.players.length} Spieler, nichts geschrieben.`);
if (mode === 'auto' && R.errors.length && now < target.at + (RETRY - 7) * DAY) done(`${label}: ${R.errors.length} Quelle(n) ausgefallen, neuer Versuch am nächsten Dienstag.`);

// Namen bleiben, wie sie im letzten Board standen (der Sleeper-Sync von DOPE richtet sich danach)
const prev = load(BOARD, 'DYNASTY_BOARD');
const byId = new Map(prev.filter(p => p.id).map(p => [p.id, p.name])), byKey = new Map(prev.map(p => [normKey(p.name), p.name]));
const board = R.players.map((p, i) => ({ name: byId.get(p.id) || byKey.get(normKey(p.name)) || p.name, team: p.team, pos: p.pos, avg: i + 1, src: p.src, n: p.n, id: p.id }));
const meta = { date: iso(now), season: target.season, phase: target.phase, label, sources: R.sources };

fs.writeFileSync(BOARD, `// ============================================================
//  DYNASTY_BOARD — Dynasty-Rangliste aus mehreren Quellen
// ============================================================
//  AUTO-GENERIERT von sports/nfl/scripts/snapshot-dynasty.js, zweimal pro
//  Saison (Start und Ende der Regular Season). Stand: ${meta.date} (${label}).
//
//  avg = Platz im Mix aller Quellen (1, 2, 3 …), src = Platz je Quelle in der
//  Reihenfolge von DYNASTY_BOARD_META.sources (null = dort nicht gelistet),
//  n = Zahl der Quellen, id = Sleeper-ID. ${board.length} Spieler.
//  Quellen: ${R.sources.map(s => s.name).join(', ')}.
//  Values by RosterAudit.com (https://rosteraudit.com) u. a.
// ============================================================

const DYNASTY_BOARD_META = ${JSON.stringify(meta)};

const DYNASTY_BOARD = ${JSON.stringify(board)};
`, 'utf8');

const next = rolling.filter(s => !(s.season === target.season && s.phase === target.phase))
  .concat({ season: target.season, phase: target.phase, date: meta.date, label, src: 'Mix', rankings: board.map(({ name, pos, avg }) => ({ name, pos, avg })) })
  .sort((a, b) => a.season - b.season || (a.phase === 'end') - (b.phase === 'end'));
fs.writeFileSync(ROLLING, `// ============================================================
//  DYNASTY_ROLLING — Dynasty-Rang über die Jahre
// ============================================================
//  Zwei Punkte pro Saison: phase "start" und "end" der Regular Season.
//  Neue Punkte schreibt sports/nfl/scripts/snapshot-dynasty.js (src "Mix").
//  avg = Platz unter allen QB/RB/WR/TE zu diesem Zeitpunkt.
//
//  Herkunft der älteren Punkte:
//   - Saisonstart 2021–2026: hochgeladene Ranglisten (src "Upload").
//   - Saisonende 2021–2025: Archiv der FantasyPros-Rangliste (1QB, Stand je
//     nach Week 18), aus den offenen Daten von DynastyProcess, nachgetragen
//     am 22.12.2026 (src "FantasyPros").
// ============================================================

const DYNASTY_ROLLING = [
${next.map(s => '  ' + JSON.stringify(s)).join(',\n')}
];
`, 'utf8');
console.log(`${label} geschrieben (${meta.date}): ${board.length} Spieler aus ${R.sources.length} Quellen, Verlauf jetzt mit ${next.length} Punkten.`);
