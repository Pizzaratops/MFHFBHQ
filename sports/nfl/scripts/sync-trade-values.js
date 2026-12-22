#!/usr/bin/env node
// ============================================================
//  TRADE VALUES SYNC — Mix aus mehreren Quellen (wöchentlich)
// ============================================================
//  Schreibt sports/nfl/data/trade-values.js für Trade Analyzer, Trade
//  History, Teams, Kader-Check und Team-Schnitt beider Football-Ligen
//  (Bear Witch Project, DOPE; beide 1QB, volle PPR, kein TE-Premium).
//
//  Quellen (alle über die Sleeper-ID verknüpft, siehe SOURCES):
//   - Dynasty Daddy bündelt mehrere Seiten in einer API
//     (/api/v1/player/all/today?market=N): 0 KeepTradeCut, 2 DynastyProcess,
//     12 Draft Sharks, 14 Dynasty Daddy selbst, 21 FantasyPros.
//   - FantasyCalc und RosterAudit kommen aus deren eigener API (mit Picks).
//     RosterAudit verlangt einen sichtbaren Link auf rosteraudit.com.
//  Bewusst nicht dabei (Test 22.12.2026, siehe unten): 3 Fantasy Navigator und
//  9 Pro Football Network (eingefroren: seit mindestens einem bzw. drei Monaten
//  kein Wert verändert), 6 ADP Daddy und 17 RotoTrade (treffen echte Trades
//  schlecht), 19 Dynasty Daddy Beta (gleiche Daten wie 14).
//  Bis 22.12.2026 lief Markt 3 hier unter dem Namen „Dynasty Daddy“ — das war
//  Fantasy Navigator und stand seit Oktober still.
//
//  Gemeinsame Skala: Jede Seite zählt anders (KTC flach, DynastyProcess steil).
//  Deshalb zählt je Quelle nur der Rang eines Spielers; alle Ränge laufen über
//  dieselbe Kurve K (Platz 1 = 10.000). Picks bekommen den Spielerrang, auf dem
//  sie in der jeweiligen Quelle stehen. avg = gewichtetes Mittel.
//
//  Kurve K: Form aus FantasyCalc, Dynasty Daddy und RosterAudit (alle drei aus
//  echten Trades gerechnet), minus SPOT = 4 % vom Höchstwert je Teil. Grund: In
//  echten Paket-Trades kostet jedes Zusatzteil rund 400 Punkte (Kaderplatz).
//  Geeicht am 22.12.2026 an 4.500 echten 1QB-Dynasty-Trades (11.–22.12.2026,
//  Datenbank von Dynasty Daddy; ausgewertet 3.047 ohne TE-Premium und mit
//  nennenswertem Wert). Vorher = KTC + Markt 3, roh addiert:
//   - Abweichung beider Seiten (Median) 24 % statt 34 %
//   - 1-für-2-Trades im Median −9 % statt −41 % schief, 1-für-3 −15 statt −54 %
//   - 1-für-1 (alle, ohne Mindestwert): beide Seiten 31 statt 53 Ränge auseinander
//  Nachprüfen: check-trade-values.js
//
//  Schutz: Bewegt sich eine Quelle einen Monat lang kaum (< 50 % der Top-Spieler
//  verändert), gilt sie als eingefroren und zählt nicht mit. Fällt eine Quelle
//  aus, bleiben ihre letzten Werte stehen (Exit 2 → Mail von GitHub). Weniger
//  als 4 Quellen oder 300 Spieler → Abbruch ohne Schreiben.
//
//  Usage:  node sports/nfl/scripts/sync-trade-values.js
//          TV_FIXTURE=urls.json  (lokaler Test: { "<url>": "<datei>" })
//          TV_RANKS=ranks.json   (Ränge je Quelle für snapshot-dynasty.js)
// ============================================================

const fs = require('fs');
const path = require('path');

const OUT = process.env.TV_OUT || path.join(__dirname, '..', 'data', 'trade-values.js');
const UA = 'MFHFB-HQ/1.0 (+https://github.com/Pizzaratops/MFHFBHQ)';
const FIX = process.env.TV_FIXTURE ? JSON.parse(fs.readFileSync(process.env.TV_FIXTURE, 'utf8')) : null;
const POS = new Set(['QB', 'RB', 'WR', 'TE']);
const ROUNDS = ['1st', '2nd', '3rd', '4th'];
const TIERS = ['early', 'mid', 'late'];
const RANKS = 450;                 // so weit reicht die Kurve
const SPOT = 0.04, SOFT = 0.02;    // Kaderplatz-Abzug und weicher Auslauf nach unten (nie ganz 0)
const FROZEN = 0.5;                // Anteil bewegter Spieler, darunter gilt eine Quelle als eingefroren

const ddUrl = m => `https://dynasty-daddy.com/api/v1/player/all/today?market=${m}`;
const FC_URL = 'https://api.fantasycalc.com/values/current?isDynasty=true&numQbs=1&numTeams=12&ppr=1';
const RA_URL = 'https://rosteraudit.com/wp-json/ra/v1';

// w = Gewicht. Die vier Marktquellen zählen voll, die drei Experten-Quellen zusammen so viel wie eine.
// shape = Form der Kurve K kommt aus dieser Quelle.
const SOURCES = [
  { key: 'ktc', name: 'KeepTradeCut', short: 'KTC', w: 1, url: 'https://keeptradecut.com', load: () => loadDd(0) },
  { key: 'fc', name: 'FantasyCalc', w: 1, shape: true, url: 'https://fantasycalc.com', load: loadFc },
  { key: 'dd', name: 'Dynasty Daddy', short: 'Dyn. Daddy', w: 1, shape: true, url: 'https://dynasty-daddy.com', load: () => loadDd(14) },
  { key: 'ra', name: 'RosterAudit', w: 1, shape: true, url: 'https://rosteraudit.com', load: loadRa },
  { key: 'fp', name: 'FantasyPros', w: 0.5, url: 'https://www.fantasypros.com', load: () => loadDd(21) },
  { key: 'ds', name: 'Draft Sharks', w: 0.25, url: 'https://www.draftsharks.com', load: () => loadDd(12) },
  { key: 'dp', name: 'DynastyProcess', short: 'Dyn. Process', w: 0.25, url: 'https://dynastyprocess.com', load: () => loadDd(2) },
];

const num = v => { const n = Number(v); return Number.isFinite(n) ? n : 0; };
const normKey = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
  .replace(/\b(jr|sr|ii|iii|iv|v)\b\.?/g, '').replace(/[^a-z0-9]/g, '');

async function getJson(url) {
  if (FIX) { if (!FIX[url]) throw new Error('nicht in TV_FIXTURE'); return JSON.parse(fs.readFileSync(FIX[url], 'utf8')); }
  for (let i = 1; i <= 3; i++) {
    try {
      const res = await fetch(url, { headers: { 'user-agent': UA, accept: 'application/json' } });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    } catch (e) {
      if (i === 3) throw new Error(`${url}: ${e.message}`);
      await new Promise(r => setTimeout(r, 3000 * i));
    }
  }
}

// ---------- Quellen laden ----------
// Ergebnis je Quelle: { val: Map(sleeperId → Rohwert), picks: { runde: { jahr: { early, mid, late } } }, moved: Anteil bewegter Spieler }
const INFO = new Map(); // sleeperId → { name, pos, team, age } (aus Dynasty Daddy, ersatzweise aus der letzten Datei)
const fresh = new Set();
const addPick = (picks, year, round, tier, v) => { if (v > 0) ((picks[round] = picks[round] || {})[year] = picks[round][year] || {})[tier] = v; };

async function loadDd(market) {
  const arr = await getJson(ddUrl(market));
  if (!Array.isArray(arr)) throw new Error('keine Liste');
  const val = new Map(), picks = {}, top = [];
  arr.forEach(p => {
    const v = num(p.trade_value);
    if (p.position === 'PI') {
      const m = String(p.full_name).match(/^(\d{4})\s+(Early|Mid|Late)\s+(1st|2nd|3rd|4th)$/i);
      if (m) addPick(picks, Number(m[1]), m[3].toLowerCase(), m[2].toLowerCase(), v);
      return;
    }
    if (!POS.has(p.position) || !p.sleeper_id) return;
    const id = String(p.sleeper_id);
    if (!fresh.has(id)) { fresh.add(id); INFO.set(id, { name: p.full_name, pos: p.position, team: p.team || 'FA', age: num(p.age) || null }); }
    if (v > 0) { val.set(id, v); top.push([v, num(p.last_month_value)]); }
  });
  const known = top.sort((a, b) => b[0] - a[0]).slice(0, 200).filter(x => x[1] > 0);
  return { val, picks, moved: known.length ? known.filter(x => x[0] !== x[1]).length / known.length : 1 };
}

async function loadFc() {
  const arr = await getJson(FC_URL);
  if (!Array.isArray(arr)) throw new Error('keine Liste');
  const val = new Map(), picks = {}, trend = [];
  arr.forEach(x => {
    const p = x.player || {}, v = num(x.value);
    if (p.position === 'PICK') {
      const m = String(p.name).match(/^(\d{4}) (1st|2nd|3rd|4th)(?: \((Early|Mid|Late)\))?$/i);
      if (!m) return;
      if (m[3]) addPick(picks, Number(m[1]), m[2].toLowerCase(), m[3].toLowerCase(), v);
      else if (!((picks[m[2].toLowerCase()] || {})[m[1]] || {}).mid) addPick(picks, Number(m[1]), m[2].toLowerCase(), 'mid', v);
      return;
    }
    if (!POS.has(p.position) || !p.sleeperId || !(v > 0)) return;
    val.set(String(p.sleeperId), v); trend.push([v, num(x.trend30Day)]);
  });
  const top = trend.sort((a, b) => b[0] - a[0]).slice(0, 200);
  return { val, picks, moved: top.filter(x => x[1] !== 0).length / Math.max(1, top.length) };
}

async function loadRa() {
  const [vals, pk, top] = [await getJson(`${RA_URL}/rankings/values?format_key=1qb_ppr`), await getJson(`${RA_URL}/picks`), await getJson(`${RA_URL}/rankings?format=1qb&per_page=100`)];
  const val = new Map(), picks = {};
  Object.entries(vals || {}).forEach(([id, x]) => { const v = num(x && x['1qb']); if (v > 0) val.set(String(id), v); });
  ((pk || {}).picks || []).forEach(p => addPick(picks, num(p.pick_season), ROUNDS[num(p.pick_round) - 1], String(p.pick_slot), num(p.val_1qb)));
  delete picks[undefined];
  const list = (top || {}).players || [];
  return { val, picks, moved: list.length ? list.filter(p => num(p.trend_30d) !== 0).length / list.length : 1 };
}

// ---------- Rang und Kurve ----------
// Spieler einer Quelle → Rang (Gleichstand = mittlerer Rang); at(wert) = Rang, auf dem ein Pick mit diesem Wert stünde
function ranking(val) {
  const list = [...val].filter(([id]) => INFO.has(id)).sort((a, b) => b[1] - a[1]);
  const rank = new Map(), steps = [];
  for (let i = 0; i < list.length;) {
    let k = i; while (k + 1 < list.length && list[k + 1][1] === list[i][1]) k++;
    const r = (i + k) / 2 + 1; steps.push([list[i][1], r]);
    for (let j = i; j <= k; j++) rank.set(list[j][0], r);
    i = k + 1;
  }
  const at = v => {
    if (v >= steps[0][0]) return 1;
    for (let i = 1; i < steps.length; i++) if (v >= steps[i][0]) { const [v0, r0] = steps[i - 1], [v1, r1] = steps[i]; return r0 + (v0 - v) / (v0 - v1) * (r1 - r0); }
    return list.length + 1;
  };
  return { rank, at, values: list.map(x => x[1]) };
}

// Kurvenform einer Quelle, auf 1 normiert; hinter dem letzten Spieler exponentiell verlängert
function shapeOf(values) {
  const c = values.map(v => Math.max(v / values[0], 1e-4)), n = c.length;
  if (n >= RANKS) return c.slice(0, RANKS);
  const k = Math.max(30, Math.floor(n * 0.3)), xs = Array.from({ length: k }, (_, i) => n - k + i), ys = xs.map(x => Math.log(c[x]));
  const mx = xs.reduce((a, b) => a + b, 0) / k, my = ys.reduce((a, b) => a + b, 0) / k;
  const b = xs.reduce((s, x, i) => s + (x - mx) * (ys[i] - my), 0) / xs.reduce((s, x) => s + (x - mx) ** 2, 0);
  for (let x = n; x < RANKS; x++) c.push(Math.max(Math.exp(my + b * (x - mx)), 1e-4));
  return c;
}
function buildCurve(shapes) {
  const c0 = Array.from({ length: RANKS }, (_, i) => Math.exp(shapes.reduce((s, c) => s + Math.log(c[i]), 0) / shapes.length));
  for (let i = 1; i < RANKS; i++) c0[i] = Math.min(c0[i], c0[i - 1]);
  const soft = x => SOFT * Math.log1p(Math.exp((x - SPOT) / SOFT));
  return c0.map(x => soft(x) / soft(c0[0]) * 10000);
}

(async () => {
  const now = new Date().toISOString();
  // Alte Datei: Namen beibehalten, letzte Werte je Quelle als Ersatz bei einem Ausfall
  let prev = null;
  try { prev = new Function(fs.readFileSync(OUT, 'utf8') + ';return { meta: TRADE_VALUES_META, list: TRADE_VALUES, src: typeof PICK_SRC !== "undefined" ? PICK_SRC : {} };')(); } catch (_) { /* erste Ausführung */ }
  ((prev && prev.list) || []).forEach(p => { if (p.id) INFO.set(p.id, { name: p.name, pos: p.pos, team: p.team, age: p.age }); });
  const prevSrc = key => ((prev && prev.meta.sources) || []).findIndex(s => s.key === key);

  const errors = [], S = [];
  for (const def of SOURCES) { // nacheinander, damit keine Seite mehrere Anfragen gleichzeitig bekommt
    const s = { ...def, asof: now };
    try {
      const d = await def.load();
      if (d.val.size < 100) throw new Error(`nur ${d.val.size} Spieler`);
      Object.assign(s, d, { frozen: d.moved < FROZEN });
      if (s.frozen) console.error(`⚠️ ${s.name}: eingefroren (nur ${Math.round(d.moved * 100)} % der Top-Spieler in einem Monat bewegt), zählt nicht mit.`);
    } catch (e) {
      errors.push(`${def.name}: ${e.message}`); console.error('⚠️ ' + errors[errors.length - 1]);
      const i = prevSrc(def.key), old = i >= 0 && prev.meta.sources[i];
      if (!old || old.frozen) continue;
      s.old = i; s.asof = old.asof; s.frozen = false; // letzte Werte, schon auf der gemeinsamen Skala
      console.error(`   → Werte vom ${old.asof} übernommen.`);
    }
    S.push(s);
  }
  const live = S.filter(s => !s.frozen);
  if (live.length < 4 || !live.some(s => s.val)) { console.error(`Abbruch: ${live.length} brauchbare Quellen, davon ${live.filter(s => s.val).length} frisch — trade-values.js bleibt unverändert.`); process.exit(1); }

  S.forEach(s => { if (s.val) s.R = ranking(s.val); });
  const shapes = live.filter(s => s.shape && s.R).map(s => shapeOf(s.R.values));
  const curve = shapes.length >= 2 ? buildCurve(shapes) : (prev && prev.meta.curve);
  if (!curve) { console.error('Abbruch: keine Kurve (zu wenige Trade-Quellen).'); process.exit(1); }
  const K = rank => { const x = Math.min(Math.max(rank, 1), curve.length) - 1, i = Math.min(Math.floor(x), curve.length - 2); return curve[i] + (curve[i + 1] - curve[i]) * (x - i); };

  // ---------- Spieler ----------
  const oldById = new Map(((prev && prev.list) || []).filter(p => p.id).map(p => [p.id, p])), oldByKey = new Map(((prev && prev.list) || []).map(p => [normKey(p.name), p]));
  const mix = vals => { let s = 0, w = 0, n = 0; vals.forEach((v, i) => { if (v != null && !S[i].frozen) { s += v * S[i].w; w += S[i].w; n++; } }); return w ? { v: s / w, n } : null; };
  const list = [];
  INFO.forEach((info, id) => {
    const vals = S.map(s => (s.R ? (s.R.rank.has(id) ? K(s.R.rank.get(id)) : null) : ((oldById.get(id) || {}).src || [])[s.old] ?? null));
    const m = mix(vals);
    if (!m || m.n < 2) return; // nur in einer Quelle: zu unsicher
    const old = oldById.get(id) || oldByKey.get(normKey(info.name));
    list.push({ name: old ? old.name : info.name, team: info.team, pos: info.pos, age: info.age, avg: Math.round(m.v), id, src: vals.map(v => (v == null ? null : Math.round(v))) });
  });
  list.sort((a, b) => b.avg - a.avg);
  const seen = {}; // Positionsrang nach avg (für „WR25“)
  list.forEach(p => { seen[p.pos] = (seen[p.pos] || 0) + 1; p.posRank = seen[p.pos]; });
  if (list.length < 300) { console.error(`Abbruch: nur ${list.length} Spieler — trade-values.js bleibt unverändert.`); process.exit(1); }

  // ---------- Picks ----------
  // Quellen ohne Early/Late (gleicher Wert wie Mid) zählen nur für Mid; der Abstand zu Early/Late kommt aus den anderen.
  const PICK_TIERS = {}, PICK_SRC = {}, PICK_VALUES = {};
  const years = [...new Set(S.flatMap(s => Object.values(s.R ? s.picks : prev.src).flatMap(r => Object.keys(r).map(Number))))].filter(y => y > new Date().getFullYear() - 1).sort((a, b) => a - b);
  ROUNDS.forEach(round => years.forEach(year => {
    const raw = S.map(s => {
      if (!s.R) { const o = ((prev.src[round] || {})[year]); return o ? Object.fromEntries(TIERS.map(t => [t, o[t][s.old]])) : null; }
      const t = ((s.picks || {})[round] || {})[year];
      if (!t || !t.mid) return null;
      const out = { mid: K(s.R.at(t.mid)) };
      if (t.early > t.mid) out.early = K(s.R.at(t.early));
      if (t.late && t.late < t.mid) out.late = K(s.R.at(t.late));
      return out;
    });
    const mid = mix(raw.map(x => (x ? x.mid : null)));
    if (!mid) return;
    const ratio = tier => { let a = 0, b = 0; raw.forEach((x, i) => { if (x && x[tier] != null && x.mid && !S[i].frozen) { a += x[tier] * S[i].w; b += x.mid * S[i].w; } }); return b ? a / b : 1; };
    const f = { early: ratio('early'), mid: 1, late: ratio('late') };
    ((PICK_TIERS[round] = PICK_TIERS[round] || {})[year] = {}); ((PICK_SRC[round] = PICK_SRC[round] || {})[year] = {});
    TIERS.forEach(t => {
      PICK_TIERS[round][year][t] = Math.round(mid.v * f[t]);
      PICK_SRC[round][year][t] = raw.map(x => (x ? Math.round(x[t] != null ? x[t] : x.mid * f[t]) : null));
    });
    (PICK_VALUES[round] = PICK_VALUES[round] || {})[year] = PICK_TIERS[round][year].mid;
  }));

  const sources = S.map(s => ({ key: s.key, name: s.name, ...(s.short ? { short: s.short } : {}), w: s.w, url: s.url, asof: s.asof, n: s.R ? s.R.values.length : null, ...(s.frozen ? { frozen: true } : {}) }));
  const meta = { updated: now, sources, curve: curve.map(v => Math.round(v)), errors };
  const out = `// ============================================================
//  TRADE_VALUES — Mix für den Trade Analyzer (Football)
// ============================================================
//  AUTO-GENERIERT von sports/nfl/scripts/sync-trade-values.js
//  (Workflow .github/workflows/nfl-trade-values.yml, wöchentlich).
//  Zuletzt synchronisiert: ${now}
//
//  Quellen: ${live.map(s => s.name).join(', ')}.
//  avg = gewichtetes Mittel auf gemeinsamer Skala (Platz 1 = 10.000, Methode
//  im Kopf des Skripts), src = Wert je Quelle in der Reihenfolge von
//  TRADE_VALUES_META.sources (null = nicht gelistet), posRank = Rang innerhalb
//  der Position, id = Sleeper-ID. ${list.length} Spieler.
//
//  PICK_VALUES[runde][jahr] = Mid-Pick, PICK_TIERS mit early/mid/late,
//  PICK_SRC dasselbe je Quelle. Fehlende Jahre → letztes bekanntes Jahr.
//  Values by RosterAudit.com (https://rosteraudit.com) u. a.
// ============================================================

const TRADE_VALUES_META = ${JSON.stringify(meta)};

const TRADE_VALUES = ${JSON.stringify(list)};

const PICK_VALUES = ${JSON.stringify(PICK_VALUES)};

const PICK_TIERS = ${JSON.stringify(PICK_TIERS)};

const PICK_SRC = ${JSON.stringify(PICK_SRC)};
`;
  fs.writeFileSync(OUT, out, 'utf8');

  // Ränge je Quelle für Dynasty Board und Verlauf (snapshot-dynasty.js). Hier auch Spieler aus nur
  // einer Quelle, sie stehen am Ende. Eingefrorene und ausgefallene Quellen fehlen.
  if (process.env.TV_RANKS) {
    const use = S.filter(s => s.R && !s.frozen);
    const place = use.map(s => { const m = new Map(); s.R.values.forEach((v, i) => { if (!m.has(v)) m.set(v, i + 1); }); return m; }); // Gleichstand: gleicher, bester Platz
    const players = [...INFO].map(([id, info]) => {
      const src = use.map((s, i) => place[i].get(s.val.get(id)) ?? null), n = src.filter(r => r != null).length;
      const m = n ? mix(S.map(s => (s.R && s.R.rank.has(id) ? K(s.R.rank.get(id)) : null))) : null;
      return m && { id, name: (oldById.get(id) || oldByKey.get(normKey(info.name)) || info).name, team: info.team, pos: info.pos, src, n, v: m.v };
    }).filter(Boolean).sort((a, b) => (b.n > 1) - (a.n > 1) || b.v - a.v);
    fs.writeFileSync(process.env.TV_RANKS, JSON.stringify({ updated: now, errors, sources: use.map(s => ({ key: s.key, name: s.name, ...(s.short ? { short: s.short } : {}), url: s.url })), players }));
  }
  console.log(`Geschrieben: ${list.length} Spieler aus ${live.length} Quellen (${S.map(s => `${s.name} ${s.R ? s.R.values.length : 'alt'}${s.moved != null ? `, ${Math.round(s.moved * 100)} % bewegt` : ''}${s.frozen ? ', eingefroren' : ''}`).join(' · ')}); Picks ${years.join('/')}.`);
  if (errors.length) process.exitCode = 2; // geschrieben, aber eine Quelle fehlte → im Actions-Tab sichtbar
})().catch(e => { console.error(e); process.exit(1); });
