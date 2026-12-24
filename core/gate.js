// ============================================================
//  Passwort-Vorhang für persönliche Ansichten (Status Report, „Meine Teams“)
// ============================================================
//  Rein clientseitig, KEIN echter Schutz (Code ist öffentlich) — nur gegen
//  zufälliges Reinstolpern. Die Schlüssel müssen exakt zu den "label"-Werten
//  in leagues/bwp/js/status-report-config.js passen. Einmal entsperrt gilt
//  auf allen Seiten (mfhfb:sr-unlock:<person>, je Browser).
//  Bis 25.12.2026 stand das in tools/nfl-statusreport.js.
// ============================================================

window.MFHFB = window.MFHFB || {};

MFHFB.gate = (function () {
  const GATE = {
    'Bear Down': { password: '2428', emoji: '🐻' },
    'TeamBeermode': { password: 'Dolpins', emoji: '🍺' },
  };
  const key = owner => 'mfhfb:sr-unlock:' + owner;
  function isUnlocked(owner) {
    try {
      if (localStorage.getItem(key(owner)) === '1') return true;
      if (localStorage.getItem('bwp-sr-unlock-' + owner) === '1' || localStorage.getItem('dpe-sr-unlock-' + owner) === '1') {
        localStorage.setItem(key(owner), '1'); return true;
      }
    } catch (e) { /* Storage blockiert */ }
    return false;
  }
  function unlock(owner) { try { localStorage.setItem(key(owner), '1'); } catch (e) { /* ignore */ } }
  function lock(owner) { try { localStorage.removeItem(key(owner)); localStorage.removeItem('bwp-sr-unlock-' + owner); localStorage.removeItem('dpe-sr-unlock-' + owner); } catch (e) { /* ignore */ } }
  const check = (owner, input) => !!GATE[owner] && GATE[owner].password === input;
  const emoji = owner => (GATE[owner] || {}).emoji || '🔒';

  return { isUnlocked, unlock, lock, check, emoji };
})();
