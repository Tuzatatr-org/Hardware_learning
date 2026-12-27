Tugma faqat "ha" yoki "yo'q" deydi. Harorat, yorug'lik yoki burchak esa orada minglab qiymat oladi. Bu bobda chip oraliq qiymatni qanday o'qishini (ADC) va qanday chiqarishini (PWM) o'rganamiz.

## Kuchlanishdan songa: ADC
Chip kuchlanishni o'lchab, songa aylantiradi. Bu ishni **ADC** bajaradi. Arduino Uno'da u 0–5 V oralig'ini 1024 ta zinaga bo'ladi.

:::fig adcsteps | Har voltga o'z raqami

:::formula son = kuchlanish / 5 V × 1023

Teskarisi ham kerak bo'ladi: `float volt = son * 5.0 / 1023;`

:::calc adc

## Potensiometrni ulash
Potensiometr buragichli bo'luvchi. Uch oyog'i bor:
1. Bir chetki oyog'i 5 V ga.
2. Ikkinchi chetki oyog'i GND ga.
3. O'rtadagisi A0 ga. Burasangiz, undagi kuchlanish 0 dan 5 V gacha o'zgaradi.

Yorug'lik sensori (fotorezistor) ham shunday o'qiladi: u 10 kΩ rezistor bilan bo'luvchi hosil qiladi, o'rta nuqta analog oyoqqa boradi.

## Sondan yorug'likka: PWM
Raqamli oyoq faqat 0 yoki 5 V bera oladi. Oraliq yorug'lik uchun uni juda tez yoqib-o'chiramiz.

:::fig flicker | Sekin bo'lsa miltillaydi, tez bo'lsa tekis

Arduino Uno'da PWM soniyasiga 490 marta (5 va 6-oyoqlarda 980 marta) takrorlanadi. Ko'z bunday tezlikni sezmaydi va o'rtachasini ko'radi.

:::fig pwm3 | To'ldirish 10, 50 va 90 foiz

Yoniq vaqtning ulushi **to'ldirish** (duty) deyiladi. `analogWrite(oyoq, qiymat)` 0 dan 255 gacha son oladi:

- `analogWrite(9, 0)` doim o'chiq;
- `analogWrite(9, 64)` chorak qismi yoniq, 25%;
- `analogWrite(9, 255)` doim yoniq.

:::calc pwm

:::lab Chastota va to'ldirishni o'zgartiring

:::warn
PWM haqiqiy oraliq kuchlanish emas, u hamon 0 va 5 V turtkilari. Shuning uchun LEDga rezistor baribir kerak: yoniq paytda unga to'liq 5 V tushadi.

## Ikkalasini birlashtiramiz
```cpp
void setup() {
  pinMode(9, OUTPUT);
}

void loop() {
  int son = analogRead(A0); // 0–1023
  analogWrite(9, son / 4);  // 0–255
}
```

1024 ni 256 ga bo'lsak 4 chiqadi, shuning uchun 4 ga bo'lamiz. Oraliqlar boshqacha bo'lsa, `map(son, 0, 1023, 0, 255)` yordam beradi.

## ESP32 da nima boshqacha
| | Arduino Uno | ESP32 |
|---|---|---|
| analogRead | 0–1023 | 0–4095 |
| Eng yuqori kuchlanish | 5 V | 3,3 V |
| PWM oyoqlari | 3, 5, 6, 9, 10, 11 | deyarli hammasi |
| PWM chastotasi | 490 yoki 980 Hz | o'zingiz tanlaysiz |

```cpp
void setup() {
  // oyoq 18, 5000 Hz, 8 bit
  ledcAttach(18, 5000, 8);
}

void loop() {
  int son = analogRead(34); // 0–4095
  ledcWrite(18, son / 16);  // 0–255
}
```

:::tip
ESP32 da Wi-Fi yoqilganda analog kirish uchun 32–39 oyoqlarni ishlating. Qolgan analog oyoqlar Wi-Fi bilan bitta blokni bo'lishadi va o'qimay qo'yadi. Internetdagi eski misollarda `ledcSetup` uchraydi, yangi versiyada uning o'rnida `ledcAttach` turadi.

## PWM yana qayerda kerak
- Motor tezligini tranzistor yoki drayver orqali boshqarish.
- RGB LEDda uch rangni aralashtirib, istalgan rangni olish.
- Servo burchagini berish: har 20 ms da 1 dan 2 ms gacha turtki.

:::savol Arduino Uno'da analogRead 300 qaytardi. Oyoqda necha volt? | 300 × 5 / 1023 ≈ 1,47 V.

:::savol LED telefon kamerasida chiziq-chiziq bo'lib ko'rinyapti, ko'zga esa tekis. Nega? | Kamera kadrni juda tez oladi va PWM turtkilarini ushlab qoladi. Chastotani bir necha kHz ga oshirsangiz, chiziqlar yo'qoladi.

:::atama ADC | kuchlanishni songa aylantiradigan blok
:::atama PWM | tez yoqib-o'chirish orqali o'rtacha quvvatni boshqarish
:::atama To'ldirish (duty) | bir davrda oyoq yoniq turgan vaqt ulushi
:::atama Chastota | soniyasiga takrorlanish soni, Hz da
:::atama Potensiometr | buragichli o'zgaruvchan bo'luvchi
