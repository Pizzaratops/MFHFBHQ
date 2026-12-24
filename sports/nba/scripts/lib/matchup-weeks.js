'use strict';
// ============================================================
//  MATCHUP-WOCHEN → KALENDER (23.12.2026)
// ============================================================
//  Für build-nba-power-rankings.js und build-nba-power-score.js. ESPN nennt in
//  scheduleSettings.matchupPeriods für NBA-Ligen nur [Woche], nicht die Spieltage.
//  Beide Skripte lasen das als Spieltage, „Woche 20“ war deshalb der 20. Tag der
//  Saison, und die Seite NBA-Teams stand ab dem 8. November 2026 still.
//  Gleicher Stolperstein wie periodDays() in sports/nba/nba.js.
//
//  Die echten Spieltage stehen in pointsByScoringPeriod der Matchups, sobald ein
//  Gewinner feststeht (auch die doppelte All-Star-Woche). Fehlen sie, zählt
//  Montag bis Sonntag ab dem ersten Spieltag. Die laufende Woche kommt mit dem
//  Stand von gestern dazu.
//
//  matchupWeeks(espn, { today, anchorDate, anchorPeriod, lastDay })
//    espn = Antwort mit view=mSettings&view=mStatus&view=mMatchupScore
//    lastDay = letzter Tag der NBA-Hauptrunde: Nach dem Fantasy-Finale (Ende März) geht es
//    bis dahin in Kalenderwochen weiter
//    → [{ matchupPeriodId, throughDate, live? }], aufsteigend
//
//  nbaDays(season) → { first, last }: erster und letzter Spieltag aus dem NBA-Spielplan der
//    Banana Boat Crew (season = Endjahr), null wenn dort noch die alte Saison liegt. Das ist der
//    sichere Anker. Der Weg über „heute = latestScoringPeriod“ verschöbe nach dem
//    Saisonende jede Woche täglich um einen Tag (24.12.2026).
// ============================================================

const path = require('path');
const { load } = require('./names');

const DAY = 864e5;
const num = s => Date.parse(`${s}T00:00:00Z`), str = n => new Date(n).toISOString().slice(0, 10);
const addDays = (s, d) => str(num(s) + d * DAY);
// nächster Sonntag, vor oder zurück: gleicht einen Anker aus, der einen Tag daneben liegt
const sunday = s => { const wd = new Date(num(s)).getUTCDay(); return addDays(s, wd === 0 ? 0 : wd <= 3 ? -wd : 7 - wd); };

const etDay = iso => new Date(iso).toLocaleDateString('en-CA', { timeZone: 'America/New_York' });

function nbaDays(season) {
  const S = load(path.join(__dirname, '..', '..', '..', '..', 'leagues', 'bbc', 'data', 'nba-schedule.js'), ['NBA_PRO_SCHEDULE']).NBA_PRO_SCHEDULE;
  if (!S || S.season !== season) return null;
  const all = Object.values(S.spDate).map(etDay).sort();
  return { first: etDay(S.spDate[1]), last: all[all.length - 1] };
}

function matchupWeeks(espn, { today, anchorDate, anchorPeriod, lastDay }) {
  const st = espn.status || {}, dateOf = sp => addDays(anchorDate, sp - anchorPeriod);
  const count = Object.keys(((espn.settings || {}).scheduleSettings || {}).matchupPeriods || {}).length;
  if (!count) throw new Error('Keine scheduleSettings.matchupPeriods in der ESPN-Antwort -- Liga-ID/Saison prüfen.');
  const last = {}; // Woche → letzter Spieltag laut ESPN
  (espn.schedule || []).forEach(m => {
    if (!m.winner || m.winner === 'UNDECIDED') return;
    [m.home, m.away].forEach(s => Object.keys((s && s.pointsByScoringPeriod) || {}).forEach(k => { last[m.matchupPeriodId] = Math.max(last[m.matchupPeriodId] || 0, Number(k)); }));
  });
  const out = [];
  // erster Sonntag nach dem Saisonstart (die Saison beginnt dienstags, der Anker darf einen Tag daneben liegen)
  const start = dateOf(st.firstScoringPeriod || 1);
  let next = addDays(start, 7 - (new Date(num(start)).getUTCDay() || 7));
  for (let p = 1; p <= count || (lastDay && addDays(next, -6) <= lastDay); p++) {
    const end = p > count && next > lastDay ? lastDay : last[p] ? sunday(dateOf(last[p])) : next;
    if (end >= today) { // läuft noch: Stand von gestern, sofern diese Woche schon gespielt wurde
      const yesterday = addDays(today, -1);
      if (!out.length || yesterday > out[out.length - 1].throughDate) out.push({ matchupPeriodId: p, throughDate: yesterday, live: true });
      break;
    }
    out.push({ matchupPeriodId: p, throughDate: end });
    next = addDays(end, 7);
  }
  const done = out.filter(w => !w.live).length;
  if (st.currentMatchupPeriod && done <= count && Math.abs(done + 1 - st.currentMatchupPeriod) > 1) console.log(`::warning title=NBA-Wochen::${done} Wochen abgeschlossen, laut ESPN läuft Woche ${st.currentMatchupPeriod}. Zuordnung prüfen (sports/nba/scripts/lib/matchup-weeks.js).`);
  return out;
}

module.exports = { matchupWeeks, nbaDays };
