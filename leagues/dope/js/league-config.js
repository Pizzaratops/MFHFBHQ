// ============================================================
//  Dynasty of Pretend Experts HQ — Liga-Konfiguration (von Hand)
// ============================================================
//  Wird im Browser (index.html) UND von den Sync-Skripten gelesen.
//
//  Saisonwechsel läuft seit 22.12.2026 von selbst: Sleeper legt beim „Renew“ eine
//  NEUE League-ID an (die alte steht dort als previous_league_id). Das Skript
//  sports/nfl/scripts/roll-season.js findet sie und trägt ID und Saison hier ein.
// ============================================================

const SLEEPER_LEAGUE_ID = "1312799736218017792";
const LEAGUE_SEASON = 2026;

const LEAGUE_BRAND = {
  name: "Dynasty of Pretend Experts",
  short: "DPE",
  emoji: "🧐",
};

