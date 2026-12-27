Odam ro'yxatda o'nlab videoni ko'radi va bir soniyada bittasini tanlaydi. Shu payt u videoni emas, muqovani ko'radi.

## Telefonda muqova qancha bo'ladi
Muqovani kompyuterda katta qilib yasaymiz, ko'pchilik esa uni telefonda ko'radi. U yerda rasm bosh barmoq tirnog'idek qoladi. Inglizcha "thumbnail" so'zi ham aynan "bosh barmoq tirnog'i" degani.

:::fig shrink | Ikki muqova telefon ro'yxatiga tushganda

:::formula telefondagi harf = harf × 160 / 1280

| Harf, muqovada | Telefonda | O'qiladimi |
|---|---|---|
| 40 piksel | 5 piksel | yo'q |
| 80 piksel | 10 piksel | qiynalib |
| 112 piksel | 14 piksel | ha |
| 160 piksel | 20 piksel | uzoqdan ham |

Eslab qolish oson: harf balandligi muqova balandligining oltidan biridan kichik bo'lmasin.

## Ikki-to'rtta so'z
Muqova sarlavhani takrorlamaydi, uni to'ldiradi. Sarlavhada "ESP32 bilan aqlli chiroq yasaymiz" deb yozilgan bo'lsa, muqovaga "Chapak bilan yonadi" deb yozing.

| Uzun va quruq | Qisqa va qiziq |
|---|---|
| Batareya sinovi natijalari | 3 kun quvvat |
| Transformator haqida ma'lumot | 220 V qayerga ketdi? |
| Robot yasash, 4-qism | U yiqilmadi! |

## Yozuv va fon
Rang chiroyli bo'lishi yetarli emas, yorqinligi farq qilishi kerak. Bu farq **kontrast** deyiladi.

:::fig pairs | To'rt juftlik va ularning kontrasti

:::calc contrast

Oddiy yozuv uchun kamida 4,5 : 1, yirik yozuv uchun 3 : 1 kerak. Bu sonlar saytlar uchun yozilgan xalqaro WCAG qoidasidan olingan, muqovaga ham mos keladi.

:::tip
Muqovani oq-qora qilib ko'ring. Yozuv yo'qolib qolsa, rang emas, yorqinlik farqi yetishmayapti.

## Nimani qayerga qo'yamiz
:::fig safezone | Matn, asosiy narsa va bo'sh burchak

- Yozuv chapda, asosiy narsa o'ngda tursa, ko'z ikkalasini tez topadi.
- Fon toza bo'lsin. Orqadagi simlar va stol ustidagi buyumlar matnni yutib yuboradi.
- Tik videoda tepa va pastki chetni ham bo'sh qoldiring, u yerda ism va tugmalar turadi.

:::lab Muqovani o'qiladigan qiling

## Shrift va uslub
- Bitta yo'g'on, oddiy shrift oling.
- Uchtadan ko'p rang ishlatmang: fon, yozuv va bitta urg'u.
- Jamoaning hamma videosida bir xil uslub bo'lsin. Odam ro'yxatda sizni darrov taniydi.

:::warn
Muqova va'da beradi. U yerda ko'rsatilgan narsa videoning birinchi soniyalarida chiqsin, aks holda odam aldangandek bo'lib ketib qoladi.

## O'lchamlar
YouTube muqovasi 16:9 nisbatda bo'ladi. Eni kamida 640 piksel, tavsiya etilgani esa 3840×2160. Fayl JPG yoki PNG. Shorts uchun muqova tik, 9:16.

## Tekshirish
1. Telefonda ochib, qo'lingizni to'liq cho'zing. O'qildimi?
2. Do'stingizga 2 soniya ko'rsating va "nima yozilgan edi?" deb so'rang.
3. Boshqa videolar orasiga qo'yib ko'ring. Ko'z birinchi unga tushdimi?

:::savol Harf 1280 pikselli muqovada 96 piksel. Telefonda, 160 pikselli ro'yxatda qancha bo'ladi? | 96 / 8 = 12 piksel. O'qiladi, lekin sal kattaroq bo'lgani yaxshi.

:::savol Oq fondagi sariq yozuv nega o'qilmaydi, axir ranglar har xil-ku? | Ranglar har xil, lekin ikkalasi ham yorug'. Kontrast bor-yo'g'i 1,3 : 1.

:::atama Muqova (thumbnail) | video ochilishidan oldin ko'rinadigan kichik rasm
:::atama Kontrast | ikki rang yorqinligining farqi, 1 : 1 dan 21 : 1 gacha
:::atama Piksel | ekrandagi bitta nuqta
:::atama Shrift | harflarning ko'rinishi, masalan, yo'g'on yoki ingichka
