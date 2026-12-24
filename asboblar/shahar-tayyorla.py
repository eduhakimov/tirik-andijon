"""OSM (Overpass JSON) -> brauzer uchun ixcham ikkilik fayl.
Ishlatish: python shahar-tayyorla.py osm.json rel.json ../malumot
Natija: shahar.bin(.gz) - binolar; chiziq.json - yo'l, soy, temir yo'l, bog'; izlar.json - obyekt binolarining konturi.
Ma'lumot: (c) OpenStreetMap hissadorlari, ODbL 1.0"""
import json, sys, math, struct, gzip, random
LAT0, LON0 = 40.7745, 72.3560
KX, KY = math.cos(math.radians(LAT0)) * 111320, 111132
BIR = 4                      # 1 birlik = 0.25 m
P = lambda p: ((p['lon'] - LON0) * KX, (p['lat'] - LAT0) * KY)
MAXSUS = {452168942:'devonaboy', 124697577:'jome-masjid', 570185100:'jome-madrasa', 1075085120:'jome-qanot1', 1075085121:'jome-qanot2',
  1322036351:'adu', 443295453:'cherkov', 124552348:'vokzal', 124697536:'muzey', 180742632:'teatr', 180742633:'kutubxona', 20813209:'bobur-uy', 717874161:'bog-muzey',
  443737094:'gumbaz', 488981325:'chinor', 464718249:'hamkor', 180729290:'aeroport', 1525151124:'xonaqo'}

PARK = {531919685:'bobur-park', 486548233:'navoiy-park', 344219881:'yorkent', 479420779:'arena'}   # daraxt ekish yoki model uchun chegara

def yuza(q): return sum(q[i-1][0]*q[i][1] - q[i][0]*q[i-1][1] for i in range(len(q))) / 2
def sodda(q, t):
    if len(q) < 3: return q
    (ax, ay), (bx, by) = q[0], q[-1]; L = math.hypot(bx-ax, by-ay) or 1e-9; m = 0; k = 0
    for i in range(1, len(q)-1):
        d = abs((bx-ax)*(ay-q[i][1]) - (ax-q[i][0])*(by-ay)) / L if L > .01 else math.hypot(q[i][0]-ax, q[i][1]-ay)
        if d > m: m, k = d, i
    return sodda(q[:k+1], t)[:-1] + sodda(q[k:], t) if m > t else [q[0], q[-1]]
def halqa(q, t=.7):
    if q[0] == q[-1]: q = q[:-1]
    if len(q) < 3: return []
    k = max(range(len(q)), key=lambda i: math.hypot(q[i][0]-q[0][0], q[i][1]-q[0][1]))
    return sodda(q[:k+1], t)[:-1] + sodda(q[k:] + q[:1], t)[:-1]
def balandlik(t, a, r):
    h = t.get('height'); q = t.get('building:levels')
    try:
        if h: return float(h.split()[0]), 1
        if q: return float(q) * 3.2 + .8, 1
    except ValueError: pass
    if t.get('building') == 'apartments': return 13.5, 0
    return (2.8 if a < 60 else 3.6 if a < 260 else 5.2 if a < 700 else 7.5) + r.random()*1.4, 0

way, rel, chiq = json.load(open(sys.argv[1], encoding='utf8'))['elements'], json.load(open(sys.argv[2], encoding='utf8'))['elements'], sys.argv[3]
r = random.Random(7); B = []; iz = {}; CH = {'yol':[], 'kocha':[], 'soy':[], 'temir':[], 'bog':[]}; xom = kichik = 0
for e in [w for w in way if w['type'] == 'way'] + rel:
    t = e['tags']
    if e['type'] == 'relation': q = max(([P(p) for p in m['geometry']] for m in e['members'] if m['role'] == 'outer' and 'geometry' in m), key=lambda q: abs(yuza(q)), default=[])
    else: q = [P(p) for p in e.get('geometry', [])]
    if len(q) < 2: continue
    if 'building' in t:
        xom += 1; h = halqa(q)
        if len(h) < 3: continue
        if yuza(h) < 0: h.reverse()
        a = yuza(h)
        if e['id'] in MAXSUS: iz[MAXSUS[e['id']]] = [[round(x,1), round(y,1)] for x, y in h]; continue
        if a < 22: kichik += 1; continue
        z, aniq = balandlik(t, a, r); B.append((h, z, a, aniq))
    else:
        s = [[round(x), round(y)] for x, y in sodda(q, 2.5)] if q[0] != q[-1] else [[round(x), round(y)] for x, y in halqa(q, 2.5)]
        if e['id'] in PARK: iz[PARK[e['id']]] = s
        k = 'yol' if t.get('highway') in ('trunk','primary','secondary') else 'kocha' if 'highway' in t else 'soy' if t.get('waterway') in ('river','stream','canal') else 'temir' if 'railway' in t else 'osma' if 'aerialway' in t else 'bog' if 'leisure' in t or 'landuse' in t else None
        if k == 'osma': iz['osma-yol'] = s
        elif k: CH[k].append(s)
# 500 m li bo'laklar: ko'rinmaydigan bo'lak chizilmaydi
D = {}
for b in B:
    cx = sum(p[0] for p in b[0])/len(b[0]); cy = sum(p[1] for p in b[0])/len(b[0]); D.setdefault((math.floor(cx/500), math.floor(cy/500)), []).append(b)
o = bytearray(struct.pack('<4sH', b'TA02', len(D)))
for (i, j), L in sorted(D.items()):
    L.sort(key=lambda b: -b[2])          # kattasi oldin: uzoqda faqat boshi chiziladi
    o += struct.pack('<hhH', i, j, len(L))
    for h, z, a, aniq in L:
        h = h[:60]; o += struct.pack('<BB', len(h), min(255, round(z*2)))
        ox = oy = None
        for x, y in h:
            X, Y = round((x-i*500)*BIR), round((y-j*500)*BIR)
            if ox is None: o += struct.pack('<hh', X, Y)
            elif abs(X-ox) < 128 and abs(Y-oy) < 128: o += struct.pack('<bb', X-ox, Y-oy)
            else: o += struct.pack('<bhh', -128, X, Y)      # uzun devor: to'liq koordinata
            ox, oy = X, Y
open(chiq+'/shahar.bin','wb').write(o); open(chiq+'/shahar.bin.gz','wb').write(gzip.compress(bytes(o), 9, mtime=0))
json.dump(CH, open(chiq+'/chiziq.json','w'), separators=(',',':')); json.dump(iz, open(chiq+'/izlar.json','w'), separators=(',',':'))
print('xom', xom, '| qoldi', len(B), '| 22 m2 dan kichik', kichik, '| qavati ma\'lum', sum(b[3] for b in B), '| bo\'lak', len(D), '| bayt', len(o), len(gzip.compress(bytes(o),9)))
print({k: len(v) for k, v in CH.items()}, sorted(iz)); print({k:v for k,v in iz.items()})
