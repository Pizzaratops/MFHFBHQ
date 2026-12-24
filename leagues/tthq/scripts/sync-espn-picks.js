#!/usr/bin/env node
// ============================================================
//  ESPN PICK-SYNC — automatischer Abgleich fuer den bevorstehenden Draft
// ============================================================
//  HINTERGRUND
//  Die normale Trade-Erkennung (scripts/detect-espn-trades.js) vergleicht
//  Kader von gestern und heute. Ein Trade, der nur Draft-Picks bewegt,
//  aendert keinen Kader und ist dafuer unsichtbar -- so ist am 11.08.2026
//  ein kompletter Pick-Trade durchgerutscht.
//
//  scripts/probe-espn-picks.js hat in mehreren Runden geklaert, woraus
//  sich ein verlaesslicher Pick-Sync bauen laesst:
//    - draftDetail liefert fuer JEDEN Pick des bevorstehenden Drafts
//      teamId (aktueller Besitzer) und owningTeamIds[0] (urspruenglicher
//      Besitzer). Gegen 18 bekannte Pick-Trades aus dem
//      Transaktionsprotokoll gegengeprueft: teamId stimmte in ALLEN 18
//      Faellen mit dem tatsaechlichen Handelsziel ueberein.
//    - nominatingTeamId ist vor Draftstart durchgehend 0 und daher
//      nutzlos.
//    - Das Transaktionsprotokoll (mTransactions2) wird deshalb fuer
//      diesen Sync gar nicht gebraucht -- ein einziger draftDetail-Abruf
//      reicht.
//
//  JAHRESZUORDNUNG (wichtig, siehe auch js/espn-sync.js)
//  ESPN nummeriert die Saison nach dem Jahr, in dem sie ENDET -- die
//  Saison 2026/27 heisst bei ESPN "2027". TTHQs eigene Pick-Jahre in
//  data/picks.js zaehlen dagegen nach dem Kalenderjahr, in dem der Draft
//  STATTFINDET. Der bevorstehende Draft (ESPN-Saison = ESPN_SEASON,
//  aktuell 2027, noch nicht gedraftet) ist deshalb TTHQ-Jahr
//  ESPN_SEASON - 1 (aktuell 2026). Ueberprueft an zwei echten Trades vom
//  11.08.2026, siehe Bericht vom selben Tag.
//
//  GRENZE, DIE DIESES SCRIPT NICHT AUFHEBT
//  ESPN modelliert immer nur den unmittelbar bevorstehenden Draft. Picks
//  fuer den Draft DANACH (TTHQ-Jahr ESPN_SEASON, also aktuell 2027)
//  existieren bei ESPN nicht und koennen hier nie auftauchen. Dafuer:
//  scripts/data/pick-trades-manual.txt +
//  scripts/apply-pick-journal.js.
//
//  JAHRESWECHSEL (seit 23.12.2026)
//  Wird ein Jahr bei ESPN zum naechsten Draft, stehen dort erst einmal alle
//  Picks beim urspruenglichen Team, bis der LM die frueheren Trades nachtraegt.
//  Solange ESPN weniger als die Haelfte der Trades kennt, die picks.js und das
//  Journal fuer dieses Jahr fuehren, zaehlt von ESPN nur, was dort getradet ist.
//
//  KEEPER (seit 23.12.2026)
//  Vor dem Draft kommt die Keeper-Auswahl aller Teams aus ESPN (draftStrategy,
//  nur mit Cookies sichtbar) nach data/keepers-live.js. Nach dem Draft bleibt
//  die Datei stehen.
//
//  WAS DAS SCRIPT SCHREIBT
//  NICHT direkt in data/picks.js (das ist von Hand gepflegt, inklusive
//  Kommentaren und der Sonderstruktur DRAFT_SLOT_ORDER). Stattdessen
//  nach data/picks-live.js, im selben Muster wie data/rosters-live.js:
//  eine schlanke Override-Liste, die js/admin.js beim Laden ueber die
//  handgepflegten Picks legt, BEVOR ein manueller Admin-Override greift
//  (siehe _hydratePicksFromLiveFile in js/admin.js -- der gewinnt bei
//  Bedarf weiterhin).
//
//  Nicht fatal: schlaegt der Abruf fehl, bleibt die letzte gute
//  picks-live.js unveraendert stehen, der taegliche Workflow laeuft
//  weiter.
//
//  Usage:
//    node scripts/sync-espn-picks.js
// ============================================================

const fs = require('fs');
const path = require('path');
const https = require('https');
const vm = require('vm');
const { load, SPORT_DATA } = require('../../../sports/nba/scripts/lib/names');

const ROOT = path.join(__dirname, '..');
const PICKS_JS = path.join(ROOT, 'data', 'picks.js');
const OUT = path.join(ROOT, 'data', 'picks-live.js');
const ROUNDS = 4; // Rookie-Draft: vier Runden
const KEEPERS_OUT = path.join(ROOT, 'data', 'keepers-live.js');
const COOKIE = process.env.ESPN_S2 ? { Cookie: `espn_s2=${process.env.ESPN_S2}${process.env.SWID ? `; SWID=${process.env.SWID}` : ''}` } : {};

function loadConfig() {
  const code = fs.readFileSync(path.join(ROOT, 'js', 'espn-sync.js'), 'utf8');
  const sandbox = {};
  vm.createContext(sandbox);
  vm.runInContext(
    `${code}\nthis.__CFG__ = { ESPN_LEAGUE_ID, ESPN_SEASON, ESPN_TO_TT_TEAM };`,
    sandbox
  );
  return sandbox.__CFG__;
}

// Stand der Picks eines Jahres laut picks.js + Journal: "runde-ursprung" -> Besitzer. Ein Jahr,
// das picks.js noch nicht fuehrt, ist leer (dann gilt jeder Pick mit bekanntem Team, siehe nba.js picks()).
function loadKnownOwners(year, manuell) {
  const sandbox = {};
  vm.createContext(sandbox);
  vm.runInContext(`${fs.readFileSync(PICKS_JS, 'utf8')}\nthis.__PICKS__ = PICKS;`, sandbox);
  const owners = new Map();
  (sandbox.__PICKS__ || []).concat(manuell).filter(p => p.year === year).forEach(p => owners.set(`${p.round}-${p.originalOwner}`, p.currentOwner));
  return owners;
}

function httpsGetJson(url) {
  return new Promise((resolve, reject) => {
    https.get(url, {
      headers: { 'User-Agent': 'taco-tuesday-hq-bot', 'Accept': 'application/json', ...COOKIE },
    }, res => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        return httpsGetJson(res.headers.location).then(resolve, reject);
      }
      if (res.statusCode !== 200) {
        res.resume();
        return reject(new Error(`HTTP ${res.statusCode}`));
      }
      let data = '';
      res.on('data', c => { data += c; });
      res.on('end', () => {
        try { resolve(JSON.parse(data)); }
        catch (e) { reject(new Error('keine gültige JSON-Antwort')); }
      });
    }).on('error', reject);
  });
}

// ============================================================
//  LIVE DRAFT (01.10.2026): gemachte Picks aus ESPN (Offline Draft,
//  vom LM eingetragen) -> data/live-draft-espn.js. Die Seite
//  #/tthq/livedraft legt das unter die handgepflegte
//  data/live-draft.js (Handeinträge haben Vorrang).
//  Keeper (keeper:true) und leere Picks (playerId <= 0) werden
//  ignoriert. Namen über view=mRoster wie fetch-draft-results-espn.js.
// ============================================================
function writeLiveDraft(cfg, picks, nameById) {
  const LIVE_OUT = path.join(ROOT, 'data', 'live-draft-espn.js');
  const made = picks.filter(p => p.playerId > 0 && !p.keeper);
  // Namen der bisherigen Datei behalten: Wer später gedroppt wird, steht in keinem Kader mehr
  try {
    const sandbox = {};
    vm.createContext(sandbox);
    vm.runInContext(`${fs.readFileSync(LIVE_OUT, 'utf8')}\nthis.L = LIVE_DRAFT_ESPN;`, sandbox);
    sandbox.L.picks.forEach(p => { if (p.spieler && !nameById.has(p.playerId)) nameById.set(p.playerId, p.spieler); });
  } catch (e) { /* erste Datei */ }
  const teamsPerRound = Math.max(...picks.map(p => p.roundPickNumber || 0), 12);
  const rows = made.map(p => {
    const round = p.roundId;
    const slot = p.roundPickNumber || (p.overallPickNumber - (round - 1) * teamsPerRound);
    return {
      pick: `${round}.${slot}`,
      overall: p.overallPickNumber,
      team: cfg.ESPN_TO_TT_TEAM[p.teamId] ?? null,
      playerId: p.playerId,
      spieler: nameById.get(p.playerId) || null,
    };
  }).sort((a, b) => a.overall - b.overall);
  // Unveraendert? Dann nicht neu schreiben (sonst Commit bei jedem Lauf).
  const body = JSON.stringify(rows);
  if (fs.existsSync(LIVE_OUT) && fs.readFileSync(LIVE_OUT, 'utf8').includes(`picks: ${body},`)) {
    console.log(`  Live Draft: ${rows.length} Picks, unverändert.`);
    return;
  }
  const now = new Date().toISOString();
  fs.writeFileSync(LIVE_OUT, `// ============================================================
//  AUTO-GENERIERT von scripts/sync-espn-picks.js (TTHQ-Sync).
//  Gemachte Picks des laufenden ESPN-Drafts (Saison ${cfg.ESPN_SEASON}) für
//  die Seite #/tthq/livedraft. Nicht von Hand editieren -- Korrekturen
//  gehören in data/live-draft.js (hat Vorrang).
//  Zuletzt geändert: ${now}
// ============================================================

const LIVE_DRAFT_ESPN = {
  espnSeason: ${cfg.ESPN_SEASON},
  aktualisiert: "${now}",
  picks: ${body},
};
`, 'utf8');
  console.log(`  Live Draft: ${rows.length} Picks nach ${path.relative(ROOT, LIVE_OUT)} geschrieben.`);
}

// Keeper-Auswahl je Team vor dem Draft
function writeKeepers(cfg, data, nameById) {
  if ((data.draftDetail || {}).drafted) return;
  const year = cfg.ESPN_SEASON - 1, teams = {};
  (data.teams || []).forEach(t => {
    const id = cfg.ESPN_TO_TT_TEAM[t.id], keep = (t.draftStrategy || {}).keeperPlayerIds || [];
    if (id !== undefined && keep.length) teams[id] = keep.map(pid => nameById.get(pid)).filter(Boolean);
  });
  if (!Object.keys(teams).length) return;
  const body = JSON.stringify(teams);
  if (fs.existsSync(KEEPERS_OUT) && fs.readFileSync(KEEPERS_OUT, 'utf8').includes(`teams: ${body},`)) return;
  fs.writeFileSync(KEEPERS_OUT, `// AUTO-GENERIERT von scripts/sync-espn-picks.js: Keeper-Auswahl aller Teams laut ESPN vor dem Draft ${year}.
const KEEPERS_LIVE = {
  year: ${year},
  stand: "${new Date().toISOString()}",
  quelle: "ESPN",
  teams: ${body},
};
`, 'utf8');
  console.log(`  Keeper ${year}: ${Object.values(teams).reduce((n, l) => n + l.length, 0)} Spieler von ${Object.keys(teams).length} Teams.`);
}

async function main() {
  const cfg = loadConfig();
  const ttYear = cfg.ESPN_SEASON - 1;

  const url = `https://lm-api-reads.fantasy.espn.com/apis/v3/games/fba/seasons/${cfg.ESPN_SEASON}/segments/0/leagues/${cfg.ESPN_LEAGUE_ID}?view=mDraftDetail&view=mRoster&view=mTeam`;
  const data = await httpsGetJson(url);
  const picks = (data.draftDetail && data.draftDetail.picks) || [];
  if (!picks.length) throw new Error('draftDetail.picks ist leer -- ESPN liefert für diese Saison keine Picks');

  const nameById = new Map();
  (data.teams || []).forEach(t => ((t.roster || {}).entries || []).forEach(en => {
    const pl = (en.playerPoolEntry || {}).player || {};
    if (pl.id && pl.fullName) nameById.set(pl.id, pl.fullName);
  }));
  // Frisch gezogene Spieler stehen evtl. noch in keinem Kader der Liga: Namen aus den NBA-Kadern (gleiche ESPN-ID)
  const NBA_TEAMS = (load(path.join(SPORT_DATA, 'nba-rosters.js'), ['NBA_ROSTERS']).NBA_ROSTERS || {}).teams || {};
  Object.values(NBA_TEAMS).flat().forEach(p => { const id = Number(p.id); if (id && !nameById.has(id)) nameById.set(id, p.n); });
  // Live Draft: bereits gemachte Picks (Spieler) mitschreiben, für
  // #/tthq/livedraft. Fehler hier dürfen den Pick-Besitz-Sync nicht stoppen.
  try { writeLiveDraft(cfg, picks, nameById); writeKeepers(cfg, data, nameById); }
  catch (e) { console.warn('  Live-Draft-Datei nicht geschrieben (nicht kritisch):', e.message); }

  // data/picks-live.js wird von ZWEI Scripts gemeinsam gefuellt: diesem
  // hier (automatisch, nur der bevorstehende Draft) und
  // scripts/apply-pick-journal.js (manuell, alles Weitere). Die
  // "manuell"-Liste einer evtl. bereits vorhandenen Datei bleibt beim
  // Schreiben erhalten, damit ein Lauf dieses Scripts nicht die Arbeit
  // des anderen loescht.
  let bestehendManuell = [];
  let bestehendAuto = [];
  if (fs.existsSync(OUT)) {
    try {
      const sandbox = {};
      vm.createContext(sandbox);
      vm.runInContext(`${fs.readFileSync(OUT, 'utf8')}\nthis.__EXIST__ = PICKS_LIVE;`, sandbox);
      if (sandbox.__EXIST__ && Array.isArray(sandbox.__EXIST__.manuell)) {
        bestehendManuell = sandbox.__EXIST__.manuell;
      }
      if (sandbox.__EXIST__ && Array.isArray(sandbox.__EXIST__.automatisch)) {
        bestehendAuto = sandbox.__EXIST__.automatisch.filter(u => u.year === ttYear); // nicht die des letzten Drafts
      }
    } catch (e) { /* vorherige Datei kaputt/leer -- ohne manuellen Teil neu schreiben */ }
  }

  const bekannt = loadKnownOwners(ttYear, bestehendManuell);

  let updates = [];
  const uebersprungen = [];

  picks.forEach(p => {
    const espnOriginal = Array.isArray(p.owningTeamIds) ? p.owningTeamIds[0] : undefined;
    const espnCurrent = p.teamId;
    if (espnOriginal === undefined || espnCurrent === undefined) return;

    const ttOriginal = cfg.ESPN_TO_TT_TEAM[espnOriginal];
    const ttCurrent = cfg.ESPN_TO_TT_TEAM[espnCurrent];
    // Kein Mapping heisst Taxi Squad, Free-Agent-Slot o.ae. -- nichts,
    // das TTHQ als Liga-Team kennt. Ueberspringen statt raten.
    if (ttOriginal === undefined || ttCurrent === undefined) return;

    if (p.roundId > ROUNDS) return; // dahinter stehen bei ESPN nur Keeper-Plätze
    if (bekannt.size && !bekannt.has(`${p.roundId}-${ttOriginal}`)) {
      // Existiert in data/picks.js nicht -- entweder eine falsche
      // Team-Zuordnung in ESPN_TO_TT_TEAM, oder ein Pick, den die Basis
      // (noch) nicht kennt. Wird gemeldet, aber NICHT angelegt.
      uebersprungen.push({ overallPickNumber: p.overallPickNumber, round: p.roundId, ttOriginal, ttCurrent, grund: 'unbekanntes (year,round,originalOwner)-Tripel' });
      return;
    }

    updates.push({
      year: ttYear, round: p.roundId, originalOwner: ttOriginal, currentOwner: ttCurrent,
      overallPickNumber: p.overallPickNumber, // nur zur Nachvollziehbarkeit im Diff, nicht fachlich genutzt
    });
  });

  // Hat der LM die Trades aus den Vorjahren schon bei ESPN eingetragen? (siehe JAHRESWECHSEL oben)
  const alteTrades = [...bekannt].filter(([k, owner]) => owner !== Number(k.split('-')[1]));
  const beiEspn = alteTrades.filter(([k]) => updates.some(u => `${u.round}-${u.originalOwner}` === k && u.currentOwner !== u.originalOwner)).length;
  if (updates.length && beiEspn < alteTrades.length / 2) {
    console.log(`  ESPN kennt erst ${beiEspn} von ${alteTrades.length} früheren Trades für ${ttYear}, übernommen wird von dort nur, was getradet ist.`);
    updates = updates.filter(u => u.currentOwner !== u.originalOwner);
  }

  // Schutz (30.09.2026): Seit dem Keeper Lock lieferte ESPN Picks ohne
  // brauchbare Besitzer-Zuordnung -> "automatisch" wurde leer und alle
  // Pick-Trades des bevorstehenden Drafts verschwanden. Liefert ein Lauf
  // gar keine Zuordnung, bleibt die letzte bekannte Liste stehen.
  if (!updates.length && bestehendAuto.length) {
    console.warn(`  ESPN lieferte keine zuordenbaren Picks -- behalte ${bestehendAuto.length} bisherige Eintraege.`);
    updates = bestehendAuto;
  }

  const out = `// ============================================================
//  data/picks-live.js -- Override-Basis fuer PICKS aus data/picks.js.
//  Zwei Quellen, zwei Abschnitte:
//
//    "automatisch" -- AUTO-GENERIERT von scripts/sync-espn-picks.js
//    über die "Daily 9cat Live Scores" GitHub Action. Nicht von Hand
//    editieren, wird bei jedem Lauf komplett neu geschrieben. Deckt
//    AUSSCHLIESSLICH den bevorstehenden ESPN-Draft ab (TTHQ-Jahr
//    ${ttYear} = ESPN-Saison ${cfg.ESPN_SEASON}).
//    Zuletzt synchronisiert: ${new Date().toISOString()}
//
//    "manuell" -- von scripts/apply-pick-journal.js aus
//    scripts/data/pick-trades-manual.txt geschrieben. Deckt Picks fuer
//    spaetere Drafts ab, die ESPN nie sieht. Bleibt bei einem Lauf
//    dieses Scripts unangetastet stehen.
//
//  Wird von js/admin.js beim Seitenstart als Basis über PICKS gelegt
//  (_hydratePicksFromLiveFile), bevor ein manueller Admin-Override
//  (falls vorhanden) das letzte Wort behält. Legt NIE einen neuen Pick
//  an -- nur (year,round,originalOwner)-Tripel, die data/picks.js
//  bereits kennt, werden aktualisiert.
// ============================================================

const PICKS_LIVE = {
  ttYear: ${ttYear},
  espnSeason: ${cfg.ESPN_SEASON},
  aktualisiert: "${new Date().toISOString()}",
  automatisch: ${JSON.stringify(updates)},
  manuell: ${JSON.stringify(bestehendManuell)},
  // Fuer die Hydrierung in js/admin.js zaehlt die Summe beider Listen.
  get updates() { return this.automatisch.concat(this.manuell); },
};
`;

  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, out, 'utf8');
  console.log(`${path.relative(ROOT, OUT)} geschrieben: ${updates.length} Picks automatisch abgeglichen (TTHQ-Jahr ${ttYear}), ${bestehendManuell.length} manuelle Einträge unangetastet übernommen.`);
  if (uebersprungen.length) {
    console.warn(`  ${uebersprungen.length} Pick(s) übersprungen, weil (year,round,originalOwner) in data/picks.js unbekannt ist:`);
    uebersprungen.slice(0, 10).forEach(u => console.warn(`    Pick #${u.overallPickNumber}, Runde ${u.round}, TT-Team ${u.ttOriginal} → ${u.ttCurrent}`));
  }
}

main().catch(err => {
  // Nicht fatal: der letzte gute Stand von data/picks-live.js bleibt
  // stehen, der taegliche Workflow laeuft weiter.
  console.error('ESPN Pick-Sync fehlgeschlagen (nicht kritisch):', err.message);
  process.exit(0);
});
