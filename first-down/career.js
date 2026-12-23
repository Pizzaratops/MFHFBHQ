// ============================================================
//  FIRST DOWN KARRIERE — Spiel-Logik & Oberfläche (26.11.2026)
// ============================================================
//  Mischung aus Retro Bowl (Karriere, Kader, Coach-Punkte) und
//  Four Verts (Play-Calling), aber zum Lernen: Jede Woche Lektion
//  → Drill → Spiel. Kern ist der Read: Nach dem Snap friert das
//  Bild ein, du wählst den freien Receiver bzw. die Lauflücke.
//  Ausgang hängt vom Call (model.js) UND vom Read (Abstand im Bild) ab.
//  Seit 22.12.2026: Modell und Bewertung in model.js, Feld/Read/Replay
//  in viewer.js, Erklärtexte in playbook.js (alles auch für NFL-Woche und Kids).
// ============================================================
(function () {
  'use strict';
  const { OPLAYS, DCALLS, buildSim, staticSim, readOptions, TopView, baseOf } = window.FDSIM;
  const FM = window.FDMODEL, FV = window.FDVIEW;
  const { AIR, clamp, pickW, scoreRead, bestOf, goodRead, cpuPick, goodDefs, lookOf, formTxt, callText, defText } = FM;
  const $ = s => document.querySelector(s);
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  const rnd = Math.random;
  const AU = n => window.FDAUDIO && window.FDAUDIO.fx(n);
  const ordinal = n => ['', '1ST', '2ND', '3RD', '4TH'][n] || '4TH';

  // Welche zusätzlichen Defense-Calls die Gegner ab welcher Woche spielen
  const DEF_FROM = { c3: 2, press: 3, c4: 3, fire: 4, c0: 4 };
  const defsFor = w => Object.keys(DCALLS).filter(d => !DEF_FROM[d] || w >= DEF_FROM[d]);

  // ---------- Glossar-Tooltips ----------
  const GL = FD_GLOSSARY;
  const gk = k => Object.keys(GL).find(g => g.toLowerCase() === k.toLowerCase());
  const rich = s => (s || '').replace(/\{([^}|]+)(?:\|([^}]+))?\}/g, (m, k, l) => { const key = gk(k.trim()); return key ? `<span class="term" tabindex="0" data-tip="${esc(key + ': ' + GL[key])}">${l || k}</span>` : (l || k); });
  const tipEl = document.createElement('div'); tipEl.className = 'fd-tip'; tipEl.hidden = true; document.body.appendChild(tipEl);
  function showTip(t) { (document.fullscreenElement || document.body).appendChild(tipEl); /* im Vollbild ist nur sein Inhalt sichtbar */ tipEl.textContent = t.dataset.tip; tipEl.hidden = false; const r = t.getBoundingClientRect(), tw = Math.min(320, innerWidth - 20); tipEl.style.maxWidth = tw + 'px'; tipEl.style.left = clamp(r.left + r.width / 2 - tw / 2, 10, innerWidth - tw - 10) + 'px'; const th = tipEl.offsetHeight; tipEl.style.top = (r.top - th - 8 > 0 ? r.top - th - 8 : r.bottom + 8) + scrollY + 'px'; }
  document.addEventListener('mouseover', e => { const t = e.target.closest('.term'); if (t) showTip(t); });
  document.addEventListener('mouseout', e => { if (e.target.closest('.term')) tipEl.hidden = true; });
  document.addEventListener('focusin', e => { const t = e.target.closest && e.target.closest('.term'); if (t) showTip(t); else tipEl.hidden = true; });

  // ---------- Speicherstand ----------
  const KEY = 'mfhfb:fd-career';
  let S = null;
  try { S = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
  function newCareer(name, colorKey) {
    const names = {}, used = new Set();
    CAREER_SLOTS.forEach(sl => { let n; do { n = CAREER_FIRST[Math.floor(rnd() * CAREER_FIRST.length)] + ' ' + CAREER_LAST[Math.floor(rnd() * CAREER_LAST.length)]; } while (used.has(n)); used.add(n); names[sl.key] = n; });
    const ratings = {}; CAREER_SLOTS.forEach(sl => { ratings[sl.key] = 66; });
    S = { v: 1, name: name || 'Mein Team', color: colorKey || 'mfhfb', week: 1, weeks: {}, points: 0, ratings, names, help: null };
    save();
  }

  // ---------- Teams & Ratings ----------
  const myTeam = () => Object.assign({ name: S.name, abbr: (S.name.replace(/[^A-Za-zÄÖÜäöü]/g, '').slice(0, 3) || 'DU').toUpperCase(), emoji: '🏈' }, CAREER_COLORS.find(c => c.key === S.color) || CAREER_COLORS[0]);
  const oppTeam = w => CAREER_TEAMS[CAREER_WEEKS[w - 1].opp];
  const oppRatings = w => { const r = oppTeam(w).rating; const o = {}; CAREER_SLOTS.forEach((sl, i) => { o[sl.key] = clamp(r + ((i * 7 + w * 3) % 7) - 3, 50, 99); }); return o; };
  const unlocked = w => { const s = new Set(); for (let i = 0; i < w; i++) CAREER_WEEKS[i].unlock.forEach(k => s.add(k)); if (w >= 8) Object.keys(OPLAYS).forEach(k => s.add(k)); return s; };
  const offPlays = w => Object.keys(OPLAYS).filter(k => unlocked(w).has(k));
  const helpOn = w => S.help === null ? CAREER_WEEKS[w - 1].help : S.help;

  // ---------- Auflösung ----------
  // Kader-Werte (75 = Durchschnitt) als Zuschläge fürs Modell
  const adjOf = (off, def) => ({ run: (off.rb - 75) * 0.03 + (off.ol - 75) * 0.02, sack: (def.edge - 75) * 0.0025 - (off.ol - 75) * 0.002, comp: (off.qb - 75) * 0.003 + (off.wr - 75) * 0.002 - (def.cb - 75) * 0.0025, yac: (off.wr - 75) * 0.03 });
  const INC = FM.INC;
  const sackRoll = (o, d, off, def) => FM.sackRoll(o, d, adjOf(off, def));
  function resolvePlay(o, d, st, off, def, pick) { const r = FM.resolve(o, d, st, pick, adjOf(off, def)); if (r.why) r.label = INC[r.why][0]; return r; }
  // Ziel im Bild: Lücke beim Run, Receiver beim Pass
  const aim = (ro, pick, seed) => Object.assign({ seed }, !ro || !pick ? {} : ro.kind === 'run' ? { lane: pick.x } : { target: pick.id });
  function situation(st) { return st.toGo <= 2 ? 'short' : (st.toGo >= 7 && st.down >= 2) ? 'long' : 'normal'; }
  const FIRST = { yl: 25, down: 1, toGo: 10 }; // neutrale Situation
  function defMix(team, st) {
    const w = Object.assign({ box: 0.1, c2: 0.1, man: 0.1, blitz: 0.1, c3: 0.22, c4: 0.12, press: 0.14, fire: 0.1, c0: 0.06 }, team.def), s = situation(st);
    Object.keys(w).forEach(d => { if (!DCALLS[d] || defsFor(R.week || 8).indexOf(d) < 0) w[d] = 0; });
    if (s === 'short') { w.box *= 2.5; w.c2 *= 0.4; w.c4 *= 0.3; w.c0 *= 2; w.press *= 1.5; } else if (s === 'long') { w.box *= 0.3; w.c2 *= 1.5; w.c4 *= 1.6; w.blitz *= 1.4; w.fire *= 1.5; w.c0 *= 0.6; }
    return FM.shift(w, R.G && R.G.adD);
  }
  const cpuD = (team, st) => pickW(defMix(team, st));
  // Tendenzen der Offense in dieser Situation (für die CPU und für die Bewertung deines Defense-Calls)
  function offMix(weights, st) {
    const w = Object.assign({}, weights), s = situation(st);
    Object.keys(w).forEach(k => { const run = OPLAYS[k].kind === 'run', b = baseOf(k); if (s === 'short') w[k] *= run || b === 'pa' ? 1.8 : 0.6; if (s === 'long') w[k] *= k === 'draw' ? 0.8 : run ? 0.25 : b === 'mid' || b === 'quick' ? 1.6 : 1; });
    return FM.shift(w, R.G && R.G.adO);
  }
  const cpuO = (team, st) => pickW(offMix(team.off, st));
  const expect = (weights, o, st) => FM.expect(offMix(weights, st), o); // { mix, run: Anteil Run }
  const fgProb = d => d <= 30 ? 0.97 : d <= 40 ? 0.9 : d <= 50 ? 0.75 : d <= 55 ? 0.55 : 0.3;
  const autoFourth = st => { const dist = 100 - st.yl + 17; if (st.toGo <= 1 && st.yl >= 50) return 'go'; if (dist <= 47) return 'fg'; return 'punt'; };

  // ---------- Read: Beschriftung, Overlay, Rückmeldung ----------
  // Mehrere WR eindeutig benennen: von der Seite gesehen oben/unten, sonst links/rechts; auf einer Seite außen/Mitte/innen
  function nameOpts(ro) {
    if (!ro || ro.kind !== 'pass') return ro;
    const side = FV.view === 'pixel' ? ['oben', 'unten'] : ['links', 'rechts'];
    ro.opts.forEach(x => { x.pos = x.pos || x.lab; x.lab = x.pos === 'WR' ? `WR ${side[x.at[0] < 26.65 ? 0 : 1]}` : x.pos; });
    side.forEach(sd => {
      const g = ro.opts.filter(x => x.lab === `WR ${sd}`).sort((a, b) => Math.abs(b.at[0] - 26.65) - Math.abs(a.at[0] - 26.65));
      if (g.length > 1) g.forEach((x, i) => { x.lab += i === 0 ? ' außen' : i === g.length - 1 ? ' innen' : ' Mitte'; });
    });
    return ro;
  }
  function askRead(ro, ctx, frame, help, onPick) {
    nameOpts(ro);
    R.V.ask(ro, ctx, frame, {
      hint: ro.kind === 'run' ? 'Welche Gap?' : 'Wohin wirfst du?', tip: help ? '💡 Tipp' : null, time: help ? 12 : 7,
      button: x => ro.kind === 'run' ? `<span>${x.name}</span><small${x.nDef ? '' : ' class="free"'}>${x.nDef} DEF</small>` : `<span>${x.pos}</span>`,
    }, onPick);
  }
  // Snap mit Read: Bild läuft bis zum Read, dann wird gefragt; then(pick, Bildnummer)
  function snapRead(o, d, ro, st, seed, ctx, help, then) {
    const pre = buildSim(o, d, OPLAYS[o].kind === 'run' ? { type: 'run', yards: 0 } : { type: 'inc' }, st.yl, { seed });
    FV.playing(true); ctx.focus = ro.opts.map(x => x.id);
    R.V.play(pre, ctx, 0, ro.tDec, fi => askRead(ro, ctx, pre.frames[fi], help, pick => then(pick, fi)));
  }
  // Entscheidung ≠ Ergebnis: erklärt Glück und Pech
  function luckLine(ro, pick, sim, st) {
    if (!ro) return '';
    const okR = goodRead(ro, pick), r5 = v => Math.round(v * 20) * 5, pct = pick && pick.pc != null ? r5(pick.pc) : null, best = bestOf(ro), bpct = best && best.pc != null ? r5(best.pc) : null;
    const gotIt = sim.td || (['inc', 'int', 'sack', 'fumble'].indexOf(sim.type) < 0 && sim.yards >= st.toGo);
    const flop = sim.type === 'inc' || sim.type === 'int' || (ro.kind === 'run' && sim.yards <= 0);
    if (ro.kind === 'pass') {
      if (okR && flop && pct != null) return `🎲 <b>Pech:</b> Die Fangchance lag bei etwa ${pct} %. Die Entscheidung war trotzdem richtig – auf Dauer zahlt sie sich aus.`;
      if (!okR && pick && gotIt && pct != null) return pct < bpct ? `🍀 <b>Glück gehabt:</b> Die Fangchance lag bei etwa ${pct} %, beim besten Read bei ${bpct} %. Auf Dauer kostet so ein Wurf Punkte.`
        : '🍀 <b>Hat geklappt</b> – aber der beste Read bringt im Schnitt mehr Raumgewinn. Auf Dauer zählt die Entscheidung.';
    } else {
      if (okR && flop) return '🎲 <b>Pech:</b> Gute Gap, aber ein Verteidiger hat sich losgerissen. Richtig entschieden war es trotzdem.';
      if (!okR && pick && sim.yards >= 8) return '🍀 <b>Glück gehabt:</b> Trotz zugestellter Gap ging es weit. Darauf kann man sich nicht verlassen.';
    }
    return '';
  }
  const incLine = sim => sim.type === 'inc' && sim.why ? `🏈 <b>Warum incomplete?</b> ${INC[sim.why][1]}` : '';
  const replayBtn = '<button class="fd-btn c-replay" data-act="replay">▶ Zeig mir den besten Read</button>';
  function replayBest(rp, ctx, onEnd) {
    nameOpts(rp.ro); const b = bestOf(rp.ro);
    R.V.replay(Object.assign({ ctx, onEnd, hint: `▶ Bester Read: ${rp.ro.kind === 'run' ? b.name : `${b.lab} · Fangchance ~${Math.round(b.pc * 20) * 5} %`}` }, rp));
  }
  // ---------- App-Zustand ----------
  let R = { screen: S ? 'hub' : 'start' };
  const app = $('#cApp');
  // Erst alles anhalten (Animation, offener Read, Demo), dann die Seite wechseln
  function halt() { if (R.V) R.V.cancel(); cancelAnimationFrame(R.demoRaf); }
  function go(screen, extra) { halt(); R = Object.assign({ screen }, extra || {}); render(); scrollTo({ top: 0 }); }
  function render() {
    halt(); R.V = null; tipEl.hidden = true;
    if (!S && R.screen !== 'start') R.screen = 'start';
    ({ start: renderStart, hub: renderHub, lesson: renderLesson, drill: renderDrill, game: renderGame, result: renderResult })[R.screen]();
  }
  function newViewer() { R.V = FV.make($('#cV')); return R.V; }

  // ---------- Start ----------
  function renderStart() {
    app.innerHTML = `<section class="g-setup">
      <h1 class="g-h1">Karriere: Rookie Coach</h1>
      <p>Du übernimmst ein Football-Team als neuer Head Coach. In <b>8 Wochen</b> lernst du Schritt für Schritt, was Offense und Defense sehen und entscheiden: erst eine kurze Lektion, dann ein Drill, dann das Spiel. Nach dem Snap friert das Bild ein, und du liest selbst: Welche Gap ist offen? Wer ist frei?</p>
      <h4>Teamname</h4><input class="c-input" id="cName" maxlength="24" placeholder="z. B. Wolfsburg Wölfe" value="">
      <h4>Farben</h4><div class="c-colors">${CAREER_COLORS.map((c, i) => `<label class="c-color" style="--a:${c.jersey};--b:${c.trim}"><input type="radio" name="ccol" value="${c.key}"${i ? '' : ' checked'}><span></span>${c.name}</label>`).join('')}</div>
      <button class="fd-btn fd-play g-start" data-act="create">Los geht's ▶</button>
      <p class="g-note">Alle Teams und Spieler sind erfunden. Der Spielstand wird in diesem Browser gespeichert. Der Ausgang eines Spielzugs hängt von deinem Call, deinem Read und etwas Zufall ab, ein vereinfachtes Modell.</p></section>`;
  }

  // ---------- Büro (Hub) ----------
  function record() { let w = 0, l = 0, t = 0; Object.values(S.weeks).forEach(x => { if (!x.result) return; if (x.result.us > x.result.them) w++; else if (x.result.us < x.result.them) l++; else t++; }); return `${w}-${l}${t ? '-' + t : ''}`; }
  function renderHub() {
    const me = myTeam();
    const totalStars = Object.values(S.weeks).reduce((a, x) => a + starCount(x), 0);
    app.innerHTML = `<section class="c-hub">
      <div class="c-teamhead" style="--tc:${me.jersey};--tc2:${me.trim}">
        <div><small>Head Coach von</small><b>${esc(S.name)}</b></div>
        <div class="c-stat"><small>Bilanz</small><b>${record()}</b></div>
        <div class="c-stat"><small>Sterne</small><b>${totalStars}/24</b></div>
        <div class="c-stat"><small>Coach-Punkte</small><b>${S.points}</b></div>
      </div>
      <h3 class="c-h3">Saison: 8 Lernwochen</h3>
      <div class="c-weeks">${CAREER_WEEKS.map(w => weekTile(w)).join('')}</div>
      <h3 class="c-h3">Dein Kader ${S.points ? `<small>${S.points} Punkt${S.points > 1 ? 'e' : ''} zum Verteilen: +3 pro Klick</small>` : '<small>Sterne bringen Coach-Punkte, damit verbesserst du Spieler.</small>'}</h3>
      <div class="c-roster">${CAREER_SLOTS.map(sl => `<div class="c-player"><span class="c-pos">${sl.pos}</span><div><b>${esc(S.names[sl.key])}</b><small>${sl.what}</small></div><span class="c-rt">${S.ratings[sl.key]}</span>${S.points && S.ratings[sl.key] < 99 ? `<button class="c-up" data-up="${sl.key}" title="+3">＋</button>` : ''}</div>`).join('')}</div>
      <details class="c-settings"><summary>⚙️ Einstellungen</summary>
        <label><input type="checkbox" id="cHelp"${S.help === true ? ' checked' : ''}> 💡-Tipp beim Read immer anbieten (sonst nur in Woche 1–3)</label>
        <button class="fd-btn" data-act="reset">Karriere neu starten</button>
      </details></section>`;
  }
  const starCount = x => x && x.stars ? (x.stars.drill ? 1 : 0) + (x.stars.win ? 1 : 0) + (x.stars.reads ? 1 : 0) : 0;
  function weekTile(w) {
    const st = S.weeks[w.n], open = w.n <= S.week, cur = w.n === S.week, opp = CAREER_TEAMS[w.opp];
    const stars = st ? ['drill', 'win', 'reads'].map(k => st.stars && st.stars[k] ? '★' : '☆').join('') : '';
    return `<button class="c-week${cur ? ' cur' : ''}${open ? '' : ' locked'}" ${open ? `data-week="${w.n}"` : 'disabled'} style="--oc:${opp.jersey}">
      <small>Woche ${w.n}${st && st.result ? ` · ${st.result.us}:${st.result.them}` : ''}</small>
      <b>${esc(w.title)}</b><span>vs ${opp.emoji} ${esc(opp.city + ' ' + opp.name)}</span>
      <em>${open ? (stars || (cur ? 'Jetzt spielen ▶' : '')) : '🔒'}</em></button>`;
  }

  // ---------- Lektion ----------
  // Letzte Karte „Neu im Playbook“: Plays, die diese Woche dazukommen, und Coverages, die der Gegner ab jetzt spielt
  function lessonCards(w) {
    const plays = w.unlock.filter(k => OPLAYS[k]), covs = Object.keys(DEF_FROM).filter(d => DEF_FROM[d] === w.n);
    return w.n > 1 && (plays.length || covs.length) ? w.lesson.concat({ t: 'Neu im Playbook', plays, covs }) : w.lesson;
  }
  const playDemoOf = o => ({ o, d: OPLAYS[o].show, best: true, dec: OPLAYS[o].kind === 'run' ? { type: 'run', yards: 7 } : { type: 'comp', yac: 4 } });
  function newCard(card) {
    const b = window.FDMINI.card;
    return `<p class="c-ltext">Tippe etwas an, dann siehst du es auf dem Feld. Gelb ist der Weg, auf den es ankommt.</p>
      ${card.plays.length ? `<h4 class="c-newh">Deine neuen Plays</h4><div class="g-calls">${card.plays.map(k => b('newplay', k, `${OPLAYS[k].short} · <b>${OPLAYS[k].fit}</b>`)).join('')}</div>` : ''}
      ${card.covs.length ? `<h4 class="c-newh">Neue Coverages beim Gegner</h4><div class="g-calls">${card.covs.map(k => b('newcov', k, lookOf(k).title)).join('')}</div>` : ''}`;
  }
  function showNew(kind, k) {
    document.querySelectorAll('[data-newplay], [data-newcov]').forEach(b => b.classList.toggle('on', (b.dataset.newplay || b.dataset.newcov) === k));
    $('#cNewTxt').innerHTML = kind === 'play' ? `${OPLAYS[k].icon} <b>${OPLAYS[k].name} gegen ${DCALLS[OPLAYS[k].show].name}:</b> ${FM.whyOf(k, OPLAYS[k].show).replace(/^(Screen|Draw) gegen [^:]+: /, '')}` : `${DCALLS[k].icon} <b>So erkennst du ${DCALLS[k].name}:</b> ${lookOf(k).desc} ${lookOf(k).tip}`;
    $('#cNewTxt').innerHTML += ` <a class="c-more" href="index.html#/${(kind === 'play' ? OPLAYS : DCALLS)[k].node}" target="_blank" rel="noopener">📖 Mehr dazu im Lernbereich</a>`;
    R.demo = kind === 'play' ? playDemoOf(k) : { look: k }; playDemo(R.demo);
    if ($('#cDemo').getBoundingClientRect().bottom < 60) $('#cDemo').scrollIntoView({ block: 'center', behavior: 'smooth' });
  }
  function renderLesson() {
    const w = CAREER_WEEKS[R.week - 1], cards = lessonCards(w), i = R.i || 0, card = cards[i], isNew = !!card.plays, last = i === cards.length - 1;
    R.demo = isNew ? null : card.demo;
    const opp = CAREER_TEAMS[w.opp];
    app.innerHTML = `<section class="c-lesson">
      <div class="c-crumb"><a href="#" data-act="hub">← Büro</a> · Woche ${w.n}: ${esc(w.title)} · <b>Lektion</b> → Drill → Spiel vs ${esc(opp.name)}</div>
      ${i === 0 ? `<p class="c-goal">🎯 ${rich(w.goal)}</p>` : ''}
      <div class="c-lgrid">
        <div>${card.demo || isNew ? '<canvas class="c-demo" id="cDemo"></canvas><button class="fd-btn" data-act="demo">↺ Nochmal</button>' : '<div class="c-nodemo">🏈</div>'}${isNew ? '<p class="c-newtxt" id="cNewTxt"></p>' : ''}</div>
        <div class="q-card"><div class="q-top"><span>Lektion ${i + 1}/${cards.length}</span><span>Woche ${w.n}</span></div>
          <h3>${esc(card.t)}</h3>${isNew ? newCard(card) : `<p class="c-ltext">${rich(card.x)}</p>`}
          ${card.more ? `<a class="c-more" href="index.html#/${card.more}" target="_blank" rel="noopener">📖 Mehr dazu im Lernbereich</a>` : ''}
          ${last ? `<p class="c-tip">💡 ${esc(w.tip)}</p>` : ''}
          <div class="g-row">${i > 0 ? '<button class="fd-btn" data-act="lprev">← Zurück</button>' : ''}<button class="fd-btn fd-play" data-act="lnext">${last ? 'Zum Drill →' : 'Weiter →'}</button></div>
        </div></div></section>`;
    if (isNew) { if (card.plays.length) showNew('play', card.plays[0]); else showNew('cov', card.covs[0]); } else if (card.demo) playDemo(card.demo);
  }
  function playDemo(dm) {
    const cv = $('#cDemo'); if (!cv || !dm) return;
    cancelAnimationFrame(R.demoRaf);
    const tv = TopView(cv), seed = 7;
    if (dm.look) { tv.draw(staticSim('iz', dm.look, seed), 0, { yl: 30, toGo: 10, offTeam: myTeam(), defTeam: oppTeam(R.week) }); return; }
    const ro = scoreRead(readOptions(dm.o, dm.d, seed), { down: 1, toGo: 10 }, dm.o, dm.d);
    const sim = buildSim(dm.o, dm.d, dm.dec, 30, aim(ro, (dm.best || dm.target || dm.lane) && ro ? bestOf(ro) : null, seed));
    const ctx = { yl: 30, toGo: 10, offTeam: myTeam(), defTeam: oppTeam(R.week) };
    if ((dm.lane || dm.best) && ro && ro.kind === 'run') Object.assign(ctx, { readT: ro.tDec, readRun: true, gaps: ro, gapHint: true });
    let fi = 0, last = 0, acc = 0;
    const step = ts => { if (!last) last = ts; acc += Math.min((ts - last) / 1000, 0.25); last = ts; while (acc >= sim.dt && fi < sim.frames.length - 1) { fi++; acc -= sim.dt; } tv.draw(sim, fi, ctx); if (fi < sim.frames.length - 1 && document.body.contains(cv)) R.demoRaf = requestAnimationFrame(step); };
    R.demoRaf = requestAnimationFrame(step);
  }

  // ---------- Drill ----------
  function renderDrill() {
    if (R.V) R.V.cancel();
    const w = CAREER_WEEKS[R.week - 1];
    if (R.di == null) { R.di = 0; R.dok = 0; }
    if (R.di >= w.drills.length) {
      const ok = R.dok >= 2;
      markStar(w.n, 'drill', ok);
      app.innerHTML = `<section class="q-card c-mid"><h3>Drill: ${R.dok} von ${w.drills.length} richtig ${ok ? '★' : ''}</h3>
        <p>${ok ? 'Stark, Stern verdient! Jetzt ab ins Spiel.' : 'Kein Stern diesmal, aber du kannst trotzdem spielen oder den Drill wiederholen.'}</p>
        <p class="c-tip">🔎 Scouting ${oppTeam(w.n).emoji} ${esc(oppTeam(w.n).name)}: ${esc(oppTeam(w.n).style)}</p>
        <div class="g-row"><button class="fd-btn fd-play" data-act="startgame">Zum Spiel vs ${esc(oppTeam(w.n).name)} →</button><button class="fd-btn" data-act="redrill">Drill wiederholen</button></div></section>`;
      return;
    }
    const dr = w.drills[R.di];
    const st = Object.assign({ down: 1, toGo: 10, yl: 30 }, dr.st || {}), seed = Math.floor(rnd() * 1e9);
    const q = dr.type === 'read' ? `Read-Training: ${OPLAYS[dr.o].name} gegen ${DCALLS[dr.d].name}. Nach dem Snap friert das Bild ein: ${OPLAYS[dr.o].kind === 'run' ? 'Welche Gap ist offen?' : 'Wer ist frei?'}`
      : dr.type === 'call' ? `${ordinal(st.down)} & ${st.toGo}. Du siehst: ${lookOf(dr.look).title}. Was callst du?`
      : `Du bist die Defense. ${ordinal(st.down)} & ${st.toGo}. Die Offense kommt so: ${formTxt(dr.o)}. Was callst du?`;
    app.innerHTML = `<section class="c-play">
      <div class="c-crumb"><a href="#" data-act="hub">← Büro</a> · Woche ${w.n}: Lektion → <b>Drill ${R.di + 1}/${w.drills.length}</b> → Spiel</div>
      <div class="g-grid c-grid"><div>${FV.html({ id: 'cV' })}</div>
      <div class="g-panel" id="cPanel"><h3>Drill ${R.di + 1}</h3><p>${esc(q)}</p><div id="cAsk"></div></div></div></section>`;
    const V = newViewer(), me = myTeam(), opp = oppTeam(w.n), meOff = dr.type !== 'dcall';
    const ctx = { yl: st.yl, toGo: st.toGo, offTeam: meOff ? me : opp, defTeam: meOff ? opp : me };
    const neutral = { qb: 72, rb: 72, wr: 72, ol: 72, edge: 72, cb: 72 };
    const calls = (keys, src) => `<div class="g-calls pics">${keys.filter(k => src[k]).map(k => window.FDMINI.card('dpick', k)).join('')}</div>`;
    const done = (ok, text, extra) => {
      if (ok) R.dok++;
      AU(ok ? 'right' : 'wrong');
      $('#cAsk').innerHTML = `<p class="q-res ${ok ? 'ok' : 'no'}">${ok ? 'Richtig!' : 'Nicht ganz.'}</p><p>${text}</p>${extra || ''}<button class="fd-btn fd-play" data-act="dnext">Weiter →</button>`;
    };
    R.replay = null; R.onSnap = null; R.onDPick = null;
    if (dr.type === 'read') {
      const ro = scoreRead(readOptions(dr.o, dr.d, seed), st, dr.o, dr.d);
      $('#cAsk').innerHTML = '<button class="fd-btn fd-play" data-act="snap">🏈 Snap!</button>';
      V.still(staticSim(dr.o, dr.d, seed), ctx);
      R.onSnap = () => {
        $('#cAsk').innerHTML = '<p class="muted">Schau genau hin …</p>';
        snapRead(dr.o, dr.d, ro, st, seed, ctx, true, (pick, fi) => {
          const ok = goodRead(ro, pick), use = pick || bestOf(ro);
          const fin = buildSim(dr.o, dr.d, resolvePlay(dr.o, dr.d, st, neutral, neutral, use), st.yl, aim(ro, use, seed));
          const extra = [incLine(fin), luckLine(ro, pick, fin, st)].filter(Boolean).map(x => `<p class="c-luck">${x}</p>`).join('') + (ok ? '' : replayBtn);
          R.replay = ok ? null : { o: dr.o, d: dr.d, ro, st, seed, offTeam: ctx.offTeam, defTeam: ctx.defTeam };
          V.play(fin, ctx, fi, null, () => { FV.playing(false); done(ok, readFeedback(ro, pick, st), extra); });
        });
      };
      return;
    }
    // Call-Drill: Offense gegen einen Look oder Defense gegen eine Formation
    const run = (o, d) => {
      const ro = scoreRead(readOptions(o, d, seed), st, o, d), pick = ro ? bestOf(ro) : null;
      V.play(buildSim(o, d, resolvePlay(o, d, st, neutral, neutral, pick), st.yl, aim(ro, pick, seed)), ctx, 0, null);
    };
    if (meOff) {
      const plays = offPlays(w.n); FM.warm(plays, [dr.look]);
      V.still(staticSim('iz', dr.look, seed), ctx);
      $('#cAsk').innerHTML = calls(plays, OPLAYS);
      R.onDPick = k => { const j = FM.judge(plays, k, dr.look, st); run(k, dr.look); done(j.ok, callText(j, k, dr.look, st)); };
    } else {
      V.still(staticSim(dr.o, 'c2', seed), ctx); FM.warm(Object.keys(expect(DRILL_MIX, dr.o, st).mix), Object.keys(DCALLS));
      $('#cAsk').innerHTML = calls(Object.keys(DCALLS), DCALLS);
      R.onDPick = k => {
        const e = expect(DRILL_MIX, dr.o, st), good = goodDefs(e.mix, st), ok = good.indexOf(k) >= 0;
        run(dr.o, k); done(ok, defText(ok, good, e, dr.o, k, st));
      };
    }
  }
  // Typische Offense für die Defense-Drills
  const DRILL_MIX = { iz: 2, oz: 1.2, power: 1.5, iso: 1.5, quick: 1.5, mid: 1.5, deep: 0.8, screen: 0.8, pa: 1, draw: 0.4 };
  function readFeedback(ro, pick, st) {
    const sep = o => { const v = Math.round(o.sep * 2) / 2; return v < 0.5 ? 'kein Platz' : `${v >= 15 ? '15+' : String(v).replace('.', ',')} ${v === 1 ? 'Yard' : 'Yards'} Platz`; };
    const dep = o => { const v = Math.max(0, Math.round(o.depth)); return `${v} ${v === 1 ? 'Yard' : 'Yards'} tief`; };
    if (ro.kind === 'run') {
      const best = bestOf(ro), df = x => x.nDef === 0 ? 'kein freier Verteidiger' : x.nDef === 1 ? 'ein freier Verteidiger' : `${x.nDef} freie Verteidiger`;
      if (!pick) return `Zu lange gezögert! Die beste Gap war ${best.name} (${df(best)}).`;
      if (pick.open >= 0.9) return `Gute Gap: ${pick.name} (${df(pick)}).`;
      if (pick.nDef === best.nDef && best.aim > pick.aim + 0.4) return `${best.name} war besser: ${(ro.leads || []).length ? 'Dorthin gehen deine Lead Blocker' : 'Dorthin blocken deine Leute, siehe RUN-Pfeil'}.`;
      return pick.nDef === best.nDef ? `${best.name} war freier: Vor ${pick.name} standen die Verteidiger näher.` : `${best.name} war freier (${df(best)}). In ${pick.name} ${pick.nDef === 1 ? 'stand' : 'standen'} ${df(pick)}.`;
    }
    nameOpts(ro); const best = bestOf(ro);
    if (!pick) return `Zu lange gezögert! Die beste Wahl war ${best.lab} (${sep(best)}, ${dep(best)}).`;
    if (goodRead(ro, pick)) return `Guter Read: ${pick.lab} hatte ${sep(pick)} und war ${dep(pick)}${pick.gain >= st.toGo ? ', genug für den First Down' : ''}.`;
    if (pick.open >= best.open - 0.05 && pick.depth < best.depth) return `${pick.lab} war frei, aber nur ${dep(pick)}${st.toGo > pick.gain ? ` – du brauchtest ${st.toGo}` : ''}. Mehr gebracht hätte ${best.lab} (${sep(best)}, ${dep(best)}).`;
    if (pick.open >= 0.5) return `${pick.lab} war erreichbar (${sep(pick)}, ${dep(pick)}). Mehr gebracht hätte im Schnitt ${best.lab} (${sep(best)}, ${dep(best)}).`;
    if (pick.depth > best.depth + 4) return `${pick.lab} war tief, aber zu eng gedeckt (${sep(pick)}). Sicherer und besser: ${best.lab} (${sep(best)}, ${dep(best)}).`;
    return `${pick.lab} war zu eng gedeckt (${sep(pick)}). Besser: ${best.lab} (${sep(best)}, ${dep(best)}).`;
  }

  // ---------- Spiel ----------
  const DRIVES = 6; // je 3 Drives, danach bei Gleichstand höchstens zwei Overtime-Runden
  function startGame(n) {
    halt();
    const w = CAREER_WEEKS[n - 1];
    R = { screen: 'game', week: n, G: { opp: w.opp, us: 0, them: 0, order: ['me', 'op', 'me', 'op', 'me', 'op'], idx: -1, log: [], good: 0, total: 0, st: null, phase: 'intro', mine: { off: [], def: [], first: [] } } };
    if (window.FDAUDIO) FDAUDIO.start();
    render();
  }
  function offRatings() { return S.ratings; }
  function renderGame() {
    const w = CAREER_WEEKS[R.week - 1], G = R.G;
    app.innerHTML = `<section class="c-play">
      <div class="c-crumb"><a href="#" data-act="hub">← Büro</a> · Woche ${w.n}: Lektion → Drill → <b>Spiel</b></div>
      <div class="g-score c-score" id="cScore"></div>
      <div class="g-grid c-grid"><div>${FV.html({ id: 'cV' })}</div>
        <div><div class="g-panel" id="cPanel"></div><aside class="g-side c-log"><h4>Spielverlauf</h4><ol class="g-log" id="cLog"></ol></aside></div></div></section>`;
    newViewer();
    if (G.phase === 'intro') { nextDrive(); return; }
    paint();
  }
  function paint() {
    const G = R.G, opp = oppTeam(R.week), me = myTeam(), st = G.st;
    const offIsMe = st && st.off === 'me';
    $('#cScore').innerHTML = [['me', me, G.us], ['op', opp, G.them]].map(([k, t, sc]) => `<div class="sb-team${st && st.off === k ? ' poss' : ''}${k === 'me' ? ' you' : ''}" style="--tc:${t.jersey}"><span>${t.emoji} ${esc(k === 'me' ? me.abbr : t.abbr)}</span><b>${sc}</b>${k === 'me' ? '<i>DU</i>' : ''}</div>`).join('') +
      `<div class="sb-mid">${G.phase === 'end' ? 'FINAL' : st ? `${ordinal(st.down)} &amp; ${st.toGo}<small>BALL ${st.yl === 50 ? '50' : st.yl < 50 ? (offIsMe ? me.abbr : opp.abbr) + ' ' + st.yl : (offIsMe ? opp.abbr : me.abbr) + ' ' + (100 - st.yl)}<i class="sep"> · </i>${driveName()}</small>` : ''}</div>`;
    $('#cLog').innerHTML = G.log.slice(0, 40).map(l => `<li class="${l.head ? 'head' : ''}">${l.t}</li>`).join('');
    panel();
  }
  const driveName = () => R.G.idx < DRIVES ? `DRIVE ${R.G.idx + 1}/${DRIVES}` : 'OVERTIME';
  const ctxOf = () => { const G = R.G, st = G.st; const me = myTeam(), opp = oppTeam(R.week); return { yl: st.yl, toGo: st.toGo, offTeam: st.off === 'me' ? me : opp, defTeam: st.off === 'me' ? opp : me }; };
  function nextDrive() {
    const G = R.G, w = CAREER_WEEKS[R.week - 1];
    G.idx++;
    if (G.idx >= G.order.length) {
      if (G.us !== G.them || G.idx >= DRIVES + 4) return endGame();
      G.order.push('op', 'me'); // Overtime: Der Gegner beginnt, du weißt also, was du brauchst
    }
    const off = G.order[G.idx], ot = G.idx >= DRIVES;
    G.st = { off, yl: ot ? 50 : 25, down: 1, toGo: 10 };
    G.pending = null; G.sub = null; G.showTip = false; G.goForIt = false; G.fb = null; G.replay = null;
    G.log.unshift({ head: true, t: `${ot ? 'Overtime' : `Drive ${G.idx + 1}/${DRIVES}`}: ${off === 'me' ? esc(S.name) : esc(oppTeam(R.week).city + ' ' + oppTeam(R.week).name)} ${ot ? 'ab der Mittellinie' : 'ab der eigenen 25'}` });
    if (off === 'op' && !w.defense) { G.phase = 'auto'; autoDrive(); }
    else G.phase = 'call';
    paint();
  }
  // Gegner-Drive ohne eigene Calls (Woche 1–5): Assistent coacht die Defense
  function autoDrive() {
    const G = R.G, st = G.st, opp = oppTeam(R.week), oR = oppRatings(R.week), my = offRatings();
    let plays = 0, text = '';
    while (!text && plays < 25) {
      if (st.down === 4) {
        const c = autoFourth(st);
        if (c === 'punt') { text = 'punten'; break; }
        if (c === 'fg') { const dist = 100 - st.yl + 17, ok = rnd() < fgProb(dist); if (ok) G.them += 3; text = ok ? `treffen ein Field Goal aus ${dist} Yards (+3)` : `verschießen ein Field Goal aus ${dist} Yards`; break; }
      }
      plays++;
      const o = cpuO(opp, st), d = coachD(opp, o, st), seed = Math.floor(rnd() * 1e9);
      let y;
      if (sackRoll(o, d, oR, my)) y = -7;
      else {
        const pick = cpuPick(scoreRead(readOptions(o, d, seed), st, o, d), oR.qb), r = resolvePlay(o, d, st, oR, my, pick);
        if (r.type === 'int' || r.type === 'fumble') { text = `verlieren den Ball per ${r.type === 'int' ? 'Interception' : 'Fumble'}`; break; }
        y = r.type === 'run' ? r.yards : r.type === 'comp' ? Math.round((pick ? pick.depth : AIR[o]) + r.yac) : 0;
      }
      if (st.yl + y >= 100) { const k = rnd() < 0.94; G.them += 6 + (k ? 1 : 0); text = `erzielen einen Touchdown (+6, Extrapunkt ${k ? 'drin' : 'daneben'})`; break; }
      if (st.yl + y <= 0) { G.us += 2; text = 'kassieren einen Safety (+2 für dich)'; break; }
      st.yl += y;
      if (y >= st.toGo) { st.down = 1; st.toGo = Math.min(10, 100 - st.yl); } else { st.down++; st.toGo -= y; if (st.down > 4) text = 'scheitern auf 4th Down'; }
    }
    G.autoText = `${opp.emoji} ${esc(opp.name)} ${text || 'kommen nicht weiter'} (${plays} ${plays === 1 ? 'Spielzug' : 'Spielzüge'}). Deine Defense hat der Assistenz-Coach gecallt, ab Woche 6 übernimmst du.`;
    G.log.unshift({ t: G.autoText });
    if (/Touchdown/.test(text)) AU('turnover'); else AU('whistle');
  }
  // Der Assistenz-Coach callt meistens passend zu Formation und Situation, manchmal liegt er daneben
  function coachD(opp, o, st) {
    const p = expect(opp.off, o, st).run;
    return pickW(p >= 0.6 ? { box: 3, man: 1, c2: 0.5, blitz: 0.5 } : situation(st) === 'long' ? { c2: 2, man: 1.5, blitz: 1, box: 0.2 } : { box: 1, c2: 1.2, man: 1.2, blitz: 0.5 });
  }
  // Disguise: Die Defense zeigt etwas anderes, als sie spielt (erst ab Woche 4, vorher lernst du die Looks)
  const DISGUISE = w => w < 4 ? 0 : w < 6 ? 0.1 : 0.16;
  function prepare() {
    const G = R.G; if (G.pending) return;
    const st = G.st, opp = oppTeam(R.week), seed = Math.floor(rnd() * 1e9), me = st.off === 'me';
    // Ab Woche 5 stellt sich der Gegner auf deine letzten Calls ein (Tendencies, siehe model.js)
    G.adD = G.adO = null;
    if (R.week >= 5) { if (me) G.adD = FM.adaptD(G.mine.off, defMix(opp, FIRST)); else G.adO = FM.adaptO(G.mine.def, offMix(opp.off, FIRST)); }
    const key = (G.adD || G.adO || {}).key; G.adNew = key !== G.adKey; G.adKey = key;
    if (me) {
      const d = cpuD(opp, st), others = defsFor(R.week).filter(k => k !== d);
      G.pending = { d, look: rnd() < DISGUISE(R.week) ? others[Math.floor(rnd() * others.length)] : d, seed };
      FM.warm(offPlays(R.week), [d]);
    } else { const o = cpuO(opp, st); G.pending = { o, seed }; FM.warm(Object.keys(expect(opp.off, o, st).mix), Object.keys(DCALLS)); }
    showPre();
  }
  // Bild vor dem Snap: gleicher Seed wie im Spielzug, also stehen alle dort, wo sie gleich loslaufen
  function showPre() { const pd = R.G.pending; if (pd) R.V.still(pd.look ? staticSim('iz', pd.look, pd.seed) : staticSim(pd.o, 'c2', pd.seed), ctxOf()); }
  function panel() { fillPanel(); const p = $('#cPanel'); if (p) p.classList.toggle('sub', !!R.G.sub); FV.dock(); }
  function fillPanel() {
    const G = R.G, p = $('#cPanel'), st = G.st;
    const last = G.fb ? `<div class="c-fb">${G.fb}</div>` : '';
    if (G.phase === 'end') {
      p.innerHTML = `<h3>${G.us > G.them ? 'Sieg! 🎉' : G.us < G.them ? 'Niederlage.' : 'Unentschieden.'}</h3><p>${G.us}:${G.them} gegen ${esc(oppTeam(R.week).name)}.</p><button class="fd-btn fd-play" data-act="toresult">Zur Auswertung →</button>`;
      return;
    }
    if (G.phase === 'auto') { p.innerHTML = `${last}<h3>Gegner am Ball</h3><p>${G.autoText}</p><button class="fd-btn fd-play" data-act="nextdrive">Weiter →</button>`; return; }
    if (G.phase === 'pat') { p.innerHTML = `${last}<h3>Touchdown! 🏈 +6</h3><p class="g-q">Extrapunkt oder 2-Point Conversion?</p><div class="g-cats"><button class="g-cat" data-pat="kick"><b>🦶 Kick</b><span>1 Punkt · klappt ~94 %</span></button><button class="g-cat" data-pat="two"><b>💪 2-Point Conversion</b><span>2 Punkte · von der 2 · ~48 %</span></button></div>`; return; }
    if (G.phase === 'over') { p.innerHTML = `${last}<h3>${G.overMsg}</h3><button class="fd-btn fd-play" data-act="nextdrive">${G.idx + 1 < G.order.length ? 'Nächster Drive →' : G.us === G.them && G.idx + 1 < DRIVES + 4 ? 'Overtime →' : 'Zum Ergebnis →'}</button>`; return; }
    if (G.phase === 'anim') { p.innerHTML = `${last}<p class="muted">${G.animMsg || 'Snap …'}</p>`; return; }
    // 4th Down
    if (st.down === 4 && !G.goForIt) {
      if (st.off === 'me' && unlocked(R.week).has('4th')) {
        const dist = 100 - st.yl + 17;
        p.innerHTML = `${last}<h3>4th &amp; ${st.toGo}: Was jetzt?</h3><div class="g-cats">
          <button class="g-cat" data-fourth="punt"><b>🦵 Punt</b><span>Drive vorbei</span></button>
          ${dist <= 58 ? `<button class="g-cat" data-fourth="fg"><b>🥅 Field Goal</b><span>${dist} Yards, ~${Math.round(fgProb(dist) * 100)} %</span></button>` : ''}
          <button class="g-cat" data-fourth="go"><b>🔥 Ausspielen</b><span>${st.toGo} Yards nötig</span></button></div>`;
        return;
      }
      const c = autoFourth(st);
      if (c === 'go') G.goForIt = true;
      else { fourth(c, st.off === 'me'); return; }
    }
    prepare();
    const pd = G.pending, note = FM.adaptNote(G);
    const tipBtn = G.showTip ? '' : '<button class="g-tipbtn" data-act="tip">💡 Tipp</button>';
    if (st.off === 'me') {
      const L = lookOf(pd.look), plays = offPlays(R.week);
      const runs = plays.filter(k => OPLAYS[k].kind === 'run'), passes = plays.filter(k => OPLAYS[k].kind === 'pass' && baseOf(k) !== 'pa'), pas = plays.filter(k => baseOf(k) === 'pa');
      const head = `<div class="g-look"><small>Du siehst</small><b>${L.title}</b><span>${L.desc}</span>${G.showTip ? `<em>💡 ${L.tip}</em>` : tipBtn}</div>`;
      let body;
      if (!G.sub) body = `<p class="g-q">Was tust du?</p><div class="g-cats">
        <button class="g-cat" ${runs.length === 1 ? `data-o="${runs[0]}"` : 'data-cat="run"'}><b>🏃 Run</b><span>${runs.length === 1 ? OPLAYS[runs[0]].name : 'Ball an den HB'}</span></button>
        <button class="g-cat" ${passes.length === 1 ? `data-o="${passes[0]}"` : 'data-cat="pass"'}><b>🎯 Pass</b><span>${passes.length === 1 ? OPLAYS[passes[0]].name : 'Kurz bis tief'}</span></button>
        ${pas.length ? `<button class="g-cat" ${pas.length === 1 ? `data-o="${pas[0]}"` : 'data-cat="pa"'}><b>🎭 Play-Action</b><span>Fake, dann werfen</span></button>` : ''}</div>`;
      else body = `<p class="g-q">${G.sub === 'run' ? 'Welcher Run?' : G.sub === 'pa' ? 'Welche Play-Action?' : 'Welcher Pass?'} <button class="g-back" data-act="back">← zurück</button></p><div class="g-calls pics">${(G.sub === 'run' ? runs : G.sub === 'pa' ? pas : passes).map(k => window.FDMINI.card('o', k)).join('')}</div>`;
      p.innerHTML = `${last}${note}${head}${body}`;
    } else {
      const tip = FM.defTip(expect(oppTeam(R.week).off, pd.o, st).run);
      const head = `<div class="g-look"><small>Du siehst</small><b>${formTxt(pd.o)}</b><span>${ordinal(st.down)} &amp; ${st.toGo} für ${esc(oppTeam(R.week).name)}.</span>${G.showTip ? `<em>💡 ${tip}</em>` : tipBtn}</div>`;
      const body = !G.sub ? `<p class="g-q">Was tust du?</p><div class="g-cats">
        <button class="g-cat" data-d="box"><b>🧱 Run stoppen</b><span>8 in die Box</span></button>
        <button class="g-cat" data-cat="cover"><b>🕸️ Pass Defense</b><span>Man oder Zone</span></button>
        <button class="g-cat" data-cat="blitzes"><b>⚡ Blitz</b><span>Mehr Leute auf den QB</span></button></div>`
        : `<p class="g-q">${G.sub === 'blitzes' ? 'Welcher Blitz?' : 'Welche Coverage?'} <button class="g-back" data-act="back">← zurück</button></p><div class="g-calls pics">${(G.sub === 'blitzes' ? ['blitz', 'c0', 'fire'] : ['c2', 'c3', 'c4', 'man', 'press']).filter(k => DCALLS[k]).map(k => window.FDMINI.card('d', k)).join('')}</div>`;
      p.innerHTML = `${last}${note}${head}${body}`;
    }
  }
  function fourth(c, auto) {
    const G = R.G, st = G.st, who = st.off === 'me' ? S.name : oppTeam(R.week).name;
    if (c === 'go') { G.goForIt = true; panel(); return; }
    let t;
    if (c === 'punt') { t = `${esc(who)}: Punt.`; AU('whistle'); G.overMsg = 'Punt. Drive vorbei.'; }
    else { const dist = 100 - st.yl + 17, ok = rnd() < fgProb(dist); if (ok) { if (st.off === 'me') G.us += 3; else G.them += 3; } AU(ok ? 'fieldgoal' : 'miss'); t = `${esc(who)}: Field Goal aus ${dist} Yards ${ok ? 'drin (+3)' : 'daneben'}.`; G.overMsg = ok ? 'Field Goal! +3' : 'Field Goal daneben.'; }
    if (auto) t += ' <small>(Entscheidung vom Assistenz-Coach, ab Woche 7 entscheidest du)</small>';
    G.log.unshift({ t: `<span class="dd">4TH & ${st.toGo}</span> ${t}` });
    if (!auto) { G.fb = null; G.replay = null; } // Rückmeldung zum 3rd Down stehen lassen, wenn der Coach entscheidet
    G.phase = 'over'; paint();
  }
  // ----- Spielzug mit Read (eigene Offense) -----
  function offPlay(o) {
    const G = R.G, st = G.st, pd = G.pending, d = pd.d, seed = pd.seed, ctx = ctxOf(), my = offRatings(), oR = oppRatings(R.week);
    G.mine.off.push(o); if (st.down === 1) G.mine.first.push(o);
    if (pd.look !== d) ctx.shown = staticSim(o, pd.look, seed).frames[0].P; // Disguise: Die Defense verschiebt sich vor dem Snap
    begin(`${OPLAYS[o].icon} ${OPLAYS[o].name} gegen ${DCALLS[d].icon} ${DCALLS[d].name}${pd.look !== d ? ' (Disguise!)' : ''}`);
    const show = (dec, use, from, ro, pick) => { FV.playing(true); const sim = buildSim(o, d, dec, st.yl, aim(ro, use, seed)); R.V.play(sim, ctx, from, null, () => applyPlay(o, d, sim, ro, pick)); };
    if (sackRoll(o, d, my, oR)) return show({ type: 'sack' }, null, 0, null, null);
    const ro = scoreRead(readOptions(o, d, seed), st, o, d);
    if (!ro) return show(resolvePlay(o, d, st, my, oR, null), null, 0, null, null);
    snapRead(o, d, ro, st, seed, ctx, helpOn(R.week), (pick, fi) => {
      if (!pick && ro.kind === 'pass') return show({ type: 'sack' }, null, fi, ro, null); // zu lange gewartet
      const use = pick || ro.opts.find(x => x.id === 'M') || ro.opts[0];
      show(resolvePlay(o, d, st, my, oR, use), use, fi, ro, pick);
    });
  }
  function begin(msg) { const G = R.G; R.V.cancel(); Object.assign(G, { phase: 'anim', animMsg: msg, fb: null, replay: null, goForIt: false }); panel(); AU('snap'); }
  // ----- Spielzug als Defense -----
  function defPlay(d) {
    const G = R.G, st = G.st, pd = G.pending, o = pd.o, ctx = ctxOf(), oR = oppRatings(R.week), my = offRatings();
    G.mine.def.push(d);
    begin(`${DCALLS[d].icon} ${DCALLS[d].name} gegen ${OPLAYS[o].icon} ${OPLAYS[o].name}`);
    const sack = sackRoll(o, d, oR, my), ro = scoreRead(readOptions(o, d, pd.seed), st, o, d), pick = sack ? null : cpuPick(ro, oR.qb);
    const sim = buildSim(o, d, sack ? { type: 'sack' } : resolvePlay(o, d, st, oR, my, pick), st.yl, aim(ro, pick, pd.seed));
    // Der gegnerische QB liest selbst: Man sieht, wen deine Coverage ihm wegnimmt
    const E = window.FDJOBS.eyes(o, ro, pick, sim); G.eyes = window.FDJOBS.after(o, E.text, pick, sim).map(rich);
    if (E.looks) ctx.looks = E.looks;
    if (ro && ro.kind === 'run') Object.assign(ctx, { gaps: ro, gapHint: true, gapFade: true, readT: ro.tDec, readRun: true });
    FV.playing(true);
    R.V.play(sim, ctx, 0, null, () => applyPlay(o, d, sim, null, null, true));
  }
  function applyPlay(o, d, sim, ro, pick, asDef) {
    const G = R.G, st = G.st, before = Object.assign({}, st);
    const meOff = st.off === 'me';
    let res, end = null;
    if (sim.type === 'int' || sim.type === 'fumble') { res = sim.type === 'int' ? 'Interception!' : 'Fumble!'; end = 'Ballverlust!'; }
    else if (sim.safety) { if (meOff) G.them += 2; else G.us += 2; res = 'Safety!'; end = 'Safety!'; }
    else if (sim.td) { if (meOff) G.us += 6; else { const k = rnd() < 0.94; G.them += 6 + (k ? 1 : 0); res = `Touchdown! (${sim.yards} Yards) · Extrapunkt ${k ? 'drin' : 'daneben'}`; } if (meOff) res = `Touchdown! (${sim.yards} Yards, +6)`; end = meOff ? 'pat' : 'Touchdown für den Gegner.'; }
    else {
      const y = sim.type === 'inc' ? 0 : sim.yards;
      res = sim.type === 'inc' ? 'Incomplete' : sim.type === 'sack' ? `Sack, ${y} Yards` : (y >= 0 ? `+${y} Yards` : `${y} Yards`);
      st.yl += y;
      if (y >= st.toGo) { st.down = 1; st.toGo = Math.min(10, 100 - st.yl); res += ' · <b>First Down!</b>'; setTimeout(() => AU('firstdown'), 200); }
      else { st.down++; st.toGo -= y; if (st.down > 4) { res += ' · Turnover on Downs'; end = 'Turnover on Downs.'; } }
    }
    // Feedback: Call + Read
    const fb = [], pd = G.pending;
    if (!asDef) {
      const plays = offPlays(R.week), j = FM.judge(plays, o, d, before), dis = pd.look !== d;
      // Bei einem Disguise zählt auch, was man sehen konnte
      const good = j.ok || (dis && FM.judge(plays, o, pd.look, before).ok); G.total++; if (good) G.good++;
      fb.push(`${good ? '✅' : '❌'} <b>Call:</b> ${dis ? `Disguise! Gezeigt hat die Defense „${lookOf(pd.look).title}“, gespielt hat sie ${DCALLS[d].name}. ` : ''}${dis && good && !j.ok ? 'Zu dem, was du gesehen hast, war dein Call richtig.' : callText(j, o, d, before)}`);
      if (ro) {
        const okR = goodRead(ro, pick); G.total++; if (okR) G.good++;
        fb.push(`${okR ? '✅' : '❌'} <b>Read:</b> ${readFeedback(ro, pick, before)}`);
        const ll = luckLine(ro, pick, sim, before); if (ll) fb.push(ll);
        if (!okR) G.replay = { o, d, ro, st: before, seed: pd.seed, offTeam: myTeam(), defTeam: oppTeam(R.week) };
      }
      else if (sim.type === 'sack') fb.push(FM.sackText(o, d, adjOf(offRatings(), oppRatings(R.week))));
      const il = incLine(sim); if (il) fb.push(il);
    } else {
      const e = expect(oppTeam(R.week).off, o, before), g = goodDefs(e.mix, before), good = g.indexOf(d) >= 0; G.total++; if (good) G.good++;
      fb.push(`${good ? '✅' : '❌'} <b>Call:</b> ${defText(good, g, e, o, d, before)}`, ...(G.eyes || []));
    }
    G.fb = fb.join('<br>') + (G.replay ? replayBtn : '');
    FV.playing(false);
    G.log.unshift({ t: `<span class="dd">${ordinal(before.down)} & ${before.toGo}</span> ${esc(asDef ? DCALLS[d].name + ' vs ' + OPLAYS[o].name : OPLAYS[o].name + ' vs ' + DCALLS[d].name)} → ${res}` });
    G.pending = null; G.sub = null; G.showTip = false;
    if (end === 'pat') { G.phase = 'pat'; } else if (end) { G.phase = 'over'; G.overMsg = end; } else G.phase = 'call';
    paint();
  }
  function pat(kind) {
    const G = R.G, two = kind === 'two', ok = rnd() < (two ? 0.48 : 0.94);
    if (ok) G.us += two ? 2 : 1;
    AU(ok ? (two ? 'firstdown' : 'fieldgoal') : 'miss');
    const txt = two ? (ok ? '2-Point Conversion geschafft! +2' : '2-Point Conversion gescheitert.') : (ok ? 'Extrapunkt drin! +1' : 'Extrapunkt daneben.');
    G.log.unshift({ t: `🏈 ${txt}` });
    G.fb = null; G.replay = null; G.phase = 'over'; G.overMsg = `Touchdown! 🏈 ${txt}`; paint();
  }
  function endGame() {
    const G = R.G; G.phase = 'end';
    AU(G.us > G.them ? 'win' : G.us < G.them ? 'lose' : 'whistle');
    paint();
  }
  function markStar(n, key, val) {
    S.weeks[n] = S.weeks[n] || { stars: {} };
    const had = S.weeks[n].stars[key];
    if (val && !had) { S.weeks[n].stars[key] = true; S.points++; }
    save();
  }
  function renderResult() {
    const G = R.G, n = R.week, w = CAREER_WEEKS[n - 1];
    const pct = G.total ? Math.round(G.good / G.total * 100) : 0;
    const win = G.us > G.them, readsOk = pct >= 75;
    const before = S.points;
    markStar(n, 'win', win); markStar(n, 'reads', readsOk);
    S.weeks[n].result = { us: G.us, them: G.them };
    if (n === S.week && n < 8) S.week = n + 1;
    save();
    const st = S.weeks[n].stars, gained = S.points - before;
    const nxt = CAREER_WEEKS[n];
    app.innerHTML = `<section class="q-card c-mid">
      <div class="q-top"><span>Woche ${n} · Auswertung</span><span>${esc(w.title)}</span></div>
      <h3>${win ? 'Sieg' : G.us < G.them ? 'Niederlage' : 'Unentschieden'} ${G.us}:${G.them} gegen ${esc(oppTeam(n).name)}</h3>
      <ul class="c-stars"><li>${st.drill ? '★' : '☆'} Drill bestanden</li><li>${st.win ? '★' : '☆'} Spiel gewonnen</li><li>${st.reads ? '★' : '☆'} Gute Entscheidungen (≥&nbsp;75&nbsp;%): ${pct}&nbsp;%</li></ul>
      ${n >= 5 ? FM.tendencies(G.mine) : ''}
      <p>${gained ? `+${gained} Coach-Punkt${gained > 1 ? 'e' : ''}! Verteile sie im Büro auf deine Spieler.` : 'Keine neuen Sterne diesmal.'}</p>
      ${n === 8 ? '<p class="c-tip">🏆 Du hast alle 8 Lernwochen geschafft! Du kannst jede Woche wiederholen und Sterne sammeln.</p>' : nxt ? `<p>Als Nächstes: <b>Woche ${n + 1}: ${esc(nxt.title)}</b> gegen ${CAREER_TEAMS[nxt.opp].emoji} ${esc(CAREER_TEAMS[nxt.opp].city + ' ' + CAREER_TEAMS[nxt.opp].name)}.</p>` : ''}
      <div class="g-row"><button class="fd-btn fd-play" data-act="hub">Ins Büro →</button><button class="fd-btn" data-week="${n}">Woche wiederholen</button></div></section>`;
  }

  // ---------- Klicks ----------
  document.addEventListener('click', e => {
    const t = e.target.closest('button, a, input');
    if (!t) return;
    const a = t.dataset.act;
    if (t.tagName === 'A' && a) e.preventDefault();
    if (a === 'create') { newCareer(($('#cName').value || '').trim(), (document.querySelector('input[name=ccol]:checked') || {}).value); if (window.FDAUDIO) FDAUDIO.start(); go('hub'); }
    else if (a === 'hub') { R.G = null; go('hub'); }
    else if (t.dataset.week) { const n = +t.dataset.week; if (window.FDAUDIO) FDAUDIO.start(); go('lesson', { week: n, i: 0 }); }
    else if (a === 'lnext') { const w = CAREER_WEEKS[R.week - 1]; if (R.i < lessonCards(w).length - 1) { R.i++; renderLesson(); scrollTo({ top: 0 }); } else go('drill', { week: R.week }); }
    else if (a === 'lprev') { R.i--; renderLesson(); }
    else if (a === 'demo') playDemo(R.demo);
    else if (t.dataset.newplay) showNew('play', t.dataset.newplay);
    else if (t.dataset.newcov) showNew('cov', t.dataset.newcov);
    else if (a === 'snap' && R.onSnap) { AU('snap'); R.onSnap(); }
    else if (t.dataset.dpick && R.onDPick) { document.querySelectorAll('[data-dpick]').forEach(b => { b.disabled = true; }); R.onDPick(t.dataset.dpick); R.onDPick = null; }
    else if (a === 'dnext') { R.di++; renderDrill(); scrollTo({ top: 0 }); }
    else if (a === 'replay') {
      const G = R.G, rp = G ? G.replay : R.replay;
      if (rp && R.V && !R.V.replaying && !(G && G.phase === 'anim')) replayBest(rp, { yl: rp.st.yl, toGo: rp.st.toGo, offTeam: rp.offTeam, defTeam: rp.defTeam }, () => { if (G && G.phase === 'call') showPre(); });
    }
    else if (a === 'redrill') go('drill', { week: R.week });
    else if (a === 'startgame') startGame(R.week);
    else if (a === 'nextdrive') { R.V.cancel(); nextDrive(); }
    else if (a === 'toresult') go('result', { week: R.week, G: R.G });
    else if (t.dataset.o && R.G && R.G.phase === 'call') offPlay(t.dataset.o);
    else if (t.dataset.d && R.G && R.G.phase === 'call') defPlay(t.dataset.d);
    else if (t.dataset.cat && R.G) { R.G.sub = t.dataset.cat; AU('click'); panel(); }
    else if (a === 'back' && R.G) { R.G.sub = null; panel(); }
    else if (a === 'tip' && R.G) { R.G.showTip = true; panel(); }
    else if (t.dataset.fourth && R.G && R.G.phase === 'call') { R.V.cancel(); fourth(t.dataset.fourth); }
    else if (t.dataset.pat && R.G && R.G.phase === 'pat') { R.V.cancel(); pat(t.dataset.pat); }
    else if (t.dataset.up && S.points > 0) { S.ratings[t.dataset.up] = Math.min(99, S.ratings[t.dataset.up] + 3); S.points--; save(); AU('right'); renderHub(); }
    else if (t.id === 'cHelp') { S.help = t.checked ? true : null; save(); }
    else if (a === 'reset') { if (confirmReset()) { S = null; try { localStorage.removeItem(KEY); } catch (er) {} go('start'); } }
  });
  // Zurücksetzen ohne Browser-Dialog: zweimal klicken
  let resetArmed = 0;
  function confirmReset() { const now = Date.now(); if (now - resetArmed < 4000) return true; resetArmed = now; const b = document.querySelector('[data-act=reset]'); if (b) b.textContent = 'Sicher? Nochmal klicken zum Löschen'; return false; }

  render();
  window.__fdcareer = { get S() { return S; }, get R() { return R; }, resolvePlay };
})();
