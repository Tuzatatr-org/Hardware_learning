// I2C shinasi: manzil bo'yicha chaqirish va ikki bir xil manzil to'qnashuvi.
import { sim } from "./kit.js";
import { T, box, line, g, dot, yes, no, clamp, ease, INK, SOFT, STEEL, DARK, YEL, ACC, BG, GREEN, RED, ORANGE } from "../draw.js";

const HX = (n) => `0x${n.toString(16).toUpperCase()}`;
const DEV = (s) => [
  { x: 132, name: "OLED", a: 0x3c, say: "ekran tayyor", c: "#2f78d8" },
  { x: 214, name: "BME280", a: 0x76, say: "24,5 °C", c: "#7c40b2" },
  ...(s.two ? [{ x: 300, name: "BME280", a: s.alt ? 0x77 : 0x76, say: "19,2 °C", c: "#7c40b2" }] : []),
];

export default sim({
  label: "ESP32 va I2C shinasidagi qurilmalar", view: [360, 214],
  state: () => ({ two: false, alt: false, call: null, p: 9, done: null }),
  controls: [
    { cls: "ctl", html: (s) => `<span class="lab">Qaysi manzilni chaqiramiz?</span><div class="pool">${[0x3c, 0x68, 0x76, 0x77].map((a) => `<button data-k="${a}" class="${s.call === a && s.p < 2.4 ? "on" : ""}">${HX(a)}</button>`).join("")}</div>`,
      tap: (s, k) => { s.call = +k; s.p = 0; s.done = null; } },
    { id: "two", toggle: "Ikkinchi BME280 sensorni ulash", on: (s) => { s.p = 9; s.done = null; if (!s.two) s.alt = false; } },
    { id: "alt", toggle: "Uning SDO oyog‘ini 3,3 V ga ulash", show: (s) => s.two, on: (s) => { s.p = 9; s.done = null; } },
  ],
  live: (s) => s.p < 2.6,
  tick(s, dt) {
    if (s.call === null || s.p > 2.6) return;
    s.p += dt;
    if (s.p >= 2.3 && !s.done) s.done = { a: s.call, n: DEV(s).filter((d) => d.a === s.call).length };
  },
  draw(s) {
    const D = DEV(s), hit = D.filter((d) => d.a === s.call), out = clamp(s.p / 1), back = clamp((s.p - 1.3) / 1), SDA = 156, SCL = 182, x0 = 66, x1 = 340;
    const going = s.p < 1, ask = s.p >= 1 && s.p < 1.3, reply = s.p >= 1.3 && s.p < 2.3, show = s.done && s.p >= 2.3;
    const pulse = (x) => Array.from({ length: 16 }, (_, i) => `${i ? "" : `M${x} ${SCL}`}v-9h8v9h8`).join("");
    return `${line(`M${x0} ${SDA}H${x1}`, { w: 5, s: s.p < 2.3 ? ORANGE : STEEL })}${line(`M${x0} ${SCL}H${x1}`, { w: 5, s: STEEL })}${s.p < 2.3 ? line(pulse(72 + ((s.p * 60) % 16)), { w: 2, s: ACC }) : ""}
      ${T(x1 + 4, SDA - 8, "SDA", { size: 13, w: 600, a: "end" })}${T(x1 + 4, SCL + 18, "SCL", { size: 13, w: 600, a: "end" })}
      <rect x="8" y="106" width="58" height="90" rx="8" fill="${DARK}" stroke="#4a5056"/><rect x="15" y="113" width="44" height="26" rx="3" fill="#c7cdd1"/>${T(37, 162, "ESP32", { size: 14, w: 700, f: "#fff" })}${T(37, 180, "boshliq", { size: 12, f: "#cfd4d8" })}
      ${D.map((d) => { const match = d.a === s.call && s.p < 3, wake = match && s.p >= 1, off = s.p >= 1 && s.p < 2.3 && !match; return `${line(`M${d.x - 10} 92V${SDA}M${d.x + 10} 92V${SCL}`, { w: 3.5, s: STEEL })}${dot(d.x - 10, SDA, 4.5, INK)}${dot(d.x + 10, SCL, 4.5, INK)}
        <g opacity="${off ? 0.4 : 1}"><rect x="${d.x - 37}" y="38" width="74" height="56" rx="8" fill="${d.c}" stroke="${wake ? YEL : "none"}" stroke-width="4"/>${T(d.x, 60, d.name, { size: 14, w: 700, f: "#fff" })}${T(d.x, 81, HX(d.a), { size: 15, w: 600, mono: 1, f: "#ffe45c" })}</g>
        ${ask || reply ? (match ? "" : T(d.x, 26, "men emas", { size: 13, f: SOFT })) : ""}${show && match ? `${box(d.x - 41, 4, 82, 27, { sw: 2.5, s: hit.length > 1 ? "var(--bad)" : "var(--ok)", r: 8 })}${T(d.x, 23, hit.length > 1 ? "xato" : d.say, { size: 14, w: 700, f: hit.length > 1 ? "var(--bad)" : "var(--ok)" })}` : ""}`; }).join("")}
      ${going ? g(x0 + ease(out) * (x1 - x0 - 20), SDA, `<rect x="-27" y="-13" width="54" height="26" rx="7" fill="${YEL}" stroke="#15181b" stroke-width="2"/>${T(0, 5, HX(s.call), { size: 14, w: 700, mono: 1, f: "#15181b" })}`) : ""}
      ${reply ? hit.map((d, i) => g(d.x - 10 - ease(back) * (d.x - 10 - x0 - 24), SDA - (hit.length > 1 ? (i ? 7 : -7) : 0), `<rect x="-24" y="-12" width="48" height="24" rx="7" fill="${hit.length > 1 ? "#ff8f7a" : "#8fe0b4"}" stroke="#15181b" stroke-width="2"/>${T(0, 5, "javob", { size: 13, w: 700, f: "#15181b" })}`)).join("") : ""}
      ${reply && hit.length > 1 && back > 0.3 && back < 0.9 ? no(150, SDA - 26, 1.1) : ""}`;
  },
  say(s) {
    if (s.p < 1) return `ESP32 hammaga eshittirib so‘radi: ${HX(s.call)} kim?`;
    if (s.p < 2.3) { const n = DEV(s).filter((d) => d.a === s.call).length; return n === 1 ? "Manzili mos kelgan qurilma javob beryapti, qolganlari jim." : n ? "Ikkalasi birdan gapiryapti." : "Hech kim javob bermayapti."; }
    if (!s.done) return s.two ? (s.alt ? "Ikkinchi sensorning manzili 0x77 bo‘ldi." : "Ikkala sensorning manzili bir xil: 0x76.") : "Hamma qurilma bir xil ikki simga ulangan. Manzilni tanlang.";
    return s.done.n === 1 ? "<b>Javob keldi.</b> Bitta savol, bitta javob." : s.done.n ? "<b>To‘qnashuv.</b> Javoblar aralashib ketdi, natijaga ishonib bo‘lmaydi." : `${HX(s.done.a)} manzilli qurilma shinada yo‘q.`;
  },
  goals: [
    { ok: (s) => s.done?.a === 0x76 && s.done.n === 1, hold: 500 },
    { ok: (s) => s.done?.a === 0x76 && s.done.n === 2, hold: 700 },
    { ok: (s) => s.two && s.alt && s.done?.a === 0x77 && s.done.n === 1, hold: 500 },
  ],
});
