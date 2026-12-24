// ============================================================
//  Meine Teams — Oberfläche
// ============================================================
//  Lädt die Hub-Daten einmal beim Öffnen (und beim Knopf „Neu laden“, oder
//  wenn die Seite über 30 Minuten im Hintergrund war). Immer nur ein Team
//  ist aufgeklappt. Live-Punkte der Sleeper-Ligen kommen direkt von Sleeper.
// ============================================================

(function () {
  const M = MFHFB.meineTeams, gate = MFHFB.gate, main = document.getElementById('main');
  const TZ = Intl.DateTimeFormat().resolvedOptions().timeZone || 'Europe/Berlin';
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const store = {
    get(k) { try { return localStorage.getItem('mfhfb:meine-teams:' + k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem('mfhfb:meine-teams:' + k, v); } catch (e) { /* Storage blockiert */ } },
  };
  const num = (n, d = 0) => Number(n).toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d });
  const clock = ms => new Intl.DateTimeFormat('de-DE', { timeZone: TZ, hour: '2-digit', minute: '2-digit' }).format(ms);
  const weekday = (day, style = 'short') => new Intl.DateTimeFormat('de-DE', { timeZone: 'UTC', weekday: style }).format(Date.parse(day + 'T12:00:00Z')).replace('.', '');

  const S = { person: null, open: null, night: null, data: null, games: null, live: {}, at: 0, view: null };
  const personOf = key => M.PEOPLE.find(p => p.key === key || p.slug === key);

  // ---------------- Daten ----------------
  const files = {
    report: ['leagues/bwp/data/status-report', 'STATUS_REPORT_DATA'], bwpCheck: ['leagues/bwp/data/lineup-check', 'LINEUP_CHECK'], dopeCheck: ['leagues/dope/data/lineup-check', 'LINEUP_CHECK'],
    bwpSchedule: ['leagues/bwp/data/schedule', 'SCHEDULE'], bwpTeams: ['leagues/bwp/data/teams', 'LEAGUE_TEAMS'], bwpRosters: ['leagues/bwp/data/rosters-live', 'ROSTERS_LIVE'],
    ma: ['sports/nfl/data/matchup-advantage', 'MATCHUP_ADVANTAGE'], nbaSchedule: ['leagues/bbc/data/nba-schedule', 'NBA_PRO_SCHEDULE'], injuries: ['sports/nba/data/injuries', 'NBA_INJURIES'],
    bbcTeams: ['leagues/bbc/data/teams', 'TEAMS'], bbcInfo: ['leagues/bbc/data/league-info', 'LEAGUE_INFO'], bbcRosters: ['leagues/bbc/data/rosters-live', 'ROSTERS_LIVE'],
    tthqWeek: ['leagues/tthq/data/week-stats', 'WEEK_STATS'], tthqRosters: ['leagues/tthq/data/rosters-live', 'ROSTERS_LIVE'], tthqTeams: ['leagues/tthq/data/rosters-live', 'TEAMS_LIVE'],
    funkyWeek: ['leagues/funkytown/data/week-stats', 'WEEK_STATS'], funkyRosters: ['leagues/funkytown/data/rosters-live', 'ROSTERS_LIVE'], funkyTeams: ['leagues/funkytown/data/rosters-live', 'TEAMS_LIVE'],
    wcTeams: ['leagues/worldcup/data/teams-rosters', 'TEAMS'], wcWeek: ['leagues/worldcup/data/week-stats', 'WEEK_STATS'], wcRosters: ['leagues/worldcup/data/rosters-live', 'ROSTERS_LIVE'],
    nbaRosters: ['sports/nba/data/nba-rosters', 'NBA_ROSTERS'], usm: ['leagues/usm/data/usm-live', 'USM_LIVE'],
  };
  const groups = { tthq: ['tthqWeek', 'tthqRosters', 'tthqTeams'], funkytown: ['funkyWeek', 'funkyRosters', 'funkyTeams'], worldcup: ['wcTeams', 'wcWeek', 'wcRosters'], nbafo: ['nbaRosters'], usm: ['usm'] };
  async function load(person) {
    const skip = new Set(Object.keys(groups).filter(g => !person.nba[g]).flatMap(g => groups[g])), text = new Map(), D = {};
    const fetchFile = path => {
      if (!text.has(path)) text.set(path, fetch(`../${path}.js?v=${Math.floor(Date.now() / 300000)}`, { cache: 'no-cache' }).then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.text(); }).then(src => MFHFB.data._evaluate(src, path)));
      return text.get(path);
    };
    const jobs = Object.entries(files).filter(([k]) => !skip.has(k)).map(([k, [path, name]]) => fetchFile(path).then(x => { D[k] = x[name]; }).catch(() => { /* die Liga fehlt dann, der Rest bleibt */ }));
    if (person.nba.nbafo) jobs.push(fetch('/NBA-Front-Office/data/fantrax.json', { cache: 'no-cache' }).then(r => (r.ok ? r.json() : null)).then(x => { if (x) D.nbafo = x; }).catch(() => {}));
    await Promise.all(jobs);
    if (!D.report && !D.bbcTeams) throw new Error('Keine Daten erreichbar');
    return D;
  }

  // Live-Punkte: nur Sleeper-Ligen, in denen gerade ein Gegner feststeht
  async function loadLive(rows) {
    const jobs = rows.filter(r => r.sleeper).map(async r => {
      const { league, week, me, opp } = r.sleeper;
      const res = await fetch(`https://api.sleeper.app/v1/league/${league}/matchups/${week}`);
      if (!res.ok) return false;
      const list = await res.json(), pts = id => Number((list.find(x => x.roster_id === id) || {}).points) || 0;
      if (pts(me) + pts(opp) <= 0) return false;
      S.live[r.id] = [pts(me), pts(opp)];
      return true;
    });
    const done = await Promise.allSettled(jobs);
    return done.some(x => x.value === true);
  }

  // ---------------- Ansicht ----------------
  const people = () => `<div class="mt-people" role="group" aria-label="Person">${M.PEOPLE.map(p => `<button type="button" class="mt-person${p.key === S.person.key ? ' on' : ''}" data-person="${esc(p.slug)}" aria-pressed="${p.key === S.person.key}">${esc(gate.emoji(p.key))} ${esc(p.key)}${gate.isUnlocked(p.key) ? '' : ' <span aria-label="mit Passwort">🔒</span>'}</button>`).join('')}</div>`;

  function gateView(wrong) {
    main.innerHTML = `${people()}<section class="mt-card mt-gate"><h1 class="display">${esc(S.person.key)}</h1>
      <p>Diese Ansicht hat dasselbe Passwort wie der Status Report.</p>
      <form data-gate><label>Passwort<input type="password" autocomplete="off" required></label><button type="submit" class="mt-btn">Entsperren</button></form>
      ${wrong ? '<p class="mt-err" role="alert">Falsches Passwort.</p>' : ''}</section>`;
    const input = main.querySelector('input'); if (wrong) input.focus();
  }

  const TIP = { VF: 'Viertelfinale', HF: 'Halbfinale', F: 'Finale', AF: 'Achtelfinale', P3: 'Spiel um Platz 3', PO: 'Playoffs', '✓': 'Noch dabei', '1.': 'Champion' };
  function value(r) {
    if (r.sport === 'nba') return r.score ? { big: `${num(r.score[0])} : ${num(r.score[1])}`, small: r.unit, tip: `Stand dieser Woche, ${r.unit}: du gegen ${r.rival || 'Gegner'}` } : null;
    const live = S.live[r.id];
    if (live) return { big: `${num(live[0], 1)} : ${num(live[1], 1)}`, small: 'live', tip: 'Punkte dieser Woche, direkt von Sleeper' };
    return r.proj ? { big: num(r.proj, 1), small: 'Projektion', tip: 'Erwartete Punkte deiner Startaufstellung in dieser Woche' } : null;
  }
  function row(r) {
    const open = S.open === r.id, v = value(r), tip = r.sport === 'nba' ? (r.rank ? `Platz ${num(r.rank)} von ${num(r.of)}` : 'Noch kein Platz') : TIP[r.tag] || r.round || 'Playoffs';
    return `<li class="mt-row${open ? ' open' : ''}" data-id="${esc(r.id)}">
      <button type="button" class="mt-line" data-toggle="${esc(r.id)}" aria-expanded="${open}" aria-controls="p-${esc(r.id)}">
        <span class="mt-tag ${r.sport}" title="${esc(tip)}">${esc(r.tag)}</span>
        <span class="mt-text"><b>${esc(r.name)}</b><small>${esc(r.sub)}</small>${r.out && r.out.length ? `<small class="mt-warn">Ausfall in der Aufstellung: ${esc(r.out.join(', '))}</small>` : ''}</span>
        ${v ? `<span class="mt-val" title="${esc(v.tip)}"><b>${esc(v.big)}</b><small>${esc(v.small)}</small></span>` : ''}
        <span class="mt-caret" aria-hidden="true"></span>
      </button>
      <div class="mt-fold" id="p-${esc(r.id)}"><div class="mt-fold-in">${open ? panel(r) : ''}</div></div></li>`;
  }

  function player(p) {
    const g = p.game;
    return `<li><span class="mt-pl">${esc(p.name)}${p.q ? ' <i title="Einsatz fraglich">?</i>' : ''}</span><small>${esc(p.team)} ${g.home ? 'gegen' : 'bei'} ${esc(g.vs)}${g.at ? `, ${clock(g.at)}` : ''}</small></li>`;
  }
  function side(title, list, none) {
    return `<div class="mt-side"><h3>${esc(title)}</h3>${list ? `<p class="mt-count">${list.length ? (list.length === 1 ? '1 spielt' : `${list.length} spielen`) : 'Niemand spielt'}</p><ul>${list.map(player).join('')}</ul>` : `<p class="mt-none">${esc(none)}</p>`}</div>`;
  }
  function panel(r) {
    const first = M.nightOf(Date.now(), TZ), all = M.nights(r, S.games[r.sport], first), cur = all.find(x => x.night === S.night) || all[0];
    const label = n => (n === first ? 'Heute Nacht' : weekday(n)), foe = r.rival || 'Gegner';
    const none = r.solo || (r.sport === 'nfl' && r.rival ? 'Der Kader ist nicht abrufbar, die Liga ist privat.' : 'Noch kein Gegner.');
    return `<div class="mt-nights" role="group" aria-label="Nacht">${all.map(x => `<button type="button" data-night="${x.night}" aria-pressed="${x === cur}" class="${x === cur ? 'on' : ''}" title="${esc(weekday(x.night, 'long'))}: ich ${x.me.length}${x.opp ? `, ${esc(foe)} ${x.opp.length}` : ''}">${label(x.night)} <b>${x.me.length}${x.opp ? `:${x.opp.length}` : ''}</b></button>`).join('')}</div>
      <div class="mt-duel${r.solo ? ' solo' : ''}">${side(`Ich${r.team ? ` (${r.team})` : ''}`, cur.me)}${r.solo ? '' : side(foe, cur.opp, none)}</div>
      ${r.solo ? `<p class="mt-none">${esc(r.solo)}</p>` : ''}
      <a class="mt-btn quiet" href="${esc(r.url)}"${/^https/.test(r.url) ? ' target="_blank" rel="noopener"' : ''}>Liga öffnen</a>`;
  }

  function progress(N) {
    if (!N.left) return '';
    const steps = [3, 2, 1].map(k => `<li class="${k > N.left ? 'done' : k === N.left ? 'now' : ''}"${k === N.left ? ' aria-current="step"' : ''}><span></span>${M.ROUND[k]}</li>`).join('');
    return `<ol class="mt-path" aria-label="Weg zum Titel">${steps}</ol>`;
  }
  function render() {
    const { N, B } = S.view, kick = N.kick && Date.parse(N.kick) > Date.now() ? Date.parse(N.kick) : null;
    const titles = N.rows.filter(r => r.tag !== 'P3').length, stand = S.data.report && S.data.report.generatedAt;
    const head = N.rows.length ? `<p class="mt-lead">${titles ? `${titles} ${titles === 1 ? 'Team ist' : 'Teams sind'} noch im Rennen um den Titel.` : 'Kein Team mehr im Rennen um den Titel.'}${kick ? ` Hauptspieltag: ${new Intl.DateTimeFormat('de-DE', { timeZone: TZ, weekday: 'long' }).format(kick)}, ${clock(kick)} Uhr.` : ''}</p>${progress(N)}` : '<p class="mt-lead">Gerade ist kein Team in den Playoffs.</p>';
    const nfl = `<section class="mt-card" aria-labelledby="h-nfl"><div class="mt-head"><h1 class="display" id="h-nfl">NFL-Playoffs</h1>${N.week && N.rows.length ? `<span class="mt-week">Woche ${N.week}</span>` : ''}</div>${head}
      ${N.rows.length ? `<ul class="mt-list">${N.rows.map(row).join('')}</ul>` : ''}
      ${N.done.length ? `<details class="mt-done"><summary>${N.done.length === 1 ? '1 Liga ist' : `${N.done.length} Ligen sind`} für dich vorbei</summary><p>${N.done.map(d => `${esc(d.name)}${d.rank ? ` (Platz ${d.rank})` : ''}`).join(', ')}</p></details>` : ''}</section>`;
    const nba = `<section class="mt-card" aria-labelledby="h-nba"><div class="mt-head"><h2 class="display" id="h-nba">NBA</h2></div>
      <ul class="mt-list">${B.rows.map(row).join('')}</ul>${B.failed.length ? `<p class="mt-none">Gerade nicht erreichbar: ${esc(B.failed.join(', '))}</p>` : ''}</section>`;
    main.innerHTML = `${people()}<div class="mt-cols">${N.rows.length ? nfl + nba : nba + nfl}</div>
      <p class="mt-stand">${stand ? `NFL-Daten vom ${new Date(stand).toLocaleString('de-DE', { timeZone: TZ, weekday: 'short', day: 'numeric', month: 'numeric', hour: '2-digit', minute: '2-digit' })} Uhr.` : ''} <button type="button" class="mt-link" data-act="lock">Ansicht sperren</button></p>`;
  }

  // Nur das Nötige neu zeichnen, damit das Auf- und Zuklappen weich läuft
  function toggle(id) {
    const before = S.open; S.open = before === id ? null : id; S.night = null;
    [before, S.open].filter(Boolean).forEach(x => {
      const li = main.querySelector(`.mt-row[data-id="${CSS.escape(x)}"]`); if (!li) return;
      const on = x === S.open, inner = li.querySelector('.mt-fold-in');
      if (on) inner.innerHTML = panel(find(x));
      li.classList.toggle('open', on); li.querySelector('.mt-line').setAttribute('aria-expanded', on);
      if (!on) setTimeout(() => { if (S.open !== x) inner.innerHTML = ''; }, 260);
    });
  }
  const find = id => [...S.view.N.rows, ...S.view.B.rows].find(r => r.id === id);

  let run = 0;
  async function start(quiet) {
    const mine = ++run;
    if (!gate.isUnlocked(S.person.key)) { gateView(); return; }
    if (!quiet) main.innerHTML = `${people()}<p class="mt-wait">Lade deine Teams …</p>`;
    try {
      const D = await load(S.person);
      if (mine !== run) return;
      S.data = D; S.live = {}; S.at = Date.now();
      S.games = { nfl: M.nflGames(D.ma), nba: M.nbaGames(D.nbaSchedule) };
      S.view = { N: M.nfl(S.person, D), B: M.nba(S.person, D) };
      if (S.open && !find(S.open)) S.open = null;
      render();
      loadLive(S.view.N.rows).then(any => { if (any && mine === run) render(); }).catch(() => {});
    } catch (e) {
      if (mine !== run) return;
      if (quiet && S.view) return; // alter Stand bleibt stehen
      main.innerHTML = `${people()}<section class="mt-card"><h1 class="display">Keine Verbindung</h1><p class="mt-lead">Die Daten aus dem Hub kommen gerade nicht an. Prüfe dein Internet und lade neu.</p><button type="button" class="mt-btn" data-act="reload">Neu laden</button></section>`;
    }
  }
  function choose(person) { S.person = person; S.open = null; S.night = null; S.view = null; store.set('person', person.slug); start(); }

  document.addEventListener('click', ev => {
    const b = ev.target.closest('button'); if (!b) return;
    if (b.dataset.toggle) toggle(b.dataset.toggle);
    else if (b.dataset.night) { S.night = b.dataset.night; const li = b.closest('.mt-row'); li.querySelector('.mt-fold-in').innerHTML = panel(find(S.open)); const on = li.querySelector('.mt-nights .on'); if (on) on.focus({ preventScroll: true }); }
    else if (b.dataset.person) choose(personOf(b.dataset.person));
    else if (b.dataset.act === 'reload') start(!!S.view);
    else if (b.dataset.act === 'lock') { gate.lock(S.person.key); start(); }
    else if (b.dataset.act === 'theme') {
      const root = document.documentElement, dark = root.getAttribute('data-theme') ? root.getAttribute('data-theme') === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches, next = dark ? 'light' : 'dark';
      root.setAttribute('data-theme', next); try { localStorage.setItem('mfhfb:theme', next); } catch (e) { /* ignore */ }
    }
  });
  main.addEventListener('submit', ev => {
    if (!ev.target.matches('[data-gate]')) return;
    ev.preventDefault();
    if (gate.check(S.person.key, ev.target.querySelector('input').value)) { gate.unlock(S.person.key); start(); } else gateView(true);
  });
  document.addEventListener('visibilitychange', () => { if (!document.hidden && S.at && Date.now() - S.at > 30 * 60000) start(true); });
  window.addEventListener('hashchange', () => { const p = personOf(location.hash.slice(1)); if (p && p !== S.person) choose(p); });

  if (!matchMedia('(display-mode: standalone)').matches && !navigator.standalone) document.getElementById('install').hidden = false;
  S.person = personOf(location.hash.slice(1)) || personOf(store.get('person')) || M.PEOPLE.find(p => gate.isUnlocked(p.key)) || M.PEOPLE[0];
  start();
})();
