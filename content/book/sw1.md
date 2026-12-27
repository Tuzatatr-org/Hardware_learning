Dasturlash klaviaturadan boshlanmaydi. Avval ishni aniq qadamlarga bo'lasiz, shundan keyin uni istalgan tilda yozish oson. Bu bobda qadamlarni to'g'ri tuzishni o'rganamiz.

## Algoritm nima
**Algoritm** natijaga olib boradigan aniq qadamlar ketma-ketligi. Osh retsepti, uyga boradigan yo'l, dori ichish tartibi ham algoritm. Kompyuter uchun yozilganda uchta talab qo'shiladi:

- har qadam aniq: qancha, qayerda, necha marta;
- tartibi belgilangan;
- qachon to'xtash aytilgan.

:::fig tea | Odam tushunadi, kompyuterga esa yetmaydi

Odam noaniq joyni tajribasi bilan to'ldiradi. Kompyuter to'ldirmaydi: aytilmagan narsa bajarilmaydi.

## Tartib natijani hal qiladi
Bir xil buyruqlar boshqa tartibda boshqa joyga olib boradi.

:::fig order | Buyruqlar bir xil, manzil boshqa

Dasturda ham shunday. Avval sensorni o'qib, keyin taqqoslaymiz. Teskari yozsak, dastur eski qiymatga qarab qaror qabul qiladi.

:::lab Robotga qadamlarni tering

## Hamma dastur uch blokdan yig'iladi
| Blok | Ma'nosi | Misol |
|---|---|---|
| Ketma-ketlik | qadamlar navbat bilan | sensorni o'qi, ekranga yoz |
| Tanlash | savolga qarab yo'l | issiq bo'lsa, ventilyatorni yoq |
| Takrorlash | bir ish ko'p marta | har soniyada o'lcha |

Tanlash "Shartlar" bobida, takrorlash "Sikllar" bobida batafsil tushuntiriladi. Takrorlashning foydasini hozir ham ko'rish mumkin:

:::calc steps

## Masalani qadamlarga bo'lamiz
Masala: xona issiq bo'lsa, ventilyator aylansin.

1. Haroratni o'qi.
2. U 30 °C dan yuqori bo'lsa, ventilyatorni yoq.
3. Aks holda ventilyatorni o'chir.
4. 1 soniya kut.
5. Birinchi qadamga qayt.

Bunday oddiy so'zlar bilan yozilgan reja **psevdokod** deyiladi. Uni C++ ga o'girish oson:

```cpp
void loop() {
  int t = haroratOqi();  // 1
  if (t > 30) yoq(FAN);  // 2
  else ochir(FAN);       // 3
  delay(1000);           // 4
}                        // 5
```

:::tip
Kod yozishdan oldin rejani sherigingizga o'qib bering. U savol bersa, demak biror qadam noaniq.

## Xato chiqsa nima qilamiz
Kompyuter buyruqni o'zicha o'zgartirmaydi. Demak, xato biz yozgan qadamlarda.

:::fig debug | Farq chiqqan joyda xato turadi

1. Nima bo'lishi kerak edi va nima bo'ldi? Ikkalasini yozing.
2. Dasturni qadamma-qadam yurgizing.
3. Kutilgan holatdan birinchi marta chetga chiqqan qadamni toping.
4. Shu qadamni tuzatib, boshidan tekshiring.

:::warn
Bir vaqtda ikki joyni o'zgartirmang. Dastur tuzalsa, qaysi biri yordam berganini bilmay qolasiz.

:::savol "Qo'l yuvish" algoritmida qaysi qadam ko'pincha unutiladi? | Jo'mrakni yopish. Odam buni aytmasa ham qiladi, kompyuter esa suvni oqizib qo'yaveradi.

:::savol Robot "oldinga, o'ngga buril, oldinga, o'ngga buril" buyruqlarini ikki marta bajardi. U qayerda to'xtaydi? | Boshlagan joyida. To'rtta qadam va to'rtta burilish kvadrat hosil qiladi.

:::atama Algoritm | natijaga olib boradigan aniq qadamlar ketma-ketligi
:::atama Psevdokod | oddiy so'zlar bilan yozilgan dastur rejasi
:::atama Buyruq | kompyuter bajaradigan bitta qadam
:::atama Debug | xatoni qadamma-qadam qidirish
:::atama Kirish va chiqish | dastur oladigan ma'lumot va u beradigan natija
