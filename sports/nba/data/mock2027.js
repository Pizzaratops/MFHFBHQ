// ============================================================
//  MFHFB MOCK 2027 — eigene Top-40-Einordnung der NBA Draft 2027 (Stand 19.12.2026)
// ============================================================
//  Methode (Urteil, NICHT gebacktestet): Blend aus Konsens der 7 Boards (Hauptgewicht), College-Modell
//  (erwarteter Pick) und Live-Stats (FP/40, TS%, A/TO, Minuten; Fantrax-Daily-CSVs) als kleine Korrektur.
//  Nicht draftberechtigt 2027 (erst 2028): Marcus Spears Jr., Joaquim Boumtje Boumtje, Nikola Kusturica.
//  Internationale Prospects: nur Konsens, kein US-Stats-/Modell-Abgleich.
//  { pick, name, tier, note? }  — Namen werden wie im Konsens-Board abgeglichen (Akzente/Suffixe egal).
// ============================================================
const MFHFB_MOCK_2027 = {
  asof: "2026-12-19",
  method: "Blend: 75 % Konsens-Board (7 Quellen) + 25 % College-Modell (erwarteter Pick), dazu kleine Live-Stats-Korrektur (FP/40, TS%, A/TO, Minuten). Urteil, nicht gebacktestet.",
  tiers: ["Tier 1 · Top 3", "Tier 2 · 4–10", "Tier 3 · 11–25", "Tier 4 · 26–40"],
  players: [
    {pick:1, name:"Tyran Stokes", tier:1},
    {pick:2, name:"Quentin Coleman", tier:1, note:"Stats-Aufsteiger: FP/40 44, TS 70 %, starke Steals"},
    {pick:3, name:"Caleb Holt", tier:1, note:"FP/40 39, TS 66 %"},
    {pick:4, name:"Stefan Joksimovic", tier:2, note:"Konsens-Pick, aber ohne US-Stats/Modell; EuroLeague 6,6 Pkt in 15 Min, TS 48 % = größte Unsicherheit"},
    {pick:5, name:"Bruce Branch III", tier:2},
    {pick:6, name:"Jordan Smith Jr.", tier:2},
    {pick:7, name:"Ivan Kharchenkov", tier:2},
    {pick:8, name:"Motiejus Krivas", tier:2, note:"Stats stark (FP/40 47, TS 76 %), Modell skeptisch (q50 31)"},
    {pick:9, name:"Amari Allen", tier:2},
    {pick:10, name:"Alijah Arenas", tier:2},
    {pick:11, name:"Tounde Yessoufou", tier:3, note:"Stats-Aufsteiger"},
    {pick:12, name:"Braylon Mullins", tier:3},
    {pick:13, name:"Patrick Ngongba II", tier:3, note:"Stats-Aufsteiger"},
    {pick:14, name:"Malachi Moreno", tier:3, note:"Stats-Aufsteiger"},
    {pick:15, name:"Colben Landrew", tier:3},
    {pick:16, name:"Jason Crowe Jr.", tier:3, note:"Stats schwächer (FP/40 24, BPM −2,1)"},
    {pick:17, name:"Thomas Haugh", tier:3, note:"23,9 Jahre, Modell q50 35"},
    {pick:18, name:"Tyler Tanner", tier:3, note:"A/TO 5,5, FP/40 40"},
    {pick:19, name:"Luigi Suigo", tier:3, note:"FP/40 40"},
    {pick:20, name:"Cameron Williams", tier:3},
    {pick:21, name:"David Mirkovic", tier:3, note:"erst 3 Spiele — kleine Stichprobe"},
    {pick:22, name:"Hugo Yimga-Moukouri", tier:3},
    {pick:23, name:"Davis Fogle", tier:3},
    {pick:24, name:"Billy Richmond III", tier:3},
    {pick:25, name:"Andrej Stojakovic", tier:3, note:"33 Pkt/40, TS 64 %, Modell sieht ihn deutlich später"},
    {pick:26, name:"Jeremy Fears Jr.", tier:4},
    {pick:27, name:"Christian Collins", tier:4},
    {pick:28, name:"Trey McKenney", tier:4},
    {pick:29, name:"Austin Goosby", tier:4},
    {pick:30, name:"Michael Ruzic", tier:4},
    {pick:31, name:"JJ Andrews", tier:4},
    {pick:32, name:"Dash Daniels", tier:4, note:"NBL: 12,1 Pkt, TS 57 %"},
    {pick:33, name:"Obinna Ekezie Jr.", tier:4, note:"nur 14 mpg, A/TO 0,1 — Modell mag ihn mehr"},
    {pick:34, name:"Matas Vokietaitis", tier:4},
    {pick:35, name:"Alex Condon", tier:4},
    {pick:36, name:"Dame Sarr", tier:4},
    {pick:37, name:"Miikka Muurinen", tier:4},
    {pick:38, name:"Dylan Mingo", tier:4},
    {pick:39, name:"Anthony Thompson", tier:4, note:"TS 46 %, FP/40 18"},
    {pick:40, name:"Baba Oladotun", tier:4, note:"TS 49 % in 18 Min"}
  ]
};
