Rezistor elektronikada eng ko'p uchraydigan detal. Uning vazifasi bitta: tokni kerakli darajagacha kamaytirish. Bu bobda qiymatini halqadan o'qishni, ikkitasidan yangisini yasashni va uni kuydirib qo'ymaslikni o'rganasiz.

## Qarshilik nima
Sim ichida elektronlar harakat qiladi. Rezistor ichidagi yupqa uglerod yoki metall qatlami ularga xalaqit beradi va tok kamayadi. Xalaqit qanchalik kuchli ekani **qarshilik** deyiladi va **om** (Ω) bilan o'lchanadi.

- 1000 Ω = 1 kΩ (kiloom)
- 1 000 000 Ω = 1 MΩ (megaom)

Sxemalarda ko'pincha Ω belgisi yozilmaydi: `470` bu 470 Ω, `4k7` bu 4,7 kΩ, `1M` bu 1 MΩ.

## Halqalarni o'qish
Kichik rezistorga raqam sig'maydi, shuning uchun qiymat rangli halqalar bilan yoziladi. Tillarang yoki kumushrang halqani o'ng tomonga qo'ying va chapdan o'qing.

:::fig bands | Ikki raqam, nollar soni va aniqlik

| Rang | Raqam | Rang | Raqam |
|---|---|---|---|
| qora | 0 | yashil | 5 |
| jigarrang | 1 | ko'k | 6 |
| qizil | 2 | binafsha | 7 |
| to'q sariq | 3 | kulrang | 8 |
| sariq | 4 | oq | 9 |

Uchinchi halqa raqam emas, **nollar sonini** bildiradi. Masalan, sariq, binafsha, qizil: 4, 7 va ikkita nol, ya'ni 4700 Ω yoki 4,7 kΩ.

:::calc rcode

:::tip
Ilovadagi reytingda har bir o'rin ham shu ranglar bilan belgilangan. Reytingga qarab turib, ranglarni yodlab olasiz.

## Nega do'konda 467 Ω yo'q
Rezistorlar tayyor qatorda chiqadi. Eng ko'p tarqalgan qator **E12**: 10, 12, 15, 18, 22, 27, 33, 39, 47, 56, 68, 82. Qolgani shularning 10, 100, 1000 barobari: 47 Ω, 470 Ω, 4,7 kΩ, 47 kΩ.

Tillarang halqa ±5% ni bildiradi: 470 Ω deb yozilgan rezistor aslida 447 bilan 494 Ω orasida bo'lishi mumkin. Demak, hisobdan 467 chiqsa, eng yaqin 470 ni olaverasiz.

:::savol Hisob-kitob 350 Ω chiqdi. E12 qatoridan qaysi birini olasiz? | 330 yoki 390 Ω. LED uchun kattaroq, ya'ni 390 Ω xavfsizroq: tok biroz kamayadi, lekin LED kuymaydi.

## Ketma-ket ulash
Ikki rezistorni birin-ketin ulasangiz, tok ikkalasidan ham o'tadi. Qarshiliklar qo'shiladi.

:::formula R = R1 + R2

Misol: 220 + 470 = 690 Ω.

## Parallel ulash
Yonma-yon ulasangiz, tokka ikkita yo'l ochiladi. Yo'l ko'paysa, qarshilik kamayadi. Shuning uchun natija har doim **eng kichigidan ham kichik**.

:::formula R = (R1 × R2) / (R1 + R2)

Misol: ikkita 220 Ω: 220 × 220 / 440 = 110 Ω. Ikkita bir xil rezistor parallel ulansa, natija yarmiga teng. Shuni eslab qolsangiz bo'ldi.

:::fig serpar | Chapda bitta yo'l, o'ngda ikkita

:::calc serpar

:::lab Tajribada o'zingiz yasab ko'ring

## Quvvat: rezistor kuymasin
Rezistor to'xtatgan energiya issiqlikka aylanadi. Bir soniyada ajraladigan issiqlik **quvvat** deyiladi va vatt (W) bilan o'lchanadi.

:::formula P = U × I

Tokni bilmasangiz, kuchlanishni kvadratga oshirib, qarshilikka bo'ling: P = U² / R.

Oddiy kichik rezistor 0,25 W ga chidaydi. Hisobda ikki barobar zaxira qoldiring, ya'ni unga 0,125 W dan ko'p yuklamang.

:::fig heat | Bir xil 12 V, lekin o'n barobar farq

:::calc power

## Loyihalarda qayerda kerak bo'ladi
- **LED yonida**, 220–470 Ω: tokni cheklaydi.
- **Tugma yonida**, 10 kΩ: tugma bosilmaganda oyoq "osilib" qolmasligi uchun. Bu haqda "Tugma va LED" bobida.
- **Tranzistor bazasida**, 1 kΩ atrofida: oyoqni himoya qiladi.
- **Kuchlanish bo'luvchida**, ikkita: 5 V signalni 3,3 V ga tushiradi.
- **I2C simlarida**, 4,7 kΩ: simlarni plusga tortib turadi.

:::warn
Sxemaga ulangan rezistorni multimetrda o'lchamang. Tok boshqa detallardan ham o'tadi va natija kichikroq chiqadi. Bir oyog'ini uzib, keyin o'lchang.

:::savol 12 V ga 1 kΩ rezistor ulandi. U qancha quvvat ajratadi, kichik rezistor chidaydimi? | 12 × 12 / 1000 = 0,144 W. 0,25 W lik rezistor chidaydi, lekin sezilarli iliq bo'ladi.

:::atama Qarshilik | tokning o'tishiga xalaqit, om (Ω) bilan o'lchanadi
:::atama Ketma-ket ulash | detallar birin-ketin, tok hammasidan birday o'tadi
:::atama Parallel ulash | detallar yonma-yon, tok yo'llarga bo'linadi
:::atama Quvvat | bir soniyada sarflanadigan energiya, vatt (W)
:::atama E12 | rezistorlarning standart qiymatlar qatori
