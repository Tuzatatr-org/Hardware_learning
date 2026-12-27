// Xatoni topish: uchta kichik dastur, har birida bitta xato. Qatorni bossangiz, monitor shu joydagi qiymatni ko'rsatadi.
import { sim } from "./kit.js";
import { led } from "../art.js";
import { T, box, line, g, dot, no, yes, face, INK, SOFT, DARK, STEEL, YEL, ORANGE, BG } from "../draw.js";

const CASES = [
  {
    want: "ventilyator 30 °C dan issiqda aylansin", now: "18 °C da ham aylanyapti", done: "18 °C da jim turibdi",
    code: ["int t = haroratOqi();", "if (t = 30) {", "  digitalWrite(FAN, HIGH);", "}"], bad: 1, fix: "if (t > 30) {",
    mon: ["t = 18", "t = 30", "FAN: yoniq", ""], hint: ["Harorat to‘g‘ri o‘qildi: 18.", "Bu yerdan keyin t birdan 30 bo‘lib qoldi. Shubhali!", "Buyruq to‘g‘ri, u faqat shartga bo‘ysunadi.", "Bu shunchaki yopuvchi qavs."],
    why: "Bitta = taqqoslamaydi, qiymat yozadi. Taqqoslash uchun > yoki == kerak.",
  },
  {
    want: "LED 5 soniya yonib tursin", now: "bir lahza yonib o‘chyapti", done: "LED 5 soniya yonadi",
    code: ["int soniya = 5;", "digitalWrite(LED, HIGH);", "delay(soniya);", "digitalWrite(LED, LOW);"], bad: 2, fix: "delay(soniya * 1000);",
    mon: ["soniya = 5", "LED: yoniq", "kutdi: 5 ms", "LED: o‘chiq"], hint: ["Bizga 5 soniya kerak, 5 yozilgan. To‘g‘ri.", "LED yondi, demak ulanish joyida.", "5 soniya kutgan edik, atigi 5 ms o‘tdi.", "O‘chirish ham ishlayapti."],
    why: "delay millisekundda o‘lchaydi: 5 soniya 5000 ms bo‘ladi.",
  },
  {
    want: "ekran 2.50 ko‘rsatsin", now: "2.00 chiqyapti", done: "2.50 V, kasri bilan",
    code: ["int son = analogRead(A0);", "float volt = son * 5 / 1023;", "Serial.println(volt);"], bad: 1, fix: "float volt = son*5.0/1023;",
    mon: ["son = 512", "volt = 2.00", "2.00"], hint: ["512 taxminan yarmi, 2,5 V ga mos. To‘g‘ri.", "2.50 kutgan edik, 2.00 chiqdi. Kasr yo‘qolgan.", "Monitor o‘zgaruvchini boricha chiqardi."],
    why: "Butun sonlar bo‘linganda kasr tashlab yuboriladi. 5.0 yozilsa, hisob kasrli bo‘ladi.",
  },
];

const device = (s, i, ok) => {
  if (i === 0) return `<g transform="translate(66 74)"><circle r="42" fill="#8b9399"/><circle r="36" fill="${DARK}"/><g transform="rotate(${ok ? 0 : ((s.t * 400) % 360).toFixed(0)})">${[0, 72, 144, 216, 288].map((r) => `<path transform="rotate(${r})" d="M0 0C-13 -10 -12 -28 1 -32C13 -28 9 -10 0 0z" fill="${ORANGE}"/>`).join("")}</g><circle r="6" fill="${STEEL}"/></g>`;
  if (i === 1) { const on = ok ? (s.t - s.okAt) % 6 < 5 : s.t % 1.6 < 0.06; return `${on ? dot(66, 62, 44, "#ff5a4a", { o: 0.3 }) : ""}${g(66, 76, led({ on: on ? 1 : 0 }), { s: 1.05 })}`; }
  return `<rect x="22" y="28" width="88" height="96" rx="12" fill="#e0a12b"/><rect x="31" y="38" width="70" height="38" rx="5" fill="#cfe0c8"/>${T(94, 66, ok ? "2.50" : "2.00", { size: 24, w: 700, a: "end", mono: 1, f: "#15181b" })}<circle cx="66" cy="100" r="15" fill="${DARK}"/><path d="M66 100l-7 -8" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`;
};

export default sim({
  label: "Qurilma va Serial monitor", view: [360, 134],
  state: () => ({ c: 0, line: null, seen: {}, wrong: null, okAt: 0, fixed: false, tries: 0 }),
  controls: [
    { cls: "code pickline", html(s) { const c = CASES[s.c]; return c.code.map((l, i) => `<button data-k="${i}" class="${s.fixed && i === c.bad ? "fixed" : s.wrong === i ? "nope" : s.line === i ? "on" : ""}"><i>${i + 1}</i>${(s.fixed && i === c.bad ? c.fix : l).replace(/&/g, "&amp;").replace(/</g, "&lt;")}</button>`).join(""); },
      tap: (s, k) => { if (s.fixed) return; s.line = +k; s.seen[k] = 1; s.wrong = null; } },
    { btn: "Xato shu qatorda", main: 1, show: (s) => !s.fixed, lock: (s) => s.line === null, on(s) { s.tries++; if (s.line === CASES[s.c].bad) { s.fixed = true; s.okAt = s.t; } else s.wrong = s.line; } },
    { btn: "Keyingi dastur", main: 1, show: (s) => s.fixed && s.c < 2, on(s) { s.c++; s.line = s.wrong = null; s.seen = {}; s.fixed = false; } },
  ],
  live: true,
  draw(s) {
    const c = CASES[s.c], seen = Object.keys(s.seen).map(Number).sort((a, b) => a - b).filter((i) => c.mon[i]).slice(-4);
    return `${device(s, s.c, s.fixed)}<rect x="138" y="8" width="214" height="118" rx="10" fill="#10171a"/>${T(150, 28, "Serial monitor", { size: 13, a: "start", f: "#8b9399" })}
      ${s.fixed ? `${yes(166, 62, 1.1)}${T(184, 68, "ishladi", { size: 19, w: 700, a: "start", f: "#8fe0b4" })}${T(150, 100, c.done, { size: 15, a: "start", f: "#dfe5e8" })}` : seen.length ? seen.map((i, k) => T(150, 52 + k * 21, `${i + 1}: ${c.mon[i]}`, { size: 15, a: "start", mono: 1, f: i === s.line ? YEL : "#dfe5e8" })).join("") : T(150, 58, "qatorni bosing…", { size: 15, a: "start", mono: 1, f: "#8b9399" })}`;
  },
  say(s) {
    const c = CASES[s.c];
    if (s.fixed) return `<b>Topildi.</b> ${c.why.replace(/>/g, "&gt;")}`;
    if (s.wrong !== null) return "Bu qator aytilganini qilyapti. Qiymat qayerda birinchi marta noto‘g‘ri chiqqan?";
    return s.line === null ? `Kerak: ${c.want}. Hozir esa ${c.now}.` : c.hint[s.line] || "Bu yerda qiymat yo‘q.";
  },
  goals: [
    { ok: (s) => s.c === 0 && s.fixed, hold: 500 },
    { ok: (s) => s.c === 1 && s.fixed, hold: 500 },
    { ok: (s) => s.c === 2 && s.fixed, hold: 500 },
  ],
});
