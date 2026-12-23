// ============================================================
//  FIRST DOWN — „NFL aktuell“: Liga-Zahlen auf den Lernseiten (seit 23.12.2026)
// ============================================================
//  Zahlen: FD_NFL.liga und FD_NFL.best in data/nfl-week.js, gebaut von
//  sports/nfl/scripts/build-fd-profiles.js (in der Saison Montag bis Freitag).
//  Es veraltet also nichts, solange der Job läuft. Ohne Daten bleibt die Zeile weg.
//
//  FDLIGA.line(seite, FD_NFL) → { text, duel, asof } oder null. Ohne DOM, Anzeige in app.js.
//  Neue Zeile: hier eintragen, den Schlüssel in build-fd-profiles.js zählen (add, MIN).
// ============================================================
(function () {
  'use strict';
  const HOME = 'CHI', LOW = true; // Team, das immer dabeisteht · LOW: wenig ist vorne (Defense)
  const de = (v, n) => v.toFixed(n).replace('-', '−').replace('.', ',');
  const pct = v => `${Math.round(v * 100)}\u00a0%`, pct1 = v => `${de(v * 100, 1)}\u00a0%`, zero = v => de(v, 0), one = v => de(v, 1), epa = v => { const t = de(Math.abs(v), 2); return t === '0,00' ? t : (v > 0 ? '+' : '−') + t; };
  const count = v => (v % 1 ? one(v) : String(v)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');

  // Seite: [Satzanfang, Schlüssel, Anzeige, LOW?]
  const LINES = {
    'o-start': ['Bei {1st & 10} laufen am öftesten', 'run10', pct],
    'o-run': ['Am meisten Rushing Yards pro Spiel', 'rushYds', zero],
    'o-run-iz': ['Am öftesten durch die Mitte laufen', 'inside', pct],
    'o-run-oz': ['Am öftesten nach außen laufen', 'outside', pct],
    'o-run-toss': ['Am meisten Yards pro Run außen um die Line herum', 'wide', one],
    'o-run-power': ['Bei 3rd und 4th & 1 bis 2 schaffen es per Run am öftesten', 'short', pct],
    'o-run-iso': ['Mit zwei Mann im Backfield spielen am öftesten', 'back2', pct],
    'o-run-draw': ['Bei 3rd & 7 oder mehr laufen trotzdem am öftesten', 'run7', pct],
    'o-pass': ['Beste Pass-Offense ({EPA} pro {Dropback})', 'passO', epa],
    'o-concepts': ['Am öftesten gleich zum ersten {Read} werfen', 'read1', pct],
    'o-pass-quick': ['Am öftesten kurz werfen (bis 7 Yards, ohne Screens)', 'quick', pct],
    'o-pass-stick': ['Bei 3rd & 4 bis 6 schaffen es am öftesten', 'third46', pct],
    'o-pass-mid': ['Am öftesten mittellang werfen (10 bis 19 Yards)', 'inter', pct],
    'o-pass-mesh': ['Am meisten Yards nach dem Fang (pro Catch)', 'yac', one],
    'o-pass-deep': ['Am öftesten tief werfen (ab 20 Yards)', 'deep', pct],
    'o-pass-verts': ['Am meisten Pässe mit 20+ Yards Raumgewinn (pro Spiel)', 'big', one],
    'o-pass-screen': ['Am öftesten Screens werfen', 'screen', pct],
    'o-pass-pa': ['Am öftesten Play-Action spielen', 'pa', pct],
    'o-pass-pa13': ['Am meisten aus Play-Action holen ({EPA} pro {Dropback})', 'paEpa', epa],
    'o-forms': ['Am öftesten steht der QB {Under Center} bei', 'under', pct],
    'd-start': ['Bei {Third Down} lassen am wenigsten zu', 'third', pct, LOW],
    'd-box': ['Am öftesten 8+ in der {Box} (1st und 2nd Down)', 'box8', pct],
    'd-coverage': ['Beste Pass Defense ({EPA} pro {Dropback}, Minus ist gut)', 'passD', epa, LOW],
    'd-press': ['Gegen sie kommen am wenigsten Pässe an', 'compD', pct, LOW],
    'd-zone': ['Am meisten {Interception|Interceptions}', 'int', zero],
    'd-c3': ['Am wenigsten Pässe mit 20+ Yards Raumgewinn lassen zu (pro Spiel)', 'bigD', one, LOW],
    'd-c4': ['Tiefe Würfe (ab 20 Yards) kommen am seltensten an gegen', 'deepD', pct, LOW],
    'd-disguise': ['Das Gegenmittel heißt {Motion}. Am öftesten nutzen es', 'motion', pct],
    'd-pressure': ['Am öftesten zum {Sack} kommen (pro {Dropback})', 'sack', pct1],
    'd-four': ['Mit höchstens vier {Pass Rusher|Pass Rushern} kommen am öftesten zum {Sack}', 'four', pct1],
    'd-blitz': ['Am öftesten blitzen', 'blitz', pct],
    'd-c0': ['Am öftesten sechs oder mehr Mann schicken', 'six', pct],
    'd-fire': ['Beim {Blitz} lassen am wenigsten zu ({EPA} pro {Dropback})', 'blitzEpa', epa, LOW],
  };
  // Seiten mit Spielern: [Name, Schlüssel in FD_NFL.best]
  const STARS = {
    'o-positions': [['Passing Yards', 'pass'], ['Rushing Yards', 'rush'], ['Receiving Yards', 'rec']],
    'd-positions': [['{Sack|Sacks}', 'sacks'], ['{Interception|Interceptions}', 'ints'], ['{Passes Defended}', 'pd']],
    'd-man': [['{Passes Defended}', 'pd']],
  };

  function line(id, N) {
    if (!N || !N.teams || !N.liga || !N.best) return null;
    const nick = k => N.teams[k].nick, b = s => `<b>${s}</b>`, asof = N.asof.split('-').reverse().join('.');
    const game = (N.games || []).find(g => g.away === HOME || g.home === HOME), duo = game ? [game.away, game.home] : [HOME]; // Bye oder Saison vorbei: nur die Bears
    const versus = list => list.length > 1 ? `Diese Woche: ${list.join(' gegen ')}` : list.join('');
    if (LINES[id]) {
      const [start, key, show, low] = LINES[id], s = N.liga[key]; if (!s) return null;
      const order = Object.keys(s.v).sort((x, y) => low ? s.v[x] - s.v[y] : s.v[y] - s.v[x]);
      if (order.length < 24) return null; // Saisonbeginn: noch zu wenig Spielzüge
      return {
        asof, text: `${start}: ${order.slice(0, 3).map(k => `${b(nick(k))} ${show(s.v[k])}`).join(', ')}. Ligaschnitt ${show(s.avg)}.`,
        duel: versus(duo.filter(k => s.v[k] != null).map(k => `${b(nick(k))} ${show(s.v[k])} (Platz\u00a0${order.indexOf(k) + 1})`)),
      };
    }
    const cats = STARS[id]; if (!cats || cats.some(c => !N.best[c[1]] || !N.best[c[1]].top.length)) return null;
    const nb = s => s.replace(' ', '\u00a0'), man = t => `${b(nb(t[0]))} (${nick(t[1])})`, own = (k, key) => { const e = N.best[key].v[k]; return e ? `${e[0].slice(0, 2).map(nb).join(' und ')}\u00a0${count(e[1])}` : ''; };
    if (cats.length === 1) {
      const key = cats[0][1];
      return { asof, text: `Am meisten ${cats[0][0]}: ${N.best[key].top.slice(0, 3).map(t => `${man(t)} ${count(t[2])}`).join(', ')}.`, duel: versus(duo.filter(k => N.best[key].v[k]).map(k => `${b(nick(k))} mit ${own(k, key)}`)) };
    }
    return {
      asof, text: `Vorne in der Liga: ${cats.map(([name, key]) => { const top = N.best[key].top, tie = top.filter(t => t[2] === top[0][2]); return `${name} ${tie.slice(0, 2).map(man).join(' und ')} ${count(top[0][2])}`; }).join(', ')}.`,
      duel: `${b(nick(HOME))}: ${cats.map(c => own(HOME, c[1])).filter(Boolean).join(', ')}`,
    };
  }
  window.FDLIGA = { LINES, STARS, line };
})();
