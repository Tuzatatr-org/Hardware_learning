Bitta harorat uchun bitta o'zgaruvchi yetadi. Bir haftalik yoki bir soatlik o'lchovlar uchun esa **massiv** kerak: bitta nom ostida ko'p qiymat.

## Raqamlangan tokchalar
:::fig shelf | t[0] birinchi, t[6] oxirgi

```cpp
int t[7] = {18, 21, 25, 30, 27, 19, 14};

Serial.println(t[0]); // 18
t[3] = 31;            // 30 o'rniga 31
```

Kvadrat qavs ichidagi raqam **indeks** deyiladi. Massiv uzunligi ochilayotganda belgilanadi va keyin o'zgarmaydi.

## Massiv va sikl birga ishlaydi
Indeks o'rniga `i` yozsak, sikl hamma elementni o'zi aylanib chiqadi.

:::fig sumup | Yig'indi har qadamda o'sadi

```cpp
int yig = 0;
for (int i = 0; i < 7; i++) {
  yig = yig + t[i];
}
float ortacha = yig / 7.0; // 22.0
```

`yig` noldan boshlanishi shart. `7.0` esa kasr yo'qolmasligi uchun: ikki butun son bo'linsa, kasr tashlab yuboriladi.

:::lab Siklni qadamma-qadam yurgizing

## Eng kattasini topish
Birinchi element eng katta deb faraz qilamiz, keyin har biri bilan solishtiramiz:

```cpp
int eng = t[0];
for (int i = 1; i < 7; i++) {
  if (t[i] > eng) eng = t[i];
}
```

Boshida 0 yozilsa, xato bo'lishi mumkin: qishda hamma harorat manfiy, javob esa 0 chiqib qoladi.

## Chegaradan chiqish
:::fig beyond | t[7] yo'q, lekin dastur baribir o'qiydi

C++ indeksni tekshirmaydi. O'qisangiz, begona son chiqadi. Yozsangiz, yonidagi boshqa o'zgaruvchi buziladi va xato butunlay boshqa joyda ko'rinadi.

:::tip
Uzunlikni bitta joyda saqlang: `const int N = 7;`. Keyin `int t[N];` va `i < N` yozing. Hafta o'rniga oy kerak bo'lsa, faqat bitta son o'zgaradi.

## Xotiraga sig'adimi
:::calc memory

| Plata | Xotira (RAM) |
|---|---|
| Arduino Uno | 2 KB |
| STM32F103 (Blue Pill) | 20 KB |
| ESP32 | 520 KB |

:::warn
RAM'ni boshqa o'zgaruvchilar ham ishlatadi. Uno'da xotira tugasa, dastur xabar bermaydi, shunchaki g'alati ishlay boshlaydi. Massivga yarmidan ko'pini bermang.

## Sakrayotgan sensorni tinchlantirish
Sensor qiymati sakrab tursa, oxirgi 10 ta o'lchovning o'rtachasi olinadi. Eng eski qiymat o'rniga yangisi yoziladi:

```cpp
oxirgi[k] = analogRead(A0);
k = (k + 1) % 10; // 9 dan keyin 0
```

`%` bo'lishdagi qoldiqni beradi: 10 % 10 = 0. Shunda `k` hech qachon massivdan chiqmaydi.

:::savol `int a[24];` massivida oxirgi soat qaysi element? | `a[23]`. Sanoq noldan boshlanadi.

:::savol 1000 ta `float` Arduino Uno'ga sig'adimi? | Yo'q. Bitta `float` 4 bayt, jami 4000 bayt bo'ladi, Uno'da esa 2048 bayt bor.

:::atama Massiv | bitta nom ostidagi raqamlangan qiymatlar qatori
:::atama Element | massivdagi bitta qiymat
:::atama Indeks | element raqami, noldan boshlanadi
:::atama Chegaradan chiqish | mavjud bo'lmagan elementga murojaat qilish
:::atama Sirpanuvchi o'rtacha | oxirgi bir necha o'lchovning o'rtachasi
