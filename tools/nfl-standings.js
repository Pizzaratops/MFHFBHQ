// ============================================================
//  Tool: Standings (Punkte-Ligen)
//  Tabelle nach W-L-T, Punkte (PF) als Tiebreak — gleiche Logik wie die
//  bisherigen BWP/DOPE-Seiten. Liga-spezifische Hinweise (z.B. BWPs
//  eingefrorene W1/W2 nach dem ESPN-Draft-Reset) kommen aus
//  league.notes.standings, nicht aus dem Tool selbst.
//
//  Max PF (25.11.2026): aus data/max-pf.js (scripts/sync-max-pf.js) —
//    - Ansicht "Echt": zusätzliche Spalten Max PF + Effizienz (PF / Max PF)
//    - Ansicht "Perfekte Aufstellung": Bilanz, wenn jedes Team jede Woche
//      optimal aufgestellt hätte (Max PF gegen Max PF des Gegners, bei
//      Median-Ligen zusätzlich gegen den Median der Max-PF-Werte)
//  Wochen ohne Max-PF-Daten (BWP W1/W2) zählen mit den echten Punkten.
// ============================================================

(function () {
  const mode = ctx => (ctx.store && ctx.store.getJSON('standings-view', {}).mode) || 'real';

  function maxModel(data, season, weeks) {
    const M = data.MAX_PF;
    if (!M || !M.weeks || String(M.season) !== String(season)) return null;
    const byTeam = {};
    const perWeek = {};
    let covered = 0;
    weeks.forEach(w => {
      const list = data.WEEKLY_SCORES[season][w] || [];
      const mw = M.weeks[w] || {};
      if (Object.keys(mw).length) covered++;
      const mx = {};
      list.forEach(r => { mx[r.teamId] = mw[r.teamId] ? mw[r.teamId].max : r.points; });
      perWeek[w] = mx;
      list.forEach(r => {
        const t = byTeam[r.teamId] = byTeam[r.teamId] || { max: 0, pf: 0, effPf: 0, effMax: 0, wins: 0, losses: 0, ties: 0 };
        t.max += mx[r.teamId]; t.pf += r.points;
        if (mw[r.teamId]) { t.effPf += r.points; t.effMax += mw[r.teamId].max; }
      });
    });
    return { byTeam, perWeek, covered, missing: weeks.filter(w => !Object.keys(M.weeks[w] || {}).length) };
  }

  function perfectRecords(data, season, weeks, model, median) {
    const rec = {};
    weeks.forEach(w => {
      const mx = model.perWeek[w];
      const vals = Object.values(mx).sort((a, b) => a - b);
      const med = vals.length ? (vals.length % 2 ? vals[(vals.length - 1) / 2] : (vals[vals.length / 2 - 1] + vals[vals.length / 2]) / 2) : 0;
      (data.WEEKLY_SCORES[season][w] || []).forEach(r => {
        const t = rec[r.teamId] = rec[r.teamId] || { wins: 0, losses: 0, ties: 0 };
        const a = mx[r.teamId], b = mx[r.opponentId];
        if (b != null) { if (a > b) t.wins++; else if (a < b) t.losses++; else t.ties++; }
        if (median) { if (a > med) t.wins++; else if (a < med) t.losses++; else t.ties++; }
      });
    });
    return rec;
  }

  MFHFB.pages.register({
    id: 'standings',
    section: 'standings',
    label: 'Standings',
    icon: '📈',
    applies: { scoring: ['points'] },
    data: ['teams', 'weekly-scores', '?league-info', '?max-pf'],
    render(ctx) {
      const { league, data, href, ui } = ctx;
      const e = ui.esc;
      const sw = ui.seasonWeeks(data.WEEKLY_SCORES), season = sw.season, weeks = sw.weeks.filter(w => w <= ui.regEnd(league, data));
      if (!weeks.length) {
        return ui.empty('Noch keine Saisondaten', 'Die Tabelle füllt sich automatisch, sobald Weekly Scores synchronisiert sind.', '📈');
      }
      const lastWeek = Math.min(weeks[weeks.length - 1], ui.regEnd(league, data)); // Playoff-Wochen zählen nicht
      const team = ui.teamIndex(data.LEAGUE_TEAMS);
      const h2h = (league.playoffs || {}).tiebreak === 'h2h';
      const rows = ui.standings(data.WEEKLY_SCORES, season, lastWeek, h2h ? 'h2h' : '');
      const ns = league.notes && league.notes.standings, note = ns && typeof ns === 'object' ? ns[season] : ns; // Text oder { saison: text }
      const median = ui.hasMedian(data.WEEKLY_SCORES, season);
      // Playoff-Linie (11.11.2026): Anzahl aus league.playoffs (ESPN-Ligen, von Hand) oder LEAGUE_INFO (Sleeper)
      const li = (data.LEAGUE_INFO && data.LEAGUE_INFO.settings) || {};
      const po = Object.assign({ teams: li.playoffTeams, weekStart: li.playoffWeekStart }, league.playoffs || {});
      const poNote = po.teams ? `Top ${po.teams} in die Playoffs (Linie)${po.weekStart ? ` · ab Woche ${po.weekStart}` : ''}` : '';

      // H2H- und Median-Bilanz getrennt (29.11.2026): Foodball zeigt „vs Median“ als Bonus-Spalte,
      // Median-Ligen (Sleeper) zeigen zusätzlich die Bilanz ohne Median-Spiel.
      const split = {};
      weeks.forEach(w => {
        const list = data.WEEKLY_SCORES[season][w] || [];
        const vals = list.map(r => r.points).sort((a, b) => a - b);
        const med = vals.length ? (vals.length % 2 ? vals[(vals.length - 1) / 2] : (vals[vals.length / 2 - 1] + vals[vals.length / 2]) / 2) : 0;
        list.forEach(r => {
          const x = split[r.teamId] = split[r.teamId] || { h: { wins: 0, losses: 0, ties: 0 }, m: { wins: 0, losses: 0, ties: 0 } };
          if (r.opponentId != null && r.opponentPoints != null) { if (r.points > r.opponentPoints) x.h.wins++; else if (r.points < r.opponentPoints) x.h.losses++; else x.h.ties++; }
          const mr = r.medianResult || (r.points > med ? 'W' : r.points < med ? 'L' : 'T');
          if (mr === 'W') x.m.wins++; else if (mr === 'L') x.m.losses++; else x.m.ties++;
        });
      });
      const sum = (a, b) => ({ wins: a.wins + b.wins, losses: a.losses + b.losses, ties: a.ties + b.ties });
      const splitCols = median
        ? [['Ohne Median', 'Bilanz nur aus den direkten Duellen, ohne das wöchentliche Spiel gegen den Liga-Median.', x => x.h], ['vs Median', 'Bilanz im wöchentlichen Bonus-Spiel gegen den Liga-Median (obere Hälfte der Wochenpunkte = Sieg).', x => x.m]]
        : [['vs Median', 'Bonus-Bilanz wie bei Sleeper: jede Woche ein Sieg, wenn das Team in der oberen Hälfte der Wochenpunkte liegt, sonst eine Niederlage. Zählt nicht für die Tabelle.', x => x.m], ['Mit Median', 'Bilanz inklusive Bonus-Spiel gegen den Median, so wie sie in einer Sleeper-Liga mit Median-Spiel aussähe. Zählt nicht für die Tabelle.', x => sum(x.h, x.m)]];
      const mm = maxModel(data, season, weeks);
      const view = 'real';
      const pr = mm ? perfectRecords(data, season, weeks, mm, median) : null;
      const eff = id => { const t = mm && mm.byTeam[id]; return t && t.effMax ? (100 * t.effPf / t.effMax) : null; };
      const missNote = mm && mm.missing.length ? ` Für Woche ${mm.missing.join(', ')} gibt es keine Bankdaten, dort zählen die echten Punkte.` : '';
      const seg = '';

      const teamCell = id => {
        const t = team(id);
        return `<td><a class="team-cell" href="${href('teams', id)}">
                  <span class="team-emoji">${e(t.emoji || '')}</span>
                  <span><span class="team-name">${e(t.name)}</span>${t.owner ? `<span class="team-owner">${e(t.owner)}</span>` : ''}</span>
                </a></td>`;
      };

      const head = `
      <div class="page-head">
        <h1 class="page-title display">📈 Standings</h1>
        <div class="page-sub">Stand nach Woche ${lastWeek} · Saison ${e(season)}${poNote ? ' · ' + e(poNote) : ''}${view === 'maxpf' ? '<span class="explain"> · sortiert nach MaxPF</span>' : `<span class="explain"> · sortiert nach Siegen, bei Gleichstand ${h2h ? 'nach Siegquote im direkten Vergleich der punktgleichen Teams (das beste bekommt den Platz, dann wird unter den übrigen neu gerechnet), bei gleicher Quote ' : ''}nach erzielten Punkten</span>`}</div>
      </div>
      ${seg}
      ${median ? `<div class="note explain">Bilanz <b>inkl. Median-Spiel</b>: jede Woche zusätzlich ein Sieg oder eine Niederlage gegen den Liga-Median, wie in Sleeper.</div>` : ''}
      ${note ? `<div class="note">${e(note)}</div>` : ''}`;

      return `${head}
      <div class="table-wrap">
        <table class="table">
          <thead><tr>
            <th class="num">#</th><th>Team</th><th class="num">W-L-T</th>
            ${splitCols.map(([l, t]) => `<th class="num" title="${e(t)}">${l}</th>`).join('')}
            <th class="num">PF</th><th class="num">PA</th><th class="num">Diff</th>
            ${mm ? '<th class="num" title="Perfekte Aufstellung: Bilanz, wenn jedes Team jede Woche optimal aufgestellt hätte (MaxPF gegen MaxPF des Gegners). Kleine Zahl: Siege echt minus Siege perfekt.">Perfekt</th><th class="num" title="MaxPF = Punkte der bestmöglichen Aufstellung jeder Woche (Starter + Bank). Für die Draft-Reihenfolge laut Regelwerk, nicht für Tabelle und Playoffs. Für die Draft-Reihenfolge aufsteigend sortieren (zweimal klicken).">MaxPF</th><th class="num" title="MaxPF pro Woche">Ø MaxPF</th><th class="num" title="Erzielte Punkte geteilt durch MaxPF">Eff.</th>' : ''}
          </tr></thead>
          <tbody>
            ${rows.map((r, i) => {
              const diff = r.pf - r.pa;
              const ef = eff(r.teamId);
              return `<tr${po.teams && i === po.teams - 1 && i < rows.length - 1 ? ' class="po-cut"' : ''}>
                <td class="num rank">${i + 1}</td>
                ${teamCell(r.teamId)}
                <td class="num strong">${ui.record(r)}${r.h2h ? ` <span class="muted" title="Direkter Vergleich unter den Teams mit gleicher Bilanz">(${r.h2h.w}-${r.h2h.l}${r.h2h.t ? '-' + r.h2h.t : ''})</span>` : ''}</td>
                ${splitCols.map(([, , f]) => `<td class="num">${split[r.teamId] ? ui.record(f(split[r.teamId])) : '–'}</td>`).join('')}
                <td class="num">${ui.num(r.pf)}</td>
                <td class="num">${ui.num(r.pa)}</td>
                <td class="num ${diff >= 0 ? 'up' : 'down'}">${ui.signed(diff)}</td>
                ${mm ? (() => { const p = pr[r.teamId], d = p ? (r.wins + r.ties / 2) - (p.wins + p.ties / 2) : 0, mx = mm.byTeam[r.teamId];
                  return `<td class="num" data-sort-value="${p ? p.wins + p.ties / 2 : ''}">${p ? `${ui.record(p)} <span class="${d > 0 ? 'up' : d < 0 ? 'down' : 'muted'}" title="Siege echt minus Siege perfekt">${d > 0 ? '+' + d : d < 0 ? d : '±0'}</span>` : '–'}</td>
                <td class="num strong">${mx ? ui.num(mx.max) : '–'}</td><td class="num">${mx && weeks.length ? ui.num(mx.max / weeks.length) : '–'}</td><td class="num">${ef != null ? ui.num(ef) + ' %' : '–'}</td>`; })() : ''}
              </tr>`;
            }).join('')}
          </tbody>
        </table>
      </div>
      ${mm ? `<div class="explain">Spaltenköpfe anklicken zum Sortieren (zweiter Klick dreht die Richtung). <b>Perfekt</b> = Bilanz bei optimalen Aufstellungen auf beiden Seiten, grün: mehr Siege echt als perfekt. <b>MaxPF</b> = Punkte der bestmöglichen Aufstellung aus Startern und Bank, zählt für die Draft-Reihenfolge laut Regelwerk. Eff. = erzielte Punkte geteilt durch MaxPF.${e(missNote)}</div>` : ''}`;
    },
    mount(root, ctx) {
      root.querySelectorAll('[data-view]').forEach(b => b.addEventListener('click', () => {
        ctx.store.setJSON('standings-view', { mode: b.dataset.view });
        ctx.refresh();
      }));
    },
  });
})();
