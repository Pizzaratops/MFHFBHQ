// ============================================================
//  FIRST DOWN — „Spieler antippen“: Wer ist das, was ist sein Job, was macht er gerade?
// ============================================================
//  Nur Texte und Abstände, kein DOM. app.js ruft die Funktionen mit einer Szene auf:
//    title(p, sc)  → { name, where }
//    job(p, sc)    → Satz mit {Glossar}-Begriffen (Aufgabe in diesem Spielzug)
//    now(p, t, sc) → { text, rel } oder null (rel = Spieler, um den es gerade geht)
//    zoneOf(p, sc) → Index der Zone in sc.zones oder −1
//  sc.info: { kind: 'pass'|'run'|'', o: Play, cover: Coverage, target, tThrow, tCatch, carrier, tHand,
//             tEnd, result, sack, sacker, picker, fake, form, key }
//  Selbsttest: node sports/nfl/scripts/check-first-down.js (jeder Spieler auf jeder Seite hat einen Text)
// ============================================================
(function () {
  'use strict';
  const MID = 26.65, OL = ['T', 'G', 'C'];
  const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  const num = v => v.toFixed(1).replace('.', ',');
  const yds = v => Math.round(v) === 1 ? '1 Yard' : Math.round(v) + ' Yards';
  const NOUN = { QB: 'QB', HB: 'HB', FB: 'FB', TE: 'TE', WR: 'Receiver', T: 'Tackle', G: 'Guard', C: 'Center', DE: 'DE', DT: 'DT', LB: 'Linebacker', CB: 'Cornerback', NB: 'Nickelback', S: 'Safety' };
  const FULL = { QB: 'Quarterback', HB: 'Halfback', FB: 'Fullback', TE: 'Tight End', WR: 'Wide Receiver', DE: 'Defensive End', DT: 'Defensive Tackle', LB: 'Linebacker', CB: 'Cornerback', NB: 'Nickelback', S: 'Safety', LT: 'Left Tackle', LG: 'Left Guard', C: 'Center', RG: 'Right Guard', RT: 'Right Tackle' };
  const at = p => p.set || p.start; // Platz beim Snap
  const lr = x => x < MID - 1.5 ? 'links' : x > MID + 1.5 ? 'rechts' : 'in der Mitte';

  function title(p, sc) {
    const x = at(p)[0], d = at(p)[1];
    let name = FULL[p.id] || FULL[p.lab] || p.lab, where = '';
    if (p.id === 'H') name = 'Zweiter Running Back';
    if (p.lab === 'WR') {
      const mates = sc.players.filter(q => q.side === 'off' && q.lab === 'WR' && (q.start[0] < MID) === (x < MID));
      const outer = mates.reduce((m, q) => Math.abs(q.start[0] - MID) > Math.abs(m.start[0] - MID) ? q : m);
      where = (mates.length === 3 && Math.max(...mates.map(q => q.start[0])) - Math.min(...mates.map(q => q.start[0])) < 6 ? 'im Bunch ' : outer === p ? 'außen ' : 'im Slot ') + lr(x);
    } else if (p.lab === 'S') where = d >= 10 ? 'tief ' + lr(x) : 'vorne ' + lr(x);
    else if (p.lab === 'NB') where = (Math.abs(x - MID) > 9 ? 'im Slot ' : 'an der Line ') + lr(x);
    else if (['TE', 'DE', 'DT', 'LB', 'CB'].indexOf(p.lab) >= 0) where = lr(x);
    return { name, where };
  }
  // „den Receiver im Slot links“, „den HB“
  function who(q, sc) { const w = q.lab === 'WR' || q.lab === 'TE' ? title(q, sc).where : ''; return NOUN[q.lab] + (w ? ' ' + w : ''); }

  // ---------- Allgemein: Was macht diese Position? (für Bilder ohne Bewegung) ----------
  const POS = {
    QB: 'Bekommt bei jedem {Snap} den Ball. Er gibt ihn ab oder wirft.',
    HB: 'Läuft mit dem Ball, blockt für den {QB} oder fängt kurze Pässe.',
    FB: '{Lead Blocker} für den {HB}. Den Ball bekommt er selten.',
    TE: 'Kann beides: blocken wie ein Lineman und fangen wie ein Receiver.',
    WR: 'Läuft {Route|Routen} und fängt Pässe. Bei einem Run blockt er kurz mit.',
    T: 'Außen an der {Offensive Line}. Er hält die schnellen {DE|Defensive Ends} auf.',
    G: 'Innen an der {Offensive Line}. Er blockt die schweren {DT|Defensive Tackles}, manchmal macht er einen {Pull}.',
    C: 'Gibt den {Snap} und blockt danach mit. Oft sagt er vorher an, wer wen nimmt.',
    DE: 'Außen an der Line. Er jagt den {QB} und lässt keinen Run außen vorbei.',
    DT: 'Innen an der Line. Er stopft die Mitte zu und drückt auf den {QB}.',
    LB: 'Zweite Reihe. Er stoppt Runs, deckt kurze Pässe oder kommt beim {Blitz} mit.',
    CB: 'Deckt außen die schnellsten Receiver.',
    NB: 'Kommt gegen drei Receiver ins Spiel und deckt meistens den {Slot}.',
    S: 'Die letzte Reihe. Er verhindert den langen Pass und hilft gegen den Run.',
  };

  // ---------- Offense ----------
  const SEC = { 2: 'einer Sekunde', 3: 'anderthalb Sekunden', 4: 'zwei Sekunden', 5: 'zweieinhalb Sekunden', 6: 'drei Sekunden' }; // halbe Sekunden
  const ROUTES = {
    SLANT: 'einen {Slant}: zwei, drei Schritte geradeaus, dann schräg nach innen',
    HITCH: 'einen {Hitch}: kurz geradeaus, abstoppen, zum QB umdrehen',
    OUT: 'eine {Out}-Route: geradeaus, dann scharf nach außen',
    IN: 'eine In-Route: geradeaus, dann quer nach innen',
    DIG: 'einen {Dig}: gut zehn Yards geradeaus, dann quer nach innen',
    DRAG: 'einen Drag: flach quer durch die Mitte',
    CROSSER: 'einen {Crosser}: quer über das ganze Feld',
    POST: 'einen {Post}: tief, dann schräg nach innen',
    CORNER: 'eine {Corner}-Route: gut acht Yards geradeaus, dann schräg nach außen',
    GO: 'eine {Go}-Route: so schnell wie möglich geradeaus in die Tiefe',
    SEAM: 'eine {Seam}: geradeaus in die Lücke zwischen zwei Verteidigern',
    COMEBACK: 'ein Comeback: tief antreten, abstoppen, zurück Richtung QB',
    FLAT: 'in die {Flat}: sofort kurz nach außen',
  };
  // Welche Rolle spielt die Route im Konzept?
  const ROLE = {
    quick: { X: 'Oft die erste Wahl.', SL: 'Er zieht den {NB|Nickelback} nach außen und macht innen Platz.', TE: 'Der kurze Ausweg auf der anderen Seite.', Z: 'Der Ausweg, wenn links alles zu ist.' },
    stick: { TE: 'Die erste Wahl, wenn der {NB|Nickelback} nach außen geht.', SL: 'Die Antwort, wenn der {NB|Nickelback} innen bleibt.', Z: 'Er nimmt seinen {CB} mit in die Tiefe und macht so Platz.', X: 'Der Ausweg auf der anderen Seite.' },
    mesh: { TE: 'Er kreuzt sich eng mit dem anderen {Crosser}, damit die Verteidiger sich im Weg stehen.', SL2: 'Er kreuzt sich eng mit dem {TE}, damit die Verteidiger sich im Weg stehen.', Z: 'Er zieht einen Verteidiger nach hinten.', SL: 'Er zieht einen Verteidiger nach außen.' },
    smash: { X: 'Er lockt den {CB} nach vorne.', Z: 'Er lockt den {CB} nach vorne.', SL: 'Er läuft in die Lücke hinter dem {CB}.', TE: 'Er läuft in die Lücke hinter dem {CB}.' },
    flood: { Z: 'Die obere Etage: Er nimmt den {CB} mit nach hinten.', SL: 'Die mittlere Etage und das Hauptziel.', TE: 'Die untere Etage: Er lockt den {NB|Nickelback} nach vorne.', X: 'Der Ausweg auf der anderen Seite.' },
    verts: { X: 'Er hält den {CB} außen fest.', Z: 'Er hält den {CB} außen fest.', SL: 'Er zwingt den {S|Safety} zur Entscheidung.', TE: 'Er zwingt den {S|Safety} zur Entscheidung.' },
    mid: { X: 'Das Hauptziel, hinter den {LB|Linebackern} und vor den {S|Safeties}.', SL: 'Er zieht einen Verteidiger nach hinten.', TE: 'Er beschäftigt den {LB} vor dem {Dig}.', Z: 'Der Ausweg auf der anderen Seite.' },
    deep: { Z: 'Das Hauptziel, über den {S|Safety} hinweg.', X: 'Er nimmt seinen {CB} mit in die Tiefe.', SL: 'Der Ausweg, wenn der {S|Safety} tief bleibt.' },
    pa: { Z: 'Das Hauptziel, hinter den {LB|Linebackern}.', X: 'Er zieht seinen {CB} mit nach hinten.', SL: 'Er zieht einen Verteidiger nach hinten.' },
    pa13: { X: 'Das Ziel, wenn der {S|Safety} nach vorne kommt.', TE3: 'Das Ziel, wenn der {S|Safety} tief bleibt.' },
    screen: { X: 'Er lockt seinen Verteidiger weit weg.', SL: 'Er lockt seinen Verteidiger weit weg.', Z: 'Er lockt seinen Verteidiger weit weg.', TE: 'Er lockt seinen Verteidiger weit weg.' },
  };
  function offJob(p, sc, I) {
    const s = p.spec, o = I.o, end = s && s.path && s.path.length ? s.path[s.path.length - 1] : [0, 0];
    if (OL.indexOf(p.lab) >= 0) {
      const pull = s && Math.abs(end[0]) > 4, snap = p.lab === 'C' ? 'Gibt den {Snap}. Danach: ' : '', low = t => snap ? snap + t.charAt(0).toLowerCase() + t.slice(1) : t;
      if (!s || !I.kind) return POS[p.lab];
      if (o === 'screen' && (pull || end[1] > 1)) return low('Blockt nur kurz, läuft dann zur Seite und baut die Wand vor dem {HB}.');
      if (I.kind === 'pass') {
        if (I.fake) return low('Blockt erst wie bei einem Run, damit der Fake echt aussieht. Dann schützt er den {QB}.');
        return low('Hält die {Pass Rusher} vom {QB} fern.') + (p.id === 'LT' ? ' Er deckt die Seite ab, der ein rechtshändiger QB den Rücken zudreht.' : '');
      }
      if (pull) return low('{Pull}: Er läuft hinter der Line auf die andere Seite und blockt dort vorneweg.');
      if (o === 'draw') return low('Weicht erst zurück wie bei einem Pass. Dann schiebt er seinen Mann aus der Mitte.');
      if (o === 'power') return low(p.id === 'LT' ? 'Hält die Seite zu, die der Guard verlässt.' : 'Drückt seinen Mann nach innen und macht so außen die {Gap} auf.');
      if (o === 'iso') return low('Blockt den Mann vor sich, damit eine {Gap} aufgeht.');
      return low('{Zone-Block}: Alle schieben gemeinsam nach rechts. Er nimmt, wer ihm in den Weg kommt.');
    }
    if (p.lab === 'QB') {
      if (I.kind === 'run') return o === 'toss20' ? 'Wirft den Ball kurz zur Seite zum {HB} ({Toss}).' : o === 'draw' ? 'Geht zurück wie bei einem Pass und gibt den Ball dann doch dem {HB}.' : 'Übergibt den Ball an den {HB} ({Handoff}).';
      if (I.kind !== 'pass') return POS.QB;
      const half = I.tThrow ? Math.round((I.tThrow - sc.snap - (I.hold || 0)) * 2) : 0, sec = SEC[half] ? ` nach rund ${SEC[half]}` : '';
      return (I.fake ? 'Zeigt den {Handoff} nur, zieht den Ball zurück und wirft' : 'Geht zurück ({Dropback}) und wirft') + sec + '.' + (I.key ? ` Vorher schaut er auf seinen {Key}, ${I.key}.` : '');
    }
    if (!s || !I.kind) return POS[p.lab];
    if (p.lab === 'HB' || p.lab === 'FB') {
      if (I.kind === 'run') return p.id === I.carrier ? 'Bekommt den Ball und läuft dem RUN-Pfeil nach.' + (o === 'draw' ? ' Vorher wartet er eine Sekunde.' : '') : '{Lead Blocker}: Er läuft vorneweg und räumt den ersten freien Verteidiger weg.';
      if (p.route === 'RUN-FAKE' || I.fake && p.lab === 'HB') return 'Läuft, als hätte er den Ball, und lockt so die {LB|Linebacker} nach vorne.';
      if (o === 'screen') return 'Blockt kurz, dreht sich raus und fängt hinter seiner Wand. Dann läuft er.';
      if (s.block) return 'Bleibt beim {QB} und blockt, wer durchkommt. Bei einem {Blitz} ist er die letzte Rettung.';
    }
    if (s.block) return p.lab === 'WR' ? 'Blockt seinen Verteidiger, damit der Run außen Platz hat.' : I.kind === 'run' ? 'Blockt mit wie ein sechster Lineman.' : I.fake ? 'Blockt wie bei einem Run, damit der Fake echt aussieht.' : 'Bleibt zum Blocken, damit der {QB} mehr Zeit hat.';
    const r = ROUTES[p.route], role = (ROLE[o] || {})[p.id];
    return r ? `Läuft ${r}.${role ? ' ' + role : ''}` : POS[p.lab];
  }

  // ---------- Defense ----------
  // Welche Ellipse gehört zu seiner Zone? (die nächste)
  function zoneOf(p, sc) {
    const z = p.job && p.job.zone; if (!z || !sc.zones || !sc.zones.length) return -1;
    let best = -1, bd = 1e9; sc.zones.forEach((q, i) => { if ((q[1] >= 12) !== !!z[3]) return; const dd = Math.hypot(q[0] - z[0], (q[1] - z[1]) * 0.8); if (dd < bd) { bd = dd; best = i; } });
    return bd < 9 ? best : -1;
  }
  const ZONE = {
    'Flat': 'die {Flat}: kurz und ganz außen', 'Hook': 'die {Hook}-Zone: kurz, neben der Mitte', 'Mitte': 'die Mitte, vor den {S|Safeties}',
    'Curl/Flat': 'die {Curl/Flat}-Zone: erst innen schauen, dann raus bis zur Seitenlinie', 'tiefe Hälfte': 'eine ganze tiefe Feldhälfte. Niemand darf hinter ihn kommen',
    'tiefes Drittel': 'ein Drittel der Tiefe. Niemand darf hinter ihn kommen', 'Viertel': 'ein Viertel der Tiefe. Läuft hier jemand tief, geht er mit', 'kurz': 'eine kurze Zone. Nur drei Verteidiger teilen sich hier die ganze Breite',
  };
  const ownMan = (p, sc) => { const s = p.job || p.spec; return s && s.follow ? sc.players.find(q => q.id === s.follow) : null; };
  const isLine = p => p.lab === 'DE' || p.lab === 'DT';
  const isRush = p => { const s = p.job || p.spec; return s ? !!(!s.zone && !s.follow && (isLine(p) || (s.path && s.path.length && p.start[1] + s.path[s.path.length - 1][1] < 0))) : isLine(p); };
  function defJob(p, sc, I) {
    const s = p.job || p.spec, man = ownMan(p, sc), dl = isLine(p), c = I.cover;
    if (!s && !I.kind && !c) return POS[p.lab];
    if (I.kind === 'run') {
      if (dl && isRush(p)) return 'Hält seine {Gap} zu und kämpft gegen seinen Blocker.';
      if (isRush(p)) return '{Blitz}: Er stürmt durch eine {Gap}. Trifft er dabei auf den Run, ist der sofort gestoppt.';
      if (p.lab === 'LB') return 'Liest die Blocker: Kommt der Run, füllt er die offene {Gap}.' + (man ? ` Sonst deckt er den ${who(man, sc)}.` : '');
      if (c === 'box' && (p.lab === 'S' || p.lab === 'NB') && at(p)[1] < 7) return 'Der zusätzliche Mann in der {Box}. Für ihn hat die Offense keinen Blocker mehr.';
      if (man) return `Deckt den ${who(man, sc)}. Sieht er den Run, läuft er zum Ball.`;
      return p.lab === 'S' && at(p)[1] >= 10 ? 'Bleibt erst tief, falls es doch ein Pass ist. Dann hilft er gegen den Run.' : 'Bewacht erst seine Zone. Sieht er den Run, läuft er zum Ball.';
    }
    if (man) {
      if (man.lab === 'HB' || man.lab === 'FB') return `{Man Coverage}: Er ist für den {${man.lab}} zuständig. Bleibt der zum Blocken, wartet er kurz davor.`;
      if (s.late) return `Erwartet einen Run und schaut nach vorne. Erst spät merkt er, dass er den ${who(man, sc)} decken muss.`;
      return s.press ? `{Press Man}: Er stört den ${who(man, sc)} beim Loslaufen und folgt ihm dann überallhin.` : `{Man Coverage}: Er folgt dem ${who(man, sc)} überallhin.`;
    }
    if (isRush(p)) return dl ? 'Pass Rush: Er will so schnell wie möglich zum {QB}.' : `{Blitz}: Er stürmt ${Math.abs(at(p)[0] - MID) > 7 ? 'von außen' : 'durch die Mitte'} auf den {QB} zu. Hinten fehlt er dafür.`;
    if (s && s.zone) {
      const drop = dl ? 'Lässt sich fallen, statt den {QB} zu jagen. ' : '', i = zoneOf(p, sc), z = i >= 0 ? sc.zones[i] : null;
      if (z && ZONE[z[4]]) return `${drop}{Zone Coverage}: Er bewacht ${ZONE[z[4]]}.`;
      if (s.zone[3]) return 'Bleibt tief in der Mitte. Er ist die Absicherung für alle anderen ({1-High}).';
      return 'Hat keinen festen Gegenspieler und hilft in der kurzen Mitte.';
    }
    if (c === 'box' && !dl) return 'Rückt nach vorne und wartet auf den Run. Kommt ein Pass, steht er falsch.';
    return POS[p.lab];
  }
  function job(p, sc) { const I = sc.info || {}; return p.side === 'off' ? offJob(p, sc, I) : defJob(p, sc, I); }

  // ---------- Was macht er gerade? ----------
  function now(p, t, sc) {
    const I = sc.info || {}; if (!sc.moves || !I.kind) return null;
    if (t < sc.snap + 0.03) return before(p, sc);
    // Nach dem Fang zählt, wie es beim Wurf stand
    const late = I.kind === 'pass' && I.tCatch && t > I.tCatch + 0.05, T = late ? I.tThrow : t, pre = late ? 'Beim Wurf: ' : '';
    const P = q => sc.pos(q, T), me = P(p), gap = q => dist(me, P(q)), near = list => list.reduce((b, q) => { const g = gap(q); return !b || g < b.g ? { q, g } : b; }, null);
    const off = sc.players.filter(q => q.side === 'off'), def = sc.players.filter(q => q.side === 'def');
    const r = I.kind === 'run' ? inRun(p, t, sc, I, near, off, def) : inPass(p, t, sc, I, near, off, def, late, T, P);
    return r && { text: r.plain ? r.text : pre + (pre ? r.text : r.text.charAt(0).toUpperCase() + r.text.slice(1)), rel: r.rel || null };
  }
  function before(p, sc) {
    const d = at(p)[1], s = p.job || p.spec || {};
    if (p.side === 'off') return { text: p.lab === 'C' ? 'Vor dem Snap: hält den Ball.' : p.lab === 'QB' ? 'Vor dem Snap: schaut, wie die Defense steht.' : 'Vor dem Snap: wartet auf den Snap.', rel: null };
    if (p.lab === 'CB') return { text: `Vor dem Snap: ${yds(d)} Abstand. ${d <= 3.4 ? 'So eng sieht das nach Man Coverage aus.' : d >= 6 ? 'So weit weg sieht das nach einer tiefen Zone aus.' : 'Das sieht nach Zone Coverage aus.'}`, rel: null };
    if (p.lab === 'S') return { text: d >= 10 ? `Vor dem Snap: steht ${yds(d)} tief.` : `Vor dem Snap: steht nur ${yds(d)} tief.`, rel: null };
    if (s.rush) return { text: 'Vor dem Snap: steht schon an der Line. Da kommt ein Blitz.', rel: null };
    return { text: `Vor dem Snap: steht ${p.lab === 'LB' || p.lab === 'NB' ? yds(d) + ' hinter der' : 'an der'} Line.`, rel: null };
  }
  function inPass(p, t, sc, I, near, off, def, late, T, P) {
    const rushers = def.filter(isRush), cover = def.filter(q => !isRush(q)), qb = off.find(q => q.lab === 'QB');
    const blockers = off.filter(q => OL.indexOf(q.lab) >= 0 || (q.spec && q.spec.block));
    if (I.sack && t >= I.sack) {
      if (p.lab === 'QB') return { plain: true, text: 'Zu spät: Sack.' };
      if (p.id === I.sacker) return { plain: true, text: 'Er ist durch: Sack!', rel: 'QB' };
      late = false;
    }
    if (p.lab === 'QB') {
      if (I.tThrow && t >= I.tThrow && I.target) return { plain: true, text: `Hat geworfen, zum ${who(sc.players.find(q => q.id === I.target) || { lab: 'WR', start: [0, 0] }, sc)}.`, rel: I.target };
      const n = near(rushers); return { text: n && n.g < 2.6 ? `der ${NOUN[n.q.lab]} ist schon da: Er muss werfen` : I.key ? `schaut auf seinen Key` : 'schaut, wer frei wird', rel: n && n.g < 2.6 ? n.q.id : I.keyId || null };
    }
    if (p.side === 'off') {
      if (p.id === I.target && I.tThrow && t >= I.tThrow) {
        if (I.tCatch && t >= I.tCatch) return { plain: true, text: I.result === 'comp' ? (t >= I.tEnd ? `Gefangen: ${I.label}` : 'Gefangen, jetzt läuft er.') : I.result === 'int' ? 'Der Ball geht zum Gegner: Interception.' : 'Kommt nicht an den Ball: Incomplete.' };
        return { plain: true, text: 'Der Ball ist unterwegs zu ihm.' };
      }
      if (OL.indexOf(p.lab) >= 0 || (p.spec && p.spec.block)) { const n = near(rushers); return n && n.g < 2.2 ? { text: `blockt den ${NOUN[n.q.lab]}`, rel: n.q.id } : { text: 'hat gerade niemanden vor sich' }; }
      const n = near(cover); if (!n) return null;
      return { text: n.g >= 3.5 ? `frei, der nächste Verteidiger ist ${num(n.g)} Yards weg` : n.g >= 1.9 ? `etwas Platz, ${num(n.g)} Yards bis zum ${NOUN[n.q.lab]}` : `eng gedeckt vom ${NOUN[n.q.lab]} (${num(n.g)} Yards)`, rel: n.q.id };
    }
    if (p.id === I.picker && I.tCatch && t >= I.tCatch) return { plain: true, text: 'Fängt den Ball ab: Interception!' };
    const man = ownMan(p, sc);
    if (man) {
      const g = near([man]).g; if (man.lab === 'HB' || man.lab === 'FB') return { text: `wartet auf den ${NOUN[man.lab]}, ${num(g)} Yards entfernt`, rel: man.id };
      const his = NOUN[man.lab], ahead = P(p)[1] - P(man)[1]; // am Anfang steht er noch vor ihm: Das ist Absicht
      if (g >= 1.7 && T < sc.snap + 0.9 && ahead > g * 0.7) return { text: `hält noch Abstand zu seinem ${his} (${num(g)} Yards)`, rel: man.id };
      return { text: g < 1.7 ? `klebt an seinem ${his} (${num(g)} Yards)` : g < 3 ? `einen Schritt zu spät (${num(g)} Yards)` : `hat seinen ${his} verloren (${num(g)} Yards)`, rel: man.id };
    }
    if (isRush(p)) {
      const b = near(blockers), g = near([qb]).g; return g < 1.7 ? { text: 'beim QB!', rel: 'QB' } : b && b.g < 1.7 ? { text: `hängt am ${NOUN[b.q.lab]}, noch ${yds(g)} bis zum QB`, rel: b.q.id } : { text: `freie Bahn, noch ${yds(g)} bis zum QB`, rel: 'QB' };
    }
    const n = near(off.filter(q => q.route && q.spec && !q.spec.block));
    if (n && n.g < 5) return { text: n.g < 2.6 ? `beim ${who(n.q, sc)} (${num(n.g)} Yards)` : `${num(n.g)} Yards weg vom ${who(n.q, sc)}`, rel: n.q.id };
    return { text: late ? 'niemand in seiner Nähe' : 'niemand in der Nähe, er schaut auf den QB' };
  }
  // „+6 Yards“ → „Gestoppt nach 6 Yards.“
  const stopText = s => { const m = /^\+?(-|−)?(\d+) (Yards?)/.exec(s); return /touchdown/i.test(s) ? 'Touchdown!' : m ? (m[1] ? `Gestoppt: ${m[2]} ${m[3]} Verlust.` : m[2] === '0' ? 'Gestoppt, kein Raumgewinn.' : `Gestoppt nach ${m[2]} ${m[3]}.`) : s === 'gestoppt' ? 'Gestoppt.' : `Gestoppt nach ${s}.`; };
  function inRun(p, t, sc, I, near, off, def) {
    const car = sc.players.find(q => q.id === I.carrier), blockers = off.filter(q => q !== car && q.lab !== 'QB'), has = t >= I.tHand;
    if (p === car) return !has ? { text: 'wartet auf den Ball' } : { plain: true, text: t >= I.tEnd ? stopText(I.label) : 'Hat den Ball und sucht die Lücke.', rel: null };
    if (p.lab === 'QB') return has ? { plain: true, text: 'Hat den Ball abgegeben und hält sich jetzt raus.' } : { text: 'hat den Ball noch', rel: car && car.id };
    if (p.side === 'off') { const n = near(def); return n && n.g < 2.2 ? { text: `blockt den ${NOUN[n.q.lab]}`, rel: n.q.id } : { text: 'sucht seinen Gegner' }; }
    const g = car ? near([car]).g : 99, b = near(blockers);
    if (has && t >= I.tEnd - 0.15 && g < 1.9) return { plain: true, text: 'Macht den Tackle.', rel: car.id };
    if (b && b.g < 1.8) return { text: `geblockt vom ${NOUN[b.q.lab]}`, rel: b.q.id };
    return { text: has ? `frei, noch ${yds(g)} bis zum Ball` : 'noch frei', rel: has ? car.id : null };
  }

  window.FDJOBS = { title, job, now, zoneOf, who, NOUN };
})();
