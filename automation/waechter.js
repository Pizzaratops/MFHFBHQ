#!/usr/bin/env node
// ============================================================
//  WÄCHTER (seit 22.12.2026): Foodball und DOPE laufen ohne Aufsicht
// ============================================================
//  Startet nach jedem NBA-Sync (rund stündlich) und zusätzlich nach eigenem
//  Zeitplan (.github/workflows/waechter.yml). Jeder Lauf prüft:
//    1. Läufe    Ist der letzte erfolgreiche Lauf jedes Workflows jung genug?
//    2. Daten    Sind die Dateien lesbar, vollständig und auf dem Stand der Woche?
//    3. Website  Ist der letzte Stand veröffentlicht?
//    4. Takt     Startet cron-job.org noch zur vollen Stunde?
//    5. Einträge Liegt ein „✍️ Eintragen“ des Commish noch unbearbeitet im Repo?
//  Was hängt, startet er neu (höchstens MAX_RESTARTS je Workflow und Tag).
//  Erst wenn das nicht hilft oder nur ein Mensch helfen kann (ESPN-Anmeldung,
//  Token), öffnet er EIN Issue im Repo mit Anleitung. GitHub schickt dazu eine
//  Mail. Ist alles wieder in Ordnung, schließt er es selbst.
//  Mit Secret NTFY_TOPIC kommt die Meldung zusätzlich aufs Handy.
//
//  Der Stand liegt als status.json im Branch „status“ (ein einziger Commit, wird
//  jedes Mal ersetzt). So entstehen keine Commits auf main und keine zusätzlichen
//  Veröffentlichungen. Die Seite „Unter der Haube“ liest ihn (core/flow.js).
//
//  Weitere Liga aufnehmen: Eintrag in JOBS, bei Bedarf Prüfungen in dataChecks().
//
//  Usage: node automation/waechter.js
//    WAECHTER_DRY=1          liest echt, startet und meldet nichts
//    WAECHTER_TESTMELDUNG=1  schickt nur eine Testmeldung (Issue auf und wieder zu, ntfy)
//    WAECHTER_FIXTURE=x.json GitHub-Antworten aus einer Datei (Test), NOW=… Uhrzeit
// ============================================================

const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const HUB = process.env.WAECHTER_HUB || path.join(__dirname, '..');
const REPO = process.env.GITHUB_REPOSITORY || 'Pizzaratops/MFHFBHQ';
const OWNER = REPO.split('/')[0], API = `repos/${REPO}`;
const FX = process.env.WAECHTER_FIXTURE ? JSON.parse(fs.readFileSync(process.env.WAECHTER_FIXTURE, 'utf8')) : null;
const DRY = !!FX || process.env.WAECHTER_DRY === '1';
const NOW = process.env.NOW ? new Date(process.env.NOW) : new Date();
const H = 3600e3, DAY = 24 * H;
const MAX_RESTARTS = 4, RESTART_GAP = 50 * 60e3; // je Workflow in 24 Stunden · Mindestabstand

// Workflow → Name, Rhythmus, ab wann (Stunden seit dem letzten Erfolg) neu gestartet bzw. gemeldet wird
// Mit due (Wochentag 0 = So, Stunde in Berlin) zählen die Stunden ab dem letzten Termin, der ohne Erfolg blieb
const JOBS = {
  'bwp-live': { name: 'Foodball Live', every: 'alle 2 Stunden', late: 3.5, alarm: 12, leagues: ['bwp'], what: 'Kader, Trades, Projektionen und Status Report' },
  'bwp-sync': { name: 'Foodball Sync', every: '9 und 21 Uhr', late: 14, alarm: 30, leagues: ['bwp'], what: 'Ergebnisse, Spielerstatistiken, Max PF und Fantasy Power Score' },
  'dope-sync': { name: 'DOPE Sync', every: 'alle 2 Stunden', late: 3.5, alarm: 12, leagues: ['dope'], what: 'Kader, Trades, Picks, Ergebnisse, Statistiken und Projektionen' },
  'nfl-sync': { name: 'NFL Sync', every: '9 und 21 Uhr', late: 14, alarm: 48, leagues: ['bwp', 'dope'], what: 'NFL Teams, Matchup Advantage, Opportunity Radar und Player DNA' },
  'nfl-trade-values': { name: 'Trade-Werte', every: 'dienstags', late: 7 * 24 + 6, alarm: 9 * 24, leagues: ['bwp', 'dope'], what: 'Trade Analyzer und Dynasty Board' },
  'nfl-college-scouting': { name: 'College Scouting', every: 'täglich 10 Uhr', late: 28, alarm: 96, leagues: ['bwp', 'dope'], what: 'College Scouting und Konsens-Board' },
  'bwp-archive': { name: 'Foodball Archiv', every: 'mittwochs', late: 8 * 24, alarm: 15 * 24, leagues: ['bwp'], what: 'League History' },
  'dope-archive': { name: 'DOPE Archiv', every: 'mittwochs', late: 8 * 24, alarm: 15 * 24, leagues: ['dope'], what: 'League History' },
  'aufstellung-mail': { name: 'Aufstellungs-Mail', every: 'dienstags 10 Uhr und donnerstags 18:30 Uhr', due: [[2, 10], [4, 18]], late: 1, alarm: 24, leagues: ['bwp', 'dope'], what: 'Mail bei Lücken in der Aufstellung', until: 'So lange kommt keine Mail.' },
};
const LEAGUES = { bwp: { name: 'Foodball', teams: 12, live: 'bwp-live', scores: 'bwp-sync' }, dope: { name: 'DOPE', teams: 14, live: 'dope-sync', scores: 'dope-sync' } };

// ---------- kleine Helfer ----------
const fmt = d => new Intl.DateTimeFormat('de-DE', { timeZone: 'Europe/Berlin', weekday: 'short', day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }).format(new Date(d)) + ' Uhr';
const ago = d => { const h = (NOW - new Date(d)) / H; return h < 1 ? `${Math.max(1, Math.round(h * 60))} Minuten` : h < 48 ? `${Math.round(h)} Stunden` : `${Math.round(h / 24)} Tagen`; };
const sleep = ms => Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);
const load = (file, name) => new Function(`${fs.readFileSync(path.join(HUB, file), 'utf8')};return typeof ${name} !== 'undefined' ? ${name} : null;`)();
// Uhrzeit in einer Zeitzone → Date (sommerzeitsicher)
function zoned(day, time, timeZone) {
  const [y, m, d] = day.split('-').map(Number), [hh, mm] = time.split(':').map(Number), guess = Date.UTC(y, m - 1, d, hh, mm);
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' }).formatToParts(new Date(guess)).map(x => [x.type, Number(x.value)]));
  return new Date(2 * guess - Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute));
}

// GitHub-API über die gh-CLI (auf den Runnern vorinstalliert, Token aus GH_TOKEN)
function gh(url, { method = 'GET', body = null, optional = false } = {}) {
  if (FX && method === 'GET') { const v = FX[url]; if (v === undefined && !optional) throw new Error(`Fixture fehlt: ${url}`); return v === undefined ? null : v; }
  if (DRY && method !== 'GET') { console.log(`   [Test] ${method} ${url} ${body ? JSON.stringify(body).slice(0, 300) : ''}`); return { sha: 'test', number: 0 }; }
  for (let i = 1; ; i++) {
    try {
      const out = execFileSync('gh', ['api', '-X', method, url, ...(body ? ['--input', '-'] : [])], { input: body ? JSON.stringify(body) : undefined, encoding: 'utf8', stdio: ['pipe', 'pipe', 'pipe'], maxBuffer: 64e6 });
      return out.trim() ? JSON.parse(out) : {};
    } catch (e) {
      const msg = `${e.stderr || e.message}`.trim().split('\n')[0], code = Number((msg.match(/HTTP (\d+)/) || [])[1] || 0);
      if (optional && (code === 404 || code === 422)) return null;
      if (i === 3 || (code >= 400 && code < 500 && code !== 429)) throw new Error(`${method} ${url}: ${msg}`);
      sleep(3000 * i);
    }
  }
}

// ---------- 1. Läufe ----------
// letzter Termin eines Workflows mit festen Zeiten, z. B. [[2, 10], [4, 18]] = Di 10 Uhr, Do 18 Uhr
function lastDue(list) {
  const berlin = d => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Berlin' }).format(d), at = [];
  for (let i = 0; i < 8; i++) { const day = berlin(NOW - i * DAY), wd = new Date(`${day}T12:00:00Z`).getUTCDay(); list.filter(x => x[0] === wd).forEach(x => at.push(zoned(day, `${x[1]}:00`, 'Europe/Berlin'))); }
  return at.filter(d => d <= NOW).sort((a, b) => b - a)[0];
}
function readJobs() {
  const jobs = {};
  for (const [key, J] of Object.entries(JOBS)) {
    const base = `${API}/actions/workflows/${key}.yml/runs`;
    const runs = (gh(`${base}?per_page=15`) || {}).workflow_runs || [];
    const good = runs.find(r => r.conclusion === 'success') || ((gh(`${base}?status=success&per_page=1`, { optional: true }) || {}).workflow_runs || [])[0] || null;
    const last = runs.find(r => r.status === 'completed' && !['cancelled', 'skipped'].includes(r.conclusion)) || null;
    const running = runs.find(r => r.status !== 'completed' && NOW - new Date(r.created_at) < 3 * H) || null;
    const ok = good ? good.run_started_at || good.created_at : null, age = ok ? (NOW - new Date(ok)) / H : Infinity;
    const failed = !!last && last.conclusion !== 'success', term = J.due ? lastDue(J.due) : null, behind = !J.due ? age : ok && new Date(ok) >= term ? 0 : (NOW - term) / H;
    jobs[key] = { ...J, ok, age, failed, running: !!running, url: failed ? last.html_url : null, state: failed || behind > J.late ? (behind > J.alarm ? 'alarm' : 'late') : 'ok' };
  }
  return jobs;
}

// ---------- 2. Daten ----------
//  NFL-Kalender aus dem Spielplan: letzter Kickoff je Woche → bis wann müssen die Zahlen da sein?
function calendar() {
  let MA = null;
  try { MA = load('sports/nfl/data/matchup-advantage.js', 'MATCHUP_ADVANTAGE'); } catch (e) { /* meldet syntaxChecks */ }
  if (!MA || !MA.schedule) return { season: null, weeks: {}, done: () => 0, week: null, MA };
  const weeks = {};
  Object.keys(MA.schedule).map(Number).forEach(w => {
    const at = MA.schedule[w].filter(g => g.day).map(g => zoned(g.day, g.time || '13:00', 'America/New_York')).sort((a, b) => a - b);
    if (at.length) weeks[w] = { first: at[0], last: at[at.length - 1] };
  });
  const keys = Object.keys(weeks).map(Number).sort((a, b) => a - b);
  // letzte Woche, deren letzter Kickoff mindestens h Stunden her ist
  const done = h => keys.filter(w => NOW - weeks[w].last >= h * H).pop() || 0;
  return { season: Number(MA.season), weeks, done, week: keys.find(w => NOW < weeks[w].last.getTime() + 5 * H) || null, MA };
}

// Jede Datendatei muss sich laden lassen (kaputte Datei = leere Seite)
function syntaxChecks() {
  const out = [];
  for (const [dir, job, leagues] of [['leagues/bwp/data', 'bwp-sync', ['bwp']], ['leagues/dope/data', 'dope-sync', ['dope']], ['sports/nfl/data', 'nfl-sync', ['bwp', 'dope']]]) {
    fs.readdirSync(path.join(HUB, dir)).filter(f => f.endsWith('.js')).forEach(f => {
      try { new Function(fs.readFileSync(path.join(HUB, dir, f), 'utf8')); }
      catch (e) { out.push({ key: `datei-${dir.split('/')[1]}-${f}`, job, leagues, grace: 2, title: `Datei ${f} ist beschädigt`, text: `${dir}/${f} lässt sich nicht laden (${e.message}). Seiten, die sie brauchen, bleiben leer.` }); }
    });
  }
  return out;
}

function dataChecks(cal) {
  const out = [], facts = {};
  // ok: Prüfung bestanden? · grace: Stunden, bis aus dem Hinweis eine Meldung wird
  const check = (key, ok, fact, p) => { facts[key] = { ok: !!ok, text: fact }; if (!ok) out.push({ key, grace: 24, ...p }); };
  const safe = (key, fn) => { try { fn(); } catch (e) { console.log(`   Prüfung ${key} übersprungen: ${e.message}`); } };
  const inSeason = cal.season && cal.weeks[1] && NOW > cal.weeks[1].first.getTime() - 14 * DAY && NOW < cal.weeks[Math.max(...Object.keys(cal.weeks).map(Number))].last.getTime() + 1 * DAY;

  // Mittwoch 10 Uhr vor dem ersten Kickoff der Woche: Ab da laufen Vorab-Stand und Aufstellungs-Check
  const wednesday = w => { const day = new Date(cal.weeks[w].first.getTime() - 6 * H); day.setUTCDate(day.getUTCDate() - (day.getUTCDay() - 3 + 7) % 7); return zoned(day.toISOString().slice(0, 10), '10:00', 'Europe/Berlin'); };

  for (const [lg, L] of Object.entries(LEAGUES)) {
    const D = (f, n) => load(`leagues/${lg}/data/${f}.js`, n), leagues = [lg], k = s => `${lg}-${s}`;
    safe(k('kader'), () => {
      const R = D('rosters-live', 'ROSTERS_LIVE') || {}, n = Object.keys(R).length, players = Object.values(R).reduce((s, r) => s + r.length, 0);
      // außerhalb der Saison sind bei ESPN nach dem Keeper Lock wenige Spieler normal
      check(k('kader'), n === L.teams && (!inSeason || players >= n * 12), `${players} Spieler, ${n} Teams`, { job: L.live, leagues, title: `${L.name}: Kader unvollständig`, text: `Nur ${players} Spieler in ${n} von ${L.teams} Teams.` });
    });
    safe(k('ergebnisse'), () => {
      const SCHED = (D('schedule', 'SCHEDULE') || {})[cal.season] || {}, SCORES = (D('weekly-scores', 'WEEKLY_SCORES') || {})[cal.season] || {};
      const w = Math.min(cal.done(12), Math.max(0, ...Object.keys(SCHED).map(Number))); // 12 h nach Monday Night
      if (!w) { facts[k('ergebnisse')] = { ok: true, text: 'wartet auf Woche 1' }; return; }
      const late = (name, title, ok) => check(k(name), ok, `Woche ${w}`, { job: L.scores, leagues, title: `${L.name}: ${title} fehlen für Woche ${w}`, text: `Woche ${w} ist seit ${ago(cal.weeks[w].last)} gespielt, die ${title} sind noch nicht da.` });
      late('ergebnisse', 'Ergebnisse', (SCORES[w] || []).length > 0);
      const ST = D('player-stats', 'PLAYER_SEASON_STATS') || {};
      late('statistik', 'Spielerstatistiken', Number(ST.season) === cal.season && (ST.players || []).filter(p => p.weeklyPoints && p.weeklyPoints[w] != null).length >= 150);
      const MX = D('max-pf', 'MAX_PF') || {};
      late('maxpf', 'Max-PF-Werte', Number(MX.season) === cal.season && Object.values((MX.weeks || {})[w] || {}).some(x => x.max > 0));
      const FP = D('fantasy-power-score', 'FANTASY_POWER_SCORE') || {};
      late('power', 'Fantasy Power Scores', Number(FP.season) === cal.season && !!(FP.weeks || {})[w]);
    });
    safe(k('projektionen'), () => {
      const P = D('projections', 'PLAYER_PROJECTIONS') || {}, n = (P.players || []).length;
      if (!inSeason) { facts[k('projektionen')] = { ok: true, text: `${n} Spieler` }; return; }
      const want = Object.keys(cal.weeks).map(Number).find(w => NOW < cal.weeks[w].last.getTime() + 16 * H) || cal.week; // 16 h nach Monday Night gilt die nächste Woche
      const fresh = NOW - new Date(P.updated) < 30 * H, right = Number(P.season) === cal.season && P.week >= want;
      check(k('projektionen'), n >= 400 && fresh && right, `Woche ${P.week}, ${n} Spieler`, { job: L.live, leagues, title: `${L.name}: Projektionen veraltet`, text: `Stand ${fmt(P.updated)}, Woche ${P.week} (erwartet: Woche ${want}), ${n} Spieler. Betroffen sind Matchups, Siegchancen, Kadercheck und Simulationen.` });
      if ((P.errors || []).length) check(k('quellen'), false, P.errors.join(' · '), { job: null, leagues, grace: 72, title: `${L.name}: eine Projektionsquelle fehlt`, text: `${P.errors.join(' · ')}. Gerechnet wird so lange mit der anderen Quelle.` });
    });
    safe(k('snapshot'), () => {
      const SCHED = (D('schedule', 'SCHEDULE') || {})[cal.season] || {}, w = cal.week;
      if (!w || !(SCHED[w] || []).length) return;
      const open = wednesday(w), SN = ((D('matchup-snapshots', 'MATCHUP_SNAPSHOTS') || {})[cal.season] || {})[w];
      if (NOW < open.getTime() + 3.5 * H || NOW > cal.weeks[w].first) { facts[k('snapshot')] = { ok: true, text: SN ? `Woche ${w}` : `Woche ${w} ab ${fmt(open)}` }; return; }
      check(k('snapshot'), SN && Object.keys(SN).length > 0, `Woche ${w}`, { job: L.live, leagues, grace: 12, title: `${L.name}: Projektion für Woche ${w} nicht gesichert`, text: `Bis zum Kickoff (${fmt(cal.weeks[w].first)}) muss der Vorab-Stand gespeichert sein, sonst fehlt „Projektion gegen Ergebnis“ für Woche ${w}.` });
    });
  }
  for (const [lg, L] of Object.entries(LEAGUES)) safe(`${lg}-aufstellung`, () => {
    const key = `${lg}-aufstellung`, w = cal.week, A = load(`leagues/${lg}/data/lineup-check.js`, 'LINEUP_CHECK') || {};
    if (!w || !inSeason) { facts[key] = { ok: true, text: 'Pause bis zum Saisonstart' }; return; }
    if (NOW < wednesday(w).getTime() + 3.5 * H) { facts[key] = { ok: true, text: `Woche ${w} ab ${fmt(wednesday(w))}` }; return; }
    const n = (A.issues || []).filter(x => x.type !== 'wackelt' && !x.ok).length;
    check(key, A.week === w && NOW - new Date(A.checked) < 6 * H, `Woche ${w}, ${n ? `${n} offen` : 'alles komplett'}`, { job: L.live, leagues: [lg], grace: 12, title: `${L.name}: Aufstellungs-Check steht`, text: `Letzter Check ${A.checked ? fmt(A.checked) : 'unbekannt'}, Woche ${A.week || '?'} (erwartet: Woche ${w}). Leere Plätze, Bye oder Out fallen so nicht auf.` });
  });
  safe('bwp-report', () => {
    const S = load('leagues/bwp/data/status-report.js', 'STATUS_REPORT_DATA') || {}, stale = (S.leagues || []).filter(l => l.stale);
    if (!inSeason) { facts['bwp-report'] = { ok: true, text: 'Pause bis zum Saisonstart' }; return; }
    check('bwp-report', NOW - new Date(S.generatedAt) < 10 * H, `${(S.leagues || []).length} Ligen`, { job: 'bwp-live', leagues: ['bwp'], title: 'Status Report veraltet', text: `Letzter Stand ${fmt(S.generatedAt)}.` });
    if (stale.length) check('bwp-report-ligen', false, `${stale.length} ohne Antwort`, { job: null, leagues: ['bwp'], grace: 96, title: 'Status Report: einzelne Ligen ohne neue Daten', text: `${stale.map(l => `„${l.leagueName}“ (${l.owner})`).join(', ')}: ESPN oder Sleeper liefert nichts Neues, die Seite zeigt den letzten Stand.`, todo: 'report' });
  });
  // sportweite NFL-Daten: nflverse liefert die letzte Woche meist bis Dienstagabend
  safe('nfl', () => {
    const N = (f, n) => load(`sports/nfl/data/${f}.js`, n), S = cal.season, w = cal.done(40), leagues = ['bwp', 'dope'];
    const nfl = (key, title, have) => check(key, !w || have >= w, w ? `Woche ${have}` : 'wartet auf Woche 1', { job: 'nfl-sync', leagues, grace: 48, title: `${title} hängt bei Woche ${have}`, text: `Woche ${w} ist seit ${w ? ago(cal.weeks[w].last) : ''} gespielt, die Daten stehen noch bei Woche ${have}.` });
    const top = o => Math.max(0, ...Object.keys(o || {}).map(Number));
    nfl('nfl-power', 'NFL Power Score', top(((N('nfl-power-score', 'NFL_POWER_SCORE') || {})[S] || {}).weeks));
    nfl('nfl-tabelle', 'NFL-Tabelle', top((N('nfl-power-rankings', 'NFL_STANDINGS') || {})[S]));
    nfl('nfl-advantage', 'Matchup Advantage', Number(cal.MA.statSeason) === S ? cal.MA.throughWeek || 0 : 0);
    const O = N('opportunity', 'OPPORTUNITY') || {}; nfl('nfl-opportunity', 'Opportunity Radar', Number(O.season) === S ? O.lastWeek || 0 : 0);
    const wk = (f, n) => { const x = N(f, n) || {}; return Number(((x.seasons || {})[S] || {}).weeks) || 0; };
    nfl('nfl-airyards', 'Air Yards', wk('air-yards', 'AIR_YARDS'));
    nfl('nfl-dna', 'Player DNA', wk('player-dna', 'PLAYER_DNA'));
    nfl('nfl-style', 'Player Style', wk('player-style', 'PLAYER_STYLE'));
  });
  safe('nfl-werte', () => {
    const M = load('sports/nfl/data/trade-values.js', 'TRADE_VALUES_META') || {}, n = (load('sports/nfl/data/trade-values.js', 'TRADE_VALUES') || []).length;
    check('nfl-werte', NOW - new Date(M.updated) < 8.5 * DAY && n >= 300, `${n} Spieler, ${(M.sources || []).length} Quellen`, { job: 'nfl-trade-values', leagues: ['bwp', 'dope'], grace: 48, title: 'Trade-Werte veraltet', text: `Letzter Stand ${fmt(M.updated)}, ${n} Spieler.` });
  });
  safe('nfl-konsens', () => {
    // asof = Tag der letzten Änderung; außerhalb von September bis April bewegt sich das Board nicht
    const B = load('sports/nfl/data/prospect-board.js', 'PROSPECT_BOARD') || {}, m = NOW.getUTCMonth() + 1;
    check('nfl-konsens', (m > 4 && m < 9) || NOW - new Date(B.asof) < 35 * DAY, `Draft-Board vom ${String(B.asof).split('-').reverse().join('.')}`, { job: null, leagues: ['bwp', 'dope'], grace: 96, title: 'Konsens-Board steht still', text: `Letzte Änderung am ${String(B.asof).split('-').reverse().join('.')}. Die übrigen College-Daten sind davon nicht betroffen.` });
  });
  safe('nfl-college', () => {
    // Laufende College-Zahlen: solange gespielt wird, jeden Tag. Die Quelle erlaubt 1.000 Abrufe im Monat (lib/cfbd.js)
    const M = (load('sports/nfl/data/college-scouting.js', 'COLLEGE_SCOUTING') || {}).meta || {}, { playing } = require('../sports/nfl/scripts/lib/cfbd'), leagues = ['bwp', 'dope'], stand = `Zahlen vom ${fmt(M.lastSync)}`;
    if (M.quotaUntil && NOW < new Date(M.quotaUntil)) {
      check('nfl-college', false, `${stand}, weiter ab ${fmt(M.quotaUntil)}`, { job: null, leagues, grace: Infinity, title: 'College-Zahlen pausieren', text: `Die Abrufe bei der Quelle sind für diesen Monat aufgebraucht. Ab ${fmt(M.quotaUntil)} holt der Lauf alles nach, zu tun ist nichts.` });
      return;
    }
    check('nfl-college', !playing(NOW) || NOW - new Date(M.lastSync) < 50 * H, stand, { job: 'nfl-college-scouting', leagues, grace: 48, title: 'College-Zahlen veraltet', text: `Letzter Abruf ${fmt(M.lastSync)}, sonst jeden Tag um 10 Uhr.` });
  });
  safe('nfl-modelle', () => {
    // Comps, Draft Range und Rookie-Kurve lernen im täglichen College-Lauf von selbst dazu, sobald ein Jahrgang fertig ist
    const open = require('../sports/nfl/scripts/college-models').due(NOW, HUB), late = open.filter(d => NOW - new Date(d.since) > 10 * DAY), names = l => l.map(d => d.title).join(', ');
    check('nfl-modelle', !late.length, late.length ? `überfällig: ${names(late)}` : open.length ? `wird gerechnet: ${names(open)}` : 'aktuell', { job: null, leagues: ['bwp', 'dope'], title: 'College Scouting: Modelle ohne neuen Jahrgang',
      text: `${names(late)} sollte${late.length > 1 ? 'n' : ''} seit ${late.length ? ago(late[0].since) : ''} neu gerechnet sein. Die Seite nimmt so lange den alten Stand, die laufenden College-Zahlen sind davon nicht betroffen.`,
      url: `https://github.com/${REPO}/actions/workflows/nfl-college-scouting.yml`, urlText: 'Läufe ansehen' });
  });
  return { problems: out, facts, inSeason: !!inSeason };
}

// ---------- 3. Website ----------
// Liegt der älteste noch nicht veröffentlichte Commit länger als 75 Minuten zurück?
function siteCheck() {
  const deps = gh(`${API}/deployments?environment=github-pages&per_page=15`, { optional: true }) || [];
  const live = deps.find(d => ((gh(`${API}/deployments/${d.id}/statuses?per_page=10`, { optional: true }) || []).some(s => s.state === 'success')));
  if (!live) return { ok: null, problem: null };
  const cmp = gh(`${API}/compare/${live.sha}...main`, { optional: true }), first = cmp && (cmp.commits || [])[0];
  const since = first && first.commit.committer.date, lag = since ? NOW - new Date(since) : 0;
  return { ok: live.created_at, problem: lag > 75 * 60e3 ? { key: 'website', job: 'pages', leagues: ['bwp', 'dope'], grace: 4, title: 'Website wird nicht veröffentlicht', text: `Die Daten im Repo sind neuer als die Website, seit ${ago(since)} kam keine Veröffentlichung durch.` } : null };
}

// ---------- 4. Takt ----------
function clockCheck() {
  const r = ((gh(`${API}/actions/workflows/nba-sync.yml/runs?event=workflow_dispatch&per_page=1`, { optional: true }) || {}).workflow_runs || [])[0];
  const last = r ? r.created_at : null, h = last ? (NOW - new Date(last)) / H : Infinity;
  return { last, ok: h < 3.2, problem: h < 3.2 ? null : { key: 'takt', job: null, leagues: ['bwp', 'dope'], grace: 4, title: 'Der Taktgeber steht', text: `cron-job.org hat seit ${last ? ago(last) : 'langem'} keinen Lauf mehr gestartet. Meist ist der GitHub-Token abgelaufen. Foodball und DOPE laufen weiter, nur unpünktlicher: Überfällige Läufe startet der Wächter selbst.` } };
}

// ---------- 5. Einträge ----------
// Normal übernimmt eintragen.yml ein Issue in einer Minute. Liegt eins länger offen, holt ein Neustart es nach.
function entryCheck() {
  const open = (gh(`${API}/issues?state=open&creator=${OWNER}&per_page=50`, { optional: true }) || [])
    .filter(i => !i.pull_request && String(i.title).startsWith('✍') && NOW - new Date(i.created_at) > 20 * 60e3).sort((a, b) => a.number - b.number);
  const n = open.length, names = open.slice(0, 3).map(i => `#${i.number} „${i.title.replace(/^✍\uFE0F?\s*/, '')}“`).join(', ');
  return { fact: { ok: !n, text: n ? `${n} offen` : 'nichts offen' }, problem: n ? { key: 'eintraege', job: 'eintragen', leagues: ['bwp', 'dope'], grace: 6, title: n === 1 ? 'Ein Eintrag wartet' : `${n} Einträge warten`, text: `Noch nicht übernommen: ${names}${n > 3 ? ' …' : ''}. Der älteste liegt seit ${ago(open[0].created_at)} da.`, url: open[0].html_url, urlText: 'Zum Eintrag' } : null };
}

// ESPN-Anmeldung direkt testen (nur wenn bei Foodball etwas hängt): true | false | null = ESPN antwortet nicht
async function espnLogin() {
  if (FX) return FX.espnLogin === undefined ? true : FX.espnLogin;
  if (!process.env.ESPN_S2 || !process.env.SWID) return process.env.GITHUB_ACTIONS ? false : null;
  const { espnSeason, espnCookie, BWP_LEAGUE } = require('../sports/nfl/scripts/lib/espn-ffl');
  const season = load('leagues/bwp/js/espn-sync.js', 'ESPN_SEASON');
  for (let i = 1; i <= 3; i++) {
    const res = await fetch(`${espnSeason(season)}/leagues/${BWP_LEAGUE}?view=mStatus`, { headers: { accept: 'application/json', 'user-agent': 'mfhfb-hq-bot', ...espnCookie() } }).catch(() => ({ status: 0 }));
    if (res.ok) return true;
    if (res.status === 401 || res.status === 403) return false;
    sleep(3000 * i);
  }
  return null;
}

// ---------- Anleitungen ----------
const TODO = {
  'espn-login': [
    'Am PC auf https://fantasy.espn.com einloggen.',
    'F12 drücken → „Application“ (Firefox: „Web-Speicher“) → Cookies → fantasy.espn.com.',
    'Die Werte von `espn_s2` und `SWID` kopieren (SWID mit den geschweiften Klammern).',
    `https://github.com/${REPO}/settings/secrets/actions öffnen, bei \`ESPN_S2\` und \`SWID\` auf den Stift gehen, neuen Wert einfügen, speichern.`,
    'Fertig. Der Wächter merkt es beim nächsten Lauf und holt alles nach. Die Werte bitte nirgends sonst eintragen, auch nicht hier.',
  ],
  takt: [
    'https://github.com/settings/tokens öffnen und den Token für cron-job.org verlängern („Regenerate“).',
    'Bei https://console.cron-job.org den Job für den NBA Sync öffnen und im Header „Authorization“ den alten Token ersetzen.',
    'Dort „Testlauf“ starten. Kommt HTTP 204 zurück, läuft der Takt wieder. Den Token bitte nirgends sonst eintragen, auch nicht hier.',
  ],
  eintraege: ['Den Lauf „Eintragen (Foodball + DOPE)“ auf ' + `https://github.com/${REPO}/actions/workflows/eintragen.yml` + ' ansehen, dort steht der Grund.', 'Eilt es nicht: Der Wächter versucht es einmal am Tag weiter.'],
  report: ['Hat jemand sein Team dort noch? Wenn nicht, kann die Liga aus `leagues/bwp/js/status-report-config.js` raus.', 'Bei Ligen von TeamBeermode sind oft seine Cookies abgelaufen: Secrets `ESPN_S2_FELIX` und `SWID_FELIX` erneuern.'],
  code: ['Hier hilft meist nur ein Blick ins Skript, oft hat die Quelle ihr Format geändert.', 'Am schnellsten: diesen Text in einen Claude-Chat im Projekt MFHFBHQ kopieren.'],
};

(async () => {
  console.log(`Wächter ${fmt(NOW)}${DRY ? ' (Test)' : ''}`);
  if (process.env.WAECHTER_TESTMELDUNG === '1') return testMessage();
  const prev = gh(`${API}/contents/status.json?ref=status`, { optional: true });
  let old = {}; try { old = prev && prev.content ? JSON.parse(Buffer.from(prev.content, 'base64').toString('utf8')) : {}; } catch (e) { /* neu anfangen */ }
  const before = Object.fromEntries((old.problems || []).map(p => [p.key, p]));
  const restarts = {}; Object.entries(old.restarts || {}).forEach(([k, l]) => { const x = l.filter(t => NOW - new Date(t) < DAY); if (x.length) restarts[k] = x; });

  const jobs = readJobs(), cal = calendar(), data = dataChecks(cal), site = siteCheck(), clock = clockCheck(), entries = entryCheck();
  data.facts.eintraege = entries.fact;
  let problems = [...syntaxChecks(), ...data.problems, site.problem, clock.problem, entries.problem].filter(Boolean);
  Object.entries(jobs).filter(([, j]) => j.state !== 'ok').forEach(([key, j]) => problems.push({
    key: `lauf-${key}`, job: key, leagues: j.leagues, alarm: j.state === 'alarm', url: j.url, grace: Infinity,
    title: j.failed ? `${j.name} schlägt fehl` : `${j.name} ist überfällig`,
    text: `${j.what}: letzter erfolgreicher Lauf ${j.ok ? `${fmt(j.ok)} (vor ${ago(j.ok)})` : 'unbekannt'}, sonst ${j.every}. ${j.until || 'Die Seite zeigt so lange den letzten Stand.'}`,
  }));

  // ESPN-Anmeldung: nur prüfen, wenn bei Foodball etwas hängt oder sie zuletzt abgelaufen war
  const bwpTrouble = problems.some(p => ['bwp-live', 'bwp-sync', 'bwp-archive'].includes(p.job));
  const login = bwpTrouble || before['espn-login'] ? await espnLogin() : true;
  if (login === false) {
    // eine Ursache, eine Meldung: die Folgefehler fallen weg
    problems = problems.filter(p => !['bwp-live', 'bwp-sync', 'bwp-archive'].includes(p.job));
    problems.unshift({ key: 'espn-login', job: null, leagues: ['bwp'], grace: 0, title: 'ESPN-Anmeldung abgelaufen', text: 'ESPN lehnt die hinterlegte Anmeldung ab. Foodball bekommt deshalb keine neuen Kader, Trades, Ergebnisse und Statistiken, auch Status Report und Banana Boat Crew sind betroffen. DOPE läuft weiter.' });
  }

  // Neustarts
  const started = [], want = new Set(problems.map(p => p.job).filter(Boolean));
  if (before['espn-login'] && login === true) { want.add('bwp-live'); want.add('bwp-sync'); } // wieder angemeldet: sofort nachholen
  for (const key of want) {
    const done = restarts[key] || [], lastStart = done.length ? NOW - new Date(done[done.length - 1]) : Infinity;
    if (key !== 'pages' && jobs[key] && jobs[key].running) { console.log(`${key}: läuft gerade, kein Neustart.`); continue; }
    const mine = problems.filter(p => p.job === key), known = mine.length && mine.every(p => before[p.key] && before[p.key].level === 'alarm'); // schon gemeldet: nur noch ein Versuch am Tag
    if (done.length >= (known ? 1 : MAX_RESTARTS) || lastStart < RESTART_GAP) { console.log(`${key}: schon ${done.length} Neustarts in 24 Stunden, warte.`); continue; }
    try {
      if (key === 'pages') gh(`${API}/pages/builds`, { method: 'POST' }); else gh(`${API}/actions/workflows/${key}.yml/dispatches`, { method: 'POST', body: { ref: 'main' } });
      (restarts[key] = done).push(NOW.toISOString()); started.push(key);
      if (jobs[key]) jobs[key].running = true;
      console.log(`→ ${key} neu gestartet`);
      if (!DRY) sleep(20e3); // Pushs nicht gleichzeitig
    } catch (e) { console.log(`::warning::${key} ließ sich nicht starten: ${e.message}`); }
  }

  problems = problems.map(p => {
    const since = before[p.key] ? before[p.key].since : NOW.toISOString(), alarm = p.alarm || (NOW - new Date(since)) / H >= p.grace;
    return { key: p.key, level: alarm ? 'alarm' : 'hinweis', leagues: p.leagues, title: p.title, text: p.text, since, job: p.job || undefined, url: p.url || undefined, urlText: p.urlText, todo: p.todo || (TODO[p.key] ? p.key : 'code') };
  });
  problems.forEach(p => console.log(`${p.level === 'alarm' ? '🔴' : '🟡'} ${p.title} (seit ${fmt(p.since)}): ${p.text}`));
  if (!problems.length) console.log(`🟢 Alles in Ordnung: ${Object.keys(jobs).length} Workflows, ${Object.keys(data.facts).length} Datenprüfungen, Website und Takt.`);

  report(problems.filter(p => p.level === 'alarm'), old.issue);
  save({
    checked: NOW.toISOString(), season: cal.season, week: cal.week, inSeason: data.inSeason, clock: clock.last, site: site.ok,
    jobs: Object.fromEntries(Object.entries(jobs).map(([k, j]) => [k, { name: j.name, every: j.every, ok: j.ok, state: j.state, running: j.running || undefined }])),
    data: data.facts, problems, restarts, started, issue: old.issue,
  });
})().catch(e => { console.error(`::error::Wächter abgebrochen: ${e.message}`); process.exit(1); });

// ---------- Meldung: ein Issue, das sich selbst pflegt ----------
function report(alarms, info) {
  const open = (gh(`${API}/issues?labels=waechter&state=open&per_page=5`, { optional: true }) || []).find(i => !i.pull_request);
  if (!alarms.length) {
    if (!open) return;
    gh(`${API}/issues/${open.number}/comments`, { method: 'POST', body: { body: `✅ Alles läuft wieder (${fmt(NOW)}).` } });
    gh(`${API}/issues/${open.number}`, { method: 'PATCH', body: { state: 'closed', state_reason: 'completed' } });
    push('✅ Alles läuft wieder', 'Foodball und DOPE bekommen wieder neue Daten.');
    return;
  }
  const names = [...new Set(alarms.flatMap(p => p.leagues))].map(l => LEAGUES[l].name).join(' und ');
  const title = `🔔 ${alarms[0].title}${alarms.length > 1 ? ` und ${alarms.length - 1} weitere${alarms.length === 2 ? 's Problem' : ' Probleme'}` : ''}`;
  const keys = `<!-- ${alarms.map(p => p.key).sort().join(' ')} -->`;
  const steps = t => TODO[t].map((s, i) => `${i + 1}. ${s}`).join('\n');
  const body = [
    `@${OWNER} hier kommt der Wächter allein nicht weiter (${names}).`,
    ...alarms.map(p => `### ${p.title}\n${p.text}\n\nSeit ${fmt(p.since)}.${p.url ? ` [${p.urlText || 'Letzter fehlgeschlagener Lauf'}](${p.url})` : ''}\n\n**Was zu tun ist**\n${steps(p.todo)}`),
    `---\nAutomatisch vom Wächter, Stand ${fmt(NOW)}. Das Issue schließt sich von selbst, sobald alles läuft.`, keys,
  ].join('\n\n');
  if (!open) {
    gh(`${API}/labels`, { method: 'POST', body: { name: 'waechter', color: 'd97706', description: 'Automatische Meldungen des Wächters' }, optional: true });
    const i = gh(`${API}/issues`, { method: 'POST', body: { title, body, labels: ['waechter'] } });
    console.log(`Issue #${i.number} geöffnet.`);
    push(title, `${alarms[0].text}\n\nAnleitung im Issue #${i.number}.`, `https://github.com/${REPO}/issues/${i.number}`);
    return;
  }
  const known = (open.body.match(/<!-- ([^>]*) -->\s*$/) || [])[1] || '', fresh = alarms.filter(p => !known.split(' ').includes(p.key));
  gh(`${API}/issues/${open.number}`, { method: 'PATCH', body: { title, body } });
  if (fresh.length) {
    gh(`${API}/issues/${open.number}/comments`, { method: 'POST', body: { body: `Neu dazugekommen: ${fresh.map(p => p.title).join(', ')}.` } });
    push(title, fresh.map(p => p.text).join('\n'), `https://github.com/${REPO}/issues/${open.number}`);
  }
}

function testMessage() {
  gh(`${API}/labels`, { method: 'POST', body: { name: 'waechter-test', color: '9ca3af', description: 'Testmeldung des Wächters' }, optional: true });
  const i = gh(`${API}/issues`, { method: 'POST', body: { title: '🔔 Testmeldung des Wächters', labels: ['waechter-test'], body: `@${OWNER} so meldet sich der Wächter, wenn Foodball oder DOPE keine neuen Daten mehr bekommen und ein Neustart nicht hilft. Dann steht hier, was los ist und was zu tun ist.\n\nDas war nur ein Test, es ist nichts zu tun.` } });
  gh(`${API}/issues/${i.number}`, { method: 'PATCH', body: { state: 'closed', state_reason: 'completed' } });
  push('Testmeldung des Wächters', 'So meldet er sich, wenn etwas klemmt. Es ist nichts zu tun.', `https://github.com/${REPO}/issues/${i.number}`);
  console.log(`Testmeldung verschickt (Issue #${i.number})${process.env.NTFY_TOPIC ? ' und ntfy' : ', ntfy ist nicht eingerichtet'}.`);
}

function push(title, message, click) {
  const topic = process.env.NTFY_TOPIC;
  if (!topic || DRY) return;
  try { execFileSync('curl', ['-sS', '--max-time', '20', '-H', 'content-type: application/json', '--data-binary', '@-', 'https://ntfy.sh/'], { input: JSON.stringify({ topic, title, message, priority: 4, ...(click ? { click } : {}) }), stdio: ['pipe', 'ignore', 'pipe'] }); }
  catch (e) { console.log('ntfy nicht erreichbar.'); }
}

// ---------- Stand in den Branch „status“ (ein Commit ohne Vorgänger, ersetzt den alten) ----------
function save(status) {
  const json = JSON.stringify(status, null, 1);
  if (DRY) { const f = process.env.WAECHTER_OUT; if (f) fs.writeFileSync(f, json); console.log(`   [Test] status.json, ${json.length} Zeichen`); return; }
  const blob = c => gh(`${API}/git/blobs`, { method: 'POST', body: { content: c, encoding: 'utf-8' } }).sha;
  const tree = gh(`${API}/git/trees`, { method: 'POST', body: { tree: [
    { path: 'status.json', mode: '100644', type: 'blob', sha: blob(json) },
    { path: 'README.md', mode: '100644', type: 'blob', sha: blob('Stand des Wächters (automation/waechter.js auf main). Wird bei jedem Lauf ersetzt, nicht von Hand ändern.\n') },
  ] } }).sha;
  const commit = gh(`${API}/git/commits`, { method: 'POST', body: { message: `Wächter ${status.checked}`, tree, parents: [] } }).sha;
  if (gh(`${API}/git/ref/heads/status`, { optional: true })) gh(`${API}/git/refs/heads/status`, { method: 'PATCH', body: { sha: commit, force: true } });
  else gh(`${API}/git/refs`, { method: 'POST', body: { ref: 'refs/heads/status', sha: commit } });
  console.log('Stand gespeichert (Branch status).');
}
