// ============================================================
//  FIRST DOWN — Ergebnis-Modell und Bewertung (22.12.2026)
// ============================================================
//  Eine Quelle für Karriere, NFL-Woche und Kids (vorher stand die
//  Tabelle doppelt in career.js und game.js, Kids hatte eine dritte):
//   - MODEL: Grundwerte je Play und Defense-Call
//   - chance(): Fangchance und INT-Risiko aus Platz und Wurftiefe
//   - scoreRead(): Welcher Read lohnt sich am meisten?
//   - sackRoll()/resolve(): Ausgang eines Spielzugs würfeln
//   - callValue()/goodCalls()/goodDefs(): War der Call gut? Bewertet wird
//     mit denselben Reads und Wahrscheinlichkeiten, die auch den Spielzug
//     entscheiden, und passend zu Down und Distanz.
//   - whyOf()/lookOf(): Erklärtexte (Inhalte in playbook.js)
//  Lädt nach sim.js (braucht window.FDSIM).
// ============================================================
(function () {
  'use strict';
  const { OPLAYS, DCALLS, readOptions, extendModel, baseOf, formOf, FORM_TXT, PB } = window.FDSIM;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const gauss = () => { let u = 0, v = 0; while (!u) u = Math.random(); while (!v) v = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };
  // Zufällige Auswahl nach Gewicht: { schlüssel: gewicht }
  const pickW = w => { const ks = Object.keys(w).filter(k => w[k] > 0); let r = Math.random() * ks.reduce((a, k) => a + w[k], 0); for (const k of ks) { r -= w[k]; if (r <= 0) return k; } return ks[ks.length - 1]; };

  // Lauf: m = Ø Yards, sd = Streuung, bp = Chance auf Big Play.
  // Pass: c = Completion ohne Read (NFL-Woche, Screen), yac = Yards nach dem Fang, sack/int = Wahrscheinlichkeit, bp = Big Play.
  const MODEL = {
    iz: { box: { m: 1.8, sd: 2.2, bp: 0.01 }, c2: { m: 4.6, sd: 3.2, bp: 0.04 }, man: { m: 4.0, sd: 3, bp: 0.03 }, blitz: { m: 2.6, sd: 4.2, bp: 0.07 } },
    oz: { box: { m: 1.2, sd: 3, bp: 0.015 }, c2: { m: 4.2, sd: 4.2, bp: 0.05 }, man: { m: 4.0, sd: 3.8, bp: 0.04 }, blitz: { m: 1.9, sd: 4.8, bp: 0.08 } },
    power: { box: { m: 1.8, sd: 2, bp: 0.01 }, c2: { m: 4.1, sd: 2.6, bp: 0.03 }, man: { m: 3.8, sd: 2.5, bp: 0.03 }, blitz: { m: 2.5, sd: 3.3, bp: 0.05 } },
    iso: { box: { m: 1.7, sd: 1.8, bp: 0.005 }, c2: { m: 3.8, sd: 2.3, bp: 0.02 }, man: { m: 3.6, sd: 2.3, bp: 0.02 }, blitz: { m: 2.3, sd: 3, bp: 0.04 } },
    quick: { box: { c: 0.74, yac: 2.5, sd: 2.5, sack: 0.02, int: 0.015, bp: 0.03 }, c2: { c: 0.62, yac: 1.2, sd: 2, sack: 0.03, int: 0.025, bp: 0.01 }, man: { c: 0.60, yac: 2, sd: 2.5, sack: 0.03, int: 0.025, bp: 0.03 }, blitz: { c: 0.72, yac: 4, sd: 4, sack: 0.06, int: 0.02, bp: 0.08 } },
    mid: { box: { c: 0.60, yac: 2.5, sd: 3, sack: 0.06, int: 0.025, bp: 0.03 }, c2: { c: 0.60, yac: 2.5, sd: 3, sack: 0.06, int: 0.025, bp: 0.03 }, man: { c: 0.48, yac: 2.5, sd: 3, sack: 0.09, int: 0.035, bp: 0.03 }, blitz: { c: 0.40, yac: 3.5, sd: 4, sack: 0.24, int: 0.04, bp: 0.06 } },
    deep: { box: { c: 0.44, yac: 3, sd: 5, sack: 0.08, int: 0.04, bp: 0.15 }, c2: { c: 0.22, yac: 1.5, sd: 3, sack: 0.08, int: 0.07, bp: 0.04 }, man: { c: 0.34, yac: 3, sd: 5, sack: 0.12, int: 0.05, bp: 0.10 }, blitz: { c: 0.38, yac: 5, sd: 7, sack: 0.27, int: 0.05, bp: 0.20 } },
    screen: { box: { c: 0.86, yac: 5.5, sd: 4, sack: 0.01, int: 0.01, bp: 0.04 }, c2: { c: 0.84, yac: 3, sd: 3, sack: 0.01, int: 0.015, bp: 0.02 }, man: { c: 0.84, yac: 4, sd: 3.5, sack: 0.01, int: 0.015, bp: 0.03 }, blitz: { c: 0.88, yac: 9, sd: 6, sack: 0.01, int: 0.01, bp: 0.15 } },
    pa: { box: { c: 0.62, yac: 4, sd: 4, sack: 0.08, int: 0.025, bp: 0.12 }, c2: { c: 0.46, yac: 2.5, sd: 3.5, sack: 0.08, int: 0.04, bp: 0.04 }, man: { c: 0.46, yac: 3, sd: 4, sack: 0.10, int: 0.04, bp: 0.06 }, blitz: { c: 0.34, yac: 3.5, sd: 4.5, sack: 0.26, int: 0.04, bp: 0.08 } },
  };
  const AIR = { quick: 7, mid: 12, deep: 22, screen: -2, pa: 15 };
  extendModel(MODEL, AIR);

  // ---------- Fangchance und Bewertung eines Reads ----------
  // open 0–1 (Platz bis zum nächsten Verteidiger), depth in Yards. Kids bekommen etwas mehr.
  const ADULT = { base: 0.30, open: 0.62, deep: 0.020, int: 0.07 };
  const KIDS = { base: 0.40, open: 0.56, deep: 0.016, int: 0.045 };
  function chance(open, depth, P) {
    P = P || ADULT;
    return { pc: clamp(P.base + P.open * open - Math.max(0, depth - 6) * P.deep, 0.04, 0.95), int: 0.004 + P.int * Math.pow(1 - open, 1.3) + Math.max(0, depth) * 0.0011 };
  }
  const yacF = open => 0.4 + 1.1 * open; // Wer Platz hat, läuft nach dem Fang weiter
  // Wert eines Wurfs = Fangchance × Raumgewinn (Bonus, wenn es für den First Down reicht) − INT-Risiko.
  // Auf 3rd/4th Down zählt fast nur noch, ob es reicht. Beim Run zählt nur die Lücke.
  function scoreRead(ro, st, o, d, P) {
    if (!ro) return ro;
    if (ro.kind === 'run') ro.opts.forEach(x => { x.ev = x.open; });
    else {
      const yac = MODEL[o][d].yac, late = (st.down || 1) >= 3;
      ro.opts.forEach(x => {
        const c = chance(x.open, x.depth, P), gain = x.depth + yac * yacF(x.open);
        x.pc = c.pc; x.int = c.int; x.gain = gain;
        x.ev = c.pc * (gain + (gain >= st.toGo ? (late ? 10 : 4) : late ? -Math.min(3, Math.max(0, gain) * 0.5) : 0)) - c.int * 30;
      });
    }
    const best = ro.opts.reduce((m, x) => x.ev > m.ev ? x : m), lo = Math.min(...ro.opts.map(x => x.ev));
    ro.bestEv = best.id;
    ro.opts.forEach(x => { x.q = best.ev === lo ? 1 : (x.ev - lo) / (best.ev - lo); });
    return ro;
  }
  const bestOf = ro => ro.kind === 'run' ? ro.opts.reduce((m, x) => x.open > m.open ? x : m) : ro.opts.find(x => x.id === ro.bestEv);
  const goodRead = (ro, pick) => !!pick && (ro.kind === 'run' ? pick.open >= 0.9 : (pick.id === ro.bestEv || pick.q >= 0.85));
  // Read der CPU: Je besser der QB (Wert um 75), desto öfter nimmt er den besten
  const cpuPick = (ro, qb) => !ro ? null : Math.random() < 0.55 + ((qb || 75) - 75) * 0.012 ? bestOf(ro) : ro.opts[Math.floor(Math.random() * ro.opts.length)];

  // ---------- Ausgang eines Spielzugs ----------
  // adj = Zuschläge aus Ratings oder Teamprofil: { run (Yards), sack, comp, int, yac (Yards), bp }
  const POWER = ['power', 'iso', 'iz13'];
  // Ø Yards eines Laufs durch die gewählte Lücke: Je weniger freie Verteidiger darin stehen, desto besser.
  // Power-Läufe sind bei kurzer Distanz stärker, außer die Box ist voll.
  const runMean = (o, d, st, pick) => MODEL[o][d].m + 2.8 * ((pick ? pick.clear : 0.56) - 0.6) + (POWER.indexOf(o) >= 0 && st.toGo <= 2 && d !== 'box' ? 1 : 0);
  const sackProb = (o, d, adj) => OPLAYS[o].kind === 'run' ? 0 : Math.max(0.005, MODEL[o][d].sack + ((adj && adj.sack) || 0));
  const sackRoll = (o, d, adj) => Math.random() < sackProb(o, d, adj);
  // Warum gab es den Sack? Wie oft das bei diesem Call passiert (Pech oder Risiko)
  function sackText(o, d, adj) {
    const p = Math.max(1, Math.round(sackProb(o, d, adj) * 100));
    return `🎲 <b>Sack:</b> Der Pass Rush war vor dem Wurf da. Bei ${OPLAYS[o].name} gegen ${DCALLS[d].name} passiert das in etwa ${p} % der Fälle${p <= 10 ? ', das war Pech.' : p >= 18 ? ', ein hohes Risiko.' : '.'}`;
  }
  // Warum kam der Pass nicht an? [Anzeige im Feld, Satz]
  const INC = {
    pbu: ['ABGEWEHRT!', 'Der Verteidiger war dran und hat den Ball weggeschlagen.'],
    over: ['ZU WEIT!', 'Der Ball war zu weit. Tiefe Würfe sind schwerer zu treffen.'],
    drop: ['DROP!', 'Fallen gelassen. Das passiert auch Profis.'],
    miss: ['DANEBEN!', 'Knapp daneben geworfen.'],
  };
  // pick = gewählte Option aus ro (null = ohne Read, z. B. Screen)
  function resolve(o, d, st, pick, adj, P) {
    const m = MODEL[o][d], rnd = Math.random; adj = adj || {};
    const bp = m.bp + (adj.bp || 0);
    if (OPLAYS[o].kind === 'run') {
      const mean = runMean(o, d, st, pick) + (adj.run || 0);
      if (rnd() < 0.01) return { type: 'fumble', yards: Math.round(clamp(mean + gauss() * 1.5, -3, 12)) };
      let y = mean + gauss() * m.sd; if (rnd() < bp) y += 8 + rnd() * 25;
      return { type: 'run', yards: Math.max(-4, Math.round(y)) };
    }
    const c = pick ? chance(pick.open, pick.depth, P) : { pc: m.c, int: m.int };
    const pc = clamp(c.pc + (adj.comp || 0), 0.04, 0.96);
    if (rnd() < Math.max(0.002, c.int + (adj.int || 0))) return { type: 'int', pc };
    // Warum war der Pass incomplete? (Damit es sich nicht nach reinem Zufall anfühlt.)
    if (rnd() > pc) return { type: 'inc', pc, why: !pick || pick.open < 0.5 ? 'pbu' : pick.depth >= 16 && rnd() < 0.6 ? 'over' : rnd() < 0.35 ? 'drop' : 'miss' };
    let y = Math.max(0, m.yac * (pick ? yacF(pick.open) : 1) + gauss() * m.sd + (adj.yac || 0)); if (rnd() < bp) y += 8 + rnd() * 20;
    return { type: 'comp', yac: y, pc };
  }

  // ---------- War der Call gut? ----------
  const SEEDS = 14, roCache = {};
  const reads = (o, d) => roCache[o + d] || (roCache[o + d] = Array.from({ length: SEEDS }, (_, i) => readOptions(o, d, (i + 1) * 104729)));
  const phi = z => { const t = 1 / (1 + 0.2316419 * Math.abs(z)), p = 0.3989423 * Math.exp(-z * z / 2) * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274)))); return z > 0 ? 1 - p : p; };
  // Ein Call hat Erfolg, wenn er genug Yards bringt: 1st Down 40 %, 2nd Down 60 %, danach alles
  const needOf = st => st.down >= 3 ? st.toGo : Math.max(1, Math.ceil(st.toGo * (st.down === 2 ? 0.6 : 0.4)));
  function callStats(o, d, st) {
    const m = MODEL[o][d], need = needOf(st), run = OPLAYS[o].kind === 'run';
    const over = (x, mean, sd) => clamp((1 - phi((x - 0.5 - mean) / sd)) * (1 - m.bp) + m.bp, 0, 1);
    if (run) {
      let s = 0, ev = 0; const list = reads(o, d);
      list.forEach(ro => { const mean = runMean(o, d, st, bestOf(ro)); s += over(need, mean, m.sd); ev += mean + m.bp * 15; });
      return { s: s / list.length, ev: ev / list.length, bad: 0.01 };
    }
    const list = reads(o, d); let s = 0, ev = 0, bad = 0;
    list.forEach(ro => {
      let pc = m.c, int = m.int, depth = AIR[o], yac = m.yac;
      if (ro) { const b = bestOf(scoreRead(ro, st, o, d)); pc = b.pc; int = b.int; depth = b.depth; yac = m.yac * yacF(b.open); }
      const hit = (1 - m.sack) * (1 - int) * pc;
      s += hit * (need <= depth ? 1 : over(need - depth, yac, m.sd));
      ev += hit * (depth + yac + m.bp * 15) - m.sack * 7;
      bad += (1 - m.sack) * int + m.sack * 0.35;
    });
    return { s: s / list.length, ev: ev / list.length, bad: bad / list.length };
  }
  const vCache = {};
  function callValue(o, d, st) {
    const k = [o, d, st.down, st.toGo].join('|');
    if (vCache[k] == null) { const c = callStats(o, d, st); vCache[k] = c.s + Math.min(c.ev, 18) * (st.down >= 3 ? 0.012 : 0.03) - c.bad; }
    return vCache[k];
  }
  // Gute Offense-Calls gegen diese Defense: nah am besten Wert. Ab Wert 0,76 (rund 65 % Erfolg) ist ein Call immer gut genug.
  const TOL = 0.24, TOL_D = 0.16;
  function goodCalls(plays, d, st, tol) { const v = plays.map(p => callValue(p, d, st)), best = Math.min(1, Math.max(...v)); return plays.filter((p, i) => v[i] >= best - (tol || TOL)); }
  // Urteil über einen Offense-Call: ok (passt zu Defense UND Situation), fits (passt grundsätzlich zur Defense), best (bis zu zwei bessere Calls)
  function judge(plays, o, d, st, tol) {
    return { ok: goodCalls(plays, d, st, tol).indexOf(o) >= 0, fits: goodCalls(plays, d, { down: 1, toGo: 10 }, tol).indexOf(o) >= 0,
      best: plays.filter(p => p !== o && callValue(p, d, st) > callValue(o, d, st) + 0.05).sort((a, b) => callValue(b, d, st) - callValue(a, d, st)).slice(0, 2) };
  }
  // Werte vorab in kleinen Häppchen rechnen, damit nach dem Spielzug nichts ruckelt
  function warm(plays, defs) {
    const todo = []; plays.forEach(o => defs.forEach(d => { if (!roCache[o + d]) todo.push([o, d]); }));
    const next = () => { const t = todo.shift(); if (t) { reads(t[0], t[1]); setTimeout(next, 15); } };
    if (todo.length) setTimeout(next, 300);
  }
  // Gute Defense-Calls: Die Defense kennt nur Formation und Situation, also zählt der Schnitt über alle Plays,
  // die daraus zu erwarten sind (mix = { play: gewicht }).
  function goodDefs(mix, st) {
    const ds = Object.keys(DCALLS), os = Object.keys(mix).filter(o => mix[o] > 0), sum = os.reduce((a, o) => a + mix[o], 0) || 1;
    const v = ds.map(d => os.reduce((a, o) => a + mix[o] * callValue(o, d, st), 0) / sum);
    // Kommt fast sicher ein Pass, ist „8 in der Box“ kein Maßstab: Gegen Mesh wäre das laut Modell zwar gut (die Linebacker
    // stehen den Crossern im Weg), als Rat widerspräche es aber dem Tipp „Pass Defense“
    const pass = os.reduce((a, o) => a + (OPLAYS[o].kind === 'run' ? mix[o] : 0), 0) / sum < 0.2, val = d => v[ds.indexOf(d)];
    const best = Math.min(...v.filter((x, i) => !pass || ds[i] !== 'box'));
    return ds.filter(d => val(d) <= best + TOL_D).sort((a, b) => (pass ? (a === 'box') - (b === 'box') : 0) || val(a) - val(b));
  }

  // ---------- Tendencies: Der Gegner stellt sich auf dich ein ----------
  // last = deine Calls in diesem Spiel (neueste zuletzt), w = seine Gewichte bei 1st & 10. Machst du oft dasselbe, nimmt er
  // die Calls in up öfter: Ihre Chancen steigen auf das ADAPT-Fache (1 = aus). Ergebnis { key, up, text, tip } oder null.
  const ADAPT = 3, NEUTRAL = { down: 1, toGo: 10, yl: 35 };
  const isRun = o => OPLAYS[o].kind === 'run', up = (l, f) => l.reduce((m, k) => { m[k] = f || 1; return m; }, {});
  const shift = (w, A) => { if (A) Object.keys(A.up).forEach(k => { if (w[k]) w[k] *= 1 + (ADAPT - 1) * A.up[k]; }); return w; };
  const part = (w, u) => { let a = 0, s = 0; Object.keys(w).forEach(k => { s += w[k]; if (u[k]) a += w[k]; }); return s ? a / s : 0; };
  // Nur melden, was man auch merkt: Zusammen müssen diese Calls um mindestens 10 Prozentpunkte häufiger werden
  const react = (w, key, u, text, tip) => { const A = { key, up: u, text, tip }; return part(shift(Object.assign({}, w), A), u) - part(w, u) >= 0.1 ? A : null; };
  const often = (l, n) => l.find(k => l.filter(x => x === k).length >= n);
  function adaptD(last, w) { // Defense gegen deine Offense
    const c = last.slice(-6), n = c.length, cnt = l => c.filter(k => l.indexOf(k) >= 0).length; if (n < 4) return null;
    const runs = c.filter(isRun).length, same = often(c.slice(-5), 3);
    if (runs >= n - 1) return react(w, 'run', { box: 1 }, 'Du läufst fast jedes Mal. Die Defense stellt jetzt öfter 8 Mann in die Box.', 'Konter: Play-Action.');
    if (same) { // dreimal dasselbe Play: Es kommen öfter die Coverages, gegen die es schlecht aussieht
      const ds = Object.keys(DCALLS), v = ds.map(d => callValue(same, d, NEUTRAL)), avg = v.reduce((a, b) => a + b, 0) / v.length;
      return react(w, 'same:' + same, up(ds.filter((d, i) => v[i] < avg - 0.05)), `Schon wieder ${OPLAYS[same].name}. Darauf stellt sich die Defense jetzt ein.`, 'Überrasch sie mit etwas anderem.');
    }
    if (cnt(['deep', 'verts', 'pa13']) >= 3) return react(w, 'deep', { c4: 1, c2: 1 }, 'Du wirfst oft tief. Die Defense lässt jetzt öfter beide Safeties hinten.', 'Konter: ein Run.');
    if (cnt(['quick', 'stick', 'screen']) >= 4) return react(w, 'short', { c2: 1, press: 2.5 }, 'Du wirfst fast nur kurz. Die Cornerbacks lauern jetzt öfter vorne (Cover 2, Press).', 'Konter: ein Run oder ein Pass dahinter.');
    if (!runs && n >= 5) return react(w, 'pass', { c4: 1, c2: 1 }, 'Du bist lange nicht mehr gelaufen. Die Defense lässt jetzt öfter beide Safeties hinten.', 'Konter: ein Run.');
    return null;
  }
  function adaptO(last, w) { // Offense gegen deine Defense
    const c = last.slice(-5), n = c.length, cnt = l => c.filter(k => l.indexOf(k) >= 0).length; if (n < 4) return null;
    if (cnt(['box']) >= 3) return react(w, 'box', up(['pa', 'pa13', 'mid', 'smash', 'flood', 'deep', 'verts']), 'Du stellst ständig 8 Mann in die Box. Die Offense wirft jetzt öfter.', 'Rechne mit Pässen hinter die Linebacker.');
    if (cnt(['blitz', 'c0', 'fire']) >= 3) return react(w, 'blitz', up(['quick', 'stick', 'screen', 'draw']), 'Du blitzt oft. Die Offense wird den Ball jetzt schneller los.', 'Rechne mit kurzen, schnellen Pässen.');
    if (cnt(['c2', 'c4']) >= 4) return react(w, 'two', up(Object.keys(OPLAYS).filter(isRun)), 'Bei dir stehen fast immer zwei Safeties tief. Die Offense läuft jetzt öfter.', 'Stell auch mal 8 Mann in die Box.');
    if (cnt(['man', 'press']) >= 4) return react(w, 'man', up(['mesh', 'smash'], 1.5), 'Du spielst fast nur Man Coverage. Die Offense lässt ihre Receiver jetzt öfter kreuzen.', 'Misch Zone Coverage dazu.');
    return null;
  }
  // Hinweis im Panel: beim ersten Mal ganz, danach nur noch der Rat
  const adaptNote = G => { const A = G.adD || G.adO; return A && !G.sub ? `<p class="g-adapt">📣 ${G.adNew ? A.text + ' ' : ''}<b>${A.tip}</b></p>` : ''; };

  // Nach dem Spiel: Was konnte der Gegner aus deinen Calls lernen? mine = { off, def, first: Calls auf 1st Down }
  function tendencies(mine) {
    const out = [], top = l => { const k = l.slice().sort((a, b) => cnt(l, b) - cnt(l, a))[0]; return [k, cnt(l, k)]; }, cnt = (l, k) => l.filter(x => x === k).length;
    if (mine.off.length >= 8) {
      const n = mine.off.length, r = mine.off.filter(isRun).length, [k, m] = top(mine.off), f = mine.first.length < 5 ? 0.5 : mine.first.filter(isRun).length / mine.first.length;
      out.push(`${r} ${r === 1 ? 'Run' : 'Runs'}, ${n - r} ${n - r === 1 ? 'Pass' : 'Pässe'}, am häufigsten ${OPLAYS[k].name}: ${m}-mal.${f >= 0.8 ? ' Auf 1st Down läufst du fast immer.' : f <= 0.2 ? ' Auf 1st Down wirfst du fast immer.' : ''}`);
    }
    if (mine.def.length >= 8) { const [k, m] = top(mine.def); out.push(`In der Defense am häufigsten ${DCALLS[k].name}: ${m} von ${mine.def.length}.`); }
    return out.length ? `<p class="g-tend">📊 <b>Deine Tendencies:</b> ${out.join(' ')}</p>` : '';
  }

  // ---------- Erklärtexte ----------
  // Suche vom Genauen zum Allgemeinen: dieses Play → Grund-Play → Run/Pass
  const whyOf = (o, d) => { const w = PB.why[d]; return w[o] || w[baseOf(o)] || w[OPLAYS[o].kind === 'run' ? 'run' : 'pass']; };
  const lookOf = d => PB.looks[d];
  const formTxt = o => FORM_TXT[formOf(o)] || 'Shotgun mit 3 WR';
  const dn = n => ['', '1st', '2nd', '3rd', '4th'][n], yds = n => `${n} ${n === 1 ? 'Yard' : 'Yards'}`;
  // Offense-Call: Grund + Situation + bessere Calls (j = judge(...))
  function callText(j, o, d, st) {
    let t = whyOf(o, d);
    if (!j.ok && j.fits) t += st.toGo >= 5 ? ` Bei ${dn(st.down)} &amp; ${st.toGo} reicht das aber zu selten.` : ` Für ${yds(st.toGo)} gibt es aber sicherere Calls.`;
    if (j.ok && !j.fits) t += st.toGo <= 3 ? ` Für ${yds(st.toGo)} reicht es trotzdem oft.` : st.toGo >= 7 && st.down > 1 ? ` Bei ${dn(st.down)} &amp; ${st.toGo} trotzdem in Ordnung: Du brauchst die Yards.` : ` Bei ${dn(st.down)} &amp; ${st.toGo} ist es trotzdem in Ordnung.`;
    if (!j.ok && j.best.length) t += ` <b>Besser:</b> ${j.best.map(k => OPLAYS[k].name).join(' oder ')}.`;
    return t;
  }
  // Was war aus dieser Formation zu erwarten? all = Tendenzen der Offense { play: gewicht } → { mix, run: Anteil Run }
  function expect(all, o) {
    const mix = {}; let sum = 0, run = 0;
    Object.keys(all).forEach(k => { if (all[k] > 0 && formOf(k) === formOf(o)) { mix[k] = all[k]; sum += all[k]; if (OPLAYS[k].kind === 'run') run += all[k]; } });
    return { mix, run: sum ? run / sum : 0.5 };
  }
  const r10 = v => Math.round(v * 10) * 10;
  // Tipp für die Defense vor dem Snap
  const defTip = p => p >= 0.9 ? 'So wird fast immer gelaufen: Run stoppen.' : p >= 0.6 ? `Hier laufen sie meistens (rund ${r10(p)} %).` : p > 0.4 ? 'Run oder Pass, beides ist möglich. Nichts verschenken.' : p > 0.1 ? `Hier werfen sie meistens (rund ${r10(1 - p)} %).` : 'Fast sicher ein Pass: Pass Defense.';
  // Defense-Call: Bewertet wird, was man vor dem Snap wissen konnte (Formation, Down, Distanz). good = goodDefs(e.mix, st)
  function defText(ok, good, e, o, d, st) {
    const p = r10(e.run), what = p >= 90 ? 'fast immer ein Run' : p >= 60 ? `meistens ein Run (rund ${p} %)` : p > 40 ? 'Run oder Pass, beides ist möglich' : p > 10 ? `meistens ein Pass (rund ${100 - p} %)` : 'fast immer ein Pass';
    return `${formTxt(o)} bei ${dn(st.down)} &amp; ${st.toGo}: ${what}.${ok ? '' : ` <b>Besser:</b> ${good.slice(0, 2).map(k => DCALLS[k].name).join(' oder ')}.`} Gespielt wurde <b>${OPLAYS[o].name}</b>: ${whyOf(o, d)}`;
  }

  window.FDMODEL = { MODEL, AIR, ADULT, KIDS, clamp, gauss, pickW, chance, yacF, scoreRead, bestOf, goodRead, cpuPick, runMean, sackRoll, sackText, INC, resolve, reads, callStats, callValue, goodCalls, goodDefs, judge, adaptD, adaptO, adaptNote, tendencies, shift, warm, needOf, whyOf, lookOf, formTxt, callText, expect, defTip, defText };
})();
