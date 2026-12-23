// ============================================================
//  COLLEGE-ZAHLEN: Zugang zu CollegeFootballData.com (CFBD)
// ============================================================
//  Kostenloser Zugang: 1.000 Abrufe im Monat. Am 22.12.2026 waren sie aufgebraucht,
//  weil der Lauf dreimal am Tag alles neu holte (36 Abrufe). Seitdem gilt:
//    Saisonzahlen   6 Abrufe, solange gespielt wird einmal am Tag, sonst dienstags
//    Recruiting     6 Abrufe, dienstags
//  Das sind höchstens rund 220 im Monat, egal wie oft der Workflow startet.
//  Vor jedem Abruf fragt budget() die Quelle selbst (/info), wie viele frei sind und
//  wann es neue gibt. Reicht es nicht, pausiert der Abruf bis dahin, und der letzte
//  Stand bleibt. Verloren geht nichts: Die Quelle liefert Saisonsummen, der nächste
//  Abruf holt alles nach.
// ============================================================

const https = require('https');

const HOST = 'api.collegefootballdata.com';
const sleep = ms => new Promise(r => setTimeout(r, ms));

// Ein Abruf. „Zu viele gleichzeitig“ (auch 429) und Aussetzer der Quelle (5xx, Verbindung weg)
// werden wiederholt, ein leeres Kontingent (e.quota) und ein ungültiger Key (e.status 401/403) nicht.
function cfbdGet(pathAndQuery, key, attempt = 0) {
  return new Promise((resolve, reject) => {
    const again = why => {
      if (attempt >= 3) return reject(new Error(`${why} für ${pathAndQuery}`));
      console.warn(`  (${why} für ${pathAndQuery}, Versuch ${attempt + 2}/4 in ${5 * (attempt + 1)} s)`);
      return sleep(5000 * (attempt + 1)).then(() => resolve(cfbdGet(pathAndQuery, key, attempt + 1)));
    };
    https.get({ hostname: HOST, path: pathAndQuery, headers: { Authorization: `Bearer ${key}`, Accept: 'application/json', 'User-Agent': 'mfhfb-hq-bot' } }, res => {
      let data = '';
      res.on('data', c => { data += c; });
      res.on('end', () => {
        if (res.statusCode === 429 && /quota/i.test(data)) { const e = new Error('Monatskontingent bei CFBD aufgebraucht'); e.quota = true; return reject(e); }
        if (res.statusCode === 429 && attempt < 5) {
          const wait = Math.min(2000 * 2 ** attempt, 20000);
          console.warn(`  (429 für ${pathAndQuery}, warte ${wait} ms, Versuch ${attempt + 1}/5)`);
          return sleep(wait).then(() => resolve(cfbdGet(pathAndQuery, key, attempt + 1)));
        }
        if (res.statusCode >= 500) return again(`HTTP ${res.statusCode}`);
        if (res.statusCode !== 200) return reject(Object.assign(new Error(`HTTP ${res.statusCode} für ${pathAndQuery}: ${data.slice(0, 300)}`), { status: res.statusCode }));
        try { resolve(JSON.parse(data)); } catch (e) { reject(new Error(`JSON-Fehler für ${pathAndQuery}: ${e.message}`)); }
      });
    }).on('error', e => again(e.message));
  });
}

// Wie viele Abrufe sind noch frei, und wann gibt es neue? → { left, reset }, beides null ohne Antwort
async function budget(key) {
  try {
    const u = await cfbdGet('/info', key), reset = new Date(u.resetAt), left = Number(u.remainingCalls);
    console.log(`Abrufe bei der Quelle: ${u.usedCalls} von ${u.monthlyLimit} verbraucht, neue ab ${u.resetAt}.`);
    return { left: u.remainingCalls == null || Number.isNaN(left) ? null : left, reset: reset > new Date() ? reset.toISOString() : null };
  } catch (e) { console.log(`Abruf-Stand nicht lesbar (${e.message}).`); return { left: null, reset: null }; }
}

// Bis wann pausieren? Was die Quelle sagt, sonst bis zum Monatsersten, 7 Uhr Berlin (ist es dann noch gesperrt: morgen wieder).
function quotaReset(reset, now = new Date()) {
  if (reset) return reset;
  const y = now.getUTCFullYear(), m = now.getUTCMonth(), d = now.getUTCDate();
  return new Date(d <= 3 ? Date.UTC(y, m, d + 1, 6) : Date.UTC(y, m + 1, 1, 6)).toISOString();
}

// Wird gespielt? Ende August bis Januar (Bowls und Playoffs)
const playing = (now = new Date()) => { const m = now.getUTCMonth() + 1; return m >= 9 || m === 1 || (m === 8 && now.getUTCDate() >= 24); };

// Darf jetzt abgefragt werden? meta = { lastSync, quotaUntil }. Der erste Lauf nach dem Termin holt, alle weiteren
// nicht. Termin: jeden Tag bzw. dienstags 7:45 UTC (9 bis 10 Uhr Berlin), dann sind die Spiele der Nacht vorbei.
function mayFetch(meta, weekly, now = new Date()) {
  if (meta && meta.quotaUntil && now < new Date(meta.quotaUntil)) return false;
  const slot = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate(), 7, 45));
  if (now < slot) slot.setUTCDate(slot.getUTCDate() - 1);
  if (weekly) slot.setUTCDate(slot.getUTCDate() - (slot.getUTCDay() + 5) % 7);
  return !(meta && meta.lastSync) || new Date(meta.lastSync) < slot;
}

module.exports = { cfbdGet, budget, quotaReset, playing, mayFetch };
