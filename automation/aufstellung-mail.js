#!/usr/bin/env node
// ============================================================
//  AUFSTELLUNGS-MAIL (Foodball + DOPE, seit 23.12.2026)
// ============================================================
//  Zwei Mails pro Woche an Beyaz, beide Ligen zusammen und nur, wenn es etwas gibt:
//    Do 18:30 Uhr  Wer hat noch einen leeren Platz oder jemanden mit Bye oder Out
//                  in der Aufstellung?
//    Di 10 Uhr     Auswertung der Woche: Wer stand beim Kickoff so da?
//  Grundlage ist leagues/<liga>/data/lineup-check.js (automation/aufstellung.js),
//  gestartet wird das Skript von .github/workflows/aufstellung-mail.yml.
//
//  Die Mail verschickt GitHub: ein Kommentar in EINEM festen Issue (Label
//  „aufstellung“), das geschlossen bleibt. Ein Kommentar ist genau eine Mail, ein
//  Issue auf- und wieder zuzumachen wären zwei. Der Titel ist der Betreff und wird
//  vorher angepasst. Im Text des Issues steht, was zuletzt geprüft wurde. Daran
//  erkennt ein zweiter Start am selben Tag, dass alles erledigt ist.
//  Bewusst ohne Links und ohne fertigen Text für den Chat (Wunsch Beyaz, 23.12.2026).
//
//  Usage: node automation/aufstellung-mail.js
//    NOW=2026-12-24T17:30:00Z   Uhrzeit für Tests
//    AUFSTELLUNG_PROBE=1        nur eine Beispiel-Mail (Teams und Spieler erfunden)
//    AUFSTELLUNG_DRY=1          zeigt nur, was an GitHub ginge
//    AUFSTELLUNG_ISSUE=x.json   das feste Issue aus einer Datei (Test)
//    HUB_ROOT=…                 anderer Hub-Ordner (Test)
// ============================================================

const fs = require('fs');
const { OWNER, load, gh } = require('./lib/hub');
const W = require('../sports/nfl/lineup-text.js');

const NOW = process.env.NOW ? new Date(process.env.NOW) : new Date(), DRY = process.env.AUFSTELLUNG_DRY === '1', PROBE = process.env.AUFSTELLUNG_PROBE === '1';
const H = 3600e3, NAME = 'Aufstellungs-Check (Foodball + DOPE)', LABEL = 'aufstellung', MARK = 'aufstellungs-mail';

// ---------- Eine Liga ----------
function league(key) {
  const D = (f, n) => load(`leagues/${key}/data/${f}.js`, n), L = load('js/leagues.js', 'LEAGUES').find(l => l.key === key);
  const teams = D('teams', 'LEAGUE_TEAMS') || [], S = D('lineup-check', 'LINEUP_CHECK') || {}, entries = (D('entries', 'LEAGUE_ENTRIES') || []).filter(x => x.season === S.season);
  return { L, S, team: id => teams.find(t => t.id === id) || { name: id }, has: (art, id) => entries.some(x => x.art === art && x.week === S.week && x.team === id), warned: id => entries.filter(x => x.art === 'verwarnung' && x.team === id).map(x => x.week) };
}

// Fälle nach Team: [{ name, icon, n, text }]
const byTeam = (g, l, text) => [...new Set(l.map(x => x.team))].map(id => { const own = l.filter(x => x.team === id), t = g.team(id); return { name: t.name, icon: t.emoji || '•', n: own.length, text: text(own, id) }; });
const auto = (g, l) => !!g.L.autoSub && l.some(x => x.type === 'out');

// Donnerstag: Was ist vor dem Kickoff noch offen?
function open(g) {
  const { S } = g;
  if (!S.last || new Date(S.last) < NOW) return { pause: true };
  if (NOW - new Date(S.checked) > 12 * H) return { old: true };
  const l = (S.issues || []).filter(x => x.type !== 'wackelt' && !x.ok && !g.has('ausnahme', x.team) && new Date(x.frist) > NOW).sort((a, b) => a.frist.localeCompare(b.frist));
  return { auto: auto(g, l), teams: byTeam(g, l, own => W.byLimit(own).map(([k, x]) => `${x.map(y => y.text).join(', ')} (${k})`).join(' · ')) };
}

// Dienstag: Wer stand beim Kickoff noch so da? Ausnahmen und schon eingetragene Verwarnungen dieser Woche fallen weg
function played(g) {
  const { S } = g, age = NOW - new Date(S.last || 0);
  if (!(age > 0 && age < 72 * H)) return { pause: true };
  if (new Date(S.checked) < new Date(S.last)) return { old: true };
  const log = ((S.log || {})[S.week] || []).filter(x => !g.has('ausnahme', x.team) && !g.has('verwarnung', x.team)), l = log.filter(x => !x.late);
  return {
    auto: auto(g, l), late: log.filter(x => x.late).map(x => `${x.player} (${g.team(x.team).name})`),
    teams: byTeam(g, l, (own, id) => { const w = g.warned(id); return `${own.map(W.fault).join(', ')}${w.length ? ` (schon verwarnt in Woche ${w.join(' und ')}, wäre der ${w.length + 1}. Verstoß)` : ''}`; }),
  };
}

// ---------- Texte ----------
// parts = [{ g, r }] mit r aus open() oder played()
function write(kind, week, parts) {
  const all = parts.flatMap(p => p.r.teams || []), n = all.length, thu = kind === 'do';
  const what = thu ? (n === 1 ? `${all[0].n === 1 ? 'Lücke' : `${all[0].n} Lücken`} bei ${all[0].name}` : `Lücken bei ${n} Teams`) : `${n === 1 ? all[0].name : `${n} Teams`} mit Lücke gestartet`;
  const lists = parts.filter(p => (p.r.teams || []).length).map(p => `**${p.g.L.short}**\n\n${p.r.teams.map(t => `- ${t.icon} **${t.name}:** ${t.text}`).join('\n')}`);
  const old = parts.filter(p => p.r.old), late = parts.flatMap(p => p.r.late || []), sub = parts.some(p => p.r.auto);
  return {
    n, title: `${thu ? '⏰' : '📋'} Woche ${week}: ${what}`,
    intro: thu ? `in Woche ${week} sind noch nicht alle Aufstellungen komplett.` : `${n === 1 ? 'ein Team ist' : `${n} Teams sind`} in Woche ${week} mit einer Lücke in der Aufstellung gestartet.`,
    text: [
      ...lists,
      late.length && `Kein Verstoß, weil es erst kurz vor dem Kickoff feststand: ${late.join(', ')}.`,
      sub && (thu ? 'Auto-Subs in DOPE sieht der Check nicht.' : 'Hat in DOPE ein Auto-Sub gegriffen, zählt es nicht.'),
      old.length && `Nicht geprüft, weil neue Daten fehlen: ${old.map(p => p.g.L.short).join(' und ')}.`,
      thu ? `Stand ${W.when(Math.min(...parts.filter(p => p.r.teams).map(p => +new Date(p.g.S.checked))))}.` : 'Eine Verwarnung trägst du über ✍️ Eintragen ein oder schickst sie Claude.',
    ].filter(Boolean).join('\n\n'),
  };
}

// ---------- Das feste Issue ----------
const api = (url, method, body) => {
  if (!DRY) return gh(url, { method, body });
  console.log(`   [Test] ${method} ${url}${body.title ? `\n      Titel: ${body.title}` : ''}${body.body ? `\n${body.body.replace(/^/gm, '      ')}` : ''}${body.state ? `\n      → ${body.state}` : ''}`);
  return { number: 0, title: body.title, body: body.body };
};
const about = done => [
  'Hier meldet sich der Aufstellungs-Check für Foodball und DOPE, und nur, wenn es etwas gibt:',
  '- **Donnerstag, 18:30 Uhr:** Wer hat noch einen leeren Platz oder jemanden mit Bye oder Out in der Aufstellung?\n- **Dienstag, 10 Uhr:** Auswertung der Woche. Wer stand beim Kickoff so da?',
  'Das Issue bleibt absichtlich geschlossen und wird jede Woche wiederverwendet. Jeder Kommentar ist eine Mail.',
  done.length && `**Zuletzt geprüft**\n\n${done.map(d => `- ${d.text}`).join('\n')}`,
  `<!-- ${MARK} ${JSON.stringify(done)} -->`,
].filter(Boolean).join('\n\n');
const doneOf = i => { try { return JSON.parse((String(i.body || '').match(new RegExp(`<!-- ${MARK} (.*) -->`)) || [])[1]) || []; } catch (e) { return []; } };
function thread() {
  const all = process.env.AUFSTELLUNG_ISSUE ? [JSON.parse(fs.readFileSync(process.env.AUFSTELLUNG_ISSUE, 'utf8'))] : gh(`/issues?labels=${LABEL}&state=all&per_page=50`) || [];
  const mine = all.find(i => !i.pull_request && String(i.body || '').includes(`<!-- ${MARK} `));
  if (mine) return mine;
  try { api('/labels', 'POST', { name: LABEL, color: '0e8a16', description: 'Aufstellungs-Check (Foodball + DOPE)' }); } catch (e) { /* gibt es schon */ }
  const i = api('/issues', 'POST', { title: NAME, body: about([]), labels: [LABEL] });
  api(`/issues/${i.number}`, 'PATCH', { state: 'closed', state_reason: 'completed' });
  return i;
}
// Erst Titel und Vermerk, dann die Mail. Scheitert sie, kommt der alte Stand zurück und der nächste Start versucht es noch einmal
function send(i, title, text, done) {
  api(`/issues/${i.number}`, 'PATCH', { title, body: about(done) });
  try { api(`/issues/${i.number}/comments`, 'POST', { body: text }); }
  catch (e) { try { api(`/issues/${i.number}`, 'PATCH', { title: i.title, body: i.body }); } catch (x) { /* Vermerk bleibt */ } throw e; }
}

// ---------- Beispiel-Mail: derselbe Weg mit erfundenen Teams ----------
function probe() {
  const next = (wd, h, m) => { const x = new Date(NOW); x.setUTCHours(h, m, 0, 0); do x.setUTCDate(x.getUTCDate() + 1); while (x.getUTCDay() !== wd); return x.toISOString(); }, soon = next(5, 1, 15), sunday = next(0, 18, 0);
  const names = { a: { name: 'Testteam Eins', emoji: '🧪' }, b: { name: 'Testteam Zwei', emoji: '🔬' } };
  const demo = (short, S, more) => ({ L: { short, autoSub: short === 'DOPE' }, S: { week: 16, checked: NOW.toISOString(), ...S }, team: id => names[id], has: () => false, warned: () => [], ...more });
  const out = { team: 'a', type: 'out', player: 'Max Muster', status: 'O', kickoff: soon, frist: soon, text: 'Max Muster (RB) ist Out' }, empty = { team: 'b', type: 'leer', frist: sunday, text: 'TE-Platz ist leer' };
  const before = [demo('Foodball', { last: sunday, issues: [{ ...empty, team: 'a' }] }), demo('DOPE', { last: sunday, issues: [out, empty] })];
  const past = new Date(NOW - 8 * H).toISOString(), after = [demo('Foodball', { last: past, log: { 16: [{ ...empty, team: 'a' }] } }, { warned: () => [7] }), demo('DOPE', { last: past, log: { 16: [out] } })];
  const a = write('do', 16, before.map(g => ({ g, r: open(g) }))), b = write('di', 16, after.map(g => ({ g, r: played(g) }))), i = thread();
  send(i, `⏰ Nur ein Test: ${a.title.replace(/^\S+ /, '')}`, `@${OWNER} das ist nur ein Test, Teams und Spieler sind erfunden.\n\n### Donnerstag, 18:30 Uhr\n\n${a.text}\n\n### Dienstag, 10 Uhr\n\n${b.text}`, doneOf(i));
  console.log(`Beispiel-Mail verschickt (Issue #${i.number}).`);
}

// ---------- Ablauf ----------
function run() {
  const c = W.clock(NOW), kind = c.wd === 'Do' && c.t >= '18:30' && c.t < '23:00' ? 'do' : c.wd === 'Di' && c.t >= '10:00' && c.t < '20:00' ? 'di' : null;
  if (!kind) { console.log(`${c.wd} ${c.t} Uhr: nichts fällig (Do ab 18:30 Uhr, Di ab 10 Uhr).`); return; }
  const parts = ['bwp', 'dope'].map(league).map(g => ({ g, r: (kind === 'do' ? open : played)(g) })).filter(p => !p.r.pause);
  parts.filter(p => p.r.old).forEach(p => console.log(`::warning::${p.g.L.short}: letzter Check ${p.g.S.checked}, zu alt.`));
  const live = parts.filter(p => p.r.teams);
  if (!live.length) { console.log('Keine laufende Woche, nichts zu melden.'); return; }
  const { season, week } = live[0].g.S, key = `${season}-${week}-${kind}`, i = thread(), done = doneOf(i);
  if (done.some(d => d.k === key)) { console.log(`Woche ${week}: schon erledigt.`); return; }
  const mail = write(kind, week, parts), stamp = `${c.wd} ${new Intl.DateTimeFormat('de-DE', { timeZone: 'Europe/Berlin', day: '2-digit', month: '2-digit' }).format(NOW)}, ${c.t} Uhr`;
  const next = [{ k: key, text: `${stamp}: Woche ${week}, ${mail.n ? `${mail.n} ${mail.n === 1 ? 'Team' : 'Teams'} gemeldet` : kind === 'do' ? 'alles aufgestellt' : 'nichts zu beanstanden'}` }, ...done].slice(0, 6);
  if (!mail.n) { api(`/issues/${i.number}`, 'PATCH', { title: NAME, body: about(next) }); console.log(`${next[0].text}, keine Mail.`); return; }
  send(i, mail.title, `@${OWNER} ${mail.intro}\n\n${mail.text}`, next);
  console.log(`${next[0].text}. Mail: ${mail.title}`);
}

if (PROBE) probe(); else run();
