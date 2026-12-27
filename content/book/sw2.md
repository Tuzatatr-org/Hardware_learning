Dastur ma'lumotni eslab qolishi kerak: oxirgi harorat, tugma necha marta bosilgani, foydalanuvchining ismi. Buning uchun o'zgaruvchilar bor.

## Quti, nom va tur
**O'zgaruvchi** xotiradagi nomlangan quti. Uni ochishda uch narsa yoziladi: tur, nom va qiymat.

```cpp
int ball = 10;   // quti ochildi
ball = ball + 5; // endi ichida 15
```

`=` belgisi "teng" degani emas, "yozib qo'y" degani. Avval o'ng tomon hisoblanadi, keyin natija chap tomondagi qutiga tushadi. Tur faqat birinchi marta yoziladi.

## Qaysi turni tanlaymiz
:::fig sizes | Katta quti ko'proq xotira oladi

| Tur | Nima saqlaydi | Misol |
|---|---|---|
| `bool` | ha yoki yo'q | `true` |
| `byte` | 0 dan 255 gacha | LED yorug'ligi |
| `int` | butun son | bosishlar soni |
| `unsigned long` | katta musbat son | `millis()` vaqti |
| `float` | kasrli son | harorat, 23.5 |
| `String` | matn | "Salom" |

`int` hajmi chipga bog'liq. Arduino Uno'da u 2 bayt (32 767 gacha), ESP32 va STM32 da 4 bayt (2 milliarddan ortiq). Kasrli sonda vergul emas, nuqta yoziladi.

## Sig'masa nima bo'ladi
Hisoblagich 255 ga yetdi, yana 1 qo'shdik. `byte` uchun bu boshidan boshlash degani.

:::fig odo | byte turidagi hisoblagich

Bu **to'lib ketish** (overflow) deyiladi. Dastur xato bermaydi, faqat son noto'g'ri bo'lib qoladi: `byte` ga 300 yozilsa, 300 − 256 = 44 chiqadi.

:::calc overflow

:::warn
Hisob o'rtasidagi son ham sig'ishi kerak. Uno'da `60 * 1000` natijasi `int` chegarasidan oshib, manfiy chiqadi. Oxiriga L qo'shing: `60 * 1000L`.

## Kasr qayerda yo'qoladi
`int` kasrni yaxlitlamaydi, kesib tashlaydi: `int x = 25.7;` yozilsa, ichida 25 qoladi. Ikki butun son bo'linganda ham shunday:

```cpp
float a = 7 / 2;   // 3.00
float b = 7 / 2.0; // 3.50
```

Kasr kerak bo'lsa, sonlardan kamida bittasini kasrli yozing.

:::lab Qiymatlarni turli qutilarga soling

## Matn va son
Qo'shtirnoq ichidagi narsa matn, u raqamdan iborat bo'lsa ham.

:::fig glue | Sonlar qo'shiladi, matnlar ulanadi

Serial, Bluetooth yoki Telegram'dan kelgan qiymat matn bo'ladi. Hisoblashdan oldin uni songa aylantiring:

```cpp
String s = "25";
int x = s.toInt(); // 25
x = x + 5;         // 30
```

Teskarisi ham bor: `String(x)` sonni matnga aylantiradi.

## Yaxshi nom qo'yish
- Nom ma'noli bo'lsin: `t2` emas, `xonaHarorati`.
- Harf bilan boshlanadi, ichida bo'sh joy bo'lmaydi.
- Katta va kichik harf farq qiladi: `Ball` va `ball` ikki xil quti.
- O'zgarmaydigan qiymat oldiga `const` yoziladi: `const int LED = 13;`

:::tip
Nomda apostrof ishlatib bo'lmaydi. Shuning uchun "yorug'lik" emas, `yoruglik` deb yozing.

:::savol Hisoblagich bir kunda 50 000 ga yetadi. Arduino Uno'da `int` yetadimi? | Yo'q, u 32 767 gacha. `long` yoki `unsigned long` oling.

:::savol Nega `10 / 4` natijasi 2 chiqdi? | Ikkala son ham butun, shuning uchun kasr tashlab yuborildi. `10 / 4.0` yozilsa, 2.5 chiqadi.

:::atama O'zgaruvchi | qiymat saqlaydigan nomlangan xotira joyi
:::atama Tur | qutiga nima va qancha sig'ishini belgilaydigan qoida
:::atama Bayt | xotira o'lchovi, 8 ta bit
:::atama To'lib ketish (overflow) | son turga sig'may, boshidan aylanib ketishi
:::atama const | qiymati o'zgarmaydigan o'zgaruvchi belgisi
