// ============================================================
//  Tool (NFL): 🆓 Waiver-Board — wer ist frei, und wer hilft DIR?
// ============================================================
//  #/<liga>/waiver
//
//  Freie Spieler (in keinem Kader der Liga) mit Projektion, Matchup und Rolle.
//  Mit gewähltem Team (auf dem Gerät gemerkt) steht daneben, was er diesem Team
//  bringt: Vorsprung auf den Spieler, den er in der besten Aufstellung verdrängt.
//
//  Ansichten:
//   - Woche n / n+1  Projektion genau dieser Woche (PLAYER_PROJECTIONS.wk)
//   - Rest           Niveau pro Spiel ab jetzt (live), solange noch 3+ Wochen kommen
//   - Langfristig    Trade-Wert (TRADE_VALUES). Vergleich: der schwächste Kaderspieler,
//                    in Keeper-Ligen der schwächste mögliche Keeper (MAX_KEEPERS)
//
//  „Lohnt sich“ ab +1 bei K und D/ST, ab +3 bei QB/RB/WR/TE oder wenn der eigene
//  gar nicht spielt. Gemessen an Foodball W3–W15, nicht geschätzt: siehe
//  sports/nfl/BACKTEST-2026.md, Abschnitt 4. Dort steht auch, warum die Rolle nur
//  Zusatzinfo ist (steckt schon in der Projektion) und warum bei D/ST die
//  Wettquoten farbig sind, beim Kicker aber nicht.
//
//  Spieler, deren Spiel schon läuft, sind für die Woche raus; eigene laufende
//  Starter behalten ihren Platz.
// ============================================================

(function () {
  const POS = ['QB', 'RB', 'WR', 'TE', 'K', 'DST'];
  const OK = { QB: ['QB'], RB: ['RB'], WR: ['WR'], TE: ['TE'], K: ['K'], DEF: ['DST'], DST: ['DST'], FLEX: ['RB', 'WR', 'TE'], WRRB_FLEX: ['RB', 'WR'], REC_FLEX: ['WR', 'TE'], SUPER_FLEX: ['QB', 'RB', 'WR', 'TE'] };
  const WORTH = { K: 1, DST: 1 }, WORTH_SKILL = 3, WORTH_VALUE = 100, IDLE = 3; // IDLE: eigener Starter unter 3 Punkten = spielt praktisch nicht
  const PAGE = 40, TOP = { QB: 4, RB: 6, WR: 8, TE: 4, K: 4, DST: 4 };
  const state = ctx => ({ team: '', mode: '', pos: 'ALL', q: '', n: PAGE, ...ctx.store.getJSON('waiver', {}) });
  const f1 = v => (Math.round(v * 10) / 10).toFixed(1).replace('.', ',');
  const f0 = v => Math.round(v).toLocaleString('de-DE');
  const label = p => (p.pos === 'DST' ? p.name.replace(/ D\/ST$/, '') + ' D/ST' : p.name);
  // kurz für schmale Spalten: „Broncos“, „Boswell“, „St. Brown“
  const short = p => (p.pos === 'DST' ? p.name.replace(/ D\/ST$/, '') : p.name.replace(/\s+(Jr|Sr|II|III|IV|V)\.?$/i, '').split(' ').slice(1).join(' ') || p.name);

  // ---------- Daten ----------
  function base(ctx) {
    const d = ctx.data, E = MFHFB.nflMatchupEngine, PR = E.projections(d.PLAYER_PROJECTIONS), canon = MFHFB.nfl.teams.canon, now = Date.now();
    const slots = (ctx.league.lineupSlots || (d.LEAGUE_INFO || {}).rosterPositions || E.DEFAULT_SLOTS).filter(s => OK[s]).sort((a, b) => OK[a].length - OK[b].length);
    // Spielplan: Woche → Team → { opp, home, at, pts, oppPts } (Punkte laut Wettquoten)
    const games = {}, S = (d.MATCHUP_ADVANTAGE || {}).schedule || {};
    Object.keys(S).forEach(w => {
      const T = games[w] = {};
      S[w].forEach(g => {
        const h = canon(g.home), a = canon(g.away), at = g.day ? MFHFB.ui.easternToDate(g.day, g.time) : null, odds = g.total != null && g.spread != null;
        const hp = odds ? (g.total + g.spread) / 2 : null, ap = odds ? (g.total - g.spread) / 2 : null;
        T[h] = { opp: a, home: true, at, pts: hp, oppPts: ap }; T[a] = { opp: h, home: false, at, pts: ap, oppPts: hp };
      });
      // Rang der gegnerischen Punkte: 1 = leichtestes Spiel für eine Defense
      Object.values(T).filter(x => x.oppPts != null).sort((x, y) => x.oppPts - y.oppPts).forEach((x, i) => { x.rank = i + 1; });
    });
    const po = MFHFB.playoffs.poOf(ctx.league, d), last = po.weekStart && po.teams ? po.weekStart + Math.log2(po.teams) - 1 : 17;
    const started = (nfl, w) => { const g = (games[w] || {})[nfl]; return !!(g && g.at && g.at.getTime() <= now); };
    const weeks = ((d.PLAYER_PROJECTIONS || {}).weeks || []).filter(w => w <= last && (!games[w] || Object.values(games[w]).some(g => !g.at || g.at.getTime() > now)));
    const dr = MFHFB.draft ? MFHFB.draft.normalize(d) : {}, beforeDraft = !!(ctx.league.keepers && dr.date && new Date(dr.date).getTime() > now);
    const val = new Map(); (d.TRADE_VALUES || []).forEach(p => val.set(E.normKey(p.name), p));

    // Rolle: letzte 2 Spiele gegen die Wochen davor (Opportunity Radar)
    const role = new Map();
    if (d.OPPORTUNITY && d.OPPORTUNITY.players && MFHFB.nflOpp) MFHFB.nflOpp.model(ctx).players.forEach(p => role.set(p.k + '|' + p.pos, p));

    const make = (name, pos, nfl, pr) => { const k = E.normKey(name), t = val.get(k); return { name, pos, nfl: canon(nfl), k, pr, v: t && (!t.pos || t.pos === pos) ? t.avg || 0 : 0, age: t ? t.age : null, role: role.get(k + '|' + pos) || null }; };
    const owned = new Map(); Object.values(d.ROSTERS_LIVE || {}).flat().forEach(p => { const k = E.normKey(p.name); owned.set(k, (owned.get(k) || []).concat({ pos: E.posKey(p), nfl: canon(p.nfl) })); });
    const isOwned = (k, pos, nfl) => (owned.get(k) || []).some(o => o.pos === pos || o.nfl === nfl);
    const free = PR.list.filter(p => POS.includes(E.posKey(p)) && !isOwned(E.normKey(p.name), E.posKey(p), canon(p.team))).map(p => make(p.name, E.posKey(p), p.team, p));
    const seen = new Set(free.map(p => p.k));
    (d.TRADE_VALUES || []).forEach(p => { const k = E.normKey(p.name), pos = E.posKey(p); if (!seen.has(k) && POS.includes(pos) && !isOwned(k, pos, canon(p.team))) free.push(make(p.name, pos, p.team, null)); });
    const squad = id => ((d.ROSTERS_LIVE || {})[id] || []).filter(p => POS.includes(E.posKey(p))).map(p => ({ ...make(p.name, E.posKey(p), p.nfl, PR.get(p.name, p.pos)), slot: p.slot, lu: p.lu, starter: p.isStarter === true }));
    return { ctx, d, PR, slots, games, last, weeks, started, free, squad, season: Number((d.PLAYER_PROJECTIONS || {}).season), po, beforeDraft, keepers: ctx.league.keepers ? dr.maxKeepers || null : null };
  }

  const valueOf = (B, mode) => (mode === 'dyn' ? p => p.v : mode === 'rest' ? p => (p.pr ? B.PR.rest(p.pr) || 0 : 0) : p => (p.pr ? B.PR.inWeek(p.pr, Number(mode)) || 0 : 0));

  // Beste Aufstellung: feste Plätze zuerst, dann Flex → Map Spieler → Platz
  function lineup(players, slots, val) {
    const l = players.slice().sort((a, b) => val(b) - val(a)), used = new Map();
    slots.forEach(s => { const p = l.find(x => !used.has(x) && OK[s].includes(x.pos)); if (p) used.set(p, s); });
    return used;
  }

  // Wen verdrängt ein freier Spieler? → { of(pos): { p, v } | { empty } , drop }
  function needs(B, id, mode) {
    const val = valueOf(B, mode), all = B.squad(id), active = all.filter(p => !p.slot);
    if (mode === 'dyn') {
      const list = all.filter(p => p.pos !== 'K' && p.pos !== 'DST').sort((a, b) => b.v - a.v);
      let rep;
      if (B.keepers) rep = list[B.keepers - 1] || null;
      else {
        // Wer in den nächsten Wochen startet, wird nicht vorgeschlagen
        const starts = new Set(B.weeks.slice(0, 2).flatMap(w => [...lineup(active, B.slots, valueOf(B, w)).keys()]));
        rep = list.filter(p => !p.slot && !starts.has(p)).pop() || null;
      }
      return { of: () => (rep ? { p: rep, v: rep.v } : { empty: true, v: 0 }), drop: null };
    }
    let slots = B.slots.slice(), pool = active;
    if (mode !== 'rest') {
      active.filter(p => p.starter && B.started(p.nfl, mode)).forEach(p => { const i = slots.indexOf(p.lu === 'DST' ? 'DEF' : p.lu); if (i >= 0) slots.splice(i, 1); });
      pool = active.filter(p => !B.started(p.nfl, mode));
    }
    const L = lineup(pool, slots, val);
    const of = pos => {
      const fits = slots.filter(s => OK[s].includes(pos)), own = [...L].filter(([p, s]) => p.pos === pos || (OK[s].length > 1 && OK[s].includes(pos))).map(x => x[0]);
      if (!fits.length) return null; // Platz schon vergeben (Spiel läuft)
      if ([...L.values()].filter(s => OK[s].includes(pos)).length < fits.length) return { empty: true, v: 0 };
      const p = own.sort((a, b) => val(a) - val(b))[0];
      return p ? { p, v: val(p) } : { empty: true, v: 0 };
    };
    // Entbehrlich: kleinster Trade-Wert auf der Bank, der in den nächsten zwei Wochen nicht startet
    const starts = new Set(B.weeks.slice(0, 2).flatMap(w => [...lineup(active, B.slots, valueOf(B, w)).keys()]));
    const bench = active.filter(p => p.pos !== 'K' && p.pos !== 'DST' && !starts.has(p) && !L.has(p)).sort((a, b) => a.v - b.v || (B.PR.rest(a.pr) || 0) - (B.PR.rest(b.pr) || 0));
    const room = Math.max(...Object.keys(B.d.ROSTERS_LIVE).map(t => B.d.ROSTERS_LIVE[t].filter(p => !p.slot).length)) - (B.d.ROSTERS_LIVE[id] || []).filter(p => !p.slot).length;
    return { of, drop: room > 0 ? { room } : bench[0] ? { p: bench[0] } : null };
  }

  const limitOf = (mode, pos) => (mode === 'dyn' ? WORTH_VALUE : WORTH[pos] || WORTH_SKILL);
  const isWorth = (mode, r) => r.gain != null && (r.gain >= limitOf(mode, r.p.pos) || (mode !== 'dyn' && !WORTH[r.p.pos] && r.gain >= 1 && r.rep.v < IDLE));

  // Alle freien Spieler einer Ansicht mit Vorsprung für ein Team
  function rowsFor(B, mode, id) {
    const val = valueOf(B, mode), N = id ? needs(B, id, mode) : null, week = mode !== 'dyn' && mode !== 'rest';
    const reps = {}; if (N) POS.forEach(P => { reps[P] = N.of(P); });
    const rows = B.free.filter(p => (mode === 'dyn' ? p.v > 0 : val(p) > 0) && !(week && B.started(p.nfl, mode)))
      .map(p => { const rep = reps[p.pos] || null, v = val(p); return { p, v, rep, gain: rep ? v - rep.v : null }; });
    rows.forEach(r => { r.worth = isWorth(mode, r); r.score = r.gain == null ? null : r.gain / limitOf(mode, r.p.pos); });
    return { rows, N };
  }

  // ---------- Bausteine ----------
  const TEXT = {
    board: 'Freie Spieler stehen in keinem Kader dieser Liga. Woche = Projektion für diese Woche, Mittel aus Sleeper und ESPN mit eurem Scoring. Ø = aktuelles Niveau pro Spiel. „Für dich“ = Vorsprung auf den Spieler, den er in deiner besten Aufstellung verdrängt. Zahlen alle zwei Stunden neu.',
    role: 'Anteil im eigenen Team in den letzten zwei Spielen, Pfeil = deutlich mehr oder weniger als vorher. Steckt schon in der Projektion: Spieler mit steigender Rolle holten in dieser Saison nicht mehr Punkte als projiziert.',
    worth: 'Grün ab +1 bei Kicker und Defense, ab +3 bei QB, RB, WR und TE, oder wenn deiner gar nicht spielt. Im Rückblick gemessen (Foodball 2026, Woche 3 bis 15): Defenses ab +1 brachten im Schnitt 3 Punkte mehr, Kicker 2. Bei den anderen Positionen brachte ein kleinerer Vorsprung nichts, in 66 Fällen waren es im Schnitt sogar 2 Punkte weniger. Jeder Vorschlag ist einzeln gerechnet.',
    dyn: 'Trade-Wert aus dem Quellen-Mix des Trade Analyzers.',
  };
  function matchup(B, p, w) {
    const e = B.ctx.ui.esc, g = (B.games[w] || {})[p.nfl];
    if (!g) return B.games[w] ? '<span class="ma-boost ma-bye">BYE</span>' : '';
    const vs = `${g.home ? 'vs' : '@'} ${e(g.opp)}`;
    if (p.pos === 'DST' && g.oppPts != null) {
      const n = Object.keys(B.games[w]).length, c = g.rank <= n / 4 ? ['ma-good', '▲'] : g.rank > n * 3 / 4 ? ['ma-bad', '▼'] : ['ma-mid', '•'];
      return `<span class="ma-boost ${c[0]}" title="Die Wettquoten rechnen mit ${f1(g.oppPts)} Punkten für ${e(g.opp)}. In dieser Saison holten Defenses im leichtesten Viertel im Schnitt rund 8 Fantasy-Punkte, im schwersten 2 bis 4.">${c[1]} ${vs} ${f1(g.oppPts)}</span>`;
    }
    if (p.pos === 'K' || p.pos === 'DST') return `<span class="ma-boost ma-mid"${p.pos === 'K' ? ' title="Beim Kicker sagt das Matchup fast nichts aus, deshalb ohne Farbe."' : ''}>${vs}</span>`;
    return MFHFB.nfl.ma.badge(p.pos, p.nfl, w) || `<span class="ma-boost ma-mid">${vs}</span>`;
  }
  // Früher Kickoff (vor Sonntag): bis dahin muss er im Kader sein
  function early(B, p, w) {
    const g = (B.games[w] || {})[p.nfl]; if (!g || !g.at) return '';
    const c = MFHFB.lineupText.clock(g.at);
    return ['Mi', 'Do', 'Fr', 'Sa'].includes(c.wd) || (c.wd === 'So' && c.h < 6) ? `${c.wd} ${c.t} Uhr` : '';
  }
  function roleText(p) {
    const r = p.role && p.role.recent, b = p.role && p.role.earlier; if (!r) return '';
    const part = (name, v, old, min) => { if (v == null) return ''; const up = old != null && v - old >= min, down = old != null && old - v >= min; return `${name}\u00a0${Math.round(v * 100)}\u00a0%${up ? '<i class="up">↑</i>' : down ? '<i class="down">↓</i>' : ''}`; };
    return [part('Snaps', r.snap == null ? null : r.snap / 100, b && b.snap != null ? b.snap / 100 : null, .15), p.pos === 'RB' ? part('Läufe', r.cs, b && b.cs, .12) : '', part('Targets', r.ts, b && b.ts, .05)].filter(Boolean).join(' · ');
  }
  function status(p) {
    if (p.pr && p.pr.out) return '<span class="op-st bad">fällt aus</span>';
    const st = p.role && p.role.inj && p.role.inj.st; if (!st) return '';
    return `<span class="op-st ${/out|doubt|dnp/i.test(st) ? 'bad' : 'warn'}"${st === 'DNP' ? ' title="Hat im Training gefehlt"' : st === 'Limited' ? ' title="Hat eingeschränkt trainiert"' : ''}>${MFHFB.ui.esc(st)}</span>`;
  }
  const signed = (mode, v) => { const t = mode === 'dyn' ? f0(Math.abs(v)) : f1(Math.abs(v)); return /^[0,]+$/.test(t) ? '0' : `${v > 0 ? '+' : '−'}${t}`; };

  // ---------- Karte „Lohnt sich für dich“ ----------
  function tips(B, mode, R, id) {
    const { ctx } = B, e = ctx.ui.esc;
    const pick = rows => POS.map(P => rows.filter(r => r.p.pos === P && r.worth).sort((a, b) => b.gain - a.gain)).filter(l => l.length);
    const dyn = mode === 'dyn', unit = dyn ? '' : mode === 'rest' ? ' pro Spiel' : '';
    let groups = pick(R.rows).sort((a, b) => b[0].gain - a[0].gain);
    if (dyn) groups = R.rows.filter(r => r.worth).sort((a, b) => b.gain - a.gain).slice(0, 3).map(r => [r]);
    const row = l => {
      const r = l[0], ev = dyn || mode === 'rest' ? '' : early(B, r.p, mode), swap = r.p.pos === 'K' || r.p.pos === 'DST';
      // Kicker und Defense tauscht man eins zu eins, außer der alte ist nächste Woche wieder der bessere
      const nx = swap && !dyn && mode !== 'rest' && r.rep.p ? B.weeks.find(x => x > Number(mode)) : null, at = p => (p.pr ? B.PR.inWeek(p.pr, nx) || 0 : 0);
      const hold = nx && at(r.rep.p) - at(r.p) >= WORTH[r.p.pos] ? `${e(short(r.rep.p))} trotzdem behalten, in Woche ${nx} besser (${f1(at(r.rep.p))} gegen ${f1(at(r.p))}). ` : '';
      const drop = R.N.drop, give = dyn || (swap && !hold) || !drop ? '' : hold + (drop.room ? 'Du hast noch einen Platz frei.' : `Abgeben am ehesten: ${e(label(drop.p))}${drop.p.v ? ` (Trade-Wert ${f0(drop.p.v)})` : ''}.`);
      return `<div class="wb-tip"><span class="pos pos-${r.p.pos}">${r.p.pos}</span><div><b>${e(label(r.p))}</b> <span class="muted">${r.rep.empty ? (dyn ? 'für einen freien Keeper-Platz' : 'für den leeren Platz') : `statt ${e(label(r.rep.p))}`}${dyn && B.keepers && !r.rep.empty ? ` (dein Keeper Nr. ${B.keepers})` : ''}</span>
        <small>${[dyn ? `Wert ${f0(r.v)}${r.rep.empty ? '' : ` gegen ${f0(r.rep.v)}`}` : `${f1(r.v)}${r.rep.empty || !r.rep.v ? '' : ` gegen ${f1(r.rep.v)}`} Punkte${unit}${r.rep.p && !r.rep.v ? `, ${e(short(r.rep.p))} spielt nicht` : ''}`, ev && `spielt schon ${ev}`, l.length > 1 && `auch gut: ${l.slice(1, 3).map(x => `${e(label(x.p))} ${signed(mode, x.gain)}`).join(', ')}`].filter(Boolean).join(' · ')}${give ? `<br>${give}` : ''}</small></div>
        <strong class="up">${signed(mode, r.gain)}</strong></div>`;
    };
    // FAAB-Budget (DOPE). Bewusst ohne Hinweis, wen der Gegner brauchen könnte: Die Seite ist öffentlich
    let note = '';
    const F = (B.d.TEAM_RECORDS_LIVE || {}).detail, cap = ((B.d.LEAGUE_INFO || {}).settings || {}).waiverBudget;
    if (!dyn && F && cap && F[id] && F[id].waiverBudgetUsed != null) {
      const left = t => Math.max(0, cap - ((F[t] || {}).waiverBudgetUsed || 0)), mine = left(id), more = Object.keys(F).filter(t => t !== id && left(t) > mine).length;
      note = `<div class="wb-note">💰 Dein FAAB: <b>${mine} $</b> · ${more ? `${more} ${more === 1 ? 'Team hat' : 'Teams haben'} mehr als du` : 'kein Team hat mehr als du'}.${mine ? '' : ' Jedes Gebot ab 1 $ schlägt dich.'}</div>`;
    }
    const cmp = dyn ? R.N.of() : null, who = cmp && cmp.p ? ` (${e(label(cmp.p))}, Wert ${f0(cmp.v)})` : '';
    const none = dyn ? `Kein freier Spieler ist deutlich mehr wert als dein ${B.keepers ? `Keeper Nr. ${B.keepers}` : 'schwächster Kaderspieler'}${who}.` : 'Kein freier Spieler verbessert deine Aufstellung deutlich.';
    return `<section class="card wb-card"><div class="card-head"><h2>${ctx.ui.tip('💡 Lohnt sich für dich', dyn ? `${TEXT.dyn} ${B.keepers ? `Verglichen mit deinem ${B.keepers}. Keeper, weiter hinten bleibt niemand über den Sommer.` : 'Verglichen mit dem Spieler, der am wenigsten wert ist und in den nächsten Wochen nicht startet.'}${B.weeks.length ? ' Nach dem Finale sind die Waiver bis zur neuen Saison gesperrt (Regelwerk, Abschnitt 5).' : ''}` : TEXT.worth)}</h2></div>
      <div class="wb-tips">${groups.length ? groups.slice(0, 4).map(row).join('') : `<p class="muted">${none}</p>`}${note}</div></section>`;
  }

  // ---------- Tabelle ----------
  function table(B, mode, st, R) {
    const { ctx } = B, e = ctx.ui.esc, dyn = mode === 'dyn', rest = mode === 'rest', w = Number(mode), next = B.weeks.find(x => x > w), team = !!st.team;
    const q = String(st.q || '').trim(), find = MFHFB.nflNames.search(q), hit = r => find(r.p.name);
    const stats = new Map((((B.d.PLAYER_SEASON_STATS || {}).players) || []).map(p => [MFHFB.nflMatchupEngine.normKey(p.name) + '|' + MFHFB.nflMatchupEngine.posKey(p), p]));
    let list = R.rows.filter(r => (st.pos === 'ALL' || r.p.pos === st.pos) && hit(r));
    const grouped = st.pos === 'ALL' && !team && !dyn && !q;
    if (grouped) list = POS.flatMap(P => list.filter(r => r.p.pos === P).sort((a, b) => b.v - a.v).slice(0, TOP[P]));
    else list.sort(st.pos === 'ALL' && team && !dyn ? (a, b) => b.score - a.score || b.v - a.v : (a, b) => b.v - a.v);
    const total = list.length, shown = grouped ? list : list.slice(0, st.n);
    if (!total) return ctx.ui.empty('Keine Treffer', 'Filter oder Suche anpassen.', '🔎');
    const cols = dyn ? ['Wert', 'Alter', 'Ø'] : rest ? ['Ø', 'Ø Ist'] : [`W${w}`, ...(next ? [`W${next}`] : []), 'Ø'];
    const tight = team && next && !rest ? 'wb-wide' : ''; // am Handy ist neben „Für dich“ kein Platz für Ø
    const cells = r => {
      const p = r.p, lv = p.pr ? B.PR.perGame(p.pr) : null, num = (v, s, c) => `<td class="num${s ? ' strong' : ''}${c ? ` ${c}` : ''}">${v == null ? '–' : f1(v)}</td>`;
      if (dyn) return `<td class="num strong">${f0(p.v)}</td><td class="num">${p.age ? Math.floor(p.age) : '–'}</td>${num(lv, 0, 'wb-wide')}`;
      if (rest) { const s = stats.get(p.k + '|' + p.pos); return num(r.v, 1) + num(s && s.gamesPlayed ? s.avgPoints : null); }
      return num(r.v, 1) + (next ? num(B.PR.inWeek(p.pr, next) || 0) : '') + num(lv, 0, tight);
    };
    const gain = r => {
      if (!team) return '';
      if (r.gain == null) return '<td class="num wb-gain">–</td>';
      const cls = r.worth ? 'good' : r.gain > 0 ? 'mini' : 'no';
      return `<td class="num wb-gain ${cls}"><b>${signed(mode, r.gain)}</b>${dyn ? '' : `<small${r.rep.empty ? '' : ` title="${e(label(r.rep.p))}"`}>${e(r.rep.empty ? 'leerer Platz' : `statt ${short(r.rep.p)}`)}</small>`}</td>`;
    };
    const line = r => {
      const p = r.p, ev = dyn || rest ? '' : early(B, p, w), role = roleText(p);
      return `<tr><td class="wb-name"><b>${e(label(p))}</b>${status(p)}
        <div class="wb-sub"><span class="pos pos-${p.pos}">${p.pos}</span>${e(p.nfl && p.nfl !== 'FA' ? p.nfl : 'ohne Team')}${dyn || rest ? '' : matchup(B, p, w)}${ev ? `<span class="wb-early">${ev}</span>` : ''}</div>
        ${role ? `<div class="wb-sub wb-role">${role}</div>` : ''}</td>${cells(r)}${gain(r)}</tr>`;
    };
    let lastPos = '';
    const body = shown.map(r => { const h = grouped && r.p.pos !== lastPos ? `<tr class="dna-sep"><td colspan="${cols.length + 1}">${{ QB: 'Quarterbacks', RB: 'Running Backs', WR: 'Wide Receiver', TE: 'Tight Ends', K: 'Kicker', DST: 'Defenses' }[r.p.pos]}</td></tr>` : ''; lastPos = r.p.pos; return h + line(r); }).join('');
    return `<div class="table-wrap"><table class="table compact wb-table"><thead><tr><th>${ctx.ui.tip('Spieler', TEXT.role)}</th>${cols.map(c => `<th class="num${(dyn || tight) && c === 'Ø' ? ' wb-wide' : ''}">${c}</th>`).join('')}${team ? '<th class="num">Für dich</th>' : ''}</tr></thead><tbody>${body}</tbody></table></div>
      ${total > shown.length ? `<div class="wb-more"><button type="button" class="seg-btn" data-more>Weitere ${Math.min(PAGE, total - shown.length)} von ${total - shown.length} anzeigen</button></div>` : ''}`;
  }

  // ---------- Seite ----------
  function modes(B) {
    const m = B.beforeDraft ? [] : B.weeks.slice(0, 2).map(w => [String(w), `Woche ${w}`, `W${w}`]);
    if (!B.beforeDraft && B.weeks.length >= 3) m.push(['rest', 'Rest der Saison', 'Rest']);
    if ((B.d.TRADE_VALUES || []).length) m.push(['dyn', 'Langfristig', 'Langfristig']);
    return m;
  }
  function modeOf(B, st) {
    const M = modes(B); if (M.some(m => m[0] === st.mode)) return st.mode;
    // Nicht mehr im Turnierbaum: Die Wochen zählen für dieses Team nicht mehr
    const w = B.weeks[0];
    if (st.team && w && B.po.weekStart && w >= B.po.weekStart && M.some(m => m[0] === 'dyn') && !MFHFB.playoffs.weekGames(B.ctx.league, B.d, B.season, w).some(g => g.label && (g.home === st.team || g.away === st.team))) return 'dyn';
    return M.length ? M[0][0] : 'dyn';
  }

  function render(ctx) {
    const { data, ui } = ctx, e = ui.esc;
    if (!data.LEAGUE_TEAMS || !data.ROSTERS_LIVE || !(data.PLAYER_PROJECTIONS || {}).players) return ui.empty('Noch keine Daten', 'Kader oder Projektionen fehlen für diese Liga.', '🆓');
    const st = state(ctx); if (st.team && !data.LEAGUE_TEAMS.some(t => t.id === st.team)) st.team = '';
    if (data.MATCHUP_ADVANTAGE) MFHFB.nfl.ma.use(data.MATCHUP_ADVANTAGE);
    const B = base(ctx), M = modes(B), mode = modeOf(B, st), R = rowsFor(B, mode, st.team || null);
    const closed = B.beforeDraft ? 'Vor dem Draft gibt es keine Waiver.' : !B.weeks.length ? 'In der Offseason sind die Waiver gesperrt (Regelwerk, Abschnitt 5).' : '';
    const P = mode === 'dyn' ? ['ALL', 'QB', 'RB', 'WR', 'TE'] : ['ALL', ...POS]; if (!P.includes(st.pos)) st.pos = 'ALL';
    const src = mode === 'dyn' && MFHFB.trade ? MFHFB.trade.valuer(data).sources : [];
    return `
      <div class="page-head"><h1 class="page-title display">🆓 Waiver-Board</h1>
        <div class="page-sub">${closed ? `🔒 ${closed}` : `Wer ist frei, und wer hilft dir? Stand ${MFHFB.lineupText.when(data.PLAYER_PROJECTIONS.updated)}`}<span class="explain"> · ${TEXT.board}</span></div></div>
      <div class="controls wb-controls">
        <select class="tr-select" data-team aria-label="Dein Team"><option value="">🎯 Dein Team wählen …</option>${data.LEAGUE_TEAMS.map(t => `<option value="${e(t.id)}"${t.id === st.team ? ' selected' : ''}>${e(t.emoji || '')} ${e(t.name)}</option>`).join('')}</select>
        ${M.length > 1 ? `<div class="seg" role="group" aria-label="Zeitraum">${M.map(m => `<button type="button" class="seg-btn${m[0] === mode ? ' active' : ''}" data-mode="${m[0]}" aria-pressed="${m[0] === mode}">${m[1]}</button>`).join('')}</div>` : ''}
      </div>
      ${st.team ? tips(B, mode, R, st.team) : '<div class="card wb-hint">🎯 Wähle oben dein Team. Dann siehst du, wer deine Aufstellung wirklich verbessert und für wen.</div>'}
      <div class="controls wb-controls">
        <div class="seg" role="group" aria-label="Position">${P.map(p => `<button type="button" class="seg-btn${st.pos === p ? ' active' : ''}" data-pos="${p}" aria-pressed="${st.pos === p}">${p === 'ALL' ? 'Alle' : p}</button>`).join('')}</div>
        <input type="search" class="search" placeholder="Spieler suchen …" value="${e(st.q)}" data-q aria-label="Spieler suchen">
      </div>
      <div data-list>${table(B, mode, st, R)}</div>
      ${src.length ? `<div class="page-sub" style="margin-top:14px">Quellen: ${src.map(q => `<a href="${e(q.url)}" target="_blank" rel="noopener">${q.key === 'ra' ? 'Values by RosterAudit.com' : e(q.name)}</a>`).join(' · ')}</div>` : ''}`;
  }

  function mount(root, ctx) {
    const put = patch => ctx.store.setJSON('waiver', { ...state(ctx), ...patch }), save = patch => { put(patch); ctx.refresh(); };
    const t = root.querySelector('[data-team]'); if (t) t.addEventListener('change', () => save({ team: t.value, mode: '', n: PAGE })); // Zeitraum passend zum Team neu wählen
    root.querySelectorAll('[data-mode]').forEach(b => b.addEventListener('click', () => save({ mode: b.dataset.mode, n: PAGE })));
    root.querySelectorAll('[data-pos]').forEach(b => b.addEventListener('click', () => save({ pos: b.dataset.pos, n: PAGE })));
    const list = root.querySelector('[data-list]'), q = root.querySelector('[data-q]');
    const redraw = () => { const st = state(ctx), B = base(ctx), mode = modeOf(B, st); if (mode === 'dyn' && (st.pos === 'K' || st.pos === 'DST')) st.pos = 'ALL'; list.innerHTML = table(B, mode, st, rowsFor(B, mode, st.team || null)); };
    if (q) q.addEventListener('input', () => { put({ q: q.value, n: PAGE }); redraw(); });
    if (list) list.addEventListener('click', ev => { if (ev.target.closest('[data-more]')) { put({ n: state(ctx).n + PAGE }); redraw(); } });
  }

  MFHFB.pages.register({
    id: 'waiver', section: 'players', label: 'Waiver-Board', icon: '🆓', applies: { sport: ['nfl'], scoring: ['points'] },
    data: l => ['teams', 'rosters-live', 'projections', '?player-stats', '?schedule', '?weekly-scores', '?playoff-scores', '?league-info', '?sport:matchup-advantage', '?sport:opportunity', '?sport:trade-values', ...(l.keepers ? ['?draft'] : [])],
    title: () => 'Waiver-Board', render, mount,
  });
  MFHFB.waiverBoard = { base, needs, rowsFor, modeOf }; // für Tests
})();
