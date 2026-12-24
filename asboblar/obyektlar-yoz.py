"""obyektlar.json ni yozadi va tekshiradi. Matnni shu yerda o'zgartiring, keyin: python obyektlar-yoz.py"""
import json, os
Y = '2026-12-24'
C = 'https://commons.wikimedia.org/wiki/File:'
HAMKOR = '%D0%93%D0%BE%D0%BB%D0%BE%D0%B2%D0%BD%D0%BE%D0%B9_%D0%BE%D1%84%D0%B8%D1%81_Hamkorbank_%D0%B2_%D0%B3%D0%BE%D1%80%D0%BE%D0%B4%D0%B5_%D0%90%D0%BD%D0%B4%D0%B8%D0%B6%D0%B0%D0%BD.jpg'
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
 'prez-kutubxona': ('president.uz: Kutubxona va yangi loyiha taqdimoti, 2021-yil 18-iyun', 'https://president.uz/oz/lists/view/4436', 'rasmiy'),
 'uza-kutubxona': ('UzA: Kitobsevarlar maskani', 'https://uza.uz/uz/posts/kitobsevarlar-maskani_905639', 'rasmiy'),
 'uza-muzey': ('UzA: Andijon tarixining ko‘zgusi', 'https://uza.uz/uz/posts/andijon-tarixining-kozgusi_897780', 'rasmiy'),
 'uztravel-teatr': ('uzbekistan.travel: Bobur nomidagi teatr', 'https://uzbekistan.travel/uz/o/zm-bobur-nomidagi-andijon-viloyat-musiqali-drama-va-komediya-teatri/', 'rasmiy'),
 'uztravel-meros': ('uzbekistan.travel: Andijon viloyati madaniy meros obyektlari', 'https://uzbekistan.travel/uz/o/andijon-viloyati/', 'rasmiy'),
 'uztravel-uy': ('uzbekistan.travel: Bobur uy-muzeyi', 'https://uzbekistan.travel/uz/o/zahiriddin-muhammad-bobur-uy-muzeyi/', 'rasmiy'),
 'gazeta': ('Gazeta.uz: Andijonning 18 yil avvalgi va hozirgi manzaralari', 'https://sp.gazeta.uz/page36569065.html', 'matbuot'),
 'wiki-teatr': ('Vikipediya: Andijon teatri', 'https://uz.wikipedia.org/wiki/Andijon_teatri', 'ikkilamchi'),
 'wiki-bog': ('Vikipediya: Bobur milliy bog‘i majmuasi', 'https://uz.wikipedia.org/wiki/Bobur_milliy_bog%CA%BBi_majmuasi', 'ikkilamchi'),
 'niva-1902': ('“Niva” jurnali, 1902-yil 51-son: Andijondagi zilzila (Fergana.ru nusxasi)', 'https://web.archive.org/web/20080903233237/http://www.ferghana.ru/article.php?id=5232', 'birlamchi'),
 'niva-1903': ('“Niva” jurnali, 1903-yil 2-son: Andijon fojiasi (Zerrspiegel nusxasi)', 'https://web.archive.org/web/20170725200317/https://zerrspiegel.orientphil.uni-halle.de/t1115.html', 'birlamchi'),
 'meakin': ('A. Mikin, In Russian Turkestan, 1903: guvoh ayolning xati, 271–272-betlar', 'https://archive.org/details/dli.pahar.1618', 'birlamchi'),
 'wiki-zilzila-ru': ('Vikipediya (rus): 1902-yilgi Andijon zilzilasi', 'https://ru.wikipedia.org/wiki/%D0%90%D0%BD%D0%B4%D0%B8%D0%B6%D0%B0%D0%BD%D1%81%D0%BA%D0%BE%D0%B5_%D0%B7%D0%B5%D0%BC%D0%BB%D0%B5%D1%82%D1%80%D1%8F%D1%81%D0%B5%D0%BD%D0%B8%D0%B5', 'ikkilamchi'),
 'daryo-haykal': ('Daryo: Andijondagi Bobur haykali yana ko‘chiriladi, 2024-yil 19-noyabr', 'https://daryo.uz/VhyszcTM', 'matbuot'),
 'qalampir': ('Qalampir.uz: Bobur haykali milliy ro‘yxatda', 'https://qalampir.uz/news/bobur-110055', 'matbuot'),
 'gov-navoiy': ('gov.uz: Andijondagi Navoiy haykali poyiga gul qo‘yish', 'https://gov.uz/oz/madaniyat/news/view/137162', 'rasmiy'),
 'uza-xotira': ('UzA: Qahramonlarning porloq xotirasi unutilmaydi, 2026-yil 9-may', 'https://uza.uz/uz/posts/qahramonlarning-porloq-xotirasi-unutilmaydi_855686', 'rasmiy'),
 'commons-gumbaz': ('Wikimedia Commons: Eski Gumbaz masjidi surati, 2024', C+'Eski_Gumbaz_Mosque_in_Andijan_city,_Uzbekistan.jpg', 'xarita'),
 'commons-hamkor': ('Wikimedia Commons: Hamkorbank bosh ofisi surati, 2019', C+HAMKOR, 'xarita'),
 'cisc': ('CISC merosi: Gumbaz madrasasi', 'https://heritage.cisc.uz/en/site/inner?id=129', 'ikkilamchi'),
 'wiki-arena': ('Vikipediya (ingliz): Bobur Arena', 'https://en.wikipedia.org/wiki/Bobur_Arena', 'ikkilamchi'),
 'yuz-arena': ('Yangi O‘zbekiston: stadion nomi “Bobur Arena”ga o‘zgartirildi', 'https://yuz.uz/uz/news/andijondagi-soglom-avlod-stadioni-nomi-bobur-arenaga-ozgartirildi', 'matbuot'),
 'uza-aeroport': ('UzA: 1979-yilda qurilgan Andijon aeroporti', 'https://uza.uz/uz/posts/1979-yilda-qurilgan-andijon-aeroporti-yangi-zamonaviy-qiyofaga-kirmoqda_896415', 'rasmiy'),
 'kun-aeroport': ('Kun.uz: Andijon xalqaro aeroportidan reportaj, 2025-yil 30-aprel', 'https://kun.uz/news/2025/04/30/yangilangan-yolak-va-perronlar-buziladigan-aerovokzal-andijon-xalqaro-aeroportidan-reportaj', 'matbuot'),
 'kun-masjid': ('Kun.uz: 2021-yil ochiladigan 13 ta markaziy masjid', 'https://kun.uz/news/2021/01/09/foto-2021-yil-ozbekistonda-umumiy-sigimi-43-mingdan-ortiq-bolgan-13ta-markaziy-masjid-ochiladi', 'matbuot'),
 'osm': ('OpenStreetMap', 'https://www.openstreetmap.org/copyright', 'xarita'),
}
PM, CC = 'jamoat mulki', 'CC BY-SA 4.0'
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
 'taxt-1494': ('Bobur taxtga chiqmoqda. Rasm 1590-yilda chizilgan', '“Boburnoma” miniatyurasi, Britaniya kutubxonasi Or. 3714', PM, C+'Enthronement_of_Babur_in_1494,_at_the_age_of_11._Baburnama_of_circa_1590._Or._3714,_f._2v_(detail).jpg'),
 'saroy-qurilish': ('Saroy qurilmoqda, 1865–1872', LOC, PM, C+'Kokanskoe_khanstvo._G._Andidzhak_(sic)._Stroiushchiisia_dvorets_syna_kokanskago_khana_(khan_zade)_LCCN2007682622.jpg'),
 'vokzal': ('Vokzal, 2024', 'Mirzoulugʻbek', 'CC0', C+'Andijon_temir_yo%CA%BBl_vokzali.jpg'),
 'teatr': ('Teatr, 2023', 'Abdurahmon Egamberdiyev', CC, C+'Andijon_musiqali_drama_teatri.jpg'),
 'muzey-panno': ('Muzey devoridagi bo‘rtma tasvir', 'Abdurahmon Egamberdiyev', CC, C+'Andijan_city1.jpg'),
 'bog-muzey': ('“Bobur va jahon madaniyati” muzeyi', 'Abdurahmon Egamberdiyev', CC, C+'Andijon_Bobur_parki(01).jpg'),
 'bog-osma-yol': ('Bog‘ishamol osma yo‘li', 'Finikchik', CC, C+'Bog%CA%BBishamol_osma_yo%CA%BBl.jpg'),
 'navoiy-rotonda': ('Bog‘dagi gumbazli ayvon', 'Xasanboy off', CC, C+'Alisher_Navoiy_nomli_markaziy_madaniyat_va_istirohat_bog%CA%BBi_(Andijon_viloyati,_Andijon_shahri).jpg'),
 'navoiy-amfiteatr': ('Bog‘dagi amfiteatr', 'Xasanboy off', CC, C+'Amfiteatr(Andijon_viloyati_Alisher_Navoiy_nomidagi_madaniyat_va_istirohat_bog%CA%BBi).jpg'),
 'niva-kocha': ('Andijon ko‘chasi. Surat qachon olingani aniqlanmagan', '“Niva”, 1902-yil 51-son', PM, 'https://web.archive.org/web/20200111190815/http://zerrspiegel.orientphil.uni-halle.de/i483.html'),
 'niva-lazaret': ('Zilziladan keyingi lazaret', '“Niva”, 1903-yil 2-son', PM, 'https://web.archive.org/web/20200216210227/http://zerrspiegel.orientphil.uni-halle.de/i484.html'),
 'bobur-haykali': ('Bobur haykali, 2023', 'Abdurahmon Egamberdiyev', CC, C+'Bobur_haykali.jpg'),
 'navoiy-haykali': ('Navoiy haykali, 2023', 'Abdurahmon Egamberdiyev', CC, C+'Andijondagi_Alisher_Navoiy_haykali.jpg'),
 'motamsaro-ona': ('Motamsaro ona haykali, 2023', 'Xasanboy off', CC, C+'Andijon_shahridagi_Xotira_xiyobonida_Motamsaro_ona_haykali.jpg'),
 'eski-gumbaz': ('Masjid peshtoqi, 2024', 'Umarxon III', CC, C+'Eski_Gumbaz_Mosque_in_Andijan_city,_Uzbekistan.jpg'),
 'chinor': ('Masjid kechqurun, 2022', 'Thezillat', CC, C+'Chinor_masjidi.png'),
 'yorkentli': ('Mozor darvozasi, 2024', 'Umarxon III', CC, C+'Yorkent_Shayh_Cemetery,_Andijan.jpg'),
 'bobur-arena': ('Bosh kirish, 2022', 'Bigkhanm', CC, C+'Andijon_Bobur_Arena_-_Sog%27lom_Avlod.jpg'),
 'hamkorbank': ('Bosh ofis, 2019', 'Бахром Фарманкулов', CC, C+HAMKOR),
 'aeroport': ('Aerovokzal, 2022', 'potograf', CC, C+'Aeraport.jpg'),
 'adu-asosiy': ('Asosiy bino', 'ADU arxivi', 'ruxsat bilan', None),
}
def rasm(k):
    i, m, l, h = R[k]; return dict(fayl='rasm/'+k+'.webp', izoh=i, muallif=m, litsenziya=l, havola=h)
def davr(a, b, holat, matn, manba, ishonch, korinish, r=None, model=None, nomalum=False):   # nomalum: boshlangan yili topilmagan, yildan = bor ekani ma'lum bo'lgan yil; model: shu davrning o'z ko'rinishi bo'lsa
    return dict(yildan=a, yilgacha=b, holat=holat, matn=matn, rasm=rasm(r.split()[0]) if r else None, yana=[rasm(k) for k in r.split()[1:]] if r else [], manba=manba, ishonch=ishonch, korinish=korinish, **(dict(model=model) if model else {}), **(dict(nomalum=True) if nomalum else {}))
def ob(id, nom, tur, joy, davrlar, bahs=None, model=None, toliq=False):
    lat, lon, aniq, osm = joy
    return dict(id=id, nom=dict(uz=nom), tur=tur, joy=dict(lat=lat, lon=lon, aniqlik=aniq, osm=osm), model=model, toliq=toliq, davrlar=davrlar, bahs=bahs)
N = (None, None, 'nomalum', None)
O = [
 ob('andijon-arki', 'Andijon qo‘rg‘oni', 'qo‘rg‘on', (40.7868, 72.3426, 'taxminiy', None), [
  davr(1483, 1504, 'Farg‘ona poytaxtining qo‘rg‘oni', 'Bobur yozadi: Movarounnahrda Samarqand va Keshdan keyingi eng katta qo‘rg‘on shu. Uch darvozasi bor, arki janub tomonda, ichiga to‘qqiz ariqdan suv kiradi.', ['boburnoma'], 'yuqori', 'taxminiy', 'darvoza-1598 taxt-1494')],
  'Ark o‘rni taxminiy: Vikipediyada u hozirgi Bobur mahallasi deb ko‘rsatilgan. Devor chizig‘i va o‘lchami aniqlanmagan.', 'ark'),
 ob('xonzoda-saroyi', 'Xonzoda saroyi', 'saroy', N, [
  davr(1865, 1876, 'Qo‘qon xoni o‘g‘lining qarorgohi', 'Andijonning bizga yetib kelgan eng eski suratlaridan biri. Gumbazli bino, zinali ayvon, hovlida soqchilar.', ['album-saroy'], 'yuqori', 'hujjat', 'saroy saroy-darvoza saroy-qurilish')],
  'Saroy shaharning qayerida turgani aniqlanmagan. Shuning uchun xaritaga qo‘yilmadi.', None),
 ob('bosh-karvonsaroy', 'Bosh karvonsaroy', 'savdo', N, [
  davr(1865, 1876, 'Qurilish payti', 'Surat ostidagi yozuv: “Bosh karvonsaroy, qurilmoqda”. Old tomonda savatlar, ayvonda savdogarlar.', ['album-karvon'], 'yuqori', 'hujjat', 'karvonsaroy')],
  'O‘rni va qurib bitkazilgan yili aniqlanmagan.', None),
 ob('rus-qalasi', 'Qal’a', 'harbiy', (40.75854, 72.37005, 'aniq', 'node/4221385143'), [
  davr(1881, 1901, 'Rossiya imperiyasi garnizoni', '1880–1881-yillarda ikki rota askar uchun qurilgan. Devori 10 metrdan baland, ichida kazarmalar, qurolxona, oshxona va to‘pxona bo‘lgan. 1898-yilgi Dukchi Eshon qo‘zg‘oloni qatnashchilari shu yerda qatl etilgan.', ['wiki-qala', 'yuz'], 'orta', 'taxminiy'),
  davr(1902, 1902, 'Zilzilada devori yiqilgan', '“Niva” yozadi: qal’a xuddi to‘pga tutilganga o‘xshaydi, janubiy devori qulagan. Batalyondan 3 kishi halok bo‘lgan, 19 kishi yaralangan.', ['niva-1903'], 'yuqori', 'taxminiy', model='qalaXaroba'),
  davr(1903, None, 'Tiklangan qal’a', 'Devor qachon tiklangani aniqlanmagan.', ['wiki-qala'], 'orta', 'taxminiy')],
  'Surati topilmadi. Qatl etilganlar soni manbalarda 18 va 19 deb yozilgan. Devor tarhi chizmasi topilmadi, model shartli.', 'qala'),
 ob('jome-majmuasi', 'Jome majmuasi', 'madrasa va masjid', (40.78818, 72.34506, 'aniq', 'way/452166915'), [
  davr(1890, 1901, 'Yangi qurilgan majmua', 'Muhammadaliboy tashabbusi, usta Isaxon Muhammad Muso o‘g‘li loyihasi. Madrasa uzunligi 123 metr, minorasi 32 metr.', ['uza-jome', 'wiki-jome'], 'orta', 'taxminiy'),
  davr(1902, 1908, 'Zilziladan shikastlangan', '1902-yil 16-dekabrda shahar vayron bo‘ldi. Majmua shikastlangan, lekin saqlanib qolgan.', ['wiki-jome', 'wiki-zilzila-ru'], 'orta', 'taxminiy'),
  davr(1909, 1970, 'Maydonda bozor', 'Otkritkada peshtoq va ikki guldasta butun turibdi, oldida chodirli bozor. Keyin bino maktab, turar joy va ombor bo‘lgan.', ['otkritka', 'uza-jome'], 'yuqori', 'hujjat', 'jome-otkritka'),
  davr(1971, None, 'Ta’mirlangan yodgorlik', '1971–1974 va 1999–2000-yillarda ta’mirlangan. Hududida hunarmandchilik markazi bor.', ['wiki-jome', 'uza-jome'], 'yuqori', 'hujjat', 'jome-hozir')],
  'Qurilgan yili ikki xil: 1883–1890 (Vikipediya) va 1885–1892 (Kursiv). “Zilziladan omon qolgan yagona bino” degan gap ham shubhali: cherkov ham omon qolgan. “Niva” gumbazi qulagan masjidni eslaydi, lekin nomini yozmagan.', 'jome', True),
 ob('nikolay-cherkovi', 'Avliyo Nikolay cherkovi', 'cherkov', (40.75646, 72.36074, 'aniq', 'way/443295453'), [
  davr(1898, 1931, 'Ishlab turgan cherkov', 'Pishiq g‘ishtdan 1898-yilda qurib bitkazilgan, 1900-yilda ochilgan. 500 kishiga mo‘ljallangan. 1902-yilgi zilziladan omon qolgan.', ['stnicholas', 'wiki-zilzila-ru'], 'orta', 'kontur'),
  davr(1932, None, 'Yopilgan bino', 'Ibodat 1931-yilda to‘xtagan, bino 1932-yilda yopilgan. Hozir yangi aniqlangan madaniy meros obyekti hisoblanadi.', ['stnicholas', 'uztravel-meros'], 'orta', 'kontur')], 'Eski va hozirgi surati topilmadi. Commons’dagi “Andijon cherkovi” suratlari boshqa ibodatxonaga tegishli.', 'cherkov'),
 ob('devonaboy-masjidi', 'Devonaboy masjidi', 'masjid', (40.78813, 72.34062, 'aniq', 'way/452168942'), [
  davr(1899, 1943, 'Birinchi bino', '1899-yilda qurilgan, 1920-yillarda yopilgan. Bu davrdagi ko‘rinishi aniqlanmagan.', ['uztravel', 'yuz'], 'orta', 'taxminiy'),
  davr(1944, 2017, 'Qayta ochilgan masjid', '1944-yildan beri uzluksiz ishlaydi.', ['uztravel'], 'orta', 'taxminiy'),
  davr(2018, None, 'Yangi bosh masjid', '2018–2021-yillarda qayta qurilgan. 15 mingdan ortiq kishi sig‘adi, bosh gumbazining diametri 18 metr.', ['prezident', 'kun-masjid', 'uztravel'], 'yuqori', 'hujjat', 'devonaboy')],
  'Qurilgan yili ham ikki xil: 1899 (uzbekistan.travel, masjid sahifasi) va 1870 (president.uz va meros ro‘yxati). Minoralari 54 metr (president.uz) yoki 35 metr (uzbekistan.travel), modelda pastrog‘i olingan. Nomi haqida ikki xil gap bor: boy savdogar nomidan (uzbekistan.travel) va “hech kim aniq bilmaydi” (Yangi O‘zbekiston).', 'devonaboy', True),
 ob('temir-yol-vokzali', 'Temir yo‘l vokzali', 'transport', (40.76274, 72.35047, 'aniq', 'way/124552348'), [
  davr(1899, 1901, 'Shahar temir yo‘lga ulandi', 'Temir yo‘l Andijonga 1899-yilda yetib kelgan. Bu davrdagi bino ko‘rinishi aniqlanmagan.', ['wiki-shahar', 'caguide'], 'orta', 'taxminiy', model='vokzalEski'),
  davr(1902, 1902, 'Zilzilada qulagan', 'Bino butunlay vayron bo‘lgan, relslar egilgan, suv minorasining tepasi qiyshaygan. Boshpanasiz odamlar 500 dan ortiq vagonda yashagan.', ['niva-1902', 'niva-1903'], 'yuqori', 'taxminiy', model='vokzalXaroba'),
  davr(1903, 2015, 'Qayta qurilgan vokzal', 'Soatiga 50 yo‘lovchini qabul qilgan. Qayta qurilgan yili aniqlanmagan.', ['uzdaily'], 'orta', 'taxminiy', model='vokzalEski'),
  davr(2016, None, 'Yangi vokzal', '2016-yil avgustda ochilgan. Soatiga 350 yo‘lovchiga mo‘ljallangan, mehmonxonasi ham bor.', ['uzdaily'], 'yuqori', 'hujjat', 'vokzal')],
  'Eski vokzalning surati topilmadi, u necha marta qayta qurilgani ham noma’lum.', 'vokzal', True),
 ob('tarix-muzeyi', 'Tarix va madaniyat muzeyi', 'muzey', (40.7889, 72.34658, 'aniq', 'way/124697536'), [
  davr(1982, None, 'Maxsus muzey binosi', 'Muzey 1934-yilda tashkil etilgan, bu binoga 1982-yilda ko‘chgan. Fasadidagi bo‘rtma tasvirni Sankt-Peterburgdan kelgan haykaltaroshlar ishlagan. Fondida 156 mingdan ortiq ashyo bor.', ['gov-muzey', 'uza-muzey'], 'yuqori', 'hujjat', 'muzey-panno')], 'Balandligi suratdan, fasadi janubga qarashi xaritadan chamalangan.', 'muzey', True),
 ob('adu-asosiy-bino', 'ADU asosiy binosi', 'universitet', (40.78826, 72.37201, 'aniq', 'way/1322036351'), [
  davr(1983, 2012, 'Pedagogika institutining yangi binosi', 'Besh qavatli, 1600 o‘rinli o‘quv binosi. Institut 1992-yilda universitetga aylangan.', ['adu-pasport', 'wiki-adu'], 'yuqori', 'taxminiy'),
  davr(2013, None, 'Rekonstruksiyadan keyin', 'Ustunli peshtoq va shisha kirish. 2013-yilda rekonstruksiya qilingan.', ['adu-pasport'], 'yuqori', 'hujjat', 'adu-asosiy')],
  'Universitet hujjatida qurilgan yili 1983, Vikipediyada esa 1981-yilda bitgan, 1982-yildan ishlagan.', 'adu', True),
 ob('bobur-bogi', 'Bobur milliy bog‘i', 'bog‘', (40.72137, 72.43794, 'aniq', 'way/531919685'), [
  davr(1973, 1991, '“Bog‘ishamol” dam olish maskani', '1973-yilda adirdan 300 gektar yer ajratilib, minglab chinor, qayrag‘och va archa ekilgan.', ['uza-bog'], 'yuqori', 'taxminiy', model='boburbogEski'),
  davr(1992, None, 'Bobur nomidagi milliy bog‘', '1992-yildan Bobur nomida, maydoni 357 gektar. Moviy gumbazli muzey, Boburning ramziy qabri va osma yo‘l shu yerda.', ['uza-bog', 'wiki-bog'], 'yuqori', 'hujjat', 'bog-muzey bog-osma-yol')],
  'Maydoni 357 (UzA) va 300 gektar (Vikipediya), osma yo‘l 3,5 va 2 km deb yozilgan. Xaritada adir balandligi yo‘q, daraxtlar o‘rni shartli.', 'boburbog', True),
 ob('navoiy-bogi', 'Alisher Navoiy bog‘i', 'bog‘', (40.78491, 72.35479, 'aniq', 'way/486548233'), [
  davr(2000, None, 'Markaziy istirohat bog‘i', '1999–2000-yillarda qayta ta’mirlangan. Gumbazli oq ayvoni va katta amfiteatri bor.', ['wiki-shahar'], 'orta', 'hujjat', 'navoiy-rotonda navoiy-amfiteatr')], 'Bog‘ qachon ochilgani aniqlanmagan. Chegarasi aniq, lekin ayvon, amfiteatr va daraxtlarning bog‘ ichidagi o‘rni shartli.', 'bog', True),
 ob('viloyat-teatri', 'Bobur nomidagi teatr', 'teatr', (40.78279, 72.34792, 'aniq', 'way/180742632'), [
  davr(2007, None, 'Viloyat musiqali drama teatri', 'Truppani 1919-yilda Hamza Hakimzoda Niyoziy tuzgan. Bino 2005-yil may voqealarida yongan, 2007-yilda qayta ta’mirlangan.', ['uztravel-teatr', 'wiki-teatr', 'gazeta'], 'yuqori', 'hujjat', 'teatr')], 'Bino qachon qurilgani topilmadi, shuning uchun 2007-yildan ko‘rinadi. Old tomoni sharqqa qaraydi: buni 2023-yilgi suratdagi quyosh holati ko‘rsatadi.', 'teatr', True),
 ob('viloyat-kutubxonasi', 'Bobur nomidagi kutubxona', 'kutubxona', (40.78382, 72.34761, 'aniq', 'way/180742633'), [
  davr(1965, 2020, 'Uch qavatli kutubxona', 'Bino 1965-yilda qurilgan. Kutubxonaning o‘zi esa qariyb 120 yillik.', ['prez-kutubxona', 'uza-kutubxona'], 'yuqori', 'kontur', model='kutubxonaEski'),
  davr(2021, None, 'Rekonstruksiyadan keyin', '2021-yilda to‘liq yangilangan. Fondida 872 mingdan ortiq kitob bor.', ['prez-kutubxona'], 'yuqori', 'hujjat')], 'Ochiq litsenziyali surati topilmadi. Bugungi modeli president.uz suratiga qarab yasalgan, fasadi sharqqa qarashi chamalangan. Fond hajmi UzA’da 400 mingdan ortiq nom deb berilgan.', 'kutubxona', True),
 ob('bobur-uy-muzeyi', 'Bobur uy-muzeyi', 'muzey', (40.78681, 72.34264, 'aniq', 'relation/20813209'), [
  davr(1800, 1989, 'Eski madrasa o‘rni', 'Rivoyatga ko‘ra Bobur davrida madrasa bo‘lgan, u ketgach buzilgan. XVIII asr oxirida hukmron oila qarorgohi sifatida tiklangan.', ['uztravel-uy'], 'past', 'taxminiy'),
  davr(1990, None, 'Muzey, eski Ark ichi madrasasi', '1990-yilda rekonstruksiya qilinib, muzeyga aylantirilgan. Hozir tarix muzeyining bo‘limi, 2026-yilda yana yangilanishi e’lon qilingan.', ['uztravel-uy', 'uztravel-meros', 'kursiv'], 'orta', 'kontur')], 'Surati topilmadi. Meros ro‘yxatida XVI asr binosi deyilgan. Sayohat saytlari uni Bog‘ishamoldagi gumbazli muzey bilan adashtiradi.', 'boburuy'),
 ob('xonaqo-masjidi', 'Xonaqo masjidi', 'masjid', (40.76183, 72.32888, 'taxminiy', 'way/1525151124'), [
  davr(1561, None, 'Sherali Eshon qurgan masjid', 'Meros ro‘yxatida 1561-yil deb yozilgan. Shunga ko‘ra, shahardagi eng eski ibodat joylaridan biri.', ['uztravel-meros'], 'orta', 'taxminiy')],
  'Surati topilmadi. Hozirgi bino o‘sha asrdan qolgani yoki keyin qayta qurilgani yozilmagan. Kontur ro‘yxatdagi koordinataga eng yaqin binodan olindi.', 'xonaqo'),
 ob('yorkentli-shayx', 'Yorkentli shayx mozori', 'qabriston', (40.79486, 72.33342, 'taxminiy', 'way/344219881'), [
  davr(1866, 2023, 'Xudoyorxon inoyatnomasi berilgan mozor', 'Yorkentli shayx XVII asrda yashagan ulamo, Offoq xo‘ja avlodidan deyiladi. 1866-yilda Xudoyorxon mozor nomiga inoyatnoma bergan.', ['uztravel-meros'], 'orta', 'taxminiy'),
  davr(2024, None, 'Bugungi qabriston', 'Kirishda ustida yog‘och soyaboni bor g‘ishtin darvoza turadi. Ziyoratgoh madaniy meros ro‘yxatida.', ['uztravel-meros'], 'orta', 'hujjat', 'yorkentli')],
  'Modeldagi darvoza bugungi, 2024-yilgi suratdan. U qachon qurilgani va aynan qayerda turgani aniqlanmagan, joyi surat koordinatasidan chamalangan.', 'yorkentli', True),
 ob('aeroport', 'Andijon aeroporti', 'transport', (40.73916, 72.31313, 'aniq', 'way/180729290'), [
  davr(1979, None, 'Aerovokzal', 'Bino 1979-yilda qurilgan, soatiga 200 yo‘lovchiga mo‘ljallangan. Yonida yangi terminal qurilmoqda, bu bino esa buzilishi mumkin.', ['uza-aeroport', 'kun-aeroport'], 'yuqori', 'hujjat', 'aeroport')],
  'Balandligi suratdan chamalangan. Yangi terminal modelda yo‘q.', 'aeroport', True),
 ob('bobur-arena', 'Bobur Arena', 'stadion', (40.81363, 72.32917, 'aniq', 'way/479420779'), [
  davr(2003, None, 'Shahar stadioni', '2003-yil 5-iyunda “Sog‘lom avlod” nomi bilan ochilgan, keyin “Bobur Arena” bo‘lgan. 18 360 tomoshabin sig‘adi.', ['wiki-arena', 'yuz-arena'], 'orta', 'hujjat', 'bobur-arena')],
  'Old tomoni Mustaqillik ko‘chasiga qaratildi, minoraning o‘rni ham chamalangan. Tribuna ranglari shartli.', 'arena', True),
 ob('hamkorbank', 'Hamkorbank bosh ofisi', 'bank', (40.76968, 72.34193, 'aniq', 'way/464718249'), [
  davr(2019, None, 'Bank bosh ofisi', 'Bobur shohko‘chasidagi eng ko‘zga tashlanadigan binolardan. O‘rtasida oltinrang oynali yumaloq minora bor.', ['commons-hamkor', 'osm'], 'orta', 'hujjat', 'hamkorbank', nomalum=True)],
  'Qurilgan yili va me’mori topilmadi. Balandligi suratdan chamalangan.', 'hamkor', True),
 ob('chinor-masjidi', 'Chinor masjidi', 'masjid', (40.78987, 72.34744, 'aniq', 'way/488981325'), [
  davr(2022, None, 'Eski shahardagi jome', 'Meros ro‘yxatida “Chinortagi masjidi” deb yozilgan, XX asr binosi. Milliy me’morchilik uslubida, holati yaxshi.', ['uztravel-meros'], 'orta', 'hujjat', 'chinor', nomalum=True)],
  'Aniq yili topilmadi, bugungi peshtoq qachon qurilgani ham noma’lum. Old tomoni sharqqa qarashi va gumbaz o‘rni chamalangan.', 'chinor', True),
 ob('bobur-haykali', 'Bobur haykali', 'haykal', (40.76172, 72.35217, 'aniq', 'node/3446241631'), [
  davr(2023, None, 'Otliq haykal', '1993-yilda hokimlik yonidagi maydonga o‘rnatilgan, 2005-yildan keyin shu yerga ko‘chirilgan. Ko‘chmas meros milliy ro‘yxatida.', ['daryo-haykal', 'qalampir'], 'orta', 'hujjat', 'bobur-haykali', nomalum=True)],
  '2024-yilda uni Registon maydoniga ko‘chirish taklif qilingan. Ko‘chirilgan-ko‘chirilmagani aniqlanmagan. O‘lchami va qaragan tomoni shartli.', 'boburHaykal', True),
 ob('navoiy-haykali', 'Alisher Navoiy haykali', 'haykal', (40.78411, 72.35197, 'aniq', 'node/4555526273'), [
  davr(2023, None, 'Bog‘ oldidagi haykal', 'Aso ushlagan Navoiy qizil granit postamentda turibdi. 2026-yil fevralda uning poyiga gul qo‘yish marosimi bo‘lgan.', ['gov-navoiy', 'osm'], 'orta', 'hujjat', 'navoiy-haykali', nomalum=True)],
  'O‘rnatilgan yili va haykaltaroshi topilmadi. O‘lchami va qaragan tomoni shartli.', 'navoiyHaykal', True),
 ob('motamsaro-ona', 'Motamsaro ona', 'yodgorlik', (40.78492, 72.34935, 'aniq', 'node/4487927593'), [
  davr(2023, None, 'Xotira xiyobonidagi yodgorlik', '2026-yil 9-may, Xotira va qadrlash kuni marosimi shu yerda o‘tgan. Haykal oldida olov joyi bor.', ['uza-xotira'], 'orta', 'hujjat', 'motamsaro-ona', nomalum=True)],
  'Haykal o‘rnatilgan yil topilmadi. O‘lchami, qaragan tomoni va orqadagi ustunlar shartli.', 'onaHaykal', True),
 ob('eski-gumbaz', 'Eski Gumbaz masjidi', 'masjid', (40.80217, 72.33222, 'aniq', 'way/443737094'), [
  davr(2024, None, 'Oltinrang gumbazli jome', 'Koshinli peshtoq va uch oltinrang gumbaz. Andijonda 1872-yilda Abdulhamidhoji buyurtmasi bilan Gumbaz madrasasi ham qurilgan.', ['commons-gumbaz', 'cisc'], 'orta', 'hujjat', 'eski-gumbaz', nomalum=True)],
  'Masjid qachon qurilgani va Gumbaz madrasasi aynan shu yerda bo‘lgani tasdiqlanmagan. Old tomoni janubga qarashi suratdagi soyadan chamalangan.', 'gumbaz', True),
]
V = [
 (1494, 'Bobur davri', 'O‘n ikki yoshli Bobur Farg‘ona taxtiga chiqdi.', 'andijon-arki', ['boburnoma']),
 (1872, 'Birinchi suratlar', 'Qo‘qon xonligi davridagi Andijon ilk bor suratga tushdi.', 'xonzoda-saroyi', ['album-saroy']),
 (1890, 'Jome bitdi', 'Eski shaharda 123 metrli madrasa, janubda qal’a.', 'jome-majmuasi', ['wiki-jome']),
 (1899, 'Poyezd keldi', 'Temir yo‘l shaharni Rossiya imperiyasi bozoriga uladi.', 'temir-yol-vokzali', ['wiki-shahar']),
 (1902, 'Zilzila', '16-dekabr, 6,4 magnituda. Shahar bir tongda vayron bo‘ldi.', 'temir-yol-vokzali', ['wiki-zilzila', 'niva-1903']),
 (1913, 'Qayta tiklanish', 'Jome oldida yana bozor qaynaydi.', 'jome-majmuasi', ['otkritka']),
 (1983, 'Yangi binolar', 'Muzey va universitet binolari qurildi.', 'adu-asosiy-bino', ['adu-pasport', 'gov-muzey']),
 (2026, 'Bugun', 'Yo‘l va binolar OpenStreetMap ma’lumotidan.', 'devonaboy-masjidi', ['osm']),
]
# 1902-yil 16-dekabr sahnalari. kamera: x, y, uzoqlik, burchak, egiklik
S = [
 dict(katta='8:45', nom='Birinchi zarba', matn='16-dekabr, sovuq va tumanli tong. Yer janubdan shimolga to‘lqindek silkindi.', manba=['niva-1903', 'wiki-zilzila-ru'], kamera=[-650, -100, 3300, .08, .6], silkin=2.2, tolqin=True, tuman=1.05, rasm=rasm('niva-kocha')),
 dict(katta='+30 daqiqa', nom='Ikkinchi zarba', matn='Yarim soatdan keyingi silkinish ancha kuchli edi. Shaharni aynan shu zarba vayron qildi.', manba=['niva-1902', 'niva-1903'], kamera=[1180, -1772, 500, .3, .46], silkin=3.6, tolqin=True, tuman=1.3, rasm=rasm('niva-lazaret')),
 dict(katta='Vokzal', nom='Vagonlar izdan otilib ketdi', matn='Bino butunlay quladi, relslar egildi. Suv minorasining tepasi qiyshayib qoldi.', manba=['niva-1902', 'niva-1903'], kamera=[-466, -1290, 230, -.35, .36], obyekt='temir-yol-vokzali'),
 dict(katta='3 bino', nom='Yevropacha uylardan qolgani', matn='Cherkov, qamoqxona va shahar banki omon qoldi. Shunday uylarning 161 tasi vayron bo‘ldi.', manba=['wiki-zilzila-ru'], kamera=[400, -2004, 190, .5, .4], obyekt='nikolay-cherkovi'),
 dict(katta='500+ vagon', nom='Uy o‘rniga vagon', matn='Qish edi, odamlar vagon va aravalarda yashadi. Pochta ikki o‘tovda ishladi: bir kunda 500 dan ortiq telegramma.', manba=['niva-1902', 'niva-1903'], kamera=[-440, -1230, 330, .9, .5], obyekt='temir-yol-vokzali'),
 dict(katta='Aniq emas', nom='Qancha odam halok bo‘ldi?', matn='Manbalar bir-biriga to‘g‘ri kelmaydi.', manba=['niva-1903', 'wiki-zilzila-ru', 'wiki-zilzila', 'meakin'], kamera=[-500, 200, 2700, .4, .7],
      raqam=[['4 500', '“Niva” jurnali, 1903'], ['4 602', 'Vikipediya (rus)'], ['700–4 880', 'Vikipediya (ingliz)'], ['7 000+', 'guvoh xati, 1903']]),
]
SB = 'Birinchi zarba soati rus manbalarida 8:45, inglizcha Vikipediyada 11:07. “Niva” yomg‘irli kun deydi, guvoh ayol yomg‘ir bo‘lmaganini yozadi. U zarbalar orasini ham yarim soat emas, bir necha daqiqa deb eslaydi. Vayron vokzal ko‘rinishi, minora va vagonlar o‘rni taxminiy.'
D = dict(versiya=1, yangilangan=Y, manbalar={k: dict(nom=a, havola=b, daraja=c, ochilgan=Y) for k, (a, b, c) in M.items()},
         vaqtlar=[dict(yil=a, nom=b, matn=c, obyekt=d, manba=e) for a, b, c, d, e in V], obyektlar=O, zilzila=dict(sahnalar=S, bahs=SB))
ids = [o['id'] for o in O]; assert len(ids) == len(set(ids))
P = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
for o in O:
    for d in o['davrlar']:
        assert d['manba'] and all(m in M for m in d['manba']), o['id']
        assert all(os.path.exists(os.path.join(P, r['fayl'])) for r in d['yana'])
        assert not d['rasm'] or os.path.exists(os.path.join(P, d['rasm']['fayl'])), d['rasm']
        assert d['korinish'] in ('hujjat','kontur','taxminiy')
        assert d['ishonch'] in ('yuqori','orta','past')
for v in S: assert all(m in M for m in v['manba']) and v.get('obyekt', ids[0]) in ids and ('rasm' not in v or os.path.exists(os.path.join(P, v['rasm']['fayl'])))
for v in D['vaqtlar']: assert v['obyekt'] in ids and all(m in M for m in v['manba'])
json.dump(D, open(os.path.join(P, 'malumot', 'obyektlar.json'), 'w', encoding='utf8'), ensure_ascii=False, indent=1)
ish = {'yuqori':'yuqori','orta':'o‘rta','past':'past'}
L = ['# Manbalar, ishonch darajasi va litsenziyalar', '', f'Hamma havola {Y} kuni ochib o‘qilgan. Turkiston albomi suratlari Wikimedia Commons orqali ko‘rilgan (loc.gov avtomatik so‘rovni ochmadi). Fayl `asboblar/obyektlar-yoz.py` dan yoziladi, qo‘lda tahrirlanmaydi.', '',
 '**Ishonch:** yuqori = birlamchi yoki rasmiy manba; o‘rta = ikkilamchi manba yoki bitta matbuot xabari; past = faqat umumiy ma’lumot, yana tekshirish kerak.', '',
 '## Obyektlar', '', '| id | Obyekt | Davrlar (ishonch) | Joyi | Nima aniq emas |', '|---|---|---|---|---|']
for o in O: L.append('| `%s` | %s | %s | %s | %s |' % (o['id'], o['nom']['uz'], '; '.join('%s–%s: %s [%s]' % (d['yildan'], d['yilgacha'] or 'hozir', ish[d['ishonch']], ', '.join(d['manba'])) for d in o['davrlar']), {'aniq':'aniq','taxminiy':'taxminiy','nomalum':'noma’lum'}[o['joy']['aniqlik']], o['bahs'] or '-'))
L += ['', '## 1902-yil 16-dekabr bo‘limi', ''] + ['- **%s**, %s: %s [%s]' % (v['katta'], v['nom'], v['matn'], ', '.join(v['manba'])) for v in S] + ['', 'Aniq emas: ' + SB]
L += ['', '## Manbalar', '', '| kalit | Manba | Turi |', '|---|---|---|'] + ['| `%s` | %s | %s |' % (k, f'[{a}]({b})' if b else a, c) for k, (a, b, c) in M.items()]
L += ['', '## Rasmlar', '', '| Fayl | Nima | Muallif | Litsenziya |', '|---|---|---|---|'] + ['| `rasm/%s.webp` | %s | %s | %s |' % (k, i, m, f'[{l}]({h})' if h else l) for k, (i, m, l, h) in R.items()]
L += ['', 'CC BY-SA rasmlar kichraytirilgan va WebP ga o‘girilgan; ular shu litsenziyada qoladi.', '“Niva” suratlari 1902–1903-yillarda bosilgan. Suratchi Penyevskiyning vafot yili tekshirilmagan.', 'Suratdagi zamonaviy binolar va panno mualliflarining huquqi alohida tekshirilmagan.', '', '## Xarita', '',
 'Binolar, yo‘llar, soy: © OpenStreetMap hissadorlari, [ODbL 1.0](https://www.openstreetmap.org/copyright). 2026-12-24 dagi nusxa. `malumot/shahar.bin`, `chiziq.json`, `izlar.json` hosila baza, ular ham ODbL ostida.', '',
 '## Shriftlar', '', 'Manrope va Unbounded: SIL Open Font License 1.1 (saytdagi `fonts/` dan olindi).', '',
 '## Ishlatilmagan, sababi bilan', '',
 '- Lonely Planet, Commons’dagi Avliyo Sergiy cherkovi otkritkasi: xaritadagi joyi bilan bog‘lab bo‘lmadi.',
 '- ADU qavat rejalari, bosh rejasi, yong‘in sxemalari: ichki hujjat, ommaga chiqmaydi. Bosh rejaga faqat bino konturini to‘g‘ri tanlash uchun qaraldi.', '']
open(os.path.join(P, 'MANBALAR.md'), 'w', encoding='utf8').write('\n'.join(L)); print(len(O), 'obyekt,', len(M), 'manba')
