// US-Manager (basketball.de) — Trade-Historie von Kenora Hoops, von Hand nachgetragen.
// Neue Trades erkennt der tägliche Sync (leagues/usm/scripts/sync-usm.js) selbst und
// legt sie in USM_HISTORY[].moves ab; die Seite „Mein Team & Trades“ zeigt beides.
// date = Tag, an dem der Trade wirksam wurde (22:00); Gehälter = Kauf-/Verkaufspreis.
const USM_TRADES = [
  { date: '2026-11-01', out: 'Zubac, Ivica', outSal: 7.46, in: 'Mitchell, Davion', inSal: 5.13, note: 'Helpside Trade · Datum unbekannt (zwischen 01.11. und 15.11.) · Zubac seitdem 5,01, Mitchell 9,13' },
  { date: '2026-11-16', out: 'Wilson, Caleb', outSal: 6.79, in: 'Randle, Julius', inSal: 6.93, note: 'Start-Trade 1 · Wilson Handbruch (OP 12.11.)' },
  { date: '2026-11-18', out: 'Maluach, Khaman', outSal: 3.74, in: 'Missi, Yves', inSal: 3.52, note: 'Start-Trade 2 · Missi vor dem 6. Spiel (Wertsprung)' },
  { date: '2026-11-20', out: 'Young, Trae', outSal: 8.78, in: 'Grimes, Quentin', inSal: 2.66, note: 'Start-Trade 3 · Young fällt, Grimes +1,8 (1. Versuch 19.11. scheiterte am System)' },
  // Vom Sync falsch gepaart bzw. mit dem Preis nach dem Sonntags-Update erfasst → von Hand richtiggestellt (23.12.)
  { date: '2026-12-12', out: 'Flagg, Cooper', outSal: 12.67, in: 'Barnes, Scottie', inSal: 12.05, note: 'Gehaltener Trade · Barnes vor dem Sprung auf 13,01' },
  { date: '2026-12-20', out: 'Barnes, Scottie', outSal: 13.01, in: 'Flagg, Cooper', inSal: 12.74, note: 'Gekaufter Trade (1,5) · Barnes Knie; Flagg vor dem Sprung auf 13,80' },
  { date: '2026-12-20', out: 'Beringer, Joan', outSal: 3.66, in: 'Suggs, Jalen', inSal: 3.89, note: 'Gehaltener Trade · Suggs vor dem Sprung auf 5,39' },
];
