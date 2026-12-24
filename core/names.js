// ============================================================
//  NAMEN — eine Regel für den ganzen Hub (Browser und Node), seit 24.12.2026
// ============================================================
//  Dieselbe Person steht in jeder Quelle etwas anders:
//    Luka Dončić / Luka Doncic · Nikola Đurišić / Durisic      Akzente, Sonderbuchstaben
//    Trey Murphy III / Trey Murphy · Kevin Porter Jr. / Jr / – Zusätze (Jr, Sr, II bis V)
//    P.J. / PJ · De'Aaron / De’Aaron / DeAaron                 Punkte, Apostrophe
//    Gilgeous-Alexander / Gilgeous Alexander                   Bindestrich
//    Alexandre / Alex · Cameron / Cam · Nicolas / Nic          Kurzformen (FIRST)
//  Was sich nicht allgemein lösen lässt (Bub Carrington = Carlton Carrington, Isiah = Isaiah
//  Evans), steht in der Alias-Liste je Sport: sports/nba/data/aliases.js, NAME_FIRST_ALIASES.
//
//  Bitte keine eigene Namensregel mehr in Seiten oder Skripte schreiben:
//    Basketball  Browser MFHFB.nba.key(name), Suchfelder MFHFB.nba.search(q)
//                Node    require('…/sports/nba/scripts/lib/names').keyOf(name)
//                Python  sports/nba/scripts/lib/names.py  key(name)
//    Football    MFHFB.nflNames.key(name) / .search(q), Node require('…/sports/nfl/names.js').key(name)
//  College und alte Draft-Jahrgänge ohne Kurzformen (base): Unter Tausenden Spielern gibt es echte Namensvetter
//  (Nic Anderson von Loyola und Nick Anderson von San Diego State, Michael und Mike Thomas).
//  Prüfung: node core/names-test.js
// ============================================================

(function (root, make) {
  if (typeof module === 'object' && module.exports) module.exports = make();
  else { root.MFHFB = root.MFHFB || {}; root.MFHFB.names = make(); }
})(typeof window !== 'undefined' ? window : globalThis, function () {
  const SPECIAL = { 'ı': 'i', 'ł': 'l', 'đ': 'd', 'ð': 'd', 'ø': 'o', 'ß': 'ss', 'æ': 'ae', 'œ': 'oe', 'þ': 'th' };
  // Klein, ohne Akzente, Punkte, Kommas und Apostrophe, Bindestrich = Leerzeichen („Dončić, Luka“ vorher selbst drehen)
  const fold = s => String(s == null ? '' : s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[ıłđðøßæœþ]/g, c => SPECIAL[c]).replace(/[.,'’‘ʼ`´]/g, '').replace(/[-‐‑–]/g, ' ').replace(/\s+/g, ' ').trim();
  // Zusätze weg, aber nie das erste Wort: „J.R. Smith“ bleibt „jr smith“
  const base = s => fold(s).replace(/ (jr|sr|ii|iii|iv)(?= |$)/g, '').replace(/ v$/, '');
  // Kurzformen und Verwechslungen, die in jeder Sportart dieselbe Person meinen
  const FIRST = {
    alexandre: 'alex', alexander: 'alex', benjamin: 'ben', cameron: 'cam', chigoziem: 'chig', christopher: 'chris', daniel: 'dan', gabriel: 'gabe',
    gregory: 'greg', herbert: 'herb', isiah: 'isaiah', jeffrey: 'jeff', jeffery: 'jeff', jonathon: 'jonathan', joseph: 'joe', joshua: 'josh',
    kenneth: 'ken', kenny: 'ken', matthew: 'matt', michael: 'mike', mitchell: 'mitch', nathan: 'nate', nathaniel: 'nate', nicolas: 'nic', nicholas: 'nic', nick: 'nic', patrick: 'pat',
    robert: 'rob', ronald: 'ron', samuel: 'sam', stephen: 'steph', terance: 'terrence', terence: 'terrence', terrance: 'terrence', timothy: 'tim',
    vincent: 'vince', william: 'will', zachary: 'zach', zack: 'zach',
  };
  const short = b => { const i = b.indexOf(' '), f = i > 0 ? FIRST[b.slice(0, i)] : null; return f ? f + b.slice(i) : b; };
  const plain = s => short(base(s));

  // key(name) mit Alias-Liste { andere Schreibweise: übliche Schreibweise }, beide Seiten dürfen beliebig geschrieben sein.
  // rule = base: ohne Kurzformen, für College
  function keyer(aliases, rule) {
    const of = rule || plain, A = new Map(), back = new Map(), memo = new Map();
    Object.entries(aliases || {}).forEach(([from, to]) => {
      const a = of(from), b = of(to);
      if (a !== b) { A.set(a, b); back.set(b, (back.get(b) || []).concat(a)); }
    });
    const key = raw => {
      if (!raw) return '';
      let k = memo.get(raw);
      if (k === undefined) { k = of(raw); for (let i = 0; i < 3 && A.has(k); i++) k = A.get(k); memo.set(raw, k); } // höchstens drei Schritte, falls ein Alias auf einen Alias zeigt
      return k;
    };
    key.also = k => back.get(k) || []; // andere Schreibweisen dieses Schlüssels, für Suchfelder
    return key;
  }

  // Suchfeld: const passt = search('doncic'); passt('Luka Dončić', 'LAL') → true, sobald EIN Text passt.
  // „porter jr“ findet „Kevin Porter“, „alexandre sarr“ findet „Alex Sarr“, „pj wash“ findet „P.J. Washington“,
  // „murphy trey“ findet „Trey Murphy III“. key: Schlüssel der Sportart, damit auch Aliase zählen.
  function search(q, key) {
    const K = key || plain, Q = fold(q), B = K(q), words = base(q).split(' ');
    if (!Q) return () => true;
    return (...texts) => texts.some(t => {
      const f = fold(t);
      if (!f) return false;
      if (f.includes(Q)) return true;
      const g = K(t), known = [g].concat(K.also ? K.also(g) : []);
      if (known.some(x => x.includes(B))) return true;
      const tok = `${f} ${known.join(' ')}`.split(' ');
      return words.every(w => tok.some(x => x.startsWith(w)) || (FIRST[w] && tok.includes(FIRST[w])));
    });
  }

  return { fold, base, plain, keyer, search, FIRST };
});
