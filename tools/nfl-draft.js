// ============================================================
//  Tools: Draft & Picks (NFL)
// ============================================================
//  #/<liga>/draftboard     → Draft Board der laufenden Saison
//  #/<liga>/keepers        → Keeper-Übersicht (nur Keeper-Ligen)
//  #/<liga>/futurepicks[/<jahr>] → Picks-Übersicht + Future Draft Boards
//
//  MFHFB.draft.normalize(data) liest BEIDE bisherigen Datenvarianten:
//    BWP 2026 (von Hand): DRAFT_ORDER_2026, DRAFT_2026_TEAMS, DRAFT_RESULTS_2026,
//                  TRADED_PICKS_2026, MAX_KEEPERS, KEEPER_LOCK_DATE. Ab 2027 kommt
//                  data/draft.js aus ESPN und hat dieselben Namen wie bei DOPE.
//    DOPE (Sleeper): DRAFT_SEASON, DRAFT_ORDER, DRAFT_TEAMS, DRAFT_RESULTS,
//                  DRAFT_TYPE, DRAFT_STATUS, TRADED_PICKS_CURRENT
//  Teams werden in den Draft-Daten über den NAMEN referenziert (wie bisher).
// ============================================================

(function () {
  const ROUND_LABELS = ['1st', '2nd', '3rd', '4th', '5th', '6th', '7th', '8th', '9th', '10th'];

  function normalize(d) {
    const suffixed = name => {
      const k = Object.keys(d).find(x => new RegExp(`^${name}_(\\d{4})$`).test(x));
      return k ? { value: d[k], year: Number(k.slice(-4)) } : null;
    };
    const suffixedTeams = Object.keys(d).find(x => /^DRAFT_\d{4}_TEAMS$/.test(x));
    const season = d.DRAFT_SEASON || (suffixed('DRAFT_RESULTS') || suffixed('DRAFT_ORDER') || {}).year ||
      (suffixedTeams ? Number(suffixedTeams.slice(6, 10)) : null);
    const results = d.DRAFT_RESULTS || (suffixed('DRAFT_RESULTS') || {}).value || {};
    const hasResults = Object.keys(results).length > 0, sx = suffixed('TRADED_PICKS');
    let traded = d.TRADED_PICKS_CURRENT || (sx && sx.year === season ? sx.value : []);
    // Handelbare Jahre: vor dem Draft gehört das laufende Jahr noch dazu, nach dem Draft fällt es weg und
    // ein neues kommt hinten dran. Sleeper führt die getradeten Picks des laufenden Drafts getrennt
    // (TRADED_PICKS_CURRENT), Foodball zusammen mit den künftigen (FUTURE_PICKS in trades.js).
    const future = {};
    Object.entries(d.FUTURE_PICKS || {}).forEach(([y, l]) => { if (!season || Number(y) > season - (hasResults ? 0 : 1)) future[y] = l; });
    if (season && !hasResults) {
      if (!future[season]) future[season] = traded.map(p => ({ ...p, round: typeof p.round === 'number' ? ROUND_LABELS[p.round - 1] : p.round }));
      else if (!traded.length) traded = future[season].map(p => ({ ...p, round: parseInt(p.round, 10) }));
    }
    if (season && d.FUTURE_PICKS) for (let y = season + (hasResults ? 1 : 0); y <= season + (hasResults ? 3 : 2); y++) future[y] = future[y] || [];
    return {
      season,
      rounds: d.TOTAL_DRAFT_ROUNDS || 0,
      type: d.DRAFT_TYPE || 'linear',
      date: d.DRAFT_DATE || null,
      order: d.DRAFT_ORDER || (suffixed('DRAFT_ORDER') || {}).value || [],
      teams: d.DRAFT_TEAMS || (suffixedTeams ? d[suffixedTeams] : []) || [],
      results,
      hasResults,
      traded,
      future,
      maxKeepers: d.MAX_KEEPERS || null,
      keeperLock: d.KEEPER_LOCK_DATE || null,
    };
  }

  // Picks, die ein Team in einem Zukunftsjahr hält (eigene + dazugetradete − abgegebene)
  function picksHeld(draft, leagueTeams, teamName, year, rounds) {
    const own = {};
    (draft.future[year] || []).forEach(p => { own[`${p.from}|${p.round}`] = p.owner; });
    const out = [];
    leagueTeams.forEach(origin => rounds.forEach(r => {
      const owner = own[`${origin.name}|${r}`] || origin.name;
      if (owner === teamName) out.push({ round: r, origin: origin.name, isOwn: origin.name === teamName });
    }));
    return out.sort((a, b) => rounds.indexOf(a.round) - rounds.indexOf(b.round));
  }

  const futureRounds = (league, draft) => ROUND_LABELS.slice(0, league.futureRounds || draft.rounds || 4);
  MFHFB.draft = { normalize, picksHeld, futureRounds };

  const byName = teams => { const m = {}; (teams || []).forEach(t => { m[t.name] = t; }); return m; };
  const fmtDay = iso => new Date(iso).toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit', year: 'numeric' });

  // ---------- Draft Board ----------
  function draftboard(ctx) {
    const { data, ui, league } = ctx;
    const e = ui.esc;
    const d = normalize(data);
    if (!d.rounds) return ui.empty('Keine Draft-Daten', 'Für diese Liga liegen noch keine Draft-Daten vor.', '📋');
    const tByName = byName(data.LEAGUE_TEAMS);
    const draftByName = {}; d.teams.forEach(t => { draftByName[t.team] = t; });
    // Reihenfolge der Plattform, sonst die berechnete nach Regelwerk (sobald sie feststeht)
    const O = !d.order.length && !d.hasResults && nextDraftOrder(ctx), auto = O && O.done && O.champ && O.next === d.season ? O.list.map(x => (data.LEAGUE_TEAMS.find(t => t.id === x.id) || {}).name).filter(Boolean) : [];
    const order = d.order.length ? d.order : auto;
    let cols = (order.length ? order : d.teams.map(t => t.team)).filter(n => draftByName[n] || tByName[n]);
    const hasOrder = order.length > 0 && cols.length === (d.teams.length || cols.length);
    if (!cols.length) cols = (data.LEAGUE_TEAMS || []).map(t => t.name);
    const keepers = {}; d.teams.forEach(t => { keepers[t.team] = new Set((t.keepers || []).map(p => p.name)); });
    const n = cols.length;
    const slotOf = (round, i) => (d.type === 'snake' && round % 2 === 0 ? n - 1 - i : i);
    const pickNo = (round, col) => { const x = auto.length ? O.list[col] : null, at = x && inRound(x, round).slots[0]; return `${round}.${String(at || col + 1).padStart(2, '0')}`; };

    const head = `<tr><th class="round-col">Rd.</th>${cols.map((c, i) => {
      const t = tByName[c] || {};
      return `<th class="draft-col"><span class="draft-head">${e(t.emoji || '')} ${e(c)}</span>${hasOrder ? `<small>Pick ${i + 1}</small>` : ''}${t.owner ? `<small>${e(t.owner)}</small>` : ''}</th>`;
    }).join('')}</tr>`;

    const tradedOwner = {};
    d.traded.forEach(p => { tradedOwner[`${p.from}|${p.round}`] = p.owner; });

    let body = '';
    for (let r = 1; r <= d.rounds; r++) {
      let row = `<th class="round-col">R${r}</th>`;
      const cells = new Array(n).fill('');
      if (d.hasResults) {
        const list = d.results[r] || [];
        cols.forEach((colTeam, i) => {
          const col = slotOf(r, i);
          const pick = list[i];
          if (!pick) { cells[col] = `<td><div class="dcell empty">—</div></td>`; return; }
          const traded = pick.team !== cols[col];
          const isKeeper = keepers[pick.team] && keepers[pick.team].has(pick.name);
          const via = traded ? `<small>${e((tByName[pick.team] || {}).emoji || '')} ${e(pick.team)} · via ${e(cols[col])}</small>` : '';
          cells[col] = `<td><div class="dcell${traded ? ' traded' : ''}${isKeeper ? ' keeper' : ''}" title="Pick ${pickNo(r, col)}">
            <span class="dname">${e(pick.name)}${isKeeper ? ' 🔒' : ''}</span>
            <small><span class="pos pos-${e(String(pick.pos || '').replace(/[^A-Z]/gi, ''))}">${e(pick.pos || '')}</span> ${e(pick.nfl || '')}</small>${via}</div></td>`;
        });
      } else {
        // Vor dem Draft: Keeper füllen die letzten Runden, getradete Picks markiert
        cols.forEach((colTeam, i) => {
          const col = slotOf(r, i);
          const team = cols[col];
          const ks = (draftByName[team] && draftByName[team].keepers) || [];
          const start = d.rounds - ks.length + 1;
          const owner = tradedOwner[`${team}|${r}`];
          if (league.keepers && r >= start && ks[r - start]) {
            const p = ks[r - start];
            cells[col] = `<td><div class="dcell keeper${p.tentative ? ' tentative' : ''}"><span class="dname">${e(p.name)} 🔒</span><small>${e(p.pos || '')} ${e(p.nfl || '')}${p.tentative ? ' · vorläufig' : ''}</small></div></td>`;
          } else if (owner) {
            cells[col] = `<td><div class="dcell traded"><span class="dname">${e((tByName[owner] || {}).emoji || '')} ${e(owner)}</span><small>via ${e(team)} · ${pickNo(r, col)}</small></div></td>`;
          } else {
            cells[col] = `<td><div class="dcell open"><span class="dname">Own</span><small>${pickNo(r, col)}</small></div></td>`;
          }
        });
      }
      body += `<tr>${row}${cells.join('')}</tr>`;
    }

    const info = d.hasResults
      ? `Draft ${d.season} abgeschlossen${d.date ? ` (${fmtDay(d.date)})` : ''} · ${d.rounds} Runden · ${n} Teams · ${d.type === 'snake' ? 'Snake' : 'Linear'}<span class="explain">Spalten = ursprünglicher Slot, getradete Picks zeigen das tatsächlich pickende Team.</span>`
      : `Draft ${d.season} noch nicht gelaufen · ${d.rounds} Runden · ${n} Teams<span class="explain">„Own“ = Team hält den Pick selbst${league.keepers ? ', Keeper füllen die letzten Runden' : ''}.</span>`;

    return `
      <div class="page-head">
        <h1 class="page-title display">📋 Draft Board ${e(d.season || '')}</h1>
        <div class="page-sub">${info}</div>
      </div>
      <div class="legend">
        <span><i class="sw traded"></i> Getradeter Pick</span>
        ${league.keepers ? '<span><i class="sw keeper"></i> Keeper</span>' : ''}
      </div>
      <div class="table-wrap draft-wrap"><table class="table draft"${d.rounds <= 6 ? ' data-fs-flip="Team"' : ''}><thead>${head}</thead><tbody>${body}</tbody></table></div>`;
  }

  // ---------- Keeper-Übersicht ----------
  function keepersPage(ctx) {
    const { data, ui, href } = ctx;
    const e = ui.esc;
    const d = normalize(data);
    const tByName = byName(data.LEAGUE_TEAMS);
    if (!d.teams.length) return ui.empty('Keine Keeper-Daten', '', '🔒');
    return `
      <div class="page-head">
        <h1 class="page-title display">🔒 Keeper-Übersicht</h1>
        <div class="page-sub">Draft ${e(d.season || '')}${d.maxKeepers ? ` · max. ${d.maxKeepers} Keeper pro Team` : ''}${d.keeperLock ? ` · Keeper Lock: ${fmtDay(d.keeperLock)}` : ''}<span class="explain"> · Keeper belegen die letzten Runden</span></div>
      </div>
      <div class="team-grid keeper-grid">
        ${d.teams.map(dt => {
          const t = tByName[dt.team] || {};
          const ks = dt.keepers || [];
          const start = d.rounds - ks.length + 1;
          return `<div class="card keeper-card">
            <div class="card-head"><a class="team-cell" href="${t.id ? href('teams', t.id) : '#'}"><span class="team-emoji">${e(t.emoji || '🏈')}</span><span><span class="team-name">${e(dt.team)}</span>${t.owner ? `<span class="team-owner">${e(t.owner)}</span>` : ''}</span></a>
              <span class="keeper-count">${ks.length}${d.maxKeepers ? '/' + d.maxKeepers : ''}</span></div>
            ${ks.length ? ks.map((p, i) => `<div class="keeper-row${p.tentative ? ' tentative' : ''}">
              <span class="keeper-round">R${start + i}</span>
              <span class="keeper-name">${e(p.name)}${p.tentative ? ' <small>vorläufig</small>' : ''}</span>
              <span class="keeper-meta"><span class="pos pos-${e(String(p.pos || '').replace(/[^A-Z]/gi, ''))}">${e(p.pos || '')}</span> ${e(p.nfl || '')}${p.status ? ` <span class="status-tag">${e(p.status)}</span>` : ''}</span>
            </div>`).join('') : '<div class="keeper-row muted">Keine Keeper</div>'}
          </div>`;
        }).join('')}
      </div>`;
  }


  // ---------- Draft-Reihenfolge des nächsten Drafts (15.12.2026) ----------
  // Zwei Regeln, je Liga in js/leagues.js (draftOrder):
  //  'reverse-champ-last' (BWP, Regelwerk Abschnitt 4): umgekehrte Abschlusstabelle der Regular Season,
  //    der Champion rutscht ans Ende, alle hinter ihm rücken nach.
  //  'maxpf-champ-last' (DOPE, Regeln Part I vom 12.09.2026 + Regelwerk Abschnitt 4): Teams ohne
  //    Playoffs zuerst, aufsteigend nach Max PF der Regular Season (niedrigster Max PF = 1.01); danach
  //    die Playoff-Teams außer dem Champion, ebenfalls aufsteigend nach Max PF; Champion pickt zuletzt.
  //    Max PF = Summe der bestmöglichen Aufstellungen bis zur letzten Hauptrundenwoche (data/max-pf.js,
  //    stimmt mit Sleepers „Max PF“ überein, geprüft 15.12.2026).
  // Teams ohne Playoffs stehen damit nach der Hauptrunde fest. Für alle anderen (22.12.2026): Reihenfolge
  // für jeden noch möglichen Champion durchspielen → slots = mögliche Plätze. Nur einer übrig = fix.
  const ORDER_RULES = ['reverse-champ-last', 'maxpf-champ-last'];
  // Noch möglicher Champion = Playoff-Team ohne Niederlage im Turnierbaum
  function aliveTeams(B) {
    const out = new Set();
    B.R.forEach(rd => rd.games.forEach(g => { if (g.winner && g.a && g.b) out.add((g.winner === g.a ? g.b : g.a).id); }));
    return B.seeds.map(x => x.id).filter(id => !out.has(id));
  }
  function nextDraftOrder(ctx) {
    const { data, ui, league } = ctx;
    if (!data.WEEKLY_SCORES || !MFHFB.playoffs) return null;
    const { season, weeks } = ui.seasonWeeks(data.WEEKLY_SCORES);
    if (!season || !weeks.length) return null;
    // Regel je Draft-Jahr: draftOrderFrom { jahr: regel } gilt ab diesem Draft, sonst draftOrder
    const rule = Object.entries(league.draftOrderFrom || {}).filter(([y]) => Number(season) + 1 >= Number(y)).map(x => x[1]).pop() || league.draftOrder;
    if (!ORDER_RULES.includes(rule)) return null;
    const po = MFHFB.playoffs.poOf(league, data);
    if (!po.teams || !po.weekStart) return null;
    const regEnd = Math.min(po.weekStart - 1, weeks[weeks.length - 1]);
    const done = regEnd >= po.weekStart - 1;
    const stand = ui.standings(data.WEEKLY_SCORES, season, regEnd, po.tiebreak === 'h2h' ? 'h2h' : '');
    const B = done ? MFHFB.playoffs.compute(data, ui, season, po, regEnd) : null;
    const rank = {}; stand.forEach((r, i) => { rank[r.teamId] = i + 1; });
    const champ = B && B.champ ? B.champ.id : null;
    const nP = Math.min(po.teams, stand.length);
    const inPO = id => rank[id] <= nP;
    const ids = stand.map(r => r.teamId);
    let maxpf = null;
    if (rule === 'maxpf-champ-last') {
      const W = data.MAX_PF && String(data.MAX_PF.season) === String(season) ? data.MAX_PF.weeks || {} : {};
      maxpf = {};
      Object.keys(W).filter(w => +w <= regEnd).forEach(w => Object.entries(W[w]).forEach(([id, x]) => { maxpf[id] = (maxpf[id] || 0) + (x.max || 0); }));
      if (!Object.keys(maxpf).length) return null;
    }
    // Reihenfolge, wenn c Champion wird (c = null: noch ohne Champion)
    const orderWith = c => {
      let rev;
      if (maxpf) {
        const byMax = list => list.slice().sort((a, b) => (maxpf[a] || 0) - (maxpf[b] || 0));
        rev = byMax(ids.filter(id => !inPO(id))).concat(byMax(ids.filter(id => inPO(id) && id !== c)));
      } else {
        // Umgekehrte Tabelle, Champion ans Ende, alle anderen rücken nach (Regelwerk Abschnitt 4, Stand 15.12.2026)
        rev = ids.slice().reverse().filter(id => id !== c);
      }
      return c ? rev.concat(c) : rev;
    };
    // Sanktionen (Tanking-Regel, 23.12.2026): Jeder Verstoß ab dem zweiten schiebt die eigenen Picks, die das
    // Team noch hält, einen Platz nach hinten, in jeder Runde. Weggetradete Picks bleiben, wo sie sind.
    // Kommt aus den Einträgen des Commish (✍️ Verwarnung, core/entries.js). Hält ein Team im nächsten Draft gar
    // keine eigenen Picks, gilt die Sanktion laut Regelwerk erst im ersten Draft danach → Hinweis im Tooltip,
    // der Commish trägt sie dann in der neuen Saison noch einmal ein.
    const pen = (data.DRAFT_PENALTIES || {})[season] || {}, nameOf = id => ((data.LEAGUE_TEAMS || []).find(t => t.id === id) || {}).name;
    const gone = Object.keys(pen).length ? new Set((normalize(data).future[Number(season) + 1] || []).filter(p => p.owner !== p.from).map(p => `${p.from}|${parseInt(p.round, 10)}`)) : null;
    function slide(o, r) {
      if (!r || !gone) return o;
      const a = o.slice();
      o.filter(id => pen[id] && !gone.has(`${nameOf(id)}|${r}`)).reverse().forEach(id => { for (let k = 0, i = a.indexOf(id); k < pen[id] && i < a.length - 1; k++, i++) [a[i], a[i + 1]] = [a[i + 1], a[i]]; });
      return a;
    }
    // Gleicher Max PF (DOPE: Regel noch offen, Regelwerk Abschnitt 9)
    const sameMax = (a, b) => !!maxpf && inPO(a) === inPO(b) && Math.abs((maxpf[a] || 0) - (maxpf[b] || 0)) < 0.005;
    const rev = orderWith(champ);
    const ties = [];
    for (let i = 1; i < rev.length; i++) if (rev[i] !== champ && sameMax(rev[i - 1], rev[i])) ties.push([rev[i - 1], rev[i]]);
    // Mögliche Plätze: cases[team][platz] = Champions, bei denen es dieser Platz wird; p = Anteil der Fälle
    const alive = !done ? [] : champ ? [champ] : B ? aliveTeams(B) : [];
    // r = Runde mit Sanktionen, 0 = Grundreihenfolge
    const spread = r => {
      const cases = {}, share = {};
      alive.forEach(c => {
        const o = slide(orderWith(c), r);
        for (let i = 0; i < o.length;) {
          let k = i + 1;
          while (k < o.length && o[k] !== c && sameMax(o[k - 1], o[k])) k++; // Gleichstand: jeder Platz der Gruppe möglich
          for (let t = i; t < k; t++) for (let x = i; x < k; x++) {
            const cs = (cases[o[t]] = cases[o[t]] || {}), sh = (share[o[t]] = share[o[t]] || {});
            (cs[x + 1] = cs[x + 1] || []).push(c);
            sh[x + 1] = (sh[x + 1] || 0) + 1 / alive.length / (k - i);
          }
          i = k;
        }
      });
      return { cases, share };
    };
    const { cases, share } = spread(0), perRound = Object.keys(pen).length ? ROUND_LABELS.map((_, i) => spread(i + 1)) : null;
    const slotsOf = c => Object.keys(c || {}).map(Number).sort((a, b) => a - b);
    const fmt = v => ui.num(v, 1);
    const list = rev.map(id => {
      const mp = maxpf ? ` · Max PF ${fmt(maxpf[id] || 0)}` : '';
      const slots = slotsOf(cases[id]);
      const rounds = perRound && perRound.map(q => { const l = slotsOf(q.cases[id]); return { slots: l, p: q.share[id] || {}, fixed: l.length === 1 }; });
      const none = !!pen[id] && futureRounds(league, normalize(data)).every(r => gone.has(`${nameOf(id)}|${parseInt(r, 10)}`));
      return { id, rounds, pen: pen[id] || 0, penLater: none, playoffs: inPO(id), champ: id === champ, slots, cases: cases[id] || {}, p: share[id] || {}, fixed: slots.length === 1, tie: ties.some(t => t.includes(id)), why: `${id === champ ? '🏆 Champion' : 'Platz ' + rank[id]}${mp}` };
    });
    return { season, next: Number(season) + 1, done, list, rank, nP, champ, alive, rule, regEnd, ties };
  }

  // „1.08“ · „1.10/11“ (kurz) bzw. „1.10 oder 1.11“ (lang)
  const pad2 = n => String(n).padStart(2, '0');
  const slotShort = (round, slots) => `${parseInt(round, 10)}.${slots.map(pad2).join('/')}`;
  const slotLong = (round, slots) => {
    const l = slots.map(x => `${parseInt(round, 10)}.${pad2(x)}`);
    return l.length > 1 ? `${l.slice(0, -1).join(', ')} oder ${l[l.length - 1]}` : l[0] || '';
  };
  // Plätze in einer bestimmten Runde: nur mit Sanktionen anders als in der Grundreihenfolge
  const inRound = (x, round) => (x.rounds && x.rounds[parseInt(round, 10) - 1]) || x;
  // Plätze der Picks im nächsten Draft für andere Seiten (Trade Analyzer, Trade History, Teams, Kader-Check).
  // of(jahr, ursprungsteam, runde) → { slots, p, fixed } oder null, solange die Hauptrunde läuft bzw. für spätere Jahre.
  function pickSlots(ctx) {
    const O = nextDraftOrder(ctx);
    if (!O || !O.done) return null;
    const key = s => String(s || '').trim();
    const by = new Map(), rows = new Map(O.list.map(x => [x.id, x]));
    (ctx.data.LEAGUE_TEAMS || []).forEach(t => { const x = rows.get(t.id); if (x && x.slots.length) by.set(key(t.name), x); });
    return { year: O.next, open: O.list.some(x => !x.fixed), of: (year, name, round) => { const x = Number(year) === O.next ? by.get(key(name)) : null; return x ? inRound(x, round) : null; } };
  }
  // Daten, die eine Seite dafür laden muss
  const SLOT_DATA = ['?weekly-scores', '?schedule', '?league-info', '?playoff-scores', '?sport:matchup-advantage', '?max-pf'];
  Object.assign(MFHFB.draft, { pickSlots, slotShort, slotLong, SLOT_DATA });

  function draftOrderHtml(ctx, d, year, rounds) {
    const { data, ui } = ctx, e = ui.esc;
    const O = nextDraftOrder(ctx);
    if (!O || O.next !== year) return '';
    const teams = data.LEAGUE_TEAMS || [];
    const tById = {}; teams.forEach(t => { tById[t.id] = t; });
    const tByName = byName(teams);
    const owner = {};
    (d.future[year] || []).forEach(p => { owner[`${p.from}|${p.round}`] = p.owner; });
    const n = O.list.length, nNon = n - O.nP;
    // Regeln und Status erklären sich per Hover bzw. Antippen (.info-tip, core/pages.js)
    const tip = lines => `tabindex="0" data-tip="${e(lines.join('\n'))}"`;
    const RULES = O.rule === 'maxpf-champ-last' ? [
      `• Picks 1–${nNon}: Teams ohne Playoffs, niedrigster Max PF zuerst. Diese Picks stehen fest.`,
      `• Picks ${nNon + 1}–${n - 1}: Playoff-Teams ohne den Champion, ebenfalls niedrigster Max PF zuerst.`,
      `• Pick ${n}: der Champion, in jeder Runde als Letzter. Alle Playoff-Teams hinter ihm rücken einen Platz vor.`,
      '• Max PF = bestmögliche Aufstellung jeder Woche, über die Regular Season summiert (wie bei Sleeper unter Standings → Details).',
      '• Der Draft ist linear: jede Runde in derselben Reihenfolge.',
    ] : [
      '• Umgekehrte Abschlusstabelle der Regular Season: Der Letzte pickt zuerst.',
      `• Picks 1–${nNon}: Teams ohne Playoffs. Diese Picks stehen fest.`,
      `• Pick ${n}: der Champion, in jeder Runde als Letzter. Alle Teams hinter ihm rücken einen Platz vor.`,
      '• Der Draft ist linear: jede Runde in derselben Reihenfolge.',
    ];
    if (ctx.league.entries) RULES.push('• Tanking-Regel: Ab dem 2. Verstoß rutschen die eigenen Picks, die das Team noch hält, je einen Platz nach hinten.');
    if (O.done && !O.champ) RULES.push('• „fix“ kann sich nicht mehr ändern. Bei den anderen Teams stehen die noch möglichen Picks da.');
    const names = l => { const n = l.map(id => (tById[id] || {}).name || id).map(v => v.trim()); return n.length > 1 ? `${n.slice(0, -1).join(', ')} oder ${n[n.length - 1]}` : n[0]; };
    const status = x => !O.done || !x.slots.length ? tip(['Noch offen: Die Hauptrunde läuft noch.'])
      : x.champ ? tip(['Steht fest: Der Champion pickt in jeder Runde als Letzter.'])
      : x.fixed ? tip([!x.playoffs ? 'Steht fest: An den Picks der Teams ohne Playoffs ändert sich nichts mehr.'
        : O.champ ? 'Steht fest: Der Champion ist entschieden.' : 'Steht fest: Das Team ist ausgeschieden, und alle, die noch Champion werden können, picken danach.'])
      : x.tie ? tip(['Noch offen: Zwei Teams haben denselben Max PF, die Regel dafür fehlt noch.'])
      : tip(['Noch offen, je nach Champion:', ...x.slots.map(v => `• Pick ${slotShort(1, [v])}: ${names(x.cases[v])}`)]);
    const rows = O.list.map((x, i) => {
      const t = tById[x.id] || { name: x.id, emoji: '' };
      const cells = rounds.map((r, ri) => {
        const o = owner[`${t.name}|${r}`];
        const at = inRound(x, r).slots, pick = slotShort(ri + 1, at.length ? at : [i + 1]);
        return o && o !== t.name
          ? `<td><div class="dcell traded"><small class="muted">${pick}</small> <span class="dname">${e((tByName[o] || {}).emoji || '')} ${e(o)}</span></div></td>`
          : `<td><div class="dcell open"><small class="muted">${pick}</small> <span class="dname">Own</span></div></td>`;
      }).join('');
      const cls = [x.champ && 'do-champ', i === nNon && 'do-cut'].filter(Boolean).join(' ');
      return `<tr${cls ? ` class="${cls}"` : ''}><th class="num">${i + 1}</th><td data-sort-value="${e(t.name)}"><span class="team-cell"><span class="team-emoji">${e(t.emoji || '')}</span><span><span class="team-name">${e(t.name)}</span><span class="team-owner"><span class="do-st info-tip ${x.fixed ? 'in' : 'open'}" ${status(x)}>${x.fixed ? 'fix' : x.slots.length ? slotLong(1, x.slots) : 'vorläufig'}</span><span class="do-sep"> · </span>${e(x.why)}${x.pen ? ` <span class="do-pen info-tip" ${tip([`${x.pen === 1 ? 'Ein Platz' : `${x.pen} Plätze`} nach hinten (Tanking-Regel, ab dem 2. Verstoß).`, x.penLater ? 'Das Team hält in diesem Draft keine eigenen Picks. Die Sanktion gilt deshalb erst im ersten Draft danach, in dem es wieder eigene hat.' : 'Gilt für die eigenen Picks, die das Team noch hält. Weggetradete Picks bleiben an ihrem Platz.'])}>−${x.pen} ⚠️</span>` : ''}</span></span></span></td>${cells}</tr>`;
    }).join('');
    const ties = O.ties.length ? `<div class="card po-warn">⚠️ <b>Gleicher Max PF:</b> ${O.ties.map(([a, b]) => e((tById[a] || {}).name || a) + ' / ' + e((tById[b] || {}).name || b)).join(', ')}. Die Regel dafür ist noch offen (Regelwerk Abschnitt 9).</div>` : '';
    return `
      <h2 class="group-title do-title">Draft-Reihenfolge ${year} <span class="info-tip rule-tip no-share" role="note" aria-label="Regeln zur Draft-Reihenfolge" ${tip(RULES)}>ⓘ Regeln</span><span>${!O.done ? 'Hauptrunde läuft noch' : O.rule === 'maxpf-champ-last' ? 'nach Max PF bis Woche ' + O.regEnd : 'umgekehrte Tabelle nach Woche ' + O.regEnd}</span></h2>
      ${ties}
      <div class="table-wrap" data-share="Draft-Reihenfolge ${year}"><table class="table compact do-table"><thead><tr><th class="num">#</th><th>Team</th>${rounds.map(r => `<th>${e(r)}</th>`).join('')}</tr></thead><tbody>${rows}</tbody></table></div>`;
  }

  // ---------- Future Draft Boards ----------
  function futurePage(ctx) {
    const { data, ui, params, href, league } = ctx;
    const e = ui.esc;
    const d = normalize(data);
    const years = Object.keys(d.future).map(Number).sort((a, b) => a - b);
    if (!years.length) return ui.empty('Keine Zukunfts-Picks', 'Sobald Picks künftiger Jahre bekannt sind, erscheinen sie hier.', '🔮');
    const year = years.includes(Number(params[0])) ? Number(params[0]) : years[0];
    const rounds = futureRounds(league, d);
    const teams = data.LEAGUE_TEAMS || [];
    const tByName = byName(teams);
    const owner = {};
    (d.future[year] || []).forEach(p => { owner[`${p.from}|${p.round}`] = p.owner; });

    const overview = teams.map(t => {
      const cells = years.map(y => {
        const n = picksHeld(d, teams, t.name, y, rounds).length, diff = n - rounds.length;
        return `<td class="num"><b>${n}</b>${diff ? ` <span class="${diff > 0 ? 'up' : 'down'}">${diff > 0 ? '+' : ''}${diff}</span>` : ''}</td>`;
      }).join('');
      return `<tr><td><span class="team-cell"><span class="team-emoji">${e(t.emoji || '')}</span><span class="team-name">${e(t.name)}</span></span></td>${cells}</tr>`;
    }).join('');

    const head = `<tr><th class="round-col">Rd.</th>${teams.map(t => `<th class="draft-col"><span class="draft-head">${e(t.emoji || '')} ${e(t.name)}</span></th>`).join('')}</tr>`;
    const body = rounds.map(r => `<tr><th class="round-col">${r}</th>${teams.map(t => {
      const o = owner[`${t.name}|${r}`];
      return o
        ? `<td><div class="dcell traded"><span class="dname">${e((tByName[o] || {}).emoji || '')} ${e(o)}</span><small>via ${e(t.name)}</small></div></td>`
        : `<td><div class="dcell open"><span class="dname">Own</span></div></td>`;
    }).join('')}</tr>`).join('');

    return `
      <div class="page-head">
        <h1 class="page-title display">🔮 Future Draft Boards</h1>
        <div class="page-sub"><span class="explain">Wer hält welche Picks künftiger Drafts</span> · Runden ${rounds[0]}–${rounds[rounds.length - 1]}</div>
      </div>
      <h2 class="group-title">Picks pro Team <span>Baseline ${rounds.length} pro Jahr</span></h2>
      <div class="table-wrap"><table class="table compact">
        <thead><tr><th>Team</th>${years.map(y => `<th class="num"><a href="${href('futurepicks', y)}">${y}</a></th>`).join('')}</tr></thead>
        <tbody>${overview}</tbody>
      </table></div>
      <h2 class="group-title">Board</h2>
      <div class="week-picker" role="tablist" aria-label="Jahr">
        ${years.map(y => `<a role="tab" class="week-btn done${y === year ? ' active' : ''}" aria-selected="${y === year}" href="${href('futurepicks', y)}">${y}</a>`).join('')}
      </div>
      ${draftOrderHtml(ctx, d, year, rounds)}
      <div class="table-wrap draft-wrap" data-share="Future Picks ${year}"><table class="table draft compact-board"${rounds.length <= 6 ? ' data-fs-flip="Team"' : ''}><thead>${head}</thead><tbody>${body}</tbody></table></div>`;
  }

  const DATA = ['teams', 'draft', 'trades'];
  const DATA_FUT = DATA.concat(MFHFB.draft.SLOT_DATA);
  MFHFB.pages.register({ id: 'draftboard', section: 'draft', label: 'Draft Board', icon: '📋', applies: { sport: ['nfl'] }, data: DATA_FUT, render: draftboard });
  MFHFB.pages.register({ id: 'keepers', section: 'draft', label: 'Keeper', icon: '🔒', applies: { sport: ['nfl'], keepers: [true] }, data: DATA, render: keepersPage });
  MFHFB.pages.register({
    id: 'futurepicks', section: 'draft', label: 'Future Picks', icon: '🔮', applies: { sport: ['nfl'] }, data: DATA_FUT,
    title: ({ params }) => params[0] ? `Future Picks ${params[0]}` : 'Future Picks', render: futurePage,
  });
})();
