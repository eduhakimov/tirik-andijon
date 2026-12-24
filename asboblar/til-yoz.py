"""asboblar/til/*.txt dan malumot/til-en|ru|zh.json yozadi. Qatorlar tartibi uz.txt va uz-ui.txt bilan bir xil bo'lishi shart.
O'zbekcha matn o'zgarsa: obyektlar-yoz.py, keyin shu fayl; u tarjimasi yo'q matnlarni aytadi."""
import json, os
A = os.path.dirname(os.path.abspath(__file__)); P = os.path.dirname(A)
oq = lambda n: open(os.path.join(A, 'til', n + '.txt'), encoding='utf8').read().rstrip('\n').split('\n')
d = json.load(open(os.path.join(P, 'malumot', 'obyektlar.json'), encoding='utf8')); kerak = set(oq('uz-ui'))
def yig(x, k=None):
    if isinstance(x, dict):
        for a, b in x.items():
            if a not in ('manbalar', 'manba', 'raqam'): yig(b, a)
            if a == 'raqam': kerak.update(r[1] for r in b)
    elif isinstance(x, list): [yig(b, k) for b in x]
    elif isinstance(x, str) and k in ('uz', 'tur', 'holat', 'matn', 'izoh', 'muallif', 'litsenziya', 'bahs', 'nom', 'katta'): kerak.add(x)
yig(d); uz = oq('uz') + oq('uz-ui')
for t in ('en', 'ru', 'zh'):
    b = oq(t) + oq(t + '-ui'); assert len(b) == len(uz), (t, len(b), len(uz)); L = dict(zip(uz, b))
    yoq = [k for k in kerak if not L.get(k, '').strip()]; print(t, len(L), 'matn; tarjimasiz:', yoq)
    json.dump({k: v for k, v in L.items() if k in kerak and k != v}, open(os.path.join(P, 'malumot', f'til-{t}.json'), 'w', encoding='utf8'), ensure_ascii=False, separators=(',', ':'))
