Sxema tayyor, dastur ishlayapti, endi unga uy kerak. Korpusni kompyuterda chizish **CAD** deyiladi. Bu bobda o'lcham olishdan to 3D printerga yuborishgacha bo'lgan yo'lni ko'rasiz.

## Qaysi dastur
| Dastur | Kimga mos | Narxi |
|---|---|---|
| Tinkercad | birinchi marta, brauzerda | bepul |
| FreeCAD | aniq o'lchamli detallar | bepul, ochiq kod |
| Fusion | murakkab loyihalar | shaxsiy foydalanishga cheklangan bepul turi bor |

Jamoa bitta dasturni tanlasin, aks holda fayl almashish qiyinlashadi. Tavsiyamiz: kim yangi bo'lsa Tinkercad, plata korpusi uchun FreeCAD.

## Avval o'lcham
Chizishdan oldin platani shtangensirkulda o'lchab, qog'ozga yozing:
1. uzunlik, kenglik, eng baland detalning balandligi;
2. vint teshiklari markazlari orasi va diametri;
3. USB, tugma va LEDlarning chetdan masofasi.

:::tip
Mashhur platalarning tayyor modeli internetda bor. "ESP32 DevKit step file" deb qidiring va modelga joylashtirib ko'ring. Lekin asosiy o'lchamlarni baribir o'zingiz tekshiring: klon platalar farq qiladi.

## Eskiz va bog'lanishlar
Model yassi chizmadan, ya'ni **eskizdan** boshlanadi. Eskizga ikki xil shart qo'yiladi:
- **o'lcham**: uzunlik 60 mm, burchak 90°;
- **bog'lanish**: ikki chiziq parallel, teng yoki markazga bog'langan.

Shartlar yetmasa, chiziq sichqonchaga ergashib suriladi. Hammasi yetarli bo'lsa, eskiz **to'liq aniqlangan** deyiladi va rangi o'zgaradi. FreeCAD'da u yashil bo'ladi.

:::lab Eskizni qotirib ko'ring

## Parametr: bitta raqam, butun model
O'lchamlarga nom bering va formula bilan bog'lang. Shunda plata almashsa, bitta raqamni o'zgartirasiz.

:::fig params | Korpus plataga ergashadi

:::formula korpus = plata + 2 × tirqish + 2 × devor

:::calc case

## Model qanday quriladi
:::fig steps | To'rt qadamda quticha

1. **Eskiz**: asosning to'rtburchagi.
2. **Ko'tarish** (pad, extrude): eskizga balandlik beriladi.
3. **O'yish** (pocket, cut): ichi bo'shatiladi, devor qoladi.
4. **Teshik va yumaloqlash**: USB, vint, burchaklar.

Bu qadamlar ro'yxati saqlanib qoladi. Keyin 1-qadamga qaytib o'lchamni o'zgartirsangiz, qolganlari o'zi qayta bajariladi.

## 3D bosish uchun tirqishlar
Printer eritilgan plastikni qatlam-qatlam yotqizadi. Plastik biroz yoyiladi, shuning uchun teshiklar kichrayadi, devorlar qalinlashadi.

:::fig gaps | Boshlash uchun yaxshi qiymatlar

| Joy | Qancha |
|---|---|
| Plata va devor orasi | har tomonda 0,5 mm |
| Devor qalinligi | 2–2,4 mm |
| Qopqoq va korpus orasi | 0,2–0,4 mm |
| M3 vint erkin o'tadigan teshik | 3,4 mm |
| M3 vint o'zi qotadigan teshik | 2,5 mm atrofida |
| USB ulagich atrofida | har tomonda 0,5 mm |
| Plata ostidagi ustuncha | 4 mm |

:::warn
Bu raqamlar har printerda biroz boshqacha. Butun korpusni bosishdan oldin faqat bitta burchagini va bitta vint teshigini bosib sinang. 15 daqiqalik namuna 5 soatlik xatodan qutqaradi.

## Printerga yuborish
1. Modelni **STL** yoki **3MF** qilib saqlang.
2. Slicer dasturida oching (Bambu Studio, PrusaSlicer, Cura).
3. Katta yassi tomonini pastga qo'ying.
4. Qatlam 0,2 mm, to'ldirish 15–20 foiz.
5. Osilib turgan joylar bo'lsa, tayanch (support) yoqing.

Issiq joyda turadigan korpus uchun PLA emas, PETG oling: PLA 55–60 °C da yumshaydi, mashina salonida bu harorat yozda bemalol bo'ladi.

:::savol Plata 70 × 50 mm, tirqish 0,5, devor 2 mm. Tashqi o'lcham qancha? | 70 + 1 + 4 = 75 mm va 50 + 1 + 4 = 55 mm.

:::savol Qopqoq juda qattiq kiryapti. Nimani o'zgartirasiz? | Qopqoq tirqishini 0,1 mm ga oshirib, faqat qopqoqning chetini qayta bosib ko'rasiz. Korpusni qayta bosish shart emas.

:::atama CAD | detalni kompyuterda aniq o'lcham bilan chizish
:::atama Eskiz | modelning yassi, ikki o'lchamli asosi
:::atama Parametr | nomi bor va formulada ishlatiladigan o'lcham
:::atama Tirqish | ikki detal orasida ataylab qoldirilgan joy
:::atama STL | 3D printer uchun model fayli
:::atama Slicer | modelni qatlamlarga bo'lib, printerga tayyorlaydigan dastur
