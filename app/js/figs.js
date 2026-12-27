// "Nega shunday" kartalari uchun diagrammalar va dars boshidagi katta rasmlar.
import { resistor, led, chip, devBoard, robot, person, CODE } from "./art.js";
import { BLOCKS } from "./sims/pitch.js";

const INK = "var(--ink)", SOFT = "var(--soft)", ACC = "var(--accent)", LINE = "var(--line)", BG = "var(--bg)";
const T = (x, y, s, o = {}) =>
  `<text x="${x}" y="${y}" font-size="${o.size || 15}" font-weight="${o.w || 500}" text-anchor="${o.a || "middle"}" fill="${o.f || INK}"${o.mono ? ' font-family="JetBrains Mono,monospace"' : o.head ? ' font-family="Barlow Semi,sans-serif"' : ""}>${s}</text>`;
const box = (x, y, w, h, o = {}) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.r ?? 9}" fill="${o.f || BG}" stroke="${o.s || INK}" stroke-width="${o.sw ?? 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ""}/>`;
const head = (x, y, dir, f = INK) => {
  const r = { r: 0, d: 90, l: 180, u: 270 }[dir];
  return `<path d="M0 0l-10-6v12z" transform="translate(${x} ${y}) rotate(${r})" fill="${f}"/>`;
};
const line = (d, o = {}) =>
  `<path d="${d}" stroke="${o.s || INK}" stroke-width="${o.w || 2.5}" fill="none" stroke-linejoin="round" stroke-linecap="round"${o.d ? ` stroke-dasharray="${o.d}"` : ""}/>`;
const svg = (h, label, body) => `<svg viewBox="0 0 360 ${h}" role="img" aria-label="${label}">${body}</svg>`;
const yes = (x, y) => `<g transform="translate(${x} ${y})"><circle r="11" fill="#1f9a52"/><path d="M-5 0l3.500 4L5-4" stroke="#fff" stroke-width="2.500" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`;
const no = (x, y) => `<g transform="translate(${x} ${y})"><circle r="11" fill="#c23a12"/><path d="M-4-4l8 8M4-4l-8 8" stroke="#fff" stroke-width="2.500" stroke-linecap="round"/></g>`;

function coil(cx, y0, y1, n) {
  let s = "";
  for (let i = 0; i < n; i++) {
    const y = y0 + (i * (y1 - y0)) / (n - 1);
    s += `<path d="M${cx - 20} ${y + 3}C${cx - 20} ${y - 4} ${cx + 20} ${y - 6} ${cx + 20} ${y}" stroke="#9c4a22" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M${cx - 20} ${y + 2}C${cx - 20} ${y - 5} ${cx + 20} ${y - 7} ${cx + 20} ${y - 1}" stroke="#e08a4f" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  }
  return s;
}
const core = `<rect x="118" y="34" width="124" height="124" rx="4" fill="#8b9399"/><rect x="148" y="64" width="64" height="64" fill="var(--fill)"/>`;
const frame = (x, y, w, h, inner, id) =>
  `<clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7"/></clipPath><g clip-path="url(#${id})"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#cfd9d2"/><rect x="${x}" y="${y + h * 0.7}" width="${w}" height="${h * 0.3}" fill="#a9b7ad"/>${inner}</g>`;
const grid = (x, y, w, h) =>
  `<path d="M${x + w / 3} ${y}v${h}M${x + (2 * w) / 3} ${y}v${h}M${x} ${y + h / 3}h${w}M${x} ${y + (2 * h) / 3}h${w}" stroke="#fff" stroke-width="1.500"/>`;
const loopArrow = (cx, cy, r) =>
  `<path d="M${cx + r} ${cy}A${r} ${r} 0 1 1 ${cx + r * 0.5} ${cy - r * 0.866}" stroke="${ACC}" stroke-width="4" fill="none" stroke-linecap="round"/>`;

export const figs = {
  water: () => svg(196, "Suv quvuri: bosim kuchlanish, tor joy qarshilik, oqim tok", `
    <path d="M22 26v112h70v-10h78c10 0 12-9 22-9h36c10 0 12 9 22 9h88v-36h-88c-10 0-12 9-22 9h-36c-10 0-12-9-22-9H92V26" fill="none" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M24 44h66v50h80c10 0 12 9 22 9h36c10 0 12-9 22-9h88v32h-88c-10 0-12-9-22-9h-36c-10 0-12 9-22 9H90v10H24z" fill="#4b8fe0"/><path d="M24 44h66" stroke="#b9d8fa" stroke-width="4"/>
    <g stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M57 58v40M49 90l8 9 8-9"/><path d="M118 110h26M136 103l8 7-8 7M276 110h30M298 103l8 7-8 7"/></g>
    ${T(57, 168, "Bosim", { w: 600 })}${T(57, 186, "kuchlanish, V", { size: 14, f: SOFT })}
    ${T(210, 168, "Tor joy", { w: 600 })}${T(210, 186, "qarshilik, Ω", { size: 14, f: SOFT })}${line("M210 132v18", { w: 2 })}
    ${T(302, 58, "Oqim", { w: 600 })}${T(302, 76, "tok, A", { size: 14, f: SOFT })}`),
  knee: () => svg(196, "LED orqali tok 2 volt atrofida keskin oshadi", `
    <rect x="52" y="20" width="284" height="56" fill="#c23a12" opacity=".16"/>${line("M52 16v136h288", { w: 2.5 })}
    ${line("M52 76h284", { s: "#c23a12", w: 2, d: "5 5" })}${T(330, 42, "kuyish xavfi", { a: "end", f: "var(--bad)", w: 600 })}${T(330, 94, "20 mA", { a: "end", f: "var(--bad)", size: 14 })}
    ${line("M52 151H168C196 151 206 138 214 112C222 86 226 54 229 22", { s: "#cf2a2a", w: 5 })}
    ${line("M200 152v8", { w: 2.5 })}${T(200, 178, "2 V", { w: 600 })}${T(108, 178, "LEDdagi kuchlanish", { size: 14, f: SOFT })}${T(330, 178, "3 V", { size: 14, f: SOFT })}
    <g transform="translate(34 88) rotate(-90)">${T(0, 0, "tok", { size: 14, f: SOFT })}</g>`),
  ohm: () => svg(170, "Rezistor formulasi: 9 minus 2 volt, bo‘lingan 0,015 amperga, 467 om", `
    ${T(44, 74, "R =", { size: 26, w: 700, head: 1 })}${T(140, 56, "9 V − 2 V", { size: 26, w: 700, head: 1 })}${line("M76 68h128", { w: 3 })}${T(140, 96, "0,015 A", { size: 26, w: 700, head: 1 })}${T(270, 74, "= 467 Ω", { size: 26, w: 700, head: 1 })}
    ${T(140, 26, "manba minus LED", { size: 14, f: SOFT })}${T(140, 116, "kerakli tok, 15 mA", { size: 14, f: SOFT })}
    <g transform="translate(94 146) scale(.720)"><path d="M-80 0h160" stroke="#b9bfc4" stroke-width="5"/>${resistor([4, 7, 1])}</g>${T(178, 151, "do‘konda 470 Ω", { a: "start", w: 600 })}`),
  core: () => svg(192, "Transformator qismlari", `${core}
    <path d="M133 49H227V143H133Z" fill="none" stroke="#ffe45c" stroke-width="4" stroke-dasharray="1 11" stroke-linecap="round"/>${head(186, 49, "r", "#ffe45c")}${head(174, 143, "l", "#ffe45c")}
    ${coil(133, 74, 120, 7)}${coil(227, 84, 110, 3)}
    ${T(58, 92, "1-chulg‘am", { w: 600 })}${T(58, 110, "tok kiradi", { size: 14, f: SOFT })}${T(302, 92, "2-chulg‘am", { w: 600 })}${T(302, 110, "tok chiqadi", { size: 14, f: SOFT })}
    ${T(180, 22, "temir o‘zak", { w: 600 })}${T(180, 180, "sariq chiziq: magnit oqimi", { size: 14, f: SOFT })}`),
  ratio: () => svg(186, "1100 o‘ramga 220 volt, 60 o‘ramga 12 volt to‘g‘ri keladi", `
    ${T(18, 24, "O‘ramlar soni", { a: "start", size: 14, f: SOFT })}<rect x="18" y="34" width="240" height="20" rx="3" fill="#e08a4f"/><rect x="18" y="60" width="13" height="20" rx="3" fill="#e08a4f"/>${T(268, 50, "1100", { a: "start", w: 600 })}${T(41, 76, "60", { a: "start", w: 600 })}
    ${T(18, 112, "Kuchlanish", { a: "start", size: 14, f: SOFT })}<rect x="18" y="122" width="240" height="20" rx="3" fill="${ACC}"/><rect x="18" y="148" width="13" height="20" rx="3" fill="${ACC}"/>${T(268, 138, "220 V", { a: "start", w: 600 })}${T(41, 164, "12 V", { a: "start", w: 600 })}
    ${T(342, 76, "nisbat bir xil", { a: "end", size: 14, f: SOFT })}`),
  line: () => svg(180, "Elektr stansiyasidan uygacha: kuchaytirish, uzatish, pasaytirish", `
    <path d="M14 118V76l16 10V76l16 10V62h12v56z" fill="${INK}"/><path d="M322 118V88l-8 0 22-20 22 20h-8v30z" transform="translate(-6 0)" fill="${INK}"/><rect x="324" y="98" width="12" height="20" fill="#ffe45c"/>
    <g fill="none" stroke="${ACC}" stroke-width="4"><circle cx="84" cy="98" r="13"/><circle cx="100" cy="98" r="13"/><circle cx="262" cy="98" r="13"/><circle cx="278" cy="98" r="13"/></g>
    ${line("M58 98h12M114 98h134M292 98h18")}
    <g stroke="${INK}" stroke-width="2.500" fill="none"><path d="M148 122l10-62 10 62M142 72h32M146 84h24M196 122l10-62 10 62M190 72h32M194 84h24"/></g>${line("M112 78C124 76 134 76 142 72M174 72c6 5 10 5 16 0M222 72c10 5 20 5 28 7", { w: 2 })}
    ${T(182, 28, "yuqori kuchlanish, kichik tok", { w: 600 })}${T(182, 46, "simda kam issiqlik", { size: 14, f: SOFT })}
    ${T(36, 146, "stansiya", { size: 14 })}${T(92, 164, "oshirish", { size: 14, f: ACC, w: 600 })}${T(270, 164, "pasaytirish", { size: 14, f: ACC, w: 600 })}${T(328, 146, "uy", { size: 14 })}`),
  inside: () => svg(222, "Chip ichi: Flash, protsessor, RAM va oyoqlar", `
    <rect x="12" y="12" width="280" height="198" rx="12" fill="#1d2023" stroke="#4a5056"/>
    <g fill="#ccd2d6">${[40, 74, 108, 142, 176].map((y) => `<rect x="290" y="${y}" width="22" height="9" rx="2"/>`).join("")}</g>
    <rect x="28" y="30" width="104" height="66" rx="8" fill="#2c67c9"/><rect x="28" y="126" width="104" height="66" rx="8" fill="#7544ad"/><rect x="168" y="70" width="104" height="80" rx="8" fill="#ffe45c"/>
    ${T(80, 60, "Flash", { f: "#fff", w: 700, size: 18 })}${T(80, 80, "dastur turadi", { f: "#ffffffd9", size: 13 })}${T(80, 156, "RAM", { f: "#fff", w: 700, size: 18 })}${T(80, 176, "vaqtinchalik", { f: "#ffffffd9", size: 13 })}
    ${T(220, 106, "CPU", { f: "#15181b", w: 700, size: 20 })}${T(220, 126, "bajaradi", { f: "#15181b", size: 13 })}
    <g stroke="#dfe5e8" stroke-width="3" fill="none"><path d="M132 63h20v32h6M132 159h20v-32h6"/></g>${head(167, 95, "r", "#dfe5e8")}${head(167, 127, "r", "#dfe5e8")}${head(133, 159, "l", "#dfe5e8")}
    <path d="M272 110h30" stroke="#dfe5e8" stroke-width="3"/>${T(336, 104, "GPIO", { w: 600, size: 14 })}${T(336, 121, "oyoqlar", { size: 13, f: SOFT })}`),
  setuploop: () => svg(150, "setup bir marta, loop qayta-qayta bajariladi", `
    ${box(18, 46, 116, 58)}${T(76, 72, "setup()", { mono: 1, w: 600 })}${T(76, 92, "1 marta", { size: 14, f: SOFT })}${line("M134 75h42")}${head(188, 75, "r")}
    ${box(190, 46, 130, 58, { s: ACC, sw: 3 })}${T(255, 72, "loop()", { mono: 1, w: 600 })}${T(255, 92, "qayta-qayta", { size: 14, f: SOFT })}
    <path d="M300 46V24H210v12" stroke="${ACC}" stroke-width="3" fill="none" stroke-linejoin="round"/>${head(210, 45, "d", ACC)}${T(76, 130, "yoqilganda", { size: 14, f: SOFT })}${T(255, 130, "quvvat uzilguncha", { size: 14, f: SOFT })}`),
  clock: () => svg(140, "Soat signali: soniyasiga 16 million takt", `
    ${line("M18 76" + Array.from({ length: 8 }, () => "v-40h20v40h20").join(""), { s: ACC, w: 3.5 })}
    ${line("M18 88v10h40v-10", { w: 2 })}${T(38, 118, "1 takt", { size: 14 })}${T(210, 118, "1 soniyada 16 000 000 ta takt", { w: 600 })}`),
  specs: () => {
    const rows = [["Uno R3", 16, 2, "#0f7f8a"], ["STM32F103", 72, 20, "#2c67c9"], ["ESP32", 240, 520, "#c23a12"]];
    let y = 0, s = T(18, 24, "Soat chastotasi, MHz", { a: "start", w: 600 });
    rows.forEach(([n, mhz, , c], i) => { y = 34 + i * 26; s += T(18, y + 15, n, { a: "start", size: 14 }) + `<rect x="104" y="${y}" width="${(mhz / 240) * 196}" height="19" rx="3" fill="${c}"/>` + T(110 + (mhz / 240) * 196, y + 15, mhz, { a: "start", w: 600, size: 14 }); });
    s += T(18, 140, "Operativ xotira (RAM), KB", { a: "start", w: 600 });
    rows.forEach(([n, , kb, c], i) => { y = 150 + i * 26; s += T(18, y + 15, n, { a: "start", size: 14 }) + `<rect x="104" y="${y}" width="${Math.max((kb / 520) * 196, 2)}" height="19" rx="3" fill="${c}"/>` + T(110 + (kb / 520) * 196, y + 15, kb, { a: "start", w: 600, size: 14 }); });
    return svg(238, "Uch platani solishtirish: chastota va xotira", s);
  },
  levels: () => svg(196, "5 voltli signalni 3,3 voltli ESP32 ga kuchlanish bo‘luvchi orqali ulash", `
    ${box(16, 28, 84, 52)}${T(58, 50, "Sensor", { w: 600 })}${T(58, 69, "5 V", { f: "var(--bad)", w: 600 })}${line("M100 54h128", { s: "#c23a12", w: 3.5 })}${no(164, 54)}${box(230, 28, 114, 52)}${T(287, 50, "ESP32", { w: 600 })}${T(287, 69, "3,3 V kutadi", { size: 14, f: SOFT })}
    ${box(16, 122, 84, 52)}${T(58, 144, "Sensor", { w: 600 })}${T(58, 163, "5 V", { f: "var(--bad)", w: 600 })}${line("M100 148h22M206 148h24", { s: "#1f9a52", w: 3.5 })}${box(122, 124, 84, 48, { s: "#1f9a52", sw: 3 })}${T(164, 145, "ikkita", { size: 14 })}${T(164, 162, "rezistor", { size: 14 })}${box(230, 122, 114, 52)}${T(287, 144, "ESP32", { w: 600 })}${T(287, 163, "3,3 V oldi", { size: 14, f: "var(--ok)", w: 600 })}`),
  choose: () => {
    const q = [["Simsiz aloqa kerakmi?", "ha bo‘lsa, ESP32"], ["Detallar necha voltli?", "5 V bo‘lsa, Uno qulay"], ["Xotira yetadimi?", "rasm va ovozga ko‘p kerak"], ["Jamoa qaysi birini biladi?", "tanish plata tezroq"]];
    return svg(222, "Plata tanlash uchun to‘rt savol", line("M36 32v158", { s: LINE, w: 4 }) + q.map(([a, b], i) => { const y = 30 + i * 53; return `<circle cx="36" cy="${y}" r="16" fill="${ACC}"/>${T(36, y + 6, i + 1, { f: BG, w: 700, size: 17 })}${T(66, y - 1, a, { a: "start", w: 600, size: 16 })}${T(66, y + 18, b, { a: "start", size: 14, f: SOFT })}`; }).join(""));
  },
  tea: () => {
    const st = ["Suvni 95 °C ga qizdir", "2 qoshiq choy sol", "500 ml suv quy", "4 daqiqa kut", "Piyolalarga quy"];
    return svg(214, "Odam uchun bitta gap, kompyuter uchun besh qadam", `${box(16, 70, 110, 62, { r: 14 })}<path d="M50 130l-6 18 22-17z" fill="${BG}" stroke="${INK}" stroke-width="2"/><path d="M50 129h18" stroke="${BG}" stroke-width="5"/>${T(71, 97, "“Choy", { w: 600, size: 17 })}${T(71, 118, "damla”", { w: 600, size: 17 })}${line("M134 100h14")}${head(160, 100, "r")}
      ${st.map((t, i) => `<rect x="168" y="${14 + i * 38}" width="180" height="32" rx="7" fill="${BG}"/>${T(182, 35 + i * 38, i + 1, { f: ACC, w: 700 })}${T(196, 35 + i * 38, t, { a: "start", size: 13 })}`).join("")}`);
  },
  order: () => {
    const g = (x, label, path, end) => {
      let c = "";
      for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) c += `<rect x="${x + i * 40}" y="${40 + j * 40}" width="37" height="37" rx="5" fill="${BG}"/>`;
      return `${T(x + 58, 26, label, { size: 14, w: 600 })}${c}${line(path, { s: ACC, w: 4 })}<circle cx="${end[0]}" cy="${end[1]}" r="9" fill="#ffe45c" stroke="${INK}" stroke-width="2.500"/>`;
    };
    return svg(176, "Bir xil buyruqlar boshqa tartibda boshqa joyga olib boradi", `${g(24, "oldinga, o‘ng, oldinga", "M42 138V98H82", [82, 98])}${g(218, "o‘ng, oldinga, oldinga", "M236 138H316", [316, 138])}<circle cx="42" cy="138" r="5" fill="${INK}"/><circle cx="236" cy="138" r="5" fill="${INK}"/>`);
  },
  debug: () => svg(156, "Har qadamda kutilgan va haqiqiy joyni solishtirish", `
    ${line("M40 48h280", { s: LINE, w: 4 })}${[0, 1, 2, 3].map((i) => { const x = 40 + i * 93; return `${i < 2 ? yes(x, 48) : i === 2 ? no(x, 48) : `<circle cx="${x}" cy="48" r="10" fill="${BG}" stroke="${LINE}" stroke-width="3"/>`}${T(x, 24, `${i + 1}-qadam`, { size: 14 })}`; }).join("")}
    ${T(40, 84, "mos", { size: 14, f: "var(--ok)", w: 600 })}${T(133, 84, "mos", { size: 14, f: "var(--ok)", w: 600 })}${T(226, 84, "farq!", { size: 14, f: "var(--bad)", w: 600 })}${line("M226 94v14", { s: "#c23a12" })}${box(116, 110, 220, 34, { s: "#c23a12" })}${T(226, 132, "xato aynan shu yerda", { w: 600 })}`),
  flow: () => svg(262, "Sikl sxemasi: boshlash, shart, ish, qadam", `
    ${box(110, 12, 140, 38)}${T(180, 37, "i = 0", { mono: 1, w: 600 })}${line("M180 50v18")}${head(180, 79, "d")}
    <path d="M180 80l74 36-74 36-74-36z" fill="${BG}" stroke="${ACC}" stroke-width="3"/>${T(180, 122, "i < 10 ?".replace("<", "&lt;"), { mono: 1, w: 600 })}
    ${line("M180 152v20")}${head(180, 183, "d")}${T(196, 170, "ha", { a: "start", w: 600, f: "var(--ok)" })}${box(110, 184, 140, 34)}${T(180, 207, "yoq(i)", { mono: 1, w: 600 })}
    ${line("M110 201H34V116h60")}${head(105, 116, "r")}${T(34, 226, "i = i + 1", { mono: 1, a: "start", size: 14 })}${line("M254 116h36")}${head(301, 116, "r")}${T(272, 106, "yo‘q", { w: 600, f: "var(--bad)" })}${T(326, 121, "tugadi", { w: 600 })}`),
  index: () => svg(122, "10 ta LED 0 dan 9 gacha raqamlangan, 10-raqamli LED yo‘q", `
    ${Array.from({ length: 10 }, (_, n) => `<g transform="translate(${22 + n * 31} 46)"><circle r="11" fill="#ff3b2f"/>${T(0, 36, n, { w: 600 })}</g>`).join("")}<circle cx="336" cy="46" r="11" fill="none" stroke="${SOFT}" stroke-width="2" stroke-dasharray="4 3"/>${T(336, 82, "10", { w: 600, f: "var(--bad)" })}${T(174, 20, "10 ta LED", { size: 14, f: SOFT })}${T(344, 108, "bunday LED yo‘q", { a: "end", size: 14, f: "var(--bad)" })}`),
  forever: () => svg(170, "Cheksiz sikl: i o‘zgarmaydi", `
    <path d="M124 40h112a45 45 0 0 1 0 90H124a45 45 0 0 1 0-90z" fill="none" stroke="${ACC}" stroke-width="4"/>${head(186, 40, "r", ACC)}${head(174, 130, "l", ACC)}
    ${box(20, 64, 92, 42)}${T(66, 91, "i = 0", { mono: 1, w: 600 })}${box(236, 64, 104, 42)}${T(288, 91, "0 &lt; 10? ha", { mono: 1, w: 600, size: 14 })}${T(180, 26, "tekshir", { size: 14, f: SOFT })}${T(180, 154, "i + 0", { mono: 1, size: 14, f: SOFT })}${T(180, 92, "chiqish yo‘q", { w: 600, f: "var(--bad)" })}`),
  thirds: () => svg(210, "Uchdan bir to‘ri: ko‘z yuqori chiziqda, kesishgan nuqtada", `${frame(14, 12, 332, 186, `<g transform="translate(111 74) scale(.860)">${person}</g>`, "f1")}${grid(14, 12, 332, 186)}
    ${[[124.7, 74], [235.3, 74], [124.7, 136], [235.3, 136]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="7" fill="${i ? "none" : "#ffe45c"}" stroke="${i ? "#fff" : "#15181b"}" stroke-width="2.500"/>`).join("")}`),
  lead: () => svg(152, "Chapda to‘g‘ri, o‘ngda noto‘g‘ri kadr", `${frame(12, 12, 162, 92, `<g transform="translate(60 43) scale(.440)">${person}</g>`, "f2")}${frame(186, 12, 162, 92, `<g transform="translate(316 43) scale(.440)">${person}</g>`, "f3")}
    ${line("M100 30h44", { s: "#15181b", w: 3 })}${head(155, 30, "r", "#15181b")}${yes(24, 128)}${T(42, 133, "oldida joy bor", { a: "start", w: 600 })}${no(198, 128)}${T(216, 133, "oldi yopiq", { a: "start", w: 600 })}`),
  phone: () => svg(190, "Telefon kamerasida to‘r yoqilgan", `<rect x="26" y="14" width="308" height="162" rx="22" fill="#15181b" stroke="#4a5056"/><circle cx="42" cy="95" r="4" fill="#4a5056"/>${frame(56, 26, 216, 138, `<g transform="translate(120 72) scale(.640)">${person}</g>`, "f4")}${grid(56, 26, 216, 138)}<circle cx="302" cy="95" r="17" fill="#fff"/><circle cx="302" cy="95" r="12" fill="#ff5148"/><rect x="286" y="30" width="32" height="24" rx="6" fill="#ffe45c"/><path d="M296.500 34v16M307.500 34v16M290 39.500h24M290 45h24" stroke="#15181b" stroke-width="1.600"/>${T(302, 70, "to‘r", { f: "#fff", size: 13 })}`),
  minute: () => {
    const c = ["#b0202c", "#c4323d", "#d6454f", "#7544ad", "#2c67c9", "#0f7f8a", "#1f9a52"];
    let x = 14, t = 0;
    const bar = BLOCKS.map((b, i) => { const w = (b.sec / 60) * 332, r = `<rect x="${x}" y="14" width="${w - 2}" height="30" rx="4" fill="${c[i]}"/>${T(x + w / 2 - 1, 34, i + 1, { f: "#fff", w: 700 })}`; x += w; return r; }).join("");
    const rows = BLOCKS.map((b, i) => { const r = `<circle cx="28" cy="${74 + i * 25}" r="5" fill="${c[i]}"/>${T(44, 79 + i * 25, `${i + 1}. ${b.name}`, { a: "start" })}${T(344, 79 + i * 25, `${t}–${t + b.sec} s`, { a: "end", f: SOFT, size: 14 })}`; t += b.sec; return r; }).join("");
    return svg(246, "60 soniya yetti blokka bo‘lingan", bar + rows);
  },
  clear: () => svg(172, "Noaniq va aniq gap", `${box(16, 14, 328, 54, { r: 14, s: "#c23a12" })}${no(40, 41)}${T(62, 46, "“Innovatsion aqlli ekotizim quramiz”", { a: "start", size: 15 })}
    ${box(16, 86, 328, 72, { r: 14, s: "#1f9a52", sw: 3 })}${yes(40, 122)}${T(62, 116, "“Issiqxona haroratini telefondan", { a: "start", size: 15, w: 600 })}${T(62, 136, "boshqaradigan qurilma yasaymiz”", { a: "start", size: 15, w: 600 })}`),
  market: () => svg(134, "2000 mijoz ko‘paytirilgan 100 dollarga, yiliga 200 000 dollar", `
    ${T(52, 58, "2 000", { size: 30, w: 700, head: 1 })}${T(52, 82, "issiqxona", { size: 14, f: SOFT })}${T(106, 57, "×", { size: 24 })}${T(158, 58, "100 $", { size: 30, w: 700, head: 1 })}${T(158, 82, "yiliga, bittasidan", { size: 14, f: SOFT })}${T(212, 57, "=", { size: 24 })}${T(286, 58, "200 000 $", { size: 30, w: 700, head: 1, f: ACC })}${T(286, 82, "yillik bozor", { size: 14, f: SOFT })}${T(180, 118, "raqamlar misol uchun olingan", { size: 13, f: SOFT })}`),
};

// Dars boshidagi katta rasm, plata rangidagi fonda turadi
const big = (h, body) => `<svg class="art" viewBox="0 0 360 ${h}" aria-hidden="true">${body}</svg>`;
const tr = (d, w = 6) => `<path d="${d}" stroke="var(--trace)" stroke-width="${w}" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`;
const via = (x, y, r = 8) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#dcb44e"/><circle cx="${x}" cy="${y}" r="${r * 0.42}" fill="#0005"/>`;
export const heroArt = {
  led: () => big(190, `${tr("M-20 150H70L108 188M380 60H280L240 100M-20 40H60L90 70")}${via(70, 150)}${via(280, 60)}${via(60, 40)}<g fill="#fff" opacity=".3"><circle cx="172" cy="62" r="11"/><circle cx="192" cy="45" r="15"/><circle cx="177" cy="24" r="12"/></g><g transform="translate(182 122) scale(1.300)">${led({ burnt: true })}</g><g transform="translate(292 138) rotate(-24)"><path d="M-70 0h140" stroke="#ccd2d6" stroke-width="5"/>${resistor([4, 7, 1])}</g>`),
  transformer: () => big(196, `${tr("M-20 60H70L88 78M-20 150H64L88 128M380 60H290L272 78M380 150H296L272 128")}${via(70, 60)}${via(64, 150)}${via(290, 60)}${via(296, 150)}<rect x="104" y="20" width="152" height="156" rx="6" fill="#a4acb1"/><rect x="142" y="58" width="76" height="80" fill="var(--mask)"/><path d="M104 30h152M104 40h152M104 148h152M104 158h152M104 168h152" stroke="#7d868c" stroke-width="1.500"/>${coil(123, 68, 128, 8)}${coil(237, 80, 116, 3)}<path d="M123 39H237V157H123Z" fill="none" stroke="#ffe45c" stroke-width="4" stroke-dasharray="1 13" stroke-linecap="round"/>`),
  chip: () => big(196, `${tr("M-20 40H90L122 72M-20 98H110M-20 156H90L122 126M380 40H270L238 72M380 98H250M380 156H270L238 126M150 -10V40M210 -10V40M150 206V156M210 206V156")}${via(60, 40)}${via(40, 98)}${via(60, 156)}${via(300, 40)}${via(320, 98)}${via(300, 156)}<g transform="translate(180 98) scale(1.550)">${chip(74, "", 7)}</g><g font-family="JetBrains Mono,monospace" font-weight="600" fill="#ffe45c" font-size="15"><text x="136" y="84">loop() {</text><text x="146" y="106">HIGH</text><text x="136" y="128">}</text></g>`),
  boards: () => big(196, `<g transform="translate(10 6) rotate(-7 80 50)"><svg width="176" height="113" viewBox="0 0 112 72">${devBoard.uno.replace(/<\/?svg[^>]*>/g, "")}</svg></g><g transform="translate(176 14) rotate(6 80 50)"><svg width="176" height="113" viewBox="0 0 112 72">${devBoard.esp32.replace(/<\/?svg[^>]*>/g, "")}</svg></g><g transform="translate(92 92) rotate(-2 80 50)"><svg width="176" height="113" viewBox="0 0 112 72">${devBoard.stm32.replace(/<\/?svg[^>]*>/g, "")}</svg></g>`),
  robot: () => big(186, `<g fill="none" stroke="#ffffff38" stroke-width="2">${[0, 1, 2, 3, 4, 5].map((i) => `<path d="M${30 + i * 60} 6v180M0 ${6 + i * 60}h360"/>`).join("")}</g><path d="M60 156V96H180V36H288" stroke="#ffe45c" stroke-width="6" stroke-dasharray="2 13" stroke-linecap="round" fill="none"/><rect x="276" y="12" width="48" height="48" rx="10" fill="#1f9a52"/><path d="M304 18l-14 20h10l-3 16 14-21h-10z" fill="#ffe45c"/><rect x="95" y="131" width="50" height="50" rx="6" fill="#b98a55"/><path d="M95 144h50M120 131v38" stroke="#93683a" stroke-width="3"/><g transform="translate(150 96) rotate(90) scale(1.300)">${robot}</g>`),
  strip: () => big(150, `${tr("M-20 112H380", 8)}${Array.from({ length: 6 }, (_, i) => `<g transform="translate(${36 + i * 58} 70) scale(1.050)">${i < 4 ? `<circle cy="-12" r="34" fill="#ff5a4a" opacity=".3"/>` : ""}${led({ on: i < 4 ? 1 : 0 })}</g>`).join("")}`),
  frame: () => big(196, `<rect x="18" y="4" width="324" height="188" rx="24" fill="#15181b"/>${frame(44, 18, 250, 160, `<g transform="translate(116 71) scale(.740)">${person}</g>`, "h1")}${grid(44, 18, 250, 160)}<circle cx="318" cy="98" r="14" fill="#fff"/><circle cx="318" cy="98" r="10" fill="#ff5148"/><circle cx="127.300" cy="71.300" r="7" fill="none" stroke="#ffe45c" stroke-width="3"/>`),
  pitch: () => big(186, `<circle cx="180" cy="100" r="78" fill="#fff"/><circle cx="180" cy="100" r="62" fill="#15181b"/>${BLOCKS.map((b, i) => { const s = BLOCKS.slice(0, i).reduce((a, x) => a + x.sec, 0) * 6, e = s + b.sec * 6 - 5, p = (d) => [180 + 70 * Math.sin((d * Math.PI) / 180), 100 - 70 * Math.cos((d * Math.PI) / 180)].map((n) => n.toFixed(1)).join(" "); return `<path d="M${p(s)}A70 70 0 0 1 ${p(e)}" stroke="${CODE[i + 1]}" stroke-width="13" fill="none"/>`; }).join("")}<rect x="170" y="4" width="20" height="14" rx="3" fill="#fff"/><text x="180" y="122" text-anchor="middle" font-family="Barlow Semi,sans-serif" font-weight="700" font-size="62" fill="#ffe45c">60</text>`),
};
