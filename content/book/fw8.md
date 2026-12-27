Arduino qulay, lekin ko'p narsani sizdan yashiradi. STM32 da taktni, taymerni va har bir oyoqni o'zingiz sozlaysiz. Evaziga bir necha barobar kuchli chip va sanoatdagi ish usulini olasiz. Bu bobda birinchi loyihani boshidan oxirigacha quramiz.

## Nima kerak
- **Blue Pill** platasi (STM32F103C8) yoki rasmiy **Nucleo** platasi.
- **ST-Link V2**: dasturni chipga yozadigan adapter. Nucleo platada u o'rnatilgan.
- **STM32CubeMX**: oyoqlarni sozlab, boshlang'ich kodni yozib beradi.
- **STM32CubeIDE**: kod yozish, yig'ish va yuklash uchun.

:::tip
2025-yil noyabrida chiqqan CubeIDE 2.0 dan beri CubeMX uning ichida emas, alohida dastur. Eski video darslarda bittasi ochiladi, sizga ikkalasi kerak bo'ladi.

ST-Link to'rtta sim bilan ulanadi:

| ST-Link | Blue Pill |
|---|---|
| SWDIO | DIO (PA13) |
| SWCLK | CLK (PA14) |
| GND | GND |
| 3.3V | 3V3 |

## To'rt qadam
:::fig pipeline | Rasmdan chipgacha

1. **CubeMX**: chipni tanlaysiz va oyoqlarga vazifa berasiz.
2. **Kod**: CubeMX sozlash kodini C tilida yozadi.
3. **CubeIDE**: loyihani import qilib, o'z kodingizni qo'shasiz va yig'asiz.
4. **ST-Link**: Run tugmasi dasturni chipga yozadi.

## Birinchi loyiha: LED
CubeMX da:
1. `STM32F103C8` chipini tanlang.
2. System Core, SYS bo'limida Debug: **Serial Wire**. Buni unutmang.
3. RCC bo'limida HSE: **Crystal/Ceramic Resonator**.
4. PC13 oyog'ini bosib, **GPIO_Output** ni tanlang. Blue Pill'dagi LED shu oyoqda.
5. Clock Configuration sahifasida HCLK ga 72 yozing.
6. Project Manager bo'limida Toolchain: STM32CubeIDE. Keyin **Generate Code**.

:::lab Oyoqlarni o'zingiz sozlab ko'ring

:::warn
PA13 va PA14 dastur yuklash oyoqlari. Ularga boshqa vazifa bersangiz yoki Serial Wire yoqilmasa, ST-Link chipni topa olmay qoladi. Qutqarish: BOOT0 ni 1 ga qo'yib, reset bosing va qayta yuklang.

## Kodingizni qayerga yozasiz
CubeMX sozlamani o'zgartirganingizda faylni qayta yozadi. U faqat maxsus belgilar orasiga tegmaydi:

:::fig keepzone | Belgi ichidagi kod saqlanadi

```c
/* USER CODE BEGIN 3 */
HAL_GPIO_TogglePin(
  GPIOC, GPIO_PIN_13);
HAL_Delay(500);
/* USER CODE END 3 */
```

CubeIDE ochiq turganda kodni qayta yaratsangiz, F5 bilan loyihani yangilang.

## Arduino va HAL lug'ati
**HAL** tayyor funksiyalar to'plami. Nomida qurilma turi yozilgan bo'ladi: GPIO, UART, ADC, TIM.

| Arduino | HAL |
|---|---|
| `digitalWrite` | `HAL_GPIO_WritePin` |
| `digitalRead` | `HAL_GPIO_ReadPin` |
| `delay` | `HAL_Delay` |
| `millis` | `HAL_GetTick` |
| `Serial.print` | `HAL_UART_Transmit` |
| `analogRead` | `HAL_ADC_Start`, `HAL_ADC_GetValue` |

Oyoq nomi ikki bo'lakdan iborat: PC13 bu C port, 13-raqam. Shuning uchun funksiyaga `GPIOC` va `GPIO_PIN_13` alohida beriladi.

Blue Pill'da LED teskari ulangan: oyoq 0 bo'lganda yonadi.

## Takt va taymer
Platada 8 MHz kvars bor. **PLL** uni 9 ga ko'paytirib, 72 MHz qiladi. Bu F103 uchun eng yuqori chegara.

:::fig pll | Bitta turtki o'rniga to'qqizta

Taymer shu taktni sanaydi. Ikki son bilan sozlanadi: **PSC** taktni bo'ladi, **ARR** nechagacha sanashni aytadi.

:::formula Chastota = 72 MHz / ((PSC + 1) × (ARR + 1))

:::calc timer

PSC 7199 va ARR 9999 bo'lsa, taymer aniq soniyasiga bir marta ishlaydi. Protsessor bu vaqtda butunlay bo'sh.

## Ishlamasa
1. "No ST-LINK detected": kabel yoki drayver muammosi.
2. "Target not found": to'rt simni va Serial Wire sozlamasini tekshiring.
3. Yig'ildi, lekin LED jim: kod `while (1)` ichidami va PC13 chiqish qilinganmi?
4. Vaqt noto'g'ri: takt sozlamasida HSE yoqilmagan.

:::savol O'z kodingizni USER CODE belgilaridan tashqariga yozdingiz. Qachon muammo chiqadi? | CubeMX da biror narsani o'zgartirib, kodni qayta yaratganda. O'sha qatorlar o'chib ketadi.

:::savol PSC 71, ARR 999. Taymer soniyasiga necha marta ishlaydi? | 72 000 000 / (72 × 1000) = 1000 marta, ya'ni har 1 ms da.

:::atama HAL | STM32 uchun tayyor funksiyalar to'plami
:::atama CubeMX | oyoq va taktni rasmda sozlab, kod yozadigan dastur
:::atama ST-Link | dasturni chipga yozadigan va xatoni kuzatadigan adapter
:::atama PLL | taktni ko'paytiradigan blok
:::atama Taymer | protsessordan mustaqil sanaydigan blok
:::atama SWD | ikki simli dastur yuklash aloqasi
