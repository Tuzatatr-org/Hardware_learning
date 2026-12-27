Kompyuter zerikmaydi. Bir ishni ming marta qilish kerak bo'lsa, uni ming marta yozmaymiz, takrorlashni siklga topshiramiz.

## for: necha marta ekani ma'lum
:::fig flow | Shart "yo'q" bo'lgan zahoti sikl tugaydi

```cpp
for (int i = 0; i < 10; i++) {
  yoq(i);
}
```

Qavs ichida uch qism bor:
1. `int i = 0` sanoqni boshlaydi. Faqat bir marta bajariladi.
2. `i < 10` davom etish sharti. Har aylanishdan oldin tekshiriladi.
3. `i++` qadam. U `i = i + 1` ning qisqa yozuvi.

## Nega sanoq noldan
:::fig index | 10 ta LED: 0 dan 9 gacha

10 ta narsa 0 dan 9 gacha raqamlanadi. Shuning uchun `i < 10` yoziladi: 10-raqamli LED yo'q. Boshlanish va qadamni o'zgartirib, istalgan ketma-ketlikni olish mumkin:

| Yozuv | i qiymatlari |
|---|---|
| `i = 0; i < 5; i++` | 0, 1, 2, 3, 4 |
| `i = 1; i <= 5; i++` | 1, 2, 3, 4, 5 |
| `i = 0; i < 10; i += 2` | 0, 2, 4, 6, 8 |
| `i = 5; i > 0; i--` | 5, 4, 3, 2, 1 |

To'rttalasi ham 5 marta aylanadi.

:::lab LEDlarni bitta sikl bilan yoqing

## while: qachon tugashi noma'lum
Bak qancha vaqtda to'lishini oldindan bilmaymiz. Bunday payt `while` ishlatiladi: shart to'g'ri ekan, davom etadi.

```cpp
nasosYoq();
while (suvSathi() < 80) {
  delay(100);
}
nasosOchir();
```

:::warn
Sensor buzilsa, bu sikl hech qachon tugamaydi va suv toshadi. Haqiqiy qurilmada vaqt chegarasini ham qo'shing: 5 daqiqada to'lmasa, nasosni o'chirib, xato xabarini chiqaring.

## Cheksiz sikl
:::fig forever | i o'zgarmasa, dastur shu joyda qotadi

Ko'pincha bu xato: qadam unutilgan yoki shart doim to'g'ri. Lekin ba'zan ataylab qilinadi. Arduino'dagi `loop()` aynan cheksiz sikl: qurilma quvvat bor ekan, ishlayveradi.

## Sikl vaqt oladi
Sikl ichida `delay` bo'lsa, umumiy vaqt tez o'sadi. Shu paytda oddiy dastur tugmani ham, sensorni ham sezmaydi.

:::calc looptime

Uzoq kutish kerak bo'lsa, "millis() bilan bir necha ish" darsidagi usulni ishlating.

## Sikl ichida sikl
LED matritsasida qator va ustun bor. Tashqi sikl qatorni, ichki sikl ustunni yuradi:

```cpp
for (int y = 0; y < 8; y++) {
  for (int x = 0; x < 8; x++) {
    yoq(x, y); // jami 64 marta
  }
}
```

:::tip
`break` sikldan darrov chiqaradi, `continue` esa shu aylanishni tashlab, keyingisiga o'tadi. Masalan, kerakli qiymat topilgach, `break` bilan qidiruvni to'xtating.

:::savol `for (int i = 0; i < 100; i += 10)` necha marta aylanadi? | 10 marta: 0, 10, 20 va hokazo 90 gacha.

:::savol 60 ta LEDni 20 ms oraliq bilan ketma-ket yoqish qancha vaqt oladi? | 60 × 20 = 1200 ms, ya'ni 1,2 soniya.

:::atama Sikl | bir necha buyruqni shart asosida takrorlash
:::atama Aylanish (iteratsiya) | siklning bitta marta bajarilishi
:::atama Hisoblagich | nechanchi aylanish ekanini saqlaydigan o'zgaruvchi, ko'pincha `i`
:::atama Cheksiz sikl | sharti hech qachon "yo'q" bo'lmaydigan sikl
:::atama break | sikldan darrov chiqish buyrug'i
