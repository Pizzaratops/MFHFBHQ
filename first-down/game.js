// ============================================================
//  FIRST DOWN — NFL-Woche + Quiz „Was jetzt?“ (26.11.2026)
// ============================================================
//  Idee nach Four Verts (Football-Play-Calling). Du callst Offense
//  oder Defense in einem echten Spiel dieser Woche, die CPU antwortet
//  mit den Saison-Tendenzen des Gegners (data/nfl-week.js, automatisch
//  erzeugt). Die Reads triffst du wie in der Karriere (reads.js)
//  oder überlässt sie dem QB; die CPU liest immer selbst.
//  Ausgang = Modell aus model.js plus Zuschläge aus dem Teamprofil,
//  keine echte Prognose. Feld und Animation: viewer.js.
// ============================================================
(function () {
  'use strict';
  const { OPLAYS, DCALLS, buildSim, staticSim, readOptions, TopView, formOf } = window.FDSIM;
  const FM = window.FDMODEL, FV = window.FDVIEW, RD = window.FDREADS;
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
          `Sack-Rate ${pct(t.def.sackRate)}${rk(t, 'dSack')}, 8+ in der Box bei 1st/2nd Down ${pct(t.def.box8)}${rk(t, 'box8')}`],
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
    split(w, 'iz', run * ins * (1 - uc * 0.6), { draw: s === 'long' ? 0.35 : 0.08, iz13: s === 'long' ? 0 : 0.28, insert: 0.1 });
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
    G = { user, cpu, mode, order, drives: order.length, idx: -1, teams: teams || [user, cpu], score: { [user]: 0, [cpu]: 0 }, log: [], stats: { [user]: { yds: 0, plays: 0 }, [cpu]: { yds: 0, plays: 0 } }, good: 0, total: 0, readGood: 0, readTotal: 0, mine: { off: [], def: [], first: [] } };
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
    G.phase = 'call'; G.pending = null; G.sub = null; G.showTip = false; G.goForIt = false; G.last = null; G.lastWhy = null; G.best = null;
    G.log.unshift({ head: true, text: `${driveName()}: ${TEAMS[off].full} ${ot ? 'ab der Mittellinie' : 'ab der eigenen 25'}` });
    renderAll();
  }
  const driveName = () => G.idx >= G.drives ? 'Overtime' : `Drive ${G.idx + 1}/${G.drives}`;
  const userOnOffense = () => G.st.offTeam === G.user;

  // Laufendes Spiel merken: Reiter wechseln, neu laden oder zurück zur Spielauswahl kostet nichts. Gespeichert wird der Stand vor dem Snap
  const GKEY = 'mfhfb:fd-nfl-game', MODE = { game: 'Ganzes Spiel', off: 'Ein Drive Offense', def: 'Ein Drive Defense' };
  function keep() {
    if (!G || G.phase === 'anim') return;
    try { if (G.phase === 'end') localStorage.removeItem(GKEY); else localStorage.setItem(GKEY, JSON.stringify(Object.assign({}, G, { last: null, quit: null }))); } catch (e) {}
  }
  function kept() { try { const g = JSON.parse(localStorage.getItem(GKEY) || 'null'); return g && g.st && g.teams.every(k => TEAMS[k]) ? g : null; } catch (e) { return null; } }
  function resume() {
    const g = kept(); if (!g) return renderSetup();
    if (window.FDAUDIO) FDAUDIO.start();
    G = g; V.still(staticSim('iz', 'c2', 1), ctxOf(G.st)); renderAll(); showIdle(); scrollTo({ top: 0 }); FV.dock(true);
  }

  // ---------- Spielzug ----------
  const ctxOf = st => ({ yl: st.yl, toGo: st.toGo, offTeam: TEAMS[st.offTeam], defTeam: TEAMS[st.defTeam] });
  // Wer liest bei deiner Offense? tip = du mit 💡-Tipp, me = du ohne Hilfe, qb = der QB selbst (so wie bei der CPU)
  const RKEY = 'mfhfb:fd-nfl-reads', READS = ['tip', 'me', 'qb']; let reads = 'tip';
  try { const v = localStorage.getItem(RKEY); if (READS.indexOf(v) >= 0) reads = v; } catch (e) {}
  function runPlay(o, d) {
    const st = G.st, pd = G.pending, seed = pd.seed, me = userOnOffense(), adj = adjOf(st), ctx = ctxOf(st), before = { mine: { off: G.mine.off.slice(), def: G.mine.def.slice(), first: G.mine.first.slice() }, last: G.last, best: G.best, pending: pd, goForIt: G.goForIt };
    const L = G.last = { o, d, seed, look: pd.look, e: me ? null : FM.expect(offMix(st), o), ctx };
    if (!me) G.mine.def.push(d); else { G.mine.off.push(o); if (st.down === 1) G.mine.first.push(o); }
    if (pd.look && pd.look !== d) ctx.shown = staticSim(o, pd.look, seed).frames[0].P; // Disguise: Die Defense verschiebt sich vor dem Snap
    G.pending = null; G.sub = null; G.showTip = false; G.goForIt = false; G.best = null; G.phase = 'anim';
    renderCalls();
    V.cancel(); FV.playing(true); AU('snap');
    // Ausgang bauen und zeigen, nach deinem Read ab Bild `from`. G.quit: Wer mittendrin zum Quiz wechselt, bekommt sofort das Ergebnis
    const finish = (dec, ro, pick, from, prep) => {
      const sim = L.sim = buildSim(o, d, dec, st.yl, RD.aim(ro, pick, seed)), end = () => { G.quit = null; FV.playing(false); applyResult(o, d, sim); };
      if (prep) prep(sim);
      G.quit = end; V.play(sim, ctx, from, null, end);
    };
    if (me && reads !== 'qb') {
      if (FM.sackRoll(o, d, adj)) return finish({ type: 'sack' }, null, null, 0);
      const ro = scoreRead(readOptions(o, d, seed), st, o, d);
      if (!ro) return finish(FM.resolve(o, d, st, null, adj), null, null, 0); // Screen: Da gibt es nichts zu lesen
      G.quit = () => { Object.assign(G, before, { quit: null, phase: 'call' }); renderAll(); showIdle(); }; // noch vor dem Read: Der Spielzug zählt nicht
      return RD.snap(V, { o, d, ro, st, seed, ctx, help: reads === 'tip' }, (pick, fi) => {
        Object.assign(L, { ro, pick, mine: true });
        if (!pick && ro.kind === 'pass') return finish({ type: 'sack' }, ro, null, fi); // zu lange gewartet
        const use = pick || ro.opts.find(x => x.id === 'M') || ro.opts[0];
        finish(FM.resolve(o, d, st, use, adj), ro, use, fi);
      });
    }
    // Der QB liest selbst: sein Blick läuft im Bild mit, beim Run die Gaps rund um den Handoff
    const r = resolve(o, d, st, readOptions(o, d, seed));
    finish(r.dec, r.ro, r.pick, 0, sim => {
      const E = window.FDJOBS.eyes(o, r.ro, r.pick, sim); L.eyes = E.text; L.pick = r.pick;
      if (E.looks) ctx.looks = E.looks;
      if (r.ro && r.ro.kind === 'run') Object.assign(ctx, { gaps: r.ro, gapHint: true, gapFade: true, readT: r.ro.tDec, readRun: true });
    });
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
    return `${ok ? '✅' : '❌'} ${L.mine ? '<b>Call:</b> ' : ''}${text}`;
  }
  function applyResult(o, d, sim) {
    const st = G.st, before = Object.assign({}, st);
    st.plays++; G.stats[st.offTeam].plays++;
    let text = `${TEAMS[st.offTeam].name}: <b>${OPLAYS[o].name}</b> gegen <b>${DCALLS[d].name}</b> → `;
    const L = G.last, mine = st.offTeam === G.user, late = L.mine && !L.pick, fb = []; // fb: Rückmeldung zum Read
    if (L.mine) {
      const ok = FM.goodRead(L.ro, L.pick); G.readTotal++; if (ok) G.readGood++; else G.best = { o, d, ro: L.ro, st: before, seed: L.seed };
      fb.push(`${ok ? '✅' : '❌'} <b>Read:</b> ${RD.feedback(L.ro, L.pick, before)}`, RD.luck(L.ro, L.pick, sim, before));
    }
    if (mine && reads !== 'qb') fb.push(RD.inc(sim)); else fb.push(...window.FDJOBS.after(o, L.eyes, L.pick, sim).map(window.FDJOBS.plain));
    const why = verdict(o, d, before) + (sim.type === 'sack' && mine && !late ? '<br>' + FM.sackText(o, d, adjOf(before)) : '');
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
    G.log.unshift({ text: `<span class="dd">${ordinal(before.down)} & ${before.toGo}</span> ${text}<br><small>${why}${L.mine ? '<br>' + fb[0] : ''}</small>` });
    G.lastWhy = { text, why: [why].concat(fb.filter(Boolean)).join('<br>') + (G.best ? RD.BTN : ''), end };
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

  const FORM_DESC = { wing11: '1 Running Back, 1 Tight End schräg hinter dem Tackle, QB 5 Yards hinter dem Center.', i21: '2 Running Backs, 1 Tight End, QB direkt hinter dem Center.', gun11: '1 Running Back, 1 Tight End, QB 5 Yards hinter dem Center.', h13: 'Drei Tight Ends und nur ein WR: sehr schwer, sehr nah an der Line.', p20: 'Zwei Running Backs neben dem QB, kein Tight End.', trips: 'Drei Receiver stehen zusammen auf einer Seite.', bunch: 'Drei Receiver eng im Dreieck: unangenehm für Press Man.' };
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
    if (!G) { el.hidden = true; $('#setup').hidden = false; renderRun(); return; }
    $('#setup').hidden = true; el.hidden = false;
    const st = G.st;
    $('#gCrumb').innerHTML = `<a href="#/spiel" data-act="setup">← Spielauswahl</a> · ${G.teams.map(k => esc(TEAMS[k].name)).join(' @ ')} · ${MODE[G.mode]}`;
    $('#gScore').innerHTML = G.teams.map(k => `<div class="sb-team${st && st.offTeam === k ? ' poss' : ''}${G.user === k ? ' you' : ''}" style="--tc:${TEAMS[k].jersey}"><span>${TEAMS[k].emoji} ${k}</span><b>${G.score[k]}</b>${G.user === k ? '<i>DU</i>' : ''}</div>`).join('') +
      `<div class="sb-mid">${G.phase === 'end' ? 'FINAL' : `${ordinal(st.down) || '4TH'} &amp; ${st.toGo}<small>BALL ${esc(spotShort(st))}<i class="sep"> · </i>${driveName().toUpperCase()}</small>`}</div>`;
    renderPanel();
    $('#gLog').innerHTML = G.log.slice(0, 30).map(l => l.head ? `<li class="head">${l.text}</li>` : `<li>${l.text}</li>`).join('');
    keep();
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
        ${G.total ? `<p>Gute Calls: <b>${Math.round(G.good / G.total * 100)} %</b> (${G.good} von ${G.total}).${G.readTotal ? ` Gute Reads: <b>${Math.round(G.readGood / G.readTotal * 100)} %</b> (${G.readGood} von ${G.readTotal}).` : ''}</p>` : ''}${FM.tendencies(G.mine)}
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
          <div class="g-calls pics">${({ run: ['iz', 'oz', 'power', 'iso', 'insert', 'iz13', 'toss20', 'draw'], pass: ['quick', 'stick', 'mesh', 'mid', 'smash', 'flood', 'deep', 'verts', 'screen'], pa: ['pa', 'pa13'] }[G.sub]).filter(k => OPLAYS[k]).map(k => window.FDMINI.card('o', k)).join('')}</div>`;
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
  function renderRun() { // angefangenes Spiel anbieten
    const g = kept(), el = $('#setupRun'); el.hidden = !g; if (!g) return;
    el.innerHTML = `<div><b>Dein Spiel läuft noch</b><span>${g.teams.map(k => esc(TEAMS[k].name)).join(' @ ')} · ${g.teams.map(k => g.score[k]).join(':')} · ${g.idx >= g.drives ? 'Overtime' : `Drive ${g.idx + 1} von ${g.drives}`}</span></div>
      <button class="fd-btn fd-play" data-act="resume">Weiterspielen →</button><button class="fd-btn" data-act="droprun">Verwerfen</button>`;
  }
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
    simRun++; $('#simOut').innerHTML = ''; renderGo();
  }
  // Neben dem Startknopf: Was passiert, wenn ich jetzt tippe?
  function renderGo() {
    const gm = setupGames()[SET.gi], t = (document.querySelector('input[name=team]:checked') || {}).value || gm.home, mode = (document.querySelector('input[name=mode]:checked') || {}).value || 'game';
    $('#goText').innerHTML = `<b>Du coachst die ${esc(TEAMS[t].full)}.</b> ${MODE[mode]} ${t === gm.home ? 'gegen die' : 'bei den'} ${esc(TEAMS[t === gm.home ? gm.away : gm.home].name)}`;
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

  // ---------- Quiz (die Fragen baut quiz.js) ----------
  const QZ = window.FDQUIZ, QKEY = 'mfhfb:fd-quiz', RING = '#ffd84d'; // QKEY: Bestwerte je Übung, nur auf diesem Gerät
  const QMODE = { cover: 'cover', call: 'call', defense: 'call', form: 'form', route: 'form', nfl: 'nfl' }; // zu welcher Übung gehört die Frage?
  let Q = null;
  const quizBest = v => { try { const b = JSON.parse(localStorage.getItem(QKEY) || '{}'), old = b[Q.mode] || 0; if (v > old) { b[Q.mode] = v; localStorage.setItem(QKEY, JSON.stringify(b)); } return old; } catch (e) { return 0; } };
  // Angefangene Runde: wer kurz in einen anderen Reiter geht, macht danach bei derselben Frage weiter (nur bis der Browser-Tab zu ist)
  const QRUN = 'mfhfb:fd-quiz-run';
  const keepQuiz = () => { try { sessionStorage.setItem(QRUN, JSON.stringify({ mode: Q.mode, list: Q.list, i: Q.i + (Q.answered ? 1 : 0), right: Q.right, miss: Q.miss })); } catch (e) {} };
  function resumeQuiz(mode) {
    let s = null; try { s = JSON.parse(sessionStorage.getItem(QRUN) || 'null'); } catch (e) {}
    if (!s || !s.list || !s.i || s.i >= s.list.length || (mode && mode !== s.mode)) return startQuiz(mode || 'mix');
    Q = Object.assign(s, { answered: false }); renderQuiz();
  }
  function startQuiz(mode) {
    if (Q) cancelAnimationFrame(Q.raf);
    mode = mode || (Q ? Q.mode : 'mix');
    Q = { mode, list: QZ.round(mode, rnd, NFL), i: 0, right: 0, miss: {}, answered: false };
    renderQuiz();
  }
  const quizCtx = q => ({ yl: 25, toGo: q.st ? q.st[1] : 10, offTeam: TEAMS.CHI, defTeam: TEAMS.DET });
  // Bild zur Frage; nach der Antwort mit Ringen um die Figuren, auf die es ankommt
  function quizPic(q, done) {
    const sim = staticSim(q.look[0], q.look[1], q.seed), ctx = quizCtx(q), P = sim.frames[0].P;
    if (q.route) { const s = buildSim(q.look[0], q.look[1], { type: 'inc' }, 25, { seed: q.seed }); sim.routes = s.routes.filter(r => r.id === q.route).map(r => Object.assign({}, r, done ? {} : { name: '' })); sim.tRoutes = s.tRoutes; }
    if (done || q.route) { ctx.rings = {}; (q.rings || []).forEach(id => { if (P[id]) ctx.rings[id] = RING; }); }
    Q.tv.draw(sim, 0, ctx);
  }
  function renderQuiz() {
    cancelAnimationFrame(Q.raf); // laufenden Spielzug der letzten Frage anhalten
    const box = $('#quiz'), n = Q.list.length;
    const modes = `<div class="fd-seg q-modes" role="group" aria-label="Was willst du üben?">${Object.keys(QZ.MODES).map(m => `<button type="button" data-qmode="${m}" class="${m === Q.mode ? 'on' : ''}" aria-pressed="${m === Q.mode}">${QZ.MODES[m].name}</button>`).join('')}</div>`;
    if (Q.i >= n) {
      const old = quizBest(Q.right), weak = Object.keys(Q.miss).sort((a, b) => Q.miss[b] - Q.miss[a]), go = weak.map(k => QMODE[k]).find(m => m && m !== Q.mode);
      box.innerHTML = `${modes}<div class="q-card"><h3>Fertig: ${Q.right} von ${n} richtig ${Q.right >= n * 0.8 ? '🏆' : Q.right >= n * 0.55 ? '👍' : '📚'}</h3>
        <p>${Q.right > old ? (old ? `Neuer Bestwert! Bisher waren es ${old}.` : 'Dein erster Bestwert.') : `Dein Bestwert: ${old} von ${n}.`}</p>
        ${weak.length ? `<p>Daneben lagst du bei: ${weak.map(k => `${QZ.NAMES[k]}${Q.miss[k] > 1 ? ` (${Q.miss[k]}-mal)` : ''}`).join(', ')}.</p>` : ''}
        <div class="g-row"><button class="fd-btn fd-play" data-q="restart">Neue Runde</button>${go ? `<button class="fd-btn" data-qmode="${go}">${QZ.MODES[go].name} üben</button>` : ''}<a class="fd-btn" href="index.html">Im Lernbereich nachlesen</a></div></div>`;
      return;
    }
    const q = Q.list[Q.i];
    box.innerHTML = `${modes}<div class="q-card${q.look ? ' pic' : ''}">
      <div class="q-top"><span>Frage ${Q.i + 1}/${n}</span><span>${Q.right} richtig</span></div>
      ${q.look ? '<canvas id="qCanvas" class="q-canvas"></canvas>' : ''}
      <h3>${esc(q.q)}</h3>
      <div class="q-opts">${q.opts.map((o, i) => `<button class="q-opt" data-a="${i}">${esc(o)}</button>`).join('')}</div>
      <div id="qAfter"></div></div>`;
    Q.tv = null; if (Q.i) { const y = box.getBoundingClientRect().top; if (y < 0) scrollTo({ top: scrollY + y - 8 }); } // nächste Frage: wieder von oben
    if (q.look) { Q.tv = TopView($('#qCanvas')); quizPic(q, false); }
    keepQuiz();
  }
  function answer(i) {
    if (Q.answered) return;
    Q.answered = true;
    const q = Q.list[Q.i], ok = i === q.a;
    if (ok) Q.right++; else Q.miss[q.kind] = (Q.miss[q.kind] || 0) + 1;
    keepQuiz();
    if (window.FDAUDIO) FDAUDIO.start();
    AU(ok ? 'right' : 'wrong');
    document.querySelectorAll('.q-opt').forEach((b, k) => { b.disabled = true; b.classList.toggle('right', k === q.a); b.classList.toggle('wrong', k === i && !ok); });
    if (q.look) quizPic(q, true);
    const pg = QZ.page(q); // passende Lernseite
    $('#qAfter').innerHTML = `<p class="q-res ${ok ? 'ok' : 'no'}">${ok ? 'Richtig!' : 'Nicht ganz.'}</p><p>${q.whys[i]}</p>
      ${pg ? `<a class="c-more" href="index.html#/${pg[0]}" target="_blank" rel="noopener">📖 Nachlesen: ${esc(pg[1])}</a>` : ''}
      <div class="g-row">${q.play ? `<button class="fd-btn" data-q="try" data-k="${i}">▶ Deinen Call ausprobieren</button>` : ''}<button class="fd-btn fd-play" data-q="next">${Q.i + 1 < Q.list.length ? 'Weiter →' : 'Zum Ergebnis →'}</button></div>`;
    $('.q-top span:last-child').textContent = `${Q.right} richtig`;
    // Handy: Das Bild klebt oben (fd.css), darunter rücken Antwort und Begründung ins Bild
    const e = $('#qAfter'); if (e.getBoundingClientRect().bottom > innerHeight - 8) e.scrollIntoView({ block: 'end', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }
  function tryCall(i) {
    const q = Q.list[Q.i], ctx = quizCtx(q), st = { offTeam: 'CHI', defTeam: 'DET', yl: 25, down: q.st[0], toGo: q.st[1] };
    const o = q.side === 'off' ? q.play[i] : q.look[0], d = q.side === 'off' ? q.look[1] : q.play[i];
    const r = resolve(o, d, st, readOptions(o, d, q.seed)), sim = buildSim(o, d, r.dec, 25, Object.assign({ seed: q.seed }, !r.pick ? {} : r.ro.kind === 'run' ? { lane: r.pick.x } : { target: r.pick.id }));
    const tv = Q.tv; let fi = 0, last = 0, acc = 0; AU('snap');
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
    if (t.tagName === 'A' && t.dataset.act) e.preventDefault();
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
    else if (t.dataset.act === 'bestread' && G && G.best && G.phase !== 'anim' && !V.replaying) RD.replay(V, G.best, ctxOf(G.best.st), () => { if (G && G.phase === 'call') showIdle(); });
    else if (t.dataset.act === 'again') newGame(G.user, G.cpu, G.mode, G.teams);
    else if (t.dataset.act === 'setup') { V.cancel(); G = null; renderAll(); scrollTo({ top: 0 }); }
    else if (t.dataset.act === 'start') { const gm = setupGames()[SET.gi]; const team = document.querySelector('input[name=team]:checked').value; const mode = document.querySelector('input[name=mode]:checked').value; newGame(team, team === gm.away ? gm.home : gm.away, mode, [gm.away, gm.home]); scrollTo({ top: 0 }); FV.dock(true); }
    else if (t.dataset.tab === 'spiel' && G && !$('#spielArea').hidden) { V.cancel(); G = null; renderAll(); scrollTo({ top: 0 }); } // Reiter noch einmal angetippt: zur Spielauswahl
    else if (t.dataset.act === 'resume') resume();
    else if (t.dataset.act === 'droprun') { try { localStorage.removeItem(GKEY); } catch (er) {} renderRun(); }
    else if (t.dataset.gi != null) { SET.gi = +t.dataset.gi; renderSetup(); }
    else if (t.dataset.act === 'sim') { runSimUI(); }
    else if (t.dataset.a != null && t.classList.contains('q-opt')) answer(+t.dataset.a);
    else if (t.dataset.q === 'next') { Q.i++; Q.answered = false; renderQuiz(); }
    else if (t.dataset.q === 'restart') startQuiz();
    else if (t.dataset.qmode) { AU('click'); startQuiz(t.dataset.qmode); }
    else if (t.dataset.q === 'try') { t.disabled = true; tryCall(+t.dataset.k); }
  });

  function route() {
    const h = location.hash.replace(/^#\/?/, '') || 'spiel';
    const [page, mode] = h.split('/'), quiz = page === 'quiz'; // #/quiz/cover öffnet direkt eine Übung
    document.querySelectorAll('[data-tab]').forEach(a => { const on = a.dataset.tab === (quiz ? 'quiz' : 'spiel'); a.classList.toggle('on', on); if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    $('#spielArea').hidden = quiz; $('#quiz').hidden = !quiz; document.title = `First Down · ${quiz ? 'Quiz' : 'NFL-Woche'}`;
    if (quiz) { FV.fullscreen(false); V.cancel(); if (G && G.quit) G.quit(); } // laufendes Spiel bleibt stehen, wo es ist
    if (quiz && (!Q || (QZ.MODES[mode] && mode !== Q.mode))) { const m = QZ.MODES[mode] ? mode : null; if (Q) startQuiz(m); else resumeQuiz(m); }
    if (!quiz) V.redraw(); // war das Feld ausgeblendet, stimmt jetzt erst seine Größe
  }

  renderSetup(); renderRun();
  document.querySelectorAll('input[name=reads]').forEach(i => {
    i.checked = i.value === reads;
    i.addEventListener('change', () => { reads = i.value; try { localStorage.setItem(RKEY, reads); } catch (e) {} });
  });
  $('#setup').addEventListener('change', renderGo);
  window.addEventListener('hashchange', route);
  route();
  window.__fdgame = { resolve, TEAMS, cpuDefense, cpuOffense, simGame, get G() { return G; }, get Q() { return Q; } };
})();
