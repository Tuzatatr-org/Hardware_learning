Elektronika uch so'zdan boshlanadi: kuchlanish, tok va qarshilik. Shu uchtasini tushunsangiz, sxemadagi har bir detalning vazifasi oydinlashadi.

## Uch asosiy kattalik
Suv quvurini ko'z oldingizga keltiring. Suvni bosim itaradi, tor joy to'sadi, natijada ma'lum miqdorda suv oqadi. Elektrda ham xuddi shunday.

:::fig water | Bosim, tor joy va oqim

| Kattalik | Belgisi | O'lchovi | Suvda nimaga o'xshaydi |
|---|---|---|---|
| Kuchlanish | U | volt, V | bosim |
| Tok | I | amper, A | oqim miqdori |
| Qarshilik | R | om, Ω | quvurning torligi |

Elektronikada tok ko'pincha kichik bo'ladi, shuning uchun **milliamper** ishlatiladi: 1 A = 1000 mA. Bitta LED 10–20 mA, telefon zaryadlagichi 2 A gacha beradi.

## Om qonuni
Uch kattalikni bitta formula bog'laydi. Ikkitasini bilsangiz, uchinchisi chiqadi.

:::formula I = U / R

- Tok kerak bo'lsa: I = U / R
- Qarshilik kerak bo'lsa: R = U / I
- Kuchlanish kerak bo'lsa: U = I × R

:::calc ohm

Hisobda birliklarga e'tibor bering: formulaga **amper** qo'yiladi. 20 mA bu 0,02 A.

:::savol 5 V manbaga 250 Ω rezistor ulandi. Tok qancha? | 5 / 250 = 0,02 A, ya'ni 20 mA.

## Tok faqat yopiq zanjirda oqadi
Tok batareyaning plusidan chiqib, detallardan o'tib, minusiga qaytadi. Yo'l bir joyda uzilsa, tok **hamma joyda** to'xtaydi. Kalit aynan shuni qiladi.

Agar plus va minus qarshiliksiz ulanib qolsa, bu **qisqa tutashuv**: tok juda kattalashib ketadi, sim qiziydi, batareya shikastlanadi.

:::warn
Li-ion batareyani (telefon, powerbank, 18650) hech qachon qisqa ulamang. U yuzlab amper berishi va yonib ketishi mumkin. Himoya platasi bor batareya ishlating.

## LED nega rezistorsiz kuyadi
LED oddiy lampadek emas. Kuchlanish past paytda undan tok deyarli o'tmaydi. Chegaradan sal oshgach, tok birdan ko'payib ketadi.

:::fig knee | 2 V atrofida tok keskin oshadi

LED o'zini cheklay olmaydi, shuning uchun yoniga doim rezistor qo'yiladi. Rezistor ortiqcha kuchlanishni o'ziga oladi.

| LED rangi | O'ziga oladigan kuchlanish |
|---|---|
| qizil | 1,8–2,2 V |
| sariq, yashil | 2,0–2,4 V |
| ko'k, oq | 2,8–3,4 V |

:::lab LEDni kuydiring va qutqaring

## Rezistorni hisoblash
1. Manbadan LED kuchlanishini ayiring: 9 − 2 = 7 V.
2. Kerakli tokka bo'ling: 7 / 0,015 = 467 Ω.
3. Eng yaqin **kattaroq** standart qiymatni oling: 470 Ω.

:::fig ohm | Butun hisob bir qatorda

:::calc ledr

:::tip
Zamonaviy LEDlar 2–5 mA da ham yaxshi ko'rinadi. Batareyali loyihada 1 kΩ qo'ysangiz, yorug'lik yetadi, batareya esa uzoqroq ishlaydi.

## Ko'p uchraydigan xatolar
- **LED yonmadi.** Avval teskari ulanganini tekshiring: uzun oyoq plusga, kalta oyoq minusga.
- **LED juda xira.** Rezistor katta yoki manba kuchlanishi LEDnikidan past.
- **LED bir marta yalt etib o'chdi.** Rezistorsiz ulangan, u kuygan.
- **Bitta rezistorga bir nechta LED parallel ulangan.** Tok teng bo'linmaydi, biri yorug'roq yonadi va tezroq kuyadi. Har LEDga alohida rezistor qo'ying.

:::savol 12 V manba, oq LED (3 V), 10 mA kerak. Qanday rezistor olasiz? | (12 − 3) / 0,01 = 900 Ω. Standart qatorda 1 kΩ bor, tok 9 mA bo'ladi, bu yetarli.

:::atama Kuchlanish | tokni itaradigan elektr bosimi, volt (V)
:::atama Tok | simdan bir soniyada o'tadigan zaryad, amper (A)
:::atama Om qonuni | tok kuchlanishga to'g'ri, qarshilikka teskari bog'liq: I = U / R
:::atama LED | tok o'tganda yorug'lik chiqaradigan diod
:::atama Anod | LED yoki diodning plus oyog'i, odatda uzunrog'i
