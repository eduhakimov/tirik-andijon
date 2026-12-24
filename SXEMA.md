# Tirik Andijon: sxema

Holat: 2026-12-24. Birinchi versiya chiqdi: https://eduhakimov.github.io/tirik-andijon/

## Bir gapda
Andijon markazining 3D maketi. Vaqt surgichi surilsa, shahar 1494-yildan bugungacha o‘zgaradi, har binoda surat, qisqa matn va manba bor.

## Kimga, nima foyda
| Kim | Nima oladi |
|---|---|
| Arxitektura talabasi | Shahar qanday o‘sganini bitta ekranda ko‘radi, manbasi bilan |
| O‘qituvchi | Darsda proyektorda ochadi, kerakli yil va binoga havola beradi |
| Mehmon, andijonlik | Telefonda shahar tarixini 3 daqiqada ko‘radi |

## Birinchi versiya chegarasi
**Kiradi:** 25 obyekt, 8 bekat, 1902-yilgi zilzila bo‘limi, 4 til (o‘zbek, ingliz, rus, xitoy), telefon va kompyuter, manba va ishonch darajasi, obyektga to‘g‘ridan-to‘g‘ri havola.

**Kirmaydi:** bino ichi, AR, ovoz, foydalanuvchi qo‘shadigan material. Bular keyingi bosqichlarda.

## Ekranlar
1. **Xarita**: butun ekran. Surish, yaqinlashtirish, burish.
2. **Vaqt surgichi**: 1494, 1872, 1890, 1899, 1902, 1913, 1983, 2026. Bekat bosilsa, kamera o‘sha davrning asosiy obyektiga uchadi.
3. **Obyekt oynasi**: surat, davr, 2–3 gap, ko‘rinish belgisi, “Nima aniq emas”, manbalar. Telefonda pastki varaq.
4. **Obyektlar ro‘yxati**: yil bo‘yicha.
5. **O‘sha kun** (1902): 6 sahna. Birinchi va ikkinchi zarba, vokzal, omon qolgan 3 bino, vagonda yashash, qurbonlar soni bo‘yicha manbalar farqi. Havola: `#yil=1902&kun=1`.

## Halollik qoidasi (loyihaning asosi)
| Ko‘rinish | Ma’nosi |
|---|---|
| Qattiq model, to‘q sariq belgi | Hujjatli surat asosida, soddalashtirilgan |
| Qattiq oddiy hajm, kulrang belgi | Joyi va konturi aniq, ko‘rinishi soddalashtirilgan |
| Yo‘l-yo‘l shaffof model | Taxminiy qayta tiklash |
| Xaritada yo‘q, alohida tugma | Joyi aniqlanmagan |

O‘tgan davrlarda oddiy uylar ko‘tarilmaydi: OpenStreetMap’da birorta binoning qurilgan yili yo‘q. O‘rnida bugungi ko‘chalarning xira izi turadi va bu ekranda yozilgan. Bugungi uylarning ham balandligi shartli: 38 751 binodan taxminan 318 tasida qavat soni bor.

## Ma’lumot modeli
`malumot/obyektlar.json`:
```
obyekt { id, nom, tur, joy{lat, lon, aniqlik, osm}, model, toliq, bahs,
         davrlar[{ yildan, yilgacha, holat, matn, rasm, yana[], model, manba[], ishonch, korinish }] }
```
- `id` “Bobur izidan” bilan umumiy. Havola: `#yil=1494&obyekt=andijon-arki`.
- JSON qo‘lda yozilmaydi: `asboblar/obyektlar-yoz.py` uni va `MANBALAR.md` ni birga yozadi, xatoni tekshiradi.
- `zilzila { sahnalar[], bahs }`: 1902-yil 16-dekabr sahnalari, kamera o‘rni bilan.
- Tarjima: `asboblar/til/*.txt`, keyin `asboblar/til-yoz.py`. Kalit o‘zbekcha matnning o‘zi, tarjimasi yo‘g‘ini skript aytadi.
- `yana[]`: qo‘shimcha suratlar. Davrdagi `model`: o‘sha davrning alohida ko‘rinishi, masalan eski vokzal.
- `yildan: 2026` “qurilgan yili aniqlanmagan, bugun bor” degani.
- `malumot/shahar.bin.gz`: binolar konturi, markaz, Bobur bog‘i, Bobur Arena va aeroport atrofi, 600 KB. `asboblar/shahar-tayyorla.py` tayyorlaydi.

## Texnik tanlov
| Tanlov | Sabab |
|---|---|
| Statik sayt, server yo‘q | GitHub Pages’da bepul turadi |
| O‘z yengil WebGL2 dvijogi | Bitta turdagi hajm chiziladi, tayyor kutubxona ortiqcha yuk. Kamchiligi: uni o‘zimiz saqlaymiz |
| three.js’ga o‘tish sharti | Fotogrammetriya yoki tayyor glTF model kerak bo‘lsa |
| Alohida repo `tirik-andijon` | O‘z git tarixi bor, asosiy saytni og‘irlashtirmaydi, “Bobur izidan” ham shunday |
| Umumiy qobiqdan faqat `i18n.js` va bosh sahifa havolasi | Xarita butun ekranni egallaydi, qobiq tugmalari vaqt surgichini to‘sadi. `himoya.js` ulanmagan: CC BY-SA va ODbL nusxalashni to‘sishga ruxsat bermaydi |
| Faqat qorong‘i ko‘rinish | Davr ranglari shunga tuzilgan |
| Binolar siqilgan ikkilik faylda | Sekin internet uchun |

## O‘lchov natijasi
| Sharoit | Natija |
|---|---|
| To‘liq yuklanish hajmi | 1 MB (siqilmagan holda) |
| Sekin 4G va 4 barobar sekin protsessor taqlidi | matn 1,9 s, xarita 4,3 s, butun shahar 7,5 s |
| Kadr tezligi, shu kompyuter (RTX 3060) | 140+ |
| 360 va 390 px | yon tomonga surilish yo‘q |

**Sinalmagan:** haqiqiy telefon, Safari/iPhone, ikki barmoq bilan boshqarish, kuchsiz telefon videokartasi. Taqlid protsessorni sekinlatadi, videokartani emas.

## Manbalar
48 manba, ro‘yxati `MANBALAR.md` da: Boburnoma, Turkiston albomi suratlari, otkritka, OpenStreetMap, muzey va universitet hujjatlari, matbuot. Ziddiyatlar yashirilmagan, obyektning “Nima aniq emas” qismida.

## Xavflar
| Xavf | Chora |
|---|---|
| Kuchsiz telefonda sekin ishlash | Uzoqdagi mayda uylar chizilmaydi, bino modellari kerak bo‘lganda yasaladi, piksel zichligi o‘zi pasayadi. Haqiqiy telefonda sinash shart |
| Taxmin haqiqat deb qabul qilinishi | Yo‘l-yo‘l model va yozuv |
| Surat huquqi | Litsenziyasi noma’lum narsa chiqarilmaydi. ADU suratiga ruxsat borligini Bahtiyorjon Hakimov 2026-12-24 kuni tasdiqlagan |
| Eski binolar joyi noma’lum | Xaritaga qo‘yilmaydi, arxiv izlanadi |

## Bosqichlar
1. **Birinchi versiya** (tayyor): 3D markaz, surgich, 25 obyekt, 18 tasi to‘liq. Qolgan 7 tasida surat, joy yoki ko‘rinish manbasi yetishmaydi:
   qo‘rg‘on, Xonzoda saroyi, karvonsaroy, qal’a, cherkov, Bobur uy-muzeyi, Xonaqo masjidi.
2. **Keyingi ish**: haqiqiy telefonda sinash, muzey va arxivdan eski suratlar, WebGL’siz qurilmaga ro‘yxat.
3. **Chiqarish**: faqat siz ko‘rib tasdiqlagandan keyin.
4. **Kengaytirish**: talabalar o‘lchagan binolar, ovozli sayohat, “Bobur izidan” bilan havola.

## Birinchi versiya qachon tayyor
- [x] 25 obyektning har birida surat yoki “surat topilmadi” yozuvi, manba va ishonch darajasi bor
- [x] Har bir surat huquqi aniq
- [ ] Oddiy Android telefonda kamida 30 kadr, iPhone’da ochiladi
- [x] Sekin 4G’da xarita 5 soniyada ko‘rinadi (taqlidda)
- [x] 360 px da yon surilish yo‘q, tugmalar 44 px atrofida yoki katta
- [ ] Rus, ingliz va xitoy matnini til biladigan kishi ko‘rib chiqqan
- [ ] Faktlarni Andijon tarixini biladigan kishi ko‘rib chiqqan
