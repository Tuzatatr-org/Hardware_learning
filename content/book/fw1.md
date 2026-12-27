Mikrokontroller bitta chipga joylashgan kichik kompyuter. Unda protsessor ham, xotira ham, tashqariga chiqadigan oyoqlar ham bor. Kir yuvish mashinasi, dron va elektron tarozi ichida aynan shunday chip turadi. Bu bobda uning ichiga qaraymiz va birinchi dasturni qatorma-qator o'qiymiz.

## Ichida nima bor
:::fig inside | Uch asosiy qism va oyoqlar

| Qism | Vazifasi | Arduino Uno'da |
|---|---|---|
| Flash | dasturni saqlaydi, quvvatsiz ham o'chmaydi | 32 KB |
| CPU | buyruqlarni birma-bir bajaradi | 16 MHz |
| RAM | ishlayotgan paytdagi qiymatlar | 2 KB |
| EEPROM | sozlamalarni eslab qoladi | 1 KB |
| GPIO | tashqi dunyo bilan aloqa oyoqlari | 14 raqamli, 6 analog |

Oddiy kompyuterdan farqi shuki, chipda operatsion tizim ham, ekran ham yo'q. Quvvat berilishi bilan bitta dastur boshlanadi va u to'xtovsiz ishlaydi.

## Dastur qanday boshlanadi
Arduino dasturida ikkita majburiy qism bor:

:::fig setuploop | setup bir marta, loop doim

- **setup()** quvvat yonganda bir marta bajariladi. Oyoqlar shu yerda sozlanadi.
- **loop()** oxiriga yetgach yana boshidan boshlanadi. Asosiy ish shu yerda.

```cpp
const int LED = 13;

void setup() {
  pinMode(LED, OUTPUT);
}

void loop() {
  digitalWrite(LED, HIGH); // yondi
  delay(1000);
  digitalWrite(LED, LOW);  // o'chdi
  delay(1000);
}
```

Qatorma-qator o'qiymiz:
1. `const int LED = 13;` oyoq raqamiga nom beradi. Oyoq o'zgarsa, faqat shu joyni tuzatasiz.
2. `pinMode(LED, OUTPUT)` oyoqni chiqish qiladi. Tugma yoki sensor uchun `INPUT` yoziladi.
3. `digitalWrite(LED, HIGH)` oyoqqa 5 V beradi, `LOW` esa 0 V.
4. `delay(1000)` 1000 millisekund, ya'ni 1 soniya kutadi.

:::lab Kodni chip ko'zi bilan o'qing

:::tip
`delay` qatorini o'chirib ko'ring. LED o'chmaydi, faqat xiraroq yonadi. U soniyasiga minglab marta yonib-o'chyapti, ko'z esa buni ajrata olmaydi.

## Takt: chipning yuragi
Chip har bir qadamni **takt** bo'yicha bajaradi. Arduino Uno'da soniyasiga 16 million takt bor, ya'ni bitta takt atigi 0,0625 µs.

:::fig clock | Bir soniya chip uchun juda uzoq

:::calc tact

Bitta `digitalWrite` 3–4 µs oladi. `delay(1000)` paytida esa chip 16 million taktni bekorga o'tkazadi. Nega bu yomon ekanini "Taymer va uzilish" bobida ko'rasiz.

## Oyoqlar nima qila oladi
- **Raqamli chiqish**: faqat 0 yoki 5 V. LED, rele, motor drayveri uchun.
- **Raqamli kirish**: 0 yoki 1 ni o'qiydi. Tugma uchun.
- **Analog kirish** (A0–A5): 0 dan 5 V gacha o'lchaydi. Potensiometr, yorug'lik sensori uchun.
- **PWM** (yonida `~` belgisi bor oyoqlar): yorug'lik va tezlikni silliq o'zgartiradi.

:::warn
Bitta oyoqdan 20 mA dan ko'p tok olmang va unga 5 V dan yuqori kuchlanish bermang. Motorni oyoqqa to'g'ridan-to'g'ri ulash chipni kuydiradi.

## Kod chipga qanday tushadi
1. Siz C++ da yozasiz.
2. Arduino IDE uni **kompilyatsiya** qiladi, ya'ni chip tushunadigan buyruqlarga aylantiradi.
3. Tayyor dastur USB orqali Flash xotiraga yoziladi.
4. Chip qayta yonadi va `setup()` dan boshlaydi.

"Upload" xato bersa, uch narsani tekshiring: plata turi to'g'ri tanlanganmi, port to'g'rimi, kabel ma'lumot uzatadimi. Ba'zi arzon kabellar faqat zaryad beradi.

:::savol pinMode qatorini unutsangiz nima bo'ladi? | Oyoq kirish holatida qoladi. LED yonmaydi yoki juda xira yonadi, chunki oyoq tok bera olmaydi.

:::savol O'zgaruvchi qiymati quvvat uzilganda nega yo'qoladi? | U RAM da turadi. RAM quvvatsiz tozalanadi. Eslab qolish kerak bo'lsa, qiymat EEPROM ga yoziladi.

:::atama Mikrokontroller | protsessor, xotira va oyoqlari bitta chipda bo'lgan kichik kompyuter
:::atama Flash | dastur saqlanadigan, quvvatsiz ham o'chmaydigan xotira
:::atama RAM | ishlayotgan dasturning vaqtinchalik xotirasi
:::atama GPIO | dastur boshqaradigan kirish va chiqish oyoqlari
:::atama Takt | chip qadamlarini belgilab turadigan bir tekis turtki
:::atama Kompilyatsiya | kodni chip tushunadigan buyruqlarga aylantirish
