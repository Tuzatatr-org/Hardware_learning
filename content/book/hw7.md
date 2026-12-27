Loyiha stolda ishlasa, bu hali yarim ish. U batareyada necha soat turadi, manba yetadimi, simlar to'g'ri ulanganmi? Bularning javobi ikki narsada: **sxema** va **hisob-kitob**.

## Sxemani o'qish
Sxema ulanishlar xaritasi. Unda detal rasmi emas, belgisi turadi. Belgining varaqdagi o'rni ahamiyatsiz, faqat chiziqlar nimani nimaga ulagani muhim.

:::fig symbols | Bir zanjir, ikki ko'rinish

O'qish qoidalari:
- Chiziq bu sim. Kesishgan joyda **nuqta bo'lsa ulangan**, nuqta bo'lmasa ulanmagan.
- `GND` belgisi umumiy minus. Hamma GND bir-biriga ulangan hisoblanadi, garchi chiziq chizilmagan bo'lsa ham.
- `VCC`, `5V`, `3V3` plus manbani bildiradi.
- `R1`, `C2`, `U3` detallarning tartib raqami: R rezistor, C kondensator, D diod, Q tranzistor, U chip.

Notanish sxemani tushunish tartibi: avval manbani toping, keyin GND ni, keyin chipni, oxirida chipning har oyog'i qayerga borganini ko'ring.

## Quvvatni hisoblash
Har detal hujjatida tok yozilgan bo'ladi. Ularni jadvalga yig'ing:

| Detal | Kuchlanish | Tok |
|---|---|---|
| ESP32 (Wi-Fi yoqiq) | 3,3 V | 120 mA o'rtacha, 240 mA gacha sakraydi |
| Harorat sensori | 3,3 V | 1 mA |
| OLED ekran | 3,3 V | 20 mA |
| Bitta LED | 3,3 V | 10 mA |

Manba tanlashda **eng katta** tokka qarang va 30–50 foiz zaxira qoldiring. Yuqoridagi loyiha uchun 500 mA lik manba yetadi.

:::formula P = U × I

5 V da 0,5 A bu 2,5 W. Quvvat bankdan ham, telefon zaryadlagichidan ham ishlaydi.

:::calc power2

## Batareya necha soat yetadi
Batareyada **sig'im** yoziladi: mAh, ya'ni milliamper-soat. 1000 mAh batareya 100 mA ni 10 soat beradi.

:::fig mah | Uchala to'rtburchakning yuzasi bir xil

:::formula soat = mAh × 0,8 / o'rtacha tok

0,8 nima uchun? Batareyani oxirigacha bo'shatib bo'lmaydi, sovuqda va yillar o'tib sig'im kamayadi, kuchlanish o'zgartirgich ham bir qismini issiqlikka aylantiradi.

:::calc battery

## O'rtacha tok va uyqu
Chip har doim ham ishlashi shart emas. Harorat 5 daqiqada bir o'lchansa yetadi. Qolgan vaqt ESP32 **chuqur uyquda** bo'ladi.

:::fig duty | Qisqa ish, uzoq uyqu

Hisob: 5 soniya 120 mA, 295 soniya 6,5 mA.

:::formula (120 × 5 + 6,5 × 295) / 300 ≈ 8,4 mA

Nega uyquda 6,5 mA? Chipning o'zi 0,01 mA oladi, lekin tayyor platadagi quvvat LEDi, USB chipi va regulyator uxlamaydi. Uzoq ishlaydigan loyihada tayyor plata emas, ESP32 modulining o'zi va tejamkor regulyator ishlatiladi. Shunda 1000 mAh oylab yetadi.

:::lab 30 kunga yetkazib ko'ring

```cpp
// ESP32: 5 daqiqa uxlab, uyg'onadi
#define DAQIQA 60000000ULL  // µs

void setup() {
  olchaVaYubor();
  esp_sleep_enable_timer_wakeup(
    5 * DAQIQA);
  esp_deep_sleep_start();
}

void loop() {}
```

:::tip
Uyg'onganda dastur `setup()` dan qayta boshlanadi. Shuning uchun `loop()` bo'sh turadi.

:::savol 2000 mAh batareya, o'rtacha tok 8 mA. Necha kunga yetadi? | 2000 × 0,8 / 8 = 200 soat, ya'ni 8 kundan sal ko'proq.

:::savol Loyihada 60 ta LEDli lenta bor, har biri 50 mA gacha oladi. USB 500 mA beradi. Yetadimi? | Yo'q. 60 × 50 mA = 3 A. Alohida 5 V, 4 A li manba kerak, yoki yorug'likni kamaytirasiz.

:::atama Sxema | detallar belgisi va ulanishlari ko'rsatilgan chizma
:::atama GND | umumiy minus, hamma kuchlanish shunga nisbatan o'lchanadi
:::atama mAh | batareya sig'imi: necha milliamperni bir soat bera olishi
:::atama O'rtacha tok | ish va uyqu vaqtlari hisobga olingan tok
:::atama Chuqur uyqu | chip deyarli hamma qismini o'chirib qo'yadigan rejim
