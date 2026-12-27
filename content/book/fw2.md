Do'konda o'nlab plata turibdi, narxi ham har xil. Eng qimmatini olish yechim emas. Bu bobda uch mashhur platani solishtiramiz va tanlashning aniq tartibini o'rganamiz.

## Uch plata yonma-yon
:::fig specs | Tezlik, xotira va aloqa

| | Arduino Uno R3 | ESP32 | STM32F103C8 |
|---|---|---|---|
| Yadro | 8 bit | 32 bit, ikki yadroli | 32 bit |
| Takt | 16 MHz | 240 MHz | 72 MHz |
| RAM | 2 KB | 520 KB | 20 KB |
| Flash | 32 KB | odatda 4 MB | 64 KB |
| Oyoq kuchlanishi | 5 V | 3,3 V | 3,3 V |
| Wi-Fi, Bluetooth | yo'q | bor | yo'q |

- **Arduino Uno** o'rganish uchun eng qulay. Misollar ko'p, xatoga chidamli, 5 V li modullar to'g'ridan-to'g'ri ulanadi.
- **ESP32** internet kerak bo'lgan loyihalar uchun. Kuchli, arzon, lekin tokni ko'p oladi.
- **STM32** aniq vaqt va ko'p taymer kerak bo'lgan joyda: motor boshqaruvi, o'lchov asboblari, dron. Sanoatda keng tarqalgan.

:::lab To'rtta loyihaga plata tanlang

## Kuchlanish mosligi
Eng ko'p uchraydigan xato: 5 V li sensorni ESP32 oyog'iga ulash. ESP32 va STM32 oyoqlari 3,3 V uchun mo'ljallangan.

:::fig levels | 5 V signal 3,3 V oyoqqa to'g'ri kelmaydi

Signalni tushirishning eng oddiy usuli **kuchlanish bo'luvchi**: ketma-ket ikki rezistor.

:::formula U(chiqish) = U(kirish) × R2 / (R1 + R2)

:::calc divider

Masalan, 2,2 kΩ va 3,3 kΩ rezistorlar 5 V ni 3 V ga tushiradi. ESP32 buni bemalol 1 deb o'qiydi. Bu usul sekin signallar uchun yetadi. I2C kabi ikki tomonlama aloqada tayyor **daraja o'zgartirgich** modul ishlatiladi.

:::tip
Teskarisi osonroq: 3,3 V li chiqishni Arduino Uno odatda 1 deb o'qiydi, chunki uning chegarasi 3 V.

STM32F103 ning ayrim oyoqlari 5 V ga chidaydi. Hujjatda ular FT (five-volt tolerant) deb belgilangan. Qaysi oyoq ekanini bilmasangiz, 3,3 V deb hisoblang.

## Tanlash tartibi
:::fig choose | To'rt savol

1. **Aloqa kerakmi?** Wi-Fi yoki Bluetooth kerak bo'lsa, ESP32.
2. **Modullar necha voltda?** Hammasi 5 V bo'lsa, Uno qulay.
3. **Xotira yetadimi?** Rasm, ovoz, katta jadval bo'lsa, Uno'ning 2 KB xotirasi yetmaydi.
4. **Jamoada tajriba bormi?** Birinchi loyihada tanish plata muddatni qutqaradi.

| Loyiha | Plata | Sababi |
|---|---|---|
| Tugma bilan yonadigan chiroq | Arduino Uno | sodda, 5 V |
| Telefonda ko'rinadigan harorat | ESP32 | Wi-Fi bor |
| Uch motorni aniq boshqarish | STM32 | ko'p taymer, tez hisob |
| Batareyada bir yil turadigan datchik | ESP32 chuqur uyquda yoki STM32L | tejamkor rejim |

## Yana qanday platalar bor
- **Arduino Nano**: Uno'ning kichik ko'rinishi, maket plataga sanchiladi.
- **Arduino Uno R4 WiFi**: shakli Uno, lekin 32 bit va Wi-Fi bor, oyoqlari 5 V.
- **ESP32-C3, ESP32-S3**: ESP32 ning yangi turlari. C3 arzonroq, S3 kuchliroq va USB ga to'g'ridan-to'g'ri ulanadi.
- **Raspberry Pi Pico**: 3,3 V, arzon, C++ yoki MicroPython bilan yoziladi.

:::savol Suv nasosini telefon orqali boshqarish kerak, nasos relesi 5 V signal so'raydi. Qaysi plata va yana nima kerak? | ESP32, chunki Wi-Fi kerak. Oyog'i 3,3 V beradi, shuning uchun rele moduli tranzistorli yoki 3,3 V signalga mos bo'lsin.

:::savol Nega hamma loyihaga ESP32 olavermaymiz? | U ko'proq tok oladi, oyoqlari 5 V ga chidamaydi va ba'zi oyoqlari ishga tushish paytida band. Oddiy ishda bu ortiqcha tashvish.

:::atama Plata | chip, quvvat va USB joylashgan tayyor modul
:::atama 8 bit, 32 bit | protsessor bir qadamda ishlaydigan sonning kattaligi
:::atama Mantiqiy daraja | oyoq 1 deb tushunadigan kuchlanish, 5 V yoki 3,3 V
:::atama Kuchlanish bo'luvchi | kuchlanishni ikki rezistor bilan pasaytirish
:::atama Daraja o'zgartirgich | 5 V va 3,3 V signallarni bir-biriga moslaydigan modul
