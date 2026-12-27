Mikrokontroller oyog'i juda kichik tok beradi. Arduino Uno yoki ESP32 oyog'idan 20 mA dan ko'p olmagan ma'qul. LED uchun yetadi, motor, rele yoki LED lenta uchun esa yo'q. Bu bobda kichik signal bilan katta yukni boshqarishni o'rganasiz.

## Diod: bir tomonlama yo'l
Diod tokni faqat bitta yo'nalishda o'tkazadi. Belgisidagi uchburchak tok yo'nalishini, chiziq devorni bildiradi. Detalning o'zida ham chiziq bor: chiziqli tomoni **katod**, ya'ni minusga qaraydi.

:::fig oneway | Yuqorida to'g'ri, pastda teskari ulangan

Ochiq diod ham o'ziga ozgina kuchlanish oladi:

| Diod | Ochilish kuchlanishi | Qayerda |
|---|---|---|
| Kremniy (1N4007) | 0,6–0,7 V, katta tokda 1 V gacha | to'g'rilagich, himoya |
| Shottki (1N5819) | 0,2–0,4 V | tez va tejamkor sxemalar |
| LED | 1,8–3,3 V | yorug'lik |

Diod nimaga kerak:
- batareya teskari qo'yilganda sxemani saqlaydi;
- transformatordan keyin o'zgaruvchan tokni bir tomonlama qiladi;
- motor va rele uchqunini yutadi.

## Tranzistor: elektr kran
Bipolyar tranzistorning uchta oyog'i bor: **baza**, **kollektor** va **emitter**. Bazaga ozgina tok bersangiz, kollektordan emitterga katta yo'l ochiladi.

:::fig valve | Kichik oqim katta oqimni ochadi

Necha barobar katta tok o'tishini **kuchaytirish koeffitsienti** (hujjatda hFE) ko'rsatadi. 2N2222 da u 100 atrofida: 3 mA baza toki 300 mA gacha tokni ochadi.

:::formula I(kollektor) = I(baza) × 100

## Baza rezistorini hisoblash
Baza va emitter orasi diodga o'xshaydi va 0,7 V atrofida oladi. Qolgan kuchlanish rezistorga tushadi.

1. Yuk tokini aniqlang: motor 300 mA.
2. 100 ga bo'ling: 3 mA. Bu eng kam baza toki.
3. Ishonchli ochilishi uchun ikki-uch barobar oshiring: 6–9 mA.
4. Rezistor: (5 V − 0,7 V) / 0,006 A ≈ 700 Ω. Eng yaqini 680 Ω, amalda 470 Ω dan 1 kΩ gacha bo'laveradi.

:::calc base

:::tip
Baza toki kam bo'lsa, tranzistor yarim ochiq qoladi. Motor sekin aylanadi, tranzistor esa qattiq qiziydi, chunki kuchlanishning bir qismi unda qoladi. Qizib ketgan tranzistorni ko'rsangiz, avval baza rezistorini tekshiring.

## Himoya diodi
Motor ichida g'altak bor. Avvalgi bobdan bilasiz: g'altak tokni birdan to'xtatishga qo'ymaydi. Tranzistor yopilganda g'altak kuchlanishni 100 V dan ham oshiradi va tranzistorni teshib yuboradi.

:::fig kick | Diod tokka aylanish yo'lini beradi

Yechim oddiy: motor uchlariga **teskari** ulangan diod. Chizig'i plus tomonga qaraydi. Motor ishlayotganda diod yopiq, hech narsaga xalaqit bermaydi. Uzilganda esa g'altak toki diod orqali aylanib, so'nadi.

:::lab Uchqunni ko'ring va ushlang

## To'liq sxema
1. Arduino oyog'i, keyin 1 kΩ rezistor, keyin tranzistor bazasi.
2. Emitter minusga (GND).
3. Motorning bir uchi kollektorga, ikkinchisi motor manbasining plusiga.
4. Diod motorga parallel, chizig'i plusga.
5. Arduino GND va motor manbasining minusi **birga ulanadi**. Shu esdan chiqsa, sxema ishlamaydi.

```cpp
const int motor = 9;

void setup() {
  pinMode(motor, OUTPUT);
}

void loop() {
  // motor 2 soniya aylanadi
  digitalWrite(motor, HIGH);
  delay(2000);
  // 1 soniya to'xtaydi
  digitalWrite(motor, LOW);
  delay(1000);
}
```

## MOSFET: kattaroq yuk uchun
Bir amperdan katta yuklarda ko'pincha **MOSFET** ishlatiladi. U tok bilan emas, kuchlanish bilan ochiladi va kam qiziydi. Oyoqlari: **gate**, **drain**, **source**. Arduino va ESP32 uchun "logic level" turini oling, aks holda 3,3 V yoki 5 V uni to'liq ocholmaydi.

:::savol Rele 5 V da 70 mA oladi. Uni Arduino oyog'iga to'g'ridan-to'g'ri ulasa bo'ladimi? | Yo'q, oyoq 20 mA atrofida beradi. Tranzistor, 1 kΩ rezistor va himoya diodi kerak. Tayyor rele modulida bularning hammasi bor.

:::savol Motor aylanmayapti, bazada 0,7 V bor. Nimani tekshirasiz? | Tranzistor ochiq. Demak, motor manbasi, GND lar birlashganini va kollektor bilan emitter o'rni almashmaganini tekshiring.

:::atama Diod | tokni faqat bir tomonga o'tkazadigan detal
:::atama Katod | diodning minusga qaraydigan, chiziqli oyog'i
:::atama Tranzistor | kichik signal bilan katta tokni boshqaradigan detal
:::atama Baza, kollektor, emitter | tranzistorning boshqaruv, kirish va chiqish oyoqlari
:::atama Himoya diodi | g'altak toki uzilganda uni aylantirib so'ndiradigan diod
:::atama MOSFET | kuchlanish bilan ochiladigan tranzistor turi
