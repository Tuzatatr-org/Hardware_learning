// Tranzistor kalit sifatida: kichik baza toki katta motor tokini boshqaradi.
import { sim } from "./kit.js";
import { resistor } from "../art.js";
import { num } from "../ui.js";
import { T, box, line, flow, g, dot, clamp, wave, INK, SOFT, STEEL, RED, GREEN, ORANGE, BG, DARK, PINK } from "../draw.js";

const FULL = 300, GAIN = 100, BANDS = { 100: [1, 0, 1], 220: [2, 2, 1], 1000: [1, 0, 2], 4700: [4, 7, 2], 47000: [4, 7, 3] };
const ib = (s) => (s.on && !s.dead ? 4300 / s.rb : 0);             // mA
const ic = (s) => (s.dead ? 0 : Math.min(FULL, ib(s) * GAIN));      // mA
const heat = (s) => 12 * (1 - ic(s) / FULL) * ic(s) / 1000;         // W
const fmt = (r) => (r < 1000 ? `${r} Ω` : `${num(r / 1000, r % 1000 ? 1 : 0)} kΩ`);

export default sim({
  label: "Oyoq, baza rezistori, tranzistor, motor va himoya diodi", view: [360, 226],
  state: () => ({ on: false, rb: 47000, diode: false, dead: false, a: 0, speed: 0, spark: 0, safe: false, ran: false }),
  controls: [
    { row: [
      { btn: (s) => (s.on ? "Signalni uzish" : "5 V signal berish"), main: 1, lock: (s) => s.dead, on(s) {
        s.on = !s.on;
        if (s.on) { s.safe = false; s.ran = false; return; }
        if (s.speed > 0.6) { if (s.diode) { s.safe = true; s.loop = 0.9; } else { s.spark = 1.6; s.dead = true; s.kicked = true; } }
      } },
      { btn: "Yangi tranzistor", show: (s) => s.dead, on: (s) => { s.dead = false; s.on = false; } },
    ] },
    { id: "rb", label: "Baza rezistori", list: [47000, 4700, 1000, 220, 100], fmt },
    { id: "diode", toggle: "Himoya diodi", lock: (s) => s.dead },
  ],
  live: true,
  tick(s, dt) {
    s.speed += (ic(s) / FULL - s.speed) * Math.min(1, dt * 3);
    s.a += s.speed * dt * 900;
    s.spark = Math.max(0, s.spark - dt);
    s.loop = Math.max(0, (s.loop || 0) - dt);
  },
  draw(s) {
    const b = ib(s), c = ic(s), hot = clamp(heat(s) / 0.8), over = b > 20, x = 214;
    const main = `M330 92V18H${x}V48M${x} 104V140M${x + 0} 176V208H330V130`;
    const body = s.dead ? "#3a3330" : hot > 0.4 ? `rgb(${Math.round(60 + 160 * hot)} 50 40)` : BG;
    return `${line(main, { w: 5, s: STEEL })}${line("M66 158H84M150 158H184", { w: 4, s: STEEL })}
      ${c > 1 ? flow(main, { t: s.t, v: clamp(c / 160, 0.15, 2) }) : ""}${b > 0.05 ? flow("M66 158H184", { t: s.t, v: clamp(b / 6, 0.1, 2), w: 3.5, gap: 12, c: over ? "#ff8a5c" : undefined }) : ""}
      ${s.diode ? `${line(`M${x} 32H276V62M276 90V122H${x}`, { w: 4, s: STEEL })}${s.loop ? flow(`M${x} 122H276V32H${x}`, { t: s.t, v: 2, c: "#46d492" }) : ""}<path d="M264 90h24l-12-24z" fill="${INK}"/>${line("M263 65h26", { w: 4 })}${T(296, 71, "diod", { a: "start", size: 13, f: SOFT })}` : ""}
      ${g(x, 76, `<circle r="30" fill="#8b9399"/><circle r="25" fill="${DARK}"/><g transform="rotate(${(s.a % 360).toFixed(1)})">${[0, 120, 240].map((r) => `<path transform="rotate(${r})" d="M0 0C-9 -8 -8 -20 0 -22C9 -20 5 -8 0 0z" fill="${ORANGE}"/>`).join("")}</g><circle r="4" fill="${STEEL}"/>`)}
      ${T(x - 40, 72, "Motor", { a: "end", w: 600 })}${T(x - 40, 90, `${num(c)} mA`, { a: "end", size: 14, f: SOFT })}
      ${g(330, 111, `<rect x="-17" y="-24" width="34" height="50" rx="5" fill="${DARK}" stroke="#4a5056"/><rect x="-7" y="-30" width="14" height="6" rx="2" fill="${STEEL}"/>${T(0, 7, "12 V", { size: 13, w: 700, f: "#fff" })}`)}
      ${box(10, 138, 58, 40, { f: "#0f7f8a", sw: 0, r: 7 })}${T(39, 155, "Oyoq", { size: 13, f: "#fff" })}${T(39, 171, s.on ? "5 V" : "0 V", { size: 14, w: 700, f: s.on ? "#ffe45c" : "#fff" })}
      ${g(117, 158, `<path d="M-50 0h100" stroke="${STEEL}" stroke-width="6"/>${resistor(BANDS[s.rb])}`, { s: 0.66 })}${T(117, 138, fmt(s.rb), { size: 14, w: 600 })}${T(117, 186, `${num(b, b < 1 ? 2 : 1)} mA`, { size: 14, w: 600, f: over ? "var(--bad)" : SOFT })}
      <circle cx="204" cy="158" r="27" fill="${body}" stroke="${INK}" stroke-width="2.5"/>${line("M184 158h10M194 143v30", { w: 3.5, s: hot > 0.4 || s.dead ? "#fff" : INK })}${line(`M194 152L${x} 140V131M194 164L${x} 176V185`, { w: 3, s: hot > 0.4 || s.dead ? "#fff" : INK })}<path d="M0 0l-9-1 5-8z" transform="translate(211 174) rotate(8)" fill="${hot > 0.4 || s.dead ? "#fff" : INK}"/>
      ${hot > 0.4 && !s.dead ? `<g fill="${SOFT}" opacity=".5">${[0, 1, 2].map((i) => dot(238 + i * 9, 150 - ((s.t * 22 + i * 12) % 34), 4 + i * 1.5, SOFT)).join("")}</g>` : ""}
      ${s.spark > 0 ? g(x, 124, `<g transform="rotate(${Math.round(s.t * 20) * 25})">${Array.from({ length: 8 }, (_, i) => `<path transform="rotate(${i * 45})" d="M0 -10L4 -${26 + (i % 2) * 14}L-4 -${20 + (i % 3) * 6}z" fill="#ffe45c"/>`).join("")}</g><circle r="10" fill="#fff"/>`) + g(x + 56, 132, `${box(-34, -17, 68, 32, { f: PINK, sw: 0, r: 8 })}${T(0, 5, "&gt; 100 V", { size: 13, w: 700, f: "#fff" })}`) : ""}`;
  },
  say(s) {
    const b = ib(s), c = ic(s);
    if (s.dead) return s.spark > 0 ? "<b>Uchqun!</b> G‘altak toki to‘xtashni istamadi va tranzistorni teshdi." : "Tranzistor kuydi. Yangisini qo‘ying va diodni yoqing.";
    if (!s.on) return s.safe ? "Motor xavfsiz to‘xtadi: tok diod orqali aylanib so‘ndi." : "Signal yo‘q, tranzistor yopiq.";
    if (b > 20) return "Motor aylanyapti, lekin oyoqdan 20 mA dan ko‘p tok olinyapti. Chip kuyishi mumkin.";
    if (c < 30) return "Baza toki juda kichik, motor qimirlamayapti.";
    return c < FULL ? "Tranzistor yarim ochiq: motor sekin, tranzistor esa qiziyapti." : "Tranzistor to‘liq ochiq, motor to‘la kuch bilan aylanyapti.";
  },
  goals: [{ ok: (s) => s.on && ic(s) === FULL && ib(s) <= 20 && s.speed > 0.8, hold: 500 }, { ok: (s) => s.kicked, hold: 900 }, { ok: (s) => s.safe && s.diode, hold: 900 }],
});
