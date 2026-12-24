"""obyektlar.json ni yozadi va tekshiradi. Matnni shu yerda o'zgartiring, keyin: python obyektlar-yoz.py"""
import json, os
Y = '2026-12-24'
M = {
 'boburnoma': ('Boburnoma, A. S. Beverij tarjimasi (Project Gutenberg 44608)', 'https://www.gutenberg.org/ebooks/44608', 'birlamchi'),
 'album-saroy': ('Turkiston albomi: “Dvorets syna kokanskago khana”, Kongress kutubxonasi 2007682621', 'https://commons.wikimedia.org/wiki/File:Kokanskoe_khanstvo._G._Andidzhan._Dvorets_syna_kokanskago_khana_(khan_zade)_LCCN2007682621.jpg', 'birlamchi'),
 'album-karvon': ('Turkiston albomi: “Glavnyi karavan sarai”, Kongress kutubxonasi 2007682623', 'https://commons.wikimedia.org/wiki/File:Kokanskoe_khanstvo._G._Andidzhak_(sic)._Glavnyi_karavan_sarai_stroiushchiisia_LCCN2007682623.jpg', 'birlamchi'),
 'otkritka': ('Otkritka “Mechet Gami”, G. I. Saxarov nashri, 1900–1917', 'https://commons.wikimedia.org/wiki/File:Gami_Mosque,_Andijan.jpg', 'birlamchi'),
 'adu-pasport': ('ADU binolari to‘g‘risida ma’lumot (universitet hujjati, ommaga chiqarilmagan)', None, 'birlamchi'),
 'prezident': ('president.uz: Andijonda yangi jome masjidi ochilishi', 'https://president.uz/oz/lists/view/4433', 'rasmiy'),
 'gov-muzey': ('gov.uz: Andijon tarixi va madaniyati davlat muzeyi', 'https://gov.uz/oz/andijan/news/view/209115', 'rasmiy'),
 'gov-teatr': ('gov.uz: IV TURKSOY teatr festivali', 'https://gov.uz/oz/madaniyat/news/view/235027', 'rasmiy'),
 'uza-jome': ('UzA: Qadimiy me’morchilik va milliy san’at maskani', 'https://uza.uz/uz/posts/qadimiy-memorchilik-va-milliy-sanat-maskani_922164', 'rasmiy'),
 'uza-bog': ('UzA: Bog‘i Bobur, Andijon ramzi', 'https://uza.uz/uz/posts/bogi-bobur-andijon-ramzi_856962', 'rasmiy'),
 'yuz': ('Yangi O‘zbekiston: Siz bilgan va bilmagan sirli Andijon', 'https://yuz.uz/uz/news/siz-bilgan-va-bilmagan-sirli-andijon', 'matbuot'),
 'uztravel': ('uzbekistan.travel: Devonaboy Mosque', 'https://uzbekistan.travel/en/o/a-facecard-of-andijan-devonaboy-mosque', 'rasmiy'),
 'kursiv': ('Kursiv: Bobur uy-muzeyi rekonstruksiya qilinadi', 'https://uz.kursiv.media/?p=1982226', 'matbuot'),
 'wiki-jome': ('Vikipediya (ingliz): Andijan Jame Mosque Complex', 'https://en.wikipedia.org/wiki/Andijan_Jame_Mosque_Complex', 'ikkilamchi'),
 'wiki-qala': ('Vikipediya (ingliz): Kal’a complex', 'https://en.wikipedia.org/wiki/Kal%27a_complex', 'ikkilamchi'),
 'wiki-zilzila': ('Vikipediya (ingliz): 1902 Andijan earthquake', 'https://en.wikipedia.org/wiki/1902_Andijan_earthquake', 'ikkilamchi'),
 'wiki-shahar': ('Vikipediya: Andijon', 'https://uz.wikipedia.org/wiki/Andijon', 'ikkilamchi'),
 'wiki-adu': ('Vikipediya: Andijon davlat universiteti', 'https://uz.wikipedia.org/wiki/Andijon_davlat_universiteti', 'ikkilamchi'),
 'stnicholas': ('St. Nicholas Center: Andijon cherkovi', 'https://www.stnicholascenter.org/gazetteer/aziz-nikolay-wonderworker-cherkovi', 'ikkilamchi'),
 'uzdaily': ('UzDaily: New building of Andijan railway station', 'https://www.uzdaily.uz/en/new-building-of-andijan-railway-station-commissioned/', 'matbuot'),
 'caguide': ('Central Asia Guide: Andijan', 'https://central-asia.guide/?p=3658', 'sayohat'),
 'advantour': ('Advantour: Bobur uy-muzeyi', 'https://www.advantour.com/rus/uzbekistan/andijan/babur-museum.htm', 'sayohat'),
 'osm': ('OpenStreetMap', 'https://www.openstreetmap.org/copyright', 'xarita'),
}
PM, CC = 'jamoat mulki', 'CC BY-SA 4.0'
C = 'https://commons.wikimedia.org/wiki/File:'
LOC = 'Turkiston albomi, Kongress kutubxonasi'
R = {
 'saroy': ('Xonzoda saroyi, 1865–1872', LOC, PM, C+'Kokanskoe_khanstvo._G._Andidzhan._Dvorets_syna_kokanskago_khana_(khan_zade)_LCCN2007682621.jpg'),
 'saroy-darvoza': ('Saroy darvozasi va askarlar, 1865–1872', LOC, PM, C+'Kokanskoe_khanstvo._G._Andidzhan._Vorota_dvortsa_LCCN2007682620.jpg'),
 'karvonsaroy': ('Bosh karvonsaroy qurilayotgan payt, 1865–1872', LOC, PM, C+'Kokanskoe_khanstvo._G._Andidzhak_(sic)._Glavnyi_karavan_sarai_stroiushchiisia_LCCN2007682623.jpg'),
 'jome-otkritka': ('Jome, otkritka, 1900–1917', 'G. I. Saxarov nashri', PM, C+'Gami_Mosque,_Andijan.jpg'),
 'jome-hozir': ('Madrasa peshtoqi, 2025', 'Petar Milošević', CC, C+'Madrasa_of_Andijan_Jame_Mosque_Complex_(Uzbekistan).jpg'),
 'devonaboy': ('Gumbaz va minora, 2025', 'Petar Milošević', CC, C+'Devonaboy_Jome_Mosque,_Andijan,_Uzbekistan_(2025).jpg'),
 'darvoza-1598': ('Bobur Andijon qo‘rg‘oni oldida. 1598-yilda chizilgan, shuning uchun binoning aniq ko‘rinishi emas', '“Boburnoma” miniatyurasi, 1598', PM, C+'Babur_with_his_retainers_getting_near_the_Mirza%E2%80%99s_Gate_of_the_Andijan_Fort_(1493-94)._Baburnama_of_1598.jpg'),
 'kocha-1913': ('Andijon ko‘chasi, 1913', 'V. N. Garteveld', PM, C+'33_%D0%A3%D0%BB%D0%B8%D1%86%D0%B0_%D0%B2_%D0%90%D0%BD%D0%B4%D0%B8%D0%B6%D0%B0%D0%BD%D0%B5.jpg'),
 'adu-asosiy': ('Asosiy bino', 'ADU arxivi', 'ruxsat so‘raladi', None),
}
def rasm(k):
    i, m, l, h = R[k]; return dict(fayl='rasm/'+k+'.webp', izoh=i, muallif=m, litsenziya=l, havola=h)
def davr(a, b, holat, matn, manba, ishonch, korinish, r=None):
    return dict(yildan=a, yilgacha=b, holat=holat, matn=matn, rasm=rasm(r) if r else None, manba=manba, ishonch=ishonch, korinish=korinish)
def ob(id, nom, tur, joy, davrlar, bahs=None, model=None, toliq=False):
    lat, lon, aniq, osm = joy
    return dict(id=id, nom=dict(uz=nom), tur=tur, joy=dict(lat=lat, lon=lon, aniqlik=aniq, osm=osm), model=model, toliq=toliq, davrlar=davrlar, bahs=bahs)
N = (None, None, 'nomalum', None)
O = [
 ob('andijon-arki', 'Andijon qo‘rg‘oni', 'qo‘rg‘on', (40.7868, 72.3426, 'taxminiy', None), [
  davr(1483, 1504, 'Farg‘ona poytaxtining qo‘rg‘oni', 'Bobur yozadi: Movarounnahrda Samarqand va Keshdan keyingi eng katta qo‘rg‘on shu. Uch darvozasi bor, arki janub tomonda, ichiga to‘qqiz ariqdan suv kiradi.', ['boburnoma'], 'yuqori', 'taxminiy', 'darvoza-1598')],
  'Ark o‘rni taxminiy: Vikipediyada u hozirgi Bobur mahallasi deb ko‘rsatilgan. Devor chizig‘i va o‘lchami aniqlanmagan.', 'ark'),
 ob('xonzoda-saroyi', 'Xonzoda saroyi', 'saroy', N, [
  davr(1865, 1876, 'Qo‘qon xoni o‘g‘lining qarorgohi', 'Andijonning bizga yetib kelgan eng eski suratlaridan biri. Gumbazli bino, zinali ayvon, hovlida soqchilar.', ['album-saroy'], 'yuqori', 'hujjat', 'saroy')],
  'Saroy shaharning qayerida turgani aniqlanmagan. Shuning uchun xaritaga qo‘yilmadi.', None),
 ob('bosh-karvonsaroy', 'Bosh karvonsaroy', 'savdo', N, [
  davr(1865, 1876, 'Qurilish payti', 'Surat ostidagi yozuv: “Bosh karvonsaroy, qurilmoqda”. Old tomonda savatlar, ayvonda savdogarlar.', ['album-karvon'], 'yuqori', 'hujjat', 'karvonsaroy')],
  'O‘rni va qurib bitkazilgan yili aniqlanmagan.', None),
 ob('rus-qalasi', 'Qal’a', 'harbiy', (40.75854, 72.37005, 'aniq', 'node/4221385143'), [
  davr(1881, None, 'Rossiya imperiyasi garnizoni', '1880–1881-yillarda ikki rota askar uchun qurilgan. Devori 10 metrdan baland. 1898-yilgi Dukchi Eshon qo‘zg‘oloni qatnashchilari shu yerda qatl etilgan.', ['wiki-qala', 'yuz'], 'orta', 'taxminiy')],
  'Qatl etilganlar soni manbalarda 18 va 19 deb yozilgan. Devor tarhi chizmasi topilmadi, model shartli.', 'qala'),
 ob('jome-majmuasi', 'Jome majmuasi', 'madrasa va masjid', (40.78818, 72.34506, 'aniq', 'way/452166915'), [
  davr(1890, 1901, 'Yangi qurilgan majmua', 'Muhammadaliboy tashabbusi, usta Isaxon Muhammad Muso o‘g‘li loyihasi. Madrasa uzunligi 123 metr, minorasi 32 metr.', ['uza-jome', 'wiki-jome'], 'orta', 'taxminiy'),
  davr(1902, 1908, 'Zilziladan shikastlangan', '1902-yil 16-dekabrda shahar vayron bo‘ldi. Majmua shikastlangan, lekin saqlanib qolgan.', ['wiki-jome', 'wiki-zilzila'], 'orta', 'taxminiy'),
  davr(1909, 1970, 'Maydonda bozor', 'Otkritkada peshtoq va ikki guldasta butun turibdi, oldida chodirli bozor. Keyin bino maktab, turar joy va ombor bo‘lgan.', ['otkritka', 'uza-jome'], 'yuqori', 'hujjat', 'jome-otkritka'),
  davr(1971, None, 'Ta’mirlangan yodgorlik', '1971–1974 va 1999–2000-yillarda ta’mirlangan. Hududida hunarmandchilik markazi bor.', ['wiki-jome', 'uza-jome'], 'yuqori', 'hujjat', 'jome-hozir')],
  'Qurilgan yili ikki xil: 1883–1890 (Vikipediya) va 1885–1892 (Kursiv). “Zilziladan omon qolgan yagona bino” degan gap ham shubhali: Qal’a va cherkov undan oldin qurilgan. Yangi 15 000 o‘rinli jome masjidining o‘rni hali tekshirilmagan.', 'jome', True),
 ob('nikolay-cherkovi', 'Avliyo Nikolay cherkovi', 'cherkov', (40.75646, 72.36074, 'aniq', 'way/443295453'), [
  davr(1898, 1931, 'Ishlab turgan cherkov', 'Pishiq g‘ishtdan 1898-yilda qurib bitkazilgan, 1900-yilda ochilgan. 500 kishiga mo‘ljallangan.', ['stnicholas'], 'orta', 'kontur'),
  davr(1932, None, 'Yopilgan bino', 'Ibodat 1931-yilda to‘xtagan, bino 1932-yilda yopilgan.', ['stnicholas'], 'orta', 'kontur')], 'Eski va hozirgi surati topilmadi.', 'cherkov'),
 ob('devonaboy-masjidi', 'Devonaboy masjidi', 'masjid', (40.78813, 72.34062, 'aniq', 'way/452168942'), [
  davr(1899, 1943, 'Birinchi bino', '1899-yilda qurilgan, 1920-yillarda yopilgan. Bu davrdagi ko‘rinishi aniqlanmagan.', ['uztravel', 'yuz'], 'orta', 'taxminiy'),
  davr(1944, 2017, 'Qayta ochilgan masjid', '1944-yildan beri uzluksiz ishlaydi.', ['uztravel'], 'orta', 'taxminiy'),
  davr(2018, None, 'Kengaytirilgan masjid', '2018-yilgi rekonstruksiyada kengaygan: 5 ming o‘rin, minoralari 35 metr.', ['uztravel'], 'orta', 'hujjat', 'devonaboy')],
  'Nomi haqida ikki xil gap bor: boy savdogar nomidan (uzbekistan.travel) va “hech kim aniq bilmaydi” (Yangi O‘zbekiston).', 'devonaboy', True),
 ob('temir-yol-vokzali', 'Temir yo‘l vokzali', 'transport', (40.76274, 72.35047, 'aniq', 'way/124552348'), [
  davr(1899, 2025, 'Shahar temir yo‘lga ulandi', 'Temir yo‘l Andijonga 1899-yilda yetib kelgan. Birinchi vokzalning ko‘rinishi noma’lum.', ['wiki-shahar', 'caguide'], 'orta', 'taxminiy'),
  davr(2026, None, 'Bugungi bino', 'Soatiga 350 yo‘lovchiga mo‘ljallangan. Qachon qurilgani aniqlanmagan.', ['uzdaily'], 'orta', 'kontur')],
  'Birinchi vokzal binosining surati va hozirgisining aniq yili topilmadi.', 'vokzal'),
 ob('tarix-muzeyi', 'Tarix va madaniyat muzeyi', 'muzey', (40.7889, 72.34658, 'aniq', 'way/124697536'), [
  davr(1982, None, 'Maxsus muzey binosi', 'Muzey 1934-yilda tashkil etilgan, bu bino 1982-yilda qurilgan. Bosh fasadida Sankt-Peterburg ustalari ishlagan katta bo‘rtma tasvir bor.', ['gov-muzey'], 'yuqori', 'kontur')], None, 'muzey'),
 ob('adu-asosiy-bino', 'ADU asosiy binosi', 'universitet', (40.78826, 72.37201, 'aniq', 'way/1322036351'), [
  davr(1983, 2012, 'Pedagogika institutining yangi binosi', 'Besh qavatli, 1600 o‘rinli o‘quv binosi. Institut 1992-yilda universitetga aylangan.', ['adu-pasport', 'wiki-adu'], 'yuqori', 'taxminiy'),
  davr(2013, None, 'Rekonstruksiyadan keyin', 'Ustunli peshtoq va shisha kirish. 2013-yilda rekonstruksiya qilingan.', ['adu-pasport'], 'yuqori', 'hujjat', 'adu-asosiy')],
  'Universitet hujjatida qurilgan yili 1983, Vikipediyada esa 1981-yilda bitgan, 1982-yildan ishlagan.', 'adu', True),
 ob('bobur-bogi', 'Bobur milliy bog‘i', 'bog‘', N, [
  davr(1973, None, 'Bog‘ishamol adirlari', '1973-yilda 300 gektar adirda boshlangan, 1992-yildan Bobur nomida. Hozir 357 gektar.', ['uza-bog'], 'yuqori', 'kontur')],
  'Shahar janubi-sharqida. Chegarasi hali xaritaga tushirilmagan.', None),
 ob('navoiy-bogi', 'Alisher Navoiy bog‘i', 'bog‘', (40.78491, 72.35479, 'aniq', 'way/486548233'), [
  davr(2000, None, 'Yangilangan bog‘', '1999–2000-yillarda qayta ta’mirlangan, “Ark” darvozasi qurilgan.', ['wiki-shahar'], 'past', 'kontur')], 'Bog‘ qachon ochilgani aniqlanmagan.', 'bog'),
 ob('viloyat-teatri', 'Bobur nomidagi teatr', 'teatr', (40.78279, 72.34792, 'aniq', 'way/180742632'), [
  davr(2026, None, 'Viloyat musiqali drama teatri', '2026-yilda IV TURKSOY xalqaro teatr festivali shu yerda ochilgan.', ['gov-teatr'], 'yuqori', 'kontur')], 'Teatr va binosining yili aniqlanmagan. Shuning uchun faqat bugungi davrda ko‘rinadi.', 'teatr'),
 ob('viloyat-kutubxonasi', 'Bobur nomidagi kutubxona', 'kutubxona', (40.78382, 72.34761, 'aniq', 'way/180742633'), [
  davr(2026, None, 'Viloyat kutubxonasi', 'Markaziy maydon yonida, teatr bilan yonma-yon.', ['wiki-shahar', 'osm'], 'past', 'kontur')], 'Bino yili aniqlanmagan.', 'kutubxona'),
 ob('bobur-uy-muzeyi', 'Bobur uy-muzeyi', 'muzey', (40.78681, 72.34264, 'aniq', 'relation/20813209'), [
  davr(2026, None, 'Rekonstruksiya e’lon qilingan', 'Eski shahardagi muzey Bobur hayoti va merosiga bag‘ishlangan. 2026-yilda yangilanishi e’lon qilingan.', ['osm', 'kursiv'], 'past', 'kontur')], 'Advantour uni Bog‘ishamolda, OpenStreetMap esa eski shaharda ko‘rsatadi. Tashkil etilgan yili ham tasdiqlanmadi.', 'boburuy'),
]
V = [
 (1494, 'Bobur davri', 'O‘n ikki yoshli Bobur Farg‘ona taxtiga chiqdi.', 'andijon-arki', ['boburnoma']),
 (1872, 'Birinchi suratlar', 'Qo‘qon xonligi davridagi Andijon ilk bor suratga tushdi.', 'xonzoda-saroyi', ['album-saroy']),
 (1890, 'Jome bitdi', 'Eski shaharda 123 metrli madrasa, janubda qal’a.', 'jome-majmuasi', ['wiki-jome']),
 (1899, 'Poyezd keldi', 'Temir yo‘l shaharni Rossiya imperiyasi bozoriga uladi.', 'temir-yol-vokzali', ['wiki-shahar']),
 (1902, 'Zilzila', '16-dekabr, 6,4 magnituda. Viloyatda 40 mingdan ortiq uy vayron bo‘ldi.', 'jome-majmuasi', ['wiki-zilzila']),
 (1913, 'Qayta tiklanish', 'Jome oldida yana bozor qaynaydi.', 'jome-majmuasi', ['otkritka']),
 (1983, 'Yangi binolar', 'Muzey va universitet binolari qurildi.', 'adu-asosiy-bino', ['adu-pasport', 'gov-muzey']),
 (2026, 'Bugun', 'Yo‘l va binolar OpenStreetMap ma’lumotidan.', 'devonaboy-masjidi', ['osm']),
]
D = dict(versiya=1, yangilangan=Y, manbalar={k: dict(nom=a, havola=b, daraja=c, ochilgan=Y) for k, (a, b, c) in M.items()},
         vaqtlar=[dict(yil=a, nom=b, matn=c, obyekt=d, manba=e) for a, b, c, d, e in V], obyektlar=O)
ids = [o['id'] for o in O]; assert len(ids) == len(set(ids))
P = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
for o in O:
    for d in o['davrlar']:
        assert d['manba'] and all(m in M for m in d['manba']), o['id']
        assert not d['rasm'] or os.path.exists(os.path.join(P, d['rasm']['fayl'])), d['rasm']
        assert d['korinish'] in ('hujjat','kontur','taxminiy')
        assert d['ishonch'] in ('yuqori','orta','past')
for v in D['vaqtlar']: assert v['obyekt'] in ids and all(m in M for m in v['manba'])
json.dump(D, open(os.path.join(P, 'malumot', 'obyektlar.json'), 'w', encoding='utf8'), ensure_ascii=False, indent=1)
ish = {'yuqori':'yuqori','orta':'o‘rta','past':'past'}
L = ['# Manbalar, ishonch darajasi va litsenziyalar', '', f'Hamma havola {Y} kuni ochib o‘qilgan. Turkiston albomi suratlari Wikimedia Commons orqali ko‘rilgan (loc.gov avtomatik so‘rovni ochmadi). Fayl `asboblar/obyektlar-yoz.py` dan yoziladi, qo‘lda tahrirlanmaydi.', '',
 '**Ishonch:** yuqori = birlamchi yoki rasmiy manba; o‘rta = ikkilamchi manba yoki bitta matbuot xabari; past = faqat umumiy ma’lumot, yana tekshirish kerak.', '',
 '## Obyektlar', '', '| id | Obyekt | Davrlar (ishonch) | Joyi | Nima aniq emas |', '|---|---|---|---|---|']
for o in O: L.append('| `%s` | %s | %s | %s | %s |' % (o['id'], o['nom']['uz'], '; '.join('%s–%s: %s [%s]' % (d['yildan'], d['yilgacha'] or 'hozir', ish[d['ishonch']], ', '.join(d['manba'])) for d in o['davrlar']), {'aniq':'aniq','taxminiy':'taxminiy','nomalum':'noma’lum'}[o['joy']['aniqlik']], o['bahs'] or '-'))
L += ['', '## Manbalar', '', '| kalit | Manba | Turi |', '|---|---|---|'] + ['| `%s` | %s | %s |' % (k, f'[{a}]({b})' if b else a, c) for k, (a, b, c) in M.items()]
L += ['', '## Rasmlar', '', '| Fayl | Nima | Muallif | Litsenziya |', '|---|---|---|---|'] + ['| `rasm/%s.webp` | %s | %s | %s |' % (k, i, m, f'[{l}]({h})' if h else l) for k, (i, m, l, h) in R.items()]
L += ['', 'CC BY-SA rasmlar kichraytirilgan va WebP ga o‘girilgan; ular shu litsenziyada qoladi.', '', '## Xarita', '',
 'Binolar, yo‘llar, soy: © OpenStreetMap hissadorlari, [ODbL 1.0](https://www.openstreetmap.org/copyright). 2026-12-24 dagi nusxa. `malumot/shahar.bin`, `chiziq.json`, `izlar.json` hosila baza, ular ham ODbL ostida.', '',
 '## Shriftlar', '', 'Manrope va Unbounded: SIL Open Font License 1.1 (saytdagi `fonts/` dan olindi).', '',
 '## Ishlatilmagan, sababi bilan', '',
 '- Lonely Planet, Commons’dagi Avliyo Sergiy cherkovi otkritkasi: xaritadagi joyi bilan bog‘lab bo‘lmadi.',
 '- ADU qavat rejalari, bosh rejasi, yong‘in sxemalari: ichki hujjat, ommaga chiqmaydi. Bosh rejaga faqat bino konturini to‘g‘ri tanlash uchun qaraldi.', '']
open(os.path.join(P, 'MANBALAR.md'), 'w', encoding='utf8').write('\n'.join(L)); print(len(O), 'obyekt,', len(M), 'manba')
