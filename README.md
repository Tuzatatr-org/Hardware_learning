# O‘rgan

10–15 kishilik jamoa uchun o‘zbekcha o‘quv ilovasi. Telegram ichida Mini App bo‘lib ochiladi. To‘rtta yo‘nalish bor: hardware, firmware, dasturlash va media. 32 ta darsning hammasi tayyor: har birida tajriba (simulyator), harakatli diagrammalar, 4 savollik test va darslik bobi bor. 8 ta darsda bir daqiqalik video ham bor.

Har bir dars shunday o‘tadi: savolga taxmin, video (bo‘lsa), tajriba, qisqa tushuntirish, test, natija. “Darslik” bo‘limida esa shu mavzu batafsil yozilgan: matn, diagramma, hisoblagich, jadval, o‘zini tekshirish savollari va atamalar.

## Telegram’da ishga tushirish

1. @BotFather’da `/newbot` bilan bot yarating.
2. Bot sozlamalarida Serverless’ni yoqing va CLI Access’dan token oling. Token `app<raqam>:<maxfiy qism>` ko‘rinishida bo‘ladi. Uni hech kimga yubormang va faylga yozmang.
3. `tgcloud/lib/config.js` faylida `app0` o‘rniga o‘z raqamingizni yozing: `https://app<raqam>.tgcloud.ai/`.
4. Terminalda:

   ```
   npm install
   npm test
   TGCLOUD_TOKEN=... npm run deploy
   TGCLOUD_TOKEN=... npx tgcloud migrate --dry-run
   TGCLOUD_TOKEN=... npx tgcloud migrate
   ```

5. Botni **birinchi bo‘lib o‘zingiz** oching va `/start` bosing. Birinchi ochgan odam ilovada rahbar bo‘ladi.
6. Ilovadagi “Jamoa” sahifasidan taklif havolasini olib, a’zolarga yuboring. Havolasiz hech kim kira olmaydi.

## Ballar

| Nima uchun | Ball |
| --- | --- |
| Testda birinchi urinishda to‘g‘ri javob | 10 |
| Ikkinchi va keyingi urinishda to‘g‘ri javob | 5 |
| Darsni tugatish | 20 |

Bitta darsdan ko‘pi bilan 60 ball yig‘iladi. Haftalik va umumiy reyting bor. To‘g‘ri javoblar faqat serverda turadi, telefonga yuborilmaydi.

## Yangi dars qo‘shish

1. `content/lessons/<yo‘nalish>.js` ichidagi darslardan birini nusxalab, yangi `id` bilan qo‘shing. Testda to‘g‘ri javob har doim birinchi yoziladi, yig‘ish paytida javoblar o‘zi aralashadi.
2. `content/tracks.js` ichida shu yo‘nalishning `lessons` ro‘yxatiga yangi `id` ni qo‘shing. Ro‘yxatdagi tartib ilovadagi tartib bilan bir xil.
3. Tajriba uchun `app/js/sims/` ichiga simulyator yozing (pastda) va darsdagi `sim` ga fayl nomini bering. `missions` dagi topshiriqlar soni simulyatordagi `goals` soniga teng bo‘lsin.
4. Diagrammalar `app/js/figs-*.js` da, tayyor detallar va harakatlar `app/js/draw.js` da. Darsdagi `fig` va `art` shu fayllardagi nomlar.
5. Darslik bobini `content/book/<id>.md` ga yozing.
6. `npm test`, keyin `npm run dev`: http://localhost:8080/?user=1 da soxta Telegram ochiladi. `?user=2&start=<taklif kodi>` ikkinchi a’zo bo‘lib kiradi, `&theme=dark` tungi rejimni ko‘rsatadi.

## Darslik bobi

Bob oddiy Markdown: `##` sarlavha, ro‘yxat, jadval, ``` bilan kod. Bundan tashqari qatorlar:

| Qator | Nima chiqadi |
| --- | --- |
| `:::fig nom \| izoh` | harakatli diagramma |
| `:::calc nom` | hisoblagich, ro‘yxati `app/js/calc.js` da |
| `:::lab matn` | darsdagi tajribani ochadigan tugma |
| `:::formula matn` | ajratib ko‘rsatilgan formula |
| `:::tip` va `:::warn` | keyingi qatorlar maslahat yoki ogohlantirish bo‘ladi |
| `:::savol savol \| javob` | bosilganda javobi ochiladi |
| `:::atama so‘z \| ta’rif` | bob oxiriga va umumiy lug‘atga tushadi |

Nomi xato yozilgan diagramma, hisoblagich yoki dars bo‘lsa, `npm run build` to‘xtab, qaysi biri ekanini aytadi.

## Simulyator

Simulyatorlar umumiy asosda yoziladi: `app/js/sims/kit.js`. Faylda faqat holat, chizma va topshiriqlar bo‘ladi:

```js
import { sim } from "./kit.js";
export default sim({
  label: "Chizma tavsifi", view: [360, 200],
  state: () => ({ r: 100 }),
  controls: [{ id: "r", label: "Rezistor", min: 10, max: 1000, step: 10, fmt: (v) => `${v} Ω` }],
  draw: (s) => `<circle cx="180" cy="100" r="${s.r / 10}" fill="#dcb44e"/>`,
  read: (s) => [`${s.r} Ω`, "qarshilik"],
  goals: [(s) => s.r >= 500],
});
```

- Boshqaruv turlari: surgich, `options` (tanlov), `btn`, `toggle`, `pool`, `html`, `write` (matn yozish) va yonma-yon qo‘yadigan `row`.
- Vaqt bilan o‘zgaradigan tajriba uchun `live` va `tick(s, dt)` bor. `s.t` va `s.stage` nomlari band.
- Topshiriq bir zum emas, ushlab turilganda bajarilsin desangiz: `{ ok: (s) => ..., hold: 700 }`.
- Bitta simulyator yoki hamma diagrammani alohida ko‘rish: loyiha papkasida `python3 -m http.server 8070`, keyin `http://localhost:8070/dev/lab.html?sim=resistors&track=hardware&theme=dark` yoki `?figs=figs-hw`.

## Yangi video qo‘shish

Videolar kod bilan chiziladi: har bir kadr faqat vaqtga bog‘liq SVG rasm.

1. `video/scripts.json` ga dars matnini yozing. `{ESP32|i-es-pi o'ttiz ikki}` yozuvida chap tomoni ekranda chiqadi, o‘ng tomoni o‘qiladi. `python3 video/align.py --say <id>` o‘qiladigan matnni chiqaradi.
2. Matnni ElevenLabs’da ovozlashtiring (model `eleven_v4`, ovoz “Akmal - Reels and Shorts”). `creative_get_flow_run_status` qaytargan javobni faylga saqlab, `python3 video/align.py --from <javob.json>` ni ishga tushiring: u ovozni va har bir so‘zning vaqtini `video/audio/` ga yozadi. Boshqa ovoz yozuvi bo‘lsa, uni `video/audio/<id>.mp3` ga qo‘ying va `python3 video/align.py <id>` bilan so‘zlar vaqtini toping.
3. `video/scenes/<id>.js` da sahnalarni yozing. Namuna sifatida `scenes/hw1.js` ni oling, tayyor chizmalar `video/lib.js` da.
4. `node video/render.mjs <id> --still 1.5,8` bir nechta kadrni tekshirish uchun rasm qiladi, `node video/render.mjs <id>` esa tayyor videoni `video/out/` ga yozadi. Chrome, ffmpeg, Python (numpy) va `puppeteer-core` kerak.
5. `npm run build` videoni darsga o‘zi ulaydi.

## Papkalar

| Papka | Nima bor |
| --- | --- |
| `app/` | Telefonda ochiladigan qism: sahifalar, simulyatorlar, chizmalar |
| `content/` | Darslar matni va testlar (`lessons/`), darslik boblari (`book/`), yo‘nalishlar |
| `tgcloud/` | Telegram Serverless qismi: ball, reyting, a’zolar, bot xabarlari |
| `video/` | Videolar matni, ovozi, sahnalari va yozish dasturi |
| `dev/` | Yig‘ish, soxta Telegram, server testlari va simulyatorlarni ko‘rish sahifasi |
# Hardware_learning
