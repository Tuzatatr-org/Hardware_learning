Kompyuteringizda "loyiha_oxirgi", "loyiha_oxirgi2" va "loyiha_eng_oxirgi" papkalari bormi? Git shu muammoni hal qiladi: har o'zgarishni eslab qoladi va bir necha kishining ishini birlashtiradi.

## Commit: loyihaning surati
:::fig snaps | Istalgan suratga qaytish mumkin

```sh
git init
git add .
git commit -m "LED yondi"
```

- `git init` papkani Git kuzatadigan loyihaga aylantiradi. Bir marta qilinadi.
- `git add` qaysi fayllar suratga tushishini belgilaydi.
- `git commit` surat olib, izoh bilan saqlaydi.

`git log` hamma suratlarni, `git diff` esa oxirgi suratdan beri nima o'zgarganini ko'rsatadi.

:::tip
Har ishlaydigan qadamdan keyin commit qiling va izohda nima o'zgarganini yozing: "Tugma ikki marta bosilishi tuzatildi". "O'zgarishlar" degan izoh bir oydan keyin hech narsa aytmaydi.

## Shoxcha: xavfsiz tajriba
`main` doim ishlaydigan nusxa bo'lsin. Yangi ishni alohida shoxchada qiling.

:::fig twolines | Ish tayyor bo'lgach, main'ga qo'shiladi

```sh
git switch -c tugma  # yangi shoxcha
git add .
git commit -m "Tugma ulandi"
git switch main      # asosiyga qaytish
git merge tugma      # birlashtirish
```

G'oya yoqmasa, shoxchani o'chirib tashlaysiz, `main` esa toza qoladi.

## Konflikt chiqsa
Ikki kishi har xil qatorni o'zgartirsa, Git ularni o'zi qo'shadi. Bitta qatorni har xil o'zgartirsa, u tanlay olmaydi va faylga ikkala javobni yozib qo'yadi:

```sh
<<<<<<< HEAD
int pauza = 500;
=======
int pauza = 200;
>>>>>>> tugma
```

1. Tepadagisi siz turgan shoxchaniki, pastdagisi qo'shilayotganniki.
2. Kerakli qatorni qoldiring yoki yangisini yozing.
3. `<<<`, `===` va `>>>` belgili qatorlarni o'chiring.
4. `git add` va `git commit` bilan yakunlang.

:::lab Ikki kishining ishini birlashtiring

Konflikt xato emas. Git sizdan bitta savolga javob so'rayapti, xolos.

## GitHub: jamoaning umumiy joyi
Git kompyuteringizda ishlaydi. GitHub esa loyihaning internetdagi nusxasini saqlaydi.

:::fig cloudgit | push yuboradi, pull olib keladi

| Buyruq | Nima qiladi |
|---|---|
| `git clone` | loyihani birinchi marta yuklab oladi |
| `git pull` | sheriklarning yangi ishini oladi |
| `git push` | sizning commitlaringizni yuboradi |

## Jamoada ish tartibi
1. Ishni `git pull` bilan boshlang.
2. Har vazifaga yangi shoxcha oching.
3. Kichik-kichik commit qiling.
4. Shoxchani `push` qilib, GitHub'da **pull request** oching.
5. Sherigingiz ko'rib chiqqach, `main`ga qo'shing.

Shunda har o'zgarishni kamida ikki kishi ko'radi va `main` buzilmaydi.

:::warn
Wi-Fi paroli va bot tokenini hech qachon commit qilmang. Ular tarixda qoladi, keyin o'chirsangiz ham ko'rinaveradi. Bunday faylning nomini `.gitignore` fayliga yozing. Token chiqib ketgan bo'lsa, uni darrov almashtiring.

Buyruqlarni yodlash shart emas: VS Code va GitHub Desktop shu ishlarni tugmalar bilan qiladi. Lekin ma'nosini bilsangiz, tugma nima qilganini tushunasiz.

:::savol Commit va push farqi nimada? | Commit suratni kompyuteringizda saqlaydi, push esa uni GitHub'ga yuboradi. Kompyuter buzilsa, faqat push qilingan ish qoladi.

:::savol Ikki kishi bitta faylda ishlayapti. Konflikt albatta chiqadimi? | Yo'q. Ular har xil qatorlarni o'zgartirsa, Git o'zi birlashtiradi.

:::atama Repozitoriy | Git kuzatayotgan loyiha papkasi va uning butun tarixi
:::atama Commit | loyihaning izohli surati
:::atama Shoxcha (branch) | asosiy nusxadan ajralgan alohida ish yo'li
:::atama Merge | shoxchalarni birlashtirish
:::atama Konflikt | bitta qatorning ikki xil o'zgarishi, uni odam hal qiladi
:::atama Pull request | o'zgarishni ko'rib chiqib, qo'shishni so'rash
