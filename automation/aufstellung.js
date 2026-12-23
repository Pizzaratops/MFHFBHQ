#!/usr/bin/env node
// ============================================================
//  AUFSTELLUNGS-CHECK (Foodball + DOPE, seit 23.12.2026)
// ============================================================
//  Wer startet einen leeren Platz, einen Spieler mit Bye oder einen, der Out,
//  auf IR oder gesperrt ist? Maßstab ist die Tanking-Regel (Regelwerk
//  Abschnitt 3). Läuft nach jedem Kader-Abruf (bwp-live.yml, dope-sync.yml).
//
//  1. Prüfen      Stand nach leagues/<liga>/data/lineup-check.js, die Startseite
//                 zeigt ihn als Karte (tools/nfl-lineup.js). Ab Mittwoch 10 Uhr,
//                 in den Playoffs nur Teams, die noch im Turnierbaum stehen.
//  2. Festhalten  Was beim Kickoff noch drinstand und rechtzeitig bekannt war (zwei
//                 Stunden vorher, bei Nachtspielen am Abend), kommt ins Protokoll (log).
//                 Daraus macht der Commish mit einem Tipp eine Verwarnung, von selbst
//                 passiert nichts.
//  Mails schreibt aufstellung-mail.js: Do 18:30 Uhr und Di 10 Uhr, nur wenn es
//  etwas gibt.
//
//  Frist = Kickoff des Spielers. Bei leerem Platz und Bye der Beginn des
//  Hauptspieltags (Sonntag 19 Uhr), danach das letzte Spiel der Woche.
//  Questionable ist erlaubt, Doubtful steht nur als Hinweis auf der Karte. Fällt
//  jemand erst kurz vor Kickoff aus, ist das laut Regelwerk kein Verstoß.
//  Abgesprochene Fälle trägt der Commish ein (✍️ Eintragen → Ausnahme).
//  Gesetzte Auto-Subs (nur DOPE, autoSub in js/leagues.js) stehen nicht in unseren
//  Daten, deshalb weisen Mail und Karte darauf hin.
//
//  Usage: node automation/aufstellung.js bwp|dope
//    NOW=2026-12-24T12:00:00Z   Uhrzeit für Tests
//    HUB_ROOT=…                 anderer Hub-Ordner (Test)
// ============================================================

const fs = require('fs');
const path = require('path');
const { HUB, load, site, zoned } = require('./lib/hub');
const W = require('../sports/nfl/lineup-text.js'), { when } = W, hour = d => W.clock(d).h;

const lg = process.argv[2];
if (!['bwp', 'dope'].includes(lg)) { console.error('Usage: aufstellung.js bwp|dope'); process.exit(1); }
const NOW = process.env.NOW ? new Date(process.env.NOW) : new Date(), H = 3600e3;
const FILE = `leagues/${lg}/data/lineup-check.js`;

const L = load('js/leagues.js', 'LEAGUES').find(l => l.key === lg), D = (f, n) => load(`leagues/${lg}/data/${f}.js`, n);
const TEAMS = D('teams', 'LEAGUE_TEAMS'), INFO = D('league-info', 'LEAGUE_INFO');
const team = id => TEAMS.find(t => t.id === id) || { name: id };
const canon = t => ({ WAS: 'WSH', JAC: 'JAX', LA: 'LAR' }[t] || t || 'FA');
const OUT = { O: 'ist Out', IR: 'steht auf IR', PUP: 'steht auf PUP', SUSP: 'ist gesperrt', SUSPENSION: 'ist gesperrt', NA: 'ist nicht verfügbar', DNR: 'ist nicht verfügbar', COV: 'ist nicht verfügbar' };

// ---------- Zeit ----------
const inTime = (since, end) => end - new Date(since) >= (hour(end) < 6 ? 4.25 : 2) * H; // Nachtspiel (02:15 Uhr): bis 22 Uhr bekannt

// ---------- NFL-Woche ----------
const MA = load('sports/nfl/data/matchup-advantage.js', 'MATCHUP_ADVANTAGE'), season = Number(MA.season), cal = {}, nflTeams = new Set();
Object.entries(MA.schedule || {}).forEach(([w, l]) => {
  l.forEach(g => { nflTeams.add(canon(g.home)); nflTeams.add(canon(g.away)); });
  const games = l.filter(g => g.day).map(g => ({ day: g.day, teams: [canon(g.away), canon(g.home)], at: zoned(g.day, g.time || '13:00', 'America/New_York') })).sort((a, b) => a.at - b.at);
  if (!games.length) return;
  const n = {}; games.forEach(g => { n[+g.at] = (n[+g.at] || 0) + 1; });
  const main = new Date(Number(Object.keys(n).sort((a, b) => n[b] - n[a] || a - b)[0])), first = games[0].at, last = games[games.length - 1].at; // main = Anstoß mit den meisten Spielen (Sonntag 19 Uhr)
  // geprüft wird ab Mittwoch 10 Uhr vor dem ersten Kickoff, vorher stimmen Status und Aufstellung oft noch nicht
  const wed = new Date(first.getTime() - 6 * H); wed.setUTCDate(wed.getUTCDate() - (wed.getUTCDay() - 3 + 7) % 7);
  cal[w] = { games, first, last, main, open: zoned(wed.toISOString().slice(0, 10), '10:00', 'Europe/Berlin') };
});
const running = Object.keys(cal).map(Number).sort((a, b) => a - b).find(w => NOW < cal[w].last.getTime() + 5 * H);

// ---------- Prüfen ----------
const SLOTS = (L.lineupSlots || (INFO || {}).rosterPositions || []).filter(s => !['BN', 'BE', 'IR', 'TAXI'].includes(s));
const slotName = s => (s === 'DEF' ? 'D/ST' : s === 'SUPER_FLEX' ? 'Superflex' : s === 'FLEX' ? 'Flex' : s);

function problems(id, roster, C) {
  const st = roster.filter(p => p.isStarter), rest = SLOTS.slice(), out = [], known = st.every(p => p.lu);
  st.forEach(p => { const i = rest.indexOf(p.lu); if (i >= 0) rest.splice(i, 1); });
  rest.slice(0, Math.max(0, SLOTS.length - st.length)).forEach((s, i) => out.push({ key: `${id}|leer|${s}|${i}`, type: 'leer', ...(known ? { slot: slotName(s) } : {}) }));
  st.forEach(p => {
    const nfl = canon(p.nfl), g = C.games.find(x => x.teams.includes(nfl)), base = { key: `${id}|${p.name}`, player: p.name, pos: p.pos === 'DST' ? 'D/ST' : p.pos, slot: slotName(p.lu || p.pos), nfl };
    if (!g) out.push({ ...base, type: nflTeams.has(nfl) ? 'bye' : 'frei' });
    else if (OUT[p.status]) out.push({ ...base, type: 'out', status: p.status, kickoff: g.at.toISOString() });
    else if (p.status === 'D') out.push({ ...base, type: 'wackelt', status: 'D', kickoff: g.at.toISOString() });
  });
  return out.map(x => ({ team: id, ...x, text: text(x) }));
}
const text = x => (x.type === 'leer' ? (x.slot ? `${x.slot}-Platz ist leer` : 'ein Startplatz ist leer') : `${x.player}${x.pos === 'D/ST' ? '' : ` (${x.pos})`} ${x.type === 'bye' ? 'hat Bye' : x.type === 'frei' ? 'hat kein NFL-Team' : x.type === 'wackelt' ? 'ist Doubtful' : OUT[x.status]}`);

function run() {
  const old = D('lineup-check', 'LINEUP_CHECK') || {};
  if (!running) { console.log('Keine laufende NFL-Woche.'); return null; }
  const week = NOW >= cal[running].open ? running : running - 1, C = cal[week];
  if (!C) { console.log(`Woche ${running}: Check ab ${when(cal[running].open)}.`); return null; }
  const M = site(), data = { LEAGUE_TEAMS: TEAMS, WEEKLY_SCORES: D('weekly-scores', 'WEEKLY_SCORES') || {}, SCHEDULE: D('schedule', 'SCHEDULE') || {}, LEAGUE_INFO: INFO || undefined, PLAYOFF_SCORES: D('playoff-scores', 'PLAYOFF_SCORES') || undefined, MATCHUP_ADVANTAGE: MA };
  const po = M.playoffs.poOf(L, data), playoffs = !!po.weekStart && week >= po.weekStart;
  const pairs = M.playoffs.weekGames(L, data, season, week).filter(g => !playoffs || g.label); // Playoffs: nur Spiele aus dem Turnierbaum
  const ids = [...new Set(pairs.flatMap(g => [g.home, g.away]))], same = Number(old.season) === season && old.week === week;
  const log = Number(old.season) === season ? { ...(old.log || {}) } : {};
  const rosters = D('rosters-live', 'ROSTERS_LIVE') || {}, lineupWeek = D('rosters-live', 'LINEUP_WEEK');
  const S = { season, week, round: playoffs && pairs[0] ? pairs[0].label : undefined, checked: NOW.toISOString(), main: C.main.toISOString(), last: C.last.toISOString(), teams: ids, issues: [], log };
  if (lineupWeek !== week) { // ESPN bzw. Sleeper steht schon oder noch auf einer anderen Woche
    console.log(`Aufstellungen gelten für Woche ${lineupWeek}, geprüft wird Woche ${week}: Stand bleibt.`);
    return { ...S, checked: same ? old.checked : S.checked, issues: same ? (old.issues || []).filter(x => new Date(x.frist) > NOW) : [] };
  }
  const before = Object.fromEntries((same ? old.issues || [] : []).map(x => [x.key, x])), done = [];
  const excuse = {}; (D('entries', 'LEAGUE_ENTRIES') || []).forEach(x => { if (x.art === 'ausnahme' && x.season === season && x.week === week) excuse[x.team] = x.text; });
  ids.flatMap(id => problems(id, rosters[id] || [], C)).forEach(x => {
    const was = before[x.key], end = x.kickoff ? new Date(x.kickoff) : C.last, since = was && (was.type === 'wackelt') === (x.type === 'wackelt') ? was.since : NOW.toISOString(); // Doubtful → Out zählt ab dem Out
    if (NOW < end) { S.issues.push({ ...x, frist: (x.kickoff ? end : NOW < C.main ? C.main : C.last).toISOString(), since, ...(excuse[x.team] ? { ok: excuse[x.team] } : {}) }); return; }
    // Kickoff vorbei: zählt nur, was vorher schon drinstand. Verletzung im Spiel → nichts, Ausfall erst kurz vorher → late, kein Verstoß
    if (!was || was.type === 'wackelt' || x.type === 'wackelt' || excuse[x.team]) return;
    done.push({ key: x.key, team: x.team, type: x.type, player: x.player, status: x.status, since, text: x.text, ...(inTime(since, end) ? {} : { late: true }) });
  });
  if (done.length) { const l = log[week] || []; log[week] = l.concat(done.filter(x => !l.some(y => y.key === x.key))); }
  return S;
}

const S = run();
if (S) {
  const list = S.issues.filter(x => x.type !== 'wackelt');
  console.log(`${L.short} Woche ${S.week}${S.round ? ` (${S.round})` : ''}: ${S.teams.length} Teams geprüft, ${list.length ? `${list.length} ${list.length === 1 ? 'Lücke' : 'Lücken'}` : 'alles komplett'}${(S.log[S.week] || []).some(x => !x.late) ? `, ${S.log[S.week].filter(x => !x.late).length} beim Kickoff noch drin` : ''}.`);
  S.issues.forEach(x => console.log(`  ${x.type === 'wackelt' ? '🟡' : x.ok ? '🤝' : '🔴'} ${team(x.team).name}: ${x.text} (${W.limit(x)})`));
  fs.writeFileSync(path.join(HUB, FILE), `// ============================================================
//  LINEUP_CHECK — Aufstellungs-Check vor dem Kickoff
// ============================================================
//  AUTO-GENERIERT von automation/aufstellung.js (nach jedem Kader-Abruf).
//  issues = offen vor dem Kickoff (type leer | bye | out | frei | wackelt),
//  frist = so lange lässt sich noch wechseln, ok = mit dem Commish abgesprochen,
//  log[woche] = beim Kickoff noch drin (late = stand erst kurz vorher fest, kein
//  Verstoß).
// ============================================================

const LINEUP_CHECK = ${JSON.stringify(S, null, 1)};
`, 'utf8');
}
