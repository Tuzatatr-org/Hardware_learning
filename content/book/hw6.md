O'lchamasdan yig'ilgan sxemada xatoni topish qorong'ida narsa qidirishga o'xshaydi. Ikki asbob ishning katta qismini hal qiladi: **multimetr** elektrni, **shtangensirkul** o'lchamni ko'rsatadi.

## Multimetr bilan tanishuv
Uning ekrani, rejim aylantirgichi va shup teshiklari bor.

- **COM**: qora shup har doim shu yerda turadi.
- **V Ω**: kuchlanish va qarshilik uchun qizil shup.
- **mA** va **10A**: faqat tok o'lchash uchun.

Belgilar: `V⎓` o'zgarmas kuchlanish (batareya, USB), `V~` o'zgaruvchan (rozetka), `Ω` qarshilik, ovoz belgisi esa **prozvon**: ikki nuqta ulangan bo'lsa, asbob chiyillaydi.

## Kuchlanishni o'lchash
Kuchlanish har doim **ikki nuqta orasida** bo'ladi. Zanjirni uzmaysiz, shuplarni ikki nuqtaga tekkizasiz.

1. Qizil shup V Ω teshigida, rejim `V⎓` da ekanini tekshiring.
2. Chegara tanlanadigan asbobda kutilgan voltdan kattasini oling: 9 V uchun 20 V.
3. Qorani minusga, qizilni plusga tekkizing.

Minus ishora chiqsa, qo'rqmang: shuplar o'rni almashgan, xolos.

:::fig meters | Chapda kuchlanish, o'ngda tok

## Tokni o'lchash
Tok zanjir ichida oqadi, shuning uchun multimetr ham zanjirning ichiga kirishi kerak.

1. Quvvatni uzing.
2. Qizil shupni mA teshigiga o'tkazing.
3. Zanjirni bir joyidan uzing va shuplarni uzilgan ikki uchga ulang.
4. Quvvatni yoqib, natijani o'qing.
5. **Darrov qizil shupni V Ω teshigiga qaytaring.**

:::fig fuse | Nega saqlagich kuyadi

:::warn
Tok rejimida multimetr oddiy simga teng. Shu holatda batareya yoki rozetkaga tekkizsangiz, qisqa tutashuv bo'ladi. Yaxshi asbobda saqlagich kuyadi, arzonida asbobning o'zi.

:::lab Bu xatoni xavfsiz sinab ko'ring

## Qarshilik va prozvon
Avval **quvvatni uzing**. Bu rejimda multimetr o'zi kichik tok beradi, sxemadagi boshqa kuchlanish natijani buzadi. Detalni bir oyog'idan ajratib o'lchash aniqroq.

Ekranda `OL` yoki `1` chiqsa, bu "chegaradan katta" degani: zanjir uzilgan yoki katta chegara kerak.

Prozvon eng ko'p ishlatiladigan rejim: uzilgan sim, sovuq kavshar yoki qisqa tutashuvni bir soniyada topadi.

| Belgi | Ehtimoliy sabab |
|---|---|
| Batareyada 9 V bor, platada yo'q | sim uzilgan, kalit ochiq |
| Platada 5 V o'rniga 3,8 V | manba kuchsiz yoki qisqa tutashuv |
| Prozvon plus va minus orasida chiyillaydi | qisqa tutashuv, **yoqmang** |

:::savol LED yonmayapti. LED oyoqlari orasida 5 V chiqdi. Nima bo'lgan? | LED orqali tok o'tmayapti: u kuygan yoki teskari ulangan. Ishlayotgan LEDda 2–3 V bo'lishi kerak edi.

## Shtangensirkul
Chizg'ich 1 mm gacha, shtangensirkul 0,1 yoki 0,05 mm gacha ko'rsatadi. Korpus chizish uchun shu aniqlik kerak.

:::fig ways | Bitta asbob, uch xil o'lchov

O'qish tartibi:
1. Jag'larni yoping, nol turganini tekshiring.
2. Detalni siqing, lekin ezib yubormang.
3. Pastki shkaladagi **0** yuqorida qaysi millimetrdan o'tganini o'qing. Masalan, 12.
4. Pastki chiziqlardan qaysi biri yuqoridagi chiziqqa **aynan mos** tushganini toping. Masalan, 4-chiziq: 0,4.
5. Natija: 12,4 mm.

Elektron shtangensirkulda buni ekran ko'rsatadi, lekin avval jag'larni yopib, ZERO tugmasini bosing.

:::tip
Muhim o'lchamni uch marta oling va o'rtachasini yozing. Plata teshiklari orasini o'lchashda chetidan chetigacha emas, bir teshikning chap chetidan ikkinchisining **chap chetigacha** o'lchang: shunda markazlar orasi chiqadi.

## Osiloskop haqida bir og'iz
Multimetr o'rtacha qiymatni ko'rsatadi. Signal soniyasiga minglab marta o'zgarsa (PWM, UART), uni **osiloskop** ko'rsatadi: vaqt bo'yicha grafik chizadi. Boshlanishiga arzon "logic analyzer" ham yetadi.

:::savol 3,3 V li PWM signal yarim vaqt yoqiq. Multimetr nechani ko'rsatadi? | O'rtachani: taxminan 1,65 V. Aslida oyoqda goh 3,3 V, goh 0 V bor.

:::atama Shup | multimetrning uchli simi
:::atama Prozvon | ikki nuqta ulangan-ulanmaganini ovoz bilan tekshirish
:::atama Saqlagich | tok oshib ketsa kuyib, zanjirni uzadigan detal
:::atama Qisqa tutashuv | plus va minusning qarshiliksiz ulanib qolishi
:::atama Shtangensirkul | tashqi, ichki o'lcham va chuqurlikni aniq o'lchaydigan asbob
