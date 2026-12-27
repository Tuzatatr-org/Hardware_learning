Rozetkada 220 V, loyihangizga 5 yoki 12 V kerak. Kuchlanishni bir necha yuz kilometrga uzatishda ham, stolingizdagi manbada ham bitta qurilma ishlaydi: transformator.

## Qanday tuzilgan
Temir o'zakka ikki g'altak sim o'ralgan. Ular bir-biriga **ulanmagan**, orada faqat magnit maydon bor.

:::fig core | Ikki g'altak, bitta o'zak

1. Birinchi chulg'amga o'zgaruvchan tok beriladi.
2. Tok yo'nalishi soniyasiga 50 marta almashib, o'zakda o'zgarib turadigan magnit oqim hosil qiladi.
3. Shu o'zgarish ikkinchi chulg'amda kuchlanish uyg'otadi.

Bu hodisa **elektromagnit induksiya** deyiladi. Muhim joyi: kuchlanishni maydonning o'zi emas, uning **o'zgarishi** hosil qiladi. Shuning uchun transformator batareyadan, ya'ni o'zgarmas tokdan ishlamaydi.

:::warn
Transformatorni batareyaga yoki o'zgarmas tok manbasiga ulamang. Maydon o'zgarmaydi, chulg'am oddiy simga aylanib qoladi, tok oshib, g'altak kuyadi.

## O'ramlar nisbati
Chiqish kuchlanishi faqat o'ramlar nisbatiga bog'liq.

:::formula U2 / U1 = N2 / N1

:::fig ratio | O'ramlar qancha kam bo'lsa, volt ham shuncha kam

Misol: birinchi chulg'am 1100 o'ram, ikkinchisi 60 o'ram, kirish 220 V. Chiqish: 220 × 60 / 1100 = 12 V.

:::calc ratio

:::lab O'ramlarni o'zgartirib ko'ring

## Quvvat yo'qdan paydo bo'lmaydi
Kuchlanish pasaysa, tok oshadi, kuchlanish oshsa, tok kamayadi. Ko'paytmasi o'zgarmaydi:

:::formula U1 × I1 ≈ U2 × I2

Chiqishda 12 V da 2 A olsangiz, bu 24 W. Kirishda 220 V da taxminan 0,11 A o'tadi. Amalda bir necha foiz energiya issiqlikka ketadi, transformator shuning uchun iliq bo'ladi.

:::savol 220 V dan 5 V, 4 A oladigan transformator tarmoqdan qancha tok oladi? | Quvvat 5 × 4 = 20 W. 20 / 220 ≈ 0,09 A, ya'ni 90 mA atrofida.

## Nega elektr yuqori voltda uzatiladi
Simdagi yo'qotish tokning kvadratiga bog'liq: tok 10 barobar kamaysa, issiqlik 100 barobar kamayadi. Shuning uchun stansiyada kuchlanish yuz minglab voltga oshiriladi, shaharga kelganda esa bosqichma-bosqich tushiriladi.

:::fig line | Oshirish, uzatish, pasaytirish

## 220 V dan 5 V gacha: to'liq yo'l
Transformatordan o'zgaruvchan 12 V chiqadi, elektronikaga esa tekis 5 V kerak. Orada yana uch qadam bor:

1. **To'g'rilagich**: to'rtta diod tokni bir tomonga yo'naltiradi.
2. **Filtr**: katta kondensator (1000 µF atrofida) to'lqinni silliqlaydi.
3. **Stabilizator**: 7805 yoki DC-DC modul aniq 5 V qilib beradi.

Telefon zaryadlagichi ham shu ishni qiladi, faqat avval tokni soniyasiga o'n minglab marta uzib-ulaydi. Tez o'zgaradigan tokka mayda transformator yetadi, shuning uchun u kichkina va yengil.

| | Oddiy transformatorli manba | Impulsli manba |
|---|---|---|
| Og'irligi | og'ir | yengil |
| Foydali ish | 50–70% | 80–95% |
| Shovqini | kam | ko'proq |

## Xavfsizlik
:::warn
220 V odamni o'ldirishi mumkin. O'quv loyihasida tayyor, zavodda qilingan 5 V yoki 12 V manba ishlating. Tarmoqqa ulangan sxemani ochmang, zarur bo'lsa yoningizda malakali elektrik tursin.

Transformatorning yana bir foydasi bor: ikki chulg'am ulanmagani uchun chiqish tarmoqdan **ajratilgan**. Bu tok urish xavfini kamaytiradi. Arzon transformatorsiz manbalarda bunday himoya yo'q.

:::savol Transformatorning birinchi chulg'ami 500, ikkinchisi 1000 o'ram. Kirish 110 V. Chiqish necha volt? | 110 × 1000 / 500 = 220 V. Bu kuchaytiruvchi transformator.

:::atama Transformator | o'zgaruvchan kuchlanishni oshiradigan yoki pasaytiradigan qurilma
:::atama Chulg'am | o'zakka o'ralgan sim
:::atama O'zgaruvchan tok | yo'nalishi doim almashib turadigan tok, rozetkada 50 Hz
:::atama To'g'rilagich | o'zgaruvchan tokni bir tomonlama qiladigan diodlar
:::atama Stabilizator | kuchlanishni aniq bir qiymatda ushlab turadigan detal
