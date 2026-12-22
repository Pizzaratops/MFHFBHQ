#!/usr/bin/env node
// ============================================================
//  MATCHUP-SNAPSHOTS (Foodball + DOPE) — Vorab-Projektion je Woche sichern
// ============================================================
//  Sichert einmal pro Woche die Projektion („Mix“, aktuelles Lineup) aller
//  Teams nach leagues/<liga>/data/matchup-snapshots.js. Nach dem Spieltag
//  zeigt die Matchup-Seite damit „Proj. gegen Ist“ und die Trefferquote.
//
//  Läuft in jedem 2-Stunden-Lauf mit (bwp-live.yml, dope-sync.yml), schreibt
//  aber nur im Fenster Mittwoch 10 Uhr bis zum ersten Kickoff der Woche.
//  Fällt ein Lauf aus, übernimmt der nächste. Teams, deren Paarung erst später
//  feststeht (Playoffs), kommen nach. Vorhandene Einträge bleiben unverändert,
//  ein Snapshot ist eine „vorher“-Aufnahme.
//  (Bis 22.12.2026: zwei fast gleiche Skripte mit eigenem Mittwochs-Workflow.)
//
//  Rechnet mit derselben Engine wie die Seite (sports/nfl/matchup-engine.js),
//  nur mit Dateien aus dem Repo, ohne Netz und ohne Secrets.
//
//  Usage: node sports/nfl/scripts/snapshot-matchups.js bwp|dope [--force]
//         --force = ohne Zeitfenster · NOW=2026-12-23T10:30:00Z für Tests
// ============================================================

const fs = require('fs');
const path = require('path');

const HUB = path.join(__dirname, '..', '..', '..');
const lg = process.argv[2], force = process.argv.includes('--force');
if (!['bwp', 'dope'].includes(lg)) { console.error('Usage: snapshot-matchups.js bwp|dope [--force]'); process.exit(1); }
const DATA = path.join(HUB, 'leagues', lg, 'data'), OUT = path.join(DATA, 'matchup-snapshots.js');
const now = process.env.NOW ? new Date(process.env.NOW) : new Date();

const load = (file, name) => (fs.existsSync(file) ? new Function(`${fs.readFileSync(file, 'utf8')};return typeof ${name} !== 'undefined' ? ${name} : null;`)() : null);
const D = (file, name) => load(path.join(DATA, file + '.js'), name);
// Uhrzeit in einer Zeitzone → Date (sommerzeitsicher)
function zoned(day, time, timeZone) {
  const [y, m, d] = day.split('-').map(Number), [hh, mm] = time.split(':').map(Number), guess = Date.UTC(y, m - 1, d, hh, mm);
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' }).formatToParts(new Date(guess)).map(x => [x.type, Number(x.value)]));
  return new Date(2 * guess - Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute));
}

const SCHEDULE = D('schedule', 'SCHEDULE') || {}, SCORES = D('weekly-scores', 'WEEKLY_SCORES') || {}, teams = D('teams', 'LEAGUE_TEAMS') || [];
const season = Object.keys(SCHEDULE).sort().pop();
const weeks = Object.keys(SCHEDULE[season] || {}).map(Number).sort((a, b) => a - b);
const week = weeks.find(w => !(((SCORES[season] || {})[w]) || []).length);
if (week == null) { console.log('Keine offene Woche im Spielplan.'); process.exit(0); }

// Fenster: Mittwoch 10 Uhr Berlin vor dem ersten Kickoff bis zum Kickoff
const MA = load(path.join(HUB, 'sports', 'nfl', 'data', 'matchup-advantage.js'), 'MATCHUP_ADVANTAGE');
const games = (MA && String(MA.season) === String(season) && MA.schedule && MA.schedule[week]) || [];
const kick = games.filter(g => g.day).map(g => zoned(g.day, g.time || '13:00', 'America/New_York')).sort((a, b) => a - b)[0];
if (!force) {
  if (!kick) { console.log(`Woche ${week}: kein NFL-Spielplan, kein Snapshot.`); process.exit(0); }
  const day = new Date(kick.getTime() - 6 * 3600e3); // US-Kalendertag
  day.setUTCDate(day.getUTCDate() - (day.getUTCDay() - 3 + 7) % 7);
  const open = zoned(day.toISOString().slice(0, 10), '10:00', 'Europe/Berlin');
  if (now < open || now >= kick) { console.log(`Woche ${week}: Snapshot-Fenster ${open.toISOString()} bis ${kick.toISOString()}, jetzt nichts zu tun.`); process.exit(0); }
}

const league = load(path.join(HUB, 'js', 'leagues.js'), 'LEAGUES').find(l => l.key === lg);
const eng = require('../matchup-engine.js').create({
  projections: D('projections', 'PLAYER_PROJECTIONS'), stats: D('player-stats', 'PLAYER_SEASON_STATS'), rosters: D('rosters-live', 'ROSTERS_LIVE'),
  slots: league.lineupSlots || (D('league-info', 'LEAGUE_INFO') || {}).rosterPositions || null,
});
if (!eng.canProject) { console.error('❌ Keine Projektionen.'); process.exit(1); }

const all = D('matchup-snapshots', 'MATCHUP_SNAPSHOTS') || {};
const snaps = ((all[season] = all[season] || {})[week] = all[season][week] || {});
const r1 = v => Math.round(v * 10) / 10;
let written = 0;
SCHEDULE[season][week].flatMap(m => [m.home, m.away]).forEach(id => {
  const team = teams.find(t => t.id === id);
  if (!team || snaps[id]) return;
  const p = eng.teamWeekProjection(team, 'mix', 'current', week);
  snaps[id] = {
    capturedAt: now.toISOString(), lineup: 'current', mode: 'mix', teamMean: r1(p.mean),
    starters: eng.assignSlots(p.starters).map(s => ({ slot: s.slot, name: s.player ? s.player.name : null, pos: s.player ? s.player.pos : null, mean: s.player ? r1(s.player.ms.mean) : null })),
  };
  written++;
});
console.log(`${lg} Woche ${week}: ${written} neue Team-Snapshots (${Object.keys(snaps).length}/${SCHEDULE[season][week].length * 2}).`);
if (!written) process.exit(0);
fs.writeFileSync(OUT, `// ============================================================
//  MATCHUP_SNAPSHOTS — serverseitig gesicherte Vorab-Projektionen
// ============================================================
//  AUTO-GENERIERT von sports/nfl/scripts/snapshot-matchups.js (läuft in jedem
//  2-Stunden-Lauf mit, schreibt nur Mittwoch 10 Uhr bis Kickoff). Nicht von
//  Hand editieren, vorhandene Einträge werden nie überschrieben.
//  Zuletzt geändert: ${now.toISOString()}
//
//  MATCHUP_SNAPSHOTS[season][week][teamId] = {
//    capturedAt, lineup, mode, teamMean, starters: [{slot,name,pos,mean}]
//  }
//  Ergänzend nutzt die Seite lokale Snapshots aus dem Browser (localStorage).
// ============================================================

const MATCHUP_SNAPSHOTS = ${JSON.stringify(all, null, 1)};
`, 'utf8');
