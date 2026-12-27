// Massiv: 7 kunlik harorat, siklda yig'indi va o'rtacha. Shart xato bo'lsa, massivdan tashqariga chiqadi.
import { sim } from "./kit.js";
import { num } from "../ui.js";
import { T, box, line, g, head, clamp, INK, SOFT, ACC, YEL, BG, ORANGE } from "../draw.js";

const W = 42, X = (i) => 8 + i * W, BASE = 142, H = (v) => (v / 40) * 100, JUNK = -28416;
const clear = (s) => { s.i = -1; s.sum = 0; s.avg = null; s.add = null; };
const start = (s) => { clear(s); s.auto = false; };
const step = (s) => {
  if (s.avg !== null || s.i < 0) { clear(s); s.i = 0; return; }
  if (s.add === null) { const v = s.i < 7 ? s.v[s.i] : JUNK; s.add = v; s.sum += v; return; }
  s.i++; s.add = null;
  if (s.le ? s.i > 7 : s.i >= 7) { s.avg = s.sum / 7; s.auto = false; s.ran = s.le ? "le" : "lt"; }
};

export default sim({
  label: "Yetti kunlik harorat ustunlari", view: [360, 196],
  state: () => ({ v: [18, 21, 25, 30, 27, 19, 14], i: -1, sum: 0, add: null, avg: null, auto: false, wait: 0, le: false, ran: "" }),
  controls: [
    { cls: "code", html(s) {
      const at = s.avg !== null ? 3 : s.i < 0 ? -1 : s.add === null ? 0 : 1;
      return ["for (int i = 0; i " + (s.le ? "&lt;=" : "&lt;") + " 7; i++) {", "  yig = yig + t[i];", "}", "ortacha = yig / 7.0;"].map((l, i) => `<div class="${i === at ? "on" : ""}">${l}</div>`).join("");
    } },
    { row: [{ btn: "Bir qadam", on: (s) => { s.auto = false; step(s); } }, { btn: (s) => (s.auto ? "To‘xtatish" : "Oxirigacha"), main: 1, on: (s) => { s.auto = !s.auto; s.wait = 0; } }] },
    { id: "le", toggle: "Shartni i <= 7 qilib ko‘rish", on: start },
  ],
  live: (s) => s.auto,
  tick(s, dt) { if (!s.auto) return; s.wait -= dt; if (s.wait <= 0) { s.wait = 0.24; step(s); return true; } },
  grab: (s, p) => { const i = Math.floor((p.x - 8) / W); return i >= 0 && i < 7 && p.y < BASE + 26 && p.y > 20 ? i : null; }, touch: "pan-y",
  drag(s, i, p) { const v = Math.round(clamp((BASE - p.y) / 100, 0.2, 1) * 40); if (s.v[i] !== v) { s.v[i] = v; if (s.avg !== null && s.ran === "lt" && !s.le) { s.sum = s.v.reduce((a, b) => a + b, 0); s.avg = s.sum / 7; } else if (s.avg === null && s.i >= 0) start(s); } },
  draw(s) {
    const cur = s.avg === null ? s.i : -1, out = cur === 7, y = s.avg !== null ? BASE - H(clamp(s.avg, 0, 44)) : null, days = ["Du", "Se", "Ch", "Pa", "Ju", "Sh", "Ya"];
    return `${s.v.map((v, i) => { const on = cur === i, done = s.avg !== null || i < cur, x = X(i), h = H(v); return `<rect x="${x + 2}" y="42" width="${W - 6}" height="100" rx="6" fill="var(--bg)"/><rect x="${x + 2}" y="${BASE - h}" width="${W - 6}" height="${Math.max(3, h)}" rx="6" fill="${on ? ORANGE : "var(--mask)"}" opacity="${on || done ? 1 : 0.72}"/><path d="M${x + 12} ${BASE - h - 6}h${W - 26}" stroke="${INK}" stroke-width="3.500" stroke-linecap="round" opacity=".45"/>${T(x + W / 2 - 1, BASE - 6, v, { size: 15, w: 700, f: on ? "#15181b" : "#fff" })}${T(x + W / 2 - 1, 160, i, { size: 15, w: 700, mono: 1, f: on ? ORANGE : INK })}${T(x + W / 2 - 1, 177, days[i], { size: 13, f: SOFT })}`; }).join("")}
      <rect x="${X(7) + 2}" y="42" width="${W - 4}" height="100" rx="6" fill="none" stroke="${out ? "var(--bad)" : "var(--line)"}" stroke-width="2.500" stroke-dasharray="5 5"/>${T(X(7) + W / 2, 98, out ? "???" : "", { size: 15, w: 700, f: "var(--bad)" })}${T(X(7) + W / 2, 160, 7, { size: 15, w: 700, mono: 1, f: out ? "var(--bad)" : SOFT })}${T(X(7) + W / 2 - 2, 177, "yo‘q", { size: 13, f: SOFT })}
      ${cur >= 0 ? `${head(X(cur) + W / 2 - 1, 38, "d", out ? "#c23a12" : ORANGE, 1.1)}${T(X(cur) + W / 2 - 1, 21, `i = ${cur}`, { size: 14, w: 700, mono: 1, f: out ? "var(--bad)" : INK })}` : ""}
      ${y !== null && s.ran === "lt" ? `${line(`M6 ${y.toFixed(1)}H304`, { s: INK, w: 3, d: "7 6" })}` : ""}`;
  },
  read: (s) => (s.avg !== null ? [s.ran === "le" ? num(s.avg) : `${num(s.avg, 1)} °C`, s.ran === "le" ? "Bu o‘rtacha emas: 7-raqamli katakda begona son turibdi" : `O‘rtacha: ${num(s.sum)} / 7. Ustunlarni suring`] : [num(s.sum), s.i < 0 ? "yig‘indi (yig) hali nol" : s.add === null ? `i = ${s.i}, shart tekshirildi` : `t[${s.i}] = ${num(s.add)} qo‘shildi`]),
  goals: [
    { ok: (s) => s.avg !== null && s.ran === "lt", hold: 600 },
    { ok: (s) => s.avg !== null && s.ran === "lt" && Math.abs(s.avg - 20) < 0.05, hold: 700 },
    { ok: (s) => s.avg !== null && s.ran === "le", hold: 900 },
  ],
});
