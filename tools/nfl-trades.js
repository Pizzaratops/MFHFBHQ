// ============================================================
//  Tools: Trade Analyzer + Trade History (NFL, Dynasty-Werte)
// ============================================================
//  #/<liga>/trade          → Trade Analyzer
//  #/<liga>/tradehistory[/<saison>] → Trade History
//
//  Werte: TRADE_VALUES.avg und PICK_TIERS[runde][jahr] (Early/Mid/Late) = Mix aus
//  mehreren Quellen auf einer Skala (Platz 1 = 10.000), wöchentlich per
//  sync-trade-values.js; Methode im Kopf des Skripts. src/PICK_SRC = Wert je
//  Quelle, daraus die Zeile „Quellen einzeln“ im Analyzer. Pick-Werte ab Runde 5
//  = 4. Runde × 0,5 je Runde, unbekannte Jahre = letztes bekanntes Jahr.
//  Seit 22.12.2026: Steht im nächsten Draft der Platz eines Picks fest (Draft-
//  Reihenfolge, MFHFB.draft.pickSlots), zählt der Wert genau dieses Platzes
//  („2027 1.08“). Sind noch mehrere Plätze möglich, der Schnitt daraus. Alle
//  anderen Picks zählen als Mitte ihrer Runde, bezogen auf die Ligagröße.
//
//  Dazu je Spieler zwei „normale“ Ränge: Dyn = Positionsrang nach Trade-Wert
//  (z. B. WR25), Proj = Positionsrang nach der Projektion pro Spiel ab jetzt
//  (PLAYER_PROJECTIONS, alle 2 Stunden neu) — damit „WR25 gegen RB25“ sichtbar ist.
//
//  Historie: aktuelle Saison aus TRADES (inkl. Multi-Team-Trades), bei Foodball
//  dazu TRADES_AUTO (automatisch aus den ESPN-Kadern, seit 22.12.2026), ältere
//  Saisons optional aus TRADES_HISTORY (DOPE) — Variante aus DOPE
//  übernommen, gilt jetzt für beide Ligen.
// ============================================================

(function () {
  const FAIR_PCT = 8;

  // ---------- Werte ----------
  const normKey = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
    .replace(/\b(jr|sr|ii|iii|iv|v)\b\.?/g, '').replace(/[^a-z0-9]/g, '');

  // slots = MFHFB.draft.pickSlots(ctx) oder null (dann zählen Picks nur nach Runde und Jahr)
  function valuer(data, slots) {
    const byName = new Map(), byKey = new Map();
    (data.TRADE_VALUES || []).forEach(p => { byName.set(p.name, p); byKey.set(normKey(p.name), p); });
    const pv = data.PICK_VALUES || {}, tiers = data.PICK_TIERS || {}, bySrc = data.PICK_SRC || {};
    const sources = ((data.TRADE_VALUES_META || {}).sources || []).map((s, i) => ({ ...s, i })).filter(s => !s.frozen);
    const teams = (data.LEAGUE_TEAMS || []).length || 12;
    // Runden ohne eigenen Wert (KTC/DD bewerten nur 1.–4.): Wert der letzten bekannten
    // Runde × 0,5 je weitere Runde (bis 27.10.2026: pauschal Wert der 4. Runde).
    const rNum = r => parseInt(r, 10) || 0;
    // Wert eines Platzes, gerechnet wie bei KeepTradeCut (site.min.js: calcPicksSimple und prProcessPicks,
    // geprüft 22.12.2026): Early/Mid/Late liegen bei Pick 2,5 / 6,5 / 10,5 jeder 12er-Runde, dazwischen
    // linear, 1.01 und 1.02 liegen über „Early“. Es zählt die Gesamtnummer: In einer 14er-Liga ist 1.13
    // so viel wert wie 2.01 in einer 12er-Liga. Ohne festen Platz zählt die Mitte der Runde (12 Teams = Mid).
    // src = Nummer der Quelle, ohne src der Mix
    const lines = {};
    const lineOf = (year, src) => lines[`${year}|${src ?? ''}`] || (lines[`${year}|${src ?? ''}`] = (() => {
      const pts = [], T = src == null ? tiers : bySrc;
      Object.keys(T).sort((x, y) => rNum(x) - rNum(y)).forEach((r, i) => {
        const ys = Object.keys(T[r]).map(Number).sort((x, y) => x - y), t = T[r][year] || T[r][ys[ys.length - 1]];
        const v = ['early', 'mid', 'late'].map(k => (t ? (src == null ? t[k] : (t[k] || [])[src]) : null));
        if (rNum(r) === i + 1 && pts.length === i * 3 && v.every(Boolean)) pts.push(...v);
      });
      return pts;
    })());
    const slotValue = (year, round, slot, src) => {
      const L = lineOf(year, src), known = L.length / 3;
      if (!known || (src != null && rNum(round) > known && rNum(round) <= lineOf(year).length / 3)) return null; // Runde fehlt in dieser Quelle
      const r = Math.min(rNum(round), known), x = (r - 1) * teams + slot, factor = Math.pow(0.5, rNum(round) - r);
      if (x <= 2) return (L[0] + (L[0] - L[1]) / 8 * (x === 1 ? 6 : 2.5)) * factor;
      const i = Math.min(L.length - 2, Math.max(0, Math.floor((x - 2.5) / 4)));
      return Math.max(0, L[i] + (L[i + 1] - L[i]) * (x - 2.5 - 4 * i) / 4) * factor;
    };
    // Ohne Early/Mid/Late: nur PICK_VALUES (Mid) je Runde und Jahr
    const midValue = (year, round) => {
      let table = pv[round], factor = 1;
      if (!table) {
        const known = Object.keys(pv).sort((x, y) => rNum(x) - rNum(y));
        const last = known[known.length - 1];
        if (!last) return null;
        table = pv[last]; factor = Math.pow(0.5, Math.max(0, rNum(round) - rNum(last)));
      }
      const years = Object.keys(table).map(Number).sort((a, b) => a - b);
      const v = table[year] ?? table[years[years.length - 1]];
      return v == null ? null : v * factor;
    };
    const slotOf = (year, origin, round) => (slots && origin ? slots.of(year, origin, round) : null);
    // origin = Ursprungsteam des Picks (für den Platz im nächsten Draft)
    const pickValue = (year, round, origin, src) => {
      const s = slotOf(year, origin, round);
      const v = s ? s.slots.reduce((sum, x) => sum + slotValue(year, round, x, src) * s.p[x], 0) : slotValue(year, round, (teams + 1) / 2, src);
      const w = v || (src == null ? midValue(year, round) : null);
      return w == null ? null : Math.round(w);
    };
    // „1.08“ bzw. „1.10/11“, wenn der Platz (oder die möglichen Plätze) bekannt ist, sonst null
    const pickLabel = (year, round, origin) => { const s = slotOf(year, origin, round); return s ? MFHFB.draft.slotShort(round, s.slots) : null; };
    const player = name => byName.get(name) || byKey.get(normKey(name)) || null;
    // Freitext-Asset aus der Historie ("2027 2nd (via X)" oder Spielername)
    // lastUsedYear = letzter Draft, der schon gelaufen ist → dessen Picks sind eingelöst
    // giver = abgebendes Team: ohne Zusatz in Klammern ist es sein eigener Pick
    const asset = (text, lastUsedYear, giver) => {
      const m = String(text).match(/(\d{4})\s+(\d+(?:st|nd|rd|th))/i);
      if (m) {
        const year = Number(m[1]);
        if (lastUsedYear && year <= lastUsedYear) return { kind: 'pick', value: null, past: true };
        const via = String(text).match(/\(via (.+)\)\s*$/i), origin = via ? via[1] : /\(/.test(text) ? null : giver;
        return { kind: 'pick', value: pickValue(year, m[2].toLowerCase(), origin), slot: pickLabel(year, m[2], origin) };
      }
      const p = player(text);
      return { kind: 'player', value: p ? p.avg : null, info: p };
    };
    return { player, pickValue, pickLabel, slotOf, asset, sources, list: data.TRADE_VALUES || [] };
  }

  const fmt = n => Math.round(n).toLocaleString('de-DE');

  // ---------- Positionsränge (Dyn = Trade-Wert, Proj = Erwartung pro Spiel ab jetzt im Liga-Scoring) ----------
  const posOf = x => { const p = String(x || '').split('/')[0].toUpperCase(); return p === 'D/ST' || p === 'DEF' ? 'DST' : p; };
  function ranker(data) {
    const dyn = new Map(), proj = new Map(), seen = {};
    (data.TRADE_VALUES || []).slice().sort((a, b) => b.avg - a.avg).forEach(p => {
      const pos = posOf(p.pos); seen[pos] = (seen[pos] || 0) + 1;
      dyn.set(normKey(p.name), pos + (p.posRank || seen[pos]));
    });
    const PR = MFHFB.nflMatchupEngine.projections(data.PLAYER_PROJECTIONS);
    const pp = PR.list.map(p => ({ p, v: PR.perGame(p) || 0 })).filter(x => x.v > 0).sort((a, b) => b.v - a.v);
    const pc = {};
    pp.forEach(({ p, v }) => { const pos = posOf(p.pos); pc[pos] = (pc[pos] || 0) + 1; proj.set(normKey(p.name), { rk: pos + pc[pos], pts: v, out: p.out }); });
    const of = name => { const k = normKey(name); return { dyn: dyn.get(k) || null, proj: proj.get(k) || null }; };
    // HTML-Badge: „WR25 · Proj WR18“
    const tag = name => {
      const r = of(name); if (!r.dyn && !r.proj) return '';
      const t = `Dyn = Positionsrang nach Trade-Wert${r.proj ? ` · Proj = Positionsrang nach Punkten pro Spiel ab jetzt (${r.proj.pts.toFixed(1).replace('.', ',')})${r.proj.out ? ', fällt diese Saison aus' : ''}` : ''}`;
      return `<span class="tr-rk" title="${t}">${r.dyn ? `<b>${r.dyn}</b>` : ''}${r.dyn && r.proj ? ' · ' : ''}${r.proj ? `Proj ${r.proj.rk}` : ''}</span>`;
    };
    return { of, tag, hasProj: proj.size > 0 };
  }
  MFHFB.trade = { valuer, normKey, ranker };

  // ---------- Trade History ----------
  function allTrades(data, season) {
    const teams = data.LEAGUE_TEAMS || [];
    const nameOf = id => (teams.find(x => x.id === id) || {}).name || id;
    // Sleeper: TRADES gehört zur Saison der Liga. ESPN: nach Datum, ab März zählt die neue Saison.
    const seasonOf = t => (data.LEAGUE_INFO ? data.LEAGUE_INFO.season : t.date ? Number(t.date.slice(0, 4)) - (Number(t.date.slice(5, 7)) < 3 ? 1 : 0) : season);
    // TRADES_ARCHIVE = frühere Sleeper-Saisons (jede hat ihre eigene Liga), gleiches Format wie TRADES
    const archived = Object.entries(data.TRADES_ARCHIVE || {}).flatMap(([y, l]) => l.map(t => ({ ...t, season: Number(y) })));
    const out = (data.TRADES || []).concat(archived).map(t => ({
      season: t.season || seasonOf(t), date: t.date, until: t.until, week: t.week, current: true, note: t.note,
      sides: t.multi ? t.multi.map(m => ({ team: m.team, gives: m.gives || [] }))
        : [{ team: t.teamA, gives: t.teamAGives || [] }, { team: t.teamB, gives: t.teamBGives || [] }],
    }));
    // Automatisch erkannte Trades (Foodball, data/trades-auto.js), außer sie stehen schon im Hand-Ledger
    const manual = out.slice();
    (data.TRADES_AUTO || []).forEach(t => {
      const sides = t.sides.map(s => ({ team: nameOf(s.team), gives: s.gives }));
      const same = m => MFHFB.entries.sameTime(m, t.date) && sides.every(s => m.sides.some(x => x.team === s.team))
        && sides.some(s => s.gives.some(g => m.sides.some(x => x.team === s.team && x.gives.some(y => normKey(y) === normKey(g)))));
      if (!manual.some(same)) out.push({ season: seasonOf(t), date: t.date, week: t.week, current: true, auto: true, note: sides.some(s => !s.gives.length) ? 'Für eine Seite kennt ESPN keinen Gegenwert. Künftige Picks führt ESPN nicht, die trägt der Commish nach.' : undefined, sides });
    });
    out.sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));
    const hist = data.TRADES_HISTORY || [];
    const bySeason = {};
    hist.forEach(t => { (bySeason[t.season] = bySeason[t.season] || []).push(t); });
    Object.keys(bySeason).map(Number).sort((a, b) => b - a).forEach(s => {
      const list = bySeason[s];
      list.slice().reverse().forEach((t, i) => out.push({
        season: s, nr: list.length - i, total: list.length, note: t.note,
        sides: [{ team: nameOf(t.a), gives: t.aGives || [] }, { team: nameOf(t.b), gives: t.bGives || [] }],
      }));
    });
    return out;
  }

  function historyPage(ctx) {
    const { data, ui, params, href } = ctx;
    const e = ui.esc;
    const d = MFHFB.draft.normalize(data);
    const season = d.season || new Date().getFullYear();
    const all = allTrades(data, season);
    if (!all.length) return ui.empty('Noch keine Trades', 'Es wurde noch nichts getradet.', '📜');
    const seasons = [...new Set(all.map(t => t.season))].sort((a, b) => b - a);
    const sel = seasons.includes(Number(params[0])) ? Number(params[0]) : 'all';
    // Team-Filter: #/<liga>/tradehistory/<saison|all>/<team-id>
    const teamsAll = (data.LEAGUE_TEAMS || []).slice().sort((a, b) => String(a.name).localeCompare(String(b.name), 'de'));
    const selTeam = teamsAll.find(t => t.id === params[1]) || null;
    const inSeason = sel === 'all' ? all : all.filter(t => t.season === sel);
    const list = selTeam ? inSeason.filter(t => t.sides.some(s => s.team === selTeam.name)) : inSeason;
    const hrefH = (y, team) => team ? href('tradehistory', y, team) : (y === 'all' ? href('tradehistory') : href('tradehistory', y));
    const seasonLabel = y => (data.TRADES_HISTORY_SEASONS && data.TRADES_HISTORY_SEASONS[y]) || `Saison ${y}`;
    const tByName = {}; (data.LEAGUE_TEAMS || []).forEach(t => { tByName[t.name] = t; });
    const slots = MFHFB.draft.pickSlots(ctx);
    const val = valuer(data, slots);
    const lastUsed = d.hasResults ? season : season - 1;
    const slotTag = a => a.slot ? ` <small class="muted">${a.slot}</small>` : '';

    const counts = {};
    (data.LEAGUE_TEAMS || []).forEach(t => { counts[t.name] = 0; });
    inSeason.forEach(t => t.sides.forEach(s => { counts[s.team] = (counts[s.team] || 0) + 1; }));
    const ranked = Object.entries(counts).sort((a, b) => b[1] - a[1]);
    const max = Math.max(1, ...ranked.map(r => r[1]));

    const card = t => {
      // Ausgewähltes Team zuerst
      const ordered = selTeam ? t.sides.slice().sort((a, b) => (b.team === selTeam.name) - (a.team === selTeam.name)) : t.sides;
      const sides = ordered.map(s => {
        const assets = s.gives.map(a => ({ text: a, ...val.asset(a, lastUsed, s.team) }));
        const known = assets.filter(a => a.value != null);
        return { ...s, assets, total: known.reduce((x, a) => x + a.value, 0), complete: known.length === assets.length };
      });
      // "Gewinner heute" nur bei 2 Seiten und vollständig bewertbaren Assets
      let verdict = '';
      if (sides.length === 2 && sides.every(s => s.complete) && (sides[0].total || sides[1].total)) {
        const [a, b] = sides;
        const pct = Math.round(Math.abs(a.total - b.total) / Math.max(a.total, b.total, 1) * 100);
        // Wer mehr BEKOMMEN hat, hat gewonnen: A bekommt, was B gibt.
        verdict = pct <= FAIR_PCT ? `<span class="tv-fair">Heute ausgeglichen (${pct} %)</span>`
          : `<span class="tv-win">Heute vorne: ${e((tByName[b.total > a.total ? a.team : b.team] || {}).emoji || '')} ${e(b.total > a.total ? a.team : b.team)} (+${pct} %)</span>`;
      }
      const when = t.current ? `${t.date ? new Date(t.date + 'T12:00:00').toLocaleDateString('de-DE', { day: '2-digit', month: 'long', year: 'numeric' }) : ''}${t.week != null ? ` · Woche ${t.week}` : ''}`
        : `${seasonLabel(t.season)} · Trade ${t.nr} von ${t.total}`;
      return `<div class="card trade-card">
        <div class="trade-when">${e(when)}${t.auto ? ' <span class="trade-auto" title="Automatisch aus den ESPN-Kadern erkannt">auto</span>' : ''}${verdict ? ` · ${verdict}` : ''}</div>
        <div class="trade-sides">${sides.map(s => `
          <div class="trade-side${selTeam && s.team === selTeam.name ? ' trade-side-me' : ''}">
            <div class="trade-team">${e((tByName[s.team] || {}).emoji || '🏈')} ${e(s.team)} <span>gibt</span></div>
            ${s.assets.length ? s.assets.map(a => `<div class="trade-asset"><span>${e(a.text)}${slotTag(a)}</span><span class="muted">${a.value != null ? fmt(a.value) : a.past ? 'eingelöst' : '–'}</span></div>`).join('') : '<div class="trade-asset muted">— nichts —</div>'}
            ${s.assets.length ? `<div class="trade-asset trade-sum"><span>Wert heute</span><span>${fmt(s.total)}${s.complete ? '' : '*'}</span></div>` : ''}
          </div>`).join('')}
        </div>
        ${t.note ? `<div class="trade-note">ℹ️ ${e(t.note)}</div>` : ''}
      </div>`;
    };

    // Bilanz für das ausgewählte Team: alles Bekommene und Abgegebene
    let bilanz = '';
    if (selTeam) {
      const got = [], gave = [];
      list.forEach(t => {
        const when = t.current ? (t.date ? new Date(t.date + 'T12:00:00').toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit', year: '2-digit' }) : String(t.season)) : String(t.season);
        const multi = t.sides.length > 2;
        t.sides.forEach(s => s.gives.forEach(a => {
          const row = { text: a, when, from: s.team, multi, ...val.asset(a, lastUsed, s.team) };
          if (s.team === selTeam.name) gave.push(row); else got.push(row);
        }));
      });
      const sum = rows => rows.reduce((x, r) => x + (r.value || 0), 0);
      const col = (title, rows, other) => `<div class="tb-col"><div class="tb-head">${title} <span class="muted">(${rows.length})</span></div>
        ${rows.length ? rows.map(r => `<div class="trade-asset"><span>${e(r.text)}${slotTag(r)} <small class="muted">· ${e(r.when)}${other ? ` · ${e((tByName[r.from] || {}).emoji || '')} ${e(r.from)}` : ''}${r.multi && other ? ' ¹' : ''}</small></span><span class="muted">${r.value != null ? fmt(r.value) : r.past ? 'eingelöst' : '–'}</span></div>`).join('') : '<div class="trade-asset muted">— nichts —</div>'}
        <div class="trade-asset trade-sum"><span>Wert heute</span><span>${fmt(sum(rows))}</span></div></div>`;
      const net = sum(got) - sum(gave);
      const hasMulti = got.some(r => r.multi);
      bilanz = `<div class="card trade-bilanz">
        <div class="card-head"><h2>${e(selTeam.emoji || '🏈')} ${e(selTeam.name)} · ${list.length} Trade${list.length === 1 ? '' : 's'}${sel === 'all' ? '' : ' ' + sel}</h2></div>
        <div class="tb-net ${net >= 0 ? 'pos' : 'neg'}">Bilanz heute: ${net >= 0 ? '+' : '−'}${fmt(Math.abs(net))}</div>
        <div class="tb-cols">${col('📥 Bekommen', got, true)}${col('📤 Abgegeben', gave, false)}</div>
        ${got.concat(gave).some(r => r.value == null) ? '<div class="small muted">Eingelöste Picks und nicht bewertbare Spieler zählen in der Bilanz mit 0.</div>' : ''}
        ${hasMulti ? '<div class="small muted">¹ Mehr-Team-Trade: Sleeper zeigt nicht, wer was bekommt; gezählt ist alles, was die anderen Teams abgegeben haben.</div>' : ''}
      </div>`;
    }

    let chronik = '';
    seasons.filter(y => sel === 'all' || y === sel).forEach(y => {
      const items = list.filter(t => t.season === y);
      if (!items.length) return;
      chronik += `<h2 class="group-title">${e(seasonLabel(y))} <span>${items.length} Trade${items.length === 1 ? '' : 's'}</span></h2>${items.map(card).join('')}`;
    });

    return `
      <div class="page-head">
        <h1 class="page-title display">📜 Trade History</h1>
        <div class="page-sub">${all.length} Trades<span class="explain"> · „Wert heute“ = aktueller Wert der abgegebenen Spieler und Picks, Mix aus ${val.sources.length} Quellen (siehe Trade Analyzer) (* = nicht alle Assets bewertbar)${slots ? ` · die Zahl hinter einem Pick ist sein Platz im Draft ${slots.year}, z. B. 1.08` : ''}</span> ${MFHFB.entries.button(ctx.league, 'trade', 'Trade eintragen')}</div>
      </div>
      ${seasons.length > 1 ? `<div class="week-picker">
        <a class="week-btn done${sel === 'all' ? ' active' : ''}" href="${hrefH('all', selTeam && selTeam.id)}">Alle</a>
        ${seasons.map(y => `<a class="week-btn done${sel === y ? ' active' : ''}" href="${hrefH(y, selTeam && selTeam.id)}">${y}</a>`).join('')}
      </div>` : ''}
      <div class="th-filter">
        <select class="tr-select" data-th-team aria-label="Team filtern">
          <option value="${hrefH(sel)}">🔎 Alle Teams</option>
          ${teamsAll.map(t => `<option value="${hrefH(sel, t.id)}"${selTeam && selTeam.id === t.id ? ' selected' : ''}>${e(t.emoji || '🏈')} ${e(t.name)} (${counts[t.name] || 0})</option>`).join('')}
        </select>
        ${selTeam ? `<a class="th-reset" href="${hrefH(sel)}">✕ Filter aufheben</a>` : ''}
      </div>
      <div class="trade-layout">
        <div class="trade-main">${bilanz}${chronik || (selTeam ? ui.empty('Keine Trades', `${selTeam.name} hat ${sel === 'all' ? 'noch' : 'in ' + sel} nicht getradet.`, '📜') : '')}</div>
        <aside class="card trade-counter">
          <div class="card-head"><h2>🔥 Trade-Aktivität${sel === 'all' ? '' : ' ' + sel}</h2></div>
          ${ranked.map(([name, n]) => { const tm = tByName[name]; const on = selTeam && selTeam.name === name;
            const inner = `<span class="tc-name">${e((tm || {}).emoji || '🏈')} ${e(name)}</span>
            <span class="tc-bar"><span style="width:${Math.round(n / max * 100)}%"></span></span>
            <span class="tc-n">${n}</span>`;
            return tm ? `<a class="tc-row tc-link${on ? ' active' : ''}" href="${on ? hrefH(sel) : hrefH(sel, tm.id)}" title="${on ? 'Filter aufheben' : 'Nur Trades von ' + e(name)}">${inner}</a>` : `<div class="tc-row">${inner}</div>`; }).join('')}
        </aside>
      </div>`;
  }

  // ---------- Trade Analyzer ----------
  const emptyTrade = () => ({ teamA: '', teamB: '', A: [], B: [] });
  const tradeState = ctx => ({ ...emptyTrade(), ...ctx.store.getJSON('trade', {}) });

  // Pick im Trade: name = „<Ursprungsteam> <Jahr> <Runde>“
  const pickOrigin = a => String(a.name || '').replace(` ${a.year} ${a.round}`, '');
  function assetValue(val, a) {
    if (a.kind === 'pick') return val.pickValue(a.year, a.round, pickOrigin(a)) || 0;
    const p = val.player(a.name);
    return p ? p.avg : 0;
  }

  // Dieselbe Rechnung für jede Quelle einzeln: { s, a, b } = Summe Seite A/B; null, wenn dort ein nennenswertes Teil fehlt
  function perSource(val, st) {
    const inSrc = (a, i) => (a.kind === 'pick' ? val.pickValue(a.year, a.round, pickOrigin(a), i) : ((val.player(a.name) || {}).src || [])[i] ?? null);
    return val.sources.map(s => {
      const sum = side => st[side].reduce((acc, a) => {
        const v = inSrc(a, s.i), mix = assetValue(val, a);
        return acc == null || (v == null && mix >= 300) ? null : acc + (v ?? mix);
      }, 0);
      return { s, a: sum('A'), b: sum('B') };
    });
  }

  const assetLabel = (val, a) => (a.kind === 'pick' ? `${pickOrigin(a)} ${a.year} ${val.pickLabel(a.year, a.round, pickOrigin(a)) || a.round}` : a.name);
  const pctDiff = (a, b) => Math.round(Math.abs(a - b) / Math.max(a, b, 1) * 100);

  // Ergebnis unter den beiden Spalten: links Team A, rechts Team B, jeweils mit dem, was das Team BEKOMMT.
  // Darunter dieselbe Aufteilung je Quelle: Balken auf der Seite, die dort mehr bekommt.
  function resultCard(e, val, st, teams, tA, tB) {
    const gets = { A: { list: st.B, sum: tB }, B: { list: st.A, sum: tA } }, fair = pctDiff(tA, tB) <= FAIR_PCT;
    const half = k => {
      const g = gets[k], diff = g.sum - gets[k === 'A' ? 'B' : 'A'].sum, win = diff > 0 && !fair;
      return `<div class="tr-res-side${win ? ' win' : ''}">
        <div class="tr-res-team">${e((teams[k] || {}).emoji || '')} ${e(st['team' + k] || 'Team ' + k)}</div>
        <div class="tr-pool-label">bekommt</div>
        <div class="tr-res-list">${g.list.map(a => `<div><span>${e(assetLabel(val, a))}</span><b>${fmt(assetValue(val, a))}</b></div>`).join('') || '<div class="muted">noch nichts</div>'}</div>
        <div class="tr-res-sum"><b>${fmt(g.sum)}</b> <span class="${win ? 'up' : 'muted'}">${diff > 0 ? `▲ ${fmt(diff)} mehr` : diff < 0 ? `▼ ${fmt(-diff)} weniger` : 'gleich viel'}</span></div>
      </div>`;
    };
    const rows = tA && tB ? perSource(val, st).map(({ s, a, b }) => {
      const ok = a != null && b != null && Math.max(a, b) > 0, pct = ok ? pctDiff(a, b) : 0;
      return { s, ok, A: b, B: a, pct, fair: pct <= FAIR_PCT, lead: !ok || a === b ? '' : b > a ? 'A' : 'B' };
    }) : [];
    const wins = k => rows.filter(r => r.lead === k && !r.fair).length;
    const value = (r, k) => `<span class="${r.lead === k && !r.fair ? 'up' : ''}">${r.ok ? fmt(r[k]) : '–'}</span>`;
    const bar = (r, k) => `<span class="tr-res-bar ${k}">${r.lead === k ? `<i class="${r.fair ? 'fair' : ''}" style="width:${Math.max(4, Math.min(100, r.pct * 2))}%"></i>` : ''}</span>`;
    return `<div class="card tr-res">
      <div class="card-head"><h2>⚖️ Wer bekommt mehr Value?</h2></div>
      <div class="tr-res-halves">${half('A')}${half('B')}</div>
      <div class="tr-res-scale"><i class="${tB > tA && !fair ? 'win' : ''}" style="flex:${tB || 0.0001}"></i><i class="${tA > tB && !fair ? 'win' : ''}" style="flex:${tA || 0.0001}"></i><u></u></div>
      ${rows.length ? `<div class="tr-res-src">
        <div class="tr-res-row head"><b>${wins('A')}×</b><span>vorn</span><span>Quellen einzeln</span><span>vorn</span><b>${wins('B')}×</b></div>
        ${rows.map(r => `<div class="tr-res-row${r.ok ? '' : ' na'}"${r.ok ? '' : ` title="${e(r.s.name)} führt nicht alle Teile dieses Trades."`}>${value(r, 'A')}${bar(r, 'A')}<span class="q">${e(r.s.short || r.s.name)}</span>${bar(r, 'B')}${value(r, 'B')}</div>`).join('')}
      </div>` : ''}
      <div class="cs-foot explain">Links und rechts steht, was jedes Team bekommt. Der Balken zeigt, wer bei welcher Quelle mehr Value bekommt: grün = klar mehr, grau = fair (bis ${FAIR_PCT} % Unterschied). Strich = die Quelle führt nicht alle Teile.</div>
    </div>`;
  }

  // Punkte pro Woche mit der besten Aufstellung (Erwartung pro Spiel ab jetzt, ohne K und D/ST)
  function lineupPoints(eng, data, team, remove, add) {
    const rm = new Set(remove.map(normKey));
    return eng.bestLineupPoints(((data.ROSTERS_LIVE || {})[team.id] || []).filter(p => !rm.has(normKey(p.name)))
      .concat(add.map(n => { const p = eng.proj.get(n); return { name: n, pos: p ? p.pos : '' }; })), ['K', 'DST']);
  }

  function analyzerPage(ctx) {
    const { data, ui, league } = ctx;
    const e = ui.esc;
    const slots = MFHFB.draft.pickSlots(ctx);
    const val = valuer(data, slots);
    if (!val.list.length) return ui.empty('Keine Trade-Werte', 'TRADE_VALUES fehlt für diese Liga.', '⚖️');
    const st = tradeState(ctx);
    const rk = ranker(data);
    const teams = data.LEAGUE_TEAMS || [];
    const byName = n => teams.find(t => t.name === n);
    const d = MFHFB.draft.normalize(data);
    const futureYears = Object.keys(d.future).map(Number).sort((a, b) => a - b);
    const rounds = MFHFB.draft.futureRounds(league, d);
    const has = (side, a) => st[side].some(x => x.kind === a.kind && x.name === a.name);

    const full = val.sources.filter(q => q.w >= 1).map(q => q.name), part = val.sources.filter(q => q.w < 1).map(q => q.name);

    const column = side => {
      const teamName = st['team' + side];
      const team = byName(teamName);
      const assets = st[side];
      const total = assets.reduce((s, a) => s + assetValue(val, a), 0);
      let pool = '';
      if (team) {
        const roster = ((data.ROSTERS_LIVE || {})[team.id] || [])
          .map(p => ({ name: p.name, pos: p.pos, v: (val.player(p.name) || {}).avg || 0, dyn: rk.of(p.name).dyn }))
          .sort((a, b) => b.v - a.v);
        const first = p => { const s = val.slotOf(p.year, p.origin, p.round); return s ? s.slots[0] : 0; };
        const picks = futureYears.flatMap(y => MFHFB.draft.picksHeld(d, teams, team.name, y, rounds)
          .map(p => ({ kind: 'pick', year: y, round: p.round, origin: p.origin, name: `${p.origin} ${y} ${p.round}` }))
          .sort((a, b) => rounds.indexOf(a.round) - rounds.indexOf(b.round) || first(a) - first(b)));
        pool = `<div class="no-share">
          <div class="tr-pool-label">Kader</div>
          <div class="tr-pool">${roster.map(p => { const a = { kind: 'player', name: p.name }; return `<button type="button" class="tr-chip${has(side, a) ? ' on' : ''}" data-toggle="${side}" data-kind="player" data-name="${e(p.name)}"><span class="pos pos-${e(String(p.pos || '').replace(/[^A-Z]/gi, ''))}">${e(p.dyn || p.pos || '')}</span> ${e(p.name)} <small>${p.v ? fmt(p.v) : '–'}</small></button>`; }).join('')}</div>
          ${picks.length ? `<div class="tr-pool-label">Picks</div>
          <div class="tr-pool">${picks.map(p => `<button type="button" class="tr-chip pick${has(side, p) ? ' on' : ''}" data-toggle="${side}" data-kind="pick" data-name="${e(p.name)}" data-year="${p.year}" data-round="${p.round}">${p.year} ${val.pickLabel(p.year, p.round, p.origin) || p.round}${p.origin !== team.name ? ` <small>via ${e(p.origin)}</small>` : ''} <small>${fmt(val.pickValue(p.year, p.round, p.origin) || 0)}</small></button>`).join('')}</div>` : ''}</div>`;
      }
      return `<div class="card tr-col">
        <div class="card-head"><h2>Team ${side} gibt</h2></div>
        <div class="tr-body">
          <select class="tr-select" data-team="${side}" aria-label="Team ${side}">
            <option value="">— Team wählen —</option>
            ${teams.map(t => `<option value="${e(t.name)}"${t.name === teamName ? ' selected' : ''}>${e(t.emoji || '')} ${e(t.name)}${t.owner ? ' (' + e(t.owner) + ')' : ''}</option>`).join('')}
          </select>
          <div class="tr-search no-share"><input type="search" placeholder="Beliebigen Spieler suchen …" data-search="${side}" autocomplete="off"><div class="tr-suggest" data-suggest="${side}" hidden></div></div>
          <div class="tr-assets">${assets.length ? assets.map((a, i) => `<div class="tr-asset"><span>${e(assetLabel(val, a))}${a.kind === 'player' ? ' ' + rk.tag(a.name) : ''}</span><span class="muted">${fmt(assetValue(val, a))}</span><button type="button" class="no-share" data-remove="${side}" data-idx="${i}" aria-label="Entfernen">✕</button></div>`).join('') : '<div class="muted tr-empty">Noch nichts ausgewählt.</div>'}</div>
          <div class="tr-total">Gesamtwert <b>${fmt(total)}</b></div>
          ${pool}
        </div>
      </div>`;
    };

    const tA = st.A.reduce((s, a) => s + assetValue(val, a), 0);
    const tB = st.B.reduce((s, a) => s + assetValue(val, a), 0);
    let verdict;
    if (!tA && !tB) verdict = 'Zu beiden Seiten Spieler oder Picks hinzufügen, um den Trade zu bewerten.';
    else {
      const diff = Math.abs(tA - tB), pct = pctDiff(tA, tB);
      // Team A GIBT tA und BEKOMMT tB → begünstigt ist, wer mehr bekommt
      verdict = pct <= FAIR_PCT ? `✅ Fairer Trade (Unterschied ${pct}\u00a0%)`
        : `⚖️ Begünstigt <b>${e(tB > tA ? (st.teamA || 'Team A') : (st.teamB || 'Team B'))}</b> (Unterschied ${pct}\u00a0%, ${fmt(diff)}\u00a0Punkte)`;
    }

    let impact = '';
    const A = byName(st.teamA), B = byName(st.teamB);
    if (A && B && data.PLAYER_PROJECTIONS) {
      const eng = MFHFB.nflMatchupEngine.create({ projections: data.PLAYER_PROJECTIONS, slots: league.lineupSlots || (data.LEAGUE_INFO && data.LEAGUE_INFO.rosterPositions) || null });
      const pA = st.A.filter(a => a.kind === 'player').map(a => a.name), pB = st.B.filter(a => a.kind === 'player').map(a => a.name);
      const base = teams.map(t => ({ name: t.name, total: lineupPoints(eng, data, t, [], []) }));
      const rank = (list, n) => list.slice().sort((a, b) => b.total - a.total).findIndex(x => x.name === n) + 1;
      const nA = lineupPoints(eng, data, A, pA, pB), nB = lineupPoints(eng, data, B, pB, pA);
      const after = base.map(t => t.name === A.name ? { ...t, total: nA } : t.name === B.name ? { ...t, total: nB } : t);
      const row = (t, now) => {
        const was = base.find(x => x.name === t.name).total, diff = now - was;
        const r0 = rank(base, t.name), r1 = rank(after, t.name), rd = r0 - r1;
        return `<div class="tr-impact-row"><b>${e(t.emoji || '')} ${e(t.name)}</b>
          <span>${ui.num(was)} → ${ui.num(now)} Punkte <span class="${Math.abs(diff) < 0.05 ? 'muted' : diff > 0 ? 'up' : 'down'}">${ui.signed(diff)}</span></span>
          <span>Rang #${r0} → #${r1} ${rd > 0 ? `<span class="up">▲ ${rd}</span>` : rd < 0 ? `<span class="down">▼ ${-rd}</span>` : '<span class="muted">–</span>'}</span></div>`;
      };
      impact = `<h2 class="group-title">${ui.tip('📈 Beste Aufstellung pro Woche', 'Punkte pro Woche mit der besten Aufstellung vor und nach dem Trade, ohne K und D/ST. Grundlage ist die Erwartung pro Spiel ab jetzt (Seite Spieler → Projektion). Wer für den Rest der Saison ausfällt, zählt 0. Picks und Taxi Squad fließen nicht ein.')}</h2>
        <div class="card tr-impact">${row(A, nA)}${row(B, nB)}</div>`;
    } else if (!A || !B) {
      impact = '<div class="page-sub" style="margin-top:12px">Team A und Team B wählen, um die geschätzte Punkte- und Rang-Auswirkung zu sehen.</div>';
    }

    return `
      <div class="page-head">
        <h1 class="page-title display">⚖️ Trade Analyzer</h1>
        <div class="page-sub explain">Werte = Mix aus ${val.sources.length} Quellen${data.TRADE_VALUES_META ? ` (Stand ${new Date(data.TRADE_VALUES_META.updated).toLocaleDateString('de-DE')}, wöchentlich)` : ''}: ${full.join(', ')}${part.length ? ` zählen voll, ${part.join(', ')} zusammen wie eine` : ''}. Alle liegen auf einer Skala, der wertvollste Spieler bei rund 10.000.</div>
        <div class="page-sub explain">Die Skala ist an echten Dynasty-Trades geeicht: Mehrere mittlere Spieler ergeben zusammen nicht automatisch einen Star.</div>
        <div class="page-sub explain"><b>WR25</b> = Positionsrang nach Trade-Wert${rk.hasProj ? ', Proj = Positionsrang nach Punkten pro Spiel ab jetzt (Liga-Scoring, alle 2 Stunden neu)' : ''}.</div>
        <div class="page-sub explain">${slots ? `Picks ${slots.year} zählen nach ihrem Platz, z. B. 1.08.${slots.open ? ' Sind noch mehrere Plätze möglich (1.10/11), zählt der Schnitt daraus.' : ''} Spätere Picks zählen als Mitte ihrer Runde.` : 'Picks zählen als Mitte ihrer Runde.'}${teams.length > 12 ? ` Die Quellen rechnen mit 12 Teams: Ein 1.13 aus dieser ${teams.length}er-Liga ist dort ein 2.01.` : ''}</div>
      </div>
      <div class="tr-share" data-share="Trade"${tA || tB ? ' data-share-width="520"' : ''}>
      <div class="note tr-verdict tr-verdict-top">${verdict}</div>
      <div class="tr-cols${tA || tB ? ' no-share' : ''}">${column('A')}${column('B')}</div>
      ${tA || tB ? resultCard(e, val, st, { A, B }, tA, tB) : ''}
      </div>
      ${(st.A.length || st.B.length || st.teamA || st.teamB) ? '<div class="tr-actions"><button type="button" class="seg-btn" data-reset>↺ Neuer Trade</button></div>' : ''}
      ${impact}
      <div class="page-sub" style="margin-top:18px">Quellen: ${val.sources.map(q => `<a href="${e(q.url)}" target="_blank" rel="noopener">${q.key === 'ra' ? 'Values by RosterAudit.com' : e(q.name)}</a>`).join(' · ')}<br>Zum Gegenchecken: <a href="https://dynasty-daddy.com/trade-calculator" target="_blank" rel="noopener">Dynasty Daddy</a> · <a href="https://keeptradecut.com/trade-calculator" target="_blank" rel="noopener">KeepTradeCut</a></div>`;
  }

  function analyzerMount(root, ctx) {
    const save = st => { ctx.store.setJSON('trade', st); ctx.refresh(); };
    const val = valuer(ctx.data);
    const rk = ranker(ctx.data);
    root.querySelectorAll('[data-team]').forEach(sel => sel.addEventListener('change', () => {
      const st = tradeState(ctx); const side = sel.dataset.team;
      if (st['team' + side] !== sel.value) st[side] = st[side].filter(a => a.kind !== 'pick'); // Picks gehören zum alten Team
      st['team' + side] = sel.value; save(st);
    }));
    root.querySelectorAll('[data-toggle]').forEach(b => b.addEventListener('click', () => {
      const st = tradeState(ctx), side = b.dataset.toggle;
      const a = b.dataset.kind === 'pick'
        ? { kind: 'pick', name: b.dataset.name, year: Number(b.dataset.year), round: b.dataset.round }
        : { kind: 'player', name: b.dataset.name };
      const i = st[side].findIndex(x => x.kind === a.kind && x.name === a.name);
      if (i > -1) st[side].splice(i, 1); else st[side].push(a);
      save(st);
    }));
    root.querySelectorAll('[data-remove]').forEach(b => b.addEventListener('click', () => {
      const st = tradeState(ctx); st[b.dataset.remove].splice(Number(b.dataset.idx), 1); save(st);
    }));
    const reset = root.querySelector('[data-reset]');
    if (reset) reset.addEventListener('click', () => save(emptyTrade()));
    root.querySelectorAll('[data-search]').forEach(input => {
      const side = input.dataset.search;
      const box = root.querySelector(`[data-suggest="${side}"]`);
      input.addEventListener('input', () => {
        const q = normKey(input.value);
        if (!q) { box.hidden = true; box.innerHTML = ''; return; }
        const hits = val.list.filter(p => normKey(p.name).includes(q)).slice(0, 8);
        box.innerHTML = hits.map(p => `<button type="button" class="tr-sug" data-add="${MFHFB.ui.esc(p.name)}">${MFHFB.ui.esc(p.name)} <small>${MFHFB.ui.esc(p.team || '')} ${MFHFB.ui.esc(rk.of(p.name).dyn || p.pos || '')}${rk.of(p.name).proj ? ' · Proj ' + rk.of(p.name).proj.rk : ''} · ${fmt(p.avg)}</small></button>`).join('') || '<div class="tr-sug muted">Kein Treffer</div>';
        box.hidden = false;
      });
      box.addEventListener('click', ev => {
        const b = ev.target.closest('[data-add]');
        if (!b) return;
        const st = tradeState(ctx);
        if (!st[side].some(x => x.kind === 'player' && x.name === b.dataset.add)) st[side].push({ kind: 'player', name: b.dataset.add });
        save(st);
      });
      input.addEventListener('keydown', ev => {
        if (ev.key === 'Enter') { const first = box.querySelector('[data-add]'); if (first) first.click(); }
        if (ev.key === 'Escape') { box.hidden = true; }
      });
    });
  }

  const DATA = ['teams', 'rosters-live', 'sport:trade-values', 'trades', '?trades-auto', '?trades-archive', '?trades-history', 'draft', '?projections', ...MFHFB.draft.SLOT_DATA];
  MFHFB.pages.register({ id: 'trade', section: 'trade', label: 'Trade Analyzer', icon: '⚖️', applies: { sport: ['nfl'], format: ['Dynasty'] }, data: DATA, render: analyzerPage, mount: analyzerMount });
  MFHFB.pages.register({
    id: 'tradehistory', section: 'trade', label: 'Trade History', icon: '📜', applies: { sport: ['nfl'] }, data: DATA,
    title: ({ params }) => params[0] && params[0] !== 'all' ? `Trade History ${params[0]}` : 'Trade History', render: historyPage,
    mount: (root) => { const s = root.querySelector('[data-th-team]'); if (s) s.addEventListener('change', () => { location.hash = s.value; }); },
  });
})();
