"""stift.py: das Zeichenwerkzeug für alle Figuren im neuen Stil (ab v36). Nichts davon stammt aus Tuxemon.
Eine Figur besteht aus Teilen (Fläche oder Strang), die von hinten nach vorn übereinander liegen. Licht kommt von links oben, jede Farbe hat fünf
feste Stufen, um die Figur läuft eine schwarze Kontur, zwischen den Teilen eine dunkle Linie. Koordinaten sind Pixel im Bild 64 x 64, das Tier schaut
nach links. Dieselbe Zeichnung liefert alle Ansichten: vorn, klein (für die Leiste), hinten (gespiegelt, nah dran, unten beschnitten) und das Symbol (nur Kopf)."""
import numpy as np, cv2, math, colorsys
from PIL import Image
S = 8
SCHWARZ = (16, 14, 24)
LICHT = np.array([-.52, -.66, .55]); LICHT /= np.linalg.norm(LICHT)
def H(s): s = s.lstrip('#'); return tuple(int(s[i:i + 2], 16) for i in (0, 2, 4))
def F(*q): return [H(c) for c in q]          # Farbreihe: Linie, Schatten, Grund, Licht, Glanz
def R(c, k=1, hell=1):
    """Farbreihe aus einem Grundton: Schatten wandern Richtung Blau, Lichter Richtung Gelb. k = Kontrast"""
    r, g, b = (H(c) if isinstance(c, str) else c); h, s, v = colorsys.rgb_to_hsv(r / 255, g / 255, b / 255)
    def zu(h, ziel, d):
        w = ((ziel - h + .5) % 1) - .5; return (h + max(-d, min(d, w))) % 1
    def m(h, s, v): return tuple(min(255, max(0, round(x * 255 / 4) * 4)) for x in colorsys.hsv_to_rgb(h, min(1, max(0, s)), min(1, max(0, v))))
    if s < .12: st = s + .1; return [m(zu(h, .7, .2) if s > .03 else .7, .3, v * .28 + .04), m(.68 if s < .03 else h, st, v * (1 - .32 * k)), m(h, s, v), m(h, s * .5, min(1, v * 1.16 + .05)), m(h, s * .2, min(1, v * 1.3 + .14))]
    return [m(zu(h, .72, .07), min(1, s * 1.05 + .1), v * .3 + .03), m(zu(h, .7, .035), min(1, s * 1.08 + .04), v * (1 - .33 * k)), m(h, s, v),
            m(zu(h, .14, .03), s * (.78 if v > .8 else .86), min(1, v * 1.2 + .06) * hell if v < .9 else 1), m(zu(h, .15, .06), s * .42, 1)]
def kurve(pts, zu=False, n=14):
    """Weiche Kurve durch die Punkte. Punkt mit drittem Wert 'e' ist eine Ecke."""
    P = [(p[0], p[1]) for p in pts]; E = [len(p) > 2 and p[2] == 'e' for p in pts]; k = len(P); out = []
    for i in (range(k) if zu else range(k - 1)):
        a, b = np.array(P[i], float), np.array(P[(i + 1) % k], float)
        p0 = np.array(P[(i - 1) % k] if zu or i > 0 else P[i], float); p3 = np.array(P[(i + 2) % k] if zu or i + 2 < k else P[(i + 1) % k], float); L = np.linalg.norm(b - a)
        def tang(u, v):
            t = v - u; m = np.linalg.norm(t); return t / m * L if m > 1e-6 else t
        m1 = (b - a) * .9 if E[i] else tang(p0, b); m2 = (b - a) * .9 if E[(i + 1) % k] else tang(a, p3); t = np.arange(n)[:, None] / n
        out.append((2 * t ** 3 - 3 * t ** 2 + 1) * a + (t ** 3 - 2 * t ** 2 + t) * m1 + (-2 * t ** 3 + 3 * t ** 2) * b + (t ** 3 - t ** 2) * m2)
    if not zu: out.append(np.array([P[-1]], float))
    return np.concatenate(out)
def woelben(m):
    """Fläche aufblasen: der Laplace ist überall -1, Höhe = 2 mal Wurzel. Ein Kreis wird zur Halbkugel."""
    K = 4; k = cv2.resize(m, (m.shape[1] // K, m.shape[0] // K), interpolation=cv2.INTER_AREA); inn = k > 127; ys, xs = np.where(inn); Z = np.zeros(inn.shape, np.float32)
    if len(ys):
        y0, y1, x0, x1 = ys.min(), ys.max() + 1, xs.min(), xs.max() + 1; q = np.pad(inn[y0:y1, x0:x1], 1); d = cv2.distanceTransform(q.astype(np.uint8), cv2.DIST_L2, 5); u = d * max(d.max(), 1) * .5; f = q.astype(np.float32)
        kern = np.array([[0, .25, 0], [.25, 0, .25], [0, .25, 0]], np.float32)
        for _ in range(260): u = (cv2.filter2D(u, -1, kern, borderType=cv2.BORDER_CONSTANT) + .25) * f
        Z[y0:y1, x0:x1] = 2 * np.sqrt(np.maximum(u, 0))[1:-1, 1:-1]
    return cv2.resize(Z, (m.shape[1], m.shape[0]), interpolation=cv2.INTER_LINEAR) * K
AUGEN = {  # K Kontur, W Weiß, I Iris. nah = das vordere Auge im Halbprofil, fern = das hintere
    'boese': (["....KK", "..KKKK", "KKKIIK", "KIKWIK", ".IKKI.", "..KK.."], ["KK...", "KKKK.", "KIIKK", ".WKIK", ".KKI."]),
    'profil': ([".....KKK", "..KKKKK.", "KKKIIIK.", ".KIIKIK.", "..IIKI..", "...II..."], None),
    'schmal': (["...KKK", ".KKKKK", "KKIKIK", ".KIKI."], ["KKK..", "KKKKK", "KIKK.", ".IK.."]),
    'rund': ([".KKKK.", "KWWKKK", "KWKKKK", "KKKKKK", "KKKIKK", "KIIIIK", ".KKKK."], [".KKK", "KWWK", "KWKK", "KKKK", "KKIK", "KIIK", ".KK."]),
    'klein': ([".KKK.", "KWKKK", "KKKKK", "KIIIK", ".KKK."], [".KK", "KWK", "KKK", "KIK", ".KK"]),
    'punkt': (["KW", "KK", "KK"], ["WK", "KK", "KK"]),
    'weiss': ([".KKKK.", "KWWWWK", "KWKIWK", "KWKKWK", ".KKKK."], [".KKK", "KWWK", "KKIK", "KKKK", ".KK."]),
    'zu': (["K...K", ".KKK."], ["K..K", ".KK."]), 'froh': ([".KKK.", "K...K"], [".KK.", "K..K"]), 'muede': (["KKKKKK", "KIIKIK", ".KKKK."], ["KKKK", "KIKK", ".KK."])}
class Nr(int):
    """Nummer eines Teils. Gilt als falsch, damit man Zeichenbefehle mit 'or' aneinanderhängen kann."""
    __bool__ = lambda s: False
class Blatt:
    def __init__(s, w=64, h=64, z=1, dx=0, dy=0, spiegel=False, ansicht='vorn'):
        s.w, s.h, s.z, s.dx, s.dy, s.sp, s.ansicht = w, h, z, dx, dy, spiegel, ansicht; s.teile = []; s.nach = []; s.kopf = False; s.hinten = ansicht == 'hinten'; s.gz = 1; s.vx = s.vy = 0
    # ---- Koordinaten ----
    def P(s, pts):
        a = np.array([(p[0], p[1]) for p in pts], float) * s.gz + (s.vx, s.vy)
        if s.sp: a[:, 0] = 64 - a[:, 0]
        return a * s.z + (s.dx, s.dy)
    def _maske(s, poly, fertig=False):
        q = np.asarray(poly, float) if fertig else s.P(poly); m = np.zeros((s.h * S, s.w * S), np.uint8); cv2.fillPoly(m, [np.round(q * S * 16).astype(np.int32)], 255, lineType=cv2.LINE_8, shift=4); return m
    # ---- Teile ----
    def f(s, pts, mat, **k):
        """Geschlossene weiche Form. (x, y, 'e') ist eine Ecke."""
        return s._dazu(s._maske(kurve(pts, True)), mat, **k)
    def e(s, pts, mat, **k): return s._dazu(s._maske(pts), mat, **k)
    def s(s, pts, mat, **k):
        """Strang mit wechselnder Dicke: Punkte (x, y, radius)."""
        P = np.array(pts, float); c = kurve([(x, y) for x, y, _ in P], False, 18); t = np.linspace(0, len(P) - 1, len(c)); r = np.interp(t, range(len(P)), P[:, 2]) * s.z * s.gz; c = s.P(c); m = np.zeros((s.h * S, s.w * S), np.uint8)
        for i in range(len(c)):
            cv2.circle(m, tuple(int(round(v * S * 16)) for v in c[i]), max(1, int(round(r[i] * S * 16))), 255, -1, cv2.LINE_8, 4)
            if i:
                a, b = c[i - 1], c[i]; d = b - a; L = np.linalg.norm(d)
                if L > 1e-6: n = np.array([-d[1], d[0]]) / L; cv2.fillPoly(m, [np.round(np.array([a + n * r[i - 1], b + n * r[i], b - n * r[i], a - n * r[i - 1]]) * S * 16).astype(np.int32)], 255, cv2.LINE_8, 4)
        return s._dazu(m, mat, **k)
    def k(s, x, y, rx, mat, ry=None, w=0, **k):
        t = np.linspace(0, 2 * math.pi, 48, endpoint=False); ry = ry or rx; c, d = math.cos(w), math.sin(w)
        return s._dazu(s._maske(np.stack([x + rx * np.cos(t) * c - ry * np.sin(t) * d, y + rx * np.cos(t) * d + ry * np.sin(t) * c], 1)), mat, **k)
    def _dazu(s, m, mat, hoch=1, gr=None, linie='farbe', schatten=1.4, glanz=False, hell=0, auf=None):
        """hoch: wie rund (0 = flach). gr: Teile derselben Gruppe bekommen keine Linie dazwischen. linie: 'farbe', 'schwarz' oder None. schatten: Schlagschatten auf das Teil dahinter."""
        if auf is not None: m = cv2.bitwise_and(m, s.teile[auf]['m'])
        i = len(s.teile); s.teile.append(dict(m=m, mat=mat, hoch=hoch, gr=gr if gr is not None else ('t', i), linie=linie, schatten=schatten * s.z, glanz=glanz, hell=hell, kopf=s.kopf)); return Nr(i)
    def fl(s, auf, pts, mat, eck=False):
        """Andere Farbe auf einem Teil, die Wölbung bleibt die des Teils."""
        for a in (auf if isinstance(auf, (list, tuple)) else [auf]): s.nach.append(('fleck', a, s._maske(pts if eck else kurve(pts, True)), mat, s.kopf))
    def t(s, auf, pts, d, eck=False): s.nach.append(('ton', auf, s._maske(pts if eck else kurve(pts, True)), d, s.kopf))
    def l(s, pts, farbe='linie', auf=None): s.nach.append(('strich', s.P(kurve(pts, False, 24) if len(pts) > 2 else [np.array(pts[0], float) + (np.array(pts[1], float) - np.array(pts[0], float)) * t for t in np.linspace(0, 1, 60)]), farbe, auf, s.kopf))
    def p(s, x, y, zeilen, /, **f):
        """Pixel von Hand. Beim Spiegeln wird auch das Muster gespiegelt. '_' löscht."""
        w, h = max(map(len, zeilen)), len(zeilen); X, Y = s.P([(x + w / 2, y + h / 2)])[0]; Z = [z.ljust(w, '.') for z in zeilen]
        if s.sp: Z = [z[::-1] for z in Z]
        s.nach.append(('px', int(round(X - w / 2)), int(round(Y - h / 2)), Z, f, s.kopf))
    def auge(s, x, y, art='boese', iris='#f8c020', fern=False, weiss=(255, 255, 255), k=SCHWARZ):
        """x, y = Mitte des Auges"""
        m = AUGEN[art][1 if fern and AUGEN[art][1] else 0]; f = dict(I=H(iris) if isinstance(iris, str) else iris, W=weiss, K=k)
        if s.ansicht == 'symbol' and len(m[0]) > 4: m = {'rund': [".KK", "WKK", "KKK", "KIK"], 'klein': ["WK", "KK", "IK"], 'boese': ["..KK", "KKIK", ".IKK"], 'profil': ["..KK", "KKIK", ".IKK"], 'schmal': [".KKK", "KIK."], 'weiss': ["KWWK", "KKWK", ".KK."]}.get(art, m)
        X, Y = s.P([(x, y)])[0]; w, h = max(map(len, m)), len(m); Z = [z.ljust(w, '.') for z in m]
        if s.sp: Z = [z[::-1] for z in Z]
        s.nach.append(('px', int(round(X - w / 2)), int(round(Y - h / 2)), Z, f, True))
    # ---- Bausteine ----
    def krallen(s, pts, L=3.4, mat=None, r=1.1, w=100):
        """Krallen an den Punkten, w = Richtung in Grad (90 = nach unten, 180 = nach links)"""
        a = math.radians(w); mat = mat or F('#282040', '#b0a8c0', '#f0ecf4', '#ffffff', '#ffffff')
        for x, y in pts: q = np.array([-math.sin(a), math.cos(a)]) * r; d = np.array([math.cos(a), math.sin(a)]) * L; o = np.array([x, y]); s.e([o + q, o - q, o + d], mat, hoch=0, schatten=.6)
    def fluegel(s, schulter, ell, hand, spitzen, mat, lage=1, dick=2.6, bis=.92, **k):
        """Schwungfedern als Stränge vom Arm aus, die inneren liegen vorn. Gibt die Nummern zurück."""
        arm = kurve([schulter, ell, hand], False, 20); n = len(spitzen); ids = []; k = {'hoch': .55, 'schatten': .8, **k}
        for i, (x, y) in enumerate(spitzen):
            t = 1 - (i / max(1, n - 1)) ** 1.15 * bis; a = arm[int(t * (len(arm) - 1))]; d = np.array([x, y]) - a; L = np.linalg.norm(d); d /= L; q = np.array([-d[1], d[0]]) * lage * L * .09; m1 = a + d * L * .35 + q; m2 = a + d * L * .72 + q * 1.1
            ids.append(s.s([(a[0], a[1], 1.6), (m1[0], m1[1], dick), (m2[0], m2[1], dick * .92), (x, y, .7)], mat, **k))
        return ids
    def kristall(s, fuss, spitze, dick, hellseite, dunkel, knick=.6, **k):
        a, o = np.array(fuss, float), np.array(spitze, float); d = o - a; L = np.linalg.norm(d); d /= L; q = np.array([-d[1], d[0]]) * dick
        if (q[0] > 0) != s.sp: q = -q
        c = a + d * L * knick; k.setdefault('linie', 'schwarz'); i = s.e([a + q * .8, c + q, o + d * 1.2 + q * .1, o + d * 1.2 - q * .1, c - q, a - q * .8], hellseite, hoch=0, hell=.02, **k)
        s.fl(i, [a + q * -.1, c - q * .1, o + d * 1.2, c - q * 1.3, a - q], dunkel, eck=True); s.t(i, [a + q * 1.2, c + q * 1.2, o + d, c + q * .4, a + q * .4], .55, eck=True); return i
    def flamme(s, aussen, innen, hoch=.45, a=None, i=None, **k):
        m = s.f(aussen, a or FL1, hoch=hoch, **k)
        if innen: s.fl(m, innen, i or FL2)
        return m
    # ---- Bild ----
    def malen(s, stufen=(.955, .70, .22)):
        W, Hh = s.w, s.h; nur = s.ansicht == 'symbol' and any(T['kopf'] for T in s.teile); ids = np.full((Hh * S, W * S), -1, np.int16); lum = np.zeros((Hh * S, W * S), np.float32); mid = np.zeros((Hh * S, W * S), np.int16); liste = []; fl = {}
        for q in s.nach:
            if q[0] in ('fleck', 'ton'): fl.setdefault(q[1], []).append(q)
        for i, T in enumerate(s.teile):
            if nur and not T['kopf']: continue
            m = T['m'] > 127
            if not m.any(): continue
            if T['hoch']: h = cv2.GaussianBlur(woelben(T['m']) * T['hoch'], (0, 0), 1.6); gx = cv2.Sobel(h, cv2.CV_32F, 1, 0, ksize=3) / 8; gy = cv2.Sobel(h, cv2.CV_32F, 0, 1, ksize=3) / 8
            else: gx = gy = np.zeros((Hh * S, W * S), np.float32)
            L = (-gx * LICHT[0] - gy * LICHT[1] + LICHT[2]) / np.sqrt(gx * gx + gy * gy + 1) + T['hell']
            if T['schatten']:
                d = T['schatten'] * S; sch = cv2.warpAffine(T['m'], np.float32([[1, 0, d * .55], [0, 1, d]]), (W * S, Hh * S)) > 127; z = sch & ~m & (ids >= 0)
                if z.any(): z &= ~np.isin(ids, [j for j, U in enumerate(s.teile[:i]) if U['gr'] == T['gr']]); lum[z] -= .5
            ids[m] = i; lum[m] = L[m]; liste.append(T['mat']); mid[m] = len(liste) - 1
            for q in fl.get(i, ()):
                z = (q[2] > 127) & m
                if q[0] == 'ton': lum[z] += q[3] * .4
                else: liste.append(q[3]); mid[z] = len(liste) - 1
        b = lambda a: a.reshape(Hh, S, W, S).transpose(0, 2, 1, 3).reshape(Hh * W, S * S); I, Lu, M = b(ids), b(lum), b(mid); da = (I >= 0).sum(1) * 2 >= S * S; aus = np.full(Hh * W, -1, int); ton = np.zeros(Hh * W); mm = np.zeros(Hh * W, int)
        for j in np.where(da)[0]: v = I[j]; w = v[v >= 0]; k = int(np.bincount(w).argmax()); z = v == k; aus[j] = k; ton[j] = Lu[j][z].mean(); mm[j] = np.bincount(M[j][z]).argmax()
        aus, ton, mm = aus.reshape(Hh, W), ton.reshape(Hh, W), mm.reshape(Hh, W); glz = np.array([T['glanz'] for T in s.teile] + [False]); st = np.where(ton > stufen[1], 3, np.where(ton > stufen[2], 2, 1)); st[(ton > stufen[0]) & glz[aus]] = 4
        V4 = ((1, 0), (-1, 0), (0, 1), (0, -1)); dr = lambda x, y: 0 <= x < W and 0 <= y < Hh; YX = [(y, x) for y in range(Hh) for x in range(W) if aus[y, x] >= 0]
        for _ in range(2):
            neu = st.copy()
            for y, x in YX:
                nb = [st[y + d, x + c] for c, d in V4 if dr(x + c, y + d) and aus[y + d, x + c] == aus[y, x]]
                if len(nb) >= 3 and st[y, x] not in nb: neu[y, x] = max(set(nb), key=nb.count)
            st = neu
        B = np.zeros((Hh, W, 4), np.uint8)
        for y, x in YX: B[y, x, :3] = liste[mm[y, x]][st[y, x]]; B[y, x, 3] = 255
        for y, x in YX:
            for c, d in V4:
                if dr(x + c, y + d) and aus[y + d, x + c] > aus[y, x]:
                    T = s.teile[aus[y + d, x + c]]
                    if T['gr'] == s.teile[aus[y, x]]['gr'] or not T['linie']: continue
                    B[y, x, :3] = SCHWARZ if T['linie'] == 'schwarz' else T['mat'][0]; break
        for q in s.nach:
            if q[0] != 'strich' or nur and not q[4]: continue
            P = []
            for X, Y in q[1]:
                p = (int(math.floor(X)), int(math.floor(Y)))
                if not P or P[-1] != p: P.append(p)
            j = 1
            while j < len(P) - 1:
                if abs(P[j - 1][0] - P[j + 1][0]) == 1 and abs(P[j - 1][1] - P[j + 1][1]) == 1: del P[j]
                else: j += 1
            nr = None if q[3] is None else q[3] if isinstance(q[3], (list, tuple)) else [q[3]]
            for X, Y in P:
                if dr(X, Y) and aus[Y, X] >= 0 and (nr is None or aus[Y, X] in nr): fa = q[2]; B[Y, X, :3] = liste[mm[Y, X]][{'linie': 0, 'schatten': 1, 'licht': 3}[fa]] if isinstance(fa, str) and fa in ('linie', 'schatten', 'licht') else H(fa) if isinstance(fa, str) else fa
        voll = B[:, :, 3] > 0; v = np.pad(voll, 1); rand = (v[2:, 1:-1] | v[:-2, 1:-1] | v[1:-1, 2:] | v[1:-1, :-2]) & ~voll; B[rand] = SCHWARZ + (255,)
        for q in s.nach:
            if q[0] != 'px' or nur and not q[5]: continue
            for j, z in enumerate(q[3]):
                for i, ch in enumerate(z):
                    X, Y = q[1] + i, q[2] + j
                    if ch in '. ' or not dr(X, Y): continue
                    if ch == '_': B[Y, X] = 0; continue
                    fa = q[4].get(ch) or dict(K=SCHWARZ, W=(248, 248, 248)).get(ch); B[Y, X, :3] = H(fa) if isinstance(fa, str) else fa; B[Y, X, 3] = 254 if ch == 'I' else 255   # 254 merkt sich die Iris, sie glüht bei Burnout-Formen
        return Image.fromarray(B, 'RGBA')
FL1 = F('#7a1410', '#d03018', '#f05820', '#f87828', '#ffb040'); FL2 = F('#c05010', '#f08820', '#f8b830', '#fce060', '#fffcc0')
MAUL = F('#300812', '#581020', '#8c1c2c', '#b03040', '#d86070'); ZUNGE = F('#601028', '#a02840', '#e05060', '#f88888', '#ffc0c0'); GELBS = F('#6a3008', '#c86810', '#f0a020', '#f8d450', '#fff8c0')
KRALLE = F('#282040', '#b0a8c0', '#f0ecf4', '#ffffff', '#ffffff'); NACHT = F('#0c0c18', '#1c1c30', '#30344c', '#545a74', '#9098b0'); KOHLE = F('#18101c', '#342c3a', '#544c58', '#847c88', '#d0c8cc'); WEISS = F('#2c3450', '#8696ba', '#c6d2e6', '#f0f4fa', '#ffffff')
CREME = F('#7a3a14', '#d08a2c', '#f2c048', '#fae890', '#fffce4'); ELFEN = F('#5a4838', '#b8a080', '#e8d8b0', '#fcf4d8', '#ffffff')
FIG = {}
def figur(name, zh=1.35, hx=0, hy=0, kopf=None):
    """Figur anmelden. zh, hx, hy = größte Vergrößerung und Versatz des Rückenbilds, kopf = Ausschnitt fürs Symbol, sonst passt er sich an"""
    def d(fn): FIG[name] = dict(fn=fn, zh=zh, hx=hx, hy=hy, kopf=kopf); return fn
    return d
def _kasten(name, art, nur=False):
    """Umriss aller Teile in Zeichenkoordinaten"""
    b = Blatt(96, 96, dx=16, dy=16, ansicht=art); FIG[name]['fn'](b); m = np.zeros((96 * S, 96 * S), np.uint8)
    for T in b.teile:
        if not nur or T['kopf']: m |= T['m']
    if not m.any(): return _kasten(name, art)
    y = np.where(m.any(1))[0]; x = np.where(m.any(0))[0]; return x[0] / S - 16, y[0] / S - 16, (x[-1] + 1) / S - 16, (y[-1] + 1) / S - 16
def ansicht(name, art):
    """vorn 64 x 64. klein: höchstens 48 Zeilen hoch, für die Leiste. mini: vier Fünftel davon, zweite Reihe. hinten: untere 48 Zeilen, hintenmini: vier Fünftel davon. symbol: 24 x 24, nur der Kopf"""
    q = FIG[name]
    if art == 'vorn':   # was über den Rand ragt, wird eingepasst: links und rechts bleibt ein Pixel für die Kontur
        x0, y0, x1, y1 = _kasten(name, art); z = min(1, 62 / (x1 - x0), 62.2 / (y1 - y0)); lx, rx = 1 - x0 * z, 63 - x1 * z; dx = min(max(0, lx), rx) if lx <= rx else (lx + rx) / 2; dy = min(max(0, .8 - y0 * z), 63 - y1 * z)
        b = Blatt(z=z, dx=dx, dy=dy, ansicht=art)
    elif art in ('klein', 'mini'):
        x0, y0, x1, y1 = _kasten(name, 'vorn'); z = min(1, 45.6 / (y1 - y0)) * (.8 if art == 'mini' else 1); b = Blatt(z=z, dx=32 - z * (x0 + x1) / 2, dy=62 - z * y1, ansicht=art)
    elif art.startswith('hinten'):
        x0, y0, x1, y1 = _kasten(name, 'hinten'); z = min(q['zh'], 61.6 / (x1 - x0)); z = max(z, .9)
        oben = 17.2; dy = oben - y0 * z
        if y1 * z + dy < 63: dy = 63 - y1 * z
        if art == 'hintenmini': z *= .8; dy = max(63 - y1 * z, 25.6 - y0 * z)
        b = Blatt(z=z, dx=32 - z * (64 - (x0 + x1) / 2) + q['hx'], dy=dy + q['hy'], spiegel=True, ansicht='hinten')
    else: x0, y0, x1, y1 = q['kopf'] or _kasten(name, 'symbol', True); z = 21.6 / max(x1 - x0, y1 - y0); b = Blatt(24, 24, z=z, dx=12 - z * (x0 + x1) / 2, dy=12 - z * (y0 + y1) / 2, ansicht='symbol')
    q['fn'](b); return b.malen()
