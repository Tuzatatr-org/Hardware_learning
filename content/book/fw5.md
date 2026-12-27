Harorat sensori, ekran, GPS va soat moduli. Hammasi chip bilan gaplashishi kerak, oyoqlar esa kam. Buning uchun uchta umumiy "til" bor: UART, I2C va SPI. Bu bobda qaysi biri qachon kerakligini va simda aslida nima yurishini ko'ramiz.

:::fig wires | Uch til, uch xil ulanish

## UART: ikki kishilik suhbat
UART ikki qurilmani ulaydi. Har birida ikkita oyoq bor: **TX** yuboradi, **RX** qabul qiladi. Shuning uchun simlar ayqash ulanadi: birining TX i ikkinchisining RX iga. GND lar ham birlashtiriladi.

Bitta harf simda o'nta bo'lak bo'lib ketadi: boshlanish belgisi, 8 bit va tugash belgisi.

:::fig letter | A harfining yo'li

Umumiy takt simi yo'q, shuning uchun ikki tomon tezlikni oldindan kelishib oladi. Tezlik **bod** bilan o'lchanadi, ya'ni soniyasiga nechta bo'lak.

:::calc baud

:::warn
Ekranda harflar o'rniga g'alati belgilar chiqsa, deyarli har doim sabab bitta: `Serial.begin(9600)` dagi son bilan monitorda tanlangan tezlik har xil.

Arduino IDE dagi Serial Monitor ham UART orqali ishlaydi. GPS, SIM modul va Bluetooth modul HC-05 ko'pincha shu tilda gapiradi.

## I2C: manzil bilan chaqirish
Bu yerda hamma qurilma ikkita umumiy simga ulanadi: **SDA** ma'lumot, **SCL** takt. Kim gapirishini **manzil** hal qiladi.

:::fig names | Ustoz ism aytadi, faqat o'sha bola javob beradi

1. Chip shinaga manzil yuboradi: 0x76.
2. Uni hamma eshitadi.
3. Manzili mos kelgan qurilma javob beradi, qolganlari jim turadi.

| Modul | Odatdagi manzil |
|---|---|
| OLED ekran (SSD1306) | 0x3C |
| Harakat sensori MPU6050 | 0x68 |
| Soat moduli DS3231 | 0x68 |
| Harorat va bosim BME280 | 0x76 yoki 0x77 |
| LCD ekran adapteri | 0x27 |

Jadvalda bitta tuzoq bor: MPU6050 va DS3231 ning manzili bir xil. Birga ulansa, ikkalasi baravar javob beradi va ma'lumot buziladi.

:::lab To'qnashuvni ko'ring va tuzating

Yechimlar:
- Modulda manzil tanlaydigan oyoq bo'lsa, uni 3,3 V ga ulang. BME280 da bu SDO (0x77), MPU6050 da AD0 (0x69).
- Bunday oyoq bo'lmasa, **TCA9548A** kabi ajratgich qo'yiladi. U bitta shinani sakkizta bo'lakka bo'lib beradi.

:::tip
SDA va SCL ni plusga tortib turadigan rezistor (4,7 kΩ) kerak. Tayyor modullarda u odatda bor. Sim yarim metrdan uzun bo'lsa, I2C adasha boshlaydi.

## SPI: tez va ko'p simli
SPI da to'rtta sim bor: ma'lumot borishi, ma'lumot kelishi, takt va **CS** (tanlash). Har yangi qurilmaga yana bitta CS simi kerak bo'ladi, evaziga tezlik I2C dan o'nlab marta yuqori. Rangli ekran va SD karta shu tilda ishlaydi.

## Qaysi birini tanlaysiz
| | UART | I2C | SPI |
|---|---|---|---|
| Simlar (GND dan tashqari) | 2 | 2 | 4 va undan ko'p |
| Qurilmalar | 2 ta | o'nlab | har biriga alohida CS |
| Odatdagi tezlik | 9600–115 200 bit/s | 100–400 kbit/s | 1–40 Mbit/s |
| Qayerda | GPS, kompyuter | sensorlar, soat | ekran, SD karta |

## Manzilni topish: I2C skaner
Modul manzilini bilmasangiz, shu dastur topib beradi:

```cpp
#include <Wire.h>

void setup() {
  Wire.begin();
  Serial.begin(9600);
  for (byte m = 1; m < 127; m++) {
    Wire.beginTransmission(m);
    if (Wire.endTransmission() == 0) {
      Serial.print("0x");
      Serial.println(m, HEX);
    }
  }
}

void loop() {}
```

Arduino Uno'da SDA A4, SCL A5. ESP32 da SDA 21, SCL 22.

## Sensor javob bermasa
1. GND lar birlashganini tekshiring.
2. SDA va SCL almashib qolmaganmi?
3. Modul kuchlanishi mosmi: 3,3 V yoki 5 V?
4. Skaner nima ko'rsatyapti? Hech narsa chiqmasa, muammo simda.
5. Skaner topdi, dastur ishlamayapti: koddagi manzil boshqacha.

:::savol UART ulab, GND ni unutdingiz. Nima bo'ladi? | Ikki plata "nol" nima ekanida kelisha olmaydi. Ma'lumot umuman kelmaydi yoki buzilib keladi.

:::savol Bitta loyihada 0x3C li ikkita bir xil ekran kerak. Qanday qilasiz? | Ekran orqasidagi manzil rezistorini 0x3D ga o'tkazaman. Buning iloji bo'lmasa, TCA9548A qo'yaman.

:::atama UART | ikki qurilma orasidagi TX va RX simli aloqa
:::atama I2C | ikki simda ko'p qurilmani manzil bilan ulaydigan aloqa
:::atama SPI | tez, to'rt simli aloqa
:::atama Shina | bir nechta qurilma ulangan umumiy simlar
:::atama Manzil | I2C qurilmaning raqamli ismi, masalan 0x76
:::atama Bod | soniyasiga uzatiladigan bo'laklar soni
