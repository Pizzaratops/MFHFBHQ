// ============================================================
//  Aufstellungs-Check in Worten (Browser + Node)
// ============================================================
//  Eine Stelle für Mail (automation/aufstellung.js) und Karte (tools/nfl-lineup.js),
//  damit beide dasselbe sagen.
//    when(zeit, bis)   „So 19:00 Uhr“ · nachts „in der Nacht zu Fr, 02:15 Uhr“ (bis = „in die Nacht …“)
//    limit(fall)       „Kickoff So 19:00 Uhr“ bzw. „bis So 19:00 Uhr“ (leerer Platz, Bye)
//    chat(check, fälle, teamname, autoSub) → fertiger Text für WhatsApp oder den Sleeper-Chat
//    subs(fälle, liga)  true, wenn ein Auto-Sub den Fall schon lösen könnte (Liga mit autoSub, Spieler Out)
//    fault(fall)       „Chuba Hubbard trotz Out gestartet“, Grund für eine Verwarnung
//    whatsapp(text)    Link, der WhatsApp mit diesem Text öffnet (Gruppe wählt man dort)
// ============================================================

(function (factory) {
  const api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else { window.MFHFB = window.MFHFB || {}; MFHFB.lineupText = api; }
})(function () {
  const parts = d => { const p = Object.fromEntries(new Intl.DateTimeFormat('de-DE', { timeZone: 'Europe/Berlin', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date(d)).map(x => [x.type, x.value])); return { wd: p.weekday.replace('.', ''), t: `${p.hour}:${p.minute}`, h: Number(p.hour) }; };
  const when = (d, bis) => { const p = parts(d); return p.h < 6 ? `${bis ? 'in die' : 'in der'} Nacht zu ${p.wd}, ${p.t} Uhr` : `${p.wd} ${p.t} Uhr`; };
  const limit = x => (x.kickoff ? `Kickoff ${when(x.frist)}` : `bis ${when(x.frist, true)}`);
  // Fälle eines Teams nach Frist gebündelt: [[„bis So 19:00 Uhr“, [fälle]], …]
  const byLimit = l => { const m = new Map(); l.forEach(x => { const k = limit(x); m.set(k, (m.get(k) || []).concat(x)); }); return [...m]; };
  const teams = l => [...new Set(l.map(x => x.team))];
  const subs = (l, L) => !!(L && L.autoSub) && l.some(x => x.type === 'out');
  const chat = (S, l, name, autoSub) => [
    `⏰ Lineup-Check Woche ${S.week}${S.round ? ` (${S.round})` : ''}`,
    ...teams(l).map(id => `${name(id)}: ${byLimit(l.filter(x => x.team === id)).map(([k, g]) => `${g.map(x => x.text).join(', ')} (${k})`).join(' · ')}`),
    autoSub ? 'Bitte noch wechseln oder einen Auto-Sub setzen. Habt ihr schon einen gesetzt, passt alles. Geht beides nicht, schreibt es vor dem Kickoff kurz hier rein.'
      : 'Bitte noch wechseln. Wenn das nicht geht, schreibt es vor dem Kickoff kurz hier rein.',
  ].join('\n');
  // Begründung für eine Verwarnung: „Chuba Hubbard trotz Out gestartet“
  const HOW = { IR: 'von der IR', PUP: 'von der PUP-Liste', SUSP: 'trotz Sperre', SUSPENSION: 'trotz Sperre' };
  const fault = x => (x.type === 'leer' || !x.player ? x.text.replace(' ist leer', ' leer') : `${x.player} ${x.type === 'bye' ? 'mit Bye' : x.type === 'frei' ? 'ohne NFL-Team' : HOW[x.status] || 'trotz Out'} gestartet`);
  // Für Links in Markdown: auch Klammern und Apostroph kodieren, sonst bricht der Link daran ab
  const enc = s => encodeURIComponent(s).replace(/[()'!*]/g, c => '%' + c.charCodeAt(0).toString(16).toUpperCase());
  const whatsapp = s => `https://wa.me/?text=${enc(s)}`;
  return { when, limit, byLimit, teams, subs, chat, fault, enc, whatsapp, hour: d => parts(d).h };
});
