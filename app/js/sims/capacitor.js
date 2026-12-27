// Kondensator to'lishi va bo'shashi. Uchta qism: manba (330 Ω orqali), kondensator, LED shoxi.
import { sim } from "./kit.js";
import { led, resistor } from "../art.js";
import { num } from "../ui.js";
import { T, box, line, flow, g, dot, plates, clamp, battery, INK, SOFT, STEEL, RED, YEL, ORANGE } from "../draw.js";

const RS = 330, VS = 5, VL = 1.8, SPAN = 9;
const amps = (s) => Math.max(0, s.v - VL) / s.r;          // LED toki, A
const lit = (s) => amps(s) > 0.00015;
const fmtC = (c) => `${c} µF`;

export default sim({
  label: "Batareya, kalit, kondensator va LED sxemasi", view: [360, 232],
  state: () => ({ on: false, c: 220, r: 1000, v: 0, hold: 0, last: 0, log: [] }),
  controls: [
    { btn: (s) => (s.on ? "Quvvatni uzish" : "Quvvatni yoqish"), main: 1, on: (s) => { s.on = !s.on; if (!s.on) { s.hold = 0; s.held = lit(s); } } },
    { id: "c", label: "Kondensator sig‘imi", list: [100, 220, 470, 1000, 2200, 4700], fmt: fmtC },
    { id: "r", label: "LED rezistori", list: [470, 1000, 2200, 4700], fmt: (r) => (r < 1000 ? `${r} Ω` : `${num(r / 1000, r % 1000 ? 1 : 0)} kΩ`) },
  ],
  live: true,
  tick(s, dt) {
    const n = 8, h = dt / n;
    for (let i = 0; i < n; i++) s.v += (((s.on ? (VS - s.v) / RS : 0) - amps(s)) / (s.c * 1e-6)) * h;
    s.v = clamp(s.v, 0, VS);
    if (!s.on && s.held) { if (lit(s)) s.hold += dt; else { s.last = s.hold; s.held = false; } }
    if (!s.log.length || s.t - s.log[s.log.length - 1][0] > 0.05) s.log.push([s.t, s.v]);
    while (s.log.length && s.t - s.log[0][0] > SPAN) s.log.shift();
  },
  draw(s) {
    const i = amps(s) * 1000, glow = clamp(i / 3.2), top = "M70 40H116M160 40H330", gx = (t) => 344 - ((s.t - t) / SPAN) * 306, gy = (v) => 220 - (v / 5) * 66;
    const curve = s.log.map(([t, v], k) => `${k ? "L" : "M"}${gx(t).toFixed(1)} ${gy(v).toFixed(1)}`).join("");
    const inflow = s.on ? (VS - s.v) / RS * 1000 : 0, cap = inflow - i;
    return `${line("M30 78V40H112M156 40H286V52M30 98V134H286V112M214 40V78M214 94V134", { w: 5, s: STEEL })}
      ${s.on ? flow("M30 78V40H214", { t: s.t, v: clamp(inflow / 5, 0.05, 2.5) }) : ""}${Math.abs(cap) > 0.05 ? flow("M214 40V78", { t: s.t, v: clamp(cap / 5, -2.5, 2.5) }) : ""}${i > 0.1 ? flow("M214 40H286V52M286 112V134H214", { t: s.t, v: clamp(i / 3, 0.1, 2) }) : ""}
      ${line(s.on ? "M112 40H156" : "M112 40L150 20", { w: 6, s: INK })}${dot(112, 40, 5)}${dot(156, 40, 5)}
      <g transform="translate(30 88) rotate(-90) scale(.72)">${battery("5 V")}</g>
      ${g(214, 86, plates(s.v / 4.3), { s: 0.9 })}${T(180, 91, fmtC(s.c), { a: "end", w: 600 })}
      ${i > 0.1 ? dot(286, 66, 20 + glow * 26, "#ff5a4a", { o: glow * 0.45 }) : ""}${g(286, 74, led({ on: clamp(i / 2, 0, 1) }), { s: 0.78 })}
      ${T(334, 78, i > 0.1 ? `${num(i, 1)} mA` : "0 mA", { size: 13, w: 600, f: SOFT })}
      <rect x="0" y="146" width="360" height="86" fill="#10171a"/><path d="M38 ${gy(5)}H346M38 ${gy(0)}H346" stroke="#2a3a3c"/><path d="M38 ${gy(VL)}H346" stroke="${ORANGE}" stroke-width="1.5" stroke-dasharray="4 5"/>
      ${T(32, gy(5) + 5, "5 V", { size: 13, a: "end", f: "#a4abb0" })}${T(32, gy(0) + 4, "0", { size: 13, a: "end", f: "#a4abb0" })}${T(44, gy(VL) + 15, "shu chiziqdan pastda LED o‘chadi", { size: 13, a: "start", f: "#f2a35c" })}
      <path d="${curve}" fill="none" stroke="#46d492" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/>${dot(344, gy(s.v), 5, "#fff")}`;
  },
  read: (s) => [`${num(s.v, 1)} V`, s.on ? (s.v > 3.2 ? "Kondensator to‘ldi, LED yonyapti" : "Kondensator to‘lyapti") : s.held ? `LED hali yonyapti: ${num(s.hold, 1)}\u00a0s` : s.last ? `LED ${num(s.last, 1)} soniya yonib turdi` : "Kondensator bo‘sh"],
  goals: [(s) => s.on && s.v > 3.4 * Math.min(1, (s.r / (s.r + RS)) * 1.25), (s) => !s.on && s.last > 0, (s) => !s.on && (s.last >= 3 || s.hold >= 3)],
  after: (s, i) => { if (i === 1) s.last = 0; },
});
