// O'zgaruvchi: qiymatni turli xil "quti"ga solish va qo'shish.
import { sim } from "./kit.js";
import { T, box, line, g, dot, no, head, clamp, ease, INK, SOFT, BG, FILL, ACC, YEL, GREEN, BLUE, ORANGE } from "../draw.js";

const COL = { byte: "#1f9a52", int: "#2f78d8", float: "#c9650f", String: "#7c40b2" }, SIZE = { byte: 1, int: 2, float: 4, String: 3 };
const VALS = { a: ["25", 25], b: ["25.7", 25.7], c: ["300", 300], d: ["\"25\"", "25"] };
const store = (t, v) => (typeof v === "string" ? (t === "String" ? v : null) : t === "String" ? (Number.isInteger(v) ? String(v) : v.toFixed(2)) : t === "float" ? v : t === "byte" ? Math.trunc(v) % 256 : Math.trunc(v));
const show = (t, x) => (t === "String" ? `"${x}"` : t === "float" ? x.toFixed(2) : String(x));
const plus = (t, x) => (t === "String" ? `${x}5` : x + 5);
const put = (s) => { s.p = 0; s.sum = null; };

export default sim({
  label: "Qiymat, quti va x + 5 natijasi", view: [360, 206],
  state: () => ({ type: "int", val: "a", p: 1, sum: null, q: 0 }),
  controls: [
    { cls: "ctl", html: (s) => `<span class="lab">Nima solamiz?</span><div class="pool">${Object.entries(VALS).map(([k, [t]]) => `<button data-k="${k}" class="${s.val === k ? "on" : ""}"><code>${t}</code></button>`).join("")}</div>`, tap: (s, k) => { s.val = k; put(s); } },
    { id: "type", label: "Quti turi", options: [["byte", "byte"], ["int", "int"], ["float", "float"], ["String", "String"]], on: put },
    { btn: "x + 5 ni hisoblash", main: 1, on: (s) => { s.sum = plus(s.type, store(s.type, VALS[s.val][1])); s.q = 0; }, lock: (s) => s.p < 1 || store(s.type, VALS[s.val][1]) === null },
  ],
  tick(s, dt) { if (s.p < 1) { s.p = Math.min(1, s.p + dt / 0.8); return true; } if (s.sum !== null && s.q < 1) { s.q = Math.min(1, s.q + dt / 0.4); return true; } },
  draw(s) {
    const [txt, v] = VALS[s.val], got = store(s.type, v), bad = got === null, c = COL[s.type], in_ = s.p >= 0.62, drop = ease(s.p / 0.62), by = bad ? 74 - 10 * Math.abs(Math.sin(s.p * 9)) * (1 - s.p) : 56 + drop * 62, n = SIZE[s.type];
    const code = `${s.type} x = ${s.type === "String" && typeof v === "number" ? `String(${txt})` : txt};`;
    return `<rect width="360" height="36" fill="#15181b"/>${T(16, 24, code, { size: 16, a: "start", mono: 1, f: "#dfe5e8" })}
      <path d="M36 98V168a8 8 0 0 0 8 8H156a8 8 0 0 0 8 -8V98" fill="${c}" opacity=".25"/>
      ${in_ && !bad ? "" : g(100, by, `<rect x="-38" y="-16" width="76" height="32" rx="8" fill="${typeof v === "string" ? "#7c40b2" : YEL}" stroke="${INK}" stroke-width="2"/>${T(0, 6, txt, { size: 17, w: 700, mono: 1, f: typeof v === "string" ? "#fff" : "#15181b" })}`)}
      <path d="M32 112H168V168a8 8 0 0 1 -8 8H40a8 8 0 0 1 -8 -8z" fill="${c}"/><path d="M36 112V98M164 112V98" stroke="${c}" stroke-width="5"/>
      ${T(100, 151, in_ && !bad ? show(s.type, got) : bad ? "bo‘sh" : "", { size: bad ? 17 : 27, w: 700, mono: !bad, f: "#fff", o: bad ? 0.75 : 1 })}
      ${T(32, 197, `${s.type} x`, { size: 14, w: 600, a: "start", mono: 1 })}${Array.from({ length: n }, (_, i) => `<rect x="${168 - (i + 1) * 15}" y="185" width="12" height="13" rx="2.500" fill="${c}"/>`).join("")}${T(174, 197, s.type === "String" ? "matn uzunligicha" : `${n} bayt`, { size: 13, a: "start", f: SOFT })}
      ${bad && s.p > 0.3 ? no(158, 70, 1.2) : ""}
      ${line("M172 142H196", { w: 3.5 })}${head(204, 142, "r")}<rect x="206" y="104" width="146" height="72" rx="10" fill="${BG}" stroke="${INK}" stroke-width="2.500"/>${T(279, 126, "x + 5", { size: 15, w: 600, mono: 1, f: SOFT })}${s.sum !== null ? g(279, 160, T(0, 0, s.type === "String" ? `"${s.sum}"` : s.type === "float" ? s.sum.toFixed(2) : s.sum, { size: 28, w: 700, mono: 1, f: ACC }), { s: 0.6 + 0.4 * ease(s.q) }) : T(279, 160, "?", { size: 26, w: 700, f: SOFT })}`;
  },
  say(s) {
    const [, v] = VALS[s.val], got = store(s.type, v);
    if (got === null) return "<b>Xato.</b> Bu matn. Son qutisiga matnni to‘g‘ridan-to‘g‘ri solib bo‘lmaydi.";
    if (s.sum !== null) return s.type === "String" ? "Matnga qo‘shish ulash degani: 25 ning yoniga 5 yozildi." : s.type === "byte" && s.val === "c" ? "Hisob to‘g‘ri, lekin qutidagi sonning o‘zi buzilgan edi." : "Sonlar odatdagidek qo‘shildi.";
    if (s.type === "byte" && s.val === "c") return "byte 0 dan 255 gacha sig‘diradi. 300 aylanib o‘tib, 44 bo‘lib qoldi.";
    if (s.val === "b" && (s.type === "int" || s.type === "byte")) return `${s.type} faqat butun sonni saqlaydi. Kasr qismi yo‘qoldi.`;
    return s.type === "String" ? "Qo‘shtirnoq ichida ikkita belgi turibdi: 2 va 5. Bu son emas." : "Qiymat qutiga to‘g‘ri tushdi.";
  },
  goals: [
    { ok: (s) => s.type === "int" && s.val === "b" && s.p >= 1, hold: 900 },
    { ok: (s) => s.type === "byte" && s.val === "c" && s.p >= 1, hold: 900 },
    { ok: (s) => s.sum === "255", hold: 700 },
  ],
});
