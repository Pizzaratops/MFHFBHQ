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
//  2. Warnen      Am Spieltag ein Issue mit fertigem Text für den Chat, GitHub
//                 schickt es Beyaz als Mail: erstmals ab 15 Stunden vor der
//                 Frist, dann nur bei neuen Fällen und einmal kurz vor Schluss.
//                 Keine Mails zwischen 23 und 10 Uhr. Schließt sich von selbst.
//  3. Festhalten  Was beim Kickoff noch drinstand und rechtzeitig bekannt war (zwei
//                 Stunden vorher, bei Nachtspielen am Abend), kommt ins Protokoll (log).
//                 Daraus macht der Commish mit einem Tipp eine Verwarnung, von selbst
//                 passiert nichts.
//
//  Frist = Kickoff des Spielers. Bei leerem Platz und Bye der Beginn des
//  Hauptspieltags (Sonntag 19 Uhr), danach das letzte Spiel der Woche.
//  Questionable ist erlaubt, Doubtful steht nur als Hinweis auf der Karte. Fällt
//  jemand erst kurz vor Kickoff aus, ist das laut Regelwerk kein Verstoß.
//  Abgesprochene Fälle trägt der Commish ein (✍️ Eintragen → Ausnahme).
//  Gesetzte Auto-Subs (nur DOPE, autoSub in js/leagues.js) stehen nicht in unseren
//  Daten, deshalb weisen Mail, Karte und Chat-Text darauf hin.
//
//  Usage: node automation/aufstellung.js bwp|dope
//    NOW=2026-12-24T12:00:00Z   Uhrzeit für Tests
//    AUFSTELLUNG_DRY=1          schreibt die Datei, zeigt nur, was an GitHub ginge
//    AUFSTELLUNG_TEST=1         schickt nur eine Beispiel-Mail (Workflow „DOPE Sync“, Haken „testwarnung“)
//    AUFSTELLUNG_ISSUE=x.json   offenes Issue aus einer Datei (Test)
//    HUB_ROOT=…                 anderer Hub-Ordner (Test)
// ============================================================

const fs = require('fs');
const path = require('path');
const { HUB, OWNER, SITE, load, site, gh, push, zoned } = require('./lib/hub');
const W = require('../sports/nfl/lineup-text.js'), { when, hour } = W;

const lg = process.argv[2];
if (!['bwp', 'dope'].includes(lg)) { console.error('Usage: aufstellung.js bwp|dope'); process.exit(1); }
const NOW = process.env.NOW ? new Date(process.env.NOW) : new Date(), DRY = process.env.AUFSTELLUNG_DRY === '1', TEST = process.env.AUFSTELLUNG_TEST === '1';
const MIN = 60e3, H = 60 * MIN;
const FIRST = 15 * H, LAST_CALL = 155 * MIN; // erste Mail vor der Frist · letzte Erinnerung
const FILE = `leagues/${lg}/data/lineup-check.js`;

const L = load('js/leagues.js', 'LEAGUES').find(l => l.key === lg), D = (f, n) => load(`leagues/${lg}/data/${f}.js`, n);
const TEAMS = D('teams', 'LEAGUE_TEAMS'), INFO = D('league-info', 'LEAGUE_INFO');
const team = id => TEAMS.find(t => t.id === id) || { name: id };
const canon = t => ({ WAS: 'WSH', JAC: 'JAX', LA: 'LAR' }[t] || t || 'FA');
const OUT = { O: 'ist Out', IR: 'steht auf IR', PUP: 'steht auf PUP', SUSP: 'ist gesperrt', SUSPENSION: 'ist gesperrt', NA: 'ist nicht verfügbar', DNR: 'ist nicht verfügbar', COV: 'ist nicht verfügbar' };

// ---------- Zeit ----------
const isDay = () => hour(NOW) >= 10 && hour(NOW) < 23;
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
  const S = { season, week, round: playoffs && pairs[0] ? pairs[0].label : undefined, checked: NOW.toISOString(), main: C.main.toISOString(), last: C.last.toISOString(), teams: ids, issues: [], log, mail: old.mail };
  if (lineupWeek !== week) { // ESPN bzw. Sleeper steht schon oder noch auf einer anderen Woche
    console.log(`Aufstellungen gelten für Woche ${lineupWeek}, geprüft wird Woche ${week}: Stand bleibt.`);
    return { S: { ...S, checked: same ? old.checked : S.checked, issues: same ? (old.issues || []).filter(x => new Date(x.frist) > NOW) : [] } };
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
  return { S };
}

// ---------- Mail (Issue) ----------
const mark = `aufstellung:${lg}`;
function readMark(body) { try { return JSON.parse((String(body || '').match(new RegExp(`<!-- ${mark} (.*) -->`)) || [])[1]); } catch (e) { return null; } }

// → Nummer des offenen Issues oder undefined
function warn({ S }) {
  if (!TEST && !isDay()) { console.log('Nachts keine Mails.'); return S.mail; }
  const hard = S.issues.filter(x => x.type !== 'wackelt' && !x.ok), left = x => new Date(x.frist) - NOW, log = S.log[S.week] || [];
  const due = hard.filter(x => left(x) <= FIRST), later = hard.filter(x => left(x) > FIRST);
  const call = x => left(x) <= LAST_CALL || (hour(x.frist) < 6 && hour(NOW) >= 21); // Nachtspiel: letzte Erinnerung ab 21 Uhr
  const api = (url, method, body) => {
    if (!DRY) return gh(url, { method, body });
    console.log(`   [Test] ${method} ${url}${body.title ? `\n      Titel: ${body.title}` : ''}${body.body ? `\n${body.body.replace(/^/gm, '      ')}` : ''}${body.state ? `\n      → ${body.state}` : ''}`);
    return { number: 0, html_url: '' };
  };
  // Offenes Issue suchen. Die Liste hinkt nach dem Anlegen ein paar Sekunden hinterher, deshalb zusätzlich über die gemerkte Nummer.
  const mine = i => i && !i.pull_request && i.state !== 'closed' && readMark(i.body);
  const found = process.env.AUFSTELLUNG_ISSUE ? [JSON.parse(fs.readFileSync(process.env.AUFSTELLUNG_ISSUE, 'utf8'))] : DRY || TEST ? [] : (gh('/issues?labels=aufstellung&state=open&per_page=20') || []).filter(mine);
  if (!found.length && S.mail && !DRY) { try { found.push(...[gh(`/issues/${S.mail}`)].filter(mine)); } catch (e) { /* gelöscht */ } }
  const close = i => api(`/issues/${i.number}`, 'PATCH', { state: 'closed', state_reason: 'completed' });
  let open = found.sort((a, b) => b.number - a.number)[0] || null, m = open ? readMark(open.body) : null;
  found.slice(1).forEach(close); // doppelt angelegt
  if (open && m.week !== S.week) { close(open); open = m = null; }

  // ---------- Texte ----------
  const byTeam = W.teams, label = id => `${team(id).emoji || ''} ${team(id).name}`.trim();
  const listing = l => byTeam(l).map(id => `**${label(id)}**\n${W.byLimit(l.filter(x => x.team === id)).map(([k, g]) => g.map(x => `- ${x.text}, ${k}`).join('\n')).join('\n')}`).join('\n\n');
  const chat = l => W.chat(S, l, label, W.subs(l, L));
  const subs = l => W.subs(l, L) && 'Auto-Subs sieht der Check nicht. Hat das Team für einen Out-Spieler schon einen gesetzt, passt es.';
  const chatBlock = l => `**Text für den Chat** ([in WhatsApp öffnen](${W.whatsapp(chat(l))}))\n\`\`\`\n${chat(l)}\n\`\`\``;
  const title = l => `⏰ ${TEST ? 'Nur ein Test: ' : ''}${L.short} Woche ${S.week}: ${l.length === 1 ? `${team(l[0].team).name}, ${l[0].text}` : byTeam(l).length === 1 ? `${team(l[0].team).name}, ${l.length} Lücken in der Aufstellung` : `${byTeam(l).length} Teams mit Lücken in der Aufstellung`}`;
  const body = (l, marks) => [
    TEST ? `@${OWNER} so sieht die Warnung vor dem Kickoff aus. Das ist nur ein Test, Team und Spieler sind erfunden.` : `@${OWNER} vor dem Kickoff ist in ${L.short} noch etwas offen.`, listing(l), subs(l), chatBlock(l),
    later.some(x => !l.includes(x)) && `**Später in der Woche**\n\n${listing(later.filter(x => !l.includes(x)))}`,
    `Mit dir abgesprochen? Ausnahme eintragen für ${byTeam(l).map(id => `[${team(id).name}](${SITE}commish/${lg}/ausnahme/${id}/${S.week})`).join(' · ')}`,
    `Stand ${when(NOW)}. Aktualisiert und schließt sich von selbst.`, `<!-- ${mark} ${JSON.stringify(marks)} -->`,
  ].filter(Boolean).join('\n\n');

  // ---------- Erste Warnung ----------
  if (!open) {
    if (!due.length) return undefined;
    try { api('/labels', 'POST', { name: 'aufstellung', color: '0e8a16', description: 'Aufstellungs-Check vor dem Kickoff' }); } catch (e) { /* gibt es schon */ }
    const i = api('/issues', 'POST', { title: title(due), body: body(due, { week: S.week, keys: due.map(x => x.key), last: due.filter(call).map(x => x.key), done: [] }), labels: ['aufstellung'] });
    console.log(`Issue #${i.number} geöffnet: ${title(due)}`);
    push(title(due), chat(due), i.html_url);
    if (TEST) close(i);
    return i.number;
  }
  // ---------- Danach nur, wenn etwas neu ist, drängt oder nicht mehr gewechselt wurde ----------
  const fresh = due.filter(x => !m.keys.includes(x.key)), last = due.filter(x => !fresh.includes(x) && call(x) && !m.last.includes(x.key));
  const missed = log.filter(x => m.keys.includes(x.key) && !m.done.includes(x.key)), news = fresh.concat(last), faults = missed.filter(x => !x.late); // ein Verstoß je Team und Woche, egal wie viele Plätze
  const marks = { week: S.week, keys: m.keys.concat(fresh.map(x => x.key)), last: m.last.concat(last.map(x => x.key), fresh.filter(call).map(x => x.key)), done: m.done.concat(missed.map(x => x.key)) };
  const waiting = hard.filter(x => marks.keys.includes(x.key));
  const note = [
    fresh.length && `**Neu dazugekommen**\n\n${listing(fresh)}`,
    last.length && `**Gleich ist Kickoff, noch nicht gewechselt**\n\n${listing(last)}`,
    news.length && chatBlock(news),
    faults.length && `**Beim Kickoff noch drin**\n\n${byTeam(faults).map(id => { const own = faults.filter(x => x.team === id); return `- ${team(id).name}: ${own.map(x => x.text).join(', ')}. [Verwarnung eintragen](${SITE}commish/${lg}/verwarnung/${id}/${S.week}/${W.enc(own.map(W.fault).join(', '))})`; }).join('\n')}\n\nVon selbst passiert hier nichts, das entscheidest du.${W.subs(faults, L) ? ' Hat ein Auto-Sub gegriffen, zählt es nicht.' : ''}`,
    missed.length > faults.length && `**Kein Verstoß**, weil es erst kurz vor dem Kickoff feststand\n\n${missed.filter(x => x.late).map(x => `- ${team(x.team).name}: ${x.text}`).join('\n')}`,
    !waiting.length && !missed.length && '✅ Alles geklärt.',
  ].filter(Boolean).join('\n\n');
  if (note) api(`/issues/${open.number}/comments`, 'POST', { body: note });
  if (news.length) push(title(news), chat(news), open.html_url);
  if (!waiting.length) { close(open); return undefined; }
  api(`/issues/${open.number}`, 'PATCH', { title: title(waiting), body: body(waiting, marks) });
  return open.number;
}

if (TEST) {
  TEAMS.push({ id: 'test', name: 'Testteam', emoji: '🧪' });
  const frist = new Date(+NOW + 9 * H).toISOString(), x = (key, more) => ({ key, team: 'test', frist, ...more });
  warn({ S: { week: running || 1, log: {}, issues: [x('a', { type: 'out', player: 'Max Muster', status: 'O', kickoff: frist, text: 'Max Muster (RB) ist Out' }), x('b', { type: 'leer', text: 'TE-Platz ist leer' })] } });
  process.exit(0);
}
const r = run();
if (r) {
  const { S } = r, list = S.issues.filter(x => x.type !== 'wackelt');
  console.log(`${L.short} Woche ${S.week}${S.round ? ` (${S.round})` : ''}: ${S.teams.length} Teams geprüft, ${list.length ? `${list.length} ${list.length === 1 ? 'Lücke' : 'Lücken'}` : 'alles komplett'}${(S.log[S.week] || []).some(x => !x.late) ? `, ${S.log[S.week].filter(x => !x.late).length} beim Kickoff noch drin` : ''}.`);
  S.issues.forEach(x => console.log(`  ${x.type === 'wackelt' ? '🟡' : x.ok ? '🤝' : '🔴'} ${team(x.team).name}: ${x.text} (${W.limit(x)})`));
  try { S.mail = warn(r); } catch (e) { console.error(`::error::Warnung ließ sich nicht verschicken: ${e.message}`); process.exitCode = 1; }
  fs.writeFileSync(path.join(HUB, FILE), `// ============================================================
//  LINEUP_CHECK — Aufstellungs-Check vor dem Kickoff
// ============================================================
//  AUTO-GENERIERT von automation/aufstellung.js (nach jedem Kader-Abruf).
//  issues = offen vor dem Kickoff (type leer | bye | out | frei | wackelt),
//  frist = so lange lässt sich noch wechseln, ok = mit dem Commish abgesprochen,
//  log[woche] = beim Kickoff noch drin (late = stand erst kurz vorher fest, kein
//  Verstoß), mail = Nummer des offenen GitHub-Issues mit der Warnung.
// ============================================================

const LINEUP_CHECK = ${JSON.stringify(S, null, 1)};
`, 'utf8');
}
