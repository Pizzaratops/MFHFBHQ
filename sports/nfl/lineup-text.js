// ============================================================
//  Aufstellungs-Check in Worten (Browser + Node)
// ============================================================
//  Eine Stelle für Mail (automation/aufstellung-mail.js) und Karte (tools/nfl-lineup.js),
//  damit beide dasselbe sagen.
//    when(zeit, bis)   „So 19:00 Uhr“ · nachts „in der Nacht zu Fr, 02:15 Uhr“ (bis = „in die Nacht …“)
//    limit(fall)       „Kickoff So 19:00 Uhr“ bzw. „bis So 19:00 Uhr“ (leerer Platz, Bye)
//    byLimit(fälle)    nach Frist gebündelt: [[„bis So 19:00 Uhr“, [fälle]], …]
//    fault(fall)       „Chuba Hubbard trotz Out gestartet“, Grund für eine Verwarnung
//    clock(zeit)       Berliner Zeit: { wd: 'Do', t: '18:30', h: 18 }
// ============================================================

(function (factory) {
  const api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else { window.MFHFB = window.MFHFB || {}; MFHFB.lineupText = api; }
})(function () {
  const clock = d => { const p = Object.fromEntries(new Intl.DateTimeFormat('de-DE', { timeZone: 'Europe/Berlin', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date(d)).map(x => [x.type, x.value])); return { wd: p.weekday.replace('.', ''), t: `${p.hour}:${p.minute}`, h: Number(p.hour) }; };
  const when = (d, bis) => { const p = clock(d); return p.h < 6 ? `${bis ? 'in die' : 'in der'} Nacht zu ${p.wd}, ${p.t} Uhr` : `${p.wd} ${p.t} Uhr`; };
  const limit = x => (x.kickoff ? `Kickoff ${when(x.frist)}` : `bis ${when(x.frist, true)}`);
  const byLimit = l => { const m = new Map(); l.forEach(x => { const k = limit(x); m.set(k, (m.get(k) || []).concat(x)); }); return [...m]; };
  const HOW = { IR: 'von der IR', PUP: 'von der PUP-Liste', SUSP: 'trotz Sperre', SUSPENSION: 'trotz Sperre' };
  const fault = x => (x.type === 'leer' || !x.player ? x.text.replace(' ist leer', ' leer') : `${x.player} ${x.type === 'bye' ? 'mit Bye' : x.type === 'frei' ? 'ohne NFL-Team' : HOW[x.status] || 'trotz Out'} gestartet`);
  return { when, limit, byLimit, fault, clock };
});
