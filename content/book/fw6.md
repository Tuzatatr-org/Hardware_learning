LED miltillashi va tugma ishlashi kerak. Alohida ikkalasi ham oson, birga esa tugma goh sezadi, goh yo'q. Aybdor bitta qator: `delay()`. Bu bobda chipni kutib turishdan qutqaramiz.

## delay nima qiladi
`delay(1000)` chipga "bir soniya hech narsa qilma" deydi. Shu payt tugma bosilsa, sensor o'zgarsa yoki xabar kelsa, dastur ko'rmaydi.

:::fig watch | Biri qarab turadi, ikkinchisi ish qiladi

Oshxonada ham shunday: choynak qaynaguncha unga tikilib turmaysiz. Salat to'g'raysiz va ora-orada soatga qaraysiz.

:::lab Bosilgan tugma qayerda yo'qoladi

## Kutmasdan vaqt o'lchash
`millis()` plata yoqilgandan beri necha millisekund o'tganini aytadi. Oxirgi ish vaqtini eslab qolamiz va farqni tekshiramiz:

:::fig since | Farq 1000 ga yetdi, demak vaqti keldi

```cpp
unsigned long oxirgi = 0;
bool yon = false;

void setup() {
  pinMode(13, OUTPUT);
}

void loop() {
  if (millis() - oxirgi >= 1000) {
    oxirgi = millis();
    yon = !yon;
    digitalWrite(13, yon);
  }
  // boshqa ishlar shu yerda
}
```

`loop()` endi soniyasiga minglab marta aylanadi. Vaqti kelmagan bo'lsa, `if` ichiga kirmay o'tib ketadi va tugmani tekshirishga ulguradi.

:::tip
Vaqt o'zgaruvchisini `unsigned long` deb yozing. Arduino Uno'da oddiy `int` 32 767 gacha sanaydi, ya'ni 33 soniyadan keyin buziladi.

## Bir vaqtda bir nechta ish
Har ishga o'z "oxirgi" vaqti beriladi:

```cpp
if (millis() - led >= 500) {
  led = millis();
  // LEDni almashtirish
}
if (millis() - sensor >= 5000) {
  sensor = millis();
  // haroratni o'qish
}
```

:::calc every

## Uzilish: eshik qo'ng'irog'i
Ba'zi signallar juda qisqa yoki shoshilinch bo'ladi: enkoder turtkisi, avariya tugmasi. Ular uchun **uzilish** bor. Signal kelishi bilan chip ishini to'xtatadi, kichik funksiyani bajaradi va o'sha joydan davom etadi.

:::fig doorbell | Ish to'xtaydi, bajariladi, davom etadi

```cpp
volatile int sanoq = 0;

void bosildi() {
  sanoq++;
}

void setup() {
  pinMode(2, INPUT_PULLUP);
  attachInterrupt(
    digitalPinToInterrupt(2),
    bosildi, FALLING);
}
```

- `FALLING` signal 1 dan 0 ga tushgan lahza. Yana `RISING` va `CHANGE` bor.
- `volatile` kompilyatorga "bu qiymat istalgan payt o'zgarishi mumkin" deydi.
- Arduino Uno'da uzilish 2 va 3-oyoqlarda ishlaydi, ESP32 da deyarli hammasida. ESP32 da funksiya `void IRAM_ATTR bosildi()` deb yoziladi.

:::warn
Uzilish funksiyasi juda qisqa bo'lsin. Ichida `delay()` ham, `Serial.print()` ham yozmang. Belgini o'zgartirib chiqing, qolgan ishni `loop()` bajarsin.

Tugma titrashi uzilishda ham bor: bitta bosish bir necha marta chaqirishi mumkin. Debounce baribir kerak.

## Qaysi birini qachon
| Usul | Qachon |
|---|---|
| `delay()` | sinov dasturi, setup ichida qisqa kutish |
| `millis()` | deyarli hamma loyiha: LED, tugma, sensor, ekran |
| Uzilish | juda qisqa yoki kechiktirib bo'lmaydigan signal |
| Apparat taymeri | aniq chastota kerak: motor, ovoz |

:::savol Ikki LED: biri 300 ms da, ikkinchisi 700 ms da miltillashi kerak. delay bilan qilsa bo'ladimi? | Juda qiyin, pauzalar bir-biriga xalaqit beradi. millis bilan har LEDga alohida vaqt o'zgaruvchisi yetadi.

:::savol millis 50 kundan keyin nolga qaytadi. Dastur buziladimi? | Yo'q, agar farq `millis() - oxirgi` ko'rinishida hisoblansa. unsigned long ayirish aylanib o'tishda ham to'g'ri chiqadi.

:::atama millis() | plata yoqilgandan beri o'tgan vaqt, millisekundda
:::atama Bloklovchi kod | tugamaguncha boshqa ishga yo'l bermaydigan qator
:::atama Uzilish (interrupt) | signal kelganda chipni ishidan bir lahza chaqirish
:::atama volatile | uzilish ichida o'zgaradigan o'zgaruvchi belgisi
:::atama FALLING, RISING | signalning tushish va ko'tarilish lahzasi
