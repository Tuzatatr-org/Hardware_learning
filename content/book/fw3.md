Tugma eng oddiy datchik, lekin birinchi loyihalarning yarmi aynan unda qoqiladi: sanoq adashadi, LED o'zidan-o'zi yonadi. Sababi ikkita. Ikkalasini ham bir necha qator bilan tuzatamiz.

## Birinchi tuzoq: osilib qolgan oyoq
Oyoq hech narsaga ulanmagan bo'lsa, u antenna kabi atrofdagi shovqinni ushlaydi. `digitalRead` goh 0, goh 1 qaytaradi. Shuning uchun oyoqni rezistor orqali aniq holatga **tortib** qo'yish kerak.

:::fig pullup | Bosilmaganda 1, bosilganda 0

Chip ichida tayyor rezistor bor. Uni yoqish uchun `INPUT_PULLUP` yoziladi. Tashqi rezistor kerak emas, ulash ham sodda:

1. Tugmaning bir oyog'i 2-oyoqqa.
2. Ikkinchi oyog'i GND ga.
3. Kodda `pinMode(2, INPUT_PULLUP)`.

:::warn
Bunda mantiq teskari: bosilgan holat 0 (LOW), qo'yib yuborilgani 1 (HIGH). Shartni `if (digitalRead(2) == LOW)` deb yozasiz.

To'rt oyoqli tugmada oyoqlar juft-juft ulangan bo'ladi. Adashmaslik uchun diagonal turgan ikki oyoqni oling.

## Ikkinchi tuzoq: titrash
Tugma ichida metall plastinka bor. U tegishi bilan bir necha marta sakraydi, xuddi stolga tashlangan tanga kabi.

:::fig chatter | Bitta bosish, bir necha ulanish

O'lchovlarda tugmalar o'rtacha 1,6 ms, ayrimlari 6 ms gacha titragan. Siz uchun bu bir lahza, Arduino uchun esa minglab o'qish. U har sakrashni alohida bosish deb sanaydi.

:::lab Titrashni ko'ring va yo'qoting

## Yechim: debounce
Birinchi o'zgarishni qabul qilamiz, keyin 20–50 ms davomida yangi o'zgarishlarga qaramaymiz. Bu **debounce** deyiladi.

:::fig quiet | Birinchi tushish olinadi, qolgani e'tiborsiz

:::calc bounce

```cpp
const int TUGMA = 2, LED = 13;
bool oldingi = HIGH, yon = false;
unsigned long vaqt = 0;

void setup() {
  pinMode(TUGMA, INPUT_PULLUP);
  pinMode(LED, OUTPUT);
}

void loop() {
  bool hozir = digitalRead(TUGMA);
  bool tinch = millis() - vaqt > 30;
  if (hozir != oldingi && tinch) {
    vaqt = millis();
    oldingi = hozir;
    if (hozir == LOW) { // endi bosildi
      yon = !yon;
      digitalWrite(LED, yon);
    }
  }
}
```

Kodda uch g'oya bor:
- `oldingi` avvalgi holatni eslab turadi. Shu tufayli bosib turilganda LED miltillamaydi.
- `tinch` oxirgi o'zgarishdan 30 ms o'tganini bildiradi.
- `yon = !yon` qiymatni teskarisiga almashtiradi: yoniq bo'lsa o'chiq, o'chiq bo'lsa yoniq.

## Qancha kutish kerak
| Kutish | Natija |
|---|---|
| 0–2 ms | titrash o'tib ketadi, sanoq adashadi |
| 20–50 ms | to'g'ri, odam sezmaydi |
| 100 ms | kechikish seziladi |
| 300 ms dan ko'p | tez bosishlar yo'qoladi |

:::tip
Eski yoki arzon tugma uzoqroq titrashi mumkin. Sanoq hali ham adashsa, kutishni 50 ms ga oshiring. U ham yordam bermasa, tugmani almashtiring.

:::savol Tugma bosib turilganda LED tez miltillayapti. Kodda nima yetishmaydi? | Avvalgi holat eslab qolinmagan. Dastur har aylanishda "bosilgan" deb ko'rib, LEDni almashtiryapti. Faqat 1 dan 0 ga o'tgan lahzani ushlash kerak.

:::savol Kutishni delay(30) bilan qilsa bo'ladimi? | Kichik dasturda bo'ladi. Lekin 30 ms davomida boshqa ishlar ham to'xtaydi, shuning uchun millis bilan qilish yaxshi odat.

:::atama Pull-up | oyoqni rezistor orqali plusga tortib, bo'sh holatda 1 qilish
:::atama Titrash (bounce) | kontakt ulanganda bir necha marta sakrashi
:::atama Debounce | titrashni kutish bilan yo'qotish
:::atama LOW, HIGH | past va yuqori daraja, ya'ni 0 va 1
