Har dasturchi xato qiladi. Tajribali odamning farqi shuki, u xatoni taxmin bilan emas, tartib bilan qidiradi. Bu bobda shu tartibni o'rganamiz.

## Avval xatoning turini aniqlang
:::fig kinds | Uch xil xato, uch xil yondashuv

| Turi | Belgisi | Birinchi qadam |
|---|---|---|
| Yig'ilmaydi | qizil xabar chiqadi | birinchi xabardagi qatorni va undan oldingisini o'qing |
| Ishlab turib to'xtaydi | plata qotadi yoki qayta yonadi | oxirgi chiqqan yozuvni ko'ring |
| Natija noto'g'ri | dastur ishlaydi, javobi xato | qiymatlarni bosqichma-bosqich chiqaring |

Xabar ko'p bo'lsa, eng birinchisidan boshlang. Qolganlari ko'pincha shuning oqibati bo'ladi.

## Xatoni takrorlab ko'ring
Tuzatishdan oldin xato qachon chiqishini aniqlang: qaysi tugmadan keyin, necha daqiqada, qaysi qiymatda. Takrorlay olmasangiz, tuzalganini ham bilolmaysiz.

## Taxmin qilmang, qiymatni ko'ring
:::fig probe | Har bosqichdan keyin qiymat chiqariladi

```cpp
int son = analogRead(A0);
Serial.print("son = ");
Serial.println(son);
```

Har bosqichda bitta savol bering: "Bu yerda qancha bo'lishi kerak edi?" Kutilgan qiymatni oldindan yozib qo'ysangiz, farq darrov ko'rinadi.

:::lab Uchta dasturdagi xatoni toping

## Har safar yarmini tashlang
:::fig halve | 8 qator, 3 ta tekshiruv

Dasturning o'rtasidagi qiymat to'g'rimi? Demak, xato pastda. Noto'g'rimi? Demak, yuqorida. Har tekshiruv qolgan joyni ikki barobar kamaytiradi.

:::calc halving

## Ko'p uchraydigan xatolar
| Yozilgani | Muammo | To'g'risi |
|---|---|---|
| `if (t = 5)` | taqqoslamaydi, yozadi | `if (t == 5)` |
| `if (t > 5);` | shart ; bilan tugab qolgan | `if (t > 5) {` |
| `delay(5)` | 5 ms kutadi | `delay(5000)` |
| `7 / 2` | kasr yo'qoladi, 3 chiqadi | `7 / 2.0` |
| `i <= 7` | 7 ta elementdan chiqib ketadi | `i < 7` |

:::warn
Bir vaqtda faqat bitta narsani o'zgartiring va har safar sinab ko'ring. Beshta joyni birdan o'zgartirsangiz, eski xato yoniga yangisi qo'shilishi mumkin.

## Aybdor kod emas, sim bo'lsa
Qurilma yasashda xato ko'pincha simda chiqadi. Kodni titkilashdan oldin shu to'rttasini tekshiring:

1. Hamma qismning GND'i bir-biriga ulanganmi?
2. Quvvat yetarlimi? Multimetr bilan o'lchang.
3. Oyoq raqami kodda va platada bir xilmi?
4. Oddiy miltillatish dasturi shu platada ishlayaptimi?

:::tip
Tiqilib qolsangiz, kodni sherigingizga qatorma-qator tushuntiring. Ko'p xato gapning yarmidayoq topiladi, chunki siz kodni birinchi marta sekin o'qiysiz.

:::savol Dastur kecha ishlagan, bugun ishlamayapti. Nimadan boshlaysiz? | Kechadan beri nima o'zgarganini aniqlayman: kod, sim, quvvat, kutubxona. Git bo'lsa, `git diff` o'zgargan qatorlarni ko'rsatadi.

:::savol Serial monitorda tushunarsiz belgilar chiqyapti. Sabab nima? | Ko'pincha tezlik mos emas. `Serial.begin(9600)` dagi son monitor pastidagi son bilan bir xil bo'lishi kerak.

:::atama Debug | xatoni topish va tuzatish jarayoni
:::atama Kompilyator | kodni chip tushunadigan ko'rinishga o'giradigan dastur
:::atama Serial monitor | plata yuborgan yozuvlar ko'rinadigan oyna
:::atama Ikkiga bo'lib qidirish | har tekshiruvda qidiruv joyining yarmini chiqarib tashlash
:::atama Takrorlash | xatoni istalgan payt qaytadan chiqara olish
