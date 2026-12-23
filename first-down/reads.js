// ============================================================
//  FIRST DOWN — Reads: fragen, bewerten, wiederholen (Karriere und NFL-Woche, 23.12.2026)
// ============================================================
//  window.FDREADS
//   - snap(V, p, then): Spielzug bis zum Read abspielen, Bild einfrieren, fragen; then(Auswahl oder null, Bildnummer).
//     p = { o, d, ro, st, seed, ctx, help } (help: 💡-Tipp und 12 statt 7 Sekunden)
//   - feedback(ro, pick, st): War der Read gut? luck(ro, pick, sim, st): Glück oder Pech? inc(sim): Warum incomplete?
//   - aim(ro, pick, seed): Ziel im Bild (Gap oder Receiver)
//   - BTN, replay(V, rp, ctx, onEnd): denselben Snap mit dem besten Read zeigen, rp = { o, d, ro, st, seed }
//  Vorher standen diese Funktionen in career.js. Kids haben eigene, einfachere Texte (kids.js).
//  Lädt nach model.js und viewer.js.
// ============================================================
(function () {
  'use strict';
  const { OPLAYS, buildSim } = window.FDSIM, { bestOf, goodRead, INC } = window.FDMODEL, FV = window.FDVIEW;
  const aim = (ro, pick, seed) => Object.assign({ seed }, !ro || !pick ? {} : ro.kind === 'run' ? { lane: pick.x } : { target: pick.id });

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
  function snap(V, p, then) {
    const { o, d, ro, st, seed, ctx, help } = p, run = ro.kind === 'run';
    const pre = buildSim(o, d, OPLAYS[o].kind === 'run' ? { type: 'run', yards: 0 } : { type: 'inc' }, st.yl, { seed });
    FV.playing(true); ctx.focus = ro.opts.map(x => x.id);
    V.play(pre, ctx, 0, ro.tDec, fi => {
      nameOpts(ro);
      V.ask(ro, ctx, pre.frames[fi], {
        hint: run ? 'Welche Gap?' : 'Wohin wirfst du?', tip: help ? '💡 Tipp' : null, time: help ? 12 : 7,
        button: x => run ? `<span>${x.name}</span><small${x.nDef ? '' : ' class="free"'}>${x.nDef} DEF</small>` : `<span>${x.pos}</span>`,
      }, pick => then(pick, fi));
    });
  }

  function feedback(ro, pick, st) {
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
  // Entscheidung ≠ Ergebnis: erklärt Glück und Pech
  function luck(ro, pick, sim, st) {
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
      if (!okR && pick && sim.yards >= 8) return `🍀 <b>Glück gehabt:</b> ${pick.nDef > best.nDef ? 'Trotz zugestellter Gap ging es weit.' : 'Deine Blocker waren woanders, trotzdem ging es weit.'} Darauf kann man sich nicht verlassen.`;
    }
    return '';
  }
  const inc = sim => sim.type === 'inc' && sim.why ? `🏈 <b>Warum incomplete?</b> ${INC[sim.why][1]}` : '';

  const BTN = '<button class="fd-btn c-replay" data-act="bestread">▶ Zeig mir den besten Read</button>';
  function replay(V, rp, ctx, onEnd) {
    nameOpts(rp.ro); const b = bestOf(rp.ro);
    V.replay(Object.assign({ ctx, onEnd, hint: `▶ Bester Read: ${rp.ro.kind === 'run' ? b.name : `${b.lab} · Fangchance ~${Math.round(b.pc * 20) * 5} %`}` }, rp));
  }
  window.FDREADS = { aim, nameOpts, snap, feedback, luck, inc, BTN, replay };
})();
