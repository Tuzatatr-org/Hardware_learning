// Pitch mashqi: hakamlar savol beradi. To'g'ri javobni tanlaysiz, keyin javobni 30 soniyaga sig'dirasiz, oxirida haqiqiy taymer bilan mashq.
import { sim } from "./kit.js";
import { T, box, g, face, line, clamp, INK, SOFT, BG, LINE, DARK, STEEL, GREEN, RED, ORANGE, BLUE } from "../draw.js";

const ASK = [
  { q: ["Bunaqasi bozorda bor-ku.", "Sizniki nimasi bilan boshqacha?"], a: [
    ["a", "“Raqibimiz yo‘q, biz birinchimiz.”", -1, "Hakam bitta raqibni topsa, ishonch yo‘qoladi. Eski usul ham raqib."],
    ["b", "“Bor, narxi 90 dollar. Biznikisi 25 dollar va quyoshda ishlaydi.”", 1, "Raqibni tan oldingiz va farqni raqam bilan ko‘rsatdingiz."],
    ["c", "“Biznikisi ancha sifatli va zo‘r.”", -0.7, "“Zo‘r” degan so‘zni tekshirib bo‘lmaydi. Raqam kerak."]] },
  { q: ["Qurilma −20 °C sovuqda", "necha soat ishlaydi?"], a: [
    ["a", "“Taxminan 100 soat bo‘lsa kerak.”", -1, "O‘ylab topilgan raqam tekshiriladi. Keyin boshqa gaplaringizga ham ishonishmaydi."],
    ["b", "“Bilmayman.”", -0.4, "Halol, lekin suhbat shu joyda uziladi. Yana bitta qadam kerak."],
    ["c", "“Hali sinamaganmiz. 0 °C da 40 soat ishladi. Juma kuni sovutkichda sinab, natijani yuboramiz.”", 1, "Halol javob, ma’lum raqam va aniq muddat. Hakam sizga ishondi."]] },
];
const BIT = { q: ["Qisqa javob", 5, BLUE], d: ["Dalil, raqam", 10, GREEN], k: ["Keyingi qadam", 7, ORANGE], t: ["Loyiha tarixi", 15, "#8b9399"], x: ["Texnik tafsilot", 14, "#8b9399"], r: ["Uzun rahmat", 9, "#8b9399"] };
const MORE = [["Birinchi mijozingiz", "kim bo‘ladi?"], ["Bitta qurilma sizga", "qanchaga tushadi?"], ["Nega aynan sizning", "jamoangiz?"], ["Pulni birinchi navbatda", "nimaga sarflaysiz?"], ["Qurilma buzilsa,", "kim tuzatadi?"], ["Eng katta xavf", "nimada?"]];
const secs = (s) => Object.keys(BIT).reduce((a, k) => a + (s.off[k] ? 0 : BIT[k][1]), 0);
const core = (s) => !s.off.q && !s.off.d && !s.off.k;

export default sim({
  label: "Uch hakam va savol", view: [360, 172],
  state: () => ({ pick: null, off: {}, m: [0, 0, 0], n: 0, run: false, took: 0 }),
  controls: [
    { cls: "picks", show: (s) => s.stage < 2, html: (s) => ASK[s.stage].a.map(([k, t, v]) => `<button data-k="${k}" class="${s.pick === k ? (v > 0 ? "ok" : "nope") : ""}">${t}</button>`).join(""), tap(s, k) { s.pick = k; } },
    { cls: "blocks", show: (s) => s.stage === 2, html: (s) => Object.entries(BIT).map(([k, [t, d, c]]) => `<button data-k="${k}" style="--c:${c}" class="${s.off[k] ? "cut" : ""}"><b>${t}</b><small>${s.off[k] ? "aytmaymiz" : `${d} soniya`}</small></button>`).join(""), tap(s, k) { s.off[k] = +!s.off[k]; } },
    { btn: (s) => (s.run ? "Javobni tugatdim" : s.took ? "Yana bir savol" : "Savol bering"), main: 1, show: (s) => s.stage > 2, on(s) { if (s.run) s.run = false; else { s.n++; s.took = 0; s.run = true; } } },
  ],
  live: true,
  tick(s, dt) {
    if (s.run) { s.took += dt; if (s.took > 90) s.run = false; }
    const to = s.stage < 2 ? (s.pick ? ASK[s.stage].a.find((x) => x[0] === s.pick)[2] : 0.1) : s.stage === 2 ? clamp((core(s) ? 1 : 0.1) - Math.max(0, secs(s) - 30) / 16, -1, 1) : s.took ? clamp(1 - Math.max(0, s.took - 24) / 10, -1, 1) : 0.3;
    s.m = s.m.map((m, i) => m + (to - m) * Math.min(1, dt * (4 + i)));
  },
  draw(s) {
    const q = s.stage < 2 ? ASK[s.stage].q : s.stage === 2 ? ["Pul bersak,", "uni nimaga sarflaysiz?"] : s.n ? MORE[(s.n * 5) % 6] : ["O‘zingiz ovoz chiqarib", "javob berib ko‘ring"];
    const t = s.stage === 2 ? secs(s) : s.took, late = t > 30, W = 328;
    return `<rect x="30" y="4" width="300" height="56" rx="12" fill="${BG}" stroke="${INK}" stroke-width="2.500"/><path d="M168 59L180 74L192 59" fill="${BG}" stroke="${INK}" stroke-width="2.500" stroke-linejoin="round"/>${q.map((r, i) => T(180, 27 + i * 21, r, { size: 16.500, w: 600 })).join("")}
      ${[70, 180, 290].map((x, i) => g(x, 100, `<path d="M-30 40C-30 26 -16 20 0 20S30 26 30 40z" fill="${["#3b4a5a", "#6b2f3a", "#3b4a5a"][i]}"/>${i === 1 ? "" : `<path d="M-4 22L0 40L4 22z" fill="${RED}"/>`}${face(s.m[i])}${[`<path d="M-20 -6C-22 -25 22 -25 20 -6C12 -15 -12 -15 -20 -6z" fill="#3b2a20"/>`, `<path d="M-22 12C-28 -24 -12 -26 0 -26S28 -24 22 12C20 -4 16 -13 0 -13S-20 -4 -22 12z" fill="#8a4a24"/>`, `<path d="M-20 -6C-22 -22 22 -22 20 -6C14 -12 -14 -12 -20 -6z" fill="#9aa3a9"/><g fill="none" stroke="#15181b" stroke-width="1.800"><circle cx="-7" cy="-4" r="5.500"/><circle cx="7" cy="-4" r="5.500"/></g>`][i]}`, { s: i === 1 ? 1.05 : 0.95 })).join("")}
      <rect x="4" y="136" width="352" height="${s.stage < 2 ? 34 : 10}" rx="5" fill="#8a5a30"/>${s.stage > 1 ? `<rect x="16" y="152" width="${W}" height="14" rx="7" fill="${LINE}"/><rect x="16" y="152" width="${Math.max(8, clamp(t / 60) * W).toFixed(1)}" height="14" rx="7" fill="${late ? RED : GREEN}"/>${line(`M${16 + W / 2} 147V171`, { w: 3, s: INK })}` : ""}`;
  },
  read(s) { return s.stage < 2 ? [`${Math.round(50 + 45 * (s.m[0] + s.m[1] + s.m[2]) / 3)}%`, "hakamlar ishonchi"] : s.stage === 2 ? [`${secs(s)} s`, "javob uzunligi, chegara 30 soniya"] : [`${Math.floor(s.took)} s`, s.run ? "gapiring, vaqt ketyapti" : s.took ? (s.took <= 30 ? "sig‘dingiz" : "chegaradan oshdi") : "chegara 30 soniya"]; },
  say(s) {
    if (s.stage < 2) return s.pick ? ASK[s.stage].a.find((x) => x[0] === s.pick)[3] : "Hakamlar javobingizni kutyapti. Qaysi biri ishonch beradi?";
    if (s.stage === 2) return !core(s) ? "Javob, dalil va keyingi qadam qolishi kerak. Birortasi yo‘q bo‘lsa, savol ochiq qoladi." : secs(s) > 30 ? "Hakam zerikdi. Savolga aloqasi yo‘q bo‘laklarni olib tashlang." : "Javob, dalil, keyingi qadam. Savol yopildi va vaqt ortib qoldi.";
    return s.run ? "Qisqa javob, dalil, keyingi qadam." : s.took ? (s.took <= 30 ? "Yaxshi. Endi boshqa savolda ham shu tartibni sinang." : "Dalildan bittasini qoldirib, qaytadan urinib ko‘ring.") : "Savol chiqadi va taymer yuradi. Ovoz chiqarib javob bering, sherigingiz tinglasin.";
  },
  goals: [
    { ok: (s) => s.stage === 0 && s.pick === "b", hold: 1500 },
    { ok: (s) => s.stage === 1 && s.pick === "c", hold: 1500 },
    { ok: (s) => s.stage === 2 && core(s) && secs(s) <= 30, hold: 1100 },
  ],
  after(s) { s.pick = null; },
});
