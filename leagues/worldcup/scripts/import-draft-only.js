#!/usr/bin/env node
// ============================================================
//  DRAFT-ONLY-IMPORT — Beyaz' Draft-Only-Ligen auf Fantrax
// ============================================================
//  Draft-Only = nur draften, danach keine Moves. Der Hub zeigt, in welcher Liga Beyaz' Team
//  auf welchem Platz steht (#/worldcup/wcdraftonly, tools/wc-league.js, Kachel in HUB_TOOLS).
//
//  Fantrax verlangt seit 15.12.2026 für die API je Liga einen eigenen Key. Seit 01.01.2027 liest
//  Claude die Tabellen deshalb einmal pro Woche im Browser auf Beyaz' Rechner, Liga für Liga:
//   1. node leagues/worldcup/scripts/import-draft-only.js --urls      → Adressen der Ligen
//   2. Erste Adresse öffnen, den Inhalt von draft-only-browser.js als Text in sessionStorage.doS
//      legen und sessionStorage.doR löschen. Dann je Liga: Adresse öffnen, `await eval(sessionStorage.doS)`
//      (höchstens 8 Ligen je Stapel). Liga mit „FEHLT“ einmal wiederholen.
//   3. Object.values(JSON.parse(sessionStorage.doR)).join('\n') in eine Datei schreiben
//   4. node leagues/worldcup/scripts/import-draft-only.js <datei>     → leagues/worldcup/data/draft-only.js
//  Ligen, die in der Datei fehlen, behalten ihren letzten Stand und werden markiert (stale).
// ============================================================

const fs = require('fs');
const path = require('path');
const OUT = path.join(__dirname, '..', 'data', 'draft-only.js');
const PLAYOFF_TEAMS = 8; // in allen H2H-Ligen Top 8 (geprüft 15.12.2026)

// Liste von Beyaz (23.11.2026). Neue Liga: Zeile ergänzen, Rest passiert automatisch.
// Optional dritter Eintrag = Kurzname (sonst „FBI Draft Only “ vom Namen abgeschnitten).
// Eigene Teamnamen stehen in draft-only-browser.js (MINE).
const LEAGUES = [
  ['kzsdzgcrmrtq3iro', 'FBI Draft Only H2H 21'],
  ['hfw2srjjmrtq935q', 'FBI Draft Only H2H 23'],
  ['kedazw7ems00gyg5', 'FBI Draft Only H2H 27'],
  ['yfdi4zc8ms00mlr5', 'FBI Draft Only H2H 29'],
  ['41yiazntms3rsd0p', 'FBI Draft Only H2H 30'],
  ['nzorb453ms3s0muc', 'FBI Draft Only H2H 31'],
  ['78e6978qms3s49aw', 'FBI Draft Only H2H 32'],
  ['kjoaaaohmsb1r60z', 'FBI Draft Only H2H 34'],
  ['6tq3m2b1msb1trn0', 'FBI Draft Only H2H 35'],
  ['z5m3tx1cmsd9u4ux', 'FBI Draft Only H2H 38'],
  ['tw4cwsbjmsmppmmr', 'FBI Draft Only H2H 42'],
  ['sus8zcbdmsmpsd5b', 'FBI Draft Only H2H 43'],
  ['16x1go6gmsmpvpou', 'FBI Draft Only H2H 44'],
  ['3igozgbhmsmpyzis', 'FBI Draft Only H2H 45'],
  ['gm5sa9z3msq27wua', 'FBI Draft Only H2H 49'],
  ['sz2gds61msq2g4l4', 'FBI Draft Only H2H 51'],
  ['5ldlhzt8mt45ivfy', 'FBI Draft Only H2H 59'],
  ['ppgc2gzgmt45lt40', 'FBI Draft Only H2H 60'],
  ['sizm7yskmt45oqll', 'FBI Draft Only H2H 61'],
  ['i6dpw5q7mt45rnxf', 'FBI Draft Only H2H 62'],
  ['4z8tb2bmmt45umiy', 'FBI Draft Only H2H 63'],
  ['hb4xr8odmt4wzqmg', 'FBI Draft Only H2H 65'],
  ['rq4hj0aamt4x2o9u', 'FBI Draft Only H2H 66'],
  ['gi98nhekmt4x5lk3', 'FBI Draft Only H2H 67'],
  ['19gl8sramt4x8iip', 'FBI Draft Only H2H 68'],
  ['c43tnewfmto6znxg', 'FBI Draft Only H2H 70'],
  ['tz5w0kvomto78h7s', 'FBI Draft Only H2H 73'],
  ['knlxgmdwmu8xbbvi', 'FBI Draft Only H2H 74'],
  ['tgph70evmu91b7sy', 'FBI Draft Only H2H 75'],
  ['63i93bhomu91fnhd', 'FBI Draft Only H2H 76'],
  ['8vqmzkdtmu9wb45h', 'FBI Draft Only H2H 77'],
  ['6mmteu0emuhsn4k3', 'FBI Draft Only H2H 82'],
  ['uiva4m9tmsb1gvpo', 'FBI Draft Only ROTO 16'],
  ['vbca3qmbmse3a33c', 'FBI Draft Only ROTO 18'],
  ['yrzj7kt5mu9aa779', 'FBI Draft Only ROTO 24'],
  ['9jfdu5bsmu9aib2e', 'FBI Draft Only ROTO 25'],
  ['xql4g25rmu9auoud', 'FBI Draft Only ROTO 26'],
  // 23.11.2026 nachgereicht
  ['94et3fq8mui6h13c', 'FBI Draft Only H2H - 10 CATS', 'H2H 10 Cats'],
  ['wfpkk2bomsfwg5qj', '2026-27 NBAFBG CA$H | H2H DOC | Berlin', 'CA$H Berlin'],
];

const r1 = x => Math.round(x * 10) / 10;
const shortOf = (name, short) => short || name.replace(/^FBI Draft Only /, '');

function loadOld() {
  try { return JSON.parse(fs.readFileSync(OUT, 'utf8').match(/const WC_DRAFT_ONLY = (\{[\s\S]*\});/)[1]); } catch (e) { return null; }
}

function num(s, what) {
  const n = Number(String(s).replace(/,/g, ''));
  if (s === '' || !Number.isFinite(n)) throw new Error(`${what} ist keine Zahl: „${s}“`);
  return n;
}

function parse(line, name, short) {
  const f = line.split('|');
  if (f.length !== 14) throw new Error(`${f.length} statt 14 Felder`);
  const [id, kind, teams, rank, team, same, record, pct, own, first, a, b, c, hits] = f;
  const h2h = kind === 'H';
  const L = { id, name, short: shortOf(name, short), type: h2h ? 'h2h' : 'roto', teams: num(teams, 'Teams'), playoffTeams: h2h ? PLAYOFF_TEAMS : null };
  if (Number(hits) > 1) L.note = `${hits} Treffer auf eigene Teamnamen`;
  Object.assign(L, { team, rank: num(rank, 'Platz'), tied: Number(same) > 1, leader: first === team ? null : first });
  if (L.rank < 1 || L.rank > L.teams) throw new Error(`Platz ${rank} von ${teams}`);
  const mine = num(own, 'Rückstand/Punkte');
  if (h2h) {
    if (!/^\d+-\d+-\d+$/.test(record)) throw new Error(`Bilanz „${record}“`);
    Object.assign(L, { record, pct: num(pct, 'Quote'), behind: mine });
    // in den Playoffs: Vorsprung auf den ersten Platz außerhalb; sonst Rückstand auf den letzten Playoff-Platz
    if (L.teams > PLAYOFF_TEAMS) L.poGap = L.rank <= PLAYOFF_TEAMS ? r1(num(b, '9. Platz') - mine) : r1(mine - num(a, '8. Platz'));
  } else {
    Object.assign(L, { points: mine, behind: r1(num(a, 'Erster') - mine), toNext: b === '' ? null : r1(num(b, 'darüber') - mine), overNext: c === '' ? null : r1(mine - num(c, 'darunter')) });
  }
  return L;
}

function main() {
  const arg = process.argv[2];
  if (arg === '--urls') return LEAGUES.forEach(([id]) => console.log(`https://www.fantrax.com/fantasy/league/${id}/standings`));
  if (!arg) { console.error('Aufruf: import-draft-only.js --urls | <datei>'); process.exit(1); }
  const lines = new Map(fs.readFileSync(arg, 'utf8').split('\n').map(s => s.trim()).filter(s => s.includes('|')).map(s => [s.split('|')[0], s]));
  const unknown = [...lines.keys()].filter(id => !LEAGUES.some(l => l[0] === id));
  if (unknown.length) console.log(`  ! nicht in LEAGUES: ${unknown.join(', ')}`);
  const oldById = new Map(((loadOld() || {}).leagues || []).map(l => [l.id, l]));
  let ok = 0;
  const leagues = LEAGUES.map(([id, name, short]) => {
    const prev = oldById.get(id);
    try {
      if (!lines.has(id)) throw new Error('fehlt in der Datei');
      const L = parse(lines.get(id), name, short);
      ok++;
      console.log(`  ✓ ${L.short.padEnd(11)} ${L.rank}./${L.teams} ${L.team}${prev && prev.rank ? ` (vorher ${prev.rank}.)` : ''}${L.note ? ` ! ${L.note}` : ''}`);
      return L;
    } catch (e) {
      console.log(`  ✗ ${name}: ${e.message}${prev ? ' → alter Stand bleibt' : ''}`);
      return prev ? { ...prev, stale: true } : { id, name, short: shortOf(name, short), error: e.message };
    }
  });
  if (!ok) { console.error('Keine einzige Liga gelesen, Datei bleibt unverändert.'); process.exit(1); }
  const data = { updated: new Date().toISOString(), leagues };
  fs.writeFileSync(OUT, `// ============================================================
//  WC_DRAFT_ONLY — Beyaz' Platz in seinen Draft-Only-Ligen (Fantrax),
//  AUTO-GENERIERT von leagues/worldcup/scripts/import-draft-only.js
//  Stand: ${data.updated}
// ============================================================

const WC_DRAFT_ONLY = ${JSON.stringify(data)};
`, 'utf8');
  console.log(`${ok}/${LEAGUES.length} Ligen übernommen → ${path.relative(process.cwd(), OUT)}`);
}

main();
