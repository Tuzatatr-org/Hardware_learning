// Tugma titrashi (bounce) va uni kutish vaqti bilan yo'qotish.
import { sim } from "./kit.js";
import { led } from "../art.js";
import { T, box, line, g, dot, button, clamp, INK, SOFT, STEEL, YEL, GREEN, RED } from "../draw.js";

const WAIT = [0, 1, 5, 20, 50, 100, 300, 600], X = (ms) => 44 + ((ms + 1) / 11) * 300, HI = 130, LO = 178;

export default sim({
  label: "Tugma, uning signali va sanagich", view: [360, 206],
  state: () => ({ wait: 0, down: false, pressed: 0, counted: 0, edges: [], took: [], at: -9, last: -1e9, lit: false }),
  controls: [
    { btn: (s) => (s.down ? "Bosilgan" : "Tugmani bosish"), main: 1, down(s) {
      s.down = true; s.pressed++; s.at = s.t;
      // Kontakt 1,5–6 ms ichida bir necha marta uzilib-ulanadi
      const n = 2 + Math.floor(Math.random() * 3), span = 2 + Math.random() * 4, cuts = Array.from({ length: n * 2 }, () => 0.3 + Math.random() * span).sort((a, b) => a - b);
      s.edges = [0, ...cuts];
      s.took = [];
      s.edges.forEach((ms, i) => {
        if (i % 2) return;                       // faqat "bosildi" tomoniga o'tishlar sanaladi
        const now = s.t * 1000 + ms, ok = now - s.last >= s.wait;
        if (ok) { s.last = now; s.counted++; s.lit = !s.lit; }
        s.took.push([ms, ok]);
      });
    }, up: (s) => { s.down = false; } },
    { id: "wait", label: "Kutish vaqti (debounce)", list: WAIT, fmt: (v) => `${v} ms`, on: (s) => { s.pressed = s.counted = 0; s.took = []; s.edges = []; s.last = -1e9; } },
  ],
  live: (s) => s.t - s.at < 1.2 || s.down,
  tap(s, k, p, api) { this.controls[0].down(s); api.later(160, () => { s.down = false; }); },
  draw(s) {
    const head = clamp((s.t - s.at) / 0.8) * 11 - 1, d = [`M${X(-1)} ${HI}`];
    let y = HI;
    if (s.edges.length) s.edges.forEach((ms) => { if (ms <= head) { d.push(`H${X(ms).toFixed(1)}`); y = y === HI ? LO : HI; d.push(`V${y}`); } });
    d.push(`H${X(s.edges.length ? head : 10).toFixed(1)}`);
    return `${g(62, 54, button(s.down), { s: 1.45, k: "press" })}${T(62, 106, "bosing", { size: 14, f: SOFT })}
      ${T(156, 34, "Siz bosdingiz", { size: 14, f: SOFT })}${T(156, 68, s.pressed, { size: 34, w: 700, head: 1 })}${T(156, 94, "marta", { size: 14, f: SOFT })}
      ${T(254, 34, "Chip sanadi", { size: 14, f: SOFT })}${T(254, 68, s.counted, { size: 34, w: 700, head: 1, f: s.pressed && s.counted !== s.pressed ? "var(--bad)" : s.pressed ? "var(--ok)" : INK })}${T(254, 94, "marta", { size: 14, f: SOFT })}
      ${s.lit ? dot(328, 50, 25, "#ff5a4a", { o: 0.35 }) : ""}${g(328, 58, led({ on: s.lit ? 1 : 0 }), { s: 0.72 })}
      <rect x="0" y="114" width="360" height="92" fill="#10171a"/><path d="${Array.from({ length: 11 }, (_, i) => `M${X(i)} 118V188`).join("")}" stroke="#2a3a3c"/>
      ${s.wait && s.edges.length ? `<rect x="${X(0)}" y="118" width="${X(Math.min(s.wait, 10)) - X(0)}" height="70" fill="${YEL}" opacity=".2"/>${T(X(Math.min(s.wait, 10) / 2), 126, "e’tiborsiz", { size: 13, w: 600, f: YEL })}` : ""}
      <path d="${d.join("")}" fill="none" stroke="#46d492" stroke-width="3.5" stroke-linejoin="round"/>
      ${s.took.filter(([ms]) => ms <= head).map(([ms, ok]) => `<path d="M${X(ms)} 184l-6 10h12z" fill="${ok ? "#ffe45c" : "#5c6268"}"/>`).join("")}
      ${T(36, HI + 5, "1", { size: 13, a: "end", f: "#a4abb0" })}${T(36, LO + 5, "0", { size: 13, a: "end", f: "#a4abb0" })}${T(X(0), 203, "0", { size: 12, f: "#a4abb0" })}${T(X(5), 203, "5 ms", { size: 12, f: "#a4abb0" })}${T(X(10) - 2, 203, "10", { size: 12, f: "#a4abb0" })}`;
  },
  say(s) {
    if (!s.pressed) return "Oyoqdagi signal sekinlashtirib ko‘rsatiladi. Tugmani bosib ko‘ring.";
    if (s.counted > s.pressed) return "Kontakt titradi, chip har bir tushishni alohida bosish deb oldi.";
    if (s.counted < s.pressed) return `Chip ${s.pressed - s.counted} ta bosishni o‘tkazib yubordi: kutish hali tugamagan edi.`;
    return s.wait > 100 ? "Hozircha mos. Endi tez-tez bosing." : "Sanoq mos: titrash e’tiborsiz qoldirildi.";
  },
  goals: [
    { ok: (s) => s.pressed >= 3 && s.counted > s.pressed, hold: 700 },
    { ok: (s) => s.wait >= 5 && s.wait <= 100 && s.pressed >= 5 && s.counted === s.pressed, hold: 700 },
    { ok: (s) => s.wait >= 300 && s.pressed - s.counted >= 2, hold: 500 },
  ],
});
