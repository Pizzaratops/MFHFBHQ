// ============================================================
//  MFHFB HQ — Daten-Loader (liga-namespaced)
// ============================================================
//  Lädt die Datendateien einer Liga (z.B. "teams", "weekly-scores") und
//  gibt deren Inhalt als Objekt zurück — OHNE sie als globale Variablen
//  ins Fenster zu kippen. Wichtig, weil mehrere Ligen dieselben Namen
//  verwenden (LEAGUE_TEAMS, WEEKLY_SCORES …) und man ohne Reload zwischen
//  Ligen wechseln kann.
//
//  Format: die bisherigen Datendateien sind JS mit `const NAME = …;`.
//  Sie werden per fetch geholt und in einem Funktions-Scope ausgeführt,
//  der alle deklarierten Großbuchstaben-Konstanten zurückgibt. Gleiche
//  Vertrauensstufe wie ein <script>-Tag (eigene Dateien, gleiche Origin).
//
//  Übergangsphase: league.dataBase zeigt auf den data/-Ordner der
//  bisherigen Seite (deren GitHub Actions synchronisieren weiter). Nach
//  dem Umzug der Sync-Scripts wird dataBase auf ./leagues/<liga>/data/
//  umgestellt — die Tools merken davon nichts.
// ============================================================

window.MFHFB = window.MFHFB || {};

MFHFB.data = (function () {
  const cache = new Map(); // "<liga>|<datei>" -> Promise<Object>
  const missing = new Set(); // "<liga>|<datei>" optionaler Dateien, die es nicht gibt

  function evaluate(src, file) {
    const names = [...src.matchAll(/^\s*(?:const|let|var)\s+([A-Z_][A-Z0-9_]*)\s*=/gm)].map(m => m[1]);
    if (!names.length) throw new Error(`${file}: keine Daten-Konstanten gefunden`);
    // eslint-disable-next-line no-new-func
    return new Function(`${src}\n;return {${[...new Set(names)].join(',')}};`)();
  }

  function loadFile(league, logical) {
    // "sport:<datei>" = sportweite Daten (für alle Ligen des Sports gleich,
    // z.B. Player DNA, College Scouting) → Quelle SPORT_DATA[sport].dataBase,
    // Cache pro Sport statt pro Liga (wird beim Liga-Wechsel nicht neu geladen).
    let base = league.dataBase, file = logical, scope = league.key;
    if (logical.startsWith('sport:')) {
      const sd = (typeof SPORT_DATA !== 'undefined' && SPORT_DATA[league.sport]) || {};
      // league.sportDataBase: Liga lädt die sportweiten Dateien von woanders
      // (Funkytown seit 08.10.2026 aus dem Hub, TTHQ bis zum Cutover noch
      // aus dem alten Repo) → eigener Cache-Scope.
      base = league.sportDataBase || sd.dataBase || league.dataBase;
      file = logical.slice(6);
      scope = 'sport-' + league.sport + (league.sportDataBase ? '@' + league.sportDataBase : '');
    } else {
      // Liga-spezifische Dateinamen (z.B. BWP "draft2026" statt "draft")
      file = (league.files && league.files[logical]) || logical;
      // "./pfad/datei" = immer aus dem Hub selbst, unabhängig von dataBase
      // (z. B. Live-Draft-Datei, die schon vor dem NBA-Cutover hier liegt)
      if (file.startsWith('./')) base = '';
    }
    const key = scope + '|' + file;
    if (!cache.has(key)) {
      const v = Math.floor(Date.now() / 3600000); // stündlich frisch, sonst Browser-Cache
      const url = `${base}${file}.js?v=${v}`;
      const p = fetch(url, { cache: 'no-cache' })
        .then(r => {
          if (!r.ok) throw new Error(`${file}.js nicht ladbar (HTTP ${r.status})`);
          return r.text();
        })
        .then(src => evaluate(src, file + '.js'))
        .catch(err => { cache.delete(key); throw err; });
      cache.set(key, p);
    }
    return cache.get(key);
  }

  // Mehrere Dateien laden und zu einem Objekt zusammenführen:
  // load(league, ['teams','weekly-scores']) -> { LEAGUE_TEAMS, WEEKLY_SCORES }
  // Ein "?" vor dem Namen macht die Datei optional ('?league-info'): fehlt
  // sie bei einer Liga, wird sie still übersprungen statt die Seite
  // scheitern zu lassen.
  async function load(league, files) {
    const parts = await Promise.all((files || []).map(f => {
      const optional = f.startsWith('?');
      const name = optional ? f.slice(1) : f;
      if (!optional) return loadFile(league, name);
      // Fehlende optionale Datei nur einmal je Sitzung anfragen (11.11.2026): vorher
      // lief bei jedem Seitenwechsel derselbe 404 erneut (z. B. league-info, picks, rankings).
      const mk = league.key + '|' + name;
      if (missing.has(mk)) return {};
      return loadFile(league, name).catch(() => { missing.add(mk); return {}; });
    }));
    return withEntries(league, Object.assign({}, ...parts));
  }

  // Einträge des Commish (core/entries.js, 23.12.2026) in die geladenen Daten mischen:
  // Beiträge, Trades, Verwarnungen, Aushänge, Nachträge. Nur Ligen mit league.entries.
  async function withEntries(league, data) {
    if (!league.entries || !MFHFB.entries) return data;
    const [e, t] = await Promise.all([loadFile(league, 'entries').catch(() => ({})), data.LEAGUE_TEAMS ? data : loadFile(league, 'teams').catch(() => ({}))]);
    return MFHFB.entries.apply(league, { LEAGUE_TEAMS: t.LEAGUE_TEAMS, ...data, LEAGUE_ENTRIES: e.LEAGUE_ENTRIES || [] });
  }

  function clear(leagueKey) {
    for (const k of [...cache.keys()]) if (!leagueKey || k.startsWith(leagueKey + '|')) cache.delete(k);
    for (const k of [...missing]) if (!leagueKey || k.startsWith(leagueKey + '|')) missing.delete(k);
  }

  // Frisch geholten Inhalt einsetzen (✍️ Eintragen: der neue Stand zählt sofort, auch wenn GitHub die Datei noch zwischenspeichert)
  const put = (league, file, value) => cache.set(league.key + '|' + file, Promise.resolve(value));

  return { load, clear, put, _evaluate: evaluate };
})();
