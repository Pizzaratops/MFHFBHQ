#!/usr/bin/env node
'use strict';
// ============================================================
//  DYNASTY-RÄNGE TACO TUESDAY: dreimal pro Saison mischen, Teams immer aktuell
// ============================================================
//  Wunsch Beyaz (23.12.2026): „ähnlich wie bei DOPE, aber 3x anstatt 2x: Einmal zum
//  Saisonbeginn, einmal zur Mitte und einmal zum Ende der Reg Season.“
//  Läuft im TTHQ-Sync jede Stunde mit, gemischt wird nur an den drei Terminen
//  (lib/dynasty-files.js, montags vormittags). Kein Termin → nur NBA-Teams.
//
//  So wird gemischt (Regel seit 29.10.2026: Mittel aus drei Listen)
//    1. Hashtag frisch holen (sync-hashtag.js). MFHFB und Matt kommen aus
//       data/dynasty-state.json, neue Dateien über import-dynasty-list.js.
//    2. Alle drei Listen auf denselben Tag bringen: Wer seit dem Stand einer Liste
//       besser oder schlechter spielt als erwartet, rückt darin um die Live-Form
//       weiter (Formel und Prüfung in lib/dynasty-form.js). Sonst hinge der Rang
//       zu zwei Dritteln an Listen aus dem Sommer.
//    3. Durchschnitt, neu sortieren, 1..N. Fehlt ein Spieler in einer Liste: Liegt
//       sein Schnitt der übrigen hinter 75 % ihrer Länge, zählt er dort als knapp
//       hinter dem Ende, sonst zählt die Liste für ihn nicht (Lücke/Namensproblem).
//       Ausnahme MFHFB: Beyaz' Liste ist kurz (Dezember 2026: 323 Spieler). Wer dort fehlt,
//       hat nur die anderen Quellen (Beyaz, 29.12.2026).
//    4. Feste Plätze („fixed“ in dynasty-state.json), nur solange der Spieler kein
//       NBA-Team hat. Spieler auf NBA-Kadern, die in keiner Liste stehen, ans Ende.
//    5. Punkt im Verlauf. Danach zählt build-dynasty-live.js nur noch die Form SEIT
//       dem Mischen, sonst stünde sie doppelt in Rang und Trade-Wert.
//
//  Zwischen den Terminen: Wer neu auf einem NBA-Kader steht (Rookies ab Juli), kommt dort in
//  die Liste, wo ihn Hashtag Basketball sieht, gemessen an seinen Nachbarn. Kennt Hashtag ihn
//  noch nicht, zählt sein NBA-Pick: Hashtag führt für jede Klasse Platzhalter („2027 Draft
//  (Pick 5-8)“). Sonst ans Ende. Diese vorläufigen Plätze stehen in dynasty-state.json („placed“)
//  und werden neu vergeben, sobald Hashtag die echten Namen hat. So steht die Draft-Klasse vor
//  dem TTHQ-Draft schon richtig drin.
//
//  Kommt eine neue Liste bis 21 Tage nach dem Termin, wird derselbe Punkt neu gemischt.
//  Verpasste Termine werden so lange nachgeholt.
//
//  Usage (im TTHQ-Sync ohne Argument):
//    node leagues/tthq/scripts/dynasty-ranks.js                    Teams + mischen, wenn fällig
//    node leagues/tthq/scripts/dynasty-ranks.js start|mitte|ende   sofort (bis 60 Tage um den Termin)
//    --probe = nur rechnen und die größten Sprünge zeigen, nichts schreiben (allein: nächstgelegener Termin)
//  Auf GitHub: Actions → „TTHQ Sync“ → Run workflow → dynasty = probe, start, mitte oder ende.
// ============================================================

const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');
const F = require('./lib/dynasty-form.js');
const D = require('./lib/dynasty-files.js');
const { keyOf } = F, { DAY, iso } = D;

const args = process.argv.slice(2), probe = args.includes('--probe'), mode = args.find(a => !a.startsWith('--')) || 'auto';
const now = process.env.DYN_NOW ? Date.parse(process.env.DYN_NOW) : Date.now(), today = iso(now);
const RETRY = 21, LISTS = { mfhfb: 'MFHFB', matt: 'Matt Lawson', hashtag: 'Hashtag' };
const fail = msg => { console.error(`::error::Dynasty-Ränge: ${msg}`); process.exit(1); };
if (!['auto', 'start', 'mitte', 'ende'].includes(mode)) fail(`Unbekannter Modus „${mode}“ (start, mitte, ende oder ohne Angabe).`);

const { DYNASTY_PLAYERS: current, DYNASTY_META: meta } = D.readRanks(), state = D.readState();
if (!current || !meta) fail('rankings.js ist nicht lesbar.');
const cal = D.calendar(now), isDone = d => state.mix.season === d.season && state.mix.phase === d.phase;
const due = cal.filter(d => now >= d.at && now < d.at + RETRY * DAY).pop() || null;
const nextAt = () => iso((due && !isDone(due) ? due : cal.find(d => d.at > now && !isDone(d))).at); // vorgezogene Termine zählen als erledigt, ein verpasster Termin bleibt stehen, bis er nachgeholt ist

// ---------- NBA-Teams ----------
const CANON = { NOP: 'NOR', NO: 'NOR', PHX: 'PHO', WSH: 'WAS', GS: 'GSW', SA: 'SAS', NY: 'NYK', UTAH: 'UTA', BRK: 'BKN' };
const canon = a => CANON[String(a || '').toUpperCase()] || String(a || '').toUpperCase();
const roster = new Map(), POS = { G: 'PG/SG', F: 'SF/PF' };
Object.entries((F.load(path.join(F.SPORT_DATA, 'nba-rosters.js'), ['NBA_ROSTERS']).NBA_ROSTERS || { teams: {} }).teams)
  .forEach(([t, l]) => l.forEach(p => roster.set(keyOf(p.n), { team: canon(t), name: p.n, pos: POS[p.pos] || p.pos || '', dob: p.dob || null })));
// letztes Spiel als zweite Quelle (fehlt jemand bei ESPN im Kader, obwohl er spielt)
const S = ((F.load(path.join(F.SPORT_DATA, 'livescores-season.js'), ['LIVESCORES_SEASON']).LIVESCORES_SEASON || {}).season || {}).nba || {};
const lastDay = Object.keys(S).sort().pop(), played = new Map();
if (lastDay && now - Date.parse(`${lastDay}T12:00:00Z`) < 21 * DAY) S[lastDay].players.forEach(p => played.set(keyOf(p.name), canon(p.team)));
const teamsOk = roster.size >= 350;
const teamOf = (key, old) => (!teamsOk ? old : roster.has(key) ? roster.get(key).team : played.get(key) || 'FA');

// ---------- Ist ein Termin fällig? ----------
let target = null, why = '';
if (mode === 'auto' && probe) target = cal.slice().sort((a, b) => Math.abs(now - a.at) - Math.abs(now - b.at))[0];
else if (mode === 'auto') {
  target = due;
  if (target && isDone(target)) {
    const fresh = Object.keys(state.lists).filter(id => state.lists[id].date !== state.mix.used[id]);
    if (fresh.length) why = `neue Liste: ${fresh.map(id => LISTS[id]).join(', ')}`; else target = null;
  }
} else {
  const phase = { start: 'start', mitte: 'mid', ende: 'end' }[mode];
  target = cal.filter(d => d.phase === phase).sort((a, b) => Math.abs(now - a.at) - Math.abs(now - b.at))[0];
  if (Math.abs(now - target.at) > 60 * DAY) fail(`${D.label(target)} (${iso(target.at)}) ist mehr als 60 Tage entfernt, nichts geschrieben.`);
}

const waited = target ? now - target.at : 0;
const wait = msg => { console.log(`${D.label(target)} ist fällig, ${msg} Nächster Versuch in einer Stunde.`); target = null; };
if (target && mode === 'auto' && !probe && target.phase !== 'start') {
  const last = F.gameDays().pop() || '';
  if (last < iso(target.at - 3 * DAY) && waited < 5 * DAY) wait(`die Spiele reichen aber erst bis ${last || '?'}.`);
}
const saved = probe ? fs.readFileSync(D.FILE.hashtag, 'utf8') : null;
if (target && !process.env.DYN_OFFLINE) {
  const r = spawnSync(process.execPath, [path.join(__dirname, 'sync-hashtag.js')], { stdio: 'inherit', timeout: 120000 });
  if (r.status !== 0 && mode === 'auto' && waited < 3 * DAY) wait('Hashtag Basketball antwortet aber nicht.');
}
if (!target) refreshTeams(); else mix(target);
if (saved != null) fs.writeFileSync(D.FILE.hashtag, saved, 'utf8');

// ---------- Kein Termin: nur Teams ----------
function refreshTeams() {
  if (!teamsOk) { console.log(`NBA-Kader unvollständig (${roster.size} Spieler), Teams bleiben.`); return; }
  let filled = 0;
  // Steht jemand unter zwei Schreibweisen in der Liste („David Jones“ und „David Jones Garcia“), bleibt der bessere Platz
  const once = new Set(), twice = current.filter(p => { const k = keyOf(p[1]); return once.has(k) || !once.add(k); });
  const moved = [], rows = current.filter(p => !twice.includes(p)).map(([rank, name, team, pos, dob]) => {
    const t = teamOf(keyOf(name), team), p = pos || (roster.get(keyOf(name)) || {}).pos || '';
    if (t !== team) moved.push(`${name} ${team} → ${t}`);
    if (p !== pos) filled++;
    return [rank, name, t, p, dob];
  });
  // Vorläufige Plätze prüfen: Kennt Hashtag den Spieler inzwischen, wird er neu einsortiert
  const how = spots(), placed0 = { ...state.placed }, again = rows.filter(p => placed0[keyOf(p[1])] && how(p[1]).by !== placed0[keyOf(p[1])]);
  const stay = rows.filter(p => !again.includes(p)).map((p, i) => [i + 1, p[1], p[2], p[3], p[4]]);
  const fresh = missing(rows), added = fresh.concat(again), all = insert(stay, added, how);
  if (!moved.length && !added.length && !filled && !twice.length && meta.next === nextAt()) { console.log(`Dynasty-Ränge: alles aktuell, nächstes Mischen ${meta.next}.`); return; }
  if (!probe) {
    D.writeRanks(all, { ...meta, next: nextAt() });
    added.forEach(p => { const k = keyOf(p[1]), by = how(p[1]).by; if (by === 'liste') delete placed0[k]; else placed0[k] = by; });
    if (JSON.stringify(placed0) !== JSON.stringify(state.placed || {})) { state.placed = placed0; D.writeState(state); }
  }
  const placed = added.map(p => all.find(x => x[1] === p[1])).filter(p => p[0] <= stay.length).sort((a, b) => a[0] - b[0]);
  console.log(`Dynasty-Ränge: ${moved.length} Teams aktualisiert${moved.length ? ` (${moved.slice(0, 12).join(', ')}${moved.length > 12 ? ' …' : ''})` : ''}, ${fresh.length} neue Spieler${filled ? `, ${filled} Positionen ergänzt` : ''}${twice.length ? `, doppelt und entfernt: ${twice.map(p => p[1]).join(', ')}` : ''}${again.length ? `, ${again.length} mit neuem Platz` : ''}${placed.length ? `, nach Hashtag einsortiert: ${placed.slice(0, 15).map(p => `${p[1]} #${p[0]}`).join(', ')}` : ''}. Nächstes Mischen ${nextAt()}.`);
}
// Wo steht ein Spieler bei Hashtag? name → { by: 'liste' | 'pick' | 'ende', i: Zeile, pick }
function spots() {
  const table = F.load(D.FILE.hashtag, ['HASHTAG_RANKINGS']).HASHTAG_RANKINGS || [], own = new Map(), slots = [], picks = new Map();
  table.forEach((r, i) => {
    const m = r[1].match(/^(\d{4}) Draft \(Pick (\d+)(?:-(\d+))?\)/);
    if (m) slots.push({ year: Number(m[1]), from: Number(m[2]), to: Number(m[3] || m[2]), i }); else own.set(keyOf(r[1]), i);
  });
  Object.entries(F.load(path.join(F.SPORT_DATA, 'nba-draft.js'), ['NBA_DRAFT']).NBA_DRAFT || {}).forEach(([year, l]) => l.forEach(p => { if (p.pick) picks.set(keyOf(p.name), { year: Number(year), pick: p.pick }); }));
  return name => {
    const k = keyOf(name), i = own.get(k), d = picks.get(k), s = d && slots.find(x => x.year === d.year && d.pick >= x.from && d.pick <= x.to);
    return i !== undefined ? { by: 'liste', i } : s ? { by: 'pick', i: s.i, pick: d.pick } : { by: 'ende' };
  };
}
// Neue Spieler neben ihren Nachbarn aus der Hashtag-Liste (je vier davor und dahinter) einsortieren
function insert(rows, added, how) {
  if (!added.length) return rows;
  const table = (F.load(D.FILE.hashtag, ['HASHTAG_RANKINGS']).HASHTAG_RANKINGS || []).map(r => (r[2] === 'DRA' || /Draft/.test(r[1]) ? null : keyOf(r[1]))); // Platzhalter zählen nicht als Nachbarn
  const mine = new Map(rows.map(p => [keyOf(p[1]), p[0]]));
  const place = added.map((p, i) => {
    const { by, i: h, pick } = how(p[1]);
    if (by === 'ende') return [rows.length + 1 + i / 1000, p];
    const near = [];
    for (let d = 1, up = 0, down = 0; d < 60 && (up < 4 || down < 4); d++) {
      if (up < 4 && mine.has(table[h - d])) { near.push(mine.get(table[h - d])); up++; }
      if (down < 4 && mine.has(table[h + d])) { near.push(mine.get(table[h + d])); down++; }
    }
    near.sort((a, b) => a - b);
    const m = near.length ? (near[Math.floor((near.length - 1) / 2)] + near[Math.ceil((near.length - 1) / 2)]) / 2 : rows.length + 1; // Median
    return [m + h / 10000 + (pick || 0) / 1e6, p];
  });
  return rows.map(p => [p[0], p]).concat(place).sort((a, b) => a[0] - b[0]).map(([, p], i) => [i + 1, p[1], p[2], p[3], p[4]]);
}
// Spieler auf NBA-Kadern, die nirgends gelistet sind → ans Ende
function missing(rows) {
  const have = new Set(rows.map(p => keyOf(p[1])));
  return [...roster.entries()].filter(([k]) => !have.has(k)).map(([, p], i) => [rows.length + i + 1, p.name, p.team, p.pos, p.dob]);
}

// ---------- Mischen ----------
function mix(t) {
  const H = F.load(D.FILE.hashtag, ['HASHTAG_RANKINGS', 'HASHTAG_META']);
  const table = (H.HASHTAG_RANKINGS || []).filter(r => r[2] !== 'DRA' && !/Draft/.test(r[1])); // ohne Platzhalter für künftige Picks
  if (table.length < 200) fail(`Hashtag-Liste zu kurz (${table.length}).`);
  const raw = [
    { id: 'mfhfb', ...state.lists.mfhfb },
    { id: 'hashtag', date: (H.HASHTAG_META || {}).date || today, ranks: Object.fromEntries(table.map((r, i) => [r[1], i + 1])) },
    { id: 'matt', ...state.lists.matt },
  ];

  // Stammdaten: bisherige Liste, dann Kader, dann die Listen selbst
  const info = new Map(), dob = new Map();
  current.forEach(p => { const k = keyOf(p[1]); if (!info.has(k)) info.set(k, { name: p[1], team: p[2], pos: p[3], dob: p[4] }); });
  table.forEach(r => { const k = keyOf(r[1]); if (!info.has(k)) info.set(k, { name: r[1], team: canon(r[2]), pos: String(r[3] || '').replace(/,/g, '/'), dob: null }); });
  raw.forEach(l => Object.keys(l.ranks).forEach(n => { const k = keyOf(n), [pos, born] = (l.extra || {})[n] || ['', null]; if (!info.has(k)) info.set(k, { name: n, team: 'FA', pos, dob: born }); }));
  info.forEach((p, k) => { const r = roster.get(k); if (r) { p.dob = p.dob || r.dob; p.pos = p.pos || r.pos; } p.team = teamOf(k, p.team); dob.set(k, p.dob); });

  // Jede Liste auf heute bringen
  const lists = raw.map(l => {
    const form = F.formBetween(l.asOf || l.date, today, k => dob.get(k) || null), ranks = new Map(), names = {};
    Object.entries(l.ranks).sort((a, b) => a[1] - b[1]).forEach(([n, r]) => {
      const k = keyOf(n), v = r * Math.exp(-F.clamp(form.get(k) || 0, -F.MAX_SHIFT, F.MAX_SHIFT));
      names[n] = Math.round(v * 100) / 100;
      if (!ranks.has(k)) ranks.set(k, v);
    });
    return { id: l.id, date: l.date, len: Object.keys(l.ranks).length, ranks, names, moved: [...form.values()].filter(x => Math.abs(x) >= 0.08).length };
  });

  const own = lists[0].ranks;
  let rows = [...info.keys()].map(k => {
    const have = lists.filter(l => l.ranks.has(k)).map(l => l.ranks.get(k));
    if (!have.length) return null;
    const avg = have.reduce((a, b) => a + b, 0) / have.length;
    const used = lists.map(l => (l.ranks.has(k) ? l.ranks.get(k) : l.id !== 'mfhfb' && avg > 0.75 * l.len ? l.len + 1 : null)).filter(v => v != null);
    return { k, ...info.get(k), n: have.length, score: used.reduce((a, b) => a + b, 0) / used.length, by: lists.map(l => (l.ranks.has(k) ? l.ranks.get(k) : null)) };
  }).filter(Boolean).sort((a, b) => a.score - b.score || (own.get(a.k) ?? 9999) - (own.get(b.k) ?? 9999) || a.name.localeCompare(b.name));

  // feste Plätze, nur ohne NBA-Team
  (state.fixed || []).forEach(o => {
    const i = rows.findIndex(r => r.k === keyOf(o.name));
    if (i < 0 || rows[i].team !== 'FA') { console.log(`Fester Platz ${o.rank} für ${o.name} entfällt (${i < 0 ? 'nicht gelistet' : rows[i].team}).`); return; }
    const [r] = rows.splice(i, 1); rows.splice(Math.min(rows.length, o.rank - 1), 0, r);
  });

  let players = rows.map((r, i) => [i + 1, r.name, r.team, r.pos, r.dob]);
  // Wer bisher ohne Listenplatz hinten stand, bleibt, solange er ein NBA-Team hat
  players = players.concat(missing(players));

  // Notbremse: Passt das Ergebnis nicht grob zum letzten Stand, stimmt etwas mit einer Liste nicht
  const before = new Map(current.map(p => [keyOf(p[1]), p[0]])), top = players.slice(0, 100).filter(p => (before.get(keyOf(p[1])) || 9999) <= 150).length;
  if (players.length < 500 || top < 75) fail(`Ergebnis unplausibel (${players.length} Spieler, nur ${top} der neuen Top 100 standen vorher unter den ersten 150). Nichts geschrieben.`);

  const m = { season: t.season, phase: t.phase, label: D.label(t), date: today, next: iso(cal.find(d => d.at > Math.max(now, t.at)).at), lists: ['mfhfb', 'matt', 'hashtag'].map(id => [LISTS[id], lists.find(l => l.id === id).date]) };
  if (!probe) {
    D.writeRanks(players, m);
    const snap = { date: today, label: m.label, season: t.season, phase: t.phase, ranks: Object.fromEntries(players.map(p => [p[1], p[0]])) };
    D.writeRolling(D.readRolling().filter(s => !(s.season === t.season && s.phase === t.phase)).concat(snap));
    ['mfhfb', 'matt'].forEach(id => { const l = lists.find(x => x.id === id); state.lists[id] = { date: l.date, asOf: today, ranks: l.names }; });
    delete state.placed; // nach dem Mischen gibt es keine vorläufigen Plätze mehr
    state.mix = { season: t.season, phase: t.phase, date: today, used: { mfhfb: state.lists.mfhfb.date, matt: state.lists.matt.date } };
    D.writeState(state);
  }
  console.log(`${probe ? 'PROBE, nichts geschrieben: ' : ''}${m.label} gemischt am ${today}${why ? ` (${why})` : ''}: ${players.length} Spieler, ${rows.filter(r => r.n === 3).length} in allen drei Listen.`);
  lists.forEach(l => console.log(`  ${LISTS[l.id]}: Stand ${l.date}, ${l.len} Spieler, ${l.moved} mit deutlicher Form seither`));
  const jump = players.filter(p => before.has(keyOf(p[1]))).map(p => ({ n: p[1], a: before.get(keyOf(p[1])), b: p[0] })).filter(x => Math.min(x.a, x.b) <= 150).sort((x, y) => Math.abs(Math.log((y.a + 10) / (y.b + 10))) - Math.abs(Math.log((x.a + 10) / (x.b + 10))));
  console.log(`  Größte Sprünge: ${jump.slice(0, 12).map(x => `${x.n} ${x.a} → ${x.b}`).join(', ')}`);
  if (process.env.DYN_DEBUG) fs.writeFileSync(process.env.DYN_DEBUG, JSON.stringify(rows.map((r, i) => ({ rank: i + 1, name: r.name, team: r.team, score: r.score, by: r.by }))));
}
