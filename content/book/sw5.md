Dastur o'sgan sari unda bir xil bo'laklar paydo bo'ladi. Funksiya bunday bo'lakka nom beradi. Keyin uni kerakli joyda bir so'z bilan chaqirasiz.

## Nusxa ko'chirish nega qimmatga tushadi
:::fig onefix | Uchta nusxa va bitta funksiya

LEDni miltillatadigan kodni uch joyga ko'chirdingiz. Ertaga pauzani o'zgartirish kerak bo'ladi. Uch joydan bittasi unutilsa, qurilma g'alati ishlaydi va sababini topish qiyin. Funksiyada esa bitta tuzatish yetadi.

## Funksiya qanday yoziladi
```cpp
void miltilla(int p, int ms) {
  digitalWrite(p, HIGH);
  delay(ms);
  digitalWrite(p, LOW);
}
```

| Qism | Misolda |
|---|---|
| Qaytaradigan turi | `void`, hech narsa qaytarmaydi |
| Nomi | `miltilla` |
| Parametrlari | `p` (oyoq) va `ms` (vaqt) |
| Tanasi | `{ }` ichidagi buyruqlar |

Chaqirish: `miltilla(5, 300);`. Qiymatlar tartib bilan tushadi: 5 `p` ga, 300 `ms` ga.

:::lab Pauzani uch xil usulda o'zgartiring

## Natija qaytarish
:::fig machine | Kirgan qiymatdan natija yasaydi

```cpp
float volt(int son) {
  return son * 5.0 / 1023;
}

float v = volt(512); // 2.50
```

`return` natijani beradi va funksiyani shu joyda tugatadi. Undan keyingi qatorlar bajarilmaydi.

:::calc args

## Chaqirilganda nima bo'ladi
:::fig jump | Ichkariga o'tadi, keyin joyiga qaytadi

1. Dastur turgan joyini eslab qoladi.
2. Parametrlarga qiymat yoziladi.
3. Funksiya ichidagi buyruqlar bajariladi.
4. Dastur eslab qolgan joyiga qaytadi.

Parametr qiymatning nusxasini oladi. Ichkarida `p` ni o'zgartirsangiz, tashqaridagi o'zgaruvchi o'zgarmaydi. Funksiya ichida ochilgan o'zgaruvchi esa tashqarida ko'rinmaydi, u **lokal** deyiladi.

:::warn
Chaqiruvda qavs shart. `miltilla;` deb yozsangiz, dastur yig'iladi, lekin funksiya ishlamaydi.

## Yaxshi funksiya belgilari
- Bitta ish qiladi. Nomida "va" kerak bo'lsa, uni ikkiga bo'ling.
- Nomi ishni aytadi: `haroratOqi`, `motorToxtat`.
- Bitta ekranga sig'adi.
- Kerakli qiymatni parametr orqali oladi.

Shunda `loop()` ham oddiy matndek o'qiladi:

```cpp
void loop() {
  int t = haroratOqi();
  ekrangaYoz(t);
  if (t > 30) oynaOch();
}
```

:::tip
`setup()` va `loop()` ham funksiya. Farqi shuki, ularni siz emas, Arduino'ning o'zi chaqiradi.

:::savol Ikki sondan kattasini qaytaradigan funksiyani qanday yozasiz? | `int katta(int a, int b) { if (a > b) return a; return b; }`. Birinchi `return` ishlasa, ikkinchisiga yetib bormaydi.

:::savol Funksiyangiz 80 qator bo'lib ketdi. Nima qilasiz? | Ichidagi alohida ishlarni topib, har biriga o'z funksiyasini ochaman: masalan, o'qish, hisoblash va ko'rsatish.

:::atama Funksiya | nom berilgan va qayta ishlatiladigan kod bo'lagi
:::atama Parametr | funksiyaga kiradigan qiymat
:::atama return | natijani qaytarib, funksiyani tugatadigan buyruq
:::atama void | funksiya hech narsa qaytarmasligini bildiradi
:::atama Lokal o'zgaruvchi | faqat o'z funksiyasi ichida ko'rinadigan o'zgaruvchi
