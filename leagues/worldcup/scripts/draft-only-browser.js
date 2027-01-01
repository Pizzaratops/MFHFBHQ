// Draft Only: liest die offene Fantrax-Seite „Standings“ einer Liga (Ablauf: import-draft-only.js).
// Im Claude-Browser auf Beyaz' Rechner, dort ist er eingeloggt. Liest nur die sichtbare Tabelle,
// ruft keine Fantrax-Schnittstelle auf. Ergebnis je Liga eine Zeile, gesammelt in sessionStorage.doR:
//   Liga-ID|H oder R|Teams|Platz|Team|Teams auf diesem Platz|W-L-T|Win%|Rückstand bzw. Punkte|Erster|
//   H: Rückstand des 8. | Rückstand des 9. | leer      R: Punkte des Ersten | des Platzes darüber | darunter
//   |Zahl der Treffer auf eigene Teamnamen
(async () => {
  const MINE = ['hawkward', 'pizzaratops', 'p1zzaratops', 'steakosaurus', 'mfhfb', 'appreciate the do45s'];
  const id = location.pathname.split('/')[3], txt = e => e.textContent.trim();
  for (let i = 0; i < 40; i++) {
    const t = document.querySelector('ultimate-table'); // erste Tabelle = Gesamtstand
    const names = t ? [...t.querySelectorAll('aside td')] : [], rows = t ? [...t.querySelectorAll('section table tr')] : [];
    // erst lesen, wenn die Tabelle wirklich zu dieser Liga gehört
    if (names.length && names.length === rows.length && names[0].querySelector(`a[href*="${id}"]`)) {
      const head = [...[...t.querySelectorAll('header tr')].pop().querySelectorAll('th')].map(txt), h2h = head.includes('GB');
      const val = (j, n) => txt(rows[j].querySelectorAll('td')[head.indexOf(n)]);
      const R = names.map((c, j) => ({ rank: txt(c.querySelector('b')), name: txt(c.querySelector('a')), j }));
      const mine = R.filter(q => MINE.some(m => q.name.toLowerCase().includes(m)));
      if (!mine.length) return id + ' OHNE TEAM: ' + R.map(q => q.name).join(', ');
      const me = mine[0], at = j => (R[j] ? val(j, h2h ? 'GB' : 'Pts') : '');
      const line = [id, h2h ? 'H' : 'R', R.length, me.rank, me.name, R.filter(q => q.rank === me.rank).length,
        h2h ? ['W', 'L', 'T'].map(n => val(me.j, n)).join('-') : '', h2h ? val(me.j, 'Win%') : '', at(me.j), R[0].name,
        h2h ? at(7) : at(0), h2h ? at(8) : at(me.j - 1), h2h ? '' : at(me.j + 1), mine.length].join('|');
      const all = JSON.parse(sessionStorage.doR || '{}'); all[id] = line; sessionStorage.doR = JSON.stringify(all);
      return line;
    }
    await new Promise(s => setTimeout(s, 300));
  }
  return id + ' FEHLT';
})()
