#!/usr/bin/env node
'use strict';
// ============================================================
//  TEST DER NAMENSREGEL — node core/names-test.js
// ============================================================
//  Prüft core/names.js samt Alias-Listen für Basketball und Football:
//    1. alle bekannten Schreibweisen eines Spielers ergeben EINEN Schlüssel
//    2. verschiedene Spieler bleiben getrennt (alle Porters, Gueyes, Martins …), auch in den echten Kadern
//    3. Suchfelder finden den Spieler, egal wie man tippt
//    4. Python (names.py) rechnet dieselben Schlüssel aus wie JavaScript
//    5. die Namensprüfungen (check-names.js) finden neue Schreibweisen und verwechseln niemanden
//  Nach jeder Änderung an core/names.js oder einer Alias-Liste laufen lassen.
// ============================================================

const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const HUB = path.join(__dirname, '..');
const NAMES = require('./names.js');
const nba = require('../sports/nba/scripts/lib/names');
const nfl = require('../sports/nfl/names.js');

let fails = 0, checks = 0;
const ok = (cond, text) => { checks++; if (!cond) { fails++; console.log(`  FEHLER  ${text}`); } };
const load = (file, name) => nba.load(path.join(HUB, file), [name])[name];

// ---------- 1. Eine Zeile je Spieler, alle Schreibweisen ----------
const NBA = [
  ['Luka Dončić', 'Luka Doncic', 'LUKA DONCIC', 'Luka  Dončić '], ['Nikola Jokić', 'Nikola Jokic'], ['Alex Sarr', 'Alexandre Sarr'],
  ['Trey Murphy III', 'Trey Murphy', 'Trey Murphy, III'],
  ['Michael Porter Jr.', 'Michael Porter Jr', 'Michael Porter', 'Michael Porter, Jr.', 'Mike Porter Jr.'],
  ['Kevin Porter Jr.', 'Kevin Porter Jr', 'Kevin Porter', 'Kevin Porter, Jr.'], ['Craig Porter Jr.', 'Craig Porter Jr', 'Craig Porter'],
  ['Otto Porter Jr.', 'Otto Porter Jr', 'Otto Porter'], ['Jontay Porter'],
  ['Jaren Jackson Jr.', 'Jaren Jackson Jr', 'Jaren Jackson'], ['Jabari Smith Jr.', 'Jabari Smith'], ['Tim Hardaway Jr.', 'Tim Hardaway Jr'],
  ['Gary Payton II', 'Gary Payton'], ['Dereck Lively II', 'Dereck Lively'], ['Robert Williams III', 'Robert Williams', 'Rob Williams III'],
  ['Ronald Holland II', 'Ron Holland', 'Ron Holland II'], ['Terrence Shannon Jr.', 'Terrence Shannon Jr', 'Terrence Shannon'], ['Lonnie Walker IV', 'Lonnie Walker'],
  ['Herbert Jones', 'Herb Jones'], ['Nic Claxton', 'Nicolas Claxton', 'Nick Claxton'], ['Cam Johnson', 'Cameron Johnson'], ['Bub Carrington', 'Carlton Carrington'],
  ['Luguentz Dort', 'Lu Dort'], ['P.J. Washington', 'PJ Washington', 'P.J. Washington Jr.'], ["De'Aaron Fox", 'De’Aaron Fox', 'DeAaron Fox'],
  ['Shai Gilgeous-Alexander', 'Shai Gilgeous Alexander'], ['Nikola Đurišić', 'Nikola Durisic', 'Nikola Djurisic'], ['Dennis Schröder', 'Dennis Schroder', 'Dennis Schroeder'],
  ['Moussa Diabaté', 'Moussa Diabate'], ['Kristaps Porziņģis', 'Kristaps Porzingis'], ['Alperen Şengün', 'Alperen Sengun'], ['Yanic Konan Niederhäuser', 'Yanic Niederhauser'],
  ['Scotty Pippen Jr.', 'Scottie Pippen Jr.', 'Scotty Pippen'], ['Olivier-Maxence Prosper', 'O-Max Prosper'], ['Hansen Yang', 'Yang Hansen'], ['GG Jackson II', 'GG Jackson', 'Gregory Jackson'],
  ['J.R. Smith', 'JR Smith'], ['Mouhamed Gueye'], ['Mouhamadou Gueye'], ['Jalen Williams'], ['Jaylin Williams'], ['Jalen Johnson'], ['Keldon Johnson'], ['Kai Jones'], ['Dru Smith'],
];
const NFL = [
  ['Marvin Harrison Jr.', 'Marvin Harrison Jr', 'Marvin Harrison'], ['Brian Thomas Jr.', 'Brian Thomas'], ['Kenneth Walker III', 'Ken Walker III', 'Kenneth Walker'],
  ['Kenneth Gainwell', 'Kenny Gainwell'], ['Joshua Palmer', 'Josh Palmer'], ['Marquise Brown', 'Hollywood Brown'], ['A.J. Brown', 'AJ Brown'], ['Amon-Ra St. Brown', 'Amon Ra St Brown'],
  ['Zonovan Knight', 'Bam Knight'], ["Ja'Marr Chase", 'Ja’Marr Chase', 'JaMarr Chase'], ['Michael Pittman Jr.', 'Michael Pittman'], ['Michael Penix Jr.', 'Michael Penix'],
  ['Deebo Samuel Sr.', 'Deebo Samuel'], ['James Cook III', 'James Cook'], ['Chig Okonkwo', 'Chigoziem Okonkwo'], ['Gabe Davis', 'Gabriel Davis'], ['Will Fuller V', 'William Fuller V', 'Will Fuller'],
  ['Matthew Hibner', 'Matt Hibner'], ['Drew Ogletree', 'Andrew Ogletree'], ['Josh Allen'], ['Keenan Allen'], ['Chase Brown'], ['Mike Evans'], ['Mitchell Evans'],
];
for (const [sport, key, groups] of [['NBA', nba.keyOf, NBA], ['NFL', nfl.key, NFL]]) {
  const seen = new Map();
  groups.forEach(g => {
    const keys = [...new Set(g.map(key))];
    ok(keys.length === 1, `${sport}: ${g.join(' / ')} → ${keys.join(' | ')}`);
    ok(!seen.has(keys[0]), `${sport}: ${g[0]} und ${seen.get(keys[0])} fallen zusammen`);
    seen.set(keys[0], g[0]);
  });
}

// College: ohne Kurzformen, dort gibt es echte Namensvetter
{
  const cbb = NAMES.keyer({}, NAMES.base);
  [['Nic Anderson', 'Nick Anderson'], ['Nicholas Randall', 'Nick Randall']].forEach(([a, b]) => ok(cbb(a) !== cbb(b), `College: ${a} und ${b} fallen zusammen`));
  [['Jamie Kaiser Jr.', 'Jamie Kaiser, Jr.', 'Jamie Kaiser'], ['Joaquim Boumtje Boumtje', 'Joaquim Boumtje-Boumtje']].forEach(g => ok(new Set(g.map(cbb)).size === 1, `College: ${g.join(' / ')}`));
}

// ---------- 2. Echte Kader: jeder Spieler ein eigener Schlüssel ----------
const unique = (label, list, key) => {
  const m = new Map();
  list.forEach(n => { const k = key(n); ok(!m.has(k) || m.get(k) === n, `${label}: ${n} und ${m.get(k)} haben denselben Schlüssel`); m.set(k, n); });
  ok(list.length > 100, `${label}: nur ${list.length} Namen gelesen`);
  return list.length;
};
const roster = Object.values((load('sports/nba/data/nba-rosters.js', 'NBA_ROSTERS') || { teams: {} }).teams).flat().map(p => p.n);
const nNba = unique('NBA-Kader', [...new Set(roster)], nba.keyOf);
const posName = p => `${p.name}`; // Defenses heißen je Team verschieden, stören also nicht
const nNfl = ['bwp', 'dope'].map(l => unique(`NFL-Kader ${l}`, [...new Set(Object.values(load(`leagues/${l}/data/rosters-live.js`, 'ROSTERS_LIVE') || {}).flat().map(posName))], nfl.key));

// ---------- 3. Suche ----------
const SEARCH = [
  ['doncic', 'Luka Dončić'], ['dončić', 'Luka Doncic'], ['jokic', 'Nikola Jokić'], ['alexandre sarr', 'Alex Sarr'], ['alex sarr', 'Alexandre Sarr'], ['alexand', 'Alexandre Sarr'],
  ['trey murphy', 'Trey Murphy III'], ['murphy iii', 'Trey Murphy III'], ['trey murphy iii', 'Trey Murphy'], ['porter jr', 'Kevin Porter Jr.'], ['porter jr.', 'Michael Porter Jr'], ['michael porter jr', 'Michael Porter'],
  ['kevin porter jr.', 'Kevin Porter'], ['craig porter', 'Craig Porter Jr.'], ['pj wash', 'P.J. Washington'], ['p.j. wash', 'PJ Washington'], ["de'aaron", 'De’Aaron Fox'], ['deaaron', "De'Aaron Fox"],
  ['gilgeous alexander', 'Shai Gilgeous-Alexander'], ['gilgeous-alex', 'Shai Gilgeous-Alexander'], ['herbert jones', 'Herb Jones'], ['herb jones', 'Herbert Jones'], ['schroder', 'Dennis Schröder'],
  ['bub carr', 'Carlton Carrington'], ['carlton carr', 'Bub Carrington'], ['murphy trey', 'Trey Murphy III'], ['durisic', 'Nikola Đurišić'], ['sar', 'Alex Sarr'], ['', 'Alex Sarr'],
];
SEARCH.forEach(([q, n]) => ok(NAMES.search(q, nba.keyOf)(n), `Suche „${q}“ findet ${n} nicht`));
[['doncic', 'Nikola Jokić'], ['kevin porter', 'Michael Porter Jr.'], ['michael porter jr', 'Kevin Porter Jr.'], ['trey murphy', 'Trey Lyles'], ['alex sarr', 'Alex Caruso']]
  .forEach(([q, n]) => ok(!NAMES.search(q, nba.keyOf)(n), `Suche „${q}“ findet fälschlich ${n}`));
[['marvin harrison', 'Marvin Harrison Jr.'], ['harrison jr', 'Marvin Harrison Jr.'], ['kenneth walker', 'Ken Walker III'], ['kenne', 'Kenneth Walker III'], ['hollywood', 'Hollywood Brown'], ['hollywood brown', 'Marquise Brown'], ['aj brown', 'A.J. Brown'], ['st. brown', 'Amon-Ra St. Brown'], ['jamarr', "Ja'Marr Chase"]]
  .forEach(([q, n]) => ok(nfl.search(q)(n), `Suche „${q}“ findet ${n} nicht`));

// ---------- 4. Python = JavaScript ----------
const all = [...new Set([...NBA.flat(), ...roster, ...Object.keys(load('sports/nba/data/live-projections.js', 'LIVE_PROJECTIONS') || {}), ...(load('leagues/tthq/data/hashtag.js', 'HASHTAG_RANKINGS') || []).map(r => r[1])])].filter(n => !n.includes('\n'));
let nPy = 0;
try {
  const out = execFileSync('python3', [path.join(HUB, 'sports/nba/scripts/lib/names.py')], { input: all.join('\n'), encoding: 'utf8' }).split('\n');
  all.forEach((n, i) => { ok(out[i] === nba.keyOf(n), `Python: ${n} → ${out[i]}, JavaScript → ${nba.keyOf(n)}`); nPy++; });
} catch (e) { ok(false, `Python nicht prüfbar: ${e.message.split('\n')[0]}`); }

// ---------- 5. Namensprüfung mit erfundenen Schreibweisen ----------
const { compare, espn } = require('../sports/nba/scripts/check-names.js');
const swap = (from, to) => { // die Kader als Quelle, ein Spieler falsch geschrieben
  const p = espn.find(x => x.key === nba.keyOf(from)); if (!p) return null;
  const safe = new Map(), open = []; compare('Test', espn.map(x => [x === p ? to : x.name, x.team]), safe, open);
  return { safe: [...safe.values()].map(v => v.target.name), open, name: p.name };
};
[['Luka Doncic', 'Luka Donic'], ['Nikola Jokic', 'Nikola Jockic'], ['Trey Murphy III', 'Kenneth Murphy III'], ['Alperen Sengun', 'Alperen Senguen']].forEach(([from, to]) => {
  const r = swap(from, to); if (!r) return; // spielt gerade nicht in der NBA
  ok(r.safe.length === 1 && r.safe[0] === r.name && !r.open.length, `Namensprüfung: ${to} nicht als ${from} erkannt (${JSON.stringify(r).slice(0, 160)})`);
});
{ const safe = new Map(), open = []; compare('Test', espn.map(x => [x.name, x.team]).concat([['Max Mustermann', 'BOS'], ['Kevin Porter III', 'BOS']]), safe, open); ok(!safe.size && !open.length, 'Namensprüfung: ordnet Fremde zu, obwohl niemand fehlt'); }

// Football: Marvin Harrison unter einem Spitznamen, und ein fehlender Spieler ohne Ersatz
{
  const F = require('../sports/nfl/scripts/check-names.js'), base = F.league('dope'), rows = base.filter((p, i) => base.findIndex(q => q.key === p.key) === i);
  const run = list => { const safe = [], open = []; F.compare('Test', base, list, safe, open); return { safe, open }; }, mh = rows.find(p => p.key === F.key('Marvin Harrison'));
  if (mh) {
    const r = run(rows.map(p => (p === mh ? F.row('Maserati Harrison', p.pos, p.team) : p)));
    ok(r.safe.length === 1 && r.safe[0].target.name === mh.name && !r.open.length, `Football: Spitzname nicht erkannt (${JSON.stringify(r).slice(0, 160)})`);
    const w = run(rows.filter(p => p !== mh)); ok(!w.safe.length && !w.open.length, 'Football: ordnet jemanden zu, obwohl kein Unbekannter da ist');
  }
}

console.log(`${fails ? `${fails} FEHLER` : 'Alles in Ordnung'}: ${checks} Prüfungen (${nNba} NBA-Kaderspieler, ${nNfl.join(' und ')} NFL-Kaderspieler, ${nPy} Namen in Python).`);
process.exit(fails ? 1 : 0);
