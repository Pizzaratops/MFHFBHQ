#!/usr/bin/env python3
# ============================================================
#  COLLEGE-GAMELOG — Anteile nur über die Spiele, die ein Spieler gespielt hat
# ============================================================
#  Idee (Reddit, „2027 WR Prospects Dominator Ratings“, 24.12.2026): Der Dominator
#  teilt die Yards/TDs eines Receivers durch die Team-Werte NUR aus den Spielen,
#  in denen er dabei war. CFBD liefert nur Saisonsummen, deshalb unterschätzt
#  college-scouting.js jeden, der Spiele verpasst hat (Beispiel KJ Duff 2026:
#  Saison-Yard-Share 32,5 %, über seine Spiele deutlich mehr).
#
#  Quelle: cfbfastR-data (sportsdataverse, GitHub, frei, kein CFBD-Kontingent),
#  player_stats_<Jahr>.parquet = jede Spielaktion mit Fänger, Yards, Ziel-Spieler
#  (Targets!) und Touchdown. Spieler-IDs = CFBD-IDs (rawId in college-scouting.js).
#  Daten ab 2014; 2013 fehlt.
#
#  Pro Spieler-Saison (nur WR/TE/RB aus college-scouting.js):
#    gp         Spiele mit mindestens einem Target oder Catch
#    tgtShare   Targets / Team-Targets der Saison            (neu, CFBD hat keine Targets)
#    tgtShareGP Targets / Team-Targets in seinen Spielen
#    ydShareGP  Rec-Yards / Team-Rec-Yards in seinen Spielen
#    tdShareGP  Rec-TDs / Team-Rec-TDs in seinen Spielen
#  Einschränkung: Ein Spiel ohne Target zählt nicht als gespielt (leicht zu hoher Anteil
#  bei Spielern mit vielen Nullspielen).
#  Receiving-TD = Catch, der die Endzone erreicht (yards_to_goal); das Feld
#  touchdown_player_id nennt bei Passing-TDs oft den Quarterback.
#
#  Schreibt sports/nfl/data/college-gamelog.js → COLLEGE_GAMELOG.s[Jahr][rawId] =
#    [gp, tgtShare, tgtShareGP, ydShareGP, tdShareGP]
#  Abgeschlossene Jahre bleiben aus der bestehenden Datei, neu geholt wird die
#  laufende Saison (oder alles mit GAMELOG_REBUILD=1).
#  Usage: python3 sports/nfl/scripts/build-college-gamelog.py
# ============================================================
import json, os, subprocess, urllib.request, datetime
import pandas as pd

RAW = 'https://github.com/sportsdataverse/cfbfastR-data/raw/main/player_stats/parquet/player_stats_{}.parquet'
OUT = 'sports/nfl/data/college-gamelog.js'
CACHE = os.environ.get('CFBFASTR_CACHE', '/tmp/cfbfastr-cache')
FIRST = 2014
os.makedirs(CACHE, exist_ok=True)


def load_js(path, name):
    out = subprocess.run(['node', '-e', f"const fs=require('fs');process.stdout.write(JSON.stringify(new Function(fs.readFileSync('{path}','utf8')+';return {name}')()))"],
                         capture_output=True, text=True, check=True).stdout
    return json.loads(out)


def parquet(year, fresh):
    f = os.path.join(CACHE, f'player_stats_{year}.parquet')
    local = os.environ.get('CFBFASTR_DIR')  # optional: lokaler Klon
    if local and os.path.exists(os.path.join(local, f'player_stats_{year}.parquet')):
        return pd.read_parquet(os.path.join(local, f'player_stats_{year}.parquet'))
    if fresh or not os.path.exists(f):
        with urllib.request.urlopen(RAW.format(year), timeout=300) as r, open(f, 'wb') as o:
            o.write(r.read())
    return pd.read_parquet(f)


def season_shares(df, ids):
    cols = ['game_id', 'team', 'reception_player_id', 'reception_yds', 'yards_to_goal', 'touchdown_player_id', 'target_player_id',
            'completion_player_id', 'incompletion_player_id', 'rush_player_id']
    d = df[cols].copy()
    # Bei Incompletions steht in "team" manchmal die Defense (Zeile mit Pass Breakup). Das Angriffsteam kommt
    # deshalb aus den Catches (Fänger und Werfer) bzw. Läufen desselben Spiels.
    off = {}
    for col in ('reception_player_id', 'completion_player_id', 'rush_player_id'):
        z = d[d[col].notna()]
        for g, pid, t in zip(z.game_id.values, z[col].values, z.team.values):
            off.setdefault((int(g), int(pid)), t)
    tgt_rows = d[d.target_player_id.notna()]
    d.loc[tgt_rows.index, 'team'] = [off.get((int(g), int(t))) or off.get((int(g), int(q))) if q == q else off.get((int(g), int(t)))
                                    for g, t, q in zip(tgt_rows.game_id.values, tgt_rows.target_player_id.values, tgt_rows.incompletion_player_id.values)]
    rec = d[d.reception_player_id.notna()].copy()
    rec['pid'] = rec.reception_player_id.astype('int64').astype(str)
    rec['yds'] = rec.reception_yds.fillna(0)
    rec['td'] = (rec.touchdown_player_id.notna() & (rec.yds >= rec.yards_to_goal)).astype(int)
    rec['tgt'] = 1
    inc = d[d.target_player_id.notna() & d.team.notna()].copy()
    inc['pid'] = inc.target_player_id.astype('int64').astype(str)
    inc['yds'] = 0; inc['td'] = 0; inc['tgt'] = 1
    plays = pd.concat([rec[['game_id', 'team', 'pid', 'yds', 'td', 'tgt']], inc[['game_id', 'team', 'pid', 'yds', 'td', 'tgt']]])
    team_g = plays.groupby(['game_id', 'team'])[['yds', 'td', 'tgt']].sum().rename(columns=lambda c: 'tm_' + c)
    team_s = plays.groupby('team')[['tgt']].sum().rename(columns={'tgt': 'tms_tgt'})
    pg = plays[plays.pid.isin(ids)].groupby(['pid', 'game_id', 'team'])[['yds', 'td', 'tgt']].sum().reset_index()
    pg = pg.join(team_g, on=['game_id', 'team'])
    # Hauptteam der Saison (meiste Targets) für den Saison-Target-Share
    main = pg.groupby(['pid', 'team']).tgt.sum().reset_index().sort_values('tgt').drop_duplicates('pid', keep='last').set_index('pid').team
    s = pg.groupby('pid').agg(gp=('game_id', 'nunique'), yds=('yds', 'sum'), td=('td', 'sum'), tgt=('tgt', 'sum'),
                              tm_yds=('tm_yds', 'sum'), tm_td=('tm_td', 'sum'), tm_tgt=('tm_tgt', 'sum'))
    s['team'] = main
    s = s.join(team_s, on='team')
    pct = lambda a, b: (100 * a / b.where(b > 0)).round(1)
    s['tgtShare'] = pct(s.tgt, s.tms_tgt)
    s['tgtShareGP'] = pct(s.tgt, s.tm_tgt)
    s['ydShareGP'] = pct(s.yds, s.tm_yds)
    s['tdShareGP'] = pct(s.td, s.tm_td).fillna(0)
    out = {}
    for pid, r in s.iterrows():
        # x.0 als Ganzzahl schreiben (wie JSON aus Node), sonst sähe jeder Lauf eine Änderung
        out[pid] = [int(r.gp)] + [None if pd.isna(r[k]) else (int(r[k]) if float(r[k]).is_integer() else float(r[k])) for k in ('tgtShare', 'tgtShareGP', 'ydShareGP', 'tdShareGP')]
    return out


def main():
    S = load_js('sports/nfl/data/college-scouting.js', 'COLLEGE_SCOUTING')
    current = int(S['meta']['currentSeason'])
    rebuild = os.environ.get('GAMELOG_REBUILD') == '1'
    old = load_js(OUT, 'COLLEGE_GAMELOG') if os.path.exists(OUT) and not rebuild else {'s': {}}
    res = dict(old.get('s', {}))
    for y in range(FIRST, current + 1):
        ids = {str(r['rawId']) for pos in ('WR', 'TE', 'RB') for r in S['seasons'].get(str(y), {}).get(pos, [])}
        if str(y) in res and y != current and not rebuild:
            continue
        try:
            df = parquet(y, fresh=(y == current))
        except Exception as e:
            print(f'{y}: nicht geladen ({e})'); continue
        res[str(y)] = season_shares(df, ids)
        print(f'{y}: {len(res[str(y)])} von {len(ids)} Spieler-Saisons, Wochen bis {int(df.week.max())}')
    meta = {'builtAt': datetime.date.today().isoformat(), 'source': 'cfbfastR-data player_stats (sportsdataverse)',
            'fields': ['gp', 'tgtShare', 'tgtShareGP', 'ydShareGP', 'tdShareGP'], 'first': FIRST, 'current': current}
    body = ('// AUTO-GENERIERT von sports/nfl/scripts/build-college-gamelog.py. Nicht von Hand editieren.\n'
            '// COLLEGE_GAMELOG.s[Jahr][CFBD-rawId] = [gp, tgtShare, tgtShareGP, ydShareGP, tdShareGP] (Prozent)\n'
            f'const COLLEGE_GAMELOG = {json.dumps({"meta": meta, "s": res}, separators=(",", ":"))};\n')
    before = open(OUT, encoding='utf-8').read() if os.path.exists(OUT) else ''
    if before and before.split('"s":', 1)[-1] == body.split('"s":', 1)[-1]:
        print('Keine Änderungen.'); return
    with open(OUT, 'w', encoding='utf-8') as f: f.write(body)
    print('geschrieben', OUT, os.path.getsize(OUT) // 1024, 'KB')


if __name__ == '__main__':
    main()
