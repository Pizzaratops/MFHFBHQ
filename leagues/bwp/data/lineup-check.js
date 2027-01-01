// ============================================================
//  LINEUP_CHECK — Aufstellungs-Check vor dem Kickoff
// ============================================================
//  AUTO-GENERIERT von automation/aufstellung.js (nach jedem Kader-Abruf).
//  issues = offen vor dem Kickoff (type leer | bye | out | frei | wackelt),
//  frist = so lange lässt sich noch wechseln, ok = mit dem Commish abgesprochen,
//  log[woche] = beim Kickoff noch drin (late = stand erst kurz vorher fest, kein
//  Verstoß).
// ============================================================

const LINEUP_CHECK = {
 "season": 2026,
 "week": 17,
 "round": "Finale",
 "checked": "2027-01-01T20:03:26.781Z",
 "main": "2027-01-03T18:00:00.000Z",
 "last": "2027-01-05T01:15:00.000Z",
 "teams": [
  "team-beermode",
  "angry-ducks",
  "beastmode",
  "running-bisons"
 ],
 "issues": [
  {
   "team": "running-bisons",
   "key": "running-bisons|DJ Moore",
   "player": "DJ Moore",
   "pos": "WR",
   "slot": "WR",
   "nfl": "BUF",
   "type": "out",
   "status": "O",
   "kickoff": "2027-01-03T18:00:00.000Z",
   "text": "DJ Moore (WR) ist Out",
   "frist": "2027-01-03T18:00:00.000Z",
   "since": "2027-01-01T20:03:26.781Z"
  },
  {
   "team": "running-bisons",
   "key": "running-bisons|Christian McCaffrey",
   "player": "Christian McCaffrey",
   "pos": "RB",
   "slot": "Flex",
   "nfl": "SF",
   "type": "wackelt",
   "status": "D",
   "kickoff": "2027-01-03T21:25:00.000Z",
   "text": "Christian McCaffrey (RB) ist Doubtful",
   "frist": "2027-01-03T21:25:00.000Z",
   "since": "2027-01-01T00:03:39.867Z"
  }
 ],
 "log": {}
};
