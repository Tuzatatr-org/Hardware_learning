Shu paytgacha dastur hamma qatorni navbat bilan bajarardi. Shart unga tanlash imkonini beradi: issiq bo'lsa bir ish, salqin bo'lsa boshqasi.

## if va else
:::fig fork | Har safar faqat bitta yo'l tanlanadi

```cpp
if (t > 30) {
  och();   // javob "ha" bo'lsa
} else {
  yop();   // javob "yo'q" bo'lsa
}
```

`else` majburiy emas. Yo'l ikkitadan ko'p bo'lsa, `else if` qo'shiladi:

```cpp
if (t > 35)      sovut();
else if (t > 30) och();
else             yop();
```

Tekshiruv yuqoridan pastga boradi va birinchi "ha" da to'xtaydi. Shuning uchun eng yuqori chegara birinchi turadi: tartib almashsa, `sovut()` hech qachon ishlamaydi.

## Taqqoslash belgilari
| Belgi | Ma'nosi | 30 bilan tekshirsak |
|---|---|---|
| `==` | teng | faqat 30 da ha |
| `!=` | teng emas | 30 dan boshqa hammasida ha |
| `>` | katta | 31 dan boshlab ha |
| `>=` | katta yoki teng | 30 dan boshlab ha |
| `<` | kichik | 29 gacha ha |

:::warn
`=` va `==` ikki xil belgi. Bittasi qiymat yozadi, ikkitasi taqqoslaydi. `if (t = 30)` yozilsa, shart har doim to'g'ri chiqadi.

## Shartlarni birlashtirish
:::fig gates | && uchun ikkalasi kerak, || uchun bittasi yetadi

- `&&` (va): ikkala shart ham to'g'ri bo'lsa, "ha" beradi.
- `||` (yoki): kamida bittasi to'g'ri bo'lsa, "ha" beradi.
- `!` (emas): javobni teskarisiga aylantiradi.

```cpp
if (t > 30 && !yomgir) och();
if (t < 26 || yomgir)  yop();
```

:::calc truth

## Chegara atrofidagi pirpirash
Sensor qiymati bir joyda turmaydi: 29.9, 30.1, 29.8… Bitta chegara bo'lsa, motor to'xtovsiz yurib-to'xtaydi.

:::fig hyst | Ikki chegara orasida oyna holatini saqlaydi

Yechim oddiy: 30 da ochamiz, 26 da yopamiz. Orada hech narsa o'zgarmaydi. Bu usul **gisterezis** deyiladi. Dazmol, muzlatkich va isitkich ham shunday ishlaydi.

:::lab Issiqxona shartlarini sozlang

## Shartni qanday tekshiramiz
Har shartni uchta qiymat bilan sinang: chegaradan past, chegaraning o'zi va undan yuqori. `t > 30` uchun bular 29, 30 va 31. Xato ko'pincha aynan chegaraning o'zida chiqadi.

:::tip
Shart uzayib ketsa, uni nomli bo'laklarga ajrating: `bool issiq = t > 30;`. Keyin `if (issiq && !yomgir)` deb yozasiz, uni o'qish ancha oson.

:::savol Harorat roppa-rosa 30 bo'lganda `if (t > 30)` bajariladimi? | Yo'q, 30 soni 30 dan katta emas. Kerak bo'lsa, `t >= 30` yozing.

:::savol Chiroq qorong'i tushganda yoki tugma bosilganda yonsin. Shart qanday bo'ladi? | `if (qorongi || tugma)`. Bittasi to'g'ri bo'lsa yetadi, shuning uchun "yoki" ishlatiladi.

:::atama Shart | "ha" yoki "yo'q" javobini beradigan savol
:::atama bool | faqat `true` (ha) yoki `false` (yo'q) saqlaydigan tur
:::atama Mantiqiy amal | shartlarni birlashtiradigan `&&`, `||` va `!` belgilari
:::atama Chegara | qaror o'zgaradigan qiymat
:::atama Gisterezis | yoqish va o'chirish uchun ikkita har xil chegara qo'yish
