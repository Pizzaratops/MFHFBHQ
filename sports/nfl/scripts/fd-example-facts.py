#!/usr/bin/env python3
"""Zahlen für die Beispiele im Lernbereich von First Down (first-down/tree.js, `example`).

Aufruf:  python3 -I sports/nfl/scripts/fd-example-facts.py <Ordner> CHI GB [ab_week]

<Ordner> enthält pbp.csv.gz und ftn.csv aus nflverse, also denselben Ordner wie LOCAL_DIR
bei build-fd-profiles.js. Braucht pandas. [ab_week] teilt die Blitz-Zahlen (Vorgabe: 8).

Jede Zahl steht zweimal da: alle Spielzüge | ohne Garbage Time (Win Probability 5 bis 95 %).
Liegen die Ränge weit auseinander, im Text lieber „gehört zu den …“ schreiben als „Platz x“.
Platz 1 ist immer der beste bzw. höchste Wert; bei zugelassenen Werten ist wenig gut.
Zählt wie build-fd-profiles.js (Dropback = pass, auch mit Strafe). Was unter „NFL aktuell“
oder in der NFL-Woche steht, im Text genauso angeben: Quoten und EPA ohne Garbage Time,
Third Down, Kurzdistanz, Yards und Big Plays mit allen Spielzügen.
"""
import sys
import warnings
import pandas as pd

warnings.filterwarnings('ignore')
folder, A, B = sys.argv[1], sys.argv[2], sys.argv[3]
SPLIT = int(sys.argv[4]) if len(sys.argv) > 4 else 8
TEAMS = (A, B)

pbp = pd.read_csv(f'{folder}/pbp.csv.gz', low_memory=False)
pbp = pbp[(pbp.season_type == 'REG') & (pbp.two_point_attempt != 1)]
ftn = pd.read_csv(f'{folder}/ftn.csv', low_memory=False).rename(columns={'nflverse_game_id': 'game_id', 'nflverse_play_id': 'play_id'})
ALL = pbp.merge(ftn.drop(columns=[c for c in ('season', 'week') if c in ftn]), on=['game_id', 'play_id'], how='left')
TIGHT = ALL[ALL.wp.between(.05, .95)]


def dropbacks(m):
    return m[(m['pass'] == 1) & (m.qb_spike != 1) & m.down.notna() & m.epa.notna()]


def runs(m):  # geplante Läufe, ohne Scrambles und Knien
    return m[(m.rush == 1) & (m['pass'] != 1) & (m.qb_kneel != 1) & m.down.notna() & m.epa.notna()]


def rushed(m):  # Dropbacks mit gezählten Pass Rushern, b = Blitz (5 oder mehr)
    d = dropbacks(m)
    return d[d.n_pass_rushers > 0].assign(b=lambda x: x.n_pass_rushers >= 5)


def third(m):
    return m[(m.down == 3) & ((m.third_down_converted == 1) | (m.third_down_failed == 1))]


def line(label, fn, side, high=True, digits=3):
    """fn(m) liefert (Spielzüge, Spalte); side = posteam (Offense) oder defteam (Defense)."""
    out = []
    for m in (ALL, TIGHT):
        rows, col = fn(m)
        s = rows.groupby(side)[col].mean()
        r = s.rank(ascending=not high, method='min')
        out.append('  '.join(f'{t} {s[t]:.{digits}f} (P{int(r[t])})' if t in s else f'{t} –' for t in TEAMS))
    n = fn(ALL)[0][side].value_counts()
    print(f"  {label:<34}{out[0]}  |  {out[1]}   n={'/'.join(str(n.get(t, 0)) for t in TEAMS)}")


def air(lo, hi):
    return lambda m: (dropbacks(m)[dropbacks(m).air_yards.between(lo, hi)], 'epa')


def head(page):
    print(f'\n{page}')


print(f"{A} und {B}, Regular Season bis Week {int(ALL.week.max())}   (alle Spielzüge | ohne Garbage Time)")

head('o-start')
both = lambda m: pd.concat([dropbacks(m).assign(v=0), runs(m).assign(v=1)])
line('Run bei 1st & 10', lambda m: ((x := both(m))[(x.down == 1) & (x.ydstogo == 10)], 'v'), 'posteam')

head('o-positions')
rec = ALL[ALL.complete_pass == 1].groupby(['posteam', 'receiver_player_name']).receiving_yards.sum().sort_values(ascending=False)
rus = ALL[ALL.rush_attempt == 1].groupby(['posteam', 'rusher_player_name']).rushing_yards.sum().sort_values(ascending=False)
for t in TEAMS:
    print(f'  {t} Receiving', {k: int(v) for k, v in rec[t].head(5).items()}, 'Rushing', {k: int(v) for k, v in rus[t].head(3).items()})

head('o-run')
games = ALL.groupby('posteam').game_id.nunique()
yds = ALL[ALL.rush_attempt == 1]
for label, side, high in (('Rushing Yards pro Spiel', 'posteam', True), ('zugelassen pro Spiel', 'defteam', False)):
    s = yds.groupby(side).rushing_yards.sum() / games
    r = s.rank(ascending=not high, method='min')
    print(f'  {label:<34}' + '  '.join(f'{t} {s[t]:.1f} (P{int(r[t])})' for t in TEAMS))
for t in TEAMS:
    print(f'  {t} letzte Wochen', {int(k): int(v) for k, v in yds[yds.posteam == t].groupby('week').rushing_yards.sum().tail(4).items()})

head('o-run-iz / o-run-oz (Yards pro Run)')
mid = lambda m: (runs(m)[runs(m).run_location == 'middle'], 'yards_gained')
end = lambda m: (runs(m)[runs(m).run_gap == 'end'], 'yards_gained')
for label, fn in (('Mitte', mid), ('außen um die Line', end)):
    line(f'{label}, Offense', fn, 'posteam', digits=2)
    line(f'{label}, Defense', fn, 'defteam', False, 2)

head('o-run-power (3rd/4th & 1–2, per Run geschafft)')
s = ALL[(ALL.down >= 3) & (ALL.ydstogo <= 2) & (ALL.rush == 1)].copy()
s['ok'] = s.third_down_converted + s.fourth_down_converted
s = s[(s.ok + s.third_down_failed + s.fourth_down_failed) > 0]
for t in TEAMS:
    o, d = s[s.posteam == t], s[s.defteam == t]
    print(f'  {t} Offense {int(o.ok.sum())} von {len(o)}, Defense lässt zu {int(d.ok.sum())} von {len(d)}, Liga {s.ok.mean():.1%}')

head('o-pass / d-zone (Ballverluste)')
lost, won = {}, {}
for _, x in ALL[(ALL.interception == 1) | (ALL.fumble_lost == 1)].iterrows():
    # Nicht einfach nach posteam zählen: Bei Punts gehört der Fumble oft dem anderen Team.
    pair = [(x.posteam, x.defteam)] if x.interception == 1 else []
    if x.fumble_lost == 1:
        pair += [(x[f'fumbled_{i}_team'], x[f'fumble_recovery_{i}_team']) for i in (1, 2)
                 if isinstance(x[f'fumbled_{i}_team'], str) and isinstance(x[f'fumble_recovery_{i}_team'], str) and x[f'fumbled_{i}_team'] != x[f'fumble_recovery_{i}_team']][:1]
    for a, b in pair:
        lost[a] = lost.get(a, 0) + 1
        won[b] = won.get(b, 0) + 1
for label, s, high in (('verloren', pd.Series(lost), False), ('erobert', pd.Series(won), True)):
    r = s.rank(ascending=not high, method='min')
    print(f'  {label:<34}' + '  '.join(f'{t} {int(s[t])} (P{int(r[t])})' for t in TEAMS))
print('  Interceptions, Ligaspitze', ALL[ALL.interception == 1].groupby(['interception_player_name', 'defteam']).size().sort_values(ascending=False).head(4).to_dict())

head('o-pass-quick / -mid / -deep (EPA pro Wurf)')
line('wird geblitzt', lambda m: (rushed(m), 'b'), 'posteam')
for label, lo, hi in (('1–9 Yards', 1, 9), ('10–19 Yards', 10, 19), ('20+ Yards', 20, 99)):
    line(f'{label}, Offense', air(lo, hi), 'posteam')
    line(f'{label}, Defense', air(lo, hi), 'defteam', False)
line('Anteil Würfe ab 20 Yards', lambda m: ((x := dropbacks(m)[dropbacks(m).air_yards.notna()]).assign(v=x.air_yards >= 20), 'v'), 'posteam')

head('o-pass-screen (längste Screens)')
x = ALL[(ALL.is_screen_pass == True) & ALL.posteam.isin(TEAMS)].nlargest(6, 'yards_gained')
for _, r in x.iterrows():
    print(f"  {r.posteam} Week {int(r.week)}, {int(r.down)}. Versuch & {int(r.ydstogo)}, {r.n_pass_rushers:.0f} Pass Rusher, {int(r.yards_gained)} Yards, {r.receiver_player_name} gegen {r.defteam}")

head('o-pass-pa')
line('Play-Action, EPA pro Dropback', lambda m: (dropbacks(m)[dropbacks(m).is_play_action == True], 'epa'), 'posteam')

head('d-start (Third Down geschafft)')
line('Defense lässt zu', lambda m: (third(m), 'third_down_converted'), 'defteam', False)
line('Offense', lambda m: (third(m), 'third_down_converted'), 'posteam')
for label, lo, hi in (('1–3', 1, 3), ('4–6', 4, 6), ('7+', 7, 99)):
    line(f'Offense bei {label} Yards', lambda m, lo=lo, hi=hi: (third(m)[third(m).ydstogo.between(lo, hi)], 'third_down_converted'), 'posteam')

head('d-positions (Sacks)')
k = ALL[ALL.sack == 1]
parts = [k[['defteam', 'sack_player_name']].rename(columns={'sack_player_name': 'n'}).assign(v=1.0)]
parts += [k[['defteam', f'half_sack_{i}_player_name']].rename(columns={f'half_sack_{i}_player_name': 'n'}).assign(v=.5) for i in (1, 2)]
k = pd.concat(parts).dropna().groupby(['defteam', 'n']).v.sum().sort_values(ascending=False)
for t in TEAMS:
    print(f'  {t}', k[t].head(5).to_dict())

head('d-box (8+ in der Box bei Runs)')
box = lambda m: ((x := runs(m)[runs(m).n_defense_box > 0]).assign(v=x.n_defense_box >= 8), 'v')
line('Offense sieht', box, 'posteam')
line('Defense stellt', box, 'defteam')

head(f'd-pressure / d-four / d-blitz (EPA pro Dropback, ab Week {SPLIT})')
line('ohne Blitz zugelassen', lambda m: ((x := rushed(m))[(x.week >= SPLIT) & ~x.b], 'epa'), 'defteam', False)
line('mit Blitz zugelassen', lambda m: ((x := rushed(m))[(x.week >= SPLIT) & x.b], 'epa'), 'defteam', False)
c = rushed(ALL)
for t in TEAMS:
    x = c[c.defteam == t]
    late = x[x.week >= SPLIT]
    print(f"  {t} Blitz-Quote bis Week {SPLIT - 1} {x[x.week < SPLIT].b.mean():.1%}, ab Week {SPLIT} {late.b.mean():.1%}; Sacks seitdem ohne Blitz {int(late[~late.b].sack.sum())}, mit {int(late[late.b].sack.sum())}")
    print('    je Woche', {int(w): f'{int(g.b.sum())}/{len(g)}' for w, g in x.groupby('week')})
