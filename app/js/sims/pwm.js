// PWM: to'ldirish va chastota, keyin potensiometrdan o'qib boshqarish.
import { sim } from "./kit.js";
import { led, chip } from "../art.js";
import { num } from "../ui.js";
import { T, line, g, dot, box, clamp, INK, SOFT, STEEL, DARK, YEL, ORANGE } from "../draw.js";

const HZ = [1, 2, 5, 10, 25, 50, 100, 490, 5000];
const duty = (s) => (s.pot ? Math.floor(s.turn / 4) : s.v);
const seen = (s) => { const k = duty(s) / 255; return s.hz >= 50 ? k : (s.t * s.hz) % 1 < k ? 1 : 0; };

export default sim({
  label: "Potensiometr, chip va PWM bilan yonayotgan LED", view: [360, 204],
  state: () => ({ v: 128, hz: 2, pot: false, turn: 300 }),
  controls: [
    { id: "pot", options: [[false, "Qo‘lda"], [true, "Potensiometrdan"]] },
    { id: "v", label: "analogWrite(9, qiymat)", min: 0, max: 255, fmt: (v) => `${v}, ya’ni ${Math.round(v / 2.55)}%`, show: (s) => !s.pot },
    { id: "turn", label: "Buragich, analogRead(A0)", min: 0, max: 1023, fmt: (v) => v, show: (s) => s.pot },
    { id: "hz", label: "Chastota", list: HZ, fmt: (v) => (v >= 1000 ? `${v / 1000} kHz` : `${v} Hz`) },
  ],
  live: true,
  drag(s, k, p) { if (s.pot) { const a = Math.atan2(p.x - 56, 56 - p.y) * (180 / Math.PI); s.turn = Math.round(clamp((a + 135) / 270) * 1023); } },
  grab: (s, p) => (s.pot && Math.hypot(p.x - 56, p.y - 56) < 50 ? "knob" : null), touch: "pan-y",
  draw(s) {
    const k = duty(s) / 255, b = seen(s), a = (s.turn / 1023) * 270 - 135, n = 4, w = 304 / n, y1 = 142, y0 = 184;
    let d = `M40 ${y0}`;
    for (let i = 0; i < n; i++) d += k > 0 ? `V${y1}H${(40 + i * w + w * k).toFixed(1)}${k < 1 ? `V${y0}` : ""}H${40 + (i + 1) * w}` : `H${40 + (i + 1) * w}`;
    const sweep = s.hz < 50 ? 40 + (((s.t * s.hz) % n) / n) * 304 : null;
    return `<g opacity="${s.pot ? 1 : 0.3}">${dot(56, 56, 36, "#8b9399")}${dot(56, 56, 30, DARK)}${g(56, 56, `<path d="M0 -26V-8" stroke="${YEL}" stroke-width="6" stroke-linecap="round"/>`, { r: a })}${line("M92 56H132", { w: 4, s: STEEL })}${T(56, 110, "potensiometr", { size: 13, f: SOFT })}</g>
      ${g(178, 56, chip(68, "", 6))}${T(178, 54, "PWM", { size: 15, w: 700, f: "#fff" })}${T(178, 71, duty(s), { size: 15, w: 600, f: YEL })}${line("M220 56H272V86H300", { w: 4, s: STEEL })}
      ${b > 0.01 ? dot(310, 44, 18 + b * 24, "#ff5a4a", { o: 0.12 + b * 0.35 }) : ""}<g opacity="1">${g(310, 50, led({ on: 0 }), { s: 0.95 })}</g><g opacity="${b.toFixed(2)}">${g(310, 50, led({ on: 1 }), { s: 0.95 })}</g>
      <rect x="0" y="124" width="360" height="80" fill="#10171a"/><path d="M40 ${y1}H344M40 ${y0}H344" stroke="#2a3a3c"/><path d="${d}" fill="none" stroke="#46d492" stroke-width="3.5" stroke-linejoin="round"/>${line(`M40 ${y0 - (y0 - y1) * k}H344`, { s: ORANGE, w: 2, d: "6 5" })}
      ${sweep !== null ? line(`M${sweep.toFixed(1)} 130V192`, { s: "#fff", w: 2 }) : ""}${T(34, y1 + 5, "5 V", { size: 12, a: "end", f: "#a4abb0" })}${T(34, y0 + 4, "0", { size: 12, a: "end", f: "#a4abb0" })}${T(344, 199, `bir davr ${s.hz >= 1000 ? `${num(1000 / s.hz, 1)} ms` : s.hz >= 100 ? `${num(1000 / s.hz)} ms` : `${num(1000 / s.hz)} ms`}`, { size: 12, a: "end", f: "#a4abb0" })}`;
  },
  read: (s) => [`${Math.round(duty(s) / 2.55)}%`, s.hz < 25 ? "LED miltillayapti, ko‘z buni ko‘radi" : s.hz < 50 ? "Tez miltillash ko‘zni charchatadi" : `O‘rtacha ${num((duty(s) / 255) * 5, 1)} V, LED tekis yonyapti`],
  goals: [
    { ok: (s) => s.hz >= 100 && duty(s) > 20, hold: 900 },
    { ok: (s) => s.hz >= 100 && Math.abs(duty(s) - 64) <= 6, hold: 600 },
    { ok: (s) => s.pot && s.turn >= 1000 && s.hz >= 100, hold: 400 },
  ],
});
