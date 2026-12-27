Bu bobda LEDni telefondan yoqamiz. Buning uchun pullik ilova ham, server ham kerak emas: ESP32 ning o'zi kichik sayt ochadi. Telefon brauzeri unga so'rov yuboradi, ESP32 oyoqni almashtiradi.

## Umumiy manzara
:::fig request | So'rov boradi, javob qaytadi

1. ESP32 uy Wi-Fi'siga ulanadi va routerdan **IP manzil** oladi, masalan 192.168.1.42.
2. Siz telefonda shu manzilni ochasiz.
3. ESP32 tugmali sahifa yuboradi.
4. Tugmani bossangiz, brauzer `/on` manziliga so'rov yuboradi.
5. ESP32 LEDni yoqib, 200 raqamli javob qaytaradi. 200 "hammasi joyida" degani, 404 esa "topilmadi".

:::lab So'rov yo'lini kuzating

## Tarmoqqa ulanish
ESP32 faqat **2,4 GHz** tarmoqda ishlaydi. Router 5 GHz tarqatayotgan bo'lsa, ESP32 uni umuman ko'rmaydi.

:::fig bands24 | 2,4 GHz sekinroq, lekin uzoqqa yetadi

```cpp
#include <WiFi.h>

void setup() {
  Serial.begin(115200);
  WiFi.begin("Uy_WiFi", "parol");
  while (WiFi.status()
         != WL_CONNECTED) {
    delay(300);
    Serial.print(".");
  }
  Serial.println(WiFi.localIP());
}

void loop() {}
```

Serial monitorda nuqtalar chiqadi, keyin manzil. Nuqtalar tugamasa, tarmoq nomi yoki parol xato. Katta va kichik harf farq qiladi.

## Veb-server
Endi manzillarga funksiya bog'laymiz. Bu qism yuqoridagi kodga qo'shiladi:

```cpp
#include <WebServer.h>
WebServer server(80);

void sahifa() {
  server.send(200, "text/html",
    "<a href='/on'>Yoqish</a> "
    "<a href='/off'>O'chirish</a>");
}
void yoq() {
  digitalWrite(2, HIGH);
  sahifa();
}
void ochir() {
  digitalWrite(2, LOW);
  sahifa();
}
```

`setup()` oxiriga:

```cpp
pinMode(2, OUTPUT);
server.on("/", sahifa);
server.on("/on", yoq);
server.on("/off", ochir);
server.begin();
```

`loop()` ichiga esa bitta qator: `server.handleClient();`. U kelgan so'rovni tekshiradi. Shu sabab `loop()` da uzun `delay()` bo'lsa, sahifa sekin ochiladi.

## Ishlamasa
| Belgi | Sababi |
|---|---|
| Nuqtalar to'xtamayapti | nom yoki parol xato, tarmoq 5 GHz |
| Sahifa ochilmayapti | telefon boshqa tarmoqda yoki mobil internetda |
| Kecha ishlagan, bugun yo'q | router yangi manzil bergan |
| Ulanishda plata qayta yonadi | quvvat yetmayapti, USB kabel yoki manba zaif |
| Analog oyoq o'qimay qoldi | Wi-Fi bilan 32–39 oyoqlardan foydalaning |

:::tip
Manzil o'zgarib qolmasligi uchun router sozlamasida ESP32 ga doimiy manzil bering. Bu bo'lim ko'pincha DHCP reservation deb ataladi.

## Quvvat: Wi-Fi qimmat turadi
:::fig sleepma | Holatlar orasidagi farq minglab barobar

Yuborish paytida tok 240 mA gacha chiqadi, shuning uchun manba kamida 500 mA beradigan bo'lsin. Batareyali loyihada chip ko'p vaqt **chuqur uyquda** turadi:

```cpp
// 10 daqiqa uxlab, qayta yonadi
esp_sleep_enable_timer_wakeup(
  600ULL * 1000000);
esp_deep_sleep_start();
```

Uyg'ongach dastur `setup()` dan boshlanadi. Tayyor platalarda USB chipi va LED tufayli uyqu toki 10 µA emas, bir necha mA bo'lishi mumkin.

:::calc battery

## Xavfsizlik
:::warn
Bu sahifada parol yo'q: uy tarmog'idagi har kim LEDni yoqa oladi. Uni internetga ochmang. Uzoqdan boshqarish kerak bo'lsa, MQTT yoki Telegram bot kabi himoyali yo'lni tanlang. Wi-Fi paroli yozilgan kodni GitHub'ga ham qo'ymang.

:::savol Manzil to'g'ri, lekin telefonda sahifa ochilmayapti. Birinchi qadam? | Telefon o'sha Wi-Fi'da ekanini tekshiraman. Mobil internetda 192.168 bilan boshlanadigan manzil ishlamaydi.

:::savol Datchik har 10 daqiqada 3 soniya uyg'oq turadi. Nega batareya baribir uzoq chidaydi? | U vaqtning yarim foizida ishlaydi. O'rtacha tok bir necha yuz barobar kamayadi.

:::atama IP manzil | qurilmaning tarmoqdagi manzili, masalan 192.168.1.42
:::atama Router | uy tarmog'ini tarqatib, manzil beradigan qurilma
:::atama Veb-server | so'rovga sahifa yoki javob qaytaradigan dastur
:::atama So'rov (GET) | brauzerning "shuni ber" degan xabari
:::atama Chuqur uyqu | chip deyarli o'chadigan, taymer bilan uyg'onadigan holat
