// ============================================================
//  🩺 Aufstellungs-Check (Karte auf der Startseite, Foodball + DOPE)
// ============================================================
//  Zeigt data/lineup-check.js (geschrieben von automation/aufstellung.js nach
//  jedem Kader-Abruf): Wer startet vor dem Kickoff einen leeren Platz, einen
//  Spieler mit Bye oder einen, der Out, auf IR oder gesperrt ist?
//  Sichtbar von Mittwoch 10 Uhr bis nach dem Monday Night Game.
//
//  Im Commish-Modus zusätzlich: fertiger Text für den Chat, „abgesprochen“
//  (Eintrag „Ausnahme“) und aus Fällen, die beim Kickoff noch drinstanden, mit
//  einem Tipp eine Verwarnung (core/entries-form.js, Felder vorausgefüllt).
//
//  Einbau: MFHFB.lineupCheck(ctx) → HTML oder '' (Klicks laufen über document)
// ============================================================

(function () {
  const H = 3600e3;
  MFHFB.lineupCheck = function (ctx) {
    const { data, ui, league, href } = ctx, e = ui.esc, S = data.LINEUP_CHECK, now = Date.now(), W = MFHFB.lineupText;
    if (!S || !(S.teams || []).length || now > new Date(S.last).getTime() + 30 * H) return '';
    const team = ui.teamIndex(data.LEAGUE_TEAMS), name = id => `${team(id).emoji || ''} ${team(id).name}`.trim(), on = MFHFB.entries && MFHFB.entries.isOn();
    const mine = (data.LEAGUE_ENTRIES || []).filter(x => x.season === S.season && x.week === S.week), has = (art, id) => mine.find(x => x.art === art && x.team === id);
    const all = (S.issues || []).filter(x => new Date(x.frist) > now).map(x => ({ ...x, ok: x.ok || (has('ausnahme', x.team) || {}).text })).sort((a, b) => a.frist.localeCompare(b.frist));
    const hard = all.filter(x => x.type !== 'wackelt' && !x.ok), soft = all.filter(x => x.type === 'wackelt' || x.ok);
    const log = on ? ((S.log || {})[S.week] || []).filter(x => !x.late && !has('verwarnung', x.team) && !has('ausnahme', x.team)) : [];
    const over = now > new Date(S.last).getTime();
    if (over && !log.length) return ''; // Woche gespielt, nichts mehr zu tun
    const btn = (kind, label, x) => MFHFB.entries.button(league, kind, label, { team: x.team, week: S.week, ...(kind === 'verwarnung' ? { text: x.text } : {}) });
    // Eine Zeile je Team, darin alle seine Fälle: rows(liste, klasse, zeichen, zusatz je fall, knöpfe je team)
    const rows = (l, cls, icon, tail, act) => [...new Set(l.map(x => x.team))].map(id => { const own = l.filter(x => x.team === id); return `<div class="lc-row ${cls}"><span class="lc-ic">${icon}</span><a href="${href('teams', id)}">${e(name(id))}</a><div class="lc-what">${own.map(x => `<span>${e(x.text)}${tail ? ` <small>${tail(x)}</small>` : ''}</span>`).join('')}</div>${act && on ? `<div class="lc-btn">${act(own[0], own)}</div>` : ''}</div>`; }).join('');
    const n = new Set(hard.map(x => x.team)).size, chat = W.chat(S, hard, name, W.subs(hard, league)), title = ui.tip('🩺 Aufstellungs-Check', `Geprüft nach der Tanking-Regel: leerer Startplatz, Bye, Out, IR oder gesperrt. Questionable ist erlaubt.${S.round ? ' In den Playoffs zählen nur Teams, die noch im Turnierbaum stehen.' : ''}${league.autoSub ? ' Gesetzte Auto-Subs sieht der Check nicht.' : ''} Alle zwei Stunden neu, sonntags auch eine Stunde vor dem Kickoff.`);
    const state = over ? '' : hard.length ? `<span class="lc-state bad">${n} von ${S.teams.length} mit Lücken</span>` : `<span class="lc-state ok">✅ ${S.teams.length === 1 ? 'komplett' : `alle ${S.teams.length} komplett`}</span>`;
    return `<section class="card lc-card${hard.length ? ' bad' : ''}">
      <div class="lc-head"><h2>${title}</h2>${state}<small>Woche ${S.week}${S.round ? ` · ${e(S.round)}` : ''} · Stand ${W.when(S.checked)}</small></div>
      ${rows(hard, 'bad', '🔴', W.limit, x => btn('ausnahme', '🤝 abgesprochen', x))}
      ${rows(soft.filter(x => x.ok), 'soft', '🤝', x => `abgesprochen: ${e(x.ok)}`)}
      ${rows(soft.filter(x => !x.ok), 'soft', '🟡', W.limit)}
      ${on && hard.length ? `<div class="lc-act"><a class="seg-btn" target="_blank" rel="noopener" href="${W.whatsapp(chat)}">💬 In WhatsApp schicken</a><button type="button" class="seg-btn" data-lccopy="${e(chat)}">📋 Text kopieren</button></div>` : ''}
      ${log.length ? `<div class="lc-log"><b>Beim Kickoff noch drin</b>${rows(log, 'soft', '⚠️', null, (x, own) => btn('verwarnung', '⚠️ Verwarnung', { ...x, text: own.map(W.fault).join(', ') }) + btn('ausnahme', '🤝 abgesprochen', x))}</div>` : ''}
    </section>`;
  };

  document.addEventListener('click', ev => {
    const b = ev.target.closest('[data-lccopy]'); if (!b) return;
    const done = ok => MFHFB.entries.toast(ok ? '📋 Text kopiert, jetzt in den Chat einfügen.' : 'Kopieren hat nicht geklappt. Nimm den WhatsApp-Knopf.');
    const old = () => { const t = document.createElement('textarea'); t.value = b.dataset.lccopy; t.style.cssText = 'position:fixed;opacity:0'; document.body.append(t); t.select(); let ok = false; try { ok = document.execCommand('copy'); } catch (x) { /* egal */ } t.remove(); done(ok); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(b.dataset.lccopy).then(() => done(true), old); else old();
  });
})();
