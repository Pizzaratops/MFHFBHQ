#!/usr/bin/env node
'use strict';
// ============================================================
//  Beginnt in der nächsten Stunde die Auktion?  Exit 0 = ja, 1 = nein
// ============================================================
//  Termin und Status aus LEAGUE_DRAFT_INFO (rosters-live.js, frisch von ESPN). Danach startet
//  funkytown-sync.yml die Live-Mitschrift (funkytown-live-auction.yml). Bis 23.12.2026 stand
//  dort ein fester Tag, der 11. Oktober.     Test: NOW=2026-10-11T17:35:00Z DRAFTED=0
// ============================================================

const fs = require('fs');
const path = require('path');

const src = fs.readFileSync(path.join(__dirname, '..', 'data', 'rosters-live.js'), 'utf8');
const D = new Function(`${src}\n;return typeof LEAGUE_DRAFT_INFO !== 'undefined' ? LEAGUE_DRAFT_INFO : null;`)();
const now = process.env.NOW ? Date.parse(process.env.NOW) : Date.now(), drafted = process.env.DRAFTED ? process.env.DRAFTED === '1' : D && D.drafted;
if (!D || !D.date || D.type !== 'AUCTION' || drafted) { console.log('Keine Auktion offen.'); process.exit(1); }
const min = Math.round((Date.parse(D.date) - now) / 6e4);
if (min > 75 || min < -150) { console.log(`Auktion am ${D.date}, ${min > 0 ? `noch ${Math.round(min / 60)} Stunden` : 'schon vorbei'}.`); process.exit(1); }
console.log(`Auktion ${min >= 0 ? `beginnt in ${min} Minuten` : `läuft seit ${-min} Minuten`}.`);
