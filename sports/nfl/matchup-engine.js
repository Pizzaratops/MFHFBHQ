// ============================================================
//  NFL Matchup-Engine — Projektionen lesen, Wochenwerte, Win%
// ============================================================
//  Gemeinsam für Foodball und DOPE, im Browser (MFHFB.nflMatchupEngine) und in
//  Node (Mittwochs-Snapshots, module.exports).
//
//  1) projections(PLAYER_PROJECTIONS): die EINE Stelle, über die alle Seiten die
//     Projektionen lesen (Matchups, Spieler, Kader-Check, Trade Analyzer, Start-
//     seite). Daten: sports/nfl/scripts/sync-projections.js, alle 2 Stunden neu.
//       perGame = aktuelles Niveau pro Spiel · rest = dasselbe, aber 0, wenn der
//       Spieler für den Rest der Saison ausfällt · inWeek = Erwartung einer Woche
//  2) create({...}): Wochenwert je Spieler, Team-Projektion, Win%.
//       proj = Projektion genau dieser Woche (Mittel aus Sleeper und ESPN)
//       hist = Schnitt der bisherigen Spiele
//       mix  = 70 % Projektion + 30 % aktuelles Niveau
//     Bye oder Ausfall = 0, in jedem Modus.
//
//  Umgestellt 22.12.2026. Vorher: Saisonprojektion / 17, gemischt mit den Ist-Werten.
//  Folgen damals: Verletzte zählten voll mit (Drake Maye 10,1 trotz Ausfall), Gegner
//  und Rolle spielten keine Rolle, Foodball lag im Schnitt 1,3 Punkte pro Starter zu
//  tief. Backtest Foodball W3–W15 (1.402 Starter, RMSE): neu 7,29 · alt (mit richtigen
//  Ist-Werten) 7,65; Team-Summe 19,9 statt 20,9. Details: sports/nfl/BACKTEST-2026.md.
//
//    const eng = MFHFB.nflMatchupEngine.create({
//      projections: PLAYER_PROJECTIONS, stats: PLAYER_SEASON_STATS,
//      rosters: ROSTERS_LIVE, slots: ['QB','RB','RB','WR','WR','TE','FLEX','DEF','K'],
//    });
//    eng.matchupWinPct(teamA, teamB, 'mix', 'current', 16)
// ============================================================

(function (root) {
  const SEASON_GAMES_FOR_BASELINE = 17;
  // Streuung je Position. 15.10.2026 neu kalibriert (Backtest: nflverse-Wochen 2025 + 2026 W1–5,
  // ~7.500 Spieler-Wochen, plus 817 Snapshot-Starter aus BWP/DOPE): die alten festen Werte
  // (QB 7, RB 7,5, WR 8, TE 5,5, K 3,5, DST 4) waren zu klein, Win% dadurch zu sicher.
  // RB/WR/TE streuen mit der Projektion: WR mit 8 Pkt. Erwartung ±6, mit 20 Pkt. ±10.
  const POSITION_SIGMA = { QB: 8.5, RB: 7.5, WR: 8, TE: 6.5, K: 5.5, DST: 5.3, 'D/ST': 5.3 };
  const SIGMA_BY_MEAN = { RB: [4.5, 0.25, 6], WR: [3.5, 0.3, 6], TE: [5, 0.15, 5.5] }; // [a, b, min]: max(min, a + b·Mean)
  const sigmaFor = (pos, mean) => { const f = SIGMA_BY_MEAN[pos]; return f && mean != null ? Math.max(f[2], f[0] + f[1] * mean) : (POSITION_SIGMA[pos] ?? 6); };
  // Team-Streuung: Spieler eines Teams sind positiv korreliert (Stacks, Spielverlauf) →
  // Wurzel der Varianzsumme × Faktor. Mit den alten Saisonprojektionen war 1,1 nötig, mit den
  // Wochenprojektionen sind die Abweichungen kleiner (22.12.2026, 156 Team-Wochen: Abweichung/
  // Sigma 0,82 mit 1,1 und 0,91 mit 1,0).
  const TEAM_SIGMA_FACTOR = 1;
  const DEFAULT_MEAN = 8; // nur für Dateien im alten Format
  const W_WEEK = 0.7;     // Mix: Anteil der Wochenprojektion, Rest = aktuelles Niveau

  // Slot-Typen (Sleeper-Bezeichnungen; ESPN-Ligen nutzen dieselben Keys in der Config)
  const SLOT_POS = {
    QB: ['QB'], RB: ['RB'], WR: ['WR'], TE: ['TE'], K: ['K'], DEF: ['DST', 'D/ST'], DST: ['DST', 'D/ST'],
    FLEX: ['RB', 'WR', 'TE'], WRRB_FLEX: ['RB', 'WR'], REC_FLEX: ['WR', 'TE'],
    SUPER_FLEX: ['QB', 'RB', 'WR', 'TE'],
  };
  const SLOT_LABEL = { DEF: 'DST', WRRB_FLEX: 'FLEX', REC_FLEX: 'FLEX', SUPER_FLEX: 'SFLEX' };
  const DEFAULT_SLOTS = ['QB', 'RB', 'RB', 'WR', 'WR', 'TE', 'FLEX', 'DEF', 'K'];

  const posKey = p => { const k = (p.pos || '').split('/')[0].toUpperCase(); return k === 'D' || k === 'DEF' ? 'DST' : k; };
  const normKey = s => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
    .replace(/\b(jr|sr|ii|iii|iv|v)\b\.?/g, '').replace(/[^a-z0-9]/g, '');

  // ---------- Projektionen lesen ----------
  function projections(P) {
    const byKey = new Map(), byPos = new Map(), list = (P && P.players) || [];
    list.forEach(p => { const k = normKey(p.name); byPos.set(posKey(p) + '|' + k, p); if (!byKey.has(k)) byKey.set(k, p); });
    const isNew = list.some(p => p.live != null);
    const perGame = p => (p ? p.live ?? (p.projectedPoints != null ? p.projectedPoints / SEASON_GAMES_FOR_BASELINE : null) : null);
    return {
      list, isNew, size: list.length, week: (P && P.week) || null, updated: (P && P.updated) || null,
      get: (name, pos) => (pos && byPos.get(posKey({ pos }) + '|' + normKey(name))) || byKey.get(normKey(name)) || null,
      perGame,
      rest: p => (p && p.out ? 0 : perGame(p)),
      inWeek: (p, week) => (p && p.wk && week != null && p.wk[week] != null ? p.wk[week] : null),
    };
  }

  // Standardnormalverteilung (Abramowitz-Stegun-Approximation der Fehlerfunktion)
  function erf(x) {
    const sign = x < 0 ? -1 : 1; x = Math.abs(x);
    const a1 = 0.254829592, a2 = -0.284496736, a3 = 1.421413741, a4 = -1.453152027, a5 = 1.061405429, p = 0.3275911;
    const t = 1 / (1 + p * x);
    const y = 1 - (((((a5 * t + a4) * t) + a3) * t + a2) * t + a1) * t * Math.exp(-x * x);
    return sign * y;
  }
  const normalCdf = z => 0.5 * (1 + erf(z / Math.SQRT2));

  function create({ projections: P, stats, rosters, slots } = {}) {
    const proj = projections(P);
    // Name-Index statt .find() pro Aufruf; Schreibweisen (Jr., Punkte, Akzente) egal
    const statsByKey = new Map();
    ((stats && stats.players) || []).forEach(p => { const k = normKey(p.name); statsByKey.set(posKey(p) + '|' + k, p); if (!statsByKey.has(k)) statsByKey.set(k, p); });
    const statsOf = (name, pos) => (pos && statsByKey.get(posKey({ pos }) + '|' + normKey(name))) || statsByKey.get(normKey(name)) || null;

    const starterSlots = (slots && slots.length ? slots : DEFAULT_SLOTS)
      .filter(s => SLOT_POS[s])
      .map(s => ({ key: s, label: SLOT_LABEL[s] || s, pos: SLOT_POS[s] }));
    const slotGroups = (() => {
      const agg = {};
      starterSlots.forEach(s => { (agg[s.label] = agg[s.label] || { slot: s.label, pos: s.pos, count: 0 }).count++; });
      return Object.values(agg);
    })();

    function historical(name, pos) {
      const p = statsOf(name, pos);
      const vals = Object.values((p && p.weeklyPoints) || {});
      if (!vals.length) return null;
      const mean = vals.reduce((a, b) => a + b, 0) / vals.length;
      const variance = vals.length > 1 ? vals.reduce((s, v) => s + (v - mean) * (v - mean), 0) / (vals.length - 1) : null;
      return { mean, sigma: variance != null ? Math.sqrt(variance) : null, games: vals.length };
    }

    // {mean, sigma, source} für EINE Woche eines Spielers, siehe Kopf. Ohne week: aktuelles Niveau.
    function playerWeek(name, pos, mode, week) {
      const p = proj.get(name, pos), pk = posKey({ pos }), hist = historical(name, pos);
      const wk = proj.inWeek(p, week), live = proj.perGame(p);
      if (wk === 0 || (proj.isNew && !p && !hist)) return { mean: 0, sigma: 0, source: 'kein Einsatz erwartet' };
      const exp = wk != null ? wk : live;
      const mean = mode === 'hist' && hist ? hist.mean
        : exp == null ? (hist ? hist.mean : DEFAULT_MEAN)
          : mode === 'mix' && wk != null && live != null ? W_WEEK * wk + (1 - W_WEEK) * live : exp;
      // Streuung: Position und Höhe der Erwartung, mit jedem Spiel mehr die eigene
      const base = sigmaFor(pk, mean), w = hist && hist.sigma != null && mode !== 'proj' ? hist.games / (hist.games + 3) : 0;
      return { mean, sigma: w * (w ? hist.sigma : 0) + (1 - w) * base, source: mode };
    }

    function rosterOf(team) {
      const live = rosters ? rosters[team.id] : null;
      return (live || []).map(p => ({ name: p.name, pos: p.pos, nfl: p.nfl, isStarter: p.isStarter === true, slot: p.slot, status: p.status }));
    }

    // Greedy-Optimallineup: am wenigsten flexible Slots zuerst.
    // Taxi Squad zählt nicht (darf nicht aufgestellt werden).
    function optimalLineup(players, mode, week) {
      const remaining = players.filter(p => p.slot !== 'TAXI').map(p => ({ ...p, ms: playerWeek(p.name, p.pos, mode, week) }));
      const order = ['K', 'DST', 'TE', 'QB', 'RB', 'WR', 'FLEX', 'SFLEX'];
      const chosen = [];
      order.forEach(name => {
        const def = slotGroups.find(s => s.slot === name);
        if (!def) return;
        for (let i = 0; i < def.count; i++) {
          const eligible = remaining.filter(p => def.pos.includes(posKey(p)) || def.pos.includes(p.pos));
          if (!eligible.length) continue;
          eligible.sort((a, b) => b.ms.mean - a.ms.mean);
          chosen.push(eligible[0]);
          remaining.splice(remaining.indexOf(eligible[0]), 1);
        }
      });
      return chosen;
    }

    function currentLineup(players, mode, week) {
      const starters = players.filter(p => p.isStarter === true);
      return starters.length ? starters.map(p => ({ ...p, ms: playerWeek(p.name, p.pos, mode, week) })) : null;
    }

    function teamWeekProjection(team, mode, lineupType, week) {
      const players = rosterOf(team);
      let starters = lineupType === 'current' ? currentLineup(players, mode, week) : null;
      let usedOptimal = false;
      if (!starters) { starters = optimalLineup(players, mode, week); usedOptimal = true; }
      const mean = starters.reduce((s, p) => s + p.ms.mean, 0);
      const variance = starters.reduce((s, p) => s + p.ms.sigma * p.ms.sigma, 0);
      return { mean, sigma: Math.sqrt(variance) * TEAM_SIGMA_FACTOR, starters, usedOptimal };
    }

    // Beste Aufstellung für den Rest der Saison: Summe des aktuellen Niveaus pro Spiel.
    // skip = Positionen, die nicht zählen sollen (z. B. K und D/ST).
    function bestLineupPoints(players, skip) {
      const pool = players.filter(p => p.slot !== 'TAXI' && !(skip || []).includes(posKey(p)))
        .map(p => ({ pos: posKey(p), v: proj.rest(proj.get(p.name, p.pos)) || 0 })).sort((a, b) => b.v - a.v);
      const slotsLeft = starterSlots.filter(s => !(skip || []).some(x => s.pos.includes(x) && s.pos.every(y => y === x || y === 'D/ST')))
        .sort((a, b) => a.pos.length - b.pos.length);
      let sum = 0;
      slotsLeft.forEach(s => { const i = pool.findIndex(p => s.pos.includes(p.pos)); if (i > -1) sum += pool.splice(i, 1)[0].v; });
      return sum;
    }

    function matchupWinPct(teamA, teamB, mode, lineupType, week) {
      const a = teamWeekProjection(teamA, mode, lineupType, week);
      const b = teamWeekProjection(teamB, mode, lineupType, week);
      const diffSigma = Math.sqrt(a.sigma * a.sigma + b.sigma * b.sigma) || 1;
      const winA = normalCdf((a.mean - b.mean) / diffSigma);
      return { a, b, winA, winB: 1 - winA };
    }

    // Starter den Liga-Slots zuordnen (für Slot-für-Slot-Vergleich).
    function assignSlots(starters) {
      const pool = starters.slice().sort((a, b) => b.ms.mean - a.ms.mean);
      const isFixed = s => s.pos.length === 1 || s.key === 'DEF' || s.key === 'DST';
      const taken = new Set();
      const pick = slot => {
        const p = pool.find(x => !taken.has(x) && slot.pos.includes(posKey(x)));
        if (p) taken.add(p);
        return p || null;
      };
      const fixedRes = starterSlots.filter(isFixed).map(s => ({ slot: s.label, player: pick(s) }));
      const flexRes = starterSlots.filter(s => !isFixed(s)).map(s => ({ slot: s.label, player: pick(s) }));
      const out = [];
      starterSlots.forEach(s => {
        const src = isFixed(s) ? fixedRes : flexRes;
        const i = src.findIndex(r => r.slot === s.label && !r._used);
        if (i > -1) { src[i]._used = true; out.push({ slot: src[i].slot, player: src[i].player }); }
      });
      return out;
    }

    function actualWeekPoints(name, week, pos) {
      const p = statsOf(name, pos);
      if (!p || !p.weeklyPoints) return null;
      const v = p.weeklyPoints[week];
      return v != null ? v : null;
    }

    return {
      canProject: proj.size > 0,
      starterCount: starterSlots.length,
      proj, playerWeek, teamWeekProjection, matchupWinPct, assignSlots, actualWeekPoints, bestLineupPoints,
    };
  }

  const api = { create, projections, normKey, posKey, SEASON_GAMES_FOR_BASELINE, POSITION_SIGMA, sigmaFor, TEAM_SIGMA_FACTOR, DEFAULT_SLOTS, _normalCdf: normalCdf };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  if (root) { root.MFHFB = root.MFHFB || {}; root.MFHFB.nflMatchupEngine = api; }
})(typeof window !== 'undefined' ? window : null);
