#!/usr/bin/env python3
# ============================================================
#  Big Board: projizierte NBA-Stats + NBA-Archetyp aus der College-Produktion
# ============================================================
#  Lokal ausführen (pandas/sklearn, rund 30 Sekunden), jährlich nach train-prospect-model.py:
#    python3 sports/cbb/scripts/model/train-nba-statline.py
#  Schreibt sports/cbb/scripts/model/nba-statline-model.json. Damit rechnet
#  sports/cbb/scripts/build-bigboard-profiles.js im CBB Sync (ohne Python).
#
#  Idee wie bei den xStats: nicht die College-Zahl übernehmen, sondern das erwarten, was Spieler mit
#  diesem Profil in der NBA wirklich gebracht haben (Dreier z. B. aus Versuchen, Quote UND Freiwurfquote).
#
#  Trainings-Zeile = letzte College-Saison 2010–2025 (Barttorvik, Profil wie im Draft-Modell),
#  Ziel = Stats pro 36 Min. der ersten 4 NBA-Jahre (BBM, minutengewichtet, mind. 500 Min.), relativ zum
#  Liga-Schnitt der jeweiligen Saison (sonst steckte der Dreier-Boom im Modell). Gilt also, FALLS er es
#  in die NBA schafft. Ob er es schafft, sagt die NBA-DNA.
#  Archetyp: 9 Gruppen aus echten NBA-Saisons (k-Means auf 8 Kategorien). Chance je Gruppe = Projektion plus
#  400 gezogene echte Fehler des Modells.
#  Backtest: trainiert auf Jahrgänge bis 2016, geprüft an 2017–2025.
# ============================================================
import os, json, importlib.util, warnings
import numpy as np, pandas as pd
from sklearn.cluster import KMeans
from sklearn.linear_model import Ridge
from sklearn.model_selection import KFold
from sklearn.preprocessing import StandardScaler

warnings.filterwarnings('ignore')
HERE = os.path.dirname(os.path.abspath(__file__))
_s = importlib.util.spec_from_file_location('tpm', os.path.join(HERE, 'train-prospect-model.py'))
t = importlib.util.module_from_spec(_s); _s.loader.exec_module(t)
OUT = os.path.join(HERE, 'nba-statline-model.json')

ST = ['pts', 'tpm', 'reb', 'ast', 'stl', 'blk', 'to']          # Zählstats: relativ zum Liga-Schnitt (1 = Schnitt)
PC = ['fgPct', 'ftPct']                                       # Quoten: Prozentpunkte über/unter Liga-Schnitt
F = ['pts', 'tpm', 'reb', 'ast', 'stl', 'blk', 'fgPct', 'ftPct']  # Archetyp-Merkmale
ROOTED = ['reb', 'ast', 'stl', 'blk']                         # schiefe Verteilungen → Wurzel
FULL = list(dict.fromkeys(t.FEATS + t.CATF_EXTRA)) + ['isG', 'isB']
# Wenige, passende Merkmale schlagen im Backtest das volle Paket bei diesen Kategorien, sonst alle Merkmale
SMALL = {'tpm': ['tpm40', 'tpa40', 'tpPct', 'ftPct'], 'reb': ['reb40', 'orbPct', 'drbPct', 'htIn'], 'ast': ['ast40', 'astPct', 'usg'],
         'stl': ['stl40', 'stlPct'], 'blk': ['blk40', 'blkPct', 'htIn'], 'ftPct': ['ftPct', 'tpPct', 'tpa40', 'htIn']}
SPEC = {c: ((SMALL[c] + ['isG', 'isB'], 5) if c in SMALL else (FULL, 30)) for c in ST + PC + ['mpg']}
HI, LO = 0.70, 0.30                                           # ab hier gilt eine Kategorie als Stärke/Schwäche
# College-Merkmale für „Stärken/Schwächen heute“
TRAITS = ['pts40', 'usg', 'ts', 'rimPct', 'rimRate', 'tpm40', 'tpPct', 'ftPct', 'ftr', 'astPct', 'toPct', 'orbPct', 'drbPct', 'stlPct', 'blkPct', 'dbpm', 'htIn', 'age']


def nba_levels(NBA):
    lev, rot = {}, []
    for y in NBA:
        q = [r for r in NBA[y] if r.get('games', 0) >= (35 if y == 2020 else 40) and r['min'] >= 18]
        w = [r['games'] * r['min'] for r in q]
        lev[y] = {c: float(np.average([36 * r[c] / r['min'] for r in q], weights=w)) for c in ST}
        for c in PC: lev[y][c] = float(np.mean([r[c] for r in q]))
        for r in q:
            rot.append(dict(name=r['name'], y=y, mpg=r['min'], **{c: 36 * r[c] / r['min'] / lev[y][c] for c in ST}, **{c: r[c] - lev[y][c] for c in PC}))
    return lev, pd.DataFrame(rot)


def outcomes(T, NBA, lev):
    first, seas = {}, {}
    for y in sorted(NBA):
        for r in NBA[y]:
            if r.get('games'):
                k = t.nkey(r['name']); first.setdefault(k, y); seas.setdefault(k, {})[y] = r
    R = T[(T['min'] >= 200)].copy(); R['k'] = R['name'].map(t.nkey)
    R = R[R.groupby(['k', 'year']).pid.transform('count') == 1]
    rows = {}
    for i, r in R.iterrows():
        if r.k not in first or first[r.k] <= r.year: continue
        S = [(y, seas[r.k][y]) for y in range(r.year + 1, r.year + 5) if y in seas[r.k]]
        m = sum(s['games'] * s['min'] for _, s in S)
        if m < 500: continue
        o = {c: sum(36 * s[c] * s['games'] / lev[y][c] for y, s in S) / m for c in ST}
        for c in PC:
            fs = [(y, s) for y, s in S if s[c] > 0]; mm = sum(s['games'] * s['min'] for _, s in fs)
            o[c] = sum((s[c] - lev[y][c]) * s['games'] * s['min'] for y, s in fs) / mm if mm else np.nan
        o['mpg'] = m / sum(s['games'] for _, s in S); o['w'] = min(m, 4000) ** 0.5
        rows[i] = o
    return pd.DataFrame(rows).T


def main():
    D = t.load(); cage = t.class_age(D)
    pool = D[(D.minPct >= 20) & (D.gp >= 8)]
    means = {c: float(pool[c].mean()) for c in t.RATES + ['htIn']}
    D['L'] = D.groupby('pid').year.transform('max')
    T = D[(D.year == D.L) & D.year.between(2010, t.LAST_DRAFT - 1) & (D.gp >= 5)].copy()
    NBA = t.load_nba(); lev, Q = nba_levels(NBA); last = max(NBA)
    Y = outcomes(T, NBA, lev)
    X = t.profiles(D, T.loc[Y.index], cage, means)
    yr, b = T.loc[Y.index, 'year'], T.loc[Y.index, 'bucket']
    X['isG'] = (b == 'G').astype(float); X['isB'] = (b == 'B').astype(float)

    # ---------- Archetypen aus echten NBA-Saisons ----------
    def az(df):
        q = df[F].fillna(0).copy()
        for c in ROOTED: q[c] = np.sqrt(q[c].clip(lower=0))
        return q
    raw = az(Q); mu, sd = raw.mean(), raw.std(); lab = lambda df: ((az(df) - mu) / sd).values
    km = KMeans(9, n_init=20, random_state=1).fit(lab(Q)); C = pd.DataFrame(km.cluster_centers_, columns=F)
    # Gruppen über ihr Profil benennen, nicht über die (zufällige) Nummer
    left = set(range(9)); name = {}
    def take(key, score):
        i = max(left, key=lambda j: score(C.loc[j])); left.discard(i); name[i] = key
    take('star', lambda r: r.pts + r.ast * .3); take('rim', lambda r: r.fgPct + r.blk); take('steals', lambda r: r.stl + r.ast)
    take('pg', lambda r: r.ast); take('shooter', lambda r: r.tpm); take('big', lambda r: r.reb + r.pts); take('energy', lambda r: r.reb - r.tpm)
    take('allround', lambda r: r.pts); take('role', lambda r: -r.pts)
    Q['a'] = [name[i] for i in km.labels_]
    keys = ['star', 'pg', 'steals', 'shooter', 'role', 'allround', 'energy', 'big', 'rim']
    order = [next(i for i in name if name[i] == k) for k in keys]; cen = km.cluster_centers_[order]
    ex = {}
    for k in keys:
        g = Q[(Q.y >= last - 1) & (Q.a == k)].copy(); i = keys.index(k)
        g['d'] = ((lab(g) - cen[i]) ** 2).sum(1); ex[k] = g.sort_values('d').name.drop_duplicates().head(12).tolist()
        print(f'{k:9} n {int((Q.a == k).sum()):4} ', {f: round(float(cen[i][j]), 1) for j, f in enumerate(F)}, '|', ', '.join(ex[k][:8]))
    near = lambda Z: ((Z[:, None] - cen[None]) ** 2).sum(2).argmin(1)

    # ---------- Regression je Stat ----------
    def fit(c, tr):
        cols, al = SPEC[c]; A = tr & Y[c].notna(); w = Y.w[A]
        s = StandardScaler().fit(X.loc[A, cols]); m = Ridge(alpha=al * w.mean()).fit(s.transform(X.loc[A, cols]), Y.loc[A, c], sample_weight=w)
        return cols, s, m
    pred = lambda f, idx: pd.Series(f[2].predict(f[1].transform(X.loc[idx, f[0]])), index=X.index[idx])
    ALL = list(SPEC)
    def mc(P, res, n=400, seed=0):
        rs = np.random.default_rng(seed); Z = lab(P)
        return np.stack([np.bincount(near(z + res[rs.integers(0, len(res), n)]), minlength=9) / n for z in Z])
    def oof(idx):
        P = pd.DataFrame(index=X.index[idx], columns=ALL, dtype=float); ii = np.where(idx)[0]
        for a, z in KFold(10, shuffle=True, random_state=3).split(ii):
            A = np.zeros(len(X), bool); A[ii[a]] = True; Bm = np.zeros(len(X), bool); Bm[ii[z]] = True
            for c in ALL: P.loc[X.index[Bm], c] = pred(fit(c, pd.Series(A, index=X.index)), pd.Series(Bm, index=X.index)).values
        return P

    tr, te = yr <= 2016, yr >= 2017
    print(f'Training {len(Y)} Spieler · Backtest {int(tr.sum())} → {int(te.sum())}')
    P = pd.DataFrame({c: pred(fit(c, tr), te) for c in ALL}); ref = Q[Q.y >= last - 2]; bt = {}
    pctl = lambda s, v: np.searchsorted(np.sort(s), v) / len(s)
    RAW = {'pts': 'pts40', 'tpm': 'tpm40', 'reb': 'reb40', 'ast': 'ast40', 'stl': 'stl40', 'blk': 'blk40'}
    for c in ALL:
        ok = te & Y[c].notna(); y = Y.loc[ok, c]; p = P.loc[y.index, c]; k = lev[last][c] if c in ST else 1; w = Y.w[ok]
        o = {'r': round(float(np.corrcoef(p, y)[0, 1]), 2), 'mae': round(float(k * np.average(abs(p - y), weights=w)), 2)}
        g = b[ok].map(Y[c][tr].groupby(b[tr]).mean()); o['maeGroup'] = round(float(k * np.average(abs(g - y), weights=w)), 2)
        if c in RAW:  # College-Zahl unverändert übernommen (pro 36), in echten Einheiten der jeweiligen Liga
            lv = np.array([np.mean([lev[j][c] for j in range(q + 1, q + 5) if j in lev]) for q in yr[ok]])
            o['maeRaw'] = round(float(np.average(abs(0.9 * X.loc[y.index, RAW[c]] - y * lv), weights=w)), 2)
        if c != 'mpg':
            pp, yy = pctl(ref[c], p), pctl(ref[c], y); low = c == 'to'
            hi, lo = (pp <= LO, pp >= HI) if low else (pp >= HI, pp <= LO); up = (yy < .5) if low else (yy > .5)
            o['hi'] = [int(hi.sum()), round(float(np.mean(up[hi])), 2)]; o['lo'] = [int(lo.sum()), round(float(np.mean(~up[lo])), 2)]
        bt[c] = o; print(f'{c:6}', o)
    trueA = near(lab(Y[te])); G = mc(P, lab(Y[tr]) - lab(oof(tr))); od = np.argsort(-G, 1)
    hit = lambda n, O: round(float(np.mean([trueA[i] in O[i][:n] for i in range(len(trueA))])), 2)
    lt = near(lab(Y[tr])); base = np.stack([np.argsort(-np.bincount(lt[(b[tr] == q).values], minlength=9)) for q in b[te]])
    arch = {'top1': hit(1, od), 'top2': hit(2, od), 'top3': hit(3, od), 'base1': hit(1, base), 'base2': hit(2, base), 'n': int(te.sum())}
    print('Archetyp', arch)

    # ---------- Endmodell ----------
    allr = pd.Series(True, index=X.index); models = {}
    O = oof(allr)
    for c in ALL:
        cols, s, m = fit(c, allr); e = (O[c] - Y[c]).dropna()
        models[c] = {'feats': cols, 'mean': s.mean_.round(6).tolist(), 'scale': s.scale_.round(6).tolist(), 'coef': m.coef_.round(6).tolist(), 'icpt': round(float(m.intercept_), 6),
                     'err': round(float(np.quantile(abs(e), 0.8) * (lev[last][c] if c in ST else 1)), 3)}  # 80 % der Fehler sind kleiner
    qs = np.linspace(0, 1, 101)
    dr = D[(D.year == D.L) & D.year.between(2010, t.LAST_DRAFT) & D.pick.notna() & (D['min'] >= 300)]
    DP = t.profiles(D, dr, cage, means)
    traits = {g: {c: DP.loc[dr.bucket == g, c].quantile(qs[::5]).round(4).tolist() for c in TRAITS} for g in ['G', 'W', 'B']}
    model = {'built': pd.Timestamp.now().strftime('%Y-%m-%d'), 'n': int(len(Y)), 'nTest': int(te.sum()), 'years': [2010, t.LAST_DRAFT - 1], 'level': {c: round(v, 4) for c, v in lev[last].items()}, 'levelSeason': last,
             'models': models, 'backtest': bt, 'hi': HI, 'lo': LO, 'ref': {c: ref[c].quantile(qs).round(4).tolist() for c in ST + PC},
             'arch': {'feats': F, 'rooted': ROOTED, 'mu': mu.round(5).tolist(), 'sd': sd.round(5).tolist(), 'keys': keys, 'centers': cen.round(4).tolist(),
                      'res': (lab(Y) - lab(O)).round(2).tolist(), 'examples': ex, 'backtest': arch},
             'traits': traits, 'nTraits': {g: int((dr.bucket == g).sum()) for g in traits}}
    with open(OUT, 'w') as f: json.dump(model, f, separators=(',', ':'), ensure_ascii=False)
    print(f'→ {os.path.relpath(OUT)} ({os.path.getsize(OUT) // 1024} KB)')
    if os.environ.get('DUMP'):
        json.dump({str(T.loc[i, 'pid']): {c: round(float(models[c]['icpt'] + sum((X.loc[i, f] - a) / s * k for f, a, s, k in zip(models[c]['feats'], models[c]['mean'], models[c]['scale'], models[c]['coef']))), 4) for c in ALL} for i in X.index if yr[i] == 2025}, open(os.environ['DUMP'], 'w'))


if __name__ == '__main__':
    main()
