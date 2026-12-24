'use strict';
// ============================================================
//  LEAGUE_DRAFT_INFO aus einer ESPN-Antwort (view=mDraftDetail&view=mSettings)
// ============================================================
//  Gemeinsam für die Kader-Syncs von Taco Tuesday, Funkytown und Banana Boat Crew. Daraus
//  wissen die Seiten, ob der Draft der Saison gelaufen ist, wann er stattfindet (Countdown),
//  Budget und Kadergröße der Auktion und in welcher Reihenfolge gewählt wird.
//
//  order          Slots 1…n mit unseren Team-IDs, wie sie der LM bei ESPN eingetragen hat
//                 (2026 stimmte sie mit der Lottery-Reihenfolge überein)
//  previousOrder  die der Saison davor. Solange beide gleich sind, gilt die neue als noch
//                 nicht eingetragen (sports/nba/nba.js draftOrder)
// ============================================================

module.exports = function draftInfo(espn, { season, toId = id => id, old = null, oldSeason = null }) {
  const dd = espn.draftDetail || {}, S = espn.settings || {}, set = S.draftSettings || {}, slots = (S.rosterSettings || {}).lineupSlotCounts || {};
  const iso = ms => (ms ? new Date(ms).toISOString() : null), auction = set.type === 'AUCTION';
  return {
    drafted: dd.drafted === true,
    inProgress: dd.inProgress === true,
    type: set.type || null,
    budget: auction ? set.auctionBudget || null : null,
    date: iso(set.date),
    keeperLock: iso(set.keeperDeadlineDate),
    rosterSize: Object.entries(slots).reduce((n, [id, k]) => n + (id === '13' ? 0 : Number(k) || 0), 0) || null, // Slot 13 = IR
    order: auction || set.orderType !== 'MANUAL' ? [] : (set.pickOrder || []).map(toId).filter(id => id != null),
    previousOrder: (old && (oldSeason === season ? old.previousOrder : old.order)) || null,
  };
};
