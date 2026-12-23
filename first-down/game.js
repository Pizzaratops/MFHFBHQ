// ============================================================
//  FIRST DOWN — NFL-Woche + Quiz „Was jetzt?“ (26.11.2026)
// ============================================================
//  Idee nach Four Verts (Football-Play-Calling). Du callst Offense
//  oder Defense in einem echten Spiel dieser Woche, die CPU antwortet
//  mit den Saison-Tendenzen des Gegners (data/nfl-week.js, automatisch
//  erzeugt). Den Read macht hier der QB selbst.
//  Ausgang = Modell aus model.js plus Zuschläge aus dem Teamprofil,
//  keine echte Prognose. Feld und Animation: viewer.js.
// ============================================================
(function () {
  'use strict';
  const { OPLAYS, DCALLS, buildSim, staticSim, readOptions, TopView, formOf } = window.FDSIM;
  const FM = window.FDMODEL, FV = window.FDVIEW;
  const { AIR, clamp, pickW, scoreRead, cpuPick, lookOf, formTxt } = FM;
  const $ = s => document.querySelector(s);
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  const rnd = Math.random;

  // ---------- Teams ----------
  // Bears und Lions auch ohne Datendatei (Farben fürs Quiz)
  const TEAMS = {
    CHI: { abbr: 'CHI', name: 'Bears', full: 'Chicago Bears', emoji: '🐻', helmet: '#0b162a', stripe: '#c83803', jersey: '#0b162a', trim: '#c83803', pants: '#e9e4d6', end: '#0b162a', off: {}, def: {}, notes: { off: [], def: [] } },
    DET: { abbr: 'DET', name: 'Lions', full: 'Detroit Lions', emoji: '🦁', helmet: '#b0b7bc', stripe: '#0076b6', jersey: '#0076b6', trim: '#b0b7bc', pants: '#b0b7bc', end: '#0076b6', off: {}, def: {}, notes: { off: [], def: [] } },
  };

  // ---------- Echte NFL-Teams (first-down/data/nfl-week.js) ----------
  const NFL = typeof FD_NFL !== 'undefined' ? FD_NFL : null;
  const pct = v => v == null ? '–' : Math.round(v * 100) + ' %';
  const sgn = v => v == null ? '–' : (v >= 0 ? '+' : '−') + Math.abs(v).toFixed(2).replace('.', ',');
  const LG = NFL ? NFL.league : { passRate: 0.58, pa: 0.25, screen: 0.09, blitz: 0.3, box8: 0.2 };
  const rk = (t, k) => t.rank && t.rank[k] ? ` (Platz ${t.rank[k]})` : '';
  function buildNfl(k) {
    const t = NFL.teams[k], lg = NFL.league;
    return {
      abbr: k, name: t.nick, full: t.name, emoji: '🏈', helmet: t.color, stripe: t.color2, jersey: t.color, trim: t.color2, pants: '#e9e4d6', end: t.color,
      coach: t.coach, record: t.record, prof: t,
      off: { run: clamp(3.5 * (t.off.epaRun - lg.epaRun), -0.8, 0.8), comp: clamp(0.2 * (t.off.epaPass - lg.epaPass), -0.04, 0.04), sack: clamp(0.7 * (t.off.sackRate - lg.sackRate), -0.025, 0.03), intAdd: clamp(0.7 * (t.off.intRate - lg.intRate), -0.012, 0.015) },
      def: { run: clamp(3.5 * (t.def.epaRun - lg.epaRun), -0.8, 0.8), comp: clamp(0.2 * (t.def.epaPass - lg.epaPass), -0.04, 0.04), sack: clamp(0.7 * (t.def.sackRate - lg.sackRate), -0.025, 0.03) },
      notes: {
        off: [`Laufquote bei normaler Distanz ${pct(1 - t.off.passRate.normal)} (Liga ${pct(1 - lg.passRate)}), bei kurzer Distanz ${pct(1 - t.off.passRate.short)}`,
          `Play-Action bei ${pct(t.off.pa)} der Pässe${rk(t, 'pa')}, Screens ${pct(t.off.screen)}`,
          `EPA pro Lauf ${sgn(t.off.epaRun)}${rk(t, 'oRunEpa')}, pro Dropback ${sgn(t.off.epaPass)}${rk(t, 'oPassEpa')}`],
        def: [`Blitzt (5+ Rusher) bei ${pct(t.def.blitz)} der Dropbacks${rk(t, 'blitz')}`,
          `EPA erlaubt pro Lauf ${sgn(t.def.epaRun)}${rk(t, 'dRunEpa')}, pro Dropback ${sgn(t.def.epaPass)}${rk(t, 'dPassEpa')}`,
          `Sack-Rate ${pct(t.def.sackRate)}${rk(t, 'dSack')}, 8+ in der Box ${pct(t.def.box8)}${rk(t, 'box8')}`],
      },
    };
  }
  if (NFL) Object.keys(NFL.teams).forEach(k => { TEAMS[k] = buildNfl(k); });

  // ---------- Ausgang ----------
  // Teamprofil (EPA, Sack- und INT-Rate gegenüber dem Liga-Schnitt) als Zuschläge fürs Modell
  function adjOf(st) { const o = TEAMS[st.offTeam].off, d = TEAMS[st.defTeam].def; return { run: (o.run || 0) + (d.run || 0), comp: (o.comp || 0) + (d.comp || 0), sack: (o.sack || 0) + (d.sack || 0), int: o.intAdd || 0 }; }
  // Der QB liest selbst: meistens nimmt er den besten Read. Gibt { dec, pick, ro } zurück.
  function resolve(o, d, st, ro) {
    const adj = adjOf(st);
    if (FM.sackRoll(o, d, adj)) return { dec: { type: 'sack' }, ro, pick: null };
    const pick = cpuPick(scoreRead(ro, st, o, d), 75);
    return { dec: FM.resolve(o, d, st, pick, adj), ro, pick };
  }

  // ---------- CPU ----------
  function situation(st) { return st.toGo <= 2 ? 'short' : (st.toGo >= 7 && st.down >= 2) ? 'long' : 'normal'; }
  // Grund-Call nach Situation und Teamprofil, dann die genaue Coverage (die Datei kennt nur Blitz- und Box-Quote)
  const SPLIT = { c2: { c2: 0.4, c3: 0.4, c4: 0.2 }, man: { man: 0.65, press: 0.35 }, blitz: { blitz: 0.55, fire: 0.3, c0: 0.15 }, box: { box: 1 } };
  function defMix(st) {
    const s = situation(st), T = TEAMS[st.defTeam];
    const w = s === 'short' ? { box: 0.5, man: 0.2, blitz: 0.15, c2: 0.15 } : s === 'long' ? { c2: 0.4, man: 0.25, blitz: 0.28, box: 0.07 } : { box: 0.25, c2: 0.3, man: 0.27, blitz: 0.18 };
    if (T.prof) { const d = T.prof.def; w.box *= clamp((d.box8 || LG.box8) / LG.box8, 0.4, 2.5); w.blitz *= clamp((d.blitz || LG.blitz) / LG.blitz, 0.5, 1.8); }
    const all = {}; Object.keys(w).forEach(g => Object.keys(SPLIT[g]).forEach(d => { all[d] = w[g] * SPLIT[g][d]; }));
    return FM.shift(all, G && st === G.st ? G.adD : null); // adD, adO: stellt sich auf deine letzten Calls ein (Tendencies, siehe model.js)
  }
  const cpuDefense = st => pickW(defMix(st));
  // Tendenzen der Offense in dieser Situation als Gewichte je Play (für die CPU und für die Bewertung deines Defense-Calls)
  const split = (w, key, v, parts) => { w[key] = v; Object.keys(parts).forEach(k => { const x = v * parts[k]; w[k] = (w[k] || 0) + x; w[key] -= x; }); };
  function offMix(st) {
    const s = situation(st), T = TEAMS[st.offTeam], o = (T.prof && T.prof.off) || {}, w = {};
    const pr = o.passRate && o.passRate[s] != null ? o.passRate[s] : LG.passRate, run = 1 - pr, ins = o.insideRun != null ? o.insideRun : 0.5, uc = o.ucInside != null ? o.ucInside : 0.5, dp = o.depth || { quick: 0.45, mid: 0.33, deep: 0.22 };
    const k = s === 'short' ? 1.8 : 1;
    w.power = run * ins * uc * 0.35 * k; w.iso = run * ins * uc * 0.25 * k;
    split(w, 'iz', run * ins * (1 - uc * 0.6), { draw: s === 'long' ? 0.35 : 0.08, iz13: s === 'long' ? 0 : 0.28 });
    split(w, 'oz', run * (1 - ins), { toss20: 0.2 });
    const pa = pr * (o.pa != null ? o.pa : LG.pa) * (s === 'long' ? 0.4 : 1), scr = pr * (o.screen != null ? o.screen : LG.screen), rest = Math.max(0, pr - pa - scr);
    w.screen = scr;
    split(w, 'pa', pa, { pa13: s === 'long' ? 0 : 0.1 });
    split(w, 'quick', rest * dp.quick, { stick: 0.3, mesh: 0.15 });
    split(w, 'mid', rest * dp.mid * (s === 'long' ? 1.3 : 1), { smash: 0.25, flood: 0.25 });
    split(w, 'deep', rest * dp.deep, { verts: 0.35 });
    return FM.shift(w, G && st === G.st ? G.adO : null);
  }
  const cpuOffense = st => pickW(offMix(st));
  function cpuFourth(st) {
    const toGoal = 100 - st.yl;
    if (st.toGo <= 1 && st.yl >= 40) return 'go';
    if (toGoal + 17 <= 52) return 'fg';
    if (st.yl >= 60 && st.toGo <= 3) return 'go';
    return 'punt';
  }
  const fgProb = dist => dist <= 30 ? 0.97 : dist <= 40 ? 0.9 : dist <= 50 ? 0.75 : dist <= 55 ? 0.55 : 0.3;

  // ---------- Zustand ----------
  let G = null;
  const AU = n => window.FDAUDIO && window.FDAUDIO.fx(n);
  const ordinal = n => ['', '1ST', '2ND', '3RD', '4TH'][n];
  function spot(st) { const y = st.yl; return y === 50 ? 'Mittellinie' : y < 50 ? `eigenen ${y}` : `gegnerischen ${100 - y}`; } // „Ball an der …“
  function spotShort(st) { const y = st.yl; return y === 50 ? '50' : y < 50 ? `${st.offTeam} ${y}` : `${st.defTeam} ${100 - y}`; }

  function newGame(user, cpu, mode, teams) {
    let order;
    if (mode === 'off') order = [user];
    else if (mode === 'def') order = [cpu];
    else { const first = rnd() < 0.5 ? user : cpu, second = first === user ? cpu : user; order = [first, second, first, second, first, second]; }
    if (window.FDAUDIO) FDAUDIO.start();
    G = { user, cpu, mode, order, drives: order.length, idx: -1, teams: teams || [user, cpu], score: { [user]: 0, [cpu]: 0 }, log: [], stats: { [user]: { yds: 0, plays: 0 }, [cpu]: { yds: 0, plays: 0 } }, good: 0, total: 0, mine: { off: [], def: [], first: [] } };
    nextDrive();
  }
  // Overtime nur im ganzen Spiel: bei Gleichstand je ein Drive ab der Mittellinie, höchstens zwei Runden
  const canOT = () => G.mode === 'game' && G.score[G.user] === G.score[G.cpu] && G.idx + 1 < G.drives + 4;
  function nextDrive() {
    V.cancel();
    G.idx++;
    if (G.idx >= G.order.length) { G.idx--; if (!canOT()) return endGame(); G.idx++; G.order.push(G.cpu, G.user); }
    const off = G.order[G.idx], ot = G.idx >= G.drives;
    G.st = { offTeam: off, defTeam: off === G.user ? G.cpu : G.user, yl: ot ? 50 : 25, down: 1, toGo: 10, plays: 0 };
    G.phase = 'call'; G.pending = null; G.sub = null; G.showTip = false; G.goForIt = false; G.last = null; G.lastWhy = null;
    G.log.unshift({ head: true, text: `${driveName()}: ${TEAMS[off].full} ${ot ? 'ab der Mittellinie' : 'ab der eigenen 25'}` });
    renderAll();
  }
  const driveName = () => G.idx >= G.drives ? 'Overtime' : `Drive ${G.idx + 1}/${G.drives}`;
  const userOnOffense = () => G.st.offTeam === G.user;

  // ---------- Spielzug ----------
  const ctxOf = st => ({ yl: st.yl, toGo: st.toGo, offTeam: TEAMS[st.offTeam], defTeam: TEAMS[st.defTeam] });
  function runPlay(o, d) {
    if (!userOnOffense()) G.mine.def.push(d); else { G.mine.off.push(o); if (G.st.down === 1) G.mine.first.push(o); }
    const st = G.st, pd = G.pending, seed = pd.seed, r = resolve(o, d, st, readOptions(o, d, seed));
    const sim = buildSim(o, d, r.dec, st.yl, Object.assign({ seed }, !r.pick ? {} : r.ro.kind === 'run' ? { lane: r.pick.x } : { target: r.pick.id }));
    const e = userOnOffense() ? null : FM.expect(offMix(st), o);
    // Der QB liest selbst: sein Blick läuft im Bild mit, beim Run die Gaps rund um den Handoff
    const E = window.FDJOBS.eyes(o, r.ro, r.pick, sim), ctx = ctxOf(st);
    if (E.looks) ctx.looks = E.looks;
    if (pd.look && pd.look !== d) ctx.shown = staticSim(o, pd.look, seed).frames[0].P; // Disguise: Die Defense verschiebt sich vor dem Snap
    if (r.ro && r.ro.kind === 'run') Object.assign(ctx, { gaps: r.ro, gapHint: true, gapFade: true, readT: r.ro.tDec, readRun: true });
    G.pending = null; G.sub = null; G.showTip = false; G.goForIt = false; G.phase = 'anim';
    G.last = { o, d, sim, look: pd.look, e, ctx, eyes: E.text, pick: r.pick };
    renderCalls();
    V.cancel(); FV.playing(true); AU('snap');
    V.play(sim, G.last.ctx, 0, null, () => { FV.playing(false); applyResult(o, d, sim); });
  }
  // War dein Call gut? Gleiche Bewertung wie in der Karriere
  const ALL = Object.keys(OPLAYS);
  function verdict(o, d, st) {
    const L = G.last; let ok, text;
    if (st.offTeam === G.user) {
      const j = FM.judge(ALL, o, d, st), dis = L.look && L.look !== d;
      ok = j.ok || (dis && FM.judge(ALL, o, L.look, st).ok);
      text = `${dis ? `Disguise! Gezeigt hat die Defense „${lookOf(L.look).title}“, gespielt hat sie ${DCALLS[d].name}. ` : ''}${dis && ok && !j.ok ? 'Zu dem, was du gesehen hast, war dein Call richtig.' : FM.callText(j, o, d, st)}`;
    } else { const good = FM.goodDefs(L.e.mix, st); ok = good.indexOf(d) >= 0; text = FM.defText(ok, good, L.e, o, d, st); }
    G.total++; if (ok) G.good++;
    return `${ok ? '✅' : '❌'} ${text}`;
  }
  function applyResult(o, d, sim) {
    const st = G.st, before = Object.assign({}, st);
    st.plays++; G.stats[st.offTeam].plays++;
    let text = `${TEAMS[st.offTeam].name}: <b>${OPLAYS[o].name}</b> gegen <b>${DCALLS[d].name}</b> → `;
    const why = verdict(o, d, before) + (sim.type === 'sack' && st.offTeam === G.user ? '<br>' + FM.sackText(o, d, adjOf(before)) : '');
    let end = null;
    if (sim.type === 'int') { text += '<b>Interception!</b>'; end = 'turnover'; }
    else if (sim.type === 'fumble') { text += `<b>Fumble!</b> Ballverlust nach ${sim.yards} Yards`; end = 'turnover'; }
    else if (sim.safety) { G.score[st.defTeam] += 2; text += '<b>Safety!</b> 2 Punkte für die Defense'; end = 'safety'; }
    else if (sim.td) { G.score[st.offTeam] += 6; G.stats[st.offTeam].yds += sim.yards; text += `<b>Touchdown!</b> (${sim.yards} Yards, +6)`; end = 'td'; if (st.offTeam !== G.user) text += ' · ' + cpuPat(st.offTeam); }
    else {
      const y = sim.type === 'inc' ? 0 : sim.yards;
      G.stats[st.offTeam].yds += y;
      text += sim.type === 'inc' ? 'Incomplete' : sim.type === 'sack' ? `Sack, ${y} Yards` : (y >= 0 ? `+${y} Yards` : `${y} Yards`);
      st.yl += y;
      if (y >= st.toGo) { st.down = 1; st.toGo = Math.min(10, 100 - st.yl); text += ' · <b>First Down!</b>'; setTimeout(() => AU('firstdown'), 250); }
      else { st.down++; st.toGo -= y; if (st.down > 4) { text += ' · Turnover on Downs'; end = 'downs'; } }
    }
    G.log.unshift({ text: `<span class="dd">${ordinal(before.down)} & ${before.toGo}</span> ${text}<br><small>${why}</small>` });
    G.lastWhy = { text, why: [why].concat(window.FDJOBS.after(o, G.last.eyes, G.last.pick, sim).map(window.FDJOBS.plain)).join('<br>'), end };
    if (end === 'td' && st.offTeam === G.user) { G.phase = 'pat'; G.driveEnd = end; }
    else if (end) { G.phase = 'driveover'; G.driveEnd = end; }
    else G.phase = 'call';
    renderAll();
  }
  function fourth(choice) {
    const st = G.st, team = TEAMS[st.offTeam];
    if (choice === 'go') { G.phase = 'call'; G.goForIt = true; renderAll(); return; }
    let text;
    if (choice === 'punt') { text = `${team.name} punten. Drive vorbei.`; G.driveEnd = 'punt'; AU('whistle'); }
    else {
      const dist = 100 - st.yl + 17, ok = rnd() < fgProb(dist);
      if (ok) G.score[st.offTeam] += 3;
      AU(ok ? 'fieldgoal' : 'miss');
      text = `${team.name}: Field Goal aus ${dist} Yards … ${ok ? '<b>drin! +3</b>' : '<b>daneben!</b>'}`;
      G.driveEnd = ok ? 'fg' : 'fgmiss';
    }
    G.log.unshift({ text: `<span class="dd">4TH & ${st.toGo}</span> ${text}` });
    G.lastWhy = { text, why: '', end: G.driveEnd };
    G.phase = 'driveover';
    renderAll();
  }
  function endGame() {
    G.phase = 'end';
    if (G.mode === 'game') AU(G.score[G.user] > G.score[G.cpu] ? 'win' : G.score[G.user] < G.score[G.cpu] ? 'lose' : 'whistle');
    else AU('whistle');
    renderAll();
  }

  // ---------- Bild vor dem Snap ----------
  $('#gViewerBox').innerHTML = FV.html({ id: 'gViewer' });
  const V = FV.make($('#gViewer'));
  function showIdle() { const pd = G && G.pending; if (pd) V.still(pd.look ? staticSim('iz', pd.look, pd.seed) : staticSim(pd.o, 'c2', pd.seed), ctxOf(G.st)); }

  const FORM_DESC = { i21: '2 Running Backs, 1 Tight End, QB direkt hinter dem Center.', gun11: '1 Running Back, 1 Tight End, QB 5 Yards hinter dem Center.', h13: 'Drei Tight Ends und nur ein WR: sehr schwer, sehr nah an der Line.', p20: 'Zwei Running Backs neben dem QB, kein Tight End.', trips: 'Drei Receiver stehen zusammen auf einer Seite.', bunch: 'Drei Receiver eng im Dreieck: unangenehm für Press Man.' };
  function prepareCall() {
    if (G.pending) return;
    const seed = Math.floor(rnd() * 1e9), me = userOnOffense();
    const first = Object.assign({}, G.st, { down: 1, toGo: 10 }); // seine Gewichte bei 1st & 10
    G.adD = me ? FM.adaptD(G.mine.off, defMix(first)) : null; G.adO = me ? null : FM.adaptO(G.mine.def, offMix(first));
    const key = (G.adD || G.adO || {}).key; G.adNew = key !== G.adKey; G.adKey = key;
    if (me) {
      const d = cpuDefense(G.st), keys = Object.keys(DCALLS).filter(k => k !== d);
      G.pending = { d, look: rnd() < 0.15 ? keys[Math.floor(rnd() * keys.length)] : d, seed };
      FM.warm(ALL, [d]);
    } else { const o = cpuOffense(G.st); G.pending = { o, seed }; FM.warm(Object.keys(FM.expect(offMix(G.st), o).mix), Object.keys(DCALLS)); }
    showIdle();
  }

  // ---------- Darstellung ----------
  function renderAll() {
    const el = $('#game');
    if (!G) { el.hidden = true; $('#setup').hidden = false; return; }
    $('#setup').hidden = true; el.hidden = false;
    const st = G.st;
    $('#gScore').innerHTML = G.teams.map(k => `<div class="sb-team${st && st.offTeam === k ? ' poss' : ''}${G.user === k ? ' you' : ''}" style="--tc:${TEAMS[k].jersey}"><span>${TEAMS[k].emoji} ${k}</span><b>${G.score[k]}</b>${G.user === k ? '<i>DU</i>' : ''}</div>`).join('') +
      `<div class="sb-mid">${G.phase === 'end' ? 'FINAL' : `${ordinal(st.down) || '4TH'} &amp; ${st.toGo}<small>BALL ${esc(spotShort(st))}<i class="sep"> · </i>${driveName().toUpperCase()}</small>`}</div>`;
    renderPanel();
    $('#gLog').innerHTML = G.log.slice(0, 30).map(l => l.head ? `<li class="head">${l.text}</li>` : `<li>${l.text}</li>`).join('');
  }
  function renderCalls() {
    $('#gPanel').innerHTML = `<div class="g-reveal"><div><small>${TEAMS[G.st.offTeam].name} Offense</small><b>${OPLAYS[G.last.o].icon} ${OPLAYS[G.last.o].name}</b></div><span>vs</span><div><small>${TEAMS[G.st.defTeam].name} Defense</small><b>${DCALLS[G.last.d].icon} ${DCALLS[G.last.d].name}</b></div></div><p class="muted">Snap …</p>`;
  }
  function renderPanel() { fillPanel(); $('#gPanel').classList.toggle('sub', !!(G && G.sub)); FV.dock(); }
  function fillPanel() {
    const p = $('#gPanel'), st = G.st;
    if (G.phase === 'end') {
      const u = G.score[G.user], c = G.score[G.cpu];
      const verdict = G.mode === 'game' ? (u > c ? 'Gewonnen! 🎉' : u < c ? 'Verloren.' : 'Unentschieden.') : G.mode === 'off' ? `Dein Drive: ${u} Punkte.` : `Gegner-Drive: ${c} Punkte zugelassen.`;
      p.innerHTML = `<h3>${verdict}</h3>
        <p>${G.teams.filter(k => G.stats[k].plays).map(k => `${TEAMS[k].name} ${G.stats[k].yds} Yards in ${G.stats[k].plays} Spielzügen`).join(' · ')}.</p>
        ${G.total ? `<p>Gute Calls: <b>${Math.round(G.good / G.total * 100)} %</b> (${G.good} von ${G.total}).</p>` : ''}${FM.tendencies(G.mine)}
        <div class="g-row"><button class="fd-btn fd-play" data-act="again">Nochmal</button><button class="fd-btn" data-act="setup">Anderes Team / Modus</button></div>`;
      return;
    }
    if (G.phase === 'pat') {
      p.innerHTML = `<h3>Touchdown! 🏈 +6</h3><p class="g-q">Und jetzt? Extrapunkt oder 2-Point Conversion?</p><div class="g-cats"><button class="g-cat" data-pat="kick"><b>🦶 Kick</b><span>1 Punkt · klappt ~94 %</span></button><button class="g-cat" data-pat="two"><b>💪 2-Point Conversion</b><span>2 Punkte · von der 2-Yard-Linie · ~48 %</span></button></div>`;
      return;
    }
    if (G.phase === 'driveover') {
      const msg = { td: 'Touchdown! 🏈', fg: 'Field Goal!', fgmiss: 'Field Goal daneben.', punt: 'Punt.', turnover: 'Ballverlust!', downs: 'Turnover on Downs.', safety: 'Safety!' }[G.driveEnd] || 'Drive vorbei.';
      p.innerHTML = `<h3>${msg}</h3>${G.lastWhy && G.lastWhy.why ? `<p class="g-why">${G.lastWhy.why}</p>` : ''}
        <div class="g-row"><button class="fd-btn fd-play" data-act="nextdrive">${G.idx + 1 < G.order.length ? 'Nächster Drive →' : canOT() ? 'Overtime →' : 'Zum Ergebnis →'}</button>${G.last ? '<button class="fd-btn" data-act="replay">↺ Nochmal ansehen</button>' : ''}</div>`;
      return;
    }
    if (G.phase === 'anim') return;
    const lastLine = G.lastWhy && G.st.plays ? `<p class="g-why">${G.lastWhy.why}</p>` : '';
    const replayBtn = G.last && G.st.plays ? '<button class="fd-btn g-mini" data-act="replay">↺ Letzten Spielzug ansehen</button>' : '';
    // 4th Down
    if (st.down === 4 && !G.goForIt) {
      if (userOnOffense()) {
        const dist = 100 - st.yl + 17;
        p.innerHTML = `${lastLine}<h3>4th & ${st.toGo}: Was jetzt?</h3><p>Ball an der ${esc(spot(st))}. Punten, Field Goal oder ausspielen?</p>
          <div class="g-calls">
            <button class="g-call" data-fourth="punt"><b>🦵 Punt</b><span>Ball weit wegkicken, Drive vorbei</span></button>
            ${dist <= 58 ? `<button class="g-call" data-fourth="fg"><b>🥅 Field Goal</b><span>${dist} Yards, ca. ${Math.round(fgProb(dist) * 100)} % Treffer</span></button>` : ''}
            <button class="g-call" data-fourth="go"><b>🔥 Ausspielen</b><span>Schaffst du ${st.toGo} Yards nicht, ist der Ball weg</span></button>
          </div>${replayBtn}`;
      } else {
        const c = cpuFourth(st);
        if (c === 'go') { G.goForIt = true; fillPanel(); return; }
        fourth(c); return;
      }
      return;
    }
    prepareCall();
    const pend = G.pending, note = FM.adaptNote(G);
    const tipBtn = G.showTip ? '' : '<button class="g-tipbtn" data-act="tip">💡 Tipp</button>';
    if (userOnOffense()) {
      const L = lookOf(pend.look);
      const head = `<div class="g-look"><small>Du siehst</small><b>${L.title}</b><span>${L.desc}</span>${G.showTip ? `<em>💡 ${L.tip}</em>` : tipBtn}</div>`;
      let body;
      if (!G.sub) body = `<p class="g-q">Was tust du?</p><div class="g-cats">
          <button class="g-cat" data-cat="run"><b>🏃 Run</b><span>Ball an den HB</span></button>
          <button class="g-cat" data-cat="pass"><b>🎯 Pass</b><span>Quick, Intermediate, Deep, Screen</span></button>
          <button class="g-cat" data-cat="pa"><b>🎭 Play-Action</b><span>Run-Fake, dann werfen</span></button></div>`;
      else body = `<p class="g-q">${G.sub === 'run' ? 'Welcher Run?' : G.sub === 'pa' ? 'Welche Play-Action?' : 'Welcher Pass?'} <button class="g-back" data-act="back">← zurück</button></p>
          <div class="g-calls pics">${({ run: ['iz', 'oz', 'power', 'iso', 'iz13', 'toss20', 'draw'], pass: ['quick', 'stick', 'mesh', 'mid', 'smash', 'flood', 'deep', 'verts', 'screen'], pa: ['pa', 'pa13'] }[G.sub]).filter(k => OPLAYS[k]).map(k => window.FDMINI.card('o', k)).join('')}</div>`;
      p.innerHTML = `${lastLine}${note}${head}${body}${replayBtn}`;
    } else {
      const head = `<div class="g-look"><small>Du siehst</small><b>${formTxt(pend.o)}</b><span>${FORM_DESC[formOf(pend.o)] || ''}</span>${G.showTip ? `<em>💡 ${FM.defTip(FM.expect(offMix(st), pend.o).run)}</em>` : tipBtn}</div>`;
      let body;
      if (!G.sub) body = `<p class="g-q">Was tust du?</p><div class="g-cats">
          <button class="g-cat" data-d="box"><b>🧱 Run stoppen</b><span>8 Mann in die Box</span></button>
          <button class="g-cat" data-cat="cover"><b>🕸️ Pass Defense</b><span>Man oder Zone Coverage</span></button>
          <button class="g-cat" data-cat="blitzes"><b>⚡ Blitz</b><span>Mehr Leute auf den QB</span></button></div>`;
      else body = `<p class="g-q">${G.sub === 'blitzes' ? 'Welcher Blitz?' : 'Welche Coverage?'} <button class="g-back" data-act="back">← zurück</button></p>
          <div class="g-calls pics">${(G.sub === 'blitzes' ? ['blitz', 'c0', 'fire'] : ['c2', 'c3', 'c4', 'man', 'press']).filter(k => DCALLS[k]).map(k => window.FDMINI.card('d', k)).join('')}</div>`;
      p.innerHTML = `${lastLine}${note}${head}${body}${replayBtn}`;
    }
  }

  // ---------- Setup ----------
  const SET = { gi: null };
  const kickoff = g => (g.day || '') + (g.time || '');
  function setupGames() { return NFL && NFL.games.length ? NFL.games.filter(g => TEAMS[g.away] && TEAMS[g.home]).sort((a, b) => kickoff(a).localeCompare(kickoff(b))) : [{ away: 'CHI', home: 'DET' }]; }
  function berlin(day, time) {
    if (!day) return '';
    const m = +day.slice(5, 7), off = (m >= 11 || m <= 2) ? '-05:00' : '-04:00';
    const d = new Date(`${day}T${time || '13:00'}:00${off}`);
    return d.toLocaleString('de-DE', { timeZone: 'Europe/Berlin', weekday: 'short', day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });
  }
  function teamCard(k, checked, role) {
    const t = TEAMS[k];
    return `<label class="g-team" style="--tc:${t.jersey}"><input type="radio" name="team" value="${k}"${checked ? ' checked' : ''}>
      <div><small class="g-role">${role}</small><b>${t.emoji} ${esc(t.full)}</b>${t.coach ? `<span class="g-coach">HC ${esc(t.coach)} · ${t.record ? t.record.slice(0, t.record[2] ? 3 : 2).join('-') : ''}</span>` : ''}
      <h5>Offense</h5><ul>${t.notes.off.map(n => `<li>${n}</li>`).join('')}</ul>
      <h5>Defense</h5><ul>${t.notes.def.map(n => `<li>${n}</li>`).join('')}</ul></div></label>`;
  }
  function renderSetup() {
    const gs = setupGames();
    if (SET.gi == null) { const i = gs.findIndex(g => g.away === 'CHI' || g.home === 'CHI'); const j = gs.findIndex(g => g.as == null); SET.gi = i >= 0 ? i : j >= 0 ? j : 0; }
    const gm = gs[SET.gi];
    $('#setupGames').innerHTML = NFL ? `<p class="muted">${NFL.round || 'Week ' + NFL.week} · Teamprofile aus der Saison ${NFL.season} bis ${NFL.asof.split('-').reverse().join('.')}</p><div class="g-games">${gs.map((g, i) => `<button class="g-game${i === SET.gi ? ' on' : ''}" data-gi="${i}"><b>${g.away} @ ${g.home}</b><span>${g.as != null ? `Endstand ${g.as}:${g.hs}` : berlin(g.day, g.time)}</span></button>`).join('')}</div>` : '';
    const bears = gm.home === 'CHI'; // Spielen die Bears, sind sie vorausgewählt
    $('#setupTeams').innerHTML = teamCard(gm.away, !bears, 'Auswärts') + teamCard(gm.home, bears, 'Heim');
    simRun++; $('#simOut').innerHTML = '';
  }
  // ---------- Simulation (CPU gegen CPU) ----------
  function simDrive(off, def) {
    const st = { offTeam: off, defTeam: def, yl: 25, down: 1, toGo: 10 };
    for (let k = 0; k < 40; k++) {
      if (st.down === 4) { const c = cpuFourth(st); if (c === 'punt') return 0; if (c === 'fg') return rnd() < fgProb(100 - st.yl + 17) ? 3 : 0; }
      const o = cpuOffense(st), d = cpuDefense(st), list = FM.reads(o, d), { dec, pick } = resolve(o, d, st, list[Math.floor(rnd() * list.length)]);
      if (dec.type === 'int' || dec.type === 'fumble') return 0;
      const y = dec.type === 'run' ? dec.yards : dec.type === 'comp' ? Math.round((pick ? pick.depth : AIR[o]) + dec.yac) : dec.type === 'sack' ? -7 : 0;
      if (st.yl + y >= 100) return 6 + (rnd() < 0.94 ? 1 : 0);
      if (st.yl + y <= 0) return -2;
      st.yl += y;
      if (y >= st.toGo) { st.down = 1; st.toGo = Math.min(10, 100 - st.yl); } else { st.down++; st.toGo -= y; if (st.down > 4) return 0; }
    }
    return 0;
  }
  // CPU nach dem Touchdown: fast immer Kick
  function cpuPat(team) { const two = rnd() < 0.08, ok = rnd() < (two ? 0.48 : 0.94); if (ok) G.score[team] += two ? 2 : 1; return two ? (ok ? '2-Point Conversion (+2)' : '2-Point Conversion gescheitert') : (ok ? 'Extrapunkt (+1)' : 'Extrapunkt daneben'); }
  function simGame(a, h) {
    let sa = 0, sh = 0; const first = rnd() < 0.5;
    const drive = away => { const r = away ? simDrive(a, h) : simDrive(h, a); if (r === -2) { if (away) sh += 2; else sa += 2; } else if (away) sa += r; else sh += r; };
    for (let p = 0; p < 22; p++) drive((p % 2 === 0) === first);
    for (let ot = 0; ot < 4 && sa === sh; ot++) { drive(true); drive(false); }
    return [sa, sh];
  }
  function summary(list) {
    const n = list.length, avg = i => list.reduce((x, g) => x + g[i], 0) / n, m = list.map(g => g[0] - g[1]).sort((x, y) => x - y);
    return { wa: m.filter(x => x > 0).length / n, wh: m.filter(x => x < 0).length / n, ties: m.filter(x => x === 0).length / n, pa: avg(0), ph: avg(1), med: m[Math.floor(n / 2)] };
  }
  // In Häppchen rechnen, damit die Seite dabei bedienbar bleibt
  let simRun = 0;
  function runSimUI() {
    const gm = setupGames()[SET.gi], out = $('#simOut'), run = ++simRun, N = 1000, list = [];
    const step = () => {
      if (run !== simRun) return; // anderes Spiel gewählt oder neu gestartet
      const t0 = Date.now(); while (list.length < N && Date.now() - t0 < 60) list.push(simGame(gm.away, gm.home));
      if (list.length < N) { out.innerHTML = `<p class="muted">Rechne ${N} Spiele … ${Math.round(list.length / N * 100)} %</p>`; setTimeout(step, 0); return; }
      const r = summary(list), A = TEAMS[gm.away], H = TEAMS[gm.home], w = x => Math.round(x * 100), k1 = x => x.toFixed(1).replace('.', ',');
      out.innerHTML = `<div class="g-sim">
        <div class="g-simbar"><i style="width:${w(r.wa)}%;background:${A.jersey}"></i><i style="width:${w(r.ties)}%;background:#888"></i><i style="width:${w(r.wh)}%;background:${H.jersey}"></i></div>
        <p><b>${esc(A.name)} ${w(r.wa)} %</b> · ${w(r.ties) ? `Unentschieden ${w(r.ties)} % · ` : ''}<b>${esc(H.name)} ${w(r.wh)} %</b></p>
        <p>Ø Ergebnis ${k1(r.pa)} : ${k1(r.ph)} · mittlerer Abstand ${r.med > 0 ? A.name + ' +' + r.med : r.med < 0 ? H.name + ' +' + (-r.med) : 'Gleichstand'}</p>
        <p class="g-note">Spielerei: 1000-mal CPU gegen CPU mit den Saison-Tendenzen und EPA-Werten beider Teams im vereinfachten First-Down-Modell. Keine Prognose: ohne Verletzungen, Heimvorteil, Wetter oder Spieluhr; bei Gleichstand bis zu vier Overtime-Runden mit je einem Drive.</p></div>`;
    };
    out.innerHTML = `<p class="muted">Rechne ${N} Spiele …</p>`; setTimeout(step, 30);
  }

  // ---------- Quiz ----------
  const QUIZ = [
    { q: '1st & 10. Die Defense zieht einen Safety nach vorne: 8 in der Box, nur einer tief. Was callst du?', look: ['iz', 'box'], st: [1, 10], side: 'off',
      opts: ['Inside Zone', 'Play-Action', 'Iso mit Fullback'], a: 1, play: ['iz', 'pa', 'iso'],
      why: 'Acht Mann gegen sechs Blocker: Ein Lauf wird schwer. Aber hinten steht nur ein Safety. Play-Action lässt die Box auf den Lauf reinfallen und wirft dahinter. Genau deshalb konnten die Packers gegen Bagent (kein tiefer Ball) so spielen und Detroit gegen Caleb Williams nicht.' },
    { q: '3rd & 8. Linebacker und Nickelback stehen direkt an der Line: Die Defense will blitzen. Was callst du?', look: ['quick', 'blitz'], st: [3, 8], side: 'off',
      opts: ['Deep Pass', 'Screen', 'Power'], a: 1, play: ['deep', 'screen', 'power'],
      why: 'Sechs Rusher heißt: Der QB hat keine Zeit für lange Routen. Ein Screen lässt die Blitzer durch und wirft den Ball genau dorthin, wo sie fehlen. Ein kurzer Pass zur Hot Route wäre auch richtig.' },
    { q: '2nd & 10. Zwei Safeties stehen tief (Cover 2). Welcher Pass hat die besten Chancen?', look: ['mid', 'c2'], st: [2, 10], side: 'off',
      opts: ['Go (ganz tief)', 'Dig (12 Yards, dann quer)', 'Hitch (5 Yards)'], a: 1, play: ['deep', 'mid', 'quick'],
      why: 'Die Tiefe ist durch zwei Safeties zu, kurz außen lauern die Cornerbacks. Die Lücke der Cover 2 liegt zwischen Linebackern und Safeties, genau dort landet der Dig.' },
    { q: 'Du bist die Defense. 3rd & 1, die Offense kommt mit Fullback in der I-Formation. Was callst du?', look: ['iso', 'c2'], st: [3, 1], side: 'def',
      opts: ['Cover 2', '8 in der Box', 'Prevent: alle tief'], a: 1, play: ['c2', 'box'],
      why: 'Fullback, kurze Distanz: Fast sicher kommt ein Lauf. Mehr Verteidiger als Blocker in der Box ist die Antwort.' },
    { q: 'Du bist die Defense. 3rd & 12. Was ist das Wichtigste?', look: ['mid', 'c2'], st: [3, 12], side: 'def',
      opts: ['Alles nach vorne, Run stoppen', 'Den Ball vor sich halten und vor der First-Down-Linie tackeln', 'Jeden Spieler blitzen'], a: 1,
      why: 'Bei Third-and-long reicht der Defense ein Tackle vor der gelben Linie. Zone Coverage mit Safeties tief verhindert den großen Gewinn. Danach muss die Offense punten.' },
    { q: 'Wer darf keinen Vorwärtspass fangen?', opts: ['Der Tight End', 'Der Center', 'Der Halfback'], a: 1,
      why: 'Die fünf Offensive Linemen sind keine erlaubten Passempfänger. TE, HB, FB und WR dürfen fangen.' },
    { q: 'Was heißt „11 Personnel“?', opts: ['1 Running Back, 1 Tight End, also 3 Wide Receiver', '11 Spieler auf dem Feld', '1 Wide Receiver und 1 Tight End'], a: 0,
      why: 'Erste Ziffer = Running Backs, zweite = Tight Ends. Der Rest der fünf Ballträger-Positionen sind Wide Receiver.' },
    { q: 'Was passiert nach einem Incomplete-Pass?', opts: ['Der Ball liegt da, wo er auf den Boden fiel', 'Der Ball geht zurück an die alte Stelle, ein Down ist verbraucht', 'Die Defense bekommt den Ball'], a: 1,
      why: 'Kein Raumgewinn, aber ein Versuch weniger. Außerdem stoppt die Uhr.' },
    { q: 'Ein Guard verlässt seinen Platz, läuft hinter der Line zur anderen Seite und blockt dort vorneweg. Wie heißt das?', opts: ['Pull (typisch für Power)', 'Blitz', 'Screen'], a: 0,
      why: 'Beim Power-Lauf „pullt“ der Guard und steht an der Lücke als Extra-Blocker.' },
    { q: 'Bears @ Lions (Thanksgiving 2026): Warum ist Detroits Plan „erst eng decken, dann Druck“ gegen Caleb Williams riskant?', opts: ['Williams kann nicht tief werfen', 'Hutchinson fehlt als Finisher, und Williams verlängert Spielzüge wie kaum ein anderer', 'Detroit hat keine Cornerbacks'], a: 1,
      why: 'Die Coverage nimmt die ersten Optionen weg, der Druck soll spät kommen. Ohne Hutchinson (und vielleicht ohne Wonnum) fehlt der Spieler, der den QB am Ende erreicht. Williams hält den Ball im Schnitt 3,27 Sekunden.' },
    { q: 'Bears @ Lions (Thanksgiving 2026): Was ermöglicht Jeffery Simmons der Bears-Defense?', opts: ['Mehr Blitzes', 'Druck schon mit vier Rushern, sieben bleiben in der Deckung', 'Er deckt den Slot'], a: 1,
      why: 'In seinen ersten zwei Spielen kamen 5 von 7 Sacks mit vier oder weniger Rushern. Die Blitz-Rate fiel von 38 % auf 19 %.' },
    { q: 'Bears @ Lions (Thanksgiving 2026): Wie will Detroit die beste Third-Down-Defense der Liga umgehen?', opts: ['Viele tiefe Pässe auf Third Down', 'Mit Gibbs auf First und Second Down Raum gewinnen, damit es kein Third-and-long gibt', 'Immer auf Fourth Down ausspielen'], a: 1,
      why: 'Gegner verwandeln gegen die Bears nur 22,8 % der Third Downs. Läuft Gibbs auf Early Downs für 4 bis 6 Yards, kann Goff aus Play-Action werfen statt in Third-and-long.' },
  ];
  let Q = null;
  function startQuiz() {
    const order = QUIZ.map((_, i) => i).sort(() => rnd() - 0.5);
    Q = { order, i: 0, right: 0, answered: false };
    renderQuiz();
  }
  const quizCtx = q => ({ yl: 25, toGo: q.st[1], offTeam: TEAMS.CHI, defTeam: TEAMS.DET });
  function renderQuiz() {
    cancelAnimationFrame(Q.raf); // laufenden Spielzug der letzten Frage anhalten
    const box = $('#quiz');
    if (Q.i >= Q.order.length) {
      box.innerHTML = `<div class="q-card"><h3>Fertig: ${Q.right} von ${Q.order.length} richtig ${Q.right >= 10 ? '🏆' : Q.right >= 7 ? '👍' : '📚'}</h3>
        <div class="g-row"><button class="fd-btn fd-play" data-q="restart">Nochmal</button><a class="fd-btn" href="index.html">Im Lernbereich nachlesen</a></div></div>`;
      return;
    }
    const q = QUIZ[Q.order[Q.i]];
    box.innerHTML = `<div class="q-card">
      <div class="q-top"><span>Frage ${Q.i + 1}/${Q.order.length}</span><span>${Q.right} richtig</span></div>
      ${q.look ? '<canvas id="qCanvas" class="q-canvas"></canvas>' : ''}
      <h3>${esc(q.q)}</h3>
      <div class="q-opts">${q.opts.map((o, i) => `<button class="q-opt" data-a="${i}">${esc(o)}</button>`).join('')}</div>
      <div id="qAfter"></div></div>`;
    if (q.look) { Q.seed = Math.floor(rnd() * 1e9); TopView($('#qCanvas')).draw(staticSim(q.look[0], q.look[1], Q.seed), 0, quizCtx(q)); }
  }
  function answer(i) {
    if (Q.answered) return;
    Q.answered = true;
    const q = QUIZ[Q.order[Q.i]];
    const ok = i === q.a;
    if (ok) Q.right++;
    if (window.FDAUDIO) FDAUDIO.start();
    AU(ok ? 'right' : 'wrong');
    document.querySelectorAll('.q-opt').forEach((b, k) => { b.disabled = true; b.classList.toggle('right', k === q.a); b.classList.toggle('wrong', k === i && !ok); });
    const canTry = q.play && q.play[i];
    $('#qAfter').innerHTML = `<p class="q-res ${ok ? 'ok' : 'no'}">${ok ? 'Richtig!' : 'Nicht ganz.'}</p><p>${esc(q.why)}</p>
      <div class="g-row">${canTry ? `<button class="fd-btn" data-q="try" data-k="${i}">▶ Deinen Call im Spiel ausprobieren</button>` : ''}<button class="fd-btn fd-play" data-q="next">Weiter →</button></div>`;
    $('.q-top span:last-child').textContent = `${Q.right} richtig`;
  }
  function tryCall(i) {
    const q = QUIZ[Q.order[Q.i]], ctx = quizCtx(q), st = { offTeam: 'CHI', defTeam: 'DET', yl: 25, down: q.st[0], toGo: q.st[1] };
    const o = q.side === 'off' ? q.play[i] : q.look[0], d = q.side === 'off' ? q.look[1] : q.play[i];
    const r = resolve(o, d, st, readOptions(o, d, Q.seed)), sim = buildSim(o, d, r.dec, 25, Object.assign({ seed: Q.seed }, !r.pick ? {} : r.ro.kind === 'run' ? { lane: r.pick.x } : { target: r.pick.id }));
    const tv = TopView($('#qCanvas')); let fi = 0, last = 0, acc = 0; AU('snap');
    const step = ts => {
      if (!last) last = ts; acc += Math.min((ts - last) / 1000, 0.25); last = ts;
      while (acc >= sim.dt && fi < sim.frames.length - 1) { fi++; acc -= sim.dt; }
      tv.draw(sim, fi, ctx);
      if (fi < sim.frames.length - 1) { Q.raf = requestAnimationFrame(step); return; }
      const p = document.createElement('p'); p.className = 'q-res'; p.textContent = `Ergebnis diesmal: ${sim.label} (es ist Zufall dabei)`; $('#qAfter').prepend(p);
    };
    Q.raf = requestAnimationFrame(step);
    if ($('#qCanvas').getBoundingClientRect().top < 0) $('#qCanvas').scrollIntoView({ block: 'start', behavior: 'smooth' });
  }

  // ---------- Bedienung ----------
  document.addEventListener('click', e => {
    const t = e.target.closest('button, a');
    if (!t) return;
    if (t.dataset.o && G && G.phase === 'call' && G.pending) runPlay(t.dataset.o, G.pending.d);
    else if (t.dataset.d && G && G.phase === 'call' && G.pending) runPlay(G.pending.o, t.dataset.d);
    else if (t.dataset.cat && G) { G.sub = t.dataset.cat; AU('click'); renderPanel(); }
    else if (t.dataset.act === 'back') { G.sub = null; renderPanel(); }
    else if (t.dataset.act === 'tip') { G.showTip = true; renderPanel(); }
    else if (t.dataset.fourth && G && G.phase === 'call') { V.cancel(); fourth(t.dataset.fourth); }
    else if (t.dataset.act === 'nextdrive') nextDrive();
    else if (t.dataset.pat && G && G.phase === 'pat') {
      V.cancel();
      const two = t.dataset.pat === 'two', ok = rnd() < (two ? 0.48 : 0.94);
      if (ok) G.score[G.user] += two ? 2 : 1;
      AU(ok ? (two ? 'firstdown' : 'fieldgoal') : 'miss');
      const txt = two ? (ok ? '2-Point Conversion geschafft (+2)' : '2-Point Conversion gescheitert') : (ok ? 'Extrapunkt drin (+1)' : 'Extrapunkt daneben');
      G.log.unshift({ text: `🏈 ${txt}` }); if (G.lastWhy) G.lastWhy.text += ' · ' + txt;
      G.phase = 'driveover'; renderAll();
    }
    else if (t.dataset.act === 'replay' && G && G.last && G.phase !== 'anim') { V.cancel(); FV.playing(true); AU('snap'); V.play(G.last.sim, G.last.ctx, 0, null, () => { FV.playing(false); if (G && G.phase === 'call') showIdle(); }); }
    else if (t.dataset.act === 'again') newGame(G.user, G.cpu, G.mode, G.teams);
    else if (t.dataset.act === 'setup') { V.cancel(); G = null; renderAll(); scrollTo({ top: 0 }); }
    else if (t.dataset.act === 'start') { const gm = setupGames()[SET.gi]; const team = document.querySelector('input[name=team]:checked').value; const mode = document.querySelector('input[name=mode]:checked').value; newGame(team, team === gm.away ? gm.home : gm.away, mode, [gm.away, gm.home]); }
    else if (t.dataset.gi != null) { SET.gi = +t.dataset.gi; renderSetup(); }
    else if (t.dataset.act === 'sim') { runSimUI(); }
    else if (t.dataset.a != null && t.classList.contains('q-opt')) answer(+t.dataset.a);
    else if (t.dataset.q === 'next') { Q.i++; Q.answered = false; renderQuiz(); }
    else if (t.dataset.q === 'restart') startQuiz();
    else if (t.dataset.q === 'try') { t.disabled = true; tryCall(+t.dataset.k); }
  });

  function route() {
    const h = location.hash.replace(/^#\/?/, '') || 'spiel';
    const quiz = h === 'quiz';
    document.querySelectorAll('[data-tab]').forEach(a => a.classList.toggle('on', a.dataset.tab === (quiz ? 'quiz' : 'spiel')));
    $('#spielArea').hidden = quiz; $('#quiz').hidden = !quiz;
    if (quiz) V.cancel(); // laufendes Spiel bleibt stehen, wo es ist
    if (quiz && !Q) startQuiz();
    if (!quiz) V.redraw(); // war das Feld ausgeblendet, stimmt jetzt erst seine Größe
  }

  renderSetup();
  window.addEventListener('hashchange', route);
  route();
  window.__fdgame = { resolve, TEAMS, cpuDefense, cpuOffense, simGame, get G() { return G; } };
})();
