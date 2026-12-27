Kondensator va g'altak energiyani qisqa vaqt saqlab turadi. Kondensator uni elektr maydonida, g'altak magnit maydonida ushlaydi. Shu ikki detal tufayli kuchlanish silliq bo'ladi, radio to'lqin tutadi, motor esa shovqin qilmaydi.

## Kondensator qanday tuzilgan
Ikki metall plastinka va ular orasida tok o'tkazmaydigan yupqa qatlam. Manbaga ulansa, bir plastinkada plus, ikkinchisida minus zaryad yig'iladi. Plastinkalar orasidan tok o'tmaydi, lekin yig'ilgan zaryad keyin qaytib chiqadi.

Qancha zaryad sig'ishi **sig'im** deyiladi va **farad** (F) bilan o'lchanadi. Bir farad juda katta, shuning uchun mayda birliklar ishlatiladi:

| Birlik | Qancha | Qayerda uchraydi |
|---|---|---|
| µF (mikrofarad) | milliondan bir F | quvvatni silliqlash |
| nF (nanofarad) | µF ning mingdan biri | chip yonida, 100 nF |
| pF (pikofarad) | nF ning mingdan biri | kvars, radio |

:::fig tank | Manba bor paytda to'ladi, uzilganda qaytarib beradi

## To'lish vaqti
Kondensator rezistor orqali to'ladi. Boshida tez, oxirida sekin, chunki kuchlanishlar farqi kamayib boradi. Tezlikni bitta ko'paytma belgilaydi:

:::formula vaqt = R × C

Bu **vaqt doimiysi**. Shuncha vaqtda kondensator 63 foizga to'ladi, besh barobar vaqtda deyarli to'liq (99 foiz). Bo'shashda ham xuddi shu qoida.

:::fig rc | Har bir qadamda qolgan masofaning 63 foizi bosib o'tiladi

Misol: 10 kΩ va 100 µF. 10 000 × 0,0001 = 1 soniya. Demak, 5 soniyada to'liq to'ladi.

:::calc rc

:::lab LEDni quvvatsiz yondirib ko'ring

## Kondensator turlari
- **Keramik**, kichik, odatda sariq yoki jigarrang. Qutbi yo'q, istalgan tomonga ulanadi. Ustidagi `104` yozuvi 10 va to'rtta nol pikofarad, ya'ni 100 nF.
- **Elektrolitik**, silindr shaklida, sig'imi katta. Qutbi bor: **oq chiziqli oyoq minus**, uzun oyoq plus.

:::warn
Elektrolitik kondensatorni teskari ulamang va ustidagi voltdan oshirmang. U qizib, yorilib ketishi mumkin. 12 V li sxemaga 25 V lik, 24 V li sxemaga 35 V lik kondensator oling.

## Loyihada qayerga qo'yiladi
1. **Har bir chip yoniga 100 nF.** Chip bir lahzada ko'p tok so'raydi, kondensator uni darhol beradi. Iloji boricha oyoqqa yaqin turishi kerak.
2. **Quvvat kirishiga 10–470 µF.** ESP32 Wi-Fi yoqqanda tok birdan 200 mA dan oshadi. Katta kondensator bo'lmasa, kuchlanish tushib, plata qayta yonadi.
3. **Motor uchlariga 100 nF.** Cho'tkalardan chiqadigan shovqinni yutadi.

:::savol ESP32 har safar Wi-Fi yoqilganda qayta ishga tushib ketyapti. Birinchi navbatda nimani sinaysiz? | Quvvat kirishiga 470 µF atrofida kondensator qo'yib ko'ring va USB kabelni qisqarog'iga almashtiring. Ikkalasi ham kuchlanish tushishini kamaytiradi.

## G'altak
G'altak bu o'ralgan sim. Undan tok o'tganda atrofida magnit maydon paydo bo'ladi. Maydon birdan paydo bo'lmaydi va birdan yo'qolmaydi, shuning uchun g'altakdagi tok ham birdan o'zgarmaydi.

:::fig gcoil | Tok maydon bilan birga asta o'sadi

Uning kattaligi **induktivlik** deyiladi va **genri** (H) bilan o'lchanadi. Kondensator bilan solishtiring:

| | Kondensator | G'altak |
|---|---|---|
| Nimani ushlaydi | kuchlanishni | tokni |
| O'zgarmas tokni | to'sadi | o'tkazadi |
| Tez o'zgaruvchi tokni | o'tkazadi | to'sadi |

G'altakdagi tokni kalit bilan birdan uzsangiz, u tokni davom ettirishga urinadi va kuchlanishni yuzlab voltga ko'taradi. Motor, rele va solenoid ichida ham g'altak bor. Shuning uchun ularning yoniga himoya diodi qo'yiladi, bu haqda keyingi bobda.

## G'altak qayerda ishlatiladi
- **Kuchlanish o'zgartirgichda** (DC-DC modul): batareyaning 3,7 V ini 5 V ga ko'taradi yoki 12 V ni 5 V ga tushiradi.
- **Transformatorda**: ikki g'altak bitta o'zakda turadi.
- **Radio va simsiz zaryadlashda.**

:::savol Nega o'zgarmas tok kondensatordan o'tmaydi, o'zgaruvchan tok esa o'tadi? | Kondensator to'lgach, o'zgarmas tok to'xtaydi. O'zgaruvchan tokda yo'nalish doim almashadi, kondensator to'lib-bo'shab turadi va zanjirda tok oqaveradi.

:::atama Sig'im | kondensatorga qancha zaryad sig'ishi, farad (F)
:::atama Vaqt doimiysi | R × C, shu vaqtda kondensator 63 foizga to'ladi
:::atama Elektrolitik kondensator | sig'imi katta, plus va minusi bor kondensator
:::atama Induktivlik | g'altakning tokni ushlash xususiyati, genri (H)
