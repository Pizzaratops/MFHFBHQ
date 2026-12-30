// ============================================================
//  FIRST DOWN KIDS — Spiel-Logik & Oberfläche (26.11.2026)
// ============================================================
//  Kinder-Version (8–12 J.): einfache Sprache, Maskottchen Bruno,
//  Lesehilfe immer an, kein Zeitdruck, keine Niederlagen (Punkte-Jagd:
//  3 Drives, Sterne nach Punkten), Abzeichen. Nutzt Simulation (sim.js),
//  Modell (model.js, mit freundlicheren Werten) und Viewer (viewer.js).
// ============================================================
(function () {
  'use strict';
  const { OPLAYS, buildSim, staticSim, sketchSim, readOptions, TopView } = window.FDSIM;
  const FM = window.FDMODEL, FV = window.FDVIEW, { scoreRead, bestOf, goodRead, pickW } = FM;
  const $ = s => document.querySelector(s);
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  const rnd = Math.random;
  const AU = n => window.FDAUDIO && window.FDAUDIO.fx(n);
  const app = $('#kApp');

  // ---------- Bruno (Pixel-Dachs, selbst gezeichnet) ----------
  const BRUNO = {
    happy: ['....oo....oo....', '...ogdo..odgo...', '...oggoooogdo...', '..oggwwkkwwggo..', '.ogggwwkkwwgggo.', '.orrrrrrrrrrrro.', '.ogkkwwkkwwkkgo.', '.ogkowwkkwwokgo.', '.ogkkwwkkwwkkgo.', '.oggkwwwwwwkggo.', '..oggwwppwwggo..', '..ogggwoowgggo..', '...oggwwwwggo...', '....ooggggoo....', '......oooo......'],
    wow: ['....oo....oo....', '...ogdo..odgo...', '...oggoooogdo...', '..oggwwkkwwggo..', '.ogggwwkkwwgggo.', '.orrrrrrrrrrrro.', '.ogkkwwkkwwkkgo.', '.ogkowwkkwwokgo.', '.ogkkwwkkwwkkgo.', '.oggkwwwwwwkggo.', '..oggwwppwwggo..', '..ogggwooWgggo..', '...oggwooWggo...', '....ooggggoo....', '......oooo......'],
  };
  const BPAL = { o: '#1a1a1a', g: '#8a8f98', d: '#5b6068', w: '#ffffff', k: '#2b2b2b', p: '#f28fa0', r: '#ff7a1a', W: '#ffffff' };
  const brunoImg = {};
  function brunoSrc(mood) {
    if (brunoImg[mood]) return brunoImg[mood];
    const rows = BRUNO[mood] || BRUNO.happy, cv = document.createElement('canvas'); cv.width = 16; cv.height = 16;
    const g = cv.getContext('2d');
    rows.forEach((r, y) => { for (let x = 0; x < 16; x++) { const c = r[x]; if (c && c !== '.') { g.fillStyle = BPAL[c]; g.fillRect(x, y, 1, 1); } } });
    return (brunoImg[mood] = cv.toDataURL());
  }
  const bruno = (text, mood) => `<div class="k-bruno"><img src="${brunoSrc(mood || 'happy')}" alt="Bruno der Dachs" class="pix"><div class="k-bubble">${text}</div></div>`;

  // ---------- Speicherstand ----------
  const KEY = 'mfhfb:fd-kids';
  let K = null;
  try { K = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(K)); } catch (e) {} };
  const myTeam = () => Object.assign({ name: K.name, emoji: '⭐' }, KIDS_COLORS.find(c => c.key === K.color) || KIDS_COLORS[0]);
  const unlocked = n => { const s = new Set(); for (let i = 0; i < n; i++) KIDS_LEVELS[i].unlock.forEach(k => s.add(k)); return s; };

  // ---------- Auflösung (freundlicher als bei den Großen) ----------
  const ADJ = { run: 0.7, yac: 1, bp: 0.05, sack: -0.02 };
  const KID_INC = {
    pbu: ['INCOMPLETE|Abgewehrt!', 'Ein Verteidiger hat den Ball weggeschlagen.'],
    over: ['INCOMPLETE|Zu weit geworfen!', 'Der Ball flog zu weit. Weite Würfe sind schwer!'],
    drop: ['DROP!|Fallen gelassen!', 'Der Receiver hat ihn fallen lassen. Das passiert sogar den Profis!'],
    miss: ['INCOMPLETE|Knapp daneben!', 'Knapp daneben geworfen.'],
  };
  function resolve(o, d, st, pick) { const r = FM.resolve(o, d, st, pick, ADJ, FM.KIDS); if (r.why) r.label = KID_INC[r.why][0]; return r; }
  const readsOf = (o, d, seed, st) => scoreRead(readOptions(o, d, seed), st, o, d, FM.KIDS);
  const aim = (ro, pick, seed) => Object.assign({ seed }, !ro || !pick ? {} : ro.kind === 'run' ? { lane: pick.x } : { target: pick.id });

  // ---------- Viewer ----------
  let V = null;
  // Englischer Begriff groß, darunter kindgerecht auf Deutsch
  const LABEL = { 'TOUCHDOWN!': 'TOUCHDOWN! 🎉', 'SACK!': 'SACK! 😵|Der QB wurde umgeworfen', 'INCOMPLETE': 'INCOMPLETE|Nicht gefangen', 'INTERCEPTION!': 'INTERCEPTION! 😱|Abgefangen', 'FUMBLE!': 'FUMBLE! 😱|Ball verloren', 'SAFETY!': 'SAFETY! 😵|In der eigenen Endzone gestoppt', 'KEIN RAUMGEWINN': '0 YARDS|Kein Schritt vor' };
  const viewerHTML = () => FV.html({ id: 'kV', names: ['👾 Spiel-Bild', '🎮 Wie der QB', '🗺️ Von oben'], speed: false, fs: 'Groß', fsOff: 'Klein' });
  const makeViewer = () => FV.make($('#kV'), { pace: 0.85, lead: 1.6, label: sim => LABEL[sim.label] || sim.label });
  function kidFeedback(ro, pick, st) {
    if (goodRead(ro, pick)) return ro.kind === 'run' ? 'Richtig! 🎉 Da war die Lücke!' : `Richtig! 🎉 Der hatte Platz${pick.gain >= st.toGo ? ' und war weit genug für die gelbe Linie' : ''}!`;
    if (ro.kind === 'run') return 'Fast! Eine andere Lücke war freier.';
    const best = bestOf(ro);
    if (pick.open >= best.open - 0.05 && pick.depth < best.depth) return 'Der war frei, aber ganz kurz. Weiter vorne war auch einer frei, das bringt mehr!';
    if (pick.open >= best.open - 0.05) return 'Der war frei, aber ganz weit weg. So weite Würfe sind schwer. Näher dran war auch einer frei!';
    return 'Fast! Dein Receiver hatte einen Verteidiger ganz nah bei sich. Ein anderer hatte mehr Platz.';
  }
  // Glück und Pech erklären: Eine gute Wahl klappt nicht immer, eine schlechte manchmal doch
  function kidExtra(ro, pick, sim, callOk) {
    const out = [];
    if (sim.type === 'sack') out.push(`😵 Ein Verteidiger war schneller beim QB. Das heißt <b>Sack</b>.${callOk ? ' Pech gehabt, deine Idee war trotzdem gut!' : ''}`);
    if (sim.type === 'inc' && sim.why) out.push(`🏈 ${KID_INC[sim.why][1]}`);
    if (ro && pick) {
      const ok = goodRead(ro, pick), flop = sim.type === 'inc' || sim.type === 'int' || (ro.kind === 'run' && sim.yards <= 0);
      const top = sim.td || (['inc', 'int', 'fumble'].indexOf(sim.type) < 0 && sim.yards >= 10);
      if (ok && flop) out.push('🎲 <b>Pech gehabt!</b> Deine Wahl war trotzdem richtig. Beim nächsten Mal klappt es öfter!');
      if (!ok && top) out.push('🍀 <b>Glück gehabt!</b> Das klappt nicht oft. Bruno kann dir zeigen, was besser gewesen wäre.');
    }
    return out.map(x => `<p class="c-luck">${x}</p>`).join('');
  }
  const replayBtn = '<button class="k-big k-replay" data-act="kreplay">▶ Bruno, zeig mir die beste Wahl!</button>';
  // Read ohne Zeitdruck; Bruno zeigt auf Wunsch die beste Wahl. then(pick, Bildnummer)
  function snapRead(o, d, ro, st, seed, ctx, then) {
    const pre = buildSim(o, d, OPLAYS[o].kind === 'run' ? { type: 'run', yards: 0 } : { type: 'inc' }, st.yl, { seed }), run = ro.kind === 'run';
    AU('snap'); FV.playing(true); ctx.focus = ro.opts.map(x => x.id);
    V.play(pre, ctx, 0, ro.tDec, fi => V.ask(ro, ctx, pre.frames[fi], {
      hint: run ? 'Wo ist die Lücke?' : 'Wem wirfst du den Ball zu?', tip: '💡 Bruno fragen', time: null,
      button: x => run ? `<span>${x.name}</span><small${x.nDef ? '' : ' class="free"'}>${x.nDef === 0 ? 'frei!' : '●'.repeat(x.nDef)}</small>` : '<span>🏈</span>',
      onTip: b => { const sp = b.querySelector('span'); sp.textContent = run ? '⭐ ' + sp.textContent : '⭐'; },
    }, pick => then(pick, fi)));
  }

  // ---------- Bildschirme ----------
  let R = { s: K ? 'hub' : 'start' };
  function halt() { if (V) V.cancel(); V = null; cancelAnimationFrame(R.demoRaf); }
  function go(s, x) { halt(); R = Object.assign({ s }, x || {}); render(); scrollTo({ top: 0 }); }
  function render() { ({ start, hub, learn, level, drill, game, done, quiz, guard })[R.s](); }

  function start() {
    app.innerHTML = `<section class="k-card k-mid">
      ${bruno('Hallo! Ich bin <b>Bruno</b>, der Football-Dachs! Wie soll dein Team heißen?', 'happy')}
      <input class="c-input k-input" id="kName" maxlength="20" placeholder="z. B. Die Super-Raketen">
      <h4 class="k-h4">Welche Farbe?</h4>
      <div class="c-colors">${KIDS_COLORS.map((c, i) => `<label class="c-color" style="--a:${c.jersey};--b:${c.trim}"><input type="radio" name="kcol" value="${c.key}"${i ? '' : ' checked'}><span></span>${c.name}</label>`).join('')}</div>
      <button class="k-big" data-act="create">Los geht's! 🚀</button></section>`;
  }
  // Angefangenes Spiel merken: Zurück-Knopf oder neu laden kostet nichts (Stand vor dem Snap)
  const keep = () => { if (R.G && R.G.phase !== 'anim') { K.run = JSON.parse(JSON.stringify({ n: R.n, G: Object.assign({}, R.G, { fb: (R.G.fb || '').replace(replayBtn, '') }) })); save(); } };
  function resume() {
    const { n, G } = JSON.parse(JSON.stringify(K.run)); if (window.FDAUDIO) FDAUDIO.start();
    go('game', { n, G }); V.still(staticSim('iz', G.pend ? G.pend.d : 'c2', G.pend ? G.pend.seed : 1), ctxNow()); FV.dock(true);
  }
  function runTile() {
    if (!K.run) return ''; const t = KIDS_TEAMS[KIDS_LEVELS[K.run.n - 1].opp], G = K.run.G;
    return `<button class="k-tile k-run" data-act="kresume"><b>▶ Weiterspielen!</b><span>Dein Spiel gegen ${t.emoji} ${esc(t.name)} läuft noch: Angriff ${G.drive} von 3, ${G.pts} Punkte</span></button>`;
  }
  function hub() {
    const me = myTeam(), badges = KIDS_LEVELS.filter(l => K.levels[l.n] && K.levels[l.n].stars > 0);
    const stars = Object.values(K.levels).reduce((a, x) => a + (x.stars || 0), 0);
    app.innerHTML = `<section class="k-hub">
      <div class="k-team" style="--tc:${me.jersey};--tc2:${me.trim}"><b>${esc(K.name)}</b><span>⭐ ${stars}/15 Sterne · ${badges.map(b => b.badge).join(' ') || 'noch keine Abzeichen'}</span></div>
      ${bruno(stars ? 'Toll gemacht! Was willst du als Nächstes machen?' : 'Was willst du machen? Fang am besten mit „Football in 5 Minuten“ an!', 'happy')}
      ${runTile()}
      <div class="k-tiles">
        <button class="k-tile t1" data-act="learn"><b>📖 Football in 5 Minuten</b><span>Bruno erklärt dir alles</span></button>
        <button class="k-tile t2" data-act="quiz"><b>❔ Quiz</b><span>${KIDS_QUIZ.length} Fragen, wie viel weißt du?</span></button>
        <button class="k-tile t3" data-act="guard"><b>🧱 Beschütze den QB!</b><span>${K.guard === KIDS_GUARD.rounds.length ? 'Geschafft! ✅ Nochmal spielen?' : 'Halte die Blitz-Bienen auf'}</span></button>
      </div>
      <h3 class="k-h3">🏕️ Brunos Trainingslager</h3>
      <div class="k-levels">${KIDS_LEVELS.map(l => { const st = K.levels[l.n], open = l.n <= K.level, t = KIDS_TEAMS[l.opp];
        return `<button class="k-level${open ? '' : ' locked'}${l.n === K.level ? ' cur' : ''}" ${open ? `data-level="${l.n}"` : 'disabled'} style="--oc:${t.jersey}">
          <small>Level ${l.n}</small><b>${esc(l.title)}</b><span>gegen ${t.emoji} ${esc(t.name)}</span>
          <em>${open ? (st ? '★'.repeat(st.stars) + '☆'.repeat(3 - st.stars) + (st.stars ? ' ' + l.badge : '') : 'Spielen ▶') : '🔒'}</em></button>`; }).join('')}</div>
      <details class="c-settings"><summary>⚙️ Für Eltern</summary><p class="g-note">Alles ist erfunden und läuft nur hier im Browser, der Spielstand wird nur auf diesem Gerät gespeichert. Ohne Zeitdruck und ohne Niederlagen. Die Erwachsenen-Version findest du unter <a href="index.html">First Down</a>.</p><button class="fd-btn" data-act="reset">Neu anfangen</button></details></section>`;
  }
  function learn() {
    const i = R.i || 0, c = KIDS_LEARN[i];
    app.innerHTML = `<section class="k-learn">
      <div class="c-crumb"><a href="#" data-act="hub">← Zurück</a> · Football in 5 Minuten · ${i + 1}/${KIDS_LEARN.length}</div>
      <div class="k-progress">${KIDS_LEARN.map((_, k) => `<i class="${k <= i ? 'on' : ''}"></i>`).join('')}</div>
      <div class="c-lgrid"><div>${c.demo || c.prot ? '<canvas class="c-demo" id="kDemo"></canvas><button class="fd-btn" data-act="demo">↺ Nochmal zeigen</button>' : '<canvas class="c-demo" id="kDemo"></canvas>'}</div>
      <div class="k-card"><h2 class="k-title">${c.t}</h2>${bruno(esc(c.x), 'happy')}
        <div class="g-row">${i > 0 ? '<button class="fd-btn" data-act="lprev">← Zurück</button>' : ''}<button class="k-big" data-act="lnext">${i < KIDS_LEARN.length - 1 ? 'Weiter →' : 'Fertig! 🎉'}</button></div></div></div></section>`;
    playDemo(c);
  }
  function playDemo(c) {
    const cv = $('#kDemo'); if (!cv) return;
    const tv = TopView(cv), ctx = { yl: (c.demo && c.demo.yl) || 30, toGo: 10, offTeam: myTeam(), defTeam: KIDS_TEAMS.wuermer, kids: true };
    if (c.prot) { ctx.view = PROT_VIEW; ctx.defTeam = KIDS_TEAMS.bienen; ctx.names = { HB: ['HB hilft!', 'l'] }; return runSim(tv, sketchSim(protCase(c.prot)), ctx, cv, 0, Infinity); }
    if (!c.demo) { tv.draw(staticSim('iz', 'c2'), 0, Object.assign(ctx, { names: c.names })); return; }
    const dm = c.demo, ro = readsOf(dm.o, dm.d, 7, { down: 1, toGo: 10 });
    if (dm.lane && ro && ro.kind === 'run') Object.assign(ctx, { readT: ro.tDec, readRun: true, gaps: ro, gapHint: true });
    const sim = buildSim(dm.o, dm.d, dm.dec, ctx.yl, aim(ro, (dm.target || dm.lane) && ro ? bestOf(ro) : null, 7));
    runSim(tv, sim, ctx, cv, 0, Infinity);
  }
  // Bilder von from bis to abspielen, danach then()
  function runSim(tv, sim, ctx, cv, from, to, then) {
    let fi = from, last = 0, acc = 0; const end = Math.min(to, sim.frames.length - 1); cancelAnimationFrame(R.demoRaf);
    const step = ts => { if (!last) last = ts; acc += Math.min((ts - last) / 1000, 0.25) * 0.8; last = ts; while (acc >= sim.dt && fi < end) { fi++; acc -= sim.dt; } tv.draw(sim, fi, ctx); if (!document.body.contains(cv)) return; if (fi < end) R.demoRaf = requestAnimationFrame(step); else if (then) then(); };
    R.demoRaf = requestAnimationFrame(step);
  }
  // ---------- „Beschütze den QB!“ (Pass Protection) ----------
  // Kurz nach dem Snap bleibt das Bild stehen: Welche Biene hält der HB auf? Danach läuft genau diese Wahl weiter
  const PROT_VIEW = { x: 26.5, d: 0.2, w: 30 }, STOP = 0.7;
  function guard() {
    const D = KIDS_GUARD, n = D.rounds.length, back = '<a href="#" data-act="hub">← Zurück</a> · Beschütze den QB!';
    if (R.gi == null) { R.gi = -D.intro.length; R.gok = 0; }
    if (R.gi < 0) { app.innerHTML = `<section class="k-card k-mid"><div class="c-crumb">${back}</div><h2 class="k-title">Pass Protection (den QB beschützen) 🧱</h2>${bruno(esc(D.intro[R.gi + D.intro.length]), 'happy')}<button class="k-big" data-act="gnext">${R.gi < -1 ? 'Weiter →' : 'Los geht\'s! 🐝'}</button></section>`; return; }
    if (R.gi >= n) {
      const all = R.gok === n; if (R.gok > (K.guard || 0)) { K.guard = R.gok; save(); }
      app.innerHTML = `<section class="k-card k-mid"><h2 class="k-title">${R.gok} von ${n} richtig!</h2>${bruno(all ? 'Der QB sagt Danke! Du bist der beste Beschützer! 🧱' : 'Gut gemacht! Merk dir: Erst schauen, wer frei ist. Kommen zwei, nimm die mit dem kürzesten Weg.', 'wow')}
        <div class="g-row"><button class="k-big" data-act="guard">Nochmal</button><button class="fd-btn" data-act="hub">Zurück</button></div></section>`;
      if (all) { confetti(); AU('win'); } return;
    }
    const q = D.rounds[R.gi];
    app.innerHTML = `<section class="k-learn"><div class="c-crumb">${back} · ${R.gi + 1}/${n} · ${R.gok} richtig</div><div class="c-lgrid"><div><canvas class="c-demo" id="kDemo"></canvas></div><div class="k-card" id="kPanel">${bruno('Schau genau hin … 👀', 'wow')}</div></div></section>`;
    const cv = $('#kDemo'), tv = TopView(cv), sim = sketchSim(protCase(q.k, q.a, STOP)), fi = Math.round(STOP / sim.dt), rings = {};
    protCase(q.k, 'raus').free.forEach(id => { rings[id] = '#ff3b3b'; });
    const ctx = { yl: 30, toGo: 10, offTeam: myTeam(), defTeam: KIDS_TEAMS.bienen, kids: true, view: PROT_VIEW, names: { HB: ['DU', 'l'], QB: ['QB', 'r'] } };
    tv.draw(sim, 0, ctx); AU('snap');
    R.guard = { q, tv, cv, ctx, fi, tip: () => { ctx.rings = rings; tv.draw(sim, fi, ctx); } };
    runSim(tv, sim, ctx, cv, 0, fi, () => {
      Object.assign(ctx.names, { LB2: ['Biene 1'], SS: ['Biene 2'] }); if (q.hint) R.guard.tip(); else tv.draw(sim, fi, ctx);
      $('#kPanel').innerHTML = `${bruno('Welche Biene hältst du auf?' + (q.hint ? ' ' + q.tip : ''), 'happy')}<div class="k-answers">${Object.keys(D.answers).map(a => `<button class="k-ans" data-kg="${a}">${D.answers[a]}</button>`).join('')}</div>${q.hint ? '' : '<button class="fd-btn" data-act="gtip">💡 Bruno fragen</button>'}<div id="kAfter" aria-live="polite"></div>`;
    });
  }
  function guardPick(a) {
    const { q, tv, cv, ctx, fi } = R.guard, ok = a === q.a, dg = protCase(q.k, a, STOP), sim = sketchSim(dg);
    if (ok) R.gok++; ctx.rings = null; ctx.names = { HB: ['DU', 'l'] };
    document.querySelectorAll('[data-kg]').forEach(b => { b.disabled = true; b.classList.toggle('right', b.dataset.kg === q.a); b.classList.toggle('wrong', b.dataset.kg === a && !ok); });
    const t = $('[data-act=gtip]'); if (t) t.remove();
    runSim(tv, sim, ctx, cv, fi, Infinity, () => {
      AU(ok ? 'right' : 'wrong'); if (dg.sack) { ctx.names = { QB: ['SACK! 😵'] }; tv.draw(sim, sim.frames.length - 1, ctx); }
      $('#kAfter').innerHTML = bruno(esc(ok ? q.yes : q.no[a]), ok ? 'wow' : 'happy') + '<button class="k-big" data-act="gnext">Weiter →</button>';
      $('#kAfter').scrollIntoView({ block: 'nearest', behavior: 'smooth' }); // am Handy steht die Antwort sonst unter dem Rand
    });
  }
  function level() {
    const l = KIDS_LEVELS[R.n - 1], i = R.i || 0;
    app.innerHTML = `<section class="k-card k-mid"><div class="c-crumb"><a href="#" data-act="hub">← Zurück</a> · Level ${l.n}: ${esc(l.title)}</div>
      <h2 class="k-title">Level ${l.n}: ${esc(l.title)}</h2>${bruno(esc(l.bruno[i]), i % 2 ? 'wow' : 'happy')}
      <div class="g-row">${i < l.bruno.length - 1 ? '<button class="k-big" data-act="bnext">Weiter →</button>' : '<button class="k-big" data-act="todrill">Zum Training! 💪</button>'}</div></section>`;
  }
  // ---------- Training (3 Reads) ----------
  function drill() {
    const l = KIDS_LEVELS[R.n - 1];
    if (R.di == null) { R.di = 0; R.ok = 0; }
    if (R.di >= l.drills.length) {
      app.innerHTML = `<section class="k-card k-mid">${bruno(`${R.ok} von ${l.drills.length} richtig! ${R.ok >= 2 ? 'Super! 🎉' : 'Gut probiert!'} Jetzt spielst du gegen die ${KIDS_TEAMS[l.opp].emoji} ${esc(KIDS_TEAMS[l.opp].name)}.`, 'wow')}
        <p class="k-note">Du hast 3 Angriffe. Ein Touchdown gibt 6 Punkte, danach kannst du noch 1 oder 2 Extra-Punkte holen. Je mehr Punkte, desto mehr Sterne: 7 Punkte = ★, 14 = ★★, 21 = ★★★.</p>
        <button class="k-big" data-act="togame">Anpfiff! 📣</button></section>`;
      return;
    }
    const dr = l.drills[R.di], st = { yl: 30, down: 1, toGo: 10 }, ctx = { yl: 30, toGo: 10, offTeam: myTeam(), defTeam: KIDS_TEAMS[l.opp], kids: true, playName: kidPlay(dr.o) }, seed = Math.floor(rnd() * 1e9);
    app.innerHTML = `<section class="c-play"><div class="c-crumb"><a href="#" data-act="hub">← Zurück</a> · Level ${l.n} · Training ${R.di + 1}/3</div>
      <div class="g-grid c-grid"><div>${viewerHTML()}</div><div class="k-card" id="kPanel">${bruno(OPLAYS[dr.o].kind === 'run' ? 'Run (laufen)! Nach dem Snap (dem Start) bleibt das Bild stehen. Tipp auf die Lücke mit den wenigsten roten Kreisen. Rot = freier Verteidiger!' : 'Pass (werfen)! Nach dem Snap (dem Start) bleibt das Bild stehen. Such den Receiver mit viel Platz, am besten einen, der schon weit vorne ist!', 'happy')}<button class="k-big" data-act="ksnap">🏈 Start!</button></div></div></section>`;
    V = makeViewer();
    const ro = readsOf(dr.o, dr.d, seed, st);
    V.still(staticSim(dr.o, dr.d, seed), ctx);
    R.replay = null;
    R.snap = () => {
      $('#kPanel').innerHTML = bruno('Schau genau hin … 👀', 'wow');
      snapRead(dr.o, dr.d, ro, st, seed, ctx, (pick, fi) => {
        const ok = goodRead(ro, pick);
        if (ok) R.ok++;
        AU(ok ? 'right' : 'wrong');
        const fin = buildSim(dr.o, dr.d, resolve(dr.o, dr.d, st, pick), 30, aim(ro, pick, seed));
        R.replay = ok ? null : { o: dr.o, d: dr.d, ro, st, seed, ctx };
        V.play(fin, ctx, fi, null, () => {
          FV.playing(false);
          $('#kPanel').innerHTML = bruno(kidFeedback(ro, pick, st), ok ? 'wow' : 'happy') + kidExtra(ro, pick, fin) + (ok ? '' : replayBtn) + '<button class="k-big" data-act="dnext">Weiter →</button>';
        });
      });
    };
  }
  // ---------- Punkte-Jagd ----------
  function newGame() { R.G = { drive: 0, pts: 0, st: null, log: [], phase: 'call', sub: null, good: 0, tot: 0 }; nextDrive(); }
  function nextDrive() {
    const G = R.G; G.drive++;
    if (G.drive > 3) return go('done', { n: R.n, G });
    G.st = { yl: 25, down: 1, toGo: 10 }; G.phase = 'call'; G.pend = null; G.fb = '';
    if (V) game();
  }
  function game() {
    const l = KIDS_LEVELS[R.n - 1], G = R.G, opp = KIDS_TEAMS[l.opp];
    if (!document.querySelector('#kV')) {
      app.innerHTML = `<section class="c-play"><div class="c-crumb"><a href="#" data-act="hub">← Zurück</a> · Level ${l.n} · Spiel</div>
        <div class="g-score c-score k-score" id="kScore"></div>
        <div class="g-grid c-grid"><div>${viewerHTML()}</div><div class="k-card" id="kPanel"></div></div></section>`;
      V = makeViewer();
    }
    const st = G.st;
    $('#kScore').innerHTML = `<div class="sb-team you" style="--tc:${myTeam().jersey}"><span>⭐ ${esc(K.name)}</span><b>${G.pts}</b></div><div class="sb-team" style="--tc:${opp.jersey}"><span>${opp.emoji} ${esc(opp.name)}</span><b>🛡️</b></div>
      <div class="sb-mid">${G.phase === 'end' ? 'ENDE' : `<span>${st.down}. VERSUCH<i class="sep"> · </i>NOCH ${st.toGo}</span><small>ANGRIFF ${G.drive}/3<i class="sep"> · </i>ZIEL ${100 - st.yl} YARDS</small>`}</div>`;
    panel(); keep();
  }
  const kidPlay = o => { for (const k in KIDS_CALLS) if (KIDS_CALLS[k].sub[o]) return KIDS_CALLS[k].label.replace(/^\S+\s/, '') + ': ' + KIDS_CALLS[k].sub[o].split(':')[0]; return OPLAYS[o].name; };
  const ctxNow = o => ({ yl: R.G.st.yl, toGo: R.G.st.toGo, offTeam: myTeam(), defTeam: KIDS_TEAMS[KIDS_LEVELS[R.n - 1].opp], kids: true, playName: o ? kidPlay(o) : null });
  function panel() { fillPanel(); const p = $('#kPanel'); if (p) p.classList.toggle('sub', !!R.G.sub); FV.dock(); }
  function fillPanel() {
    const G = R.G, p = $('#kPanel'), l = KIDS_LEVELS[R.n - 1];
    if (G.phase === 'pat') { p.innerHTML = `${G.fb}${bruno('TOUCHDOWN! 🎉 Das sind 6 Punkte! Jetzt darfst du noch mal: Extra Point (kicken) oder 2-Point Conversion (noch mal von ganz nah)?', 'wow')}<div class="g-cats k-cats"><button class="g-cat k-cat" data-kpat="kick"><b>🦶 Extra Point (Kick)</b><span>1 Punkt · klappt fast immer</span></button><button class="g-cat k-cat" data-kpat="two"><b>💪 2-Point Conversion (noch mal von der 2)</b><span>2 Punkte · klappt ungefähr jedes zweite Mal</span></button></div>`; return; }
    if (G.phase === 'over') { p.innerHTML = `${G.fb}${bruno(G.overMsg, 'wow')}<button class="k-big" data-act="knextdrive">${G.drive < 3 ? 'Nächster Angriff →' : 'Zum Ergebnis 🏆'}</button>`; return; }
    if (G.phase === 'anim') { p.innerHTML = bruno('Los geht\'s! 🏈', 'wow'); return; }
    if (!G.pend) {
      const opp = KIDS_TEAMS[l.opp], d = pickW(opp.def);
      G.pend = { d, seed: Math.floor(rnd() * 1e9) };
      V.still(staticSim('iz', d, G.pend.seed), ctxNow());
      FM.warm([...unlocked(R.n)].filter(o => OPLAYS[o]), [d]);
    }
    const L = KIDS_LOOKS[G.pend.d], un = unlocked(R.n);
    const kinds = Object.keys(KIDS_CALLS).filter(k => Object.keys(KIDS_CALLS[k].sub).some(o => un.has(o)));
    const head = `${G.fb}<div class="g-look k-look"><small>Du siehst</small><b>${L.t}</b>${G.tip ? `<em>💡 ${L.tip}</em>` : '<button class="g-tipbtn" data-act="ktip">💡 Bruno fragen</button>'}</div>`;
    let body;
    if (!G.sub) body = `<p class="g-q">Was machst du?</p><div class="g-cats k-cats">${kinds.map(k => { const subs = Object.keys(KIDS_CALLS[k].sub).filter(o => un.has(o)); return `<button class="g-cat k-cat" ${subs.length === 1 ? `data-ko="${subs[0]}"` : `data-ksub="${k}"`}><b>${KIDS_CALLS[k].label}</b>${subs.length === 1 ? `<span>${KIDS_CALLS[k].sub[subs[0]]}</span>` : ''}</button>`; }).join('')}</div>`;
    else body = `<p class="g-q">Wie genau? <button class="g-back" data-act="kback">← zurück</button></p><div class="g-cats k-cats">${Object.keys(KIDS_CALLS[G.sub].sub).filter(o => un.has(o)).map(o => `<button class="g-cat k-cat" data-ko="${o}"><b>${KIDS_CALLS[G.sub].sub[o]}</b></button>`).join('')}</div>`;
    p.innerHTML = head + body;
  }
  function play(o) {
    const G = R.G, st = G.st, d = G.pend.d, seed = G.pend.seed, ctx = ctxNow(o);
    V.cancel(); G.phase = 'anim'; panel();
    const show = (dec, ro, pick, from) => { FV.playing(true); const s = buildSim(o, d, dec, st.yl, aim(ro, pick, seed)); V.play(s, ctx, from, null, () => apply(o, d, s, ro, pick)); };
    if (FM.sackRoll(o, d, ADJ)) { AU('snap'); show({ type: 'sack' }, null, null, 0); return; }
    const ro = readsOf(o, d, seed, st);
    if (!ro) { AU('snap'); show(resolve(o, d, st, null), null, null, 0); return; }
    snapRead(o, d, ro, st, seed, ctx, (pick, fi) => show(resolve(o, d, st, pick), ro, pick, fi));
  }
  // Warum passte der Call? Grund, dazu wie weit es noch war und was besser gewesen wäre
  const kidName = o => { for (const k in KIDS_CALLS) if (KIDS_CALLS[k].sub[o]) return KIDS_CALLS[k].sub[o].replace(/: (.*)/, ' ($1)'); return OPLAYS[o].name; };
  function callText(j, o, d, st) {
    let t = KIDS_WHY[d][OPLAYS[o].kind === 'run' ? 'run' : o];
    if (!j.ok && j.fits) t += st.toGo >= 5 ? ` Aber du brauchtest noch ${st.toGo} Yards, das ist so ganz schön weit.` : ' Aber für so ein kleines Stück gibt es etwas Sichereres.';
    if (j.ok && !j.fits) t += st.toGo <= 3 ? ' Für so ein kleines Stück war es trotzdem okay!' : ' Aber du brauchtest viele Yards, da war es okay!';
    if (!j.ok && j.best.length) t += ` <b>Besser:</b> ${kidName(j.best[0])}!`;
    return t;
  }
  function apply(o, d, sim, ro, pick) {
    const G = R.G, st = G.st, before = Object.assign({}, st); let end = null;
    const j = FM.judge([...unlocked(R.n)].filter(k => OPLAYS[k]), o, d, st);
    G.tot++; if (j.ok) G.good++;
    let fb = `${j.ok ? '✅' : '🤔'} ${callText(j, o, d, st)}`;
    R.replay = null;
    if (ro && pick) {
      const ok = goodRead(ro, pick); G.tot++; if (ok) G.good++; fb += `<br>${ok ? '✅' : '🤔'} ${kidFeedback(ro, pick, st)}`;
      if (!ok) R.replay = { o, d, ro, st: before, seed: G.pend.seed, ctx: ctxNow(o) };
    }
    const extra = kidExtra(ro, pick, sim, j.ok);
    FV.playing(false);
    if (sim.turnover) end = 'Oh nein, der Ball ist weg! Nicht schlimm, nächster Angriff!';
    else if (sim.safety) end = 'Safety! Das heißt: in der eigenen Endzone gestoppt. Das passiert ganz selten! Nächster Angriff!';
    else if (sim.td) { G.pts += 6; end = 'pat'; }
    else {
      const y = sim.type === 'inc' ? 0 : sim.yards;
      st.yl = Math.max(1, st.yl + y);
      if (y >= st.toGo) { st.down = 1; st.toGo = Math.min(10, 100 - st.yl); fb += '<br>🎯 <b>First Down! Geschafft, 4 neue Versuche!</b>'; setTimeout(() => AU('firstdown'), 200); }
      else { st.down++; st.toGo -= y; if (st.down > 4) end = 'Die 4 Versuche sind vorbei. Nächster Angriff!'; }
    }
    G.fb = `<div class="c-fb">${fb}${extra}${R.replay ? replayBtn : ''}</div>`; G.pend = null; G.sub = null; G.tip = false;
    if (end === 'pat') G.phase = 'pat'; else if (end) { G.phase = 'over'; G.overMsg = end; } else G.phase = 'call';
    game();
  }
  function done() {
    const l = KIDS_LEVELS[R.n - 1], G = R.G, stars = G.pts >= 21 ? 3 : G.pts >= 14 ? 2 : G.pts >= 7 ? 1 : 0;
    const prev = K.levels[l.n] ? K.levels[l.n].stars : 0;
    K.levels[l.n] = { stars: Math.max(prev, stars) }; K.run = null;
    if (l.n === K.level && l.n < KIDS_LEVELS.length) K.level = l.n + 1;
    save();
    AU(stars ? 'win' : 'whistle');
    app.innerHTML = `<section class="k-card k-mid k-done">
      <div class="k-stars">${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}</div>
      <h2 class="k-title">${G.pts} Punkte!</h2>
      ${stars ? `<div class="k-badge">${l.badge}<span>Abzeichen: <b>${l.badgeName}</b></span></div>` : ''}
      ${bruno(stars ? `Wahnsinn, ${stars === 3 ? 'drei Sterne! Du bist ein echter Profi!' : 'super gespielt! Schaffst du beim nächsten Mal noch mehr?'}` : 'Gut gekämpft! Probier es gleich nochmal, beim zweiten Mal klappt es oft besser.', 'wow')}
      <p class="k-note">Gute Entscheidungen: ${G.tot ? Math.round(G.good / G.tot * 100) : 0} %</p>
      <div class="g-row"><button class="k-big" data-act="hub">Zum Trainingslager →</button><button class="fd-btn" data-level="${l.n}">Nochmal spielen</button></div></section>`;
    if (stars) confetti();
  }
  function confetti() {
    const box = document.createElement('div'); box.className = 'k-confetti';
    for (let i = 0; i < 60; i++) { const s = document.createElement('i'); s.style.left = rnd() * 100 + '%'; s.style.background = ['#ffd60a', '#ff6fb5', '#4cc9f0', '#80ed99', '#ff7a1a'][i % 5]; s.style.animationDelay = rnd() * 0.8 + 's'; s.style.animationDuration = 1.8 + rnd() * 1.2 + 's'; box.appendChild(s); }
    document.body.appendChild(box); setTimeout(() => box.remove(), 3500);
  }
  // ---------- Quiz ----------
  function quiz() {
    if (R.qi == null) { R.qi = 0; R.qok = 0; R.order = KIDS_QUIZ.map((_, i) => i).sort(() => rnd() - 0.5); }
    if (R.qi >= KIDS_QUIZ.length) {
      app.innerHTML = `<section class="k-card k-mid"><h2 class="k-title">${R.qok} von ${KIDS_QUIZ.length} richtig!</h2>${bruno(R.qok >= 8 ? 'Du bist ein Football-Genie! 🧠🏈' : R.qok >= 5 ? 'Richtig gut! 👍' : 'Schau dir „Football in 5 Minuten“ an, dann klappt es noch besser!', 'wow')}
        <div class="g-row"><button class="k-big" data-act="quiz">Nochmal</button><button class="fd-btn" data-act="hub">Zurück</button></div></section>`;
      if (R.qok >= 8) confetti();
      return;
    }
    const q = KIDS_QUIZ[R.order[R.qi]];
    app.innerHTML = `<section class="k-card k-mid"><div class="c-crumb"><a href="#" data-act="hub">← Zurück</a> · Quiz ${R.qi + 1}/${KIDS_QUIZ.length} · ${R.qok} richtig</div>
      <h2 class="k-title k-q">${esc(q.q)}</h2><div class="k-answers">${q.o.map((o, i) => `<button class="k-ans" data-ka="${i}">${esc(o)}</button>`).join('')}</div><div id="kAfter"></div></section>`;
  }

  // ---------- Klicks ----------
  let resetArmed = 0;
  document.addEventListener('click', e => {
    const t = e.target.closest('button, a'); if (!t) return;
    const a = t.dataset.act; if (t.tagName === 'A' && a) e.preventDefault();
    if (a === 'create') { K = { name: ($('#kName').value || '').trim() || 'Die Super-Raketen', color: (document.querySelector('input[name=kcol]:checked') || {}).value || 'rot', level: 1, levels: {} }; save(); if (window.FDAUDIO) FDAUDIO.start(); go('hub'); }
    else if (a === 'hub') go('hub');
    else if (a === 'kresume' && K.run) resume();
    else if (a === 'learn') { if (window.FDAUDIO) FDAUDIO.start(); go('learn', { i: 0 }); }
    else if (a === 'lnext') { if (R.i < KIDS_LEARN.length - 1) { R.i++; learn(); scrollTo({ top: 0 }); } else { confetti(); AU('win'); go('hub'); } }
    else if (a === 'lprev') { R.i--; learn(); }
    else if (a === 'demo') playDemo(KIDS_LEARN[R.i]);
    else if (t.dataset.level) { if (window.FDAUDIO) FDAUDIO.start(); go('level', { n: +t.dataset.level, i: 0 }); }
    else if (a === 'bnext') { R.i++; level(); }
    else if (a === 'todrill') go('drill', { n: R.n });
    else if (a === 'ksnap' && R.snap) { t.disabled = true; R.snap(); }
    else if (t.dataset.kpat && R.G && R.G.phase === 'pat') { const G = R.G, two = t.dataset.kpat === 'two', ok = rnd() < (two ? 0.5 : 0.95); if (ok) G.pts += two ? 2 : 1; AU(ok ? 'right' : 'wrong'); V.cancel(); G.fb = ''; R.replay = null; G.phase = 'over'; G.overMsg = two ? (ok ? 'Geschafft! 2 Extra-Punkte! 🎉' : 'Knapp nicht geschafft. Die 6 Punkte vom Touchdown hast du trotzdem!') : (ok ? 'Der Kick ist drin! 1 Extra-Punkt! 🦶' : 'Oh, daneben! Die 6 Punkte vom Touchdown hast du trotzdem.'); game(); }
    else if (a === 'dnext') { R.di++; halt(); drill(); scrollTo({ top: 0 }); }
    else if (a === 'kreplay' && R.replay && V && !V.replaying && !(R.G && R.G.phase === 'anim')) {
      const rp = R.replay, b = bestOf(rp.ro);
      V.replay(Object.assign({ hint: `⭐ Bruno zeigt's: ${rp.ro.kind === 'run' ? 'Lücke ' + b.name : 'Schau, wohin der Ball fliegt!'}`, onEnd: () => { const G = R.G; if (G && G.phase === 'call' && G.pend) V.still(staticSim('iz', G.pend.d, G.pend.seed), ctxNow()); } }, rp));
    }
    else if (a === 'togame') { halt(); R = { s: 'game', n: R.n }; newGame(); game(); scrollTo({ top: 0 }); }
    else if (a === 'knextdrive') { V.cancel(); nextDrive(); }
    else if (t.dataset.ksub) { R.G.sub = t.dataset.ksub; AU('click'); panel(); }
    else if (a === 'kback') { R.G.sub = null; panel(); }
    else if (a === 'ktip') { R.G.tip = true; panel(); }
    else if (t.dataset.ko && R.G && R.G.phase === 'call') play(t.dataset.ko);
    else if (a === 'quiz') { if (window.FDAUDIO) FDAUDIO.start(); go('quiz', { qi: null }); }
    else if (t.dataset.ka != null) {
      const q = KIDS_QUIZ[R.order[R.qi]], i = +t.dataset.ka, ok = i === q.a;
      if (ok) R.qok++; AU(ok ? 'right' : 'wrong');
      document.querySelectorAll('.k-ans').forEach((b, k) => { b.disabled = true; b.classList.toggle('right', k === q.a); b.classList.toggle('wrong', k === i && !ok); });
      $('#kAfter').innerHTML = bruno((ok ? 'Richtig! 🎉 ' : 'Nicht ganz! ') + esc(q.why), ok ? 'wow' : 'happy') + '<button class="k-big" data-act="qnext">Weiter →</button>';
    }
    else if (a === 'guard') { if (window.FDAUDIO) FDAUDIO.start(); go('guard'); }
    else if (a === 'gnext') { R.gi++; cancelAnimationFrame(R.demoRaf); guard(); scrollTo({ top: 0 }); }
    else if (a === 'gtip') { R.guard.tip(); t.outerHTML = `<p class="k-note">💡 ${esc(R.guard.q.tip)}</p>`; }
    else if (t.dataset.kg) guardPick(t.dataset.kg);
    else if (a === 'qnext') { R.qi++; quiz(); }
    else if (a === 'reset') { const now = Date.now(); if (now - resetArmed < 4000) { K = null; try { localStorage.removeItem(KEY); } catch (er) {} go('start'); } else { resetArmed = now; t.textContent = 'Sicher? Nochmal klicken'; } }
  });

  render();
  window.__fdkids = { get K() { return K; }, get R() { return R; } };
})();
