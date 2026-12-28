// ============================================================
//  MFHFB HQ — Menü: welche Seite steht wo? (24.12.2026)
// ============================================================
//  Einzige Stelle für Gruppen, Reihenfolge und den einen Satz je Seite. Daraus entstehen die
//  Seitenleiste, die Leiste am Handy und „☰ Alle Seiten“ (tools/seiten.js), für alle Ligen gleich.
//  Grundsatz: oben steht, was man jede Woche braucht. Neulinge sollen damit auskommen.
//
//  Neue Seite: eine Zeile in der passenden Gruppe.
//    ['id', 'Was findet man hier?']
//    ['nfl:id', …] ['cbb:id', …] ['tthq:id', …]   gilt nur für diesen Sport oder diese Liga
//                                                 (Liga geht vor Sport, Sport vor blanker id)
//    ['id', '…', ['06-01', '10-20']]              in dieser Zeit (MM-TT) ganz oben in der Gruppe,
//                                                 sonst an ihrem Platz (z. B. im Archiv)
//    'Für Tüftler'                                Text ohne Klammer = Zwischenzeile, darunter Spezielleres
//  Ohne Zeile steht die Seite trotzdem im Menü: in der Gruppe aus ihrem `section`, nach den Grundlagen.
//  Seiten-IDs und Adressen ändern sich dadurch nie, alte Links bleiben gültig.
// ============================================================

window.MFHFB = window.MFHFB || {};

MFHFB.menu = (function () {
  const TUEFTLER = 'Für Tüftler';

  const GROUPS = [
    { key: 'home', label: 'Übersicht', icon: '🏠', pages: [
      ['nfl:home', 'Die Woche auf einen Blick: Ergebnisse, nächste Gegner, Aufstellungs-Check'],
      ['nfl32:home', 'Alle 32 NFL-Teams als Fantasy-Teams, die Woche auf einen Blick'],
      ['nba30:home', 'Alle 30 NBA-Teams als Fantasy-Teams, die Woche auf einen Blick'],
      ['home', 'Die Woche auf einen Blick: Matchups, Ranking, beste Spieler'],
      ['ptshome', 'Die Woche auf einen Blick: Matchups live, Tabelle, beste Spieler'],
      ['usmlive', 'Rang, Punkte und Kader nach dem letzten Spieltag'],
      ['usmplan', 'Welche Trades als Nächstes anstehen, und warum'],
      ['usmperfect', 'So hätte die perfekte Saison bis heute ausgesehen'],
      ['schedule', 'Alle Spiele der Woche'],
    ] },
    { key: 'standings', label: 'Standings', icon: '📈', pages: [
      ['nfl:standings', 'Tabelle mit Bilanz, Punkten und Playoff-Linie'],
      ['cbb:standings', 'Die Tabelle mit Playoff-Linie'],
      ['standings', 'Die Tabelle, auch für frühere Saisons'],
      ['ptsstand', 'Die Tabelle, und wer bisher Glück oder Pech hatte'],
      ['wctable', 'Die Tabelle mit Playoff-Linie'],
      ['n32table', 'Rangliste: jedes Team jede Woche gegen alle anderen'],
      ['scenarios', 'Wer kommt in die Playoffs, und wer trifft dort auf wen?'],
      ['n32sched', 'Was wäre, wenn Fantasy-Punkte die echten Spiele entscheiden würden?'],
      ['nfl:rolling', 'Wer ist gerade in Form? Schnitt der letzten drei Wochen'],
      ['ptsrolling', 'Der Tabellenplatz jedes Teams, Woche für Woche'],
      ['n32rolling', 'Der Platz jedes Teams, Woche für Woche'],
      ['weekly', 'Alle Teams einer Woche, nach Punkten sortiert'],
      ['wcdraftonly', 'Die Draft-Only-Ligen auf Fantrax mit aktuellem Platz'],
    ] },
    { key: 'matchups', label: 'Matchups', icon: '⚔️', pages: [
      ['matchups', 'Wer spielt gegen wen? Mit Aufstellungen und Siegchance'],
      ['ptsmatch', 'Wer spielt gegen wen, und wer liegt vorn?'],
      ['planner', 'Dein Gegner der Woche: Wo gewinnst du, wo wird es eng?'],
      ['cbbplaner', 'Deine zwei Gegner der Woche: Wo gewinnst du, wo wird es eng?'],
      ['ptsplanner', 'Die beste Aufstellung für jeden Tag'],
      ['cbblineup', 'Die besten 20 Spieler für diese Woche'],
      ['cbbschedule', 'Alle Paarungen der Saison'],
      ['wcplan', 'Deine Siegchance je Woche, und wen du wann holen solltest'],
      ['wcschedule', 'Alle Paarungen der Saison'],
      ['n32week', 'Punkte und Aufstellungen jeder Woche'],
    ] },
    { key: 'teams', label: 'Teams', icon: '👥', pages: [
      ['usmteam', 'Dein Kader, dein Budget und mögliche Trades'],
      ['clubs', 'Alle Teams mit Bilanz und den Gegnern dieser Woche'],
      ['nfl:teams', 'Alle Kader mit Spielerwerten und Picks'],
      ['cbb:teams', 'Jeder Kader im Detail, mit Werten und Rängen'],
      ['teams', 'Alle Kader mit Bilanz und Projektionen'],
      ['ptsteams', 'Alle Kader, und wer gerade am stärksten ist'],
      ['n32team', 'Ein Team im Detail: Stärken, Ergebnisse, Aufstellungen'],
      ['kadercheck', 'Wo steht jedes Team, und welche Position fehlt?'],
      ['teamaverages', 'Welcher Kader ist auf lange Sicht am meisten wert?'],
      ['analytics', 'Stärken und Schwächen jedes Teams, Kategorie für Kategorie'],
      ['powerscore', 'Der Rang jedes Teams in allen neun Kategorien'],
      ['ptstx', 'Wer hat wen geholt, wen abgegeben?'],
      ['n32compare', 'Zwei Teams direkt nebeneinander'],
      ['n32pos', 'Welches Team ist auf welcher Position stark?'],
    ] },
    { key: 'players', label: 'Spieler & Waiver', icon: '🏃', pages: [
      ['nfl:players', 'Punkte und Projektionen aller Spieler'],
      ['players', 'Rangliste aller Spieler über die neun Kategorien'],
      ['ptsplayers', 'Rangliste aller Spieler nach Fantasy-Punkten'],
      ['usmsalary', 'Alle Gehälter, und wer beim nächsten Update steigt oder fällt'],
      ['waiver', 'Wer ist frei, und wer hilft deinem Team?'],
      ['ptswaiver', 'Wer ist frei, und wer hilft dir an welchem Tag?'],
      ['dynastyboard', 'Rangliste aller Spieler nach langfristigem Wert'],
      ['dynrank', 'Rangliste aller Spieler nach langfristigem Wert'],
      ['cbbdyn', 'Rangliste nach Wert über die restlichen College-Jahre'],
      ['projections', 'Was ist von jedem Spieler bis Saisonende zu erwarten?'],
      ['cbbproj', 'Was ist von jedem Spieler bis Saisonende zu erwarten?'],
      ['livescores', 'Wer hat zuletzt geliefert? Alle Boxscores des Spieltags'],
      TUEFTLER,
      ['opportunity', 'Wer bekommt mehr Einsatz, wenn andere ausfallen?'],
      ['insights', 'Wer bekommt mehr Minuten, wenn andere ausfallen?'],
      ['playerdna', 'Der Spielstil in Zahlen, mit ähnlichen Spielern zum Vergleich'],
      ['dynrolling', 'Wie hat sich der Wert eines Spielers über die Jahre verändert?'],
      ['rolling', 'Der Rang jedes Spielers, Monat für Monat'],
      ['catweb', 'Die Stärken eines Spielers als Netz, auch im Vergleich'],
      ['cbbradar', 'Die Stärken eines Spielers als Netz, auch im Vergleich'],
      ['cbb:collegescouting', 'Wer hat das Zeug für den NBA-Draft?'],
      'Archiv',
      ['preseason', 'Wer in den Testspielen aufgefallen ist', ['09-25', '10-20']],
    ] },
    { key: 'trade', label: 'Trades', icon: '⚖️', pages: [
      ['trade', 'Ist der Trade fair? Spieler und Picks gegenüberstellen'],
      ['ptstrade', 'Wie viele Punkte pro Tag bringt der Trade?'],
      ['cbbtrade', 'Ist der Trade fair? Für diese Saison und auf lange Sicht'],
      ['tradefinder', 'Sucht faire Trades mit den anderen Teams'],
      ['tradehistory', 'Alle bisherigen Trades der Liga'],
    ] },
    { key: 'draft', label: 'Draft & Picks', icon: '📋', cbb: { label: 'NIL-Auktion', icon: '💰' }, pages: [
      ['usmdraft', 'Welche Spieler bringen am meisten fürs Geld?'],
      ['nil', 'Alle Spieler der Auktion mit geschätztem Preis'],
      ['auctionsigned', 'Wer hat wen für wie viel bekommen?'],
      ['auctionledger', 'Welches Team hat am besten eingekauft?'],
      ['auctionhelp', 'Die Regeln der Auktion, und wie die Werte entstehen'],
      ['nil2025', 'So hat die Liga im Jahr davor geboten'],
      ['draftboard', 'Der letzte Draft, Pick für Pick'],
      ['picks', 'Wer hat welche Picks, und wie viele Keeper sind erlaubt?'],
      ['draftresults', 'Der letzte Draft, Pick für Pick'],
      ['auction', 'Hilft beim Auction Draft: Budgets, Gebote, freie Spieler', ['09-15', '10-20']],
      ['keepers', 'Wen hat welches Team behalten, und in welcher Runde?'],
      ['futurepicks', 'Wer besitzt welche Picks der nächsten Jahre?'],
      ['collegescouting', 'Die Talente für die nächsten Drafts'],
      ['prospects', 'Steckbriefe der Talente mit Scouting-Berichten'],
      'Während der Auktion',
      ['bids', 'Alle laufenden Gebote, stündlich neu'],
      ['auctionplan', 'Wen willst du holen, und was darf er kosten?'],
      ['auctionteams', 'Wer hat noch wie viel Geld übrig?'],
      'Archiv',
      ['livedraft', 'Der Draft der Liga, Pick für Pick', ['06-01', '10-20']],
      ['bigboard', 'Die Top 30 des letzten Draft-Jahrgangs'],
      ['lottery', 'Wie die NBA-Lottery die Picks der Liga bestimmt hat'],
    ] },
    { key: 'nfl', label: 'NFL', icon: '🏈', pages: [
      ['nflteams', 'Alle 32 Teams mit Bilanz und Fantasy-Spielern'],
      ['nflrankings', 'Wie stark sind die NFL-Teams wirklich?'],
      ['nflmatchup', 'Welche Offense hat diese Woche leichtes Spiel?'],
      ['pickem', 'Siegchancen für jedes NFL-Spiel der Woche'],
    ] },
    { key: 'nba', label: 'NBA', icon: '🏀', pages: [
      ['nbateams', 'Wie stark sind die NBA-Teams, und wer spielt dort?'],
      ['cbbschulen', 'Tempo, Spielstil und Coach jeder Schule'],
    ] },
    { key: 'league', label: 'Liga', icon: '📜', pages: [
      ['erklaerung', 'So läuft die Liga: Regelwerk, Aushänge, Einstellungen'],
      ['dues', 'Wer hat für welche Saison bezahlt?'],
      ['nbadues', 'Wer hat für diese Saison bezahlt?'],
      ['leaguehistory', 'Season Wrapped, Champions, Rekorde und ewige Tabelle'],
      ['archive', 'Wer stand in den früheren Saisons wo?'],
      ['usmimport', 'Gehälter von basketball.de übernehmen'],
      'Privat',
      ['statusreport', 'Eigene Teams in allen Ligen, nur mit Passwort'],
    ] },
  ];
  const ALT = { dynasty: 'players', extra: 'league' }; // Gruppen, die es bis zum 24.12.2026 gab

  // Erste Schritte auf „☰ Alle Seiten“: Frage → erste Seite aus der Liste, die es in der Liga gibt
  const START = [
    ['Wie läuft die Liga?', 'erklaerung'],
    ['Wer steht in meinem Kader?', 'teams', 'ptsteams'],
    ['Gegen wen spiele ich?', 'matchups', 'ptsmatch', 'planner', 'cbbplaner', 'wcschedule'],
    ['Wen stelle ich auf?', 'ptsplanner', 'cbblineup'],
    ['Wo stehe ich?', 'standings', 'ptsstand', 'wctable'],
    ['Wen kann ich holen?', 'waiver', 'ptswaiver'],
    ['Ist dieser Trade fair?', 'trade', 'ptstrade', 'cbbtrade'],
    ['Wer hat zuletzt geliefert?', 'livescores'],
  ];

  // id (mit Vorsatz) → Platz im Menü
  const PLACE = new Map();
  GROUPS.forEach(g => {
    let part = '';
    g.pages.forEach((x, i) => {
      if (typeof x === 'string') { part = x; return; }
      if (PLACE.has(x[0])) console.warn(`Menü: ${x[0]} steht doppelt in core/menu.js`);
      PLACE.set(x[0], { group: g.key, rank: i, part, info: x[1], season: x[2] || null });
    });
  });

  const mmdd = d => `${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const inSeason = (s, now) => { const t = mmdd(now); return s[0] <= s[1] ? t >= s[0] && t <= s[1] : t >= s[0] || t <= s[1]; };

  function place(league, page, now) {
    const at = PLACE.get(`${league.key}:${page.id}`) || PLACE.get(`${league.sport}:${page.id}`) || PLACE.get(page.id);
    if (!at) return { group: ALT[page.section] || page.section, rank: 900, part: '', info: '' };
    return at.season && inSeason(at.season, now || new Date()) ? { ...at, rank: -1, part: '' } : at;
  }

  // Seiten einer Liga → Gruppen in Menü-Reihenfolge. Jede Seite bekommt part (Zwischenzeile) und info (Satz) dazu.
  function groups(league, pages, now) {
    const placed = pages.map(p => ({ p, at: place(league, p, now) }));
    return GROUPS.map(({ key, label, icon, [league.key]: own }) => {
      const mine = placed.filter(x => x.at.group === key), small = mine.length < 5, basics = mine.some(x => !x.at.part);
      const out = mine.map(({ p, at }) => ({ ...p, info: at.info, rank: at.rank, part: !basics || (small && at.part === TUEFTLER) ? '' : at.part }))
        .sort((a, b) => !!a.part - !!b.part || a.rank - b.rank);
      return { key, label, icon, ...own, pages: out };
    }).filter(g => g.pages.length);
  }

  function start(pages) {
    const out = START.map(([ask, ...ids]) => { const id = ids.find(i => pages.some(p => p.id === i)); return id ? { ask, page: pages.find(p => p.id === id) } : null; }).filter(Boolean);
    return out.length >= 4 ? out.slice(0, 6) : []; // kleine Übersichts-Ligen (NFL 32, US-Manager) brauchen das nicht
  }

  return { groups, start, place, GROUPS };
})();
