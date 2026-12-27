// Batareya necha soatga yetadi: sig'im, o'rtacha tok va uyqu rejimi.
import { sim } from "./kit.js";
import { chip } from "../art.js";
import { num } from "../ui.js";
import { T, box, line, flow, g, dot, clamp, waves, INK, SOFT, STEEL, DARK, YEL, ACC, GREEN, ORANGE, RED, BG, LINE } from "../draw.js";

const ACTIVE = 120, WAKE = 5, USE = 0.8;
const GAPS = [0, 60, 300, 900, 3600];
const sleepy = (s) => (s.lean ? 0.05 : 6.5);
export const average = (s) => (s.gap ? (ACTIVE * WAKE + sleepy(s) * (s.gap - WAKE)) / s.gap : ACTIVE);
export const hours = (s) => (s.cap * USE) / average(s);
const span = (h) => (h < 48 ? `${num(h, h < 10 ? 1 : 0)} soat` : `${num(h / 24)} kun`);

export default sim({
  label: "Batareya, chip va uyg‘onish jadvali", view: [360, 212],
  state: () => ({ cap: 1000, gap: 0, lean: false, p: 0 }),
  controls: [
    { id: "cap", label: "Batareya sig‘imi", list: [500, 1000, 2000, 3000, 5000], fmt: (v) => `${num(v)} mAh` },
    { id: "gap", label: "Chip qachon uyg‘onadi", list: GAPS, fmt: (v) => (v ? `har ${v / 60} daqiqada` : "hech uxlamaydi") },
    { id: "lean", toggle: "Platadagi ortiqcha LED va regulyatorni olib tashlash" },
  ],
  live: true,
  tick: (s, dt) => { s.p = (s.p + dt / 3.2) % 1; },
  draw(s) {
    const k = Math.log10(s.cap / 500) / 1, w = 62 + k * 40, awake = !s.gap || s.p < 0.24, now = awake ? ACTIVE : sleepy(s), level = 1 - ((s.t / clamp(hours(s) / 6, 1.2, 40)) % 1);
    const col = level > 0.5 ? GREEN : level > 0.2 ? ORANGE : RED, bar = (v) => (v / ACTIVE) * 44, base = 200, left = 26, W = 320;
    let d = `M${left} ${base - (s.gap ? bar(ACTIVE) : bar(ACTIVE))}`;
    if (!s.gap) d = `M${left} ${base - 44}H${left + W}`;
    else for (let i = 0; i < 4; i++) { const x = left + (i * W) / 4, a = (W / 4) * 0.24; d += `${i ? `V${base - 44}` : ""}H${x + a}V${base - Math.max(1.5, bar(sleepy(s)))}H${x + W / 4}`; }
    const area = `${d}V${base}H${left}z`, px = s.gap ? left + (W / 4) * (Math.floor(s.t / 3.2) % 4 + s.p) : left + ((s.t * 40) % W);
    return `<rect x="${24}" y="${32}" width="${w}" height="76" rx="9" fill="${DARK}" stroke="#4a5056"/><rect x="${24 + w}" y="56" width="8" height="28" rx="3" fill="${STEEL}"/><rect x="30" y="38" width="${(w - 12) * level}" height="64" rx="5" fill="${col}"/>${T(24 + w / 2, 66, num(s.cap), { size: 18, w: 700, f: "#fff" })}${T(24 + w / 2, 84, "mAh", { size: 14, w: 600, f: "#fff" })}
      ${line(`M${32 + w} 70H222`, { w: 5, s: STEEL })}${flow(`M${32 + w} 70H222`, { t: s.t, v: awake ? 1.6 : 0.16 })}${T((254 + w) / 2, 54, `${num(now, now < 1 ? 2 : now < 10 ? 1 : 0)} mA`, { w: 600 })}
      ${awake ? "" : `<g opacity="${0.5 + 0.5 * Math.sin(s.t * 3)}">${T(300, 38, "z", { size: 17, w: 700, f: SOFT })}${T(312, 26, "z", { size: 21, w: 700, f: SOFT })}</g>`}${g(262, 72, chip(56, "", 6))}${T(262, 77, awake ? "ishlayapti" : "uxlayapti", { size: 11, w: 600, f: awake ? YEL : "#a4abb0" })}${awake ? g(262, 30, waves(ACC, { t: s.t }), { s: 0.8 }) : ""}
      ${s.lean ? "" : `${dot(322, 72, 6, "#ff5148")}${dot(322, 72, 12, "#ff5148", { o: 0.3 })}${T(322, 100, "LED", { size: 13, f: SOFT })}`}
      ${T(left, 142, "Tok vaqt bo‘yicha", { a: "start", size: 14, f: SOFT })}${T(346, 142, `o‘rtacha ${num(average(s), average(s) < 10 ? 2 : 0)} mA`, { a: "end", size: 14, w: 600 })}
      <path d="${area}" fill="${ACC}" opacity=".28"/>${line(d, { s: ACC, w: 3 })}${line(`M${left} ${base}H346`, { w: 2, s: SOFT })}${line(`M${px.toFixed(1)} 152V${base}`, { w: 2, s: INK })}`;
  },
  read: (s) => [span(hours(s)), `${num(s.cap)} mAh × 0,8 / ${num(average(s), average(s) < 10 ? 2 : 0)} mA`],
  goals: [(s) => !s.gap && hours(s) > 24, (s) => s.cap === 1000 && hours(s) > 72, (s) => s.cap === 1000 && hours(s) > 720],
});
