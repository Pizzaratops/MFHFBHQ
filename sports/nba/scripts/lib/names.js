'use strict';
// ============================================================
//  NAMENSSCHLÜSSEL für NBA-Spieler (Beyaz' Alias-Liste, sports/nba/data/aliases.js)
// ============================================================
//  keyOf('Nikola Jokić') === keyOf('Nikola Jokic'). Ausnahme: Der Alias „Mouhamadou →
//  Mouhamed Gueye“ wirft zwei Spieler zusammen (Free Agent, geb. 1998, und Hawks, geb. 2002).
//  load(datei, [namen]) liest eine Browser-Datendatei, fehlende Namen werden null.
// ============================================================

const fs = require('fs');
const path = require('path');

const SPORT_DATA = process.env.DYN_SPORT_DATA || path.join(__dirname, '..', '..', 'data');

function load(file, names) {
  if (!fs.existsSync(file)) return Object.fromEntries(names.map(n => [n, null]));
  return new Function(`${fs.readFileSync(file, 'utf8')}\n;return {${names.map(n => `${n}: typeof ${n} !== 'undefined' ? ${n} : null`).join(',')}};`)();
}

const A = load(path.join(SPORT_DATA, 'aliases.js'), ['NAME_ALIASES', 'normalizeName']);
const KEEP_APART = new Set(['mouhamadou gueye']);
function keyOf(raw) {
  const lower = String(raw || '').toLowerCase().trim();
  return KEEP_APART.has(lower) ? lower : A.normalizeName((A.NAME_ALIASES || {})[lower] || raw);
}

module.exports = { load, keyOf, SPORT_DATA };
