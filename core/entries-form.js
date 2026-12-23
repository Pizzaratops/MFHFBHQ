// ============================================================
//  ✍️ EINTRAGEN — Formulare für den Commish (23.12.2026)
// ============================================================
//  Oberfläche zu core/entries.js. Sichtbar nur im Commish-Modus (dieses Gerät):
//  einmal #/commish aufrufen oder unten auf der Startseite bei „Unter der Haube“
//  antippen. Der Modus ist nur eine Anzeige, kein Schutz: Eintragen kann trotzdem
//  nur, wer auf GitHub als Besitzer des Repos angemeldet ist (eintragen.yml).
//
//  Ablauf: ausfüllen → „Weiter zu GitHub“ öffnet ein fertiges Issue → dort den
//  grünen Knopf antippen → der Workflow trägt ein. Das Fenster hier schaut
//  solange nach, bis der Eintrag auf der Website angekommen ist.
//
//  Knopf auf einer Seite: MFHFB.entries.button(league, 'beitrag', 'Zahlung eintragen')
//  (leer, wenn der Modus aus ist oder die Liga das nicht kennt).
//  Link in einer Mail: #/commish/<liga>/<art>/<team>/<woche>/<text> schaltet den
//  Modus ein und öffnet das Formular vorausgefüllt (deepLink, aufgerufen in js/hub.js).
// ============================================================

(function () {
  const E = MFHFB.entries, REPO = 'Pizzaratops/MFHFBHQ', e = s => MFHFB.ui.esc(s);
  const LS = { get(k) { try { return localStorage.getItem('mfhfb:' + k); } catch (x) { return null; } }, set(k, v) { try { if (v == null) localStorage.removeItem('mfhfb:' + k); else localStorage.setItem('mfhfb:' + k, v); } catch (x) { /* privat */ } } };
  const isOn = () => LS.get('commish') === '1';
  const league = () => LEAGUES.find(l => l.key === document.body.getAttribute('data-league')) || null;
  const redraw = () => window.dispatchEvent(new Event('hashchange'));

  // fill = vorausgefüllte Felder, z. B. { team, week, text }
  const button = (l, kind, label, fill) => (isOn() && (l.entries || []).length && (!kind || l.entries.includes(kind)) ? `<button type="button" class="en-btn no-share" data-enopen="${kind || ''}"${fill ? ` data-enfill="${e(JSON.stringify(fill))}"` : ''}>${/^\p{Extended_Pictographic}/u.test(label || '') ? '' : '✍️ '}${label || 'Eintragen'}</button>` : '');
  const switchHtml = l => ((l.entries || []).length ? `<button type="button" class="en-switch" data-enswitch aria-pressed="${isOn()}">✍️ Commish-Modus ${isOn() ? 'aus' : 'an'}schalten</button>` : '');
  function toast(msg) { document.querySelectorAll('.en-toast').forEach(t => t.remove()); const t = document.createElement('div'); t.className = 'fs-toast en-toast'; t.setAttribute('role', 'status'); t.textContent = msg; document.body.append(t); setTimeout(() => t.remove(), 6000); }
  function setOn(v) { LS.set('commish', v ? '1' : null); toast(v ? '✍️ Commish-Modus an: „Eintragen“ steht jetzt oben auf der Startseite von Foodball und DOPE.' : 'Commish-Modus aus.'); }

  // ---------- Fenster ----------
  let S = null; // { l, data, kind, f, el, sent, timer }
  const FILES = ['teams', 'rosters-live', '?league-dues', '?trades', '?trades-auto', '?draft', '?rulebook', '?league-info', '?weekly-scores'];
  const $ = q => S.el.querySelector(q);

  async function open(l, kind, fill) {
    if (!l || !(l.entries || []).length || S) return;
    const el = document.createElement('div'); el.className = 'en-back';
    el.innerHTML = '<div class="en-sheet" role="dialog" aria-modal="true" aria-label="Eintragen"><div class="native-loading"><div class="spinner"></div>Lade …</div></div>';
    document.querySelectorAll('.en-toast').forEach(t => t.remove());
    document.body.append(el); document.body.classList.add('en-open');
    S = { l, el, kind: l.entries.includes(kind) ? kind : l.entries[0] };
    try { S.data = await MFHFB.data.load(l, FILES); } catch (x) { close(); toast('Daten konnten nicht geladen werden: ' + x.message); return; }
    if (!S) return;
    S.f = blank(); Object.assign(S.f[S.kind], fill || {}); render();
  }
  // „#/commish/dope/verwarnung/r4xon/16/Text“ → Zielseite und Formular
  function deepLink(hash) {
    const [key, kind, team, week, text] = hash.replace(/^#\/?commish\/?/, '').split('/').map(x => { try { return decodeURIComponent(x); } catch (y) { return x; } }), l = LEAGUES.find(x => x.key === key && (x.entries || []).length);
    if (!l) return '#/';
    const fill = {}; if (team) fill.team = team; if (Number(week)) fill.week = Number(week); if (text) fill.text = text;
    if (kind) setTimeout(() => open(l, kind, fill), 400); // erst die Seite, dann das Fenster darüber
    return `#/${l.key}`;
  }
  function close() { if (!S) return; clearTimeout(S.timer); S.el.remove(); S = null; document.body.classList.remove('en-open'); }

  const season = () => Number((S.data.LEAGUE_INFO || {}).season) || Math.max(0, ...Object.keys(S.data.WEEKLY_SCORES || {}).map(Number)) || new Date().getFullYear();
  const week = () => { const w = Math.max(1, ...Object.keys((S.data.WEEKLY_SCORES || {})[season()] || {}).map(Number)); return Math.min(18, Number((S.data.LEAGUE_INFO || {}).nflWeek) || w); };
  const blank = () => ({ beitrag: { chg: {} }, trade: { a: '', b: '', pa: [], pb: [], ka: [], kb: [], date: E.today(), note: '' }, verwarnung: { team: '', week: week(), no: 0, text: '' }, ausnahme: { team: '', week: week(), text: '' }, aushang: { title: '', text: '', until: '' }, regel: { section: '', text: '' }, undo: null });
  const teams = () => S.data.LEAGUE_TEAMS || [];
  const team = id => teams().find(t => t.id === id) || {};
  const strikes = id => ((S.data.TEAM_NOTES || {})[id] || []).filter(n => n.cls === 'warn' && (n.season || 2026) === season()).length;
  // Nach der Trade Deadline und in der Offseason kennt ESPN den Trade nicht → Spieler ziehen im Hub um, bis zur neuen Saison
  const offUntil = d => { const m = Number(d.slice(5, 7)), t = Number(d.slice(8)); return m < 9 || (m === 12 && t >= 10) ? `${Number(d.slice(0, 4)) + (m === 12 ? 1 : 0)}-09-01` : undefined; };

  // Aus dem Formular wird ein Eintrag
  function entry() {
    const k = S.kind, f = S.f[k];
    if (S.f.undo) return { art: 'zurueck', ref: S.f.undo };
    if (k === 'beitrag') { const l = v => Object.entries(f.chg).filter(x => x[1] === v).map(x => { const [t, y] = x[0].split('|'); return [t, Number(y)]; }); return { art: k, paid: l(true), open: l(false) }; }
    if (k === 'trade') { const side = (t, p, q) => ({ team: t, players: p, picks: q.map(x => { const [y, r, from] = x.split('|'); return [Number(y), Number(r), from]; }) }); return { art: k, date: f.date, sides: [side(f.a, f.pa, f.ka), side(f.b, f.pb, f.kb)], note: f.note, until: offUntil(f.date) }; }
    if (k === 'verwarnung') return { art: k, team: f.team, season: season(), week: Number(f.week), no: Number(f.no) || strikes(f.team) + 1, text: f.text };
    if (k === 'ausnahme') return { art: k, team: f.team, season: season(), week: Number(f.week), text: f.text };
    return { art: k, ...f };
  }

  // ---------- Formulare ----------
  const opt = (v, l, cur) => `<option value="${e(v)}"${String(v) === String(cur) ? ' selected' : ''}>${e(l)}</option>`;
  const teamSelect = (name, cur, label) => `<label class="en-f"><span>${label}</span><select data-in="${name}">${opt('', 'Team wählen …', cur)}${teams().slice().sort((a, b) => a.name.localeCompare(b.name, 'de')).map(t => opt(t.id, `${t.emoji || ''} ${t.name}`, cur)).join('')}</select></label>`;
  const FORM = {
    beitrag(f) {
      const d = S.data, cur = Math.max(d.CURRENT_DUES_YEAR || 0, season()), ys = d.DUES_YEARS || [], paid = (t, y) => E.paidIn(d, t.id, y);
      const years = Array.from({ length: Math.max(cur + 3, ys[ys.length - 1] || 0) - ys[0] + 1 }, (_, i) => ys[0] + i).filter(y => y >= cur || !teams().every(t => paid(t, y)));
      return `<p class="en-hint">Antippen, wer bezahlt hat. Nochmal antippen macht es rückgängig.</p>
        <table class="en-dues"><thead><tr><th></th>${years.map(y => `<th>${y}</th>`).join('')}</tr></thead><tbody>${teams().map(t => `<tr><th><span>${e(t.emoji || '')}</span> ${e(t.name)}</th>${years.map(y => {
          const k = `${t.id}|${y}`, chg = k in f.chg, on = chg ? f.chg[k] : paid(t, y);
          return `<td><button type="button" data-due="${e(k)}" class="${on ? 'on' : ''}${chg ? ' chg' : ''}" aria-pressed="${on}" aria-label="${e(t.name)} ${y}">${on ? '✓' : '–'}</button></td>`; }).join('')}</tr>`).join('')}</tbody></table>`;
    },
    trade(f) {
      const d = S.data, rounds = E.ROUNDS.slice(0, S.l.futureRounds || 5), near = (a, b) => Math.abs(new Date(a) - new Date(b)) / 864e5;
      const known = t => (d.TRADES || []).some(m => E.sameTime(m, t.date) && t.sides.every(s => [m.teamA, m.teamB].includes(E.nameOf(d, s.team))) && t.sides.some(s => s.gives.some(g => [].concat(m.teamAGives, m.teamBGives).includes(g))));
      const auto = (d.TRADES_AUTO || []).filter(t => t.sides.length === 2 && near(t.date, E.today()) <= 45 && !known(t));
      const side = (t, P, K, label) => {
        if (!t) return '';
        const picks = E.pickYears(d).map(y => [y, teams().flatMap(o => rounds.map((_, i) => [y, i + 1, o.id])).filter(p => E.pickOwner(d, ...p) === team(t).name)]);
        // Spieler: aus dem Kader; bei erkannten Trades stehen sie schon beim anderen Team
        const ros = (d.ROSTERS_LIVE || {})[t] || [], names = [...new Set(f[P].concat(ros.map(p => p.name)))], pos = n => (ros.find(p => p.name === n) || {}).pos || '';
        return `<div class="en-side"><h3>${e(team(t).emoji || '')} ${e(team(t).name)} ${label}</h3>
          ${picks.map(([y, l]) => `<div class="en-row"><b>${y}</b><div class="en-chips">${l.map(p => { const k = p.join('|'); return `<button type="button" class="en-chip${f[K].includes(k) ? ' on' : ''}" data-tog="${K}" data-v="${e(k)}" aria-pressed="${f[K].includes(k)}">${E.ROUNDS[p[1] - 1]}${p[2] !== t ? ` <small>${e(team(p[2]).emoji || '')} ${e(team(p[2]).name)}</small>` : ''}</button>`; }).join('') || '<small class="muted">keine Picks</small>'}</div></div>`).join('')}
          <details${f[P].length ? ' open' : ''}><summary>Spieler${f[P].length ? ` (${f[P].length})` : ''}</summary><div class="en-chips">${names.map(n => `<button type="button" class="en-chip${f[P].includes(n) ? ' on' : ''}" data-tog="${P}" data-v="${e(n)}" aria-pressed="${f[P].includes(n)}">${e(n)} <small>${e(pos(n))}</small></button>`).join('')}</div></details></div>`;
      };
      return `${auto.length ? `<details class="en-auto"><summary>Erkannten Trade um Picks ergänzen (${auto.length})</summary><div class="en-chips">${auto.map(t => `<button type="button" class="en-chip" data-auto="${e(t.id)}">${E.day(t.date).slice(0, 6)} ${t.sides.map(s => e(team(s.team).emoji || '') + ' ' + e(team(s.team).name)).join(' ↔ ')}</button>`).join('')}</div></details>` : ''}
        <div class="en-two">${teamSelect('a', f.a, 'Team A')}${teamSelect('b', f.b, 'Team B')}</div>
        ${side(f.a, 'pa', 'ka', 'gibt ab')}${side(f.b, 'pb', 'kb', 'gibt ab')}
        <div class="en-two"><label class="en-f"><span>Datum</span><input type="date" data-in="date" value="${e(f.date)}" max="${E.today()}"></label><label class="en-f"><span>Notiz (optional)</span><input type="text" data-in="note" maxlength="400" value="${e(f.note)}"></label></div>`;
    },
    verwarnung(f) {
      const n = f.team ? strikes(f.team) : 0, no = Number(f.no) || n + 1;
      return `${teamSelect('team', f.team, 'Team')}
        <div class="en-two"><label class="en-f"><span>Woche</span><select data-in="week">${Array.from({ length: 18 }, (_, i) => opt(i + 1, `Woche ${i + 1}`, f.week)).join('')}</select></label>
        <label class="en-f"><span>Wievielter Verstoß?</span><select data-in="no">${[1, 2, 3, 4, 5].map(i => opt(i, i === 1 ? 'Verwarnung' : `${i}. Verstoß`, no)).join('')}</select></label></div>
        ${f.team ? `<p class="en-hint">${n ? `Dieses Team hat in dieser Saison schon ${n === 1 ? 'eine Verwarnung' : `${n} Einträge`}. ` : 'Noch keine Verwarnung in dieser Saison. '}${no > 1 ? 'Ab dem 2. Verstoß rutschen die eigenen Picks im nächsten Draft nach hinten.' : ''}</p>` : ''}
        <label class="en-f"><span>Grund</span><textarea data-in="text" rows="3" maxlength="300" placeholder="z. B. Kicker in der Bye-Woche gestartet">${e(f.text)}</textarea></label>
        <div class="en-chips">${['Leerer Startplatz', 'Spieler mit Bye gestartet', 'Spieler mit Status Out gestartet', 'Spieler auf IR gestartet'].map(t => `<button type="button" class="en-chip" data-fill="${e(t)}">${e(t)}</button>`).join('')}</div>`;
    },
    ausnahme: f => `<p class="en-hint">Mit dir abgesprochen, zum Beispiel weil alle RBs verletzt sind. Der Aufstellungs-Check warnt dann in dieser Woche nicht mehr.</p>
        ${teamSelect('team', f.team, 'Team')}
        <label class="en-f"><span>Woche</span><select data-in="week">${Array.from({ length: 18 }, (_, i) => opt(i + 1, `Woche ${i + 1}`, f.week)).join('')}</select></label>
        <label class="en-f"><span>Was ist abgesprochen?</span><textarea data-in="text" rows="3" maxlength="200" placeholder="z. B. alle RBs verletzt, kein Drop">${e(f.text)}</textarea></label>`,
    aushang: f => `<label class="en-f"><span>Überschrift</span><input type="text" data-in="title" maxlength="90" value="${e(f.title)}"></label>
        <label class="en-f"><span>Text</span><textarea data-in="text" rows="6" maxlength="2000" placeholder="Leerzeile = neuer Absatz, „- “ am Zeilenanfang = Liste">${e(f.text)}</textarea></label>
        <label class="en-f"><span>Sichtbar bis (leer = immer)</span><input type="date" data-in="until" value="${e(f.until)}" min="${E.today()}"></label>`,
    regel: f => `<p class="en-hint">Der Nachtrag steht mit Datum unter dem Abschnitt. Der alte Text bleibt.</p>
        <label class="en-f"><span>Abschnitt</span><select data-in="section">${opt('', 'Abschnitt wählen …', f.section)}${((S.data.RULEBOOK || {}).sections || []).map(s => opt(E.sectionKey(s.title), s.title, f.section)).join('')}</select></label>
        <label class="en-f"><span>Text</span><textarea data-in="text" rows="6" maxlength="1500">${e(f.text)}</textarea></label>`,
  };

  function render() {
    if (S.sent) return renderSent();
    const y = ($('.en-body') || {}).scrollTop || 0, list = (S.data.LEAGUE_ENTRIES || []).slice(-15).reverse();
    S.el.firstElementChild.innerHTML = `
      <div class="en-head"><b>✍️ Eintragen</b><span>${S.l.emoji} ${e(S.l.short)}</span><button type="button" class="en-x" data-x aria-label="Schließen">✕</button></div>
      <div class="en-tabs">${S.l.entries.map(k => `<button type="button" data-kind="${k}" class="${k === S.kind && !S.f.undo ? 'on' : ''}">${E.KINDS[k].icon} ${E.KINDS[k].label}</button>`).join('')}</div>
      <div class="en-body">${FORM[S.kind](S.f[S.kind])}
        ${list.length ? `<details class="en-last"${S.f.undo ? ' open' : ''}><summary>Letzte Einträge</summary>${list.map(x => `<div class="en-old${S.f.undo === x.nr ? ' on' : ''}"><span><small>${E.day(x.at)}</small> ${e(E.describe(S.l, S.data, x).title)}</span><button type="button" data-undo="${x.nr}" title="Zurücknehmen" aria-label="Zurücknehmen">↩️</button></div>`).join('')}</details>` : ''}
      </div><div class="en-foot"></div>`;
    $('.en-body').scrollTop = y;
    const tab = $('.en-tabs .on'), row = $('.en-tabs'); if (tab) row.scrollLeft = tab.offsetLeft - (row.clientWidth - tab.offsetWidth) / 2;
    foot();
  }

  // Zusammenfassung + Knopf; prüft mit denselben Regeln wie der Workflow
  function foot() {
    const x = E.clean(entry()), err = E.check(S.l, S.data, x), d = err ? null : E.describe(S.l, S.data, x), extra = [];
    if (d && x.art === 'trade' && (S.l.dues || {}).tradedPicksOwe) {
      const after = E.apply(S.l, S.data, [{ nr: 0, at: '', ...x }]);
      [...new Set(x.sides.flatMap(s => s.picks.map(p => p[0])))].sort().forEach(y => { const t = x.sides.map(s => s.team).filter(t => !E.paidIn(after, t, y)); if (t.length) extra.push(`💰 Beitrag ${y} noch offen: ${t.map(q => team(q).name).join(' und ')}`); });
    }
    if (d && x.art === 'trade' && x.until && x.sides.some(s => s.players.length)) extra.push('Die Spieler ziehen im Hub sofort um, in ESPN erst zur neuen Saison.');
    $('.en-foot').innerHTML = d ? `<div class="en-sum"><b>${e(d.title)}</b>${d.lines.filter(t => !/^Datum: /.test(t)).concat(extra).slice(0, 6).map(t => `<div>${e(t.length > 110 ? t.slice(0, 108) + ' …' : t)}</div>`).join('')}</div>
      <a class="en-go" data-go target="_blank" rel="noopener" href="${e(link(x, d))}">${x.art === 'zurueck' ? '↩️ Zurücknehmen' : 'Weiter zu GitHub'} →</a>` : `<div class="en-sum muted">${e(err)}</div><span class="en-go off">Weiter zu GitHub →</span>`;
  }
  function link(x, d) {
    S.id = S.id || Array.from(crypto.getRandomValues(new Uint8Array(5)), b => b.toString(36).padStart(2, '0')).join('').slice(0, 10);
    const json = JSON.stringify({ v: 1, liga: S.l.key, id: S.id, ...x }).replace(/`/g, '\\u0060');
    const body = `${d.lines.map(l => `- ${l.replace(/\n+/g, ' ')}`).join('\n')}\n\nNur noch den grünen Knopf antippen. Nach etwa einer Minute kommt hier die Bestätigung.\n\n<details><summary>Daten für die Automatik, bitte nicht ändern</summary>\n\n\`\`\`json\n${json}\n\`\`\`\n\n</details>\n`;
    return `https://github.com/${REPO}/issues/new?title=${encodeURIComponent(`✍️ ${S.l.short}: ${d.title}`)}&body=${encodeURIComponent(body)}`;
  }

  // ---------- Abgeschickt: nachsehen, bis es auf der Website ist ----------
  function renderSent() {
    const q = S.sent, late = Date.now() - q.at > 5 * 60e3;
    S.el.firstElementChild.innerHTML = `
      <div class="en-head"><b>✍️ Eintragen</b><span>${S.l.emoji} ${e(S.l.short)}</span><button type="button" class="en-x" data-x aria-label="Schließen">✕</button></div>
      <div class="en-body en-sent">${q.done ? `<div class="en-big">✅</div><h3>${q.ref ? 'Zurückgenommen' : 'Eingetragen'}</h3><p>${e(q.title)}</p><p class="en-hint">Steht jetzt auf der Seite.</p>`
        : `<div class="spinner"></div><h3>Auf GitHub jetzt den grünen Knopf antippen</h3><p>${e(q.title)}</p><p class="en-hint">Danach hierher zurück, das Häkchen kommt von selbst. Meist dauert es ein bis zwei Minuten. Du kannst das Fenster auch schließen, eingetragen wird es trotzdem.</p>
          ${late ? `<p class="en-hint"><b>Noch nicht angekommen.</b> Steht auf GitHub eine Meldung? <a href="https://github.com/${REPO}/issues?q=is%3Aissue+sort%3Acreated-desc" target="_blank" rel="noopener">Nachsehen →</a></p>` : ''}
          <p><a href="${e(q.href)}" target="_blank" rel="noopener">GitHub nochmal öffnen</a></p>`}</div>
      <div class="en-foot">${q.done ? '<button type="button" class="en-go" data-more>Noch etwas eintragen</button>' : '<button type="button" class="en-go off2" data-back>← Zurück zum Formular</button>'}</div>`;
  }
  async function poll() {
    if (!S || !S.sent || S.sent.done) return;
    try {
      const r = await fetch(`${S.l.dataBase}entries.js?t=${Date.now()}`, { cache: 'no-store' }), q = S && S.sent;
      const list = r.ok ? MFHFB.data._evaluate(await r.text(), 'entries.js').LEAGUE_ENTRIES : null;
      if (!S || !S.sent || S.sent !== q) return;
      if (list && (q.ref ? !list.some(x => x.nr === q.ref) : list.some(x => x.id === q.id))) {
        q.done = true; S.id = null;
        MFHFB.data.clear(S.l.key); MFHFB.data.put(S.l, 'entries', { LEAGUE_ENTRIES: list }); redraw(); // Seite dahinter mit dem neuen Stand
        const data = await MFHFB.data.load(S.l, FILES); if (!S) return;
        S.data = data; S.f = blank(); renderSent(); return;
      }
    } catch (x) { /* offline o. Ä.: weiter versuchen */ }
    if (!S || !S.sent) return;
    if (Date.now() - S.sent.at > 5 * 60e3 && !S.sent.late) { S.sent.late = true; renderSent(); }
    clearTimeout(S.timer); S.timer = setTimeout(poll, 8000);
  }

  // ---------- Bedienung ----------
  document.addEventListener('click', ev => {
    const t = ev.target, q = s => t.closest(s);
    if (!S) {
      const o = q('[data-enopen]'); if (o) { open(league(), o.dataset.enopen, o.dataset.enfill ? JSON.parse(o.dataset.enfill) : null); return; }
      if (q('[data-enswitch]')) { setOn(!isOn()); redraw(); }
      return;
    }
    if (!S.el.contains(t)) return;
    let b;
    if (q('[data-x]')) return close();
    if ((b = q('[data-kind]'))) { S.kind = b.dataset.kind; S.f.undo = null; render(); $('.en-body').scrollTop = 0; return; }
    if ((b = q('[data-due]'))) { const c = S.f.beitrag.chg, k = b.dataset.due, [id, y] = k.split('|'), was = E.paidIn(S.data, id, Number(y)); if (k in c) delete c[k]; else c[k] = !was; S.f.undo = null; return render(); }
    if ((b = q('[data-tog]'))) { const f = S.f.trade, k = b.dataset.tog, v = b.dataset.v; f[k] = f[k].includes(v) ? f[k].filter(x => x !== v) : f[k].concat(v); S.f.undo = null; return render(); }
    if ((b = q('[data-auto]'))) { const a = S.data.TRADES_AUTO.find(x => x.id === b.dataset.auto); Object.assign(S.f.trade, { a: a.sides[0].team, b: a.sides[1].team, pa: a.sides[0].gives.slice(), pb: a.sides[1].gives.slice(), ka: [], kb: [], date: a.date }); return render(); }
    if ((b = q('[data-fill]'))) { S.f.verwarnung.text = b.dataset.fill; return render(); }
    if ((b = q('[data-undo]'))) { const n = Number(b.dataset.undo); S.f.undo = S.f.undo === n ? null : n; return render(); }
    if ((b = q('[data-go]'))) { const x = E.clean(entry()), d = E.describe(S.l, S.data, x); S.sent = { id: S.id, ref: x.ref, title: d.title, at: Date.now(), href: b.href }; setTimeout(() => { if (S && S.sent) { renderSent(); poll(); } }, 60); return; }
    if (q('[data-back]')) { clearTimeout(S.timer); S.sent = null; return render(); }
    if (q('[data-more]')) { S.sent = null; return render(); }
  });
  document.addEventListener('input', ev => {
    if (!S || !S.f || !S.el.contains(ev.target) || !ev.target.dataset.in) return;
    const k = ev.target.dataset.in, f = S.f[S.kind], v = ev.target.value;
    if (S.kind === 'trade' && (k === 'a' || k === 'b') && f[k] !== v) { f['p' + k] = []; f['k' + k] = []; }
    if (S.kind === 'verwarnung' && k === 'team') f.no = 0;
    f[k] = v; S.f.undo = null;
    if (ev.target.tagName === 'SELECT') render(); else foot(); // beim Tippen bleibt das Feld stehen
  });
  document.addEventListener('keydown', ev => { if (ev.key === 'Escape' && S) close(); });
  document.addEventListener('visibilitychange', () => { if (!document.hidden && S && S.sent && !S.sent.done) { clearTimeout(S.timer); poll(); } });
  window.addEventListener('hashchange', () => { if (S && league() !== S.l) close(); });

  Object.assign(E, { isOn, setOn, button, switchHtml, deepLink, toast, open: k => open(league(), k) });
})();
