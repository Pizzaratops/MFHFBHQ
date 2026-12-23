#!/usr/bin/env node
// ============================================================
//  EINTRAGEN — Einträge des Commish übernehmen (23.12.2026)
// ============================================================
//  Das Formular im Hub („✍️ Eintragen“, core/entries-form.js) öffnet ein
//  fertig ausgefülltes GitHub-Issue. Dieses Skript liest alle offenen Einträge,
//  prüft sie nach denselben Regeln wie das Formular (core/entries.js), schreibt
//  sie nach leagues/<liga>/data/entries.js, antwortet im Issue und schließt es.
//
//  Sicherheit: Es zählen nur Issues, die der Besitzer des Repos selbst angelegt
//  hat. Der Inhalt gilt trotzdem als fremd: Übernommen werden nur bekannte
//  Felder mit geprüften Werten, Texte erscheinen auf der Seite als reiner Text.
//
//  Es werden immer ALLE offenen Einträge abgearbeitet, nicht nur der auslösende:
//  Kommen mehrere schnell hintereinander, verwirft GitHub wartende Läufe.
//
//  Usage: node automation/eintragen.js lesen       (schreibt Dateien + Ergebnis)
//         node automation/eintragen.js antworten   (erst nach dem Push)
//         node automation/eintragen.js direkt '{"liga":"dope","art":"beitrag","paid":[["svennyg",2027]]}'
//           trägt ohne Issue ein, mit derselben Prüfung. So macht es Claude, wenn Beyaz ihm etwas
//           schickt: danach entries.js committen und pushen. Zurücknehmen geht wie sonst im Formular.
//    EINTRAGEN_FIXTURE=x.json  Issues aus einer Datei, keine Antworten (Test)
// ============================================================

const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const E = require('../core/entries');

const HUB = process.env.EINTRAGEN_HUB || path.join(__dirname, '..');
const REPO = process.env.GITHUB_REPOSITORY || 'Pizzaratops/MFHFBHQ', OWNER = REPO.split('/')[0], API = `repos/${REPO}`;
const RESULT = path.join(process.env.RUNNER_TEMP || '/tmp', 'eintragen.json');
const FX = process.env.EINTRAGEN_FIXTURE ? JSON.parse(fs.readFileSync(process.env.EINTRAGEN_FIXTURE, 'utf8')) : null;
const SITE = `https://${OWNER.toLowerCase()}.github.io/${REPO.split('/')[1]}/#/`;

function gh(url, method = 'GET', body = null) {
  if (FX && method !== 'GET') { console.log(`   [Test] ${method} ${url} ${JSON.stringify(body)}`); return {}; }
  for (let i = 1; ; i++) {
    try { return JSON.parse(execFileSync('gh', ['api', '-X', method, url, ...(body ? ['--input', '-'] : [])], { input: body ? JSON.stringify(body) : undefined, encoding: 'utf8', stdio: ['pipe', 'pipe', 'pipe'], maxBuffer: 64e6 }) || '{}'); }
    catch (e) { if (i === 3) throw new Error(`${method} ${url}: ${`${e.stderr || e.message}`.split('\n')[0]}`); Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 3000 * i); }
  }
}
function load(file) {
  const f = path.join(HUB, file); if (!fs.existsSync(f)) return {};
  const src = fs.readFileSync(f, 'utf8'), names = [...new Set([...src.matchAll(/^\s*(?:const|let|var)\s+([A-Z_][A-Z0-9_]*)\s*=/gm)].map(m => m[1]))];
  return new Function(`${src}\n;return {${names.join(',')}};`)();
}
const HEAD = `// ============================================================
//  LEAGUE_ENTRIES — Einträge des Commish (✍️ Eintragen im Hub)
// ============================================================
//  AUTO-GENERIERT von automation/eintragen.js (Workflow eintragen.yml).
//  Nicht von Hand ändern. nr = GitHub-Issue, aus dem der Eintrag kommt (große
//  Zahl = von Claude eingetragen: node automation/eintragen.js direkt '…').
//  Was die Felder bedeuten: core/entries.js.
// ============================================================

`;
const FILES = ['teams', 'league-dues', 'trades', 'trades-auto', 'draft', 'rosters-live', 'rulebook', 'entries'];
function save(L, list) {
  fs.writeFileSync(path.join(HUB, `leagues/${L.key}/data/entries.js`), `${HEAD}const LEAGUE_ENTRIES = [${list.length ? `\n${list.map(e => `  ${JSON.stringify(e)}`).join(',\n')}\n` : ''}];\n`);
  load(`leagues/${L.key}/data/entries.js`); // lässt sich lesen?
  console.log(`${L.key}: ${list.length} ${list.length === 1 ? 'Eintrag' : 'Einträge'}`);
}
const plain = s => String(s).replace(/@/g, '@\u200b'); // niemanden aus Versehen anpingen

function read() {
  const LEAGUES = load('js/leagues.js').LEAGUES.filter(l => l.entries), S = {};
  const stateOf = L => S[L.key] || (S[L.key] = (() => {
    const base = Object.assign({}, ...FILES.map(f => load(`leagues/${L.key}/data/${f}.js`)));
    return { L, base, list: base.LEAGUE_ENTRIES || [], changed: false };
  })());
  const data = s => { const b = { ...s.base, LEAGUE_ENTRIES: s.list }; return E.apply(s.L, b); };

  const issues = (FX || gh(`${API}/issues?state=open&creator=${OWNER}&sort=created&direction=asc&per_page=50`))
    .filter(i => !i.pull_request && i.user && i.user.login === OWNER && String(i.title).startsWith('✍'));
  const results = issues.map(i => {
    const no = text => ({ nr: i.number, ok: false, text });
    let raw = null;
    try { raw = JSON.parse((String(i.body || '').match(/```json\s*([\s\S]*?)```/) || [])[1]); } catch (e) { return no('Die Daten im Eintrag sind unvollständig. Auf GitHub bitte nichts am Text ändern. Kam das Formular dort leer an, den Link im Hub gedrückt halten und im Browser öffnen statt in der GitHub-App.'); }
    const L = LEAGUES.find(l => l.key === (raw || {}).liga);
    if (!L) return no('Diese Liga kenne ich nicht.');
    const s = stateOf(L), twin = s.list.find(e => e.nr === i.number || (raw.id && e.id === raw.id));
    if (twin) return { nr: i.number, ok: true, league: L.key, art: twin.art, word: 'Steht schon drin', text: E.describe(L, data(s), twin).title, lines: [] };
    const x = E.clean(raw), now = data(s), err = E.check(L, now, x);
    if (err) return no(err);
    const d = E.describe(L, now, x), id = /^[a-z0-9]{6,16}$/.test(raw.id || '') ? raw.id : undefined;
    const art = x.art === 'zurueck' ? s.list.find(e => e.nr === x.ref).art : x.art;
    s.list = x.art === 'zurueck' ? s.list.filter(e => e.nr !== x.ref) : s.list.concat({ nr: i.number, at: i.created_at, ...(id ? { id } : {}), ...x });
    s.changed = true;
    // Foodball: Wer Picks künftiger Jahre tauscht, zahlt diese Jahre sofort
    const after = data(s), owes = [];
    if (x.art === 'trade' && (L.dues || {}).tradedPicksOwe) [...new Set(x.sides.flatMap(t => t.picks.map(p => p[0])))].sort().forEach(y => { const t = x.sides.map(q => q.team).filter(q => !E.paidIn(after, q, y)); if (t.length) owes.push(`Beitrag ${y} noch offen: ${t.map(q => E.nameOf(after, q)).join(' und ')}`); });
    return x.art === 'zurueck' ? { nr: i.number, ok: true, league: L.key, art, word: 'Zurückgenommen', text: d.title.replace(/^Zurücknehmen: /, ''), lines: [] } : { nr: i.number, ok: true, league: L.key, art, word: 'Eingetragen', text: d.title, lines: d.lines.concat(owes) };
  });

  Object.values(S).filter(s => s.changed).forEach(s => save(s.L, s.list));
  fs.writeFileSync(RESULT, JSON.stringify(results));
  results.forEach(r => console.log(`#${r.nr} ${r.ok ? '✅' : '❌'} ${r.text}`));
  if (!results.length) console.log('Keine offenen Einträge.');
}

// Ohne Umweg über GitHub: ein Eintrag aus der Kommandozeile
function direct(json) {
  const raw = JSON.parse(json || 'null'), L = load('js/leagues.js').LEAGUES.find(l => l.entries && l.key === (raw || {}).liga);
  if (!L) throw new Error('Feld „liga“ fehlt oder kennt keine Einträge (bwp, dope).');
  const base = Object.assign({}, ...FILES.map(f => load(`leagues/${L.key}/data/${f}.js`))), list = base.LEAGUE_ENTRIES || [], x = E.clean(raw);
  const now = l => E.apply(L, { ...base, LEAGUE_ENTRIES: l }), err = E.check(L, now(list), x);
  if (err) throw new Error(`Nicht eingetragen: ${err}`);
  const nr = Math.max(Math.floor(Date.now() / 1000), ...list.map(e => e.nr + 1)), d = E.describe(L, now(list), x);
  save(L, x.art === 'zurueck' ? list.filter(e => e.nr !== x.ref) : list.concat({ nr, at: new Date().toISOString(), ...x }));
  console.log(`✅ ${d.title}${d.lines.map(l => `\n   ${l}`).join('')}`);
}

function answer() {
  (fs.existsSync(RESULT) ? JSON.parse(fs.readFileSync(RESULT, 'utf8')) : []).forEach(r => {
    const page = r.league ? `${SITE}${r.league}/${E.KINDS[r.art].page}` : SITE;
    const body = r.ok
      ? `✅ **${r.word}:** ${plain(r.text)}${r.lines && r.lines.length ? `\n\n${r.lines.map(l => `- ${plain(l).replace(/\n+/g, ' ')}`).join('\n')}` : ''}\n\nIn ein bis zwei Minuten [auf der Seite](${page}).${r.word === 'Eingetragen' ? ' Falsch? Im Hub unter „✍️ Eintragen“ bei „Letzte Einträge“ zurücknehmen.' : ''}`
      : `❌ **Nicht eingetragen:** ${plain(r.text)}\n\nBitte im Hub neu ausfüllen.`;
    gh(`${API}/issues/${r.nr}/comments`, 'POST', { body });
    gh(`${API}/issues/${r.nr}`, 'PATCH', { state: 'closed', state_reason: r.ok ? 'completed' : 'not_planned' });
    console.log(`#${r.nr} beantwortet`);
  });
}

try { process.argv[2] === 'antworten' ? answer() : process.argv[2] === 'direkt' ? direct(process.argv[3]) : read(); }
catch (e) { console.error(`::error::${e.message}`); process.exit(1); }
