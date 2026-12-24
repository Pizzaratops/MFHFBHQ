// ============================================================
//  EINTRÄGE — was der Commish am Handy einträgt (23.12.2026)
// ============================================================
//  Alles, was ESPN und Sleeper nicht wissen: Beiträge, Foodball-Trades mit
//  Picks (und in der Offseason auch mit Spielern), Verwarnungen, Aushänge und
//  Nachträge zum Regelwerk.
//
//  Weg eines Eintrags:
//    Formular im Hub (core/entries-form.js) → vorausgefülltes GitHub-Issue
//    → Workflow eintragen.yml (automation/eintragen.js) prüft und schreibt
//    → leagues/<liga>/data/entries.js → apply() hier mischt es beim Laden in
//    die Daten (core/data.js). Die Seiten merken davon nichts.
//
//  Die von Hand gepflegten Dateien (league-dues.js, trades.js, teamNotes …)
//  bleiben die Grundlage, Einträge kommen oben drauf. Zurücknehmen = Eintrag
//  löschen, der alte Stand ist sofort wieder da.
//
//  Dieselbe Datei läuft im Browser (MFHFB.entries) und in Node (require), damit
//  Formular und Workflow nach denselben Regeln prüfen.
//
//  Ein Eintrag: { nr: Issue-Nummer (von Claude eingetragen: Zeitstempel), at: ISO, id: zufällig, art, … }
//    beitrag     paid: [[teamId, jahr]], open: [[teamId, jahr]]
//    trade       date, sides: [{ team, players: [name], picks: [[jahr, runde, vonTeamId]] } ×2], note
//    verwarnung  team, season, week, no (wievielter Verstoß), text
//    ausnahme    team, season, week, text: mit dem Commish abgesprochen, der
//                Aufstellungs-Check (automation/aufstellung.js) warnt nicht mehr
//    aushang     title, text, until (optional)
//    regel       section („5“ oder „Anhang A“), text
//    zurueck     ref: Nummer des Eintrags, der weg soll (wird nicht gespeichert)
//  Welche Arten eine Liga hat: league.entries in js/leagues.js.
// ============================================================

(function (factory) {
  const api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else { window.MFHFB = window.MFHFB || {}; MFHFB.entries = Object.assign(MFHFB.entries || {}, api); }
})(function () {
  const ROUNDS = ['1st', '2nd', '3rd', '4th', '5th', '6th', '7th', '8th'];
  const KINDS = {
    beitrag: { icon: '💰', label: 'Beitrag', page: 'dues', files: ['?league-dues'] },
    trade: { icon: '🔄', label: 'Trade', page: 'tradehistory', files: ['?trades', '?trades-auto', '?draft', 'rosters-live', '?league-dues'] },
    verwarnung: { icon: '⚠️', label: 'Verwarnung', page: 'erklaerung', files: [] },
    ausnahme: { icon: '🤝', label: 'Ausnahme', page: 'home', files: [] },
    aushang: { icon: '📌', label: 'Aushang', page: 'erklaerung', files: [] },
    regel: { icon: '📕', label: 'Regel', page: 'erklaerung', files: ['?rulebook'] },
  };
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const key = (typeof window !== 'undefined' && window.MFHFB ? window.MFHFB.names : require('./names.js')).plain; // „Kenneth Walker III“ = „Ken Walker“
  const day = iso => String(iso || '').slice(0, 10).split('-').reverse().join('.');
  const today = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Berlin' }).format(new Date());
  const sectionKey = title => (String(title).match(/^(\d+|Anhang [A-Z])/) || [])[1] || String(title);
  // Text aus dem Formular → Absätze und Listen, alles andere bleibt reiner Text
  const html = text => String(text).split(/\n{2,}/).map(b => {
    const l = b.split('\n').filter(x => x.trim());
    return l.length && l.every(x => /^\s*[-•]\s+/.test(x)) ? `<ul>${l.map(x => `<li>${esc(x.replace(/^\s*[-•]\s+/, ''))}</li>`).join('')}</ul>` : `<p>${l.map(esc).join('<br>')}</p>`;
  }).join('');
  const teamOf = (data, id) => (data.LEAGUE_TEAMS || []).find(t => t.id === id) || null;
  const nameOf = (data, id) => (teamOf(data, id) || {}).name || id;
  const pickText = (data, giver, [y, r, from]) => `${y} ${ROUNDS[r - 1]}${from !== giver ? ` (via ${nameOf(data, from)})` : ''}`;
  const paidIn = (data, id, y) => (data.LEAGUE_DUES_PAID || []).some(d => [id, nameOf(data, id)].includes(d.team) && d.year === y);
  // Wem gehört ein Pick gerade? (Team-Name; ohne Trade dem Ursprungsteam)
  const pickOwner = (data, y, r, from) => (((data.FUTURE_PICKS || {})[y] || []).find(p => p.round === ROUNDS[r - 1] && p.from === nameOf(data, from)) || { owner: nameOf(data, from) }).owner;

  // ---------- Einträge in die Daten mischen ----------
  const FN = {
    beitrag(o, x) {
      if (!o.LEAGUE_DUES_PAID) return;
      let l = o.LEAGUE_DUES_PAID;
      (x.open || []).forEach(([id, y]) => { l = l.filter(d => !([id, nameOf(o, id)].includes(d.team) && d.year === y)); });
      (x.paid || []).forEach(([id, y]) => { if (!l.some(d => [id, nameOf(o, id)].includes(d.team) && d.year === y)) l = l.concat({ team: id, year: y }); });
      o.LEAGUE_DUES_PAID = l;
    },
    trade(o, x) {
      const [a, b] = x.sides;
      if (o.FUTURE_PICKS) {
        const F = {}; Object.entries(o.FUTURE_PICKS).forEach(([y, l]) => { F[y] = l.slice(); });
        [[a, b], [b, a]].forEach(([s, to]) => (s.picks || []).forEach(([y, r, from]) => {
          const round = ROUNDS[r - 1], f = nameOf(o, from), owner = nameOf(o, to.team);
          F[y] = (F[y] || []).filter(p => !(p.round === round && p.from === f));
          if (owner !== f) F[y].push({ round, from: f, owner });
        }));
        o.FUTURE_PICKS = F;
      }
      if (o.TRADES) {
        const gives = s => (s.players || []).concat((s.picks || []).map(p => pickText(o, s.team, p)));
        o.TRADES = o.TRADES.concat({ date: x.date, teamA: nameOf(o, a.team), teamAGives: gives(a), teamB: nameOf(o, b.team), teamBGives: gives(b), ...(x.note ? { note: x.note } : {}), ...(x.until ? { until: x.until } : {}) });
      }
      // Offseason: ESPN sperrt Trades, der Kader dort ändert sich erst zur neuen Saison. Bis dahin
      // zieht der Spieler hier um. Steht er in ESPN schon beim neuen Team, passiert nichts.
      if (o.ROSTERS_LIVE && x.until && today() < x.until) {
        const R = { ...o.ROSTERS_LIVE };
        [[a, b], [b, a]].forEach(([s, to]) => (s.players || []).forEach(n => {
          const p = (R[s.team] || []).find(q => key(q.name) === key(n));
          if (!p || !R[to.team]) return;
          const { slot, ...rest } = p;
          R[s.team] = R[s.team].filter(q => q !== p); R[to.team] = R[to.team].concat({ ...rest, isStarter: false });
        }));
        o.ROSTERS_LIVE = R;
      }
    },
    // Verwarnungen verfallen zum Saisonende (Regelwerk Abschnitt 3, seit 23.12.2026). Eine Draftstrafe (ab dem
    // 2. Verstoß) gilt für den nächsten Draft und steht deshalb bis September des Folgejahres.
    verwarnung(o, x) {
      const more = x.no > 1, next = Number(x.season) + 1, over = today() >= `${next}-01-06`;
      if (more) { const P = o.DRAFT_PENALTIES[x.season] = o.DRAFT_PENALTIES[x.season] || {}; P[x.team] = (P[x.team] || 0) + 1; } // → Draft-Reihenfolge (tools/nfl-draft.js)
      if (over && (!more || today() >= `${next}-09-15`)) return;
      if (!over) o._old = false;
      const short = over ? 'Draftstrafe' : more ? `${x.no}. Verstoß` : 'Verwarnung', text = `${x.text.replace(/\.$/, '')}.`;
      const after = more ? `Eigene Picks, die das Team noch hält, rutschen im Draft ${next} einen Platz nach hinten.` : 'Beim nächsten Verstoß rutscht das Team im nächsten Draft einen Spot nach hinten.';
      (o.TEAM_NOTES[x.team] = o.TEAM_NOTES[x.team] || []).push({ icon: '!', cls: 'warn', short, text: `${short} (${over ? `${x.season}, ` : ''}Woche ${x.week}): ${text} ${after}`, page: 'erklaerung', season: x.season });
      o._warn.push(`<li><b>${esc(nameOf(o, x.team))}</b> (${over ? `${x.season}, ` : ''}Woche ${x.week}): ${esc(text)}${more ? ` ${short}.` : ''}</li>`);
    },
    aushang(o, x) {
      if (x.until && today() > x.until) return;
      o._ann.unshift({ title: `📌 ${esc(x.title)} <small class="muted">· ${day(x.at)}</small>`, html: html(x.text), highlight: true });
    },
    regel(o, x) {
      if (!o.RULEBOOK || !o.RULEBOOK.sections) return;
      o.RULEBOOK = { ...o.RULEBOOK, sections: o.RULEBOOK.sections.map(s => (sectionKey(s.title) === x.section ? { ...s, html: `${s.html}<div class="lg-add"><b>Nachtrag vom ${day(x.at)}</b>${html(x.text)}</div>`, added: true } : s)) };
    },
  };
  function apply(league, data, list) {
    const o = { ...data, TEAM_NOTES: {}, DRAFT_PENALTIES: {}, _ann: [], _warn: [], _old: true };
    // Notiz mit while: [team, spieler] = vereinbarter Trade. Sie steht nur, solange der Spieler noch dort im Kader ist.
    const open = n => !n.while || !(data.ROSTERS_LIVE || {})[n.while[0]] || data.ROSTERS_LIVE[n.while[0]].some(p => key(p.name) === key(n.while[1]));
    Object.entries(league.teamNotes || {}).forEach(([k, l]) => { o.TEAM_NOTES[k] = l.filter(open); });
    (list || data.LEAGUE_ENTRIES || []).forEach(x => { if (FN[x.art]) FN[x.art](o, x); });
    o.ANNOUNCEMENTS = o._ann.concat(o._warn.length ? [{ title: o._old ? '🚫 Draftstrafen für den nächsten Draft' : '🚫 Verwarnungen dieser Saison', highlight: true, html: `<ul>${o._warn.reverse().join('')}</ul>` }] : [], league.announcements || []);
    delete o._ann; delete o._warn; delete o._old;
    Object.defineProperty(o, 'BASE', { value: data, enumerable: false }); // Stand ohne Einträge, fürs Zurücknehmen
    return o;
  }
  // Kann ein von ESPN erkannter Trade (Datum) der von Hand eingetragene sein? Normal bis 10 Tage Abstand. Trades der
  // Offseason (until) stellt der Commish in ESPN erst zur neuen Saison nach, da zählt die ganze Zeit bis kurz nach Saisonstart.
  const days = (a, b) => Math.abs(new Date(a) - new Date(b)) / 864e5;
  const sameTime = (m, date) => !!m.date && (days(m.date, date) <= 10 || (!!m.until && date >= m.date && (date <= m.until || days(m.until, date) <= 30)));
  // Welche Pick-Jahre sind handelbar? Vor dem Draft das laufende und zwei weitere, danach die nächsten drei.
  function pickYears(d) {
    const y = Object.keys(d).map(k => Number((k.match(/^DRAFT_RESULTS_(\d{4})$/) || [])[1])).find(Boolean) || d.DRAFT_SEASON, now = Number(today().slice(0, 4));
    const res = d.DRAFT_RESULTS || d[`DRAFT_RESULTS_${y}`], first = !y ? now + 1 : res && Object.keys(res).length ? y + 1 : y;
    return [first, first + 1, first + 2];
  }

  // ---------- Prüfen: '' = in Ordnung, sonst der Grund ----------
  //  data = Stand mit allen bisherigen Einträgen (apply)
  const str = (s, a, b) => typeof s === 'string' && s.trim().length >= a && s.length <= b;
  const isDay = s => /^\d{4}-\d{2}-\d{2}$/.test(s || '') && !isNaN(new Date(s + 'T12:00:00Z'));
  const int = (n, a, b) => Number.isInteger(n) && n >= a && n <= b;
  const CHECK = {
    beitrag(L, d, x) {
      const all = [].concat(x.paid || [], x.open || []), y0 = (d.DUES_YEARS || [])[0];
      if (!d.LEAGUE_DUES_PAID) return 'Diese Liga hat keine Beitragsliste.';
      if (!all.length) return 'Noch nichts ausgewählt.';
      if (all.length > 80 || !all.every(p => Array.isArray(p) && teamOf(d, p[0]) && int(p[1], y0, new Date().getFullYear() + 6))) return 'Team oder Jahr passt nicht.';
      if (new Set(all.map(String)).size !== all.length) return 'Ein Team steht doppelt drin.';
      if ((x.paid || []).every(([t, y]) => paidIn(d, t, y)) && (x.open || []).every(([t, y]) => !paidIn(d, t, y))) return 'Das steht schon genauso drin.';
      return '';
    },
    trade(L, d, x) {
      const S = x.sides || [];
      if (S.length !== 2 || !S.every(s => s && teamOf(d, s.team))) return 'Bitte zwei Teams auswählen.';
      if (S[0].team === S[1].team) return 'Bitte zwei verschiedene Teams auswählen.';
      if (!isDay(x.date) || x.date > today() || x.date < `${Number(today().slice(0, 4)) - 1}-01-01`) return 'Das Datum passt nicht.';
      const n = S.reduce((k, s) => k + (s.players || []).length + (s.picks || []).length, 0);
      if (!n) return 'Noch nichts ausgewählt, was den Besitzer wechselt.';
      if (n > 40 || !S.every(s => (s.players || []).every(p => str(p, 2, 60)))) return 'Ein Spielername passt nicht.';
      const years = pickYears(d), seen = new Set();
      for (const s of S) for (const p of s.picks || []) {
        const [y, r, from] = p;
        if (!years.includes(y)) return `Handelbar sind gerade nur Picks von ${years[0]} bis ${years[2]}.`;
        if (!int(r, 1, L.futureRounds || 5) || !teamOf(d, from)) return 'Ein Pick passt nicht.';
        if (seen.has(String(p))) return 'Ein Pick steht doppelt drin.'; seen.add(String(p));
        const owner = pickOwner(d, y, r, from);
        if (owner !== nameOf(d, s.team)) return `Der ${y} ${ROUNDS[r - 1]} von ${nameOf(d, from)} gehört ${owner}, nicht ${nameOf(d, s.team)}.`;
      }
      const same = t => t.date === x.date && [t.teamA, t.teamB].sort().join() === S.map(s => nameOf(d, s.team)).sort().join() && [].concat(t.teamAGives, t.teamBGives).sort().join() === S.flatMap(s => (s.players || []).concat((s.picks || []).map(p => pickText(d, s.team, p)))).sort().join();
      if ((d.TRADES || []).some(same)) return 'Dieser Trade steht schon drin.';
      return x.note && !str(x.note, 1, 400) ? 'Die Notiz ist zu lang.' : '';
    },
    verwarnung(L, d, x) {
      if (!teamOf(d, x.team)) return 'Bitte ein Team auswählen.';
      if (!int(x.season, 2026, new Date().getFullYear() + 1) || !int(x.week, 1, 18) || !int(x.no, 1, 9)) return 'Saison, Woche oder Verstoß passt nicht.';
      return str(x.text, 3, 300) ? '' : 'Bitte kurz den Grund angeben.';
    },
    ausnahme(L, d, x) {
      if (!teamOf(d, x.team)) return 'Bitte ein Team auswählen.';
      if (!int(x.season, 2026, new Date().getFullYear() + 1) || !int(x.week, 1, 18)) return 'Saison oder Woche passt nicht.';
      if ((d.LEAGUE_ENTRIES || []).some(e => e.art === 'ausnahme' && e.team === x.team && e.season === x.season && e.week === x.week)) return 'Für dieses Team steht in der Woche schon eine Ausnahme.';
      return str(x.text, 3, 200) ? '' : 'Bitte kurz angeben, was abgesprochen ist.';
    },
    aushang(L, d, x) {
      if (!str(x.title, 3, 90)) return 'Bitte eine Überschrift angeben (bis 90 Zeichen).';
      if (!str(x.text, 3, 2000)) return 'Bitte einen Text angeben (bis 2.000 Zeichen).';
      return x.until && (!isDay(x.until) || x.until < today()) ? 'Das Enddatum liegt in der Vergangenheit.' : '';
    },
    regel(L, d, x) {
      if (!((d.RULEBOOK || {}).sections || []).some(s => sectionKey(s.title) === x.section)) return 'Bitte einen Abschnitt auswählen.';
      return str(x.text, 3, 1500) ? '' : 'Bitte einen Text angeben (bis 1.500 Zeichen).';
    },
    // Zurücknehmen: Spätere Trades müssen auch ohne diesen Eintrag noch aufgehen
    zurueck(L, d, x) {
      const list = d.LEAGUE_ENTRIES || [], i = list.findIndex(e => e.nr === x.ref);
      if (i < 0) return `Eintrag #${x.ref} gibt es nicht (mehr).`;
      if (list[i].art !== 'trade' || !d.BASE) return '';
      const rest = list.filter(e => e.nr !== x.ref);
      const bad = rest.find((e, k) => k >= i && e.art === 'trade' && CHECK.trade(L, apply(L, d.BASE, rest.slice(0, k)), e));
      return bad ? `Erst muss Eintrag #${bad.nr} zurück: Er gibt einen Pick aus diesem Trade weiter.` : '';
    },
  };
  function check(league, data, x) {
    if (!x || typeof x !== 'object' || !CHECK[x.art]) return 'Diese Art von Eintrag kenne ich nicht.';
    if (x.art !== 'zurueck' && !(league.entries || []).includes(x.art)) return `${KINDS[x.art].label} gibt es in dieser Liga nicht als Eintrag.`;
    return CHECK[x.art](league, data, x);
  }
  // Nur bekannte Felder übernehmen
  const FIELDS = { beitrag: ['paid', 'open'], trade: ['date', 'sides', 'note', 'until'], verwarnung: ['team', 'season', 'week', 'no', 'text'], ausnahme: ['team', 'season', 'week', 'text'], aushang: ['title', 'text', 'until'], regel: ['section', 'text'], zurueck: ['ref'] };
  function clean(x) {
    const o = { art: x.art };
    (FIELDS[x.art] || []).forEach(f => { if (x[f] !== undefined && x[f] !== '' && x[f] !== null) o[f] = typeof x[f] === 'string' ? x[f].trim() : x[f]; });
    if (o.sides) o.sides = o.sides.map(s => ({ team: s.team, players: (s.players || []).map(String), picks: (s.picks || []).map(p => [Number(p[0]), Number(p[1]), String(p[2])]) }));
    if (o.until && x.art === 'trade' && !isDay(o.until)) delete o.until;
    return o;
  }

  // ---------- In Worten (Issue, Bestätigung, Liste) ----------
  function describe(league, data, x) {
    const n = id => nameOf(data, id), list = l => { const m = {}; l.forEach(([t, y]) => (m[t] = m[t] || []).push(y)); return Object.entries(m).map(([t, ys]) => `${n(t)} ${ys.sort().join(', ')}`); };
    if (x.art === 'beitrag') {
      const p = list(x.paid || []), o = list(x.open || []);
      return { title: `Beitrag: ${p.concat(o.map(s => s + ' offen')).slice(0, 2).join(' · ')}${p.length + o.length > 2 ? ' …' : ''}`, lines: p.map(s => `${s} bezahlt`).concat(o.map(s => `${s} wieder offen`)) };
    }
    if (x.art === 'trade') {
      const g = s => (s.players || []).concat((s.picks || []).map(p => pickText(data, s.team, p))).join(', ') || 'nichts';
      return { title: `Trade: ${n(x.sides[0].team)} ↔ ${n(x.sides[1].team)}`, lines: x.sides.map(s => `${n(s.team)} gibt: ${g(s)}`).concat(`Datum: ${day(x.date)}`, x.note ? `Notiz: ${x.note}` : []) };
    }
    if (x.art === 'verwarnung') return { title: `${x.no > 1 ? `${x.no}. Verstoß` : 'Verwarnung'}: ${n(x.team)}, Woche ${x.week}`, lines: [x.text] };
    if (x.art === 'ausnahme') return { title: `Ausnahme: ${n(x.team)}, Woche ${x.week}`, lines: [x.text, 'Der Aufstellungs-Check warnt in dieser Woche nicht mehr.'] };
    if (x.art === 'aushang') return { title: `Aushang: ${x.title}`, lines: [x.text].concat(x.until ? `Sichtbar bis ${day(x.until)}` : []) };
    if (x.art === 'regel') return { title: `Nachtrag zu Abschnitt ${x.section}`, lines: [x.text] };
    if (x.art === 'zurueck') { const e = (data.LEAGUE_ENTRIES || []).find(q => q.nr === x.ref); return { title: `Zurücknehmen: ${e ? describe(league, data, e).title : '#' + x.ref}`, lines: [`Der Eintrag vom ${e ? day(e.at) : '?'} wird gelöscht.`] }; }
    return { title: 'Unbekannter Eintrag', lines: [] };
  }

  return { KINDS, ROUNDS, apply, check, clean, describe, pickYears, pickOwner, pickText, paidIn, nameOf, sectionKey, sameTime, today, day, key };
});
