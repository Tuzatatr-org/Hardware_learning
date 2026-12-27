// Rang halqalari, ketma-ket va parallel ulash.
import { sim } from "./kit.js";
import { resistor, CODE, CODE_NAMES } from "../art.js";
import { icon, num } from "../ui.js";
import { T, box, line, flow, g, INK, SOFT, STEEL, DARK, YEL, RED } from "../draw.js";

const LIST = [100, 150, 220, 330, 470, 680, 1000];
const BANDS = { 100: [1, 0, 1], 150: [1, 5, 1], 220: [2, 2, 1], 330: [3, 3, 1], 470: [4, 7, 1], 680: [6, 8, 1], 1000: [1, 0, 2] };
const value = (b) => (b[0] * 10 + b[1]) * 10 ** b[2];
export const ohms = (v) => (v >= 1e6 ? `${num(v / 1e6, v % 1e6 ? 1 : 0)} MΩ` : v >= 1000 ? `${num(v / 1000, v % 1000 ? 1 : 0)} kΩ` : `${num(v, v % 1 ? 0 : 0)} Ω`);
const total = (s) => (s.mode === "ser" ? s.r1 + s.r2 : 1 / (1 / s.r1 + 1 / s.r2));

const meter = (t) => `${box(110, 146, 140, 54, { f: DARK, s: "#4a5056", r: 10 })}${box(122, 156, 116, 34, { f: "#cfe0c8", sw: 0, r: 5 })}${T(180, 181, t, { size: 23, w: 600, mono: 1, f: "#15181b" })}`;
const part = (x, y, r) => g(x, y, `<path d="M-50 0h100" stroke="${STEEL}" stroke-width="5"/>${resistor(BANDS[r])}`);

export default sim({
  label: "Rezistor halqalari va ikki rezistorni ulash", view: [360, 208],
  state: () => ({ mode: "band", b: [1, 0, 1], r1: 100, r2: 100 }),
  controls: [
    { id: "mode", options: [["band", "Halqalar"], ["ser", "Ketma-ket"], ["par", "Parallel"]] },
    { show: (s) => s.mode === "band", cls: "tri", html: (s) => ["1-raqam", "2-raqam", "Nollar soni"].map((n, i) => `<div><span class="lab">${n}</span><div class="stepper"><button data-k="${i}-" aria-label="${n}, kamaytirish">${icon.minus}</button><b style="display:grid;place-items:center"><i style="display:block;width:24px;height:26px;border-radius:6px;background:${CODE[s.b[i]]};box-shadow:0 0 0 1px #8c949966" title="${CODE_NAMES[s.b[i]]}"></i></b><button data-k="${i}+" aria-label="${n}, oshirish">${icon.plus}</button></div></div>`).join(""),
      tap: (s, k) => { const i = +k[0], top = i === 2 ? 5 : 9; s.b[i] = (s.b[i] + (k[1] === "+" ? 1 : top) ) % (top + 1); } },
    { id: "r1", label: "R1", list: LIST, fmt: ohms, show: (s) => s.mode !== "band" },
    { id: "r2", label: "R2", list: LIST, fmt: ohms, show: (s) => s.mode !== "band" },
  ],
  tap: (s, k) => { const i = +k; s.b[i] = (s.b[i] + 1) % (i === 2 ? 6 : 10); },
  live: (s) => s.mode !== "band",
  draw(s) {
    if (s.mode === "band") {
      const xs = [105, 141, 177];
      return `${g(180, 74, `<path d="M-62 0h124" stroke="${STEEL}" stroke-width="5"/>${resistor(s.b)}`, { s: 2.85 })}
        ${xs.map((x, i) => `<rect x="${x - 8}" y="18" width="36" height="112" fill="transparent" data-k="${i}" style="cursor:pointer"/>${line(`M${x + 10} 134v14`, { w: 2, s: SOFT })}${T(x + 10, 168, i === 2 ? `×${ohms(10 ** s.b[2]).replace(" Ω", "")}` : s.b[i], { size: 21, w: 700, head: 1 })}`).join("")}
        ${line("M252 134v14", { w: 2, s: SOFT })}${T(252, 168, "±5%", { size: 21, w: 700, head: 1 })}${T(180, 194, "halqani bosing, rangi almashadi", { size: 14, f: SOFT })}`;
    }
    const t = total(s), v = 260 / t;
    if (s.mode === "ser") {
      const d = "M110 172H34V62H326V172H250";
      return `${line(d, { w: 5, s: STEEL })}${flow(d, { t: s.t, v })}${part(118, 62, s.r1)}${part(242, 62, s.r2)}${T(118, 36, `R1 = ${ohms(s.r1)}`, { w: 600 })}${T(242, 36, `R2 = ${ohms(s.r2)}`, { w: 600 })}${T(180, 106, "yo‘l bitta: qarshiliklar qo‘shiladi", { size: 14, f: SOFT })}${meter(ohms(Math.round(t)))}`;
    }
    const a = "M34 78H76V46H284V78H326", b = "M34 78H76V108H284V78H326", rest = "M110 172H34V78M326 78V172H250", k = 260 / s.r1, m = 260 / s.r2;
    return `${line(a, { w: 5, s: STEEL })}${line(b, { w: 5, s: STEEL })}${line(rest, { w: 5, s: STEEL })}${flow("M76 78V46H284V78", { t: s.t, v: k })}${flow("M76 78V108H284V78", { t: s.t, v: m })}${flow("M110 172H34V78H76M284 78H326V172H250", { t: s.t, v })}${part(180, 46, s.r1)}${part(180, 108, s.r2)}${T(180, 22, `R1 = ${ohms(s.r1)}`, { w: 600 })}${T(180, 84, `R2 = ${ohms(s.r2)}`, { w: 600 })}${meter(ohms(Math.round(t)))}`;
  },
  read(s) {
    if (s.mode === "band") return [ohms(value(s.b)), `${s.b[0]}${s.b[1]} va ${s.b[2]} ta nol`];
    const t = total(s);
    return [ohms(Math.round(t)), s.mode === "ser" ? `${s.r1} + ${s.r2}` : `${ohms(Math.min(s.r1, s.r2))} dan ham kichik`];
  },
  goals: [(s) => s.mode === "band" && value(s.b) === 330, (s) => s.mode === "ser" && total(s) === 690, (s) => s.mode === "par" && Math.abs(total(s) - 110) < 0.5],
});
