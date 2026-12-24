'use strict';
// ============================================================
//  NAMENSSCHLÜSSEL für NBA-Spieler in Node-Skripten
// ============================================================
//  keyOf('Luka Dončić') === keyOf('Luka Doncic'), keyOf('Kevin Porter Jr.') === keyOf('Kevin Porter').
//  Regel: core/names.js (gilt genauso im Browser als MFHFB.nba.key), Ausnahmen: sports/nba/data/aliases.js.
//  load(datei, [namen]) liest eine Browser-Datendatei, fehlende Namen werden null.
// ============================================================

const fs = require('fs');
const path = require('path');
const NAMES = require('../../../../core/names.js');

const SPORT_DATA = process.env.DYN_SPORT_DATA || path.join(__dirname, '..', '..', 'data');

function load(file, names) {
  if (!fs.existsSync(file)) return Object.fromEntries(names.map(n => [n, null]));
  return new Function(`${fs.readFileSync(file, 'utf8')}\n;return {${names.map(n => `${n}: typeof ${n} !== 'undefined' ? ${n} : null`).join(',')}};`)();
}

const A = load(path.join(SPORT_DATA, 'aliases.js'), ['NAME_FIRST_ALIASES', 'NAME_AUTO_ALIASES']);
const keyOf = NAMES.keyer({ ...A.NAME_AUTO_ALIASES, ...A.NAME_FIRST_ALIASES });

module.exports = { load, keyOf, SPORT_DATA };
