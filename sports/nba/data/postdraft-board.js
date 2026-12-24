// ============================================================
//  POST-DRAFT BEST AVAILABLE BOARD — Jahrgang 2026
// ============================================================
//  AUTO-GENERIERT von scripts/build-postdraft-board.js über die
//  "Daily 9cat Live Scores" GitHub Action. Nicht von Hand editieren.
//  Zuletzt aktualisiert: 2026-12-24
//
//  Kombiniert (gewichtet, mit anteiliger Umverteilung bei fehlenden
//  Signalen): Pre-Draft Big Board (25%) + echte Draft Capital (20%)
//  + Off-Season-Performance aus Summer League/Preseason (30%) +
//  Sticky Score aus Pizzaratops/Summer-League-Modell (25%).
//
//  Shape: POSTDRAFT_BOARD = [ { rank, name, pos, nbaTeam, drafted,
//    draftPick, preDraftPick, offseasonComposite, stickyScore,
//    compositeScore, signalsUsed }, ... ]
// ============================================================

const POSTDRAFT_BOARD = [
  { rank: 1, name: "Brayden Burries", pos: "SG", nbaTeam: "MIL", drafted: true, draftPick: 10, preDraftPick: 11, offseasonComposite: 7.65, stickyScore: 15, compositeScore: 1.58, signalsUsed: ["preDraft","draftCap","offseason","sticky"] },
  { rank: 2, name: "AJ Dybantsa", pos: "SF", nbaTeam: "WAS", drafted: true, draftPick: 1, preDraftPick: 3, offseasonComposite: 4.71, stickyScore: 12.7, compositeScore: 1.38, signalsUsed: ["preDraft","draftCap","offseason","sticky"] },
  { rank: 3, name: "Yaxel Lendeborg", pos: "PF", nbaTeam: "GSW", drafted: true, draftPick: 11, preDraftPick: 8, offseasonComposite: 8.58, stickyScore: 7.07, compositeScore: 1.3, signalsUsed: ["preDraft","draftCap","offseason","sticky"] },
  { rank: 4, name: "Cameron Boozer", pos: "PF", nbaTeam: "MEM", drafted: true, draftPick: 3, preDraftPick: 1, offseasonComposite: 6.11, stickyScore: 5.81, compositeScore: 1.16, signalsUsed: ["preDraft","draftCap","offseason","sticky"] },
  { rank: 5, name: "Meleek Thomas", pos: "SG", nbaTeam: "CLE", drafted: true, draftPick: 34, preDraftPick: 29, offseasonComposite: 9.26, stickyScore: 9.22, compositeScore: 1.02, signalsUsed: ["preDraft","draftCap","offseason","sticky"] },
  { rank: 6, name: "Morez Johnson Jr.", pos: "PF", nbaTeam: "DAL", drafted: true, draftPick: 9, preDraftPick: 13, offseasonComposite: 7.09, stickyScore: 5.08, compositeScore: 1.01, signalsUsed: ["preDraft","draftCap","offseason","sticky"] },
  { rank: 7, name: "Caleb Wilson", pos: "SF/PF", nbaTeam: "CHI", drafted: true, draftPick: 4, preDraftPick: 4, offseasonComposite: 2.88, stickyScore: 8.58, compositeScore: 0.97, signalsUsed: ["preDraft","draftCap","offseason","sticky"] },
  { rank: 8, name: "Darryn Peterson", pos: "SG/PG", nbaTeam: "UTA", drafted: true, draftPick: 2, preDraftPick: 2, offseasonComposite: 3.98, stickyScore: 5.52, compositeScore: 0.95, signalsUsed: ["preDraft","draftCap","offseason","sticky"] },
  { rank: 9, name: "Allen Graves", pos: "PF", nbaTeam: "TOR", drafted: true, draftPick: 19, preDraftPick: 19, offseasonComposite: 6.96, stickyScore: 6.88, compositeScore: 0.93, signalsUsed: ["preDraft","draftCap","offseason","sticky"] },
  { rank: 10, name: "Mikel Brown Jr.", pos: "SG", nbaTeam: "BKN", drafted: true, draftPick: 6, preDraftPick: 12, offseasonComposite: 5.19, stickyScore: 4.05, compositeScore: 0.82, signalsUsed: ["preDraft","draftCap","offseason","sticky"] },
  { rank: 11, name: "Jayden Quaintance", pos: "C", nbaTeam: "SAS", drafted: true, draftPick: 20, preDraftPick: 17, offseasonComposite: null, stickyScore: null, compositeScore: 0.78, signalsUsed: ["preDraft","draftCap"] },
  { rank: 12, name: "Hannes Steinbach", pos: "PF", nbaTeam: "CHA", drafted: true, draftPick: 14, preDraftPick: 10, offseasonComposite: 3.13, stickyScore: 4.97, compositeScore: 0.66, signalsUsed: ["preDraft","draftCap","offseason","sticky"] },
  { rank: 13, name: "Aday Mara", pos: "C", nbaTeam: "OKC", drafted: true, draftPick: 12, preDraftPick: 15, offseasonComposite: 4.64, stickyScore: 2.24, compositeScore: 0.6, signalsUsed: ["preDraft","draftCap","offseason","sticky"] },
  { rank: 14, name: "Darius Acuff Jr.", pos: "PG", nbaTeam: "SAC", drafted: true, draftPick: 7, preDraftPick: 7, offseasonComposite: 2.07, stickyScore: 3.06, compositeScore: 0.56, signalsUsed: ["preDraft","draftCap","offseason","sticky"] },
  { rank: 15, name: "Keaton Wagler", pos: "SG/PG", nbaTeam: "LAC", drafted: true, draftPick: 5, preDraftPick: 5, offseasonComposite: 2.5, stickyScore: 1.01, compositeScore: 0.53, signalsUsed: ["preDraft","draftCap","offseason","sticky"] },
  { rank: 16, name: "Kingston Flemings", pos: "PG", nbaTeam: "ATL", drafted: true, draftPick: 8, preDraftPick: 6, offseasonComposite: 1.94, stickyScore: 2, compositeScore: 0.5, signalsUsed: ["preDraft","draftCap","offseason","sticky"] },
  { rank: 17, name: "Labaron Philon Jr.", pos: "PG", nbaTeam: "PHI", drafted: true, draftPick: 22, preDraftPick: 9, offseasonComposite: 2.54, stickyScore: 3.51, compositeScore: 0.49, signalsUsed: ["preDraft","draftCap","offseason","sticky"] },
  { rank: 18, name: "Cameron Carr", pos: "SG", nbaTeam: "LAL", drafted: true, draftPick: 24, preDraftPick: 21, offseasonComposite: 3.78, stickyScore: 4.65, compositeScore: 0.48, signalsUsed: ["preDraft","draftCap","offseason","sticky"] },
  { rank: 19, name: "Sergio De Larrea", pos: "PG", nbaTeam: "DAL", drafted: true, draftPick: 25, preDraftPick: 41, offseasonComposite: 4.9, stickyScore: 4.5, compositeScore: 0.28, signalsUsed: ["preDraft","draftCap","offseason","sticky"] },
  { rank: 20, name: "Bennett Stirtz", pos: "PG", nbaTeam: "OKC", drafted: true, draftPick: 16, preDraftPick: 32, offseasonComposite: 3.15, stickyScore: -0.51, compositeScore: 0.06, signalsUsed: ["preDraft","draftCap","offseason","sticky"] },
  { rank: 21, name: "Chris Cenac Jr.", pos: "PF/C", nbaTeam: "BOS", drafted: true, draftPick: 27, preDraftPick: 24, offseasonComposite: 1.36, stickyScore: 1.65, compositeScore: 0.05, signalsUsed: ["preDraft","draftCap","offseason","sticky"] },
  { rank: 22, name: "Nate Ament", pos: "PF", nbaTeam: "MIL", drafted: true, draftPick: 13, preDraftPick: 14, offseasonComposite: -1.25, stickyScore: -0.37, compositeScore: -0.05, signalsUsed: ["preDraft","draftCap","offseason","sticky"] },
  { rank: 23, name: "Tyler Tanner", pos: "PG", nbaTeam: null, drafted: false, draftPick: null, preDraftPick: 18, offseasonComposite: null, stickyScore: null, compositeScore: -0.06, signalsUsed: ["preDraft","draftCap"] },
  { rank: 24, name: "Amari Allen", pos: "SF", nbaTeam: null, drafted: false, draftPick: null, preDraftPick: 22, offseasonComposite: null, stickyScore: null, compositeScore: -0.18, signalsUsed: ["preDraft","draftCap"] },
  { rank: 25, name: "Tounde Yessoufou", pos: "SF", nbaTeam: null, drafted: false, draftPick: null, preDraftPick: 26, offseasonComposite: null, stickyScore: null, compositeScore: -0.31, signalsUsed: ["preDraft","draftCap"] },
  { rank: 26, name: "Christian Anderson", pos: "PG", nbaTeam: "CHA", drafted: true, draftPick: 18, preDraftPick: 38, offseasonComposite: 0.65, stickyScore: -1.57, compositeScore: -0.31, signalsUsed: ["preDraft","draftCap","offseason","sticky"] },
  { rank: 27, name: "Henri Veesaar", pos: "C", nbaTeam: "ATL", drafted: true, draftPick: 52, preDraftPick: 27, offseasonComposite: 0.55, stickyScore: -1.16, compositeScore: -0.37, signalsUsed: ["preDraft","draftCap","offseason","sticky"] },
  { rank: 28, name: "Flory Bidunga", pos: "C", nbaTeam: null, drafted: false, draftPick: null, preDraftPick: 28, offseasonComposite: null, stickyScore: null, compositeScore: -0.37, signalsUsed: ["preDraft","draftCap"] },
  { rank: 29, name: "Motiejus Krivas", pos: "C", nbaTeam: null, drafted: false, draftPick: null, preDraftPick: 30, offseasonComposite: null, stickyScore: null, compositeScore: -0.43, signalsUsed: ["preDraft","draftCap"] },
  { rank: 30, name: "Koa Peat", pos: "PF", nbaTeam: "PHO", drafted: true, draftPick: 30, preDraftPick: 31, offseasonComposite: -1.91, stickyScore: -1.43, compositeScore: -0.51, signalsUsed: ["preDraft","draftCap","offseason","sticky"] },
  { rank: 31, name: "Braden Smith", pos: "PG", nbaTeam: "IND", drafted: true, draftPick: 38, preDraftPick: 45, offseasonComposite: -0.53, stickyScore: 0.36, compositeScore: -0.55, signalsUsed: ["preDraft","draftCap","offseason","sticky"] },
  { rank: 32, name: "Karim Lopez", pos: "SF/PF", nbaTeam: "MEM", drafted: true, draftPick: 21, preDraftPick: 25, offseasonComposite: -3.19, stickyScore: -2.88, compositeScore: -0.56, signalsUsed: ["preDraft","draftCap","offseason","sticky"] },
  { rank: 33, name: "Neoklis Avdalas", pos: "PG", nbaTeam: null, drafted: false, draftPick: null, preDraftPick: 34, offseasonComposite: null, stickyScore: null, compositeScore: -0.56, signalsUsed: ["preDraft","draftCap"] },
  { rank: 34, name: "Dame Sarr", pos: "SF", nbaTeam: null, drafted: false, draftPick: null, preDraftPick: 35, offseasonComposite: null, stickyScore: null, compositeScore: -0.59, signalsUsed: ["preDraft","draftCap"] },
  { rank: 35, name: "JT Toppin", pos: "PF", nbaTeam: null, drafted: false, draftPick: null, preDraftPick: 39, offseasonComposite: null, stickyScore: 0.62, compositeScore: -0.61, signalsUsed: ["preDraft","draftCap","sticky"] },
  { rank: 36, name: "Dash Daniels", pos: "SG", nbaTeam: null, drafted: false, draftPick: null, preDraftPick: 37, offseasonComposite: null, stickyScore: null, compositeScore: -0.65, signalsUsed: ["preDraft","draftCap"] },
  { rank: 37, name: "Dailyn Swain", pos: "SF", nbaTeam: "CHI", drafted: true, draftPick: 15, preDraftPick: 16, offseasonComposite: -2.92, stickyScore: -8.64, compositeScore: -0.66, signalsUsed: ["preDraft","draftCap","offseason","sticky"] },
  { rank: 38, name: "Alex Karaban", pos: "PF", nbaTeam: "SAS", drafted: true, draftPick: 29, preDraftPick: 44, offseasonComposite: -0.5, stickyScore: -4.84, compositeScore: -0.74, signalsUsed: ["preDraft","draftCap","offseason","sticky"] },
  { rank: 39, name: "Tahaad Pettiford", pos: "PG", nbaTeam: null, drafted: false, draftPick: null, preDraftPick: 40, offseasonComposite: null, stickyScore: null, compositeScore: -0.75, signalsUsed: ["preDraft","draftCap"] },
  { rank: 40, name: "Alex Condon", pos: "C", nbaTeam: null, drafted: false, draftPick: null, preDraftPick: 42, offseasonComposite: null, stickyScore: null, compositeScore: -0.81, signalsUsed: ["preDraft","draftCap"] },
  { rank: 41, name: "Miles Byrd", pos: "SF", nbaTeam: null, drafted: false, draftPick: null, preDraftPick: 43, offseasonComposite: null, stickyScore: null, compositeScore: -0.84, signalsUsed: ["preDraft","draftCap"] },
  { rank: 42, name: "Milos Uzan", pos: "PG", nbaTeam: null, drafted: false, draftPick: null, preDraftPick: 55, offseasonComposite: 0.5, stickyScore: 0.15, compositeScore: -0.86, signalsUsed: ["preDraft","draftCap","offseason","sticky"] },
  { rank: 43, name: "Andrej Stojakovic", pos: "SG", nbaTeam: null, drafted: false, draftPick: null, preDraftPick: 46, offseasonComposite: null, stickyScore: null, compositeScore: -0.94, signalsUsed: ["preDraft","draftCap"] },
  { rank: 44, name: "Isiah Evans", pos: "PG/SG", nbaTeam: null, drafted: false, draftPick: null, preDraftPick: 23, offseasonComposite: -2.47, stickyScore: -5.51, compositeScore: -0.96, signalsUsed: ["preDraft","draftCap","offseason","sticky"] },
  { rank: 45, name: "JoJo Tugler", pos: "PF", nbaTeam: null, drafted: false, draftPick: null, preDraftPick: 47, offseasonComposite: null, stickyScore: null, compositeScore: -0.97, signalsUsed: ["preDraft","draftCap"] },
  { rank: 46, name: "Kylan Boswell", pos: "PG", nbaTeam: null, drafted: false, draftPick: null, preDraftPick: 59, offseasonComposite: -1.3, stickyScore: 1.91, compositeScore: -0.98, signalsUsed: ["preDraft","draftCap","offseason","sticky"] },
  { rank: 47, name: "Boogie Fland", pos: "PG", nbaTeam: null, drafted: false, draftPick: null, preDraftPick: 48, offseasonComposite: null, stickyScore: null, compositeScore: -1, signalsUsed: ["preDraft","draftCap"] },
  { rank: 48, name: "Tomislav Ivisic", pos: "C", nbaTeam: null, drafted: false, draftPick: null, preDraftPick: 49, offseasonComposite: null, stickyScore: null, compositeScore: -1.03, signalsUsed: ["preDraft","draftCap"] },
  { rank: 49, name: "Ian Jackson", pos: "SG", nbaTeam: null, drafted: false, draftPick: null, preDraftPick: 50, offseasonComposite: null, stickyScore: null, compositeScore: -1.06, signalsUsed: ["preDraft","draftCap"] },
  { rank: 50, name: "Daniel Jacobsen", pos: "C", nbaTeam: null, drafted: false, draftPick: null, preDraftPick: 51, offseasonComposite: null, stickyScore: null, compositeScore: -1.09, signalsUsed: ["preDraft","draftCap"] },
  { rank: 51, name: "Adam Atamna", pos: "SG", nbaTeam: null, drafted: false, draftPick: null, preDraftPick: 52, offseasonComposite: null, stickyScore: null, compositeScore: -1.12, signalsUsed: ["preDraft","draftCap"] },
  { rank: 52, name: "David Mirkovic", pos: "PF", nbaTeam: null, drafted: false, draftPick: null, preDraftPick: 53, offseasonComposite: null, stickyScore: null, compositeScore: -1.15, signalsUsed: ["preDraft","draftCap"] },
  { rank: 53, name: "Johann Grünloh", pos: "SF", nbaTeam: null, drafted: false, draftPick: null, preDraftPick: 57, offseasonComposite: null, stickyScore: null, compositeScore: -1.28, signalsUsed: ["preDraft","draftCap"] },
  { rank: 54, name: "Eric Reibe", pos: "PF", nbaTeam: null, drafted: false, draftPick: null, preDraftPick: 58, offseasonComposite: null, stickyScore: null, compositeScore: -1.31, signalsUsed: ["preDraft","draftCap"] },
  { rank: 55, name: "Zvonimir Ivisic", pos: "C", nbaTeam: null, drafted: false, draftPick: null, preDraftPick: 60, offseasonComposite: null, stickyScore: null, compositeScore: -1.37, signalsUsed: ["preDraft","draftCap"] },
  { rank: 56, name: "Shon Abaev", pos: "C", nbaTeam: null, drafted: false, draftPick: null, preDraftPick: 62, offseasonComposite: null, stickyScore: null, compositeScore: -1.44, signalsUsed: ["preDraft","draftCap"] }
];
