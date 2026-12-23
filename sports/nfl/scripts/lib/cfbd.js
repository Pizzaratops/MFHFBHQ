// ============================================================
//  COLLEGE-ZAHLEN: Zugang zu CollegeFootballData.com (CFBD)
// ============================================================
//  Kostenloser Zugang: 1.000 Abrufe im Monat. Am 22.12.2026 waren sie aufgebraucht,
//  weil der Lauf dreimal am Tag alles neu holte (36 Abrufe). Seitdem gilt:
//    Saisonzahlen   6 Abrufe, solange gespielt wird einmal am Tag, sonst dienstags
//    Recruiting     6 Abrufe, dienstags
//  Das sind höchstens rund 220 im Monat, egal wie oft der Workflow startet.
//  Ist das Kontingent trotzdem leer (429 „Monthly call quota exceeded“), wird bis zum
//  Monatsersten nichts mehr abgefragt, und der letzte Stand bleibt. Verloren geht nichts:
//  Die Quelle liefert Saisonsummen, der nächste Abruf holt alles nach.
// ============================================================

const https = require('https');

const HOST = 'api.collegefootballdata.com';
const sleep = ms => new Promise(r => setTimeout(r, ms));

// Ein Abruf. „Zu viele gleichzeitig“ (auch 429) wird wiederholt, ein leeres Kontingent nicht.
function cfbdGet(pathAndQuery, key, attempt = 0) {
  return new Promise((resolve, reject) => {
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
        if (res.statusCode !== 200) return reject(new Error(`HTTP ${res.statusCode} für ${pathAndQuery}: ${data.slice(0, 300)}`));
        try { resolve(JSON.parse(data)); } catch (e) { reject(new Error(`JSON-Fehler für ${pathAndQuery}: ${e.message}`)); }
      });
    }).on('error', reject);
  });
}

// Wann gibt es wieder Abrufe? Am Monatsersten, 7 Uhr Berlin. Ist es dann noch gesperrt: morgen wieder versuchen.
function quotaReset(now = new Date()) {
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

module.exports = { cfbdGet, quotaReset, playing, mayFetch };
