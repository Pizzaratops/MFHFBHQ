#!/usr/bin/env node
// Prüft „Meine Teams“: Turnierbaum-Logik mit gestellten Fällen, dann die Listen mit den echten Daten im Repo.
// Aufruf: node meine-teams/check.js
const fs = require('fs'), path = require('path'), vm = require('vm'), assert = require('assert');
const ROOT = path.join(__dirname, '..');
const { espnPlayoffs, sleeperPlayoffs } = require(path.join(ROOT, 'leagues/bwp/scripts/lib/playoff-stand.js'));
const M = require('./model.js');

// ---------- ESPN: 6 von 10 Teams, Hauptrunde bis W14, Finale W17 ----------
const team = (id, extra) => ({ id, name: 'Team ' + id, record: { overall: { wins: id, losses: 1, ties: 0 } }, roster: { entries: [{ n: 'Starter ' + id, s: true }, { n: 'Bank ' + id, s: false }] }, eliminated: false, ...extra });
const map = e => ({ name: e.n, pos: 'WR', nfl: 'CHI', isStarter: e.s, status: null });
const wb = (p, h, a, winner = 'UNDECIDED') => ({ matchupPeriodId: p, playoffTierType: 'WINNERS_BRACKET', home: { teamId: h }, away: a ? { teamId: a } : undefined, winner });
const espn = (schedule, week, isPublic = true, teams = [1, 2, 3, 4, 5, 6, 7].map(i => team(i))) => ({ scoringPeriodId: week, status: { currentMatchupPeriod: week }, teams, schedule, settings: { isPublic, scheduleSettings: { matchupPeriodCount: 14, playoffTeamCount: 6 } } });
const r1 = [wb(15, 1), wb(15, 3, 6, 'AWAY'), wb(15, 4, 5, 'HOME'), wb(15, 2)];
const semi = espn([...r1, wb(16, 1, 6), wb(16, 2, 4)], 16);
let x = espnPlayoffs(semi, 1, map);
assert.deepStrictEqual([x.state, x.round, x.left, x.opp, x.oppRecord], ['drin', 'Halbfinale', 2, 'Team 6', '6-1-0']);
assert.deepStrictEqual(x.oppStarters, [['Starter 6', 'WR', 'CHI', null]]);
assert.strictEqual(espnPlayoffs({ ...semi, settings: { ...semi.settings, isPublic: false } }, 1, map).oppStarters, undefined, 'privater Kader darf nicht ins Repo');
assert.strictEqual(espnPlayoffs(semi, 3, map).state, 'raus');
assert.strictEqual(espnPlayoffs(semi, 7, map).state, 'raus');
assert.strictEqual(espnPlayoffs(espn(r1, 15), 2, map).state, 'bye');
assert.strictEqual(espnPlayoffs(espn([], 12), 2, map), null);
x = espnPlayoffs(espn([...r1, wb(16, 1, 6, 'HOME')], 17), 1, map);
assert.deepStrictEqual([x.state, x.round, x.opp], ['drin', 'Finale', null]);
assert.strictEqual(espnPlayoffs(espn([wb(17, 1, 2, 'HOME')], 17), 1, map).state, 'sieg');
assert.strictEqual(espnPlayoffs(espn([wb(17, 1, 2, 'HOME')], 17), 2, map).state, 'raus');
const guillotine = espn([], 16, false, [team(1), team(2, { eliminated: true }), team(3)]);
assert.deepStrictEqual([espnPlayoffs(guillotine, 1).state, espnPlayoffs(guillotine, 1).alive, espnPlayoffs(guillotine, 2).state], ['guillotine', 2, 'raus']);

// ---------- Sleeper ----------
const tree = [{ r: 1, m: 1, t1: 3, t2: 4, w: 3, l: 4 }, { r: 1, m: 2, t1: 2, t2: 5, w: 5, l: 2 }, { r: 2, m: 3, t1: 6, t2: 3 }, { r: 2, m: 4, t1: 1, t2: 5 }, { r: 2, m: 5, t1: 4, t2: 2, p: 5 }, { r: 3, m: 6, p: 1 }, { r: 3, m: 7, p: 3 }];
const names = { 1: 'A', 5: 'E' }, sl = (t, id) => sleeperPlayoffs(t, 16, id, names, {}, () => []);
assert.deepStrictEqual([sl(tree, 1).state, sl(tree, 1).round, sl(tree, 1).opp, sl(tree, 1).orid], ['drin', 'Halbfinale', 'E', 5]);
assert.strictEqual(sl(tree, 2).state, 'raus');
assert.strictEqual(sl(tree, 9).state, 'raus');
const end = (p, w) => tree.concat({ r: 3, m: 8, t1: 1, t2: 6, p, w, l: w && (w === 1 ? 6 : 1) });
assert.strictEqual(sl(end(1, 1), 1).state, 'sieg');
assert.strictEqual(sl(end(1, 6), 1).state, 'raus');
assert.strictEqual(sl(end(3, undefined), 1).state, 'p3');

// ---------- Zeiten ----------
assert.strictEqual(new Date(M.fromNewYork('2026-12-25', '20:15')).toISOString(), '2026-12-26T01:15:00.000Z');
assert.strictEqual(new Date(M.fromNewYork('2026-09-13', '13:00')).toISOString(), '2026-09-13T17:00:00.000Z');
assert.strictEqual(M.nightOf(Date.parse('2026-12-25T00:50:00+01:00'), 'Europe/Berlin'), '2026-12-24');
assert.strictEqual(M.nightOf(Date.parse('2026-12-25T10:05:00+01:00'), 'Europe/Berlin'), '2026-12-25');

// ---------- Versionsnummern ----------
// index.html lädt die eigenen Dateien mit ?v=<Prüfsumme>. Ohne neue Nummer mischt der Browser bis zu 10 Minuten
// lang die neue Seite mit alten Skripten, dann startet sie nicht (so passiert am 25.12.2026).
const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
for (const f of ['style.css', 'model.js', 'app.js']) {
  const v = require('crypto').createHash('sha1').update(fs.readFileSync(path.join(__dirname, f), 'utf8').replace(/\r\n/g, '\n')).digest('hex').slice(0, 8);
  assert.ok(html.includes(`"${f}?v=${v}"`), `index.html: bitte "${f}?v=${v}" eintragen, ${f} wurde geändert`);
}

// ---------- Echte Daten ----------
const src = fs.readFileSync(path.join(__dirname, 'app.js'), 'utf8'), D = {};
for (const [, key, file, name] of src.matchAll(/(\w+): \['([\w\-/]+)', '(\w+)'\]/g)) { const c = {}; vm.runInNewContext(fs.readFileSync(path.join(ROOT, file + '.js'), 'utf8') + `\n;this.X = ${name};`, c); D[key] = c.X; }
const fo = path.join(ROOT, '..', 'src-nbafo/data/fantrax.json'); // liegt in einem anderen Repo, ohne Datei fehlen nur die NBAFO-Zeilen
if (fs.existsSync(fo)) D.nbafo = JSON.parse(fs.readFileSync(fo, 'utf8'));
const games = { nfl: M.nflGames(D.ma), nba: M.nbaGames(D.nbaSchedule) }, first = M.nightOf(Date.now(), 'Europe/Berlin');
for (const p of M.PEOPLE) {
  const N = M.nfl(p, D), B = M.nba(p, D);
  console.log(`\n${p.key}: Woche ${N.week}, noch ${N.left} Siege bis zum Titel, vorbei: ${N.done.map(d => d.name).join(', ')}`);
  for (const r of [...N.rows, ...B.rows]) console.log(` ${r.tag.padEnd(4)} ${r.name} | ${r.sub} | ${r.score ? r.score.join(':') : r.proj ? r.proj.toFixed(1) : ''} | ${M.nights(r, games[r.sport], first).map(x => `${x.night.slice(5)} ${x.me.length}${x.opp ? ':' + x.opp.length : ''}`).join(' · ')}`);
  if (B.failed.length) console.log(' nicht erreichbar:', B.failed.join(', '));
}
console.log('\nAlles in Ordnung.');
