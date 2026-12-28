// ============================================================
//  DOPE vor Sleeper: ESPN-Saisons 2024 und 2025 (28.12.2026)
// ============================================================
//  Die Liga lief bis 2025 auf ESPN (219319620, „Game of Phones: Any given Sunday“, öffentlich lesbar).
//  Holt beide Saisons einmalig mit dem Abruf des Foodball-Archivs, ordnet die ESPN-Konten den heutigen
//  Sleeper-Konten zu und schreibt data/espn-seasons.js. sync-sleeper-archive.js mischt die Datei bei
//  jedem Lauf ins Archiv. Gibt es sie schon, tut das Skript nichts (neu laden: Datei löschen).
//  Läuft im Workflow „DOPE Archiv-Sync“.
// ============================================================
const fs = require('fs');
const path = require('path');

const OUT = path.join(__dirname, '..', 'data', 'espn-seasons.js');
if (fs.existsSync(OUT)) { console.log('espn-seasons.js ist da, nichts zu tun.'); process.exit(0); }
process.env.ESPN_ARCHIVE_LEAGUE = '219319620';
const { buildSeason } = require('../../bwp/scripts/sync-espn-archive.js');

// ESPN-Team-ID → Sleeper-Konto (user_id aus data/teams.js), in beiden Jahren gleich
const USER = {
  1: '546805778645245952',   // Tokyo Titi Twisters (Kong) → Milchreis
  2: '1220028822439608320',  // American Wildfire Grizzlies (Marcel) → AmericaGrizlies
  3: '1220540378319425536',  // South Steglitz Sharknados (Luca) → DickVanHurik
  4: '849643295792574464',   // Blowout Arctic Yetis (André) → Bomba12
  5: '870677627218882560',   // Tempelhof Thunder Turtles (Marvin) → GiantMarv
  6: '1137406948250521600',  // Delhi Duck Daybreaks (Stefan) → AngryDucks
  7: '736344959132778496',   // Winterfell Wildfire Wolves (Dennis) → dseinn, per Ausschluss zugeordnet
  8: '1219608182842728448',  // Lightning Sloths (Oliver) → jiggydee2312
  9: '1137072884335190016',  // Holstein Hurricanes, ab 2025 Husum Husos (Bennet) → R4xon
  10: '1219641303764058112', // Fulham Fire Flamingos (Dan) → danfre
  11: '1137344569777176576', // Fitchburg Fog Frogs (Patrick) → LovetheCheeseHead
  12: '736327690218528768',  // Dreschvitz Thunder Unicorns (Georg) → UnicornsRuegen
  13: '694616238902575104',  // Sven's Super Team (Sven) → SvenNYG
  14: '1126796958577807360', // Rio Rain Rats (Felix) → TeamBeermode
};                           // 15 und 16 waren Taxi Squads, keine Teams

(async () => {
  const out = { seasons: {}, lineups: {} };
  for (const y of [2024, 2025]) {
    const r = await buildSeason(y, { managers: {} });
    if (!r || r.S.live) throw new Error(`Saison ${y} nicht vollständig abrufbar`);
    const { S, LU } = r, ok = id => !!USER[id];
    S.source = 'ESPN';
    S.teams = S.teams.filter(t => ok(t.id));
    S.games = S.games.filter(g => ok(g[1]) && ok(g[2]));
    S.draft = S.draft.filter(p => ok(p[2]));
    S.tx = S.tx.filter(x => x[4].every(i => (!i[2] || ok(i[2])) && (!i[3] || ok(i[3]))));
    [S.weeks, LU.w].forEach(o => Object.values(o).forEach(w => Object.keys(w).forEach(t => { if (!ok(t)) delete w[t]; })));
    ['starts', 'benches'].forEach(k => { S.events[k] = S.events[k].filter(x => ok(x[1])); });
    // Bilanz wie im Sleeper-Archiv: w/l/t nur Head-to-Head, das Median-Spiel steht in mw/ml
    S.settings.median = true; S.settings.teams = S.teams.length;
    S.teams.forEach(t => {
      const h = { w: 0, l: 0, t: 0 };
      S.games.filter(g => g[5] === 'NONE' && (g[1] === t.id || g[2] === t.id)).forEach(g => { const d = (g[3] - g[4]) * (g[1] === t.id ? 1 : -1); h[d > 0 ? 'w' : d < 0 ? 'l' : 't']++; });
      Object.assign(t, { mw: t.w - h.w, ml: t.l - h.l, ...h, owner: USER[t.id], owners: [USER[t.id]] });
    });
    out.seasons[y] = S; out.lineups[y] = LU;
    console.log(y, S.teams.map(t => `${t.name} ${t.w}-${t.l} + ${t.mw}-${t.ml}`).join(' | '));
  }
  fs.writeFileSync(OUT, `// DOPE auf ESPN (Liga 219319620), Saisons 2024 und 2025. Einmalig geholt mit scripts/import-espn-seasons.js,\n// wird von scripts/sync-sleeper-archive.js ins Archiv gemischt. Format wie HISTORY_ARCHIVE.seasons bzw. HISTORY_LINEUPS.seasons.\nconst ESPN_SEASONS = ${JSON.stringify(out)};\n`);
  console.log('geschrieben', OUT, Math.round(fs.statSync(OUT).size / 1024) + ' KB');
})().catch(e => { console.error(e); process.exit(1); });
