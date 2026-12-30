// ============================================================
//  FIRST DOWN — Spiel-Simulation + Renderer (26.11.2026, neu geordnet 22.12.2026)
// ============================================================
//  Aufstellung und Laufwege: Offense aus tree.js/playbook.js, Defense aus defense().
//  readOptions(): Wer ist im Moment des Wurfs wie frei, wie voll ist jede Lücke?
//  buildSim(): Ausgang vorher gewürfelt (model.js), hier in Bewegung übersetzt.
//    Gleicher seed = gleicher Spielzug wie in readOptions().
//    Ergebnis: Frames (alle 1/30 s) mit Positionen + Ball.
//  Drei Renderer: PixelView (8-bit, von der Seite), EgoView (Blick des QB),
//  TopView (von oben). Alle Figuren sind selbst gezeichnet.
//  Koordinaten wie tree.js: x = Yards von links, d = Yards vor (+)/hinter (−) der LOS.
// ============================================================
(function () {
  'use strict';
  const SPEED = { T: 2.6, G: 2.6, C: 2.6, QB: 3.2, HB: 6.5, FB: 5.5, TE: 6, WR: 7.2, DE: 4, DT: 3.6, LB: 5.4, CB: 6.6, NB: 6.6, S: 6.6 };
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, f) => [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];
  const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  // Flugzeit eines Passes: kurze Pässe rund 0,5 s, 40 Yards rund 1,7 s
  const flight = (a, b) => { const L = dist(a, b); return Math.max(0.35, L / (18 + 0.14 * L)); };

  function track(start, spec, role) {
    const sp = (spec && spec.speed) || SPEED[role] || 5;
    const segs = [];
    let t = (spec && spec.delay) || 0, cur = start;
    ((spec && spec.path) || []).forEach(w => {
      const nx = [start[0] + w[0], start[1] + w[1]];
      const dur = Math.max(dist(nx, cur) / sp, 0.05);
      segs.push({ t0: t, t1: t + dur, a: cur, b: nx });
      t += dur; cur = nx;
      if (w[2]) { segs.push({ t0: t, t1: t + w[2], a: cur, b: cur }); t += w[2]; }
    });
    return { start, segs, end: t, last: cur };
  }
  // Route nach dem letzten Knick geradeaus verlängern (außer Hitch/Comeback und an der Seitenlinie)
  function runOn(tr) {
    const last = tr.segs[tr.segs.length - 1];
    if (!last || last.a === last.b || last.b[1] - last.a[1] < -0.3) return;
    const L = dist(last.a, last.b), v = L / (last.t1 - last.t0), u = [(last.b[0] - last.a[0]) / L, (last.b[1] - last.a[1]) / L];
    let len = v * (u[1] > 0.8 && last.b[1] > 15 ? 1.7 : 1.3); if (u[0]) len = Math.min(len, u[0] > 0 ? (51.6 - last.b[0]) / u[0] : (1.7 - last.b[0]) / u[0]);
    if (len < 0.5) return;
    const e = [last.b[0] + u[0] * len, last.b[1] + u[1] * len];
    tr.segs.push({ t0: tr.end, t1: tr.end + len / v, a: last.b, b: e }); tr.end += len / v; tr.last = e;
  }
  // Routen-Namen aus der Form des Wegs (für die Anzeige im Feld)
  // Kids: englischer Routenname + kindgerechte deutsche Beschreibung (seit 29.11.2026)
  const ROUTE_KIDS = { SLANT: 'SLANT (SCHRÄG)', OUT: 'OUT (RAUS)', IN: 'IN (REIN)', DIG: 'DIG (REIN)', DRAG: 'DRAG (QUER)', POST: 'POST (TIEF)', CORNER: 'CORNER (ECKE)', GO: 'GO (GANZ WEIT)', SEAM: 'SEAM (GANZ WEIT)', HITCH: 'HITCH (STOPP)', COMEBACK: 'COMEBACK (STOPP)', FLAT: 'FLAT (ZUR SEITE)', WHEEL: 'WHEEL (BOGEN)', CROSSER: 'CROSSER (QUER)', SCREEN: 'SCREEN (KURZ)', RUN: 'RUN (LAUFEN)', 'RUN-FAKE': 'RUN-FAKE (SO TUN ALS OB)', 'LEAD-BLOCK': 'LEAD-BLOCK (VORAUS BLOCKEN)' };
  function routeName(start, path, lab) {
    if (!path || !path.length) return null;
    const pts = [[0, 0]].concat(path.map(w => [w[0], w[1]]));
    const end = pts[pts.length - 1], D = Math.max(...pts.map(q => q[1]));
    const a = pts[pts.length - 2], dx = end[0] - a[0], dd = end[1] - a[1];
    const inward = Math.sign(26.65 - start[0]) * dx > 0;
    if (Math.abs(end[0]) > 2 && (D <= 2 || (!inward && start[1] + end[1] <= 3.2))) return 'FLAT';
    // Bis auf die andere Seite des Felds: flach ist es ein Drag, tiefer ein Crosser
    if (inward && (start[0] + end[0] - 26.65) * Math.sign(26.65 - start[0]) >= 6) return D < 9 ? 'DRAG' : 'CROSSER';
    if (dd < -0.3) return D > 10 ? 'COMEBACK' : 'HITCH';
    if (Math.abs(dd) < 0.6 * Math.abs(dx)) return inward ? (D < 4 ? 'DRAG' : D < 9 ? 'IN' : 'DIG') : 'OUT';
    if (Math.abs(dx) > 0.35 * Math.abs(dd)) return inward ? (D < 10 ? 'SLANT' : 'POST') : (D > 8 ? 'CORNER' : 'OUT');
    return D > 7.5 ? (lab === 'TE' || Math.abs(start[0] - 26.65) < 16 ? 'SEAM' : 'GO') : 'HITCH';
  }
  function tpos(tr, t) {
    if (!tr || !tr.segs.length || t <= tr.segs[0].t0) return tr ? tr.start : [0, 0];
    for (const s of tr.segs) if (t <= s.t1) return lerp(s.a, s.b, (t - s.t0) / (s.t1 - s.t0 || 1));
    return tr.last;
  }

  // ---------- Playbooks ----------
  // show = Coverage für die Vorführung in der Karriere, fit = wogegen das Play gut ist
  const OPLAYS = {
    iz: { node: 'o-run-iz', kind: 'run', name: 'Inside Zone', short: 'Lauf durch die Mitte', icon: '🏃' },
    oz: { node: 'o-run-oz', kind: 'run', name: 'Outside Zone', short: 'Lauf nach außen', icon: '🏃', show: 'c2', fit: 'stark gegen Cover 2 und Cover 4' },
    power: { node: 'o-run-power', kind: 'run', name: 'Power', short: 'Guard zieht rüber, stark bei kurzen Distanzen', icon: '💪', show: 'man', fit: 'für kurze Distanzen' },
    iso: { node: 'o-run-iso', kind: 'run', name: 'Iso mit FB', short: 'Fullback räumt vorneweg', icon: '💪', show: 'man', fit: 'für kurze Distanzen' },
    quick: { node: 'o-pass-quick', kind: 'pass', name: 'Quick Pass', short: 'Slant, Ball nach 1 Sekunde weg', icon: '🎯' },
    mid: { node: 'o-pass-mid', kind: 'pass', name: 'Intermediate Pass', short: 'Dig hinter die Linebacker', icon: '🎯', show: 'c2', fit: 'stark gegen Cover 2 und Cover 3' },
    deep: { node: 'o-pass-deep', kind: 'pass', name: 'Deep Pass', short: 'Post über den Safety, Big Play oder nichts', icon: '🚀', show: 'box', fit: 'stark gegen 8 in der Box', tp: 2.35 },
    screen: { node: 'o-pass-screen', kind: 'pass', name: 'Screen', short: 'Kurz zum HB, Blocker davor', icon: '🧱', show: 'blitz', fit: 'stark gegen den Blitz' },
    pa: { node: 'o-pass-pa', kind: 'pass', name: 'Play-Action', short: 'Run-Fake, dann werfen', icon: '🎭', show: 'box', fit: 'stark gegen 8 in der Box', tp: 2.45 },
  };
  const DCALLS = {
    box: { name: '8 in der Box', short: 'Run stoppen, nur 1 Safety tief', icon: '🧱', node: 'd-box' },
    c2: { name: 'Cover 2', short: 'Zone Coverage, 2 Safeties tief, 4 Rusher', icon: '🕸️', node: 'd-zone' },
    man: { name: 'Man Cover 1', short: 'Man Coverage, 1 Safety tief, 4 Rusher', icon: '🔒', node: 'd-man' },
    blitz: { name: 'Blitz', short: '6 Rusher, Man Coverage dahinter', icon: '⚡', node: 'd-blitz' },
  };
  // Erweitertes Playbook (playbook.js) übernehmen
  const PB = typeof FD_PLAYBOOK !== 'undefined' ? FD_PLAYBOOK : null;
  if (PB) { Object.assign(OPLAYS, PB.plays); Object.assign(DCALLS, PB.defs); }
  const baseOf = o => (OPLAYS[o] && OPLAYS[o].base) || o;
  const diagOf = o => OPLAYS[o].diagram || FD_NODES[OPLAYS[o].node].diagram;
  const FORM_TXT = { gun11: 'Shotgun mit 3 WR (11 Personnel)', i21: 'I-Formation mit Fullback (21 Personnel)', trips: 'Trips rechts: 3 Receiver auf einer Seite', bunch: 'Bunch rechts: 3 WR eng zusammen', h13: '13 Personnel: 3 Tight Ends', p20: '20 Personnel: 2 Running Backs', wing11: 'Shotgun, der Tight End steht hinter der Line (Wing)' };
  const formOf = o => diagOf(o).off;
  // Ergebnis-Modell für neue Plays/Calls aus den bestehenden ableiten
  function extendModel(M, AIR) {
    if (!PB) return M;
    const mixRow = (row, mix) => { const out = {}; Object.keys(mix).forEach(b => { const r = row[b]; Object.keys(r).forEach(f => { out[f] = (out[f] || 0) + r[f] * mix[b]; }); }); return out; };
    Object.keys(PB.defs).forEach(d => Object.keys(M).forEach(o => {
      if (!OPLAYS[o] || M[o][d]) return;
      const row = mixRow(M[o], PB.defs[d].mix), mods = (PB.defMods[d] || {})[OPLAYS[o].kind === 'run' ? 'run' : o] || {};
      Object.keys(mods).forEach(f => { row[f] = (row[f] || 0) + mods[f]; });
      M[o][d] = row;
    }));
    Object.keys(PB.plays).forEach(o => {
      const P = PB.plays[o], b = M[P.base]; if (!b || M[o]) return;
      M[o] = {}; if (AIR) AIR[o] = P.air != null ? P.air : AIR[P.base];
      Object.keys(b).forEach(d => {
        const r = Object.assign({}, b[d]), v = (P.vs || {})[d] || 0;
        if (P.kind === 'run') r.m += v; else { r.c = Math.min(0.92, Math.max(0.08, r.c + v)); r.int = Math.max(0.005, r.int - v * 0.12); if (v > 0) r.bp += v * 0.2; }
        M[o][d] = r;
      });
    });
    return M;
  }

  // ---------- Defense: Aufstellung und Aufgaben ----------
  // Eine Logik für alle Formationen und Calls (neu geschrieben 22.12.2026).
  // r = Zufall aus dem Seed (null = Grundaufstellung). Derselbe Seed ergibt im Bild
  // vor dem Snap und im Spielzug dieselbe Aufstellung.
  //  - Blitzer stehen vor dem Snap sichtbar an der Line, „8 in der Box“ sind auch acht.
  //  - specs: path (fester Weg, z. B. Rusher) | follow (Man) | zone (Bereich)
  const MANS = ['man', 'press', 'blitz', 'c0', 'box'];
  const CUSH = { press: 1.0, c0: 1.2, man: 2.2, blitz: 2.2, box: 3.2, c2: 4.5, c3: 7, c4: 7, fire: 6.5 };
  const MID = 26.65, GAP_L = 23.65, GAP_R = 27.65; // GAP_*: offene Lücken zwischen den Linemen (Blitzwege)
  function defense(dKey, offF, r, isFake) {
    const J = k => r ? (r() - 0.5) * 2 * k : 0, either = (a, b) => r && r() < 0.5 ? b : a;
    const ids = Object.keys(offF), P = id => ({ id, x: offF[id][0], d: offF[id][1], lab: offF[id][2] });
    const recv = ids.filter(id => ['WR', 'TE'].indexOf(offF[id][2]) >= 0).map(P);
    const backs = ids.filter(id => ['HB', 'FB'].indexOf(offF[id][2]) >= 0).map(P);
    const nickel = recv.filter(q => q.lab === 'WR').length >= 3;
    const left = recv.filter(q => q.x < MID), right = recv.filter(q => q.x >= MID);
    const outerL = left.length ? left.reduce((m, q) => q.x < m.x ? q : m) : null, outerR = right.length ? right.reduce((m, q) => q.x > m.x ? q : m) : null;
    // Slot-Receiver für den Nickelback (der äußerste innen) und die Seite des Strong Safety
    const slot = recv.filter(q => q.lab === 'WR' && q !== outerL && q !== outerR).sort((m, n) => Math.abs(n.x - MID) - Math.abs(m.x - MID))[0] || null;
    const ns = slot && slot.x < MID ? -1 : 1;
    const rest = recv.filter(q => q !== outerL && q !== outerR && q !== slot);
    const nr = rest.filter(q => q.x >= MID).length + (rest.some(q => q.lab === 'WR' && q.x >= MID) ? 0.5 : 0), nl = rest.filter(q => q.x < MID).length + (rest.some(q => q.lab === 'WR' && q.x < MID) ? 0.5 : 0);
    const ss = nr === nl ? (rest.length ? 1 : -ns) : nr > nl ? 1 : -1;

    const LEx = Math.min(20.9, ...recv.filter(q => q.lab === 'TE' && q.x < MID).map(q => q.x - 1.3));
    const REx = Math.max(34.6, ...recv.filter(q => q.lab === 'TE' && q.x >= MID).map(q => q.x + 1.3)), wing = recv.some(q => q.lab === 'TE' && q.d < -2.5); // Steht der TE hinter der Line, rückt der DE an den Tackle heran
    const edge = side => side > 0 ? REx + 1.7 : LEx - 1.7;
    const F = { LE: [LEx, 1.3, 'DE'], DT1: [25.65, 1.3, 'DT'], DT2: [29.65, 1.3, 'DT'], RE: [wing ? 32.6 : REx, 1.3, 'DE'] };
    const cush = CUSH[dKey] || 5, cbX = q => q.lab === 'TE' ? q.x + Math.sign(q.x - MID) * 3 : q.x;
    F.CB1 = [outerL ? cbX(outerL) : 8, cush, 'CB']; F.CB2 = [outerR ? cbX(outerR) : 45.3, cush, 'CB'];
    const lbs = nickel ? ['LB1', 'LB2'] : ['LB1', 'LB2', 'LB3'];
    if (nickel) { F.NB = [slot.x - ns * 0.6, MANS.indexOf(dKey) >= 0 ? Math.min(2.2, cush + 0.4) : 4.8, 'NB']; F.LB1 = [24.0 + J(1.1), 4.8, 'LB']; F.LB2 = [29.6 + J(1.1), 4.8, 'LB']; }
    else { F.LB1 = [23.2 + J(0.9), 4.8, 'LB']; F.LB2 = [27.6 + J(0.9), 5.2, 'LB']; F.LB3 = [32.4 + J(0.9), 4.8, 'LB']; }
    if (dKey === 'c0') { F.FS = [MID - ss * 4, 7, 'S']; F.SS = [MID + ss * 7.5, 6.5, 'S']; }
    else if (dKey === 'c2' || dKey === 'c4') { F.FS = [18 + J(1), 13, 'S']; F.SS = [35.3 + J(1), 13, 'S']; }
    else { F.FS = [MID + J(1.5), 13.5, 'S']; F.SS = [MID + ss * 8 + J(0.6), 7.5, 'S']; }

    const specs = { LE: { path: [[0.36, -1.2], [1.2, -2.2]] }, DT1: { path: [[0.09, -1.2], [0.3, -2.2]] }, DT2: { path: [[-0.09, -1.2], [-0.3, -2.2]] }, RE: { path: [[-0.36, -1.2], [-1.2, -2.2]] } };
    const rush = (id, delay) => ({ rush: true, delay: delay || 0.05, path: [[(MID - F[id][0]) * 0.45, -F[id][1] - 1.5], [(MID - F[id][0]) * 0.8, -F[id][1] - 3.6]] });
    const zone = (x, d) => { const deep = d >= 12; return { zone: [x + J(deep ? 1.6 : 2.0), d + J(deep ? 1.2 : 1.1), deep ? (dKey === 'c2' ? 13 : dKey === 'c4' ? 7.5 : 9.5) : 6.5, deep, deep ? (dKey === 'c2' ? 14.5 : dKey === 'c4' ? 9 : 11) : 0] }; };
    let sacker = 'DT1', drop = null;

    // --- Wer blitzt? Die Blitzer rücken vor dem Snap an die Line. ---
    const walk = (id, x, d) => { F[id] = [x, d, F[id][2]]; specs[id] = rush(id, 0.04 + J(0.02)); sacker = id; };
    const gap = id => walk(id, id === 'LB1' ? GAP_L : id === 'LB2' ? GAP_R : 31.8, 1.9);
    if (dKey === 'blitz') {
      const v = r ? Math.floor(r() * 3) : 0;
      if (v === 1) { gap('LB1'); gap('LB2'); }
      else if (v === 2) { gap(ss > 0 ? 'LB2' : 'LB1'); walk('SS', edge(ss), 2.0); }
      else if (nickel) { gap(ns < 0 ? 'LB1' : 'LB2'); walk('NB', edge(ns), 2.0); }
      else { gap('LB1'); walk('LB3', edge(1), 2.0); }
    } else if (dKey === 'c0') { gap('LB1'); gap('LB2'); }
    else if (dKey === 'fire') {
      if (nickel) { gap(ns < 0 ? 'LB1' : 'LB2'); walk('NB', edge(ns), 2.0); drop = ns < 0 ? 'RE' : 'LE'; }
      else { gap('LB1'); walk('LB3', edge(1), 2.0); drop = 'LE'; }
    }

    if (MANS.indexOf(dKey) >= 0) {
      const press = dKey === 'press' || dKey === 'c0';
      const fol = q => ['HB', 'FB'].indexOf(q.lab) >= 0 ? { follow: q.id, off: [0, 3], lag: 0.2 } : { follow: q.id, off: [0, press ? 0.5 : 0.8], lag: press ? 0.2 : 0.26, press };
      if (outerL) specs.CB1 = fol(outerL); if (outerR) specs.CB2 = fol(outerR);
      if (dKey !== 'c0') { specs.FS = zone(MID, 16); specs.FS.zone[2] = 18; }
      if (dKey === 'box') {
        // Acht Mann nach vorne: Nickelback und Strong Safety stellen beide Enden der Box zu
        if (nickel) { F.NB = [edge(ns), 3.2, 'NB']; F.SS = [edge(-ns), 3.6, 'S']; } else F.SS = [edge(ss) + J(0.4), 3.8, 'S'];
      }
      // Rest nach Entfernung zuteilen (immer das nächste Paar zuerst). Box: nur der Nickelback deckt, Linebacker und Safety greifen an.
      const free = (dKey === 'box' ? ['NB'] : ['NB', 'SS', 'LB3', 'LB2', 'LB1', 'FS']).filter(id => F[id] && !specs[id]);
      const todo = recv.filter(q => q !== outerL && q !== outerR).concat(dKey === 'box' ? [] : backs);
      while (free.length && todo.length) {
        let bi = 0, bj = 0, bd = 1e9;
        free.forEach((id, i) => todo.forEach((q, j) => { const dd = Math.hypot(F[id][0] - q.x, F[id][1] - q.d) + (['HB', 'FB'].indexOf(q.lab) >= 0 ? 6 : 0) + (id.indexOf('LB') === 0 && q.lab === 'WR' ? 6 : 0); if (dd < bd) { bd = dd; bi = i; bj = j; } }));
        specs[free[bi]] = fol(todo[bj]); free.splice(bi, 1); todo.splice(bj, 1);
      }
      if (dKey === 'box') todo.forEach(q => { // Linebacker und Safety erwarten den Run und merken spät, dass jemand frei ist
        const id = lbs.concat('SS').filter(k => !specs[k]).sort((m, n) => Math.abs(F[m][0] - q.x) - Math.abs(F[n][0] - q.x))[0];
        if (id) specs[id] = { follow: q.id, off: [0, 0.8], lag: 0.6 + J(0.25), late: 0.55 };
      });
      free.forEach(id => { specs[id] = id === 'FS' ? zone(MID, 15) : zone(F[id][0], 6.5); });
      ['LB1', 'LB2', 'LB3', 'SS'].forEach(id => { if (F[id] && !specs[id]) specs[id] = { path: [[0, -1.2]] }; });
    } else {
      // Zone Coverage: feste Punkte auf dem Feld. Nickelback und Linebacker bleiben auf ihrer Seite.
      const lbN = ns < 0 ? 'LB1' : 'LB2', lbO = ns < 0 ? 'LB2' : 'LB1';
      const Z = { FS: null, SS: null };
      if (dKey === 'c2') {
        Object.assign(Z, { CB1: [7.5, 4.5], CB2: [45.8, 4.5], FS: [isFake ? 11.5 : either(15, 8.5), 17], SS: [isFake ? 41.8 : either(38.3, 44.8), 17] }); // jeder Safety entscheidet sich: Seitenlinie oder Mitte (gegen Play-Action bleibt er dazwischen)
        if (nickel) { Z.NB = [MID + ns * 9.5, 7.5]; Z[lbN] = [MID + ns * 1.2, 10.5]; Z[lbO] = [MID - ns * 9, 7.5]; } else Object.assign(Z, { LB1: [17.6, 7.5], LB2: [MID, 10.5], LB3: [35.7, 7.5] });
      } else if (dKey === 'c3') {
        const s3 = nickel ? -ns : ss;
        F.SS = [MID + s3 * 8 + J(0.6), 7.5, 'S'];
        Object.assign(Z, { CB1: [8, 17], CB2: [45.3, 17], FS: [MID + (r ? either(-6, 6) : 0), 18.5], SS: [MID + s3 * either(18.5, 12), 6] });
        if (nickel) Object.assign(Z, { NB: [MID + ns * either(18.5, 12), 6], LB1: [21.6, either(7.5, 10.5)], LB2: [31.7, either(7.5, 10.5)] }); else Object.assign(Z, { [s3 > 0 ? 'LB1' : 'LB3']: [MID - s3 * 14, 6], LB2: [MID - s3 * 4.5, 7.5], [s3 > 0 ? 'LB3' : 'LB1']: [MID + s3 * 5, 7.5] });
      } else if (dKey === 'c4') {
        Object.assign(Z, { CB1: [7.5, 15.5], CB2: [45.8, 15.5], FS: [20, 14.5], SS: [33.3, 14.5] });
        if (nickel) { Z.NB = [MID + ns * either(17.5, 11), 6]; Z[lbN] = [MID + ns * 2, 7]; Z[lbO] = [MID - ns * 9.5, either(6.5, 10)]; } else Object.assign(Z, { LB1: [MID - 9, 6.5], LB2: [MID, 7], LB3: [MID + 9, 6.5] }); // die Flats bleiben offen
      } else { // Fire Zone: 5 Rusher, ein Defensive End lässt sich fallen, dahinter 3 tief, 3 kurz
        const f = nickel ? ns : 1; // Seite, von der der Druck kommt
        F.SS = [MID + f * 8 + J(0.6), 7.5, 'S']; // der Strong Safety ersetzt den Blitzer: genau dort wartet er auf den schnellen Slant
        Object.assign(Z, { CB1: [8, 17], CB2: [45.3, 17], FS: [MID + (r ? either(-6, 6) : 0), 18], SS: [MID + f * 11, 6.5] }, nickel ? { [lbO]: [MID - f * 11, 6.5] } : { LB2: [MID + 1, 7] });
        specs[drop] = zone(MID - f * (nickel ? 2 : 9), 6);
      }
      Object.keys(Z).forEach(id => { if (Z[id] && F[id] && !specs[id]) specs[id] = zone(Z[id][0], Z[id][1]); });
      if (dKey === 'c2') { if (Z.FS[0] < 10) specs.FS.zone[4] = 11.5; if (Z.SS[0] > 43) specs.SS.zone[4] = 11.5; }
    }
    return { F, specs, sacker };
  }

  // ---------- Blocking-Regeln bei Runs (seit 30.12.2026) ----------
  // Wer blockt wen? Einmal vor dem Snap festgelegt, wie im echten Playbook:
  //  1. Jeder Verteidiger an der Line bekommt einen Blocker. Reichen die Blocker nicht, bleibt einer frei (meistens ganz außen).
  //  2. Wer keinen direkten Gegner hat, hilft nebenan beim Double Team und geht nach dem Handoff weiter zum Linebacker (climb).
  //  3. Lead Blocker haben ein festes Ziel: edge = der äußerste Mann an der Line auf der Laufseite, lb = der Linebacker an der Lücke.
  // Prüfen: node sports/nfl/scripts/check-first-down.js (Punkt 18). Der Draw fehlt absichtlich: Dort lässt die Line die Rusher erst kommen.
  const BLOCK = {
    iz: { drift: [1.0, 0.8] }, iz13: { drift: [1.0, 0.8] }, oz: { drift: [2.4, 0.3] },
    toss20: { drift: [2.2, 0.3], lead: { H: 'edge' } }, power: { drift: [-0.7, 0.9], lead: { FB: 'edge', LG: 'lb' } },
    iso: { drift: [0, 0.9], lead: { FB: 'lb' } }, insert: { drift: [0.5, 0.9], lead: { TE: 'lb' } },
  };
  const AT_LINE = 2.7, HIT = 0.95; // bis zu dieser Tiefe steht ein Verteidiger an der Line; Abstand Blocker–Gegner
  function blockRules(rule, dg, A, aimX) {
    const byX = (a, b) => a.start[0] - b.start[0], lead = rule.lead || {}, dir = aimX >= MID ? 1 : -1, side = s => A.filter(a => a.side === s).sort(byX);
    const line = side('off').filter(a => !lead[a.id] && (['T', 'G', 'C'].indexOf(a.lab) >= 0 || (a.lab === 'TE' && dg.paths[a.id] && dg.paths[a.id].block)));
    let front = side('def').filter(a => a.start[1] <= AT_LINE && a.start[0] > 14 && a.start[0] < 40 && a.lab !== 'CB' && !(a.spec && a.spec.zone)), lbs = side('def').filter(a => a.lab === 'LB' && a.start[1] > AT_LINE);
    const man = {}, climb = {}, leads = [], near = (list, x) => list.reduce((m, a) => !m || Math.abs(a.start[0] - x) < Math.abs(m.start[0] - x) ? a : m, null);
    Object.keys(lead).forEach(id => {
      let t = null;
      if (lead[id] === 'edge') t = front.filter(a => (a.start[0] - MID) * dir > 5).sort((a, b) => (b.start[0] - a.start[0]) * dir)[0] || null;
      else t = near(front.filter(a => a.lab === 'LB' && Math.abs(a.start[0] - aimX) < 2.5), aimX) || near(lbs, aimX); // Blitzt ein Linebacker genau in die Lücke, nimmt er den
      if (t) { front = front.filter(a => a !== t); lbs = lbs.filter(a => a !== t); }
      else if (lead[id] === 'lb') {
        // Alle Linebacker blitzen woanders: Dann nimmt er den Nächsten dahinter. Ist außen niemand (DE lässt sich fallen), läuft er einfach vorneweg
        t = side('def').filter(a => a.start[1] > AT_LINE && a.start[1] < 9 && Math.abs(a.start[0] - aimX) < 9 && a.lab !== 'CB').sort((a, b) => Math.abs(a.start[0] - aimX) + a.start[1] * 0.5 - Math.abs(b.start[0] - aimX) - b.start[1] * 0.5)[0] || null;
      }
      if (t) leads.push([id, t.id]);
    });
    // Zuteilung von links nach rechts ohne Überkreuzen, kürzeste Wege zuerst. FREE: so teuer ist ein Verteidiger ohne Blocker
    const FREE = 12, n = line.length, m = front.length, C = Array.from({ length: n + 1 }, () => []);
    for (let i = n; i >= 0; i--) for (let j = m; j >= 0; j--) {
      const o = []; if (i === n && j === m) { C[i][j] = [0, null]; continue; }
      if (i < n && j < m) o.push([(line[i].start[0] - front[j].start[0]) ** 2 + C[i + 1][j + 1][0], 'x']);
      if (i < n) o.push([C[i + 1][j][0], 'b']); if (j < m) o.push([FREE + C[i][j + 1][0], 'd']);
      C[i][j] = o.reduce((a, b) => b[0] < a[0] - 1e-9 ? b : a);
    }
    for (let i = 0, j = 0; i < n || j < m;) { const k = C[i][j][1]; if (k === 'x') man[line[i++].id] = front[j++].id; else if (k === 'b') i++; else j++; }
    // Übrige Blocker: Double Team nebenan, danach geht der, der näher dran ist, weiter zum Linebacker. Wege kreuzen sich nicht
    const extra = line.filter(b => !man[b.id]), of = id => line.filter(b => man[b.id] === id), pair = {};
    extra.forEach(b => { const t = near(front.filter(a => of(a.id).length === 1 && Math.abs(a.start[0] - b.start[0]) < 2.6), b.start[0]); if (t) { pair[b.id] = of(t.id)[0]; man[b.id] = t.id; } });
    let best = null; // beste Zuteilung: möglichst viele Linebacker, dann kürzeste Wege
    const tryAll = (i, j, got, cost) => {
      if (i === extra.length || j === lbs.length) { if (!best || got.length > best.got.length || (got.length === best.got.length && cost < best.cost)) best = { got, cost }; return; }
      tryAll(i + 1, j + 1, got.concat([[extra[i], lbs[j]]]), cost + (extra[i].start[0] - lbs[j].start[0]) ** 2); tryAll(i + 1, j, got, cost); tryAll(i, j + 1, got, cost);
    };
    tryAll(0, 0, [], 0);
    best.got.forEach(([b, lb]) => { const m = pair[b.id]; climb[m && Math.abs(m.start[0] - lb.start[0]) < Math.abs(b.start[0] - lb.start[0]) ? m.id : b.id] = lb.id; });
    // Weder Gegner noch Linebacker übrig (z. B. beim Blitz): der nächste Freie dahinter, etwa ein Safety an der Box
    const used = {}; [man, climb].forEach(m => Object.keys(m).forEach(b => { used[m[b]] = 1; })); leads.forEach(l => { used[l[1]] = 1; });
    extra.filter(b => !man[b.id] && !climb[b.id]).forEach(b => {
      const t = side('def').filter(a => !used[a.id] && a.lab !== 'CB' && a.start[1] > AT_LINE && a.start[1] < 9 && Math.abs(a.start[0] - b.start[0]) < 7).sort((p, q) => Math.abs(p.start[0] - b.start[0]) - Math.abs(q.start[0] - b.start[0]))[0];
      if (t) { climb[b.id] = t.id; used[t.id] = 1; }
    });
    return { man, climb, leads, dir };
  }
  // Laufwege dazu: Kontakt an der Line, dann schiebt der Block in Laufrichtung. Der Verteidiger hängt am Blocker
  function blockTracks(B, rule, byId) {
    const T1 = 0.25, T2 = 1.4, seg = (t0, t1, a, b) => ({ t0, t1, a, b }), set = (a, segs) => { a.tr = { start: a.start, segs, end: segs[segs.length - 1].t1, last: segs[segs.length - 1].b }; };
    const of = {}; Object.keys(B.man).forEach(b => { (of[B.man[b]] = of[B.man[b]] || []).push(b); });
    Object.keys(of).forEach(d => {
      const a = byId[d], hit = [a.start[0], 0.8], end = [hit[0] + rule.drift[0], hit[1] + rule.drift[1]], two = of[d].sort((p, q) => byId[p].start[0] - byId[q].start[0]);
      a.spec = { path: [[0, -0.5]] }; set(a, [seg(0, T1, a.start, hit), seg(T1, T2, hit, end)]);
      two.forEach((id, i) => {
        const b = byId[id], off = two.length > 1 ? (i ? 0.65 : -0.65) : 0, under = t => { const p = lerp(hit, end, clamp((t - T1) / (T2 - T1), 0, 1)); return [p[0] + off, p[1] - HIT]; }, t1 = Math.min(0.75, Math.max(T1, dist(b.start, under(T1)) / 5.5));
        set(b, [seg(0, t1, b.start, under(t1)), seg(t1, T2, under(t1), under(T2))]);
      });
    });
    // Ohne Gegner an der Line: gleich zum Linebacker
    Object.keys(B.climb).filter(id => !B.man[id]).forEach(id => { const b = byId[id], q = byId[B.climb[id]].start, e = [q[0], q[1] - 1.8]; set(b, [seg(0, dist(b.start, e) / 4.6, b.start, e)]); });
  }

  // ---------- Simulation ----------
  // dec: {type:'run'|'fumble', yards} | {type:'sack'|'int'|'inc'} | {type:'comp', yac}
  function mulberry(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  // Welche Receiver stehen beim Read zur Wahl?
  const READS = { quick: ['X', 'SL', 'Z', 'TE'], mid: ['X', 'SL', 'Z', 'TE'], deep: ['X', 'SL', 'Z'], pa: ['X', 'SL', 'Z', 'HB'], stick: ['TE', 'SL', 'X'], screen: null }; // Stick: Der Go von Z zieht nur die Tiefe leer
  function readIds(oKey) {
    const dg = diagOf(oKey), offF = FD_OFF[dg.off];
    if (OPLAYS[oKey].kind !== 'pass') return null;
    const list = READS[oKey] !== undefined ? READS[oKey] : Object.keys(dg.paths || {}).filter(id => offF[id] && ['WR', 'TE', 'HB', 'FB'].indexOf(offF[id][2]) >= 0);
    return list && list.filter(id => offF[id] && dg.paths && dg.paths[id] && !dg.paths[id].block);
  }
  // Höchsttempo der Verteidiger (Yards/s). Alles, was reagiert (Man, Zone, Verfolgung), läuft
  // Schritt für Schritt und nie schneller – vorher sprangen Verteidiger quer übers Feld.
  // Sekunden, die ein Linebacker nach dem Run-Fake braucht, bis er merkt: Es ist ein Pass
  const BITE = { box: 0.8, c3: 0.45, man: 0.2, press: 0.25, c2: 0.1, c4: 0.15, fire: 0.1 };
  const VMAX = { DE: 4.8, DT: 4.2, LB: 5.9, CB: 7.1, NB: 7.0, S: 7.0 };
  // mod: nur für den Lernbereich (Key-Verteidiger). def(pk) ändert Aufgaben der Defense, paths Laufwege der Offense
  function setup(oKey, dKey, seed, mod) {
    const O = OPLAYS[oKey], dg = mod && mod.paths ? Object.assign({}, diagOf(oKey), { paths: Object.assign({}, diagOf(oKey).paths, mod.paths) }) : diagOf(oKey), offF = FD_OFF[dg.off];
    const r = seed != null ? mulberry(seed) : null, isMan = MANS.indexOf(dKey) >= 0;
    const isFake = (dg.ball || []).some(b => b[0] === 'fake'), pk = defense(dKey, offF, r, isFake), defF = pk.F;
    if (r) {
      // Man Coverage: Ein Receiver aus der Auswahl gewinnt sein Duell, jedes Mal ein anderer (manchmal zwei)
      const ids = readIds(oKey) || [], cands = Object.keys(pk.specs).filter(k => pk.specs[k].follow && ids.indexOf(pk.specs[k].follow) >= 0);
      const beat = k => { pk.specs[k] = Object.assign({}, pk.specs[k], { beat: (baseOf(oKey) === 'quick' ? 2.3 : 2.7) + r() * 1.3 }); }; // Vorsprung in Yards; bei kurzen Routen ist weniger Zeit dafür
      // Beim Mesh gewinnen zuerst die beiden Crosser: Ihre Verteidiger stehen sich im Weg
      const next = () => { const cr = oKey === 'mesh' ? cands.filter(k => ['TE', 'SL2'].indexOf(pk.specs[k].follow) >= 0) : [], from = cr.length ? cr : cands, k = from[Math.floor(r() * from.length)]; cands.splice(cands.indexOf(k), 1); beat(k); };
      // Zwei Gewinner: immer beim Mesh (die Crosser laufen sich gegenseitig frei) und bei 8 in der Box gegen tiefe Pässe
      // und Play-Action, meistens bei tiefen Routen gegen Press, oft ohne Hilfe von hinten (Blitz, Cover 0)
      const deepShot = isFake || (O.air || 0) >= 18 || oKey === 'deep';
      if (cands.length) next();
      if (cands.length && r() < (oKey === 'mesh' || (dKey === 'box' && deepShot) ? 1 : dKey === 'press' && deepShot ? 0.9 : dKey === 'c0' || dKey === 'blitz' ? 0.5 : 0.18)) next();
    }
    if (mod && mod.def) mod.def(pk);
    const A = [], byId = {};
    Object.keys(offF).forEach(id => {
      const [x, d, lab] = offF[id], spec = dg.paths && dg.paths[id];
      const a = { id, side: 'off', lab, start: [x, d], tr: track([x, d], spec, lab) };
      a.routeEnd = a.tr.end;
      // Gegen Man läuft der Receiver nach dem Knick weiter weg, gegen Zone setzt er sich in die Lücke
      if (isMan && (lab === 'WR' || lab === 'TE') && spec && !spec.block) runOn(a.tr);
      A.push(a); byId[id] = a;
    });
    Object.keys(defF).forEach(id => {
      const [x, d, lab] = defF[id], start = [x, d], spec = pk.specs[id] || null;
      const a = { id, side: 'def', lab, start, spec, tr: spec && (spec.follow || spec.zone) ? null : track(start, spec, lab) };
      a.greedy = lab === 'LB' ? 1 : r && r() < 0.5 ? 1.7 : 0.5; // ein Safety beißt mal voll an, mal kaum
      A.push(a); byId[id] = a;
    });
    const sPos = (a, t) => a.tr ? tpos(a.tr, t) : a.start;
    const hand = (dg.ball || []).find(b => b[0] === 'hand'), rule = O.kind === 'run' && BLOCK[oKey];
    let blk = null, aimX = MID;
    if (rule) { const hb = byId[hand ? hand[1] : 'HB']; aimX = runPlan(hb, hand ? hand[2] : 0.7).slice(-1)[0][0]; blk = blockRules(rule, dg, A, aimX); blockTracks(blk, rule, byId); }
    const recvA = A.filter(a => a.side === 'off' && a.tr && ['WR', 'TE', 'HB', 'FB'].indexOf(a.lab) >= 0 && !(dg.paths && dg.paths[a.id] && dg.paths[a.id].block));
    // Play-Action: Linebacker und Safeties machen erst einen Schritt nach vorne (je mehr die Defense den Run erwartet, desto länger)
    const fake = (dg.ball || []).find(b => b[0] === 'fake');
    // (wer in Man einen Receiver deckt, schaut auf ihn und nicht auf den Run)
    const biteOf = a => !fake || a.lab === 'CB' || (isMan && a.lab === 'NB') ? 0 : (BITE[dKey] || 0) * a.greedy;
    // Wohin will der Verteidiger zum Zeitpunkt t?
    const want = (a, t) => {
      const sp = a.spec, bite = biteOf(a);
      // Run: Der Linebacker liest die Blocker und füllt, statt wie bei einem Pass in seine Zone zu laufen
      if (blk && a.lab === 'LB' && sp.zone) return t < 0.3 ? a.start : [a.start[0] + (aimX - a.start[0]) * 0.3, a.start[1] - 0.9];
      if (bite && t < fake[2] + bite) return [a.start[0], a.start[1] - (t > 0.25 ? 2.2 : 0)];
      if (sp.late && t < sp.late) return [a.start[0], a.start[1] - 1.2];
      if (sp.follow) {
        const tg = byId[sp.follow], q = sPos(tg, Math.max(0, t - sp.lag));
        let x = q[0] + sp.off[0], d = q[1] + sp.off[1];
        if (sp.beat) {
          // Verlorenes Duell: Er läuft hinterher; bei Hitch/Comeback läuft er zu weit
          const p1 = sPos(tg, t), p0 = sPos(tg, Math.max(0, t - 0.2)), v = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]), g = sp.beat * (sp.press ? clamp((t - 1.0) / 1.1, 0, 1) : clamp((t - 0.4) / 0.7, 0, 1));
          if (v > 0.35) { x -= (p1[0] - p0[0]) / v * g; d -= (p1[1] - p0[1]) / v * g; } else d += g;
          if (sp.press && t > 1.3) d -= (t - 1.3) * 1.5; // Press verloren: Der Receiver zieht tief davon
        }
        return [x, d];
      }
      // Zone Coverage: zum Zonenpunkt fallen, Receiver in der Zone aufnehmen
      const [zx, zd, rx, deep, minD] = sp.zone, tr = Math.max(0, t - 0.3); let best = null, bd = 0, bk = 1e9;
      recvA.forEach(o => {
        const q = sPos(o, tr), inZ = Math.abs(q[0] - zx) < rx && (deep ? q[1] > minD : q[1] > -2 && q[1] < zd + 3);
        if (!inZ) return; const dx = Math.abs(q[0] - zx), key = deep && dKey !== 'c2' ? dx - q[1] * 0.7 : dx + Math.abs(q[1] - zd) * 0.5; if (key < bk) { bk = key; bd = dx + (deep ? 0 : Math.abs(q[1] - zd) * 0.5); best = q; }
      });
      // Cover 2: Ist niemand in der Flat, sinkt der Cornerback mit dem Receiver nach hinten (genau das verhindern Smash und Flood)
      if (!best) return dKey === 'c2' && a.lab === 'CB' ? [zx, zd + clamp((t - 0.9) * 5, 0, 7)] : [zx, zd];
      const tgt = deep ? [best[0], Math.max(best[1] + (dKey === 'c4' && a.lab === 'S' ? 1.2 : 2.2), zd * 0.7)] : [best[0], Math.min(best[1] + 0.9, zd + 1.2)];
      // Cover 4: Die vier tiefen Verteidiger laufen mit jedem mit, der tief geht (fast wie in Man)
      const cling = deep && dKey === 'c4' ? clamp(1.35 - bd / (rx * 2), 0, 0.97) : clamp(1.15 - bd / (rx * 1.6), 0, 0.85);
      return lerp([zx, zd], tgt, cling * clamp((t - 0.35) / 0.7, 0, 1));
    };
    const H = 1 / 30;
    const defPre = (a, t) => {
      if (a.tr) return tpos(a.tr, t);
      if (!a.mo) a.mo = [a.start];
      const k = Math.max(0, t) / H, n = Math.ceil(k - 1e-6);
      while (a.mo.length <= n) {
        const i = a.mo.length, ti = i * H, p = a.mo[i - 1], q = want(a, ti), dd = dist(p, q), step = VMAX[a.lab] * Math.min(1, 0.35 + ti / 0.5) * H;
        a.mo.push(dd <= step ? q : [p[0] + (q[0] - p[0]) / dd * step, p[1] + (q[1] - p[1]) / dd * step]);
      }
      const f = Math.floor(k + 1e-6);
      return f >= n ? a.mo[n] : lerp(a.mo[f], a.mo[n], k - f);
    };
    const ball = dg.ball || [];
    const pb = ball.find(b => b[0] === 'pass'), pass = pb ? { to: pb[1], t: O.tp || pb[2] } : null; // Ziel und Zeitpunkt des Wurfs
    return { O, dg, A, byId, sPos, defPre, pk, hand, pass, blk };
  }

  // Zone-Verteidiger sehen den QB: 0,5 s nach dem Wurf brechen sie auf den Ball. Je länger er fliegt, desto
  // mehr Raum schließen sie (deshalb sind lange Bälle gegen tiefe Safeties so schwer). In Man bleibt jeder an seinem Mann.
  const BREAK_T = 0.5, breakV = a => VMAX[a.lab] * 0.45;
  const breaksOnBall = a => !!(a.spec && a.spec.zone);
  function atCatch(a, defPre, tp, f, C) {
    const stay = Math.max(0, dist(defPre(a, tp + f), C) - (a.spec && a.spec.follow ? 0.2 * f : 0.3)); // läuft einfach weiter mit
    if (!breaksOnBall(a)) return stay;
    return Math.min(stay, Math.max(0, dist(defPre(a, tp + Math.min(BREAK_T, f)), C) - breakV(a) * Math.max(0, f - BREAK_T)));
  }

  // ---------- Read: Wer ist frei? Welche Lücke? ----------
  const LANE_NAMES = { L: 'Links', M: 'Mitte', R: 'Rechts' };
  // Der gezeichnete Weg des HB ab dem Handoff bis 2 Yards hinter der Line. Der letzte Punkt liegt in der Lücke, für die der Run gedacht ist
  function runPlan(hb, th) {
    const pts = [];
    for (const s of hb.tr.segs) {
      if (s.t1 <= th) continue;
      if (s.b[1] >= 2) { pts.push([s.a[0] + (s.b[0] - s.a[0]) * clamp((2 - s.a[1]) / ((s.b[1] - s.a[1]) || 1), 0, 1), 2]); return pts; }
      pts.push(s.b);
    }
    return pts.length ? pts : [hb.tr.last];
  }
  // Wer hängt im Moment t schon an einem Blocker der Line? Mit Blocking-Regeln: wer einen festen Gegner hat (oder beim Linebacker schon angekommen ist)
  const heldAt = (S, t) => {
    if (S.blk) { const { man, climb } = S.blk, on = {}; Object.keys(man).forEach(b => { on[man[b]] = 1; }); Object.keys(climb).forEach(b => { if (!man[b] && dist(S.sPos(S.byId[b], t), S.defPre(S.byId[climb[b]], t)) < 1.6) on[climb[b]] = 1; }); return a => !!on[a.id]; }
    const ol = S.A.filter(a => isBlocker(a, S.dg)).map(a => S.sPos(a, t)); return a => { const q = S.defPre(a, t); return ol.some(o => Math.abs(q[0] - o[0]) < 1.3 && q[1] < o[1] + 0.9 && q[1] > o[1] - 3); };
  };
  function readOptions(oKey, dKey, seed, mod) {
    const S = setup(oKey, dKey, seed, mod);
    const { O, dg, A, byId, sPos, defPre, hand, pass } = S;
    const defs = A.filter(a => a.side === 'def');
    const rusher = a => a.spec && a.spec.path && a.spec.path.length && (a.start[1] + a.spec.path[a.spec.path.length - 1][1]) < 0;
    if (O.kind === 'run') {
      const th = hand ? hand[2] : 0.7;
      const P = sPos(byId[hand ? hand[1] : 'HB'], th);
      // Läufe nach außen (Toss, Outside Zone): Die drei Lücken rücken mit
      // und liegen so, dass der gezeichnete Weg durch eine Lücke geht statt über ihren Rand
      const hb = byId[hand ? hand[1] : 'HB'], aimX = runPlan(hb, th).slice(-1)[0][0];
      const out = hb.tr.last[0] - P[0]; let cx = clamp(P[0] + 1 + clamp((out - 5) * 0.8, 0, 3), 8, 45);
      const off = [-5, 0, 5].map(q => aimX - cx - q).reduce((a, b) => Math.abs(b) < Math.abs(a) ? b : a); cx += clamp(off, -1.2, 1.2);
      // Seit 09.12.2026: Bewertet wird, was man im Standbild sieht. Zuerst zählt, wie viele
      // Verteidiger in der Lücke stehen (das zeigt die Gap-Anzeige), danach wie nah die übrigen sind.
      const held = heldAt(S, th), leads = S.blk ? S.blk.leads.concat(Object.keys(S.blk.climb).filter(b => { const lb = S.byId[S.blk.climb[b]]; return !held(lb) && (!S.blk.man[b] || (lb.spec && lb.spec.zone)); }).map(b => [b, S.blk.climb[b]])) : [], out2 = {}; leads.forEach(([b, d]) => { out2[d] = b; });
      // Linebacker, zu dem gleich ein Double Team weitergeht: In Zone Coverage liest er erst, der Blocker kommt an. In Man Coverage und
      // bei 8 in der Box schießt er sofort nach vorne und ist im Moment des Reads noch frei. Wer von Anfang an auf dem Weg zu ihm ist, zählt immer
      // aim: Wie gut passt die Lücke zum gezeichneten Weg? Zählt nur, wenn die Lücken sonst gleich gut sind
      const lanes = [['L', cx - 5], ['M', cx], ['R', cx + 5]].map(([id, x]) => {
        let crowd = 0;
        defs.forEach(a => { if (out2[a.id]) return; const q = defPre(a, th + 0.15); crowd += Math.exp(-((q[0] - x) ** 2 + (q[1] - 1.5) ** 2) / 10); });
        const inLane = defs.filter(a => { const q = defPre(a, th); return Math.abs(q[0] - x) < 2.5 && q[1] > -1.5 && q[1] < 5.6; });
        // Wer schon am Blocker hängt, ist „zu“ (wird nicht gezählt); gezählt werden die freien Verteidiger
        const defIds = inLane.filter(a => !held(a) && !out2[a.id]).map(a => a.id), heldIds = inLane.filter(a => held(a) || out2[a.id]).map(a => a.id);
        return { id, name: LANE_NAMES[id], x, crowd, defIds, heldIds, nDef: defIds.length, aim: Math.max(0, 1 - Math.abs(aimX - x) / 5) };
      });
      const sc = l => 1 / (0.3 + l.nDef + 0.06 * l.crowd - 0.1 * l.aim);
      const mx = Math.max(...lanes.map(sc));
      // clear bestimmt die Yards: freie Verteidiger in der Lücke zählen am meisten, dazu etwas, ob die eigenen Blocker dort sind
      lanes.forEach(l => { l.open = sc(l) / mx; l.clear = (0.85 + 0.15 * l.aim) / (1 + 0.8 * l.nDef); });
      return { kind: 'run', tDec: th, opts: lanes, leads, lead: !!(S.blk && S.blk.leads.length), best: lanes.reduce((b, l) => l.open > b.open ? l : b).id };
    }
    const tp = pass.t;
    const Pq = sPos(byId.QB, tp);
    const recv = readIds(oKey);
    if (!recv) return null;
    const opts = recv.map(id => {
      const a = byId[id];
      let f = 0.5, C = sPos(a, tp + f);
      for (let k = 0; k < 3; k++) { f = flight(Pq, C); C = sPos(a, tp + f); }
      // Wie nah kommt der nächste Verteidiger, bis der Ball da ist?
      let sep = 99;
      defs.forEach(dd => { if (!rusher(dd)) sep = Math.min(sep, atCatch(dd, defPre, tp, f, C)); });
      return { id, lab: a.lab, at: sPos(a, tp), C, flight: f, sep, depth: C[1] }; // at: Position beim Read, C: Fangpunkt
    });
    opts.forEach(o => { o.open = clamp((o.sep - 0.3) / 3.2, 0.05, 1); });
    const mx = Math.max(...opts.map(o => o.open));
    opts.forEach(o => { o.rel = o.open / mx; });
    return { kind: 'pass', tDec: tp, opts, best: opts.reduce((b, o) => o.open > b.open ? o : b).id };
  }

  // Wer hält Verteidiger auf? Die fünf Linemen und ein blockender Tight End
  const isBlocker = (a, dg) => a.side === 'off' && (['T', 'G', 'C'].indexOf(a.lab) >= 0 || (a.lab === 'TE' && !!(dg.paths && dg.paths[a.id] && dg.paths[a.id].block)));

  function buildSim(oKey, dKey, dec, yl, opts) {
    opts = opts || {};
    const S = setup(oKey, dKey, opts.seed, opts.mod), { O, dg, A, byId, sPos, defPre, pk, hand, pass, blk } = S;
    // Geplante Wege der Angreifer (ohne Line und QB) für die Routen-Anzeige
    const routes = [], fake = (dg.ball || []).some(b => b[0] === 'fake');
    const leadTE = a => a.lab === 'TE' && !!blk && blk.leads.some(l => l[0] === a.id);
    A.forEach(a => {
      if (a.side !== 'off' || !a.tr || !a.tr.segs.length) return;
      const spec = dg.paths && dg.paths[a.id];
      if (['T', 'G', 'C', 'QB'].indexOf(a.lab) >= 0) return;
      const isRun = O.kind === 'run';
      let name = spec && spec.block ? (a.lab === 'FB' ? 'LEAD-BLOCK' : leadTE(a) ? 'INSERT' : null) : a.lab === 'HB' && isRun ? 'RUN' : a.lab === 'HB' && fake ? 'RUN-FAKE' : oKey === 'screen' && a.id === pass.to ? 'SCREEN' : routeName(a.start, spec && spec.path, a.lab);
      if (isRun && a.lab !== 'HB' && a.lab !== 'FB' && !leadTE(a)) return;
      if (!name && spec && spec.block) return;
      const tEnd = Math.min(a.routeEnd, 4.5), pts = [];
      for (let t = 0; t <= tEnd + 1e-6; t += 0.08) pts.push(tpos(a.tr, t));
      pts.push(tpos(a.tr, tEnd));
      routes.push({ id: a.id, name, pts });
    });
    const toGoal = 100 - yl;
    const R = { yards: 0, label: '', td: false, turnover: false, safety: false, type: dec.type, labelAt: 0, pc: dec.pc, why: dec.why, routes, play: O.name, tRoutes: pass ? pass.t + 0.6 : hand ? hand[2] + 1.2 : 2 };

    let way = null; // Weg des Ballträgers: [[Punkt, Zeit], …]
    let carrier = null, cS = null, cE = null, tC0 = 0, tC1 = 0, tReact = 1e9, noTackle = false;
    let sacker = null, tSack = 0, Q = null, picker = null, tf = 0, tp = 0, C = null, Pq = null, endT = 0, fumbleRec = null;

    if (O.kind === 'run') {
      const th = hand ? hand[2] : 0.7;
      carrier = byId[hand ? hand[1] : 'HB'];
      const P = sPos(carrier, th);
      let y = dec.yards;
      if (dec.type === 'fumble') y = clamp(y, 1 - yl, toGoal - 1); // Ball ist weg, bevor es Punkte gibt
      if (y >= toGoal) { y = toGoal; R.td = true; }
      if (yl + y <= 0) { R.safety = true; }
      const endD = R.td ? toGoal + 3 : y;
      const last = carrier.tr.last;
      let ex = clamp(P[0] + (last[0] - P[0]) * 0.8 + (Math.random() - 0.5) * 3, 3, 50);
      // Geht der Run in die Lücke, für die er gezeichnet ist, folgt er dem Pfeil. Sonst direkt durch die Mitte der gewählten Lücke
      const plan = runPlan(carrier, th), aimed = opts.lane != null && Math.abs(plan[plan.length - 1][0] - opts.lane) < 2.5;
      let mid = [];
      if (opts.lane != null) { const x = aimed ? plan[plan.length - 1][0] : opts.lane; ex = clamp(x + (Math.random() - 0.5) * 2.5, 3, 50); if (endD > 2) mid = aimed ? plan : [[opts.lane, 1]]; else if (endD > -1 && aimed) mid = plan.filter(p => p[1] < endD - 1); }
      cS = P; cE = [ex, endD]; tC0 = th;
      let tw = th; way = [[cS, th]]; const v = aimed ? 6.8 : 6.3;
      mid.concat([cE]).forEach(p => { tw += dist(way[way.length - 1][0], p) / v; way.push([p, tw]); });
      tC1 = tw; if (tC1 < th + 0.7) { const f = 0.7 / Math.max(0.01, tC1 - th); way.forEach(q => { q[1] = th + (q[1] - th) * f; }); tC1 = th + 0.7; }
      tReact = th + 0.25; noTackle = R.td;
      R.yards = y;
      if (dec.type === 'fumble') { R.turnover = true; R.label = 'FUMBLE!'; }
      else R.label = R.td ? 'TOUCHDOWN!' : R.safety ? 'SAFETY!' : yardLabel(y);
      R.labelAt = tC1; endT = tC1 + (dec.type === 'fumble' ? 1.2 : 0.9);
    } else {
      tp = pass.t;
      const target = byId[opts.target || pass.to], q0 = sPos(byId.QB, tp); let f = 0.5, c0 = sPos(target, tp + f);
      for (let k = 0; k < 3; k++) { f = flight(q0, c0); c0 = sPos(target, tp + f); }
      tf = tp + f;
      if (dec.type === 'sack') {
        sacker = byId[pk.sacker] || byId.DT1;
        tSack = tp + 0.15;
        Q = sPos(byId.QB, tSack);
        let y = Math.round(Q[1]) - 1;
        if (yl + y <= 0) R.safety = true;
        R.yards = y; R.label = R.safety ? 'SAFETY!' : 'SACK!'; R.labelAt = tSack; endT = tSack + 1.1;
      } else {
        Pq = sPos(byId.QB, tp);
        C = sPos(target, tf);
        if (dec.type === 'comp') {
          let total = Math.max(1 - yl, Math.round(C[1] + dec.yac)); // gefangen heißt: raus aus der eigenen Endzone
          if (total >= toGoal) { total = toGoal; R.td = true; }
          const endD = R.td ? toGoal + 3 : Math.max(total, C[1]);
          carrier = target; cS = C;
          cE = [clamp(C[0] + (26.65 - C[0]) * 0.25 + (Math.random() - 0.5) * 4, 3, 50), endD];
          tC0 = tf; tC1 = tf + Math.max(0.4, dist(cS, cE) / 6.6); tReact = tf + 0.1; noTackle = R.td;
          R.yards = total; R.label = R.td ? 'TOUCHDOWN!' : yardLabel(total); R.labelAt = tC1; endT = tC1 + 0.9;
        } else if (dec.type === 'inc') {
          R.label = dec.label || 'INCOMPLETE'; R.labelAt = tf + 0.2; endT = tf + 1.3;
        } else if (dec.type === 'int') {
          let best = null, bd = 1e9;
          A.forEach(a => { if (a.side === 'def') { const d = atCatch(a, defPre, tp, tf - tp, C); if (d < bd) { bd = d; best = a; } } });
          picker = best; R.turnover = true; R.label = 'INTERCEPTION!'; R.labelAt = tf + 0.2; endT = tf + 1.8;
        }
      }
    }

    // Wer in Zone Coverage schneller am Fangpunkt ist, wenn er auf den Ball geht statt weiterzulaufen (gleiche Rechnung wie beim Read)
    const onBall = {};
    if (C) A.forEach(a => { if (a.side === 'def' && breaksOnBall(a)) onBall[a.id] = dist(defPre(a, tp + BREAK_T), C) - breakV(a) * (tf - tp - BREAK_T) < dist(defPre(a, tf), C); });
    const posAt = (a, t) => onBall[a.id] && t > tp + BREAK_T ? chase(defPre(a, tp + BREAK_T), C, breakV(a), 1.0, t - tp - BREAK_T) : defPre(a, t);

    // Vorblocker (wie in readOptions) halten ihren Verteidiger, außer der Run wird an der Line gestoppt
    const th0 = hand ? hand[2] : 0.7, leadOf = {}, manOf = {}, sideOf = {};
    if (blk && dec.yards >= 2) blk.leads.forEach(([b, d]) => {
      leadOf[d] = b; manOf[b] = d;
      const q = defPre(byId[d], th0), k = way.findIndex(p => p[0][1] >= q[1]), i = k < 1 ? (k < 0 ? way.length - 1 : 1) : k, p0 = way[i - 1][0], p1 = way[i][0];
      const x = p0[0] + (p1[0] - p0[0]) * clamp((q[1] - p0[1]) / ((p1[1] - p0[1]) || 1), 0, 1); sideOf[d] = q[0] >= x ? 1 : -1; // weg vom Laufweg
    });

    // Blocker der Line nach dem Handoff: Wer im Double Team steht und weiter soll, geht jetzt zum Linebacker (up), die anderen bleiben an ihrem Mann
    const job = {}, onDef = {}, up = {};
    if (blk) { Object.keys(blk.man).forEach(b => { job[b] = blk.man[b]; }); Object.keys(blk.climb).forEach(b => { job[b] = blk.climb[b]; up[b] = 1; }); Object.keys(job).forEach(b => { if (!leadOf[job[b]]) (onDef[job[b]] = onDef[job[b]] || []).push(b); }); }
    // Niemand sprintet mit 25 Yards/s zum Tackle: Der Lauf dauert mindestens so lange, wie der nächste Verteidiger braucht
    if (carrier && !noTackle) {
      const near = Math.min(...A.filter(a => a.side === 'def' && !leadOf[a.id]).map(a => dist(posAt(a, tReact), cE)));
      const add = clamp(tReact + near / 8.5 - tC1, 0, 1.2);
      if (way) way.forEach(q => { q[1] = tC0 + (q[1] - tC0) * (tC1 - tC0 + add) / (tC1 - tC0); });
      tC1 += add; endT += add; R.labelAt += add;
    }

    // ---------- Frames ----------
    const dt = 1 / 30, frames = [];
    const blockers = A.filter(a => isBlocker(a, dg));
    let prev = null, tackler = null, tackS = null, pickS = null, pickE = null, sackS = null, wrOf = null, wrMan = {};
    const nT = Math.ceil((endT + 0.6) / dt);
    for (let i = 0; i <= nT; i++) {
      const t = i * dt, P = {};
      // Offense
      A.forEach(a => {
        if (a.side !== 'off') return;
        if (carrier && a === carrier && t >= tC0) {
          let k = 1; while (way && k < way.length - 1 && t > way[k][1]) k++;
          const [p0, t0] = way ? way[k - 1] : [cS, tC0], [p1, t1] = way ? way[k] : [cE, tC1];
          P[a.id] = lerp(p0, p1, clamp((t - t0) / (t1 - t0 || 1), 0, 1));
        }
        else if (Q && a.id === 'QB' && t >= tSack) P[a.id] = Q;
        else if (picker && t > tf + 0.35 && prev) P[a.id] = chase(prev[a.id], prev[picker.id], SPEED[a.lab] * 0.8, 1.0, dt);
        else if (manOf[a.id] && prev && t > th0 && (t > a.tr.end || dist(prev[a.id], prev[manOf[a.id]]) < 4)) P[a.id] = chase(prev[a.id], prev[manOf[a.id]], (dg.paths[a.id].speed || SPEED[a.lab]), 1.1, dt); // auf den eigenen Mann zu
        else if (job[a.id] && prev && t > th0) {
          // Line: am Mann bleiben, zwischen ihm und dem Ball. Hat er sich zum Tackle losgerissen, bleibt der Blocker stehen
          const d = job[a.id], q = prev[d], c = prev[carrier.id], L = dist(q, c) || 1, mates = onDef[d] || [], off = mates.length > 1 ? (mates.indexOf(a.id) ? 0.65 : -0.65) : 0;
          const to = up[a.id] ? [q[0] + (c[0] - q[0]) / L, q[1] + (c[1] - q[1]) / L] : [q[0] + off, q[1] - HIT];
          P[a.id] = tackler && tackler.id === d ? prev[a.id] : chase(prev[a.id], to, SPEED[a.lab] * (up[a.id] ? 1 : 0.8), 0, dt);
        }
        else P[a.id] = sPos(a, t);
      });
      // Bei Runs blocken die Receiver den nächsten Verteidiger: Sie bleiben zwischen ihm und dem Ball
      const cPos = carrier && t >= tC0 ? P[carrier.id] : null;
      if (O.kind === 'run' && prev && t >= tReact) {
        if (!wrOf) {
          wrOf = {}; const near = [];
          A.filter(b => b.lab === 'WR' && dg.paths[b.id] && dg.paths[b.id].block).forEach(b => A.forEach(a => { if (a.side === 'def' && !leadOf[a.id]) { const d = dist(prev[a.id], prev[b.id]); if (d < 3.5) near.push([d, b.id, a.id]); } }));
          near.sort((m, n) => m[0] - n[0]).forEach(([, b, a]) => { if (!wrMan[b] && !wrOf[a]) { wrMan[b] = a; wrOf[a] = b; } });
        }
        Object.keys(wrMan).forEach(b => { const q = prev[wrMan[b]]; if (tackler && tackler.id === wrMan[b]) return; const d = dist(q, cPos) || 1; P[b] = chase(prev[b], [q[0] + (cPos[0] - q[0]) / d * 1.1, q[1] + (cPos[1] - q[1]) / d * 1.1], SPEED.WR * 0.7, 0, dt); });
      }
      // Defense
      if (carrier && !tackler && !noTackle && t >= tReact) {
        let best = null, bd = 1e9;
        A.forEach(a => { if (a.side === 'def' && !leadOf[a.id]) { const d = dist(prev ? prev[a.id] : a.start, cE) + (onDef[a.id] ? (dec.yards >= 3 && a.start[1] < 2 ? 5 : 2.5) : 0); if (d < bd) { bd = d; best = a; } } }); // wer geblockt wird, macht den Tackle seltener
        tackler = best; tackS = prev ? prev[best.id] : best.start;
      }
      A.forEach(a => {
        if (a.side !== 'def') return;
        if (sacker && a === sacker) {
          if (!sackS) sackS = defPre(a, 0.35);
          P[a.id] = t < 0.35 ? defPre(a, t) : t >= tSack ? [Q[0] + 0.4, Q[1] + 0.6] : lerp(sackS, [Q[0] + 0.4, Q[1] + 0.6], (t - 0.35) / (tSack - 0.35));
        } else if (picker && a === picker) {
          if (!pickS) { pickS = defPre(a, tp); pickE = [C[0], C[1] - 7]; }
          P[a.id] = t < tp ? defPre(a, t) : t < tf ? lerp(pickS, C, (t - tp) / (tf - tp)) : lerp(C, pickE, clamp((t - tf) / 1.3, 0, 1));
        } else if (tackler && a === tackler) {
          const tgt = [cE[0] + 0.3, cE[1] + 0.7];
          P[a.id] = lerp(tackS, tgt, clamp((t - tReact) / (tC1 - tReact), 0, 1));
        } else if (leadOf[a.id] && prev && t > th0 && dist(prev[a.id], P[leadOf[a.id]]) < 4) {
          // Hängt am Vorblocker: läuft auf ihn auf (wer schon an der Line steht, bleibt fast stehen) und wird dann zur Seite geschoben
          const q = P[leadOf[a.id]], s = sideOf[a.id], o = prev[a.id];
          P[a.id] = dist(o, q) < 1.5 ? [o[0] + s * 1.3 * dt, o[1] + 0.2 * dt] : chase(o, [q[0] + s, q[1] + 0.7], a.start[1] < 2 ? 1.8 : SPEED[a.lab] * 0.7, 0.2, dt);
        } else if (onDef[a.id] && prev && cPos && t >= tReact && onDef[a.id].some(b => dist(prev[a.id], P[b]) < 1.7)) {
          // Hängt an seinem Blocker. Ist der Ball vorbei, kann er sich langsam lösen
          P[a.id] = chase(prev[a.id], cPos, SPEED[a.lab] * (cPos[1] > prev[a.id][1] + 2.5 ? 0.45 : 0.15), 1.3, dt);
        } else if (t >= tReact && prev && cPos) {
          P[a.id] = chase(prev[a.id], cPos, SPEED[a.lab] * (wrOf && wrOf[a.id] ? 0.25 : 0.9), 1.3, dt);
        } else if (onBall[a.id] && t >= tp + BREAK_T && t < tf + 0.2 && prev) {
          P[a.id] = chase(prev[a.id], C, breakV(a), 1.0, dt);
        } else if (dec.type === 'inc' && t >= tf - 0.2 && prev) {
          P[a.id] = chase(prev[a.id], C, SPEED[a.lab] * 0.7, 1.0, dt);
        } else {
          let p = defPre(a, t);
          // Durch einen Blocker läuft niemand hindurch: Wer davor steht, bleibt an ihm hängen
          if (prev) {
            const o = prev[a.id];
            for (const b of blockers) { const q = P[b.id]; if (Math.abs(p[0] - q[0]) < 1.3 && p[1] < q[1] + 0.9 && o[1] > q[1] + 0.4) p = [p[0], q[1] + 0.9]; }
            const dd = dist(o, p), mx = VMAX[a.lab] * 1.25 * dt;
            if (dd > mx) p = [o[0] + (p[0] - o[0]) / dd * mx, o[1] + (p[1] - o[1]) / dd * mx];
          }
          P[a.id] = p;
        }
      });
      // Ball
      let b;
      if (t < 0.22) b = { p: lerp(P.C, P.QB, t / 0.22), air: 0.2 };
      else if (O.kind === 'run') {
        const h = t >= (hand ? hand[2] : 0.7) ? carrier.id : 'QB';
        b = { p: P[h], air: 0, held: h };
        if (dec.type === 'fumble' && t > tC1) {
          if (!fumbleRec) {
            let best = null, bd = 1e9;
            A.forEach(a => { if (a.side === 'def' && a !== tackler) { const d = dist(P[a.id], cE); if (d < bd) { bd = d; best = a; } } });
            fumbleRec = best || tackler;
          }
          const f = clamp((t - tC1) / 0.5, 0, 1);
          const loose = [cE[0] + 1.5, cE[1] + 1];
          b = f < 1 ? { p: lerp(cE, loose, f), air: Math.sin(f * Math.PI) * 0.6 } : { p: P[fumbleRec.id], air: 0, held: fumbleRec.id };
          if (f >= 1) P[fumbleRec.id] = loose;
        }
      } else if (Q || t < tp) b = { p: P.QB, air: 0, held: 'QB' };
      else if (t < tf) { const f = (t - tp) / (tf - tp); b = { p: lerp(Pq, C, f), air: Math.sin(f * Math.PI) * (1 + (tf - tp)) }; }
      else if (carrier) b = { p: P[carrier.id], air: 0, held: carrier.id };
      else if (picker) b = { p: P[picker.id], air: 0, held: picker.id };
      else { const f = clamp((t - tf) / 0.35, 0, 1); const away = [C[0] + (C[0] - Pq[0]) * 0.08, C[1] + 2]; b = { p: lerp(C, away, f), air: (1 - f) * 0.5, ground: f >= 1 }; }
      frames.push({ t, P, ball: b });
      prev = P;
    }
    const actors = A.map(a => ({ id: a.id, side: a.side, lab: a.lab, spec: a.side === 'def' ? a.spec : null })); // spec: Aufgabe des Verteidigers
    R.tDec = O.kind === 'run' ? (hand ? hand[2] : 0.7) : (pass ? pass.t : 0);
    R.tCatch = tf; R.target = O.kind === 'pass' && dec.type !== 'sack' ? opts.target || pass.to : null; R.leads = manOf; R.blocks = blk;
    return Object.assign(R, { frames, actors, dt, end: frames[frames.length - 1].t, ballHolderEnd: frames[frames.length - 1].ball.held });
  }
  function chase(from, to, sp, stopAt, dt) {
    const d = dist(from, to);
    if (d <= stopAt) return from;
    const step = Math.min(sp * dt, d - stopAt);
    return [from[0] + (to[0] - from[0]) / d * step, from[1] + (to[1] - from[1]) / d * step];
  }
  function yardLabel(y) { return y > 0 ? '+' + y + ' YARDS' : y === 0 ? 'KEIN RAUMGEWINN' : y + ' YARDS'; }

  // ============================================================
  //  Renderer 1: Retro-Seitenansicht (16-bit-Look, v2)
  // ============================================================
  //  Spieler als selbst gezeichnete Sprites mit dunklem Umriss und
  //  mehreren Schattierungen (Helm mit Glanzlicht, Schulterpolster,
  //  Rückennummer), Feld vorgerendert mit Rasentextur, Tribüne mit
  //  Parallaxe, Flutlicht, Ball mit Flugspur, Konfetti, Staub.
  const PW = 384, PH = 240, FT = 58, FB = 232, PX = 7, LS = 4.4, MARG = 26;
  const DIG = { 0: '111101101101111', 1: '010110010010111', 2: '111001111100111', 3: '111001111001111', 4: '101101111001001', 5: '111100111001111', 6: '111100111101111', 7: '111001001001001', 8: '111101111101111', 9: '111101111001111' };
  const BODY = [
    '....ooooo......',
    '...oHHSHHo.....',
    '..oHHHSHLHo....',
    '..oHHHHSHHMo...',
    '..ohHHHHHKMo...',
    '..ohhHHHKKMo...',
    '...oohhoKko....',
    '.oooTTTTTTooo..',
    'oTTJJJJJJJJTTo.',
    'oTJJJNNJJJJJKo.',
    '.ojJJNNJJJjKKo.',
    '.ojjJJJJJjjoKo.',
    '..ojJJJJJjo.oo.',
    '..oTTTTTTTo....',
    '..oPPPPPPpo....',
    '..oPPPpPPPo....',
  ];
  const LEGS = [
    ['..oPPooPPPo....', '..oWWo.oWWo....', '..oWWo.oWWo....', '..oWWo.oWWo....', '.oBBBo.oBBBo...', '.ooooo.ooooo...'],
    ['..oPPo.oPPPo...', '.oPPo...oWWWo..', '.oWWo....oWWo..', 'oWWo.....oWWo..', 'oBBo.....oBBBo.', 'ooo.......oooo.'],
    ['...oPPoPPo.....', '...oWWoWWo.....', '..oWWo.oWWo....', '..oWWo..oWo....', '.oBBo...oBBo...', '.ooo....ooo....'],
  ];
  const hex2 = h => { h = h.replace('#', ''); if (h.length === 3) h = h.split('').map(c => c + c).join(''); return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)]; };
  const mix = (h, t, f) => { const a = hex2(h), b = hex2(t); return 'rgb(' + a.map((v, i) => Math.round(v + (b[i] - v) * f)).join(',') + ')'; };
  const lum = h => { const [r, g, b] = hex2(h); return (0.299 * r + 0.587 * g + 0.114 * b) / 255; };
  const rgbOf = c => c.startsWith('rgb') ? c.match(/\d+/g).slice(0, 3).map(Number) : hex2(c);
  const darkOf = c => { const [r, gg, b] = rgbOf(c); return `rgb(${Math.round(r * 0.34 + 6)},${Math.round(gg * 0.34 + 8)},${Math.round(b * 0.34 + 20)})`; };
  // Sprite aus ASCII-Zeilen malen. Kitbash-Kontur: Umrisspixel ('o') bekommen die
  // abgedunkelte Farbe des häufigsten Nachbarn statt Schwarz (dunkle farbige Außenkontur).
  function paintRows(rows, pal, flip) {
    const H = rows.length, W = Math.max(...rows.map(r => r.length));
    const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    const g = cv.getContext('2d');
    const at = (x, y) => (y >= 0 && y < H && x >= 0 && x < W && rows[y][x]) || '.';
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const c = at(x, y); if (c === '.') continue;
      let col = pal[c];
      if (c === 'o') {
        const cnt = {};
        [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, 1], [1, -1], [-1, -1]].forEach(([dx, dy]) => { const n = at(x + dx, y + dy); if (n !== '.' && n !== 'o' && pal[n]) cnt[n] = (cnt[n] || 0) + (dx && dy ? 1 : 2); });
        const best = Object.keys(cnt).sort((m, n) => cnt[n] - cnt[m])[0];
        col = best ? darkOf(pal[best]) : (pal.o || '#0d0f16');
      }
      g.fillStyle = col; g.fillRect(flip ? W - 1 - x : x, y, 1, 1);
    }
    return cv;
  }
  // Scharfe Ausgabe für Szenen mit fester Auflösung (Retro, Ego): erst ganzzahlig
  // hochskalieren (nächster Nachbar), dann auf die echte Breite glätten
  // („sharp bilinear“). Alle Pixel gleich groß, keine Ränder, kein Matsch.
  function sharpOut(display, W, H) {
    const lo = document.createElement('canvas'); lo.width = W; lo.height = H;
    const mid = document.createElement('canvas'), out = display.getContext('2d');
    return {
      lo,
      small: () => (display.clientWidth || 999) < 600,
      present() {
        const css = display.clientWidth || (display.parentNode && display.parentNode.clientWidth) || W;
        const dw = Math.max(W, Math.round(css * (window.devicePixelRatio || 1))), dh = Math.round(dw * H / W);
        if (display.width !== dw || display.height !== dh) { display.width = dw; display.height = dh; }
        const k = Math.max(1, Math.ceil(dw / W));
        if (k * W === dw) { out.imageSmoothingEnabled = false; out.drawImage(lo, 0, 0, dw, dh); return; }
        if (mid.width !== W * k || mid.height !== H * k) { mid.width = W * k; mid.height = H * k; }
        const m = mid.getContext('2d'); m.imageSmoothingEnabled = false; m.drawImage(lo, 0, 0, W * k, H * k);
        out.imageSmoothingEnabled = true; out.imageSmoothingQuality = 'high'; out.drawImage(mid, 0, 0, dw, dh);
      },
    };
  }
  const spriteCache = {};
  function spriteCanvas(team, side, frame, flip, ball) {
    const key = [team.jersey, team.trim, team.helmet, team.stripe, team.pants, side, frame, flip, ball].join('|');
    if (spriteCache[key]) return spriteCache[key];
    const off = side === 'off';
    const J = off ? team.jersey : '#f1f1f1', T = off ? team.trim : team.jersey;
    const pal = {
      o: '#0d0f16', H: team.helmet, h: mix(team.helmet, '#000000', 0.35), L: mix(team.helmet, '#ffffff', 0.55), S: team.stripe,
      M: '#c9ced6', K: '#e7b088', k: '#b5774f', T, J, j: mix(J, '#000000', 0.28),
      N: off ? (lum(team.jersey) > 0.6 ? team.trim : '#ffffff') : team.jersey,
      P: team.pants, p: mix(team.pants, '#000000', 0.25), W: off ? mix(team.trim, '#ffffff', 0.35) : '#ffffff', B: '#1b1b1f',
    };
    const rows = BODY.concat(LEGS[frame]).map(r => (r + '...............').slice(0, 15));
    const cv = paintRows(rows, pal, flip);
    const g = cv.getContext('2d');
    if (ball) { const bx = flip ? 1 : 10; g.fillStyle = '#0d0f16'; g.fillRect(bx, 9, 4, 4); g.fillStyle = '#8a4a1c'; g.fillRect(bx + 1, 10, 2, 2); g.fillStyle = '#c47a3a'; g.fillRect(bx + 1, 10, 1, 1); }
    spriteCache[key] = cv;
    return cv;
  }
  function digit5(g, n, x, y, scale, col) { const s = DIG[n]; g.fillStyle = col; for (let i = 0; i < 15; i++) if (s[i] === '1') g.fillRect(x + (i % 3) * scale, y + Math.floor(i / 3) * scale, scale, scale); }
  function fieldCanvas(offTeam, defTeam) {
    const W = 120 * PX, H = Math.round(53.3 * LS) + MARG * 2;
    const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    const g = cv.getContext('2d');
    let seed = 99; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const fx = u => Math.round((u + 10) * PX), fy = x => Math.round(MARG + x * LS);
    // Seitenbereich
    g.fillStyle = '#2b5e28'; g.fillRect(0, 0, W, H);
    g.fillStyle = '#a0522d'; g.fillRect(0, 2, W, 6); g.fillStyle = '#8a4526'; for (let x = 0; x < W; x += 9) g.fillRect(x, 4, 4, 1);
    // Rasenstreifen
    for (let u = 0; u < 100; u += 5) { g.fillStyle = Math.floor(u / 5) % 2 ? '#3a8433' : '#469a3e'; g.fillRect(fx(u), fy(0), 5 * PX, fy(53.3) - fy(0)); }
    // Endzonen mit Diagonalstreifen
    [[-10, offTeam.end], [100, defTeam.end]].forEach(([u0, col]) => {
      g.fillStyle = col; g.fillRect(fx(u0), fy(0), 10 * PX, fy(53.3) - fy(0));
      g.save(); g.beginPath(); g.rect(fx(u0), fy(0), 10 * PX, fy(53.3) - fy(0)); g.clip();
      g.fillStyle = mix(col, '#000000', 0.25);
      for (let k = -60; k < 300; k += 12) { g.beginPath(); g.moveTo(fx(u0) + k, fy(0)); g.lineTo(fx(u0) + k + 6, fy(0)); g.lineTo(fx(u0) + k + 6 - 300, fy(0) + 300); g.lineTo(fx(u0) + k - 300, fy(0) + 300); g.fill(); }
      g.restore();
    });
    // Textur
    for (let i = 0; i < 9000; i++) { const x = Math.floor(rnd() * W), y = fy(0) + Math.floor(rnd() * (fy(53.3) - fy(0))); g.fillStyle = rnd() < 0.5 ? 'rgba(0,0,0,.08)' : 'rgba(255,255,255,.06)'; g.fillRect(x, y, 1, 1); }
    // Linien
    g.fillStyle = 'rgba(255,255,255,.85)';
    for (let u = 0; u <= 100; u += 5) g.fillRect(fx(u) - (u % 50 === 0 ? 1 : 0), fy(0), u === 0 || u === 100 ? 3 : 2, fy(53.3) - fy(0));
    for (let u = 1; u < 100; u++) { if (u % 5 === 0) continue; [1.2, 23.6, 29.7, 52.1].forEach(lx => g.fillRect(fx(u), fy(lx) - 1, 1, 3)); }
    g.fillStyle = '#ffffff'; g.fillRect(fx(-10), fy(0) - 2, 120 * PX, 2); g.fillRect(fx(-10), fy(53.3), 120 * PX, 2);
    // Zahlen
    for (let u = 10; u < 100; u += 10) {
      const v = u <= 50 ? u : 100 - u, s = String(v);
      [12, 39].forEach(lx => { const y = fy(lx), w = s.length * 8 - 2, x0 = fx(u) - w / 2; s.split('').forEach((ch, i) => { digit5(g, +ch, x0 + i * 8 + 1, y + 1, 2, 'rgba(0,0,0,.35)'); digit5(g, +ch, x0 + i * 8, y, 2, 'rgba(255,255,255,.9)'); }); });
    }
    // Torstangen (gelb) am Ende der Endzonen
    [fx(-10) + 1, fx(110) - 3].forEach(x => { g.fillStyle = '#f5d000'; g.fillRect(x, fy(23.6), 2, fy(29.7) - fy(23.6)); });
    return cv;
  }
  function crowdCanvas() {
    const W = 1024, H = FT;
    const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    const g = cv.getContext('2d');
    let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const grd = g.createLinearGradient(0, 0, 0, 30); grd.addColorStop(0, '#070a1c'); grd.addColorStop(1, '#151c40'); g.fillStyle = grd; g.fillRect(0, 0, W, 30);
    // Flutlichtmasten
    for (let x = 60; x < W; x += 256) { g.fillStyle = '#2a2f45'; g.fillRect(x + 6, 6, 2, 24); g.fillStyle = '#fff6c8'; g.fillRect(x, 2, 14, 5); g.fillStyle = 'rgba(255,246,200,.12)'; g.beginPath(); g.arc(x + 7, 5, 14, 0, Math.PI * 2); g.fill(); }
    // Tribünenreihen
    const COLS = ['#d94a38', '#f2d16b', '#e8e8e8', '#5b8dd9', '#e88b3a', '#9b59b6', '#3fb37f', '#f0a3b5'];
    const rowsN = Math.floor((FT - 38) / 4);
    for (let r = 0; r < rowsN; r++) {
      const y = 30 + r * 4;
      g.fillStyle = r % 2 ? '#262c4a' : '#2d3456'; g.fillRect(0, y, W, 4);
      for (let x = (r % 2) * 2; x < W; x += 4) { if (rnd() < 0.12) continue; g.fillStyle = COLS[Math.floor(rnd() * COLS.length)]; g.fillRect(x, y, 2, 2); g.fillStyle = '#e7b088'; if (rnd() < 0.5) g.fillRect(x, y - 1, 2, 1); }
    }
    // Banden
    const by = FT - 6; g.fillStyle = '#0d1630'; g.fillRect(0, by, W, 6);
    for (let x = 0; x < W; x += 64) { g.fillStyle = x % 128 ? '#e84a0c' : '#13294b'; g.fillRect(x + 2, by + 1, 60, 4); g.fillStyle = 'rgba(255,255,255,.55)'; for (let k = 8; k < 56; k += 6) g.fillRect(x + k, by + 2, 3, 2); }
    return cv;
  }
  // Schilder nicht übereinander: Jedes rutscht nach oben oder unten, bis es frei steht. list = schon gesetzte Kästen
  function freeY(x, y, w, h, list, lo, hi) {
    let dir = 0;
    for (let n = 0; n < 12; n++) {
      const q = list.find(b => x < b.x + b.w && b.x < x + w && y < b.y + b.h && b.y < y + h);
      if (!q) break;
      if (!dir) dir = y + h / 2 < q.y + q.h / 2 ? -1 : 1;
      if (dir < 0 && q.y - h - 1 < lo) dir = 1; else if (dir > 0 && q.y + q.h + 1 + h > hi) dir = -1;
      y = dir < 0 ? q.y - h - 1 : q.y + q.h + 1;
    }
    list.push({ x, y, w, h });
    return y;
  }
  function routeAlpha(sim, t) {
    if (!sim.routes || sim.tRoutes == null) return 0;
    return t <= sim.tRoutes ? 0.9 : Math.max(0, 0.9 - (t - sim.tRoutes) * 1.8);
  }
  function PixelView(canvas) {
    const SO = sharpOut(canvas, PW, PH), g = SO.lo.getContext('2d');
    g.imageSmoothingEnabled = false;
    let cam = 30, camX = 26.65, lsc = LS, fieldCv = null, fieldKey = '';
    // Scharfe Schrift-Ebene über dem Pixelbild (Routen-Namen, Play-Name, Laufrichtung)
    const HK = 4, hud = document.createElement('canvas'); hud.className = 'fd-hud'; hud.width = PW * HK; hud.height = PH * HK;
    if (canvas.parentNode) canvas.parentNode.insertBefore(hud, canvas.nextSibling);
    const h = hud.getContext('2d');
    const tag = (txt, x, y, opt) => {
      opt = opt || {}; const fs = (opt.size || 5) * HK * (SO.small() ? 1.5 : 1);
      h.font = `${fs}px "Press Start 2P", monospace`; h.textBaseline = 'middle';
      const tw = h.measureText(txt).width, pad = fs * 0.45, bw = tw + pad * 2, bh = fs + pad * 1.6;
      let bx = opt.align === 'left' ? x * HK : x * HK - bw / 2; bx = clamp(bx, 4, hud.width - bw - 4);
      let by = clamp(y * HK - bh / 2, 4, hud.height - bh - 4); if (opt.free) by = freeY(bx, by, bw, bh, opt.free, 4, hud.height - 4);
      h.fillStyle = opt.bg || 'rgba(10,14,30,.82)'; h.fillRect(bx, by, bw, bh);
      if (opt.bar) { h.fillStyle = opt.bar; h.fillRect(bx, by, fs * 0.3, bh); }
      h.fillStyle = opt.color || '#fff'; h.textAlign = 'left'; h.fillText(txt, bx + pad + (opt.bar ? fs * 0.2 : 0), by + bh / 2 + fs * 0.06);
    };
    const crowd = crowdCanvas();
    const scan = document.createElement('canvas'); scan.width = PW; scan.height = PH;
    (function () { const s = scan.getContext('2d'); s.fillStyle = 'rgba(0,0,0,.07)'; for (let y = 0; y < PH; y += 2) s.fillRect(0, y, PW, 1); const v = s.createRadialGradient(PW / 2, PH / 2, PH * 0.45, PW / 2, PH / 2, PH * 0.95); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.35)'); s.fillStyle = v; s.fillRect(0, 0, PW, PH); })();
    const sy = x => Math.round(FT + (FB - FT) / 2 + (x - camX) * lsc);
    const sx = u => Math.round(PW / 2 + (u - cam) * PX);

    function draw(sim, fi, ctx) {
      const fr = sim.frames[Math.min(fi, sim.frames.length - 1)];
      const yl = ctx.yl, key = ctx.offTeam.end + ctx.defTeam.end;
      if (key !== fieldKey) { fieldCv = fieldCanvas(ctx.offTeam, ctx.defTeam); fieldKey = key; }
      const bu = yl + fr.ball.p[1];
      cam += (clamp(bu + 5, 14, 86) - cam) * (fi === 0 ? 1 : 0.12);
      // Seitlich so weit herauszoomen, dass alle Spieler ins Bild passen
      let mn = 99, mx = -99;
      sim.actors.forEach(a => { const q = fr.P[a.id]; if (Math.abs(q[1] - fr.ball.p[1]) > 30) return; mn = Math.min(mn, q[0]); mx = Math.max(mx, q[0]); });
      const span = Math.max(14, mx - mn + 7);
      let lst = clamp((FB - FT - 26) / span, 2.4, LS);
      // Read-Moment beim Run: auf die Line zoomen (wie in der Draufsicht)
      const zr = readZoom(ctx, fr.t, true);
      if (zr > 0) lst += (LS - lst) * zr;
      lsc += (lst - lsc) * (fi === 0 || zr > 0 ? 1 : 0.12);
      const half = (FB - FT) / 2 / lsc;
      let cxT = (mn + mx) / 2 + 1.2;
      cxT = clamp(cxT, fr.ball.p[0] - half + 3, fr.ball.p[0] + half - 3);
      if (zr > 0) { const fR = sim.frames[Math.min(sim.frames.length - 1, Math.round(ctx.readT / sim.dt))]; cxT += (clamp(fR.ball.p[0] + 1, 8, 45) - cxT) * zr; }
      camX += (cxT - camX) * (fi === 0 || zr > 0 ? 1 : 0.12);
      // Tribüne (Parallaxe)
      const cx = ((cam * PX * 0.45) % 512 + 512) % 512;
      g.drawImage(crowd, cx, 0, PW, FT, 0, 0, PW, FT);
      if (fi % 3 === 0) for (let k = 0; k < 3; k++) { g.fillStyle = 'rgba(255,255,255,.9)'; g.fillRect(Math.floor(Math.random() * PW), 30 + Math.floor(Math.random() * (FT - 40)), 2, 2); }
      // Feld
      const srcH = (FB - FT) * LS / lsc, srcX = (cam + 10) * PX - PW / 2, srcY = MARG + camX * LS - srcH / 2;
      g.fillStyle = '#2b5e28'; g.fillRect(0, FT, PW, PH - FT);
      g.drawImage(fieldCv, Math.round(srcX), srcY, PW, srcH, 0, FT, PW, FB - FT);
      g.fillStyle = '#2b5e28'; g.fillRect(0, FB, PW, PH - FB);
      const yTop = Math.max(FT, sy(0)), yBot = Math.min(FB, sy(53.3));
      g.fillStyle = 'rgba(80,140,255,.85)'; g.fillRect(sx(yl) - 1, yTop, 2, yBot - yTop);
      if (ctx.toGo && yl + ctx.toGo < 100) { g.fillStyle = 'rgba(255,225,40,.9)'; g.fillRect(sx(yl + ctx.toGo) - 1, yTop, 2, yBot - yTop); }
      g.save(); g.beginPath(); g.rect(0, FT - 14, PW, PH - FT + 14); g.clip();
      // Routen (gestrichelt, mit Pfeilspitze und Namen), blenden nach dem Wurf/Handoff aus
      const ra = routeAlpha(sim, fr.t), hudTags = [];
      if (ra > 0 && sim.routes && ctx.routes !== false) {
        g.globalAlpha = ra;
        sim.routes.forEach(rt => {
          const P = rt.pts.map(q => [sx(yl + q[1]), sy(q[0]) - 4]);
          g.fillStyle = 'rgba(255,255,255,.85)';
          g.fillStyle = 'rgba(0,0,0,.35)';
          for (let k = 0; k < P.length; k += 2) g.fillRect(P[k][0] - 1, P[k][1], 3, 3);
          g.fillStyle = 'rgba(255,255,255,.95)';
          for (let k = 0; k < P.length; k += 2) g.fillRect(P[k][0] - 1, P[k][1] - 1, 2, 2);
          const e = P[P.length - 1], b = P[Math.max(0, P.length - 4)], ang = Math.atan2(e[1] - b[1], e[0] - b[0]);
          g.beginPath(); g.moveTo(e[0] + Math.cos(ang) * 4, e[1] + Math.sin(ang) * 4); g.lineTo(e[0] + Math.cos(ang + 2.4) * 4, e[1] + Math.sin(ang + 2.4) * 4); g.lineTo(e[0] + Math.cos(ang - 2.4) * 4, e[1] + Math.sin(ang - 2.4) * 4); g.closePath(); g.fill();
          if (rt.name && fr.t < sim.tRoutes - 0.75) hudTags.push([ctx.kids ? (ROUTE_KIDS[rt.name] || rt.name) : rt.name, e[0], clamp(e[1] - 7, FT + 5, FB - 4)]);
        });
        g.globalAlpha = 1;
      }
      // Gap-Anzeige: drei Bänder vor der Line (von der Seite liegt „Links“ oben)
      const ringIds = Object.assign({}, ctx.rings), gA = gapAlpha(ctx, fr.t); // ctx.rings: { id: Farbe }
      if (ctx.gaps && ctx.gaps.kind === 'run' && gA > 0.05) {
        const x0 = sx(yl - 0.6), x1 = sx(yl + 5.6);
        ctx.gaps.opts.forEach(o => {
          const y0 = sy(o.x - 2.5), y1 = sy(o.x + 2.5), col = ctx.gapHint ? GAP_COL(o) : '#ffffff';
          g.globalAlpha = 0.3 * gA; g.fillStyle = col; g.fillRect(x0, y0, x1 - x0, y1 - y0);
          g.globalAlpha = 0.9 * gA; for (let x = x0; x < x1; x += 4) { g.fillRect(x, y0, 2, 1); g.fillRect(x, y1 - 1, 2, 1); }
          g.globalAlpha = 1; (o.defIds || []).forEach(id => { ringIds[id] = '#ff3b3b'; });
        });
        // Gelb: Diesen Verteidiger nimmt gleich der Vorblocker, er zählt nicht mit
        (ctx.gaps.leads || []).forEach(([b, d]) => { ringIds[d] = '#ffd84d'; dots(g, [sx(yl + fr.P[b][1]), sy(fr.P[b][0]) - 6], [sx(yl + fr.P[d][1]), sy(fr.P[d][0]) - 6]); });
      }
      const gz = gazeAt(ctx, fr, fr.t);
      if (gz) { g.globalAlpha = 0.32; g.fillStyle = gz.col; g.beginPath(); gz.tri.forEach((q, i) => { const x = sx(yl + q[1]), y = sy(q[0]) - (i ? 0 : 6); i ? g.lineTo(x, y) : g.moveTo(x, y); }); g.closePath(); g.fill(); g.globalAlpha = 1; ringIds[gz.id] = gz.col; }
      // Spieler
      const prev = sim.frames[Math.max(0, fi - 2)];
      const list = sim.actors.map(a => ({ a, p: fr.P[a.id] })).sort((m, n) => m.p[0] - n.p[0]);
      list.forEach(({ a, p }) => {
        const q = prev.P[a.id], moving = Math.hypot(p[0] - q[0], p[1] - q[1]) > 0.04;
        const facing = a.side === 'off' ? (p[1] < q[1] - 0.03 ? -1 : 1) : (p[1] > q[1] + 0.03 ? 1 : -1);
        const frame = moving ? 1 + (Math.floor(fi / 4) % 2) : 0;
        const x = sx(yl + p[1]), y = sy(p[0]);
        if (x < -12 || x > PW + 12) return;
        g.fillStyle = 'rgba(0,0,0,.3)'; g.fillRect(x - 6, y - 1, 12, 2); g.fillRect(x - 4, y - 2, 8, 4);
        if (ringIds[a.id]) { g.fillStyle = ringIds[a.id]; g.fillRect(x - 7, y - 3, 14, 1); g.fillRect(x - 7, y + 2, 14, 1); g.fillRect(x - 8, y - 2, 1, 4); g.fillRect(x + 7, y - 2, 1, 4); }
        const hasBall = fr.ball.held === a.id && fi > 7;
        g.drawImage(spriteCanvas(a.side === 'off' ? ctx.offTeam : ctx.defTeam, a.side, frame, facing < 0, hasBall), x - 7, y - 22);
      });
      // Ball + Flugspur
      if (!fr.ball.held || fi <= 7) {
        for (let k = 5; k >= 1; k--) {
          const pf = sim.frames[Math.max(0, fi - k)]; if (pf.ball.held || !pf.ball.air) continue;
          g.fillStyle = `rgba(255,240,200,${0.08 * (6 - k)})`; g.fillRect(sx(yl + pf.ball.p[1]) - 1, sy(pf.ball.p[0]) - 10 - Math.round(pf.ball.air * 22), 3, 2);
        }
        const bx = sx(yl + fr.ball.p[1]), by = sy(fr.ball.p[0]), h = Math.round(fr.ball.air * 22);
        g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(bx - 2, by - 1, 5, 2);
        const yy = by - 10 - h;
        g.fillStyle = '#0d0f16'; g.fillRect(bx - 3, yy - 1, 7, 4); g.fillStyle = '#8a4a1c'; g.fillRect(bx - 2, yy, 5, 2); g.fillStyle = '#c47a3a'; g.fillRect(bx - 2, yy, 2, 1); g.fillStyle = '#f4f4f4'; g.fillRect(bx, yy, 1, 1);
      }
      // Effekte
      const t = fr.t;
      if (sim.label && t >= sim.labelAt) {
        const age = t - sim.labelAt;
        const holder = fr.ball.held ? fr.P[fr.ball.held] : fr.ball.p;
        const hx = sx(yl + holder[1]), hy = sy(holder[0]);
        if (sim.td) {
          let s2 = 11;
          for (let k = 0; k < 70; k++) { s2 = (s2 * 16807) % 2147483647; const r1 = s2 / 2147483647; s2 = (s2 * 16807) % 2147483647; const r2 = s2 / 2147483647; const px0 = r1 * PW, py0 = ((r2 * PH * 1.4 + age * 60 * (0.6 + r1)) % (PH + 20)) - 20; g.fillStyle = ['#ffd84d', '#ff6b5a', '#5bd0ff', '#7dff8a', '#ffffff'][k % 5]; g.fillRect(Math.round(px0 + Math.sin(age * 4 + k) * 4), Math.round(py0), 2, 3); }
        } else if (age < 0.5 && sim.type !== 'inc') {
          const r = Math.round(3 + age * 18); g.fillStyle = `rgba(230,220,190,${0.6 - age})`;
          [[-r, 0], [r, 0], [-r / 2, -2], [r / 2, -2], [0, -3]].forEach(([dx, dy]) => g.fillRect(hx + dx - 2, hy + dy - 2, 4, 3));
        }
      }
      g.restore();
      // Scanlines/Vignette nur auf großen Bildschirmen (auf dem Handy kosten sie Lesbarkeit)
      if (!SO.small()) g.drawImage(scan, 0, 0);
      SO.present();
      // HUD: Laufrichtung immer, Play-Name und Routen-Namen bis kurz nach dem Wurf
      h.clearRect(0, 0, hud.width, hud.height);
      h.globalAlpha = 1;
      tag(ctx.kids ? 'HIER LANG ANGREIFEN ►►' : 'ANGRIFFSRICHTUNG ►►', PW - 4, FT - 9, { size: 5, align: 'left', bg: 'rgba(10,14,30,.75)', color: '#fff', bar: ctx.offTeam.jersey });
      if (ra > 0 && ctx.routes !== false) {
        h.globalAlpha = ra;
        const pn = ctx.playName || sim.play;
        if (pn) tag(pn.toUpperCase(), 4, FT + 9, { size: 6, align: 'left', bar: '#ffd84d' });
        const free = []; hudTags.forEach(([txt, x, y]) => tag(txt, x, y, { size: 4.5, color: '#ffe680', free }));
        h.globalAlpha = 1;
      }
    }
    // laneD: Knöpfe für die Gaps stehen rechts neben den Bändern, damit man die Verteidiger darin sieht
    const project = (p, ctx, lane) => [sx(ctx.yl + p[1]) / PW, (sy(p[0]) - (lane ? 0 : 10)) / PH];
    return { draw, project, laneD: 10, reset: () => { cam = 30; camX = 26.65; lsc = LS; } };
  }

  // ============================================================
  //  Renderer 2: Draufsicht „Von oben" (seit 09.12.2026 Pixel-Draufsicht)
  // ============================================================
  //  Stil nach dem Kenney Sports Pack (CC0): flache Farben, Spieler von oben
  //  als Helm + Schulterpolster. Die Sprites sind selbst gezeichnet (Kitbash-
  //  Technik: Kontur, Lichtkante, Grundton, Schatten; farbige Außenkontur),
  //  Teamfarben per Palettentausch. Feste Pixelgröße statt fester Auflösung:
  //  Jeder Kunstpixel ist k ganze Gerätepixel, die Breite der Szene passt
  //  sich dem Bildschirm an. Schrift wird scharf in voller Auflösung darüber
  //  gezeichnet. Beim Run zoomt die Kamera im Read-Moment auf die Line und
  //  zeigt die drei Lücken (Links/Mitte/Rechts) mit den Verteidigern darin.
  const TD_BIG = [
    '.....MMM.....',
    '....oLHHo....',
    '...oLHSHho...',
    '...oHHSHho...',
    '.oooHHSHhooo.',
    'oTTJoHShoJJjo',
    'oTJJJoooJJJjo',
    'oJJJJJJJJJJjo',
    '.ojJJJJJJJjo.',
    '..ooooooooo..',
  ];
  const TD_SMALL = [
    '...MMM...',
    '..oLHho..',
    '.ooHShoo.',
    'oTJoHoJjo',
    'oJJJoJJjo',
    'oJJJJJJjo',
    '.ojjjjjo.',
    '..ooooo..',
  ];
  const tdCache = {};
  function tdSprite(team, side, big) {
    const key = [team.jersey, team.trim, team.helmet, team.stripe, side, big].join('|');
    if (tdCache[key]) return tdCache[key];
    const off = side === 'off', J = off ? team.jersey : '#f1f1f1';
    const pal = {
      H: team.helmet, L: mix(team.helmet, '#ffffff', 0.45), h: mix(team.helmet, '#000000', 0.3), S: team.stripe, M: '#c9ced6',
      J, T: off ? (lum(J) < 0.3 ? mix(team.trim, '#ffffff', 0.15) : mix(J, '#ffffff', 0.35)) : '#ffffff', j: off ? mix(J, '#000000', 0.3) : '#bfc5cf',
    };
    let rows = big ? TD_BIG : TD_SMALL;
    // Defense schaut nach unten: vertikal spiegeln, Licht bleibt oben links
    if (!off) { const sw = { L: 'h', h: 'L', T: 'j', j: 'T' }; rows = rows.slice().reverse().map(r => r.split('').map(c => sw[c] || c).join('')); }
    const cv = paintRows(rows, pal, false);
    // Schatten (Silhouette, 1 px nach rechts unten)
    const sh = document.createElement('canvas'); sh.width = cv.width + 1; sh.height = cv.height + 1;
    const sg = sh.getContext('2d'); sg.drawImage(cv, 1, 1); sg.globalCompositeOperation = 'source-in'; sg.fillStyle = 'rgba(0,40,10,.35)'; sg.fillRect(0, 0, sh.width, sh.height);
    tdCache[key] = { cv, sh };
    return tdCache[key];
  }
  // Pixel-Kreis (Mittelpunkt-Algorithmus), für die Markierung der Verteidiger in einer Lücke
  function pixCircle(g, cx, cy, r, col) {
    g.fillStyle = col; let x = r, y = 0, e = 1 - r;
    while (x >= y) {
      [[x, y], [y, x], [-y, x], [-x, y], [-x, -y], [-y, -x], [y, -x], [x, -y]].forEach(([a, b]) => g.fillRect(cx + a, cy + b, 1, 1));
      y++; if (e < 0) e += 2 * y + 1; else { x--; e += 2 * (y - x) + 1; }
    }
  }
  // Gepunktete Linie vom Vorblocker zu seinem Verteidiger
  function dots(g, a, b) { const n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 3)); g.fillStyle = '#ffd84d'; for (let i = 1; i < n; i++) g.fillRect(Math.round(a[0] + (b[0] - a[0]) * i / n), Math.round(a[1] + (b[1] - a[1]) * i / n), 2, 1); }
  const GAP_COL = o => o.open >= 0.9 ? '#2ee66b' : o.open >= 0.55 ? '#ffd84d' : '#ff4d4d';
  const ease = s => s * s * (3 - 2 * s);
  // Kamera-Gewicht im Read-Moment (nur von der Spielzeit abhängig, dadurch auch im Standbild korrekt).
  // run = true: Zoom auf die Line. run = false: Beim Pass rückt die Draufsicht so weit vor, dass alle
  // Receiver zur Auswahl im Bild sind (vorher standen sie bei tiefen Routen oben außerhalb).
  function readZoom(ctx, t, run) {
    if (ctx.readT == null || !!ctx.readRun !== run) return 0;
    const r = ctx.readT;
    if (t < r - 0.8) return 0;
    if (t < r) return ease((t - r + 0.8) / 0.8);
    if (t < r + 0.25) return 1;
    return 1 - ease(clamp((t - r - 0.25) / 0.6, 0, 1));
  }
  // Blick des QB: ctx.looks = [{ id, t0, t1, open }] aus FDJOBS.eyes. Wen schaut er gerade an? Der Blick wandert weich weiter.
  // Ergebnis: Dreieck auf dem Boden (Yards), Farbe (gelb = schaut, grün = frei) und die Figur am Ende des Blicks
  function gazeAt(ctx, fr, t) {
    const L = ctx.looks; if (!L || !L.length || t < L[0].t0 || t > L[L.length - 1].t1 || !fr.P.QB) return null;
    let i = L.findIndex(l => t < l.t1); if (i < 0) i = L.length - 1;
    const l = L[i], to = fr.P[l.id]; if (!to) return null;
    const k = i ? ease(clamp((t - l.t0) / 0.2, 0, 1)) : 1, p = k < 1 ? lerp(fr.P[L[i - 1].id], to, k) : to, q = fr.P.QB;
    const dx = p[0] - q[0], dd = p[1] - q[1], n = Math.hypot(dx, dd) || 1, r = 1.7, e = [p[0] + dx / n * 1.3, p[1] + dd / n * 1.3];
    return { id: l.id, col: l.open && k >= 1 ? '#7dff9a' : '#ffe066', tri: [q, [e[0] - dd / n * r, e[1] + dx / n * r], [e[0] + dd / n * r, e[1] - dx / n * r]] };
  }
  // Gaps im Bild: im Read (Karriere, Replay) voll, in der NFL-Woche nur rund um den Handoff (ctx.gapFade)
  const gapAlpha = (ctx, t) => ctx.gapFade ? readZoom(ctx, t, true) : 1;
  function TopView(canvas) {
    const out = canvas.getContext('2d');
    const lo = document.createElement('canvas'), g = lo.getContext('2d');
    let W0 = 240, H0 = 150, k = 3, ox = 0, oy = 0, dw = 720, dh = 450, dpr = 1, cssW = 240;
    let cam = null, view = { x: 26.65, d: 5, w: 56 };
    function fit() {
      dpr = window.devicePixelRatio || 1;
      cssW = canvas.clientWidth || (canvas.parentNode && canvas.parentNode.clientWidth) || 640;
      dw = Math.max(200, Math.round(cssW * dpr)); dh = Math.round(dw / 1.6);
      if (canvas.width !== dw || canvas.height !== dh) { canvas.width = dw; canvas.height = dh; }
      // Ziel: rund 220–300 Kunstpixel Breite, jeder Kunstpixel ganzzahlig groß
      const T = clamp(cssW / 1.6, 220, 300);
      k = Math.max(1, Math.round(dw / T));
      W0 = Math.ceil(dw / k); H0 = Math.ceil(dh / k);
      if (lo.width !== W0 || lo.height !== H0) { lo.width = W0; lo.height = H0; }
      ox = Math.floor((dw - W0 * k) / 2); oy = Math.floor((dh - H0 * k) / 2);
    }
    const ppy = () => W0 / view.w;
    const X = x => Math.round(W0 / 2 + (x - view.x) * ppy());
    const Y = d => Math.round(H0 / 2 - (d - view.d) * ppy());
    const DX = x => ox + X(x) * k, DY = d => oy + Y(d) * k;

    function camTarget(sim, fr) {
      const b = fr.ball.p;
      let mn = 99, mx = -99;
      sim.actors.forEach(a => { const q = fr.P[a.id]; if (Math.abs(q[1] - b[1]) > 22) return; mn = Math.min(mn, q[0]); mx = Math.max(mx, q[0]); });
      const w = clamp(mx - mn + 10, 30, 58);
      let x = (mn + mx) / 2; x = clamp(x, b[0] - w / 2 + 4, b[0] + w / 2 - 4);
      x = w >= 57 ? 26.65 : clamp(x, w / 2 - 2, 53.3 - w / 2 + 2);
      const vis = w * H0 / W0;
      return { x, d: b[1] + vis * 0.16, w };
    }
    // Ausschnitt für den Pass-Read: alle Receiver zur Auswahl (ctx.focus) mit etwas Rand, oben Platz für den Hinweis
    function focusView(sim, ctx) {
      const f = sim.frames[Math.min(sim.frames.length - 1, Math.round(ctx.readT / sim.dt))], p = ctx.focus.map(id => f.P[id]).filter(Boolean);
      const x0 = Math.min(...p.map(q => q[0])) - 5, x1 = Math.max(...p.map(q => q[0])) + 5, d0 = Math.min(0, ...p.map(q => q[1])) - 4, d1 = Math.max(...p.map(q => q[1])) + 6;
      const w = clamp(Math.max(x1 - x0, (d1 - d0) * W0 / H0), 34, 60), vis = w * H0 / W0;
      return { x: w >= 57 ? 26.65 : clamp((x0 + x1) / 2, w / 2 - 2, 53.3 - w / 2 + 2), d: d1 - vis / 2, w };
    }
    // Text in voller Auflösung (scharf), Koordinaten in Gerätepixeln
    function tag(txt, x, y, o) {
      o = o || {};
      const fs = Math.round((o.size || 1) * clamp(cssW / 36, 10, 15) * dpr);
      out.font = `800 ${fs}px "Barlow Condensed", "Arial Narrow", sans-serif`; out.textBaseline = 'middle';
      const tw = out.measureText(txt).width, pad = fs * 0.4, bw = tw + pad * 2 + (o.bar ? fs * 0.3 : 0), bh = fs * 1.35;
      let bx = o.align === 'left' ? x : o.align === 'right' ? x - bw : x - bw / 2;
      bx = clamp(bx, 3 * dpr, dw - bw - 3 * dpr);
      let by = clamp(y - bh / 2, 3 * dpr, dh - bh - 3 * dpr); if (o.free) by = freeY(bx, by, bw, bh, o.free, 3 * dpr, dh - 3 * dpr);
      out.fillStyle = o.bg || 'rgba(10,14,30,.8)'; out.fillRect(bx, by, bw, bh);
      if (o.bar) { out.fillStyle = o.bar; out.fillRect(bx, by, fs * 0.3, bh); }
      out.fillStyle = o.color || '#fff'; out.textAlign = 'left';
      out.fillText(txt, bx + pad + (o.bar ? fs * 0.3 : 0), by + bh / 2 + fs * 0.05);
    }
    function field(ctx) {
      const yl = ctx.yl, p = ppy();
      g.fillStyle = '#2e8a45'; g.fillRect(0, 0, W0, H0);
      const xl = X(0), xr = X(53.3);
      // Rasen in 5-Yard-Streifen, Endzonen in Teamfarbe
      for (let u = -10; u < 110; u += 5) {
        const y1 = Y(u + 5 - yl), y0 = Y(u - yl);
        if (y0 < 0 || y1 > H0) continue;
        const end = u < 0 || u >= 100;
        g.fillStyle = end ? (u < 0 ? ctx.offTeam.end : ctx.defTeam.end) : (Math.floor(u / 5) % 2 ? '#3fae58' : '#39a252');
        g.fillRect(xl, y1, xr - xl, y0 - y1);
      }
      // Seitenaus dunkler
      g.fillStyle = '#2b7d40'; g.fillRect(0, 0, Math.max(0, xl), H0); g.fillRect(xr, 0, W0 - xr, H0);
      g.fillStyle = '#f4fff4';
      g.fillRect(xl - 1, 0, 1, H0); g.fillRect(xr, 0, 1, H0);
      for (let u = 0; u <= 100; u += 5) { const y = Y(u - yl); if (y >= 0 && y < H0) g.fillRect(xl, y, xr - xl, 1); }
      // Hash Marks und Yard-Striche
      if (p >= 3.5) for (let u = 1; u < 100; u++) {
        if (u % 5 === 0) continue; const y = Y(u - yl); if (y < 0 || y >= H0) continue;
        [0.5, 23.6, 29.7, 52.8].forEach(x => g.fillRect(X(x) - 1, y, 2, 1));
      }
      // Zahlen
      if (p >= 3.5) for (let u = 10; u < 100; u += 10) {
        const y = Y(u - yl); if (y < -6 || y > H0 + 6) continue;
        const s = String(u <= 50 ? u : 100 - u), sc = p >= 8 ? 2 : 1, w = s.length * 4 * sc - sc;
        [7, 46.3].forEach(x => { const x0 = X(x) - Math.floor(w / 2); s.split('').forEach((ch, i) => digit5(g, +ch, x0 + i * 4 * sc, y + 2, sc, 'rgba(244,255,244,.8)')); });
      }
      // Line of Scrimmage (blau) und First-Down-Linie (gelb)
      g.fillStyle = '#3b82f6'; g.fillRect(xl, Y(0), xr - xl, 2);
      if (ctx.toGo && yl + ctx.toGo < 100) { g.fillStyle = '#facc15'; g.fillRect(xl, Y(ctx.toGo), xr - xl, 2); }
    }
    function routes(sim, ctx, ra) {
      g.globalAlpha = ra;
      sim.routes.forEach(rt => {
        const P = rt.pts.map(q => [X(q[0]), Y(q[1])]);
        let acc = 0;
        for (let i = 1; i < P.length; i++) {
          const a = P[i - 1], b = P[i], L = Math.hypot(b[0] - a[0], b[1] - a[1]);
          for (let s = 0; s < L; s += 1) { acc++; if (acc % 3) continue; const x = Math.round(a[0] + (b[0] - a[0]) * s / L), y = Math.round(a[1] + (b[1] - a[1]) * s / L); g.fillStyle = 'rgba(0,30,10,.45)'; g.fillRect(x + 1, y + 1, 1, 1); g.fillStyle = '#ffffff'; g.fillRect(x, y, 1, 1); }
        }
        const e = P[P.length - 1], b = P[Math.max(0, P.length - 4)], ang = Math.atan2(e[1] - b[1], e[0] - b[0]);
        g.fillStyle = '#ffffff'; g.beginPath(); g.moveTo(e[0] + Math.cos(ang) * 3.5, e[1] + Math.sin(ang) * 3.5); g.lineTo(e[0] + Math.cos(ang + 2.5) * 3.5, e[1] + Math.sin(ang + 2.5) * 3.5); g.lineTo(e[0] + Math.cos(ang - 2.5) * 3.5, e[1] + Math.sin(ang - 2.5) * 3.5); g.closePath(); g.fill();
      });
      g.globalAlpha = 1;
    }
    // Gap-Anzeige: drei Spalten vor der Line, Verteidiger darin rot markiert
    function gaps(ctx, fr, a) {
      const ro = ctx.gaps, y0 = Y(-0.6), y1 = Y(5.6);
      g.globalAlpha = a;
      ro.opts.forEach(o => {
        const x0 = X(o.x - 2.5), x1 = X(o.x + 2.5), col = ctx.gapHint ? GAP_COL(o) : '#ffffff';
        g.globalAlpha = a * 0.22; g.fillStyle = col; g.fillRect(x0, y1, x1 - x0, y0 - y1);
        g.globalAlpha = a; g.fillStyle = col;
        for (let y = y1; y < y0; y += 4) { g.fillRect(x0, y, 1, 2); g.fillRect(x1 - 1, y, 1, 2); }
        for (let x = x0; x < x1; x += 4) g.fillRect(x, y1, 2, 1);
      });
      g.globalAlpha = 1;
    }
    function gapRings(ctx, fr, a, big) {
      if (a < 0.5) return;
      const r = big ? 8 : 6;
      const ring = (id, col) => { const p = fr.P[id]; if (p) { pixCircle(g, X(p[0]), Y(p[1]), r, '#1a0505'); pixCircle(g, X(p[0]), Y(p[1]), r - 1, col); } };
      ctx.gaps.opts.forEach(o => (o.defIds || []).forEach(id => ring(id, '#ff3b3b')));
      (ctx.gaps.leads || []).forEach(([b, d]) => { dots(g, [X(fr.P[b][0]), Y(fr.P[b][1])], [X(fr.P[d][0]), Y(fr.P[d][1])]); ring(d, '#ffd84d'); }); // gelb: den nimmt gleich der Vorblocker
    }
    function draw(sim, fi, ctx) {
      fit();
      const fr = sim.frames[Math.min(fi, sim.frames.length - 1)], t = fr.t;
      // Kamera: weich dem Ball folgen, im Read-Moment eines Runs auf die Line zoomen
      const tg = camTarget(sim, fr);
      if (!cam || fi === 0) cam = Object.assign({}, tg);
      else { const f = 0.12; cam.x += (tg.x - cam.x) * f; cam.d += (tg.d - cam.d) * f; cam.w += (tg.w - cam.w) * f; }
      const z = readZoom(ctx, t, true), zp = z > 0 ? 0 : readZoom(ctx, t, false);
      if (zp > 0 && ctx.focus) {
        const zt = focusView(sim, ctx);
        view = { x: cam.x + (zt.x - cam.x) * zp, d: cam.d + (zt.d - cam.d) * zp, w: cam.w + (zt.w - cam.w) * zp };
      } else if (z > 0) {
        const fR = sim.frames[Math.min(sim.frames.length - 1, Math.round(ctx.readT / sim.dt))];
        const zx = ctx.gaps ? ctx.gaps.opts[1].x : clamp(fR.ball.p[0] + 1, 8, 45);
        const zt = { x: zx, d: 3.4, w: 22 };
        view = { x: cam.x + (zt.x - cam.x) * z, d: cam.d + (zt.d - cam.d) * z, w: cam.w + (zt.w - cam.w) * z };
      } else view = Object.assign({}, cam);
      if (ctx.view) view = ctx.view; // fester Ausschnitt { x, d, w }
      g.imageSmoothingEnabled = false;
      field(ctx);
      const ra = routeAlpha(sim, t), big = ppy() >= 7.5;
      const ga = ctx.gaps ? Math.max(clamp(z * 1.6, 0, 1), ctx.gapsHold ? 1 : 0) : 0;
      if (ga > 0) gaps(ctx, fr, ga);
      if (ra > 0 && sim.routes && ctx.routes !== false) routes(sim, ctx, ra);
      const gz = gazeAt(ctx, fr, t);
      if (gz) { g.globalAlpha = 0.34; g.fillStyle = gz.col; g.beginPath(); gz.tri.forEach((q, i) => { i ? g.lineTo(X(q[0]), Y(q[1])) : g.moveTo(X(q[0]), Y(q[1])); }); g.closePath(); g.fill(); g.globalAlpha = 1; }
      // Spieler: hinten zuerst (weiter vorne im Feld = weiter oben im Bild)
      const list = sim.actors.map(a => ({ a, p: fr.P[a.id] })).sort((m, n) => n.p[1] - m.p[1]);
      const carrier = fr.ball.held && fi > 7 ? fr.ball.held : null;
      list.forEach(({ a, p }) => {
        const sp = tdSprite(a.side === 'off' ? ctx.offTeam : ctx.defTeam, a.side, big);
        const x = X(p[0]) - (sp.cv.width >> 1), y = Y(p[1]) - (sp.cv.height >> 1);
        if (x < -16 || x > W0 + 16 || y < -16 || y > H0 + 16) return;
        g.drawImage(sp.sh, x, y); g.drawImage(sp.cv, x, y);
      });
      if (ga > 0) gapRings(ctx, fr, ga, big);
      if (ctx.rings) Object.keys(ctx.rings).forEach(id => { const p = fr.P[id], r = big ? 8 : 6; pixCircle(g, X(p[0]), Y(p[1]), r, '#101820'); pixCircle(g, X(p[0]), Y(p[1]), r - 1, ctx.rings[id]); });
      if (gz) { const p = fr.P[gz.id], r = big ? 8 : 6; pixCircle(g, X(p[0]), Y(p[1]), r, '#101820'); pixCircle(g, X(p[0]), Y(p[1]), r - 1, gz.col); }
      // Ball: beim Träger an der Seite, im Flug mit Schatten
      const b = fr.ball;
      if (carrier && fr.P[carrier]) {
        const p = fr.P[carrier], x = X(p[0]), y = Y(p[1]), sp = big ? 7 : 5;
        g.fillStyle = '#3b1e08'; g.fillRect(x + sp - 1, y - 2, 4, 4); g.fillStyle = '#9a5424'; g.fillRect(x + sp, y - 1, 2, 2); g.fillStyle = '#f4f4f4'; g.fillRect(x + sp, y - 1, 1, 1);
        // Ballträger-Markierung: gelber Pfeil über dem Kopf
        const my = y - (big ? 9 : 7); g.fillStyle = '#ffd84d'; g.fillRect(x - 2, my, 5, 1); g.fillRect(x - 1, my + 1, 3, 1); g.fillRect(x, my + 2, 1, 1);
      } else {
        const x = X(b.p[0]), y = Y(b.p[1]), h = Math.round((b.air || 0) * ppy() * 1.1);
        g.fillStyle = 'rgba(0,30,10,.4)'; g.fillRect(x - 1, y, 3, 2);
        g.fillStyle = '#3b1e08'; g.fillRect(x - 2, y - h - 2, 5, 4); g.fillStyle = '#9a5424'; g.fillRect(x - 1, y - h - 1, 3, 2); g.fillStyle = '#f4f4f4'; g.fillRect(x, y - h - 1, 1, 1);
      }
      // Auf den Bildschirm: ganzzahlig hochskalieren
      out.imageSmoothingEnabled = false;
      out.drawImage(lo, ox, oy, W0 * k, H0 * k);
      // Schrift (scharf)
      // Positionsnamen unter den Spielern (Kids: „Wer ist wer?“)
      // { id: [Text, Seite] }, Seite: l = links daneben, r = rechts daneben, sonst darunter
      if (ctx.names) Object.keys(ctx.names).forEach(id => { const p = fr.P[id], [txt, side] = ctx.names[id]; if (p) tag(txt, DX(p[0]) + (side === 'l' ? -11 : side === 'r' ? 11 : 0) * dpr, DY(p[1]) + (side ? 0 : 15) * dpr, { color: '#ffe680', align: side === 'l' ? 'right' : side === 'r' ? 'left' : null }); });
      // Laufrichtung unten links (oben ist Platz für Hinweise und Routen)
      tag(ctx.kids ? '▲ HIER LANG ANGREIFEN' : '▲ ANGRIFFSRICHTUNG', 6 * dpr, dh - 15 * dpr, { align: 'left', bar: ctx.offTeam.jersey, size: 0.9 });
      if (ra > 0 && ctx.routes !== false && !ctx.gaps) {
        out.globalAlpha = ra;
        const pn = ctx.playName || sim.play;
        if (pn && t < sim.tRoutes - 0.75) tag(pn.toUpperCase(), dw - 6 * dpr, dh - 15 * dpr, { align: 'right', color: '#ffd84d', size: 0.95 }); // unten: oben enden die Routen, beim Read steht hier der Tipp-Knopf
        const free = [];
        if (sim.routes && t < sim.tRoutes - 0.75) sim.routes.forEach(rt => {
          if (!rt.name) return;
          const e = rt.pts[rt.pts.length - 1];
          tag(ctx.kids ? (ROUTE_KIDS[rt.name] || rt.name) : rt.name, DX(e[0]), DY(e[1]) - 9 * dpr * (big ? 1.3 : 1), { color: '#ffe680', size: 0.85, free });
        });
        out.globalAlpha = 1;
      }
    }
    const project = p => [(ox + X(p[0]) * k) / dw, (oy + Y(p[1]) * k) / dh];
    return { draw, project, laneD: 6.6, reset: () => { cam = null; } };
  }

  // ============================================================
  //  Renderer 3: Ego-Perspektive aus Sicht des QB (Pseudo-3D)
  // ============================================================
  function EgoView(canvas) {
    const W = 384, H = 240, HOR = 62;
    const SO = sharpOut(canvas, W, H), g = SO.lo.getContext('2d'); g.imageSmoothingEnabled = false;
    const crowd = crowdCanvas();
    const HK = 3, hud = document.createElement('canvas'); hud.className = 'fd-hud'; hud.width = W * HK; hud.height = H * HK;
    if (canvas.parentNode) canvas.parentNode.insertBefore(hud, canvas.nextSibling);
    const h = hud.getContext('2d');
    let cx = 26.65, cd = -6, ch = 2.1, F = 190, init = true;
    const P = (x, d, z) => { const dz = d - cd; if (dz < 0.35) return null; return [W / 2 + (x - cx) * F / dz, HOR + (ch - (z || 0)) * F / dz, F / dz]; };
    function quad(pts, color) {
      // Viereck auf dem Boden, an der Nahebene abgeschnitten
      const near = cd + 0.6, poly = [];
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i], b = pts[(i + 1) % pts.length];
        if (a[1] >= near) poly.push(a);
        if ((a[1] >= near) !== (b[1] >= near)) { const t = (near - a[1]) / (b[1] - a[1]); poly.push([a[0] + (b[0] - a[0]) * t, near]); }
      }
      if (poly.length < 3) return;
      g.fillStyle = color; g.beginPath(); poly.forEach((q, i) => { const s = P(q[0], q[1], 0); i ? g.lineTo(s[0], s[1]) : g.moveTo(s[0], s[1]); }); g.closePath(); g.fill();
    }
    function line(x1, d1, x2, d2, color, wpx) {
      const near = cd + 0.6;
      if (d1 < near && d2 < near) return;
      if (d1 < near) { const t = (near - d1) / (d2 - d1); x1 += (x2 - x1) * t; d1 = near; }
      if (d2 < near) { const t = (near - d2) / (d1 - d2); x2 += (x1 - x2) * t; d2 = near; }
      const a = P(x1, d1, 0), b = P(x2, d2, 0);
      g.strokeStyle = color; g.lineWidth = wpx || 1; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke();
    }
    function draw(sim, fi, ctx) {
      const fr = sim.frames[Math.min(fi, sim.frames.length - 1)], yl = ctx.yl, t = fr.t;
      // Kamera: beim QB bis zum Wurf/Handoff, danach hinter dem Ball
      const qb = fr.P.QB || [26.65, -5];
      const holder = fr.ball.held ? fr.P[fr.ball.held] : null;
      let tx, td, th;
      if (fr.ball.held === 'QB' || (!fr.ball.held && !fr.ball.air && t < 0.4) || fi <= 7) { tx = qb[0]; td = qb[1] - 3.4; th = 3.9; }
      else if (holder) { tx = holder[0]; td = holder[1] - 7; th = 4.4; }
      else { tx = fr.ball.p[0]; td = fr.ball.p[1] - 7.5; th = 4.6; }
      const k = init || fi === 0 ? 1 : 0.14; init = false;
      cx += (tx - cx) * k; cd += (td - cd) * k; ch += (th - ch) * k;
      // Brennweite so, dass die Receiver (vor dem Wurf) ins Bild passen
      let need = 0.7;
      if (th === 3.9) sim.actors.forEach(a => { if (a.side !== 'off' || ['T', 'G', 'C', 'QB'].indexOf(a.lab) >= 0) return; const q = fr.P[a.id], dz = Math.max(4, q[1] - cd); need = Math.max(need, Math.abs(q[0] - cx) / dz); });
      const fT = clamp((W / 2 - 18) / need, 105 - 37 * readZoom(ctx, t, false), 230); F += (fT - F) * k; // beim Pass-Read weiter aufziehen, damit niemand außerhalb steht
      // Himmel + Tribüne
      g.fillStyle = '#0c1024'; g.fillRect(0, 0, W, HOR);
      const sc = ((cx * 6) % 512 + 512) % 512;
      g.drawImage(crowd, sc, 0, W, 58, 0, HOR - 46, W, 46);
      g.fillStyle = '#1b1f3a'; g.fillRect(0, HOR - 4, W, 4);
      // Rasen (Streifen alle 5 Yards)
      g.fillStyle = '#2f6a2b'; g.fillRect(0, HOR, W, H - HOR);
      for (let u = -10; u < 110; u += 5) {
        const d0 = u - yl, d1 = d0 + 5; if (d1 < cd + 0.6 || d0 > cd + 120) continue;
        const end = u < 0 || u >= 100;
        quad([[0, d0], [53.3, d0], [53.3, d1], [0, d1]], end ? (u < 0 ? ctx.offTeam.end : ctx.defTeam.end) : (Math.floor(u / 5) % 2 ? '#357532' : '#2f6a2b'));
      }
      for (let u = 0; u <= 100; u += 5) line(0, u - yl, 53.3, u - yl, 'rgba(255,255,255,.75)', u % 10 === 0 ? 1.5 : 1);
      line(0, -10 - yl, 0, 110 - yl, '#fff', 1.5); line(53.3, -10 - yl, 53.3, 110 - yl, '#fff', 1.5);
      for (let u = 1; u < 100; u++) { if (u % 5 === 0) continue; line(22.6, u - yl, 23.4, u - yl, 'rgba(255,255,255,.55)'); line(29.9, u - yl, 30.7, u - yl, 'rgba(255,255,255,.55)'); }
      line(0, 0, 53.3, 0, '#4f8cff', 2);
      if (ctx.toGo && yl + ctx.toGo < 100) line(0, ctx.toGo, 53.3, ctx.toGo, '#facc15', 2);
      // Routen am Boden
      const ra = routeAlpha(sim, t);
      if (ra > 0 && sim.routes && ctx.routes !== false) {
        g.globalAlpha = ra; g.fillStyle = '#fff';
        sim.routes.forEach(rt => rt.pts.forEach((q, i) => { if (i % 2) return; const s = P(q[0], q[1], 0); if (s && s[0] > -5 && s[0] < W + 5) g.fillRect(Math.round(s[0]) - 1, Math.round(s[1]) - 1, Math.max(1, Math.round(s[2] * 0.25)), Math.max(1, Math.round(s[2] * 0.12))); }));
        g.globalAlpha = 1;
      }
      // Gap-Anzeige: drei Felder auf dem Boden vor der Line, freie Verteidiger darin bekommen einen roten Ring
      const ringIds = Object.assign({}, ctx.rings), gA = gapAlpha(ctx, t), gz = gazeAt(ctx, fr, t);
      if (gz) { g.globalAlpha = 0.3; quad(gz.tri, gz.col); g.globalAlpha = 1; ringIds[gz.id] = gz.col; }
      if (ctx.gaps && ctx.gaps.kind === 'run' && gA > 0.05) ctx.gaps.opts.forEach(o => {
        const col = ctx.gapHint ? GAP_COL(o) : '#ffffff', x0 = o.x - 2.4, x1 = o.x + 2.4;
        g.globalAlpha = 0.28 * gA; quad([[x0, -0.6], [x1, -0.6], [x1, 5.6], [x0, 5.6]], col);
        g.globalAlpha = 0.9 * gA; line(x0, -0.6, x0, 5.6, col); line(x1, -0.6, x1, 5.6, col); line(x0, 5.6, x1, 5.6, col); g.globalAlpha = 1;
        (o.defIds || []).forEach(id => { ringIds[id] = '#ff3b3b'; });
      });
      if (ctx.gaps && gA > 0.05) (ctx.gaps.leads || []).forEach(([b, d]) => { ringIds[d] = '#ffd84d'; const p = P(fr.P[b][0], fr.P[b][1], 0.6), q = P(fr.P[d][0], fr.P[d][1], 0.6); if (p && q) dots(g, p, q); });
      // Spieler (hinten zuerst)
      const prev = sim.frames[Math.max(0, fi - 2)];
      const list = sim.actors.map(a => ({ a, p: fr.P[a.id] })).sort((m, n) => n.p[1] - m.p[1]);
      list.forEach(({ a, p }) => {
        const s = P(p[0], p[1], 0); if (!s || s[2] < 1.2) return;
        if (ringIds[a.id]) { g.strokeStyle = ringIds[a.id]; g.lineWidth = 2; g.beginPath(); g.ellipse(s[0], s[1], s[2] * 1.05, s[2] * 0.34, 0, 0, Math.PI * 2); g.stroke(); }
        const sh = 2.2 * s[2], sw = sh * 14 / 22; if (s[0] < -sw || s[0] > W + sw) return;
        const q = prev.P[a.id], moving = Math.hypot(p[0] - q[0], p[1] - q[1]) > 0.04, frame = moving ? 1 + (Math.floor(fi / 4) % 2) : 0;
        const sp = spriteCanvas(a.side === 'off' ? ctx.offTeam : ctx.defTeam, a.side, frame, p[0] < q[0] - 0.03, fr.ball.held === a.id && fi > 7);
        g.fillStyle = 'rgba(0,0,0,.3)'; g.beginPath(); g.ellipse(s[0], s[1], sw * 0.45, sw * 0.12, 0, 0, Math.PI * 2); g.fill();
        g.drawImage(sp, Math.round(s[0] - sw / 2), Math.round(s[1] - sh), Math.round(sw), Math.round(sh));
      });
      // Ball
      if (!fr.ball.held && fi > 7) {
        const z = 1.4 + (fr.ball.air || 0) * 7, s = P(fr.ball.p[0], fr.ball.p[1], z);
        if (s) { const r = Math.max(1.5, s[2] * 0.25); g.fillStyle = '#8a4a1c'; g.beginPath(); g.ellipse(s[0], s[1], r * 1.4, r, 0, 0, Math.PI * 2); g.fill(); g.fillStyle = '#f4f4f4'; g.fillRect(Math.round(s[0]) - 1, Math.round(s[1]), 2, 1); }
      }
      SO.present();
      // HUD
      h.clearRect(0, 0, hud.width, hud.height);
      const big = SO.small() ? 1.8 : 1; // auf dem Handy größer
      h.font = `${14 * big}px "Press Start 2P", monospace`; h.textBaseline = 'middle';
      const lab = (txt, x, y, bg, col) => { const tw = h.measureText(txt).width; h.fillStyle = bg; h.fillRect(x, y - 13 * big, tw + 16, 26 * big); h.fillStyle = col; h.fillText(txt, x + 8, y + 1); };
      lab(ctx.kids ? 'HIER LANG ANGREIFEN ▲' : 'ANGRIFFSRICHTUNG ▲', 10, 9 + 13 * big, 'rgba(10,14,30,.8)', '#fff');
      const pn = ctx.playName || sim.play;
      if (pn && ra > 0 && ctx.routes !== false) { h.globalAlpha = ra; lab(pn.toUpperCase(), 10, 17 + 39 * big, 'rgba(10,14,30,.85)', '#ffd84d'); h.globalAlpha = 1; }
      if (ra > 0 && sim.routes && ctx.routes !== false && fr.t < sim.tRoutes - 0.75) {
        h.font = `${11 * big}px "Press Start 2P", monospace`; const free = [];
        sim.routes.forEach(rt => { if (!rt.name) return; const e = rt.pts[rt.pts.length - 1], s = P(e[0], e[1], 0); if (!s || s[0] < 0 || s[0] > W) return; const txt = ctx.kids ? (ROUTE_KIDS[rt.name] || rt.name) : rt.name; const tw = h.measureText(txt).width; const x = clamp(s[0] * HK - tw / 2 - 6, 4, hud.width - tw - 16), y = freeY(x, clamp(s[1] * HK - 14, 70 * big, hud.height - 20) - 11 * big, tw + 12, 22 * big, free, 59 * big, hud.height - 4) + 11 * big; h.globalAlpha = ra; h.fillStyle = 'rgba(10,14,30,.8)'; h.fillRect(x, y - 11 * big, tw + 12, 22 * big); h.fillStyle = '#ffe680'; h.fillText(txt, x + 6, y + 1); h.globalAlpha = 1; });
      }
    }
    // Knöpfe für die Gaps schweben über den Köpfen der Line
    const project = (p, ctx, lane) => { const s = (lane ? P(p[0], 4, 4.6) : P(p[0], p[1], 1.0)) || [W / 2, H - 10]; return [s[0] / W, s[1] / H]; };
    return { draw, project, reset: () => { init = true; } };
  }

  // Statische Szene (für Quiz-Bilder): Aufstellung ohne Bewegung
  function staticSim(oKey, dKey, seed) {
    const s = buildSim(oKey, dKey, OPLAYS[oKey].kind === 'run' ? { type: 'run', yards: 3 } : { type: 'inc' }, 25, { seed });
    return Object.assign({}, s, { frames: [s.frames[0]], routes: null, play: null });
  }

  // Skizze (off, defF, paths, dpaths, ball, sack wie im Lernbereich) → Frames für die Renderer. t = 0 ist der Snap
  function sketchSim(dg) {
    const dt = 1 / 30, F = Object.assign({}, FD_OFF[dg.off], dg.defF), specs = Object.assign({}, dg.paths, dg.dpaths), pass = (dg.ball || []).find(b => b[0] === 'pass'), end = dg.sack ? dg.sack.at : pass[2] + pass[3];
    const at = (id, t) => {
      const s = specs[id], p0 = F[id].slice(0, 2); if (!s) return p0;
      if (s.follow) { const q = at(s.follow, Math.max(0, t - (s.lag || 0))); return lerp(p0, [q[0] + s.off[0], q[1] + s.off[1]], clamp(t / 0.6, 0, 1)); }
      const v = s.speed || (F[id][2] === 'LB' ? 5 : SPEED[F[id][2]]); let q = p0, left = t - (s.delay || 0); // Tempo wie in app.js
      for (const w of s.path) { const z = [p0[0] + w[0], p0[1] + w[1]], L = dist(q, z); if (left <= 0) return q; if (left * v < L) return lerp(q, z, left * v / L); left -= L / v + (w[2] || 0); q = z; }
      return q;
    };
    const actors = Object.keys(F).map(id => ({ id, side: FD_OFF[dg.off][id] ? 'off' : 'def', lab: F[id][2], start: F[id].slice(0, 2) })), frames = [];
    for (let t = 0; t <= end + 0.9; t += dt) {
      const P = {}; actors.forEach(a => { P[a.id] = at(a.id, dg.sack ? Math.min(t, end) : t); });
      let ball = { p: P.QB, held: t < 0.22 ? 'C' : 'QB' };
      if (pass && t >= end) ball = { p: P[pass[1]], held: pass[1] };
      else if (pass && t >= pass[2]) { const f = (t - pass[2]) / pass[3]; ball = { p: lerp(at('QB', pass[2]), at(pass[1], end), f), air: Math.sin(f * Math.PI) * 1.2 }; }
      frames.push({ t, P, ball });
    }
    return { actors, frames, dt, end, routes: null, tRoutes: 0, play: null };
  }

  // defense, diagOf, routeName, freeY: auch für die Skizzen im Lernbereich (app.js)
  window.FDSIM = { OPLAYS, DCALLS, buildSim, staticSim, sketchSim, readOptions, defense, diagOf, routeName, freeY, PixelView, TopView, EgoView, extendModel, formOf, FORM_TXT, baseOf, PB };
})();
