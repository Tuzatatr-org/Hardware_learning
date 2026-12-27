// Funksiya: nusxa ko'chirilgan kod, bitta funksiya va parametrli funksiya.
import { sim } from "./kit.js";
import { led } from "../art.js";
import { T, line, g, dot, INK, SOFT, ACC, STEEL } from "../draw.js";

const MS = [200, 300, 500, 1000], times = (s) => (s.mode === "fn" ? [s.one, s.one, s.one] : s[s.mode]);
const hold = (v) => v * 1.6 / 1000; // ko'z ilg'ashi uchun sal sekinroq
const n = (s, k, v) => `<button class="n" data-k="${k}">${v}</button>`;

export default sim({
  label: "Uchta LED navbat bilan yonadi", view: [360, 118],
  state: () => ({ mode: "copy", copy: [200, 200, 200], arg: [200, 200, 200], one: 200, edits: 0, at: 0, i: 0 }),
  controls: [
    { cls: "code edit", html(s) {
      if (s.mode === "copy") return [5, 6, 7].map((p, i) => `<div>yoq(${p}); delay(${n(s, i, s.copy[i])}); ochir(${p});</div>`).join("");
      if (s.mode === "fn") return `<div>void miltilla(int p) {</div><div>  yoq(p);</div><div>  delay(${n(s, 0, s.one)});</div><div>  ochir(p);</div><div>}</div>${[5, 6, 7].map((p) => `<div>miltilla(${p});</div>`).join("")}`;
      return `<div>void miltilla(int p, int ms) {</div><div>  yoq(p); delay(ms); ochir(p);</div><div>}</div>${[5, 6, 7].map((p, i) => `<div>miltilla(${p}, ${n(s, i, s.arg[i])});</div>`).join("")}`;
    }, tap(s, k) {
      const next = (v) => MS[(MS.indexOf(v) + 1) % MS.length];
      s.edits++;
      if (s.mode === "fn") s.one = next(s.one); else s[s.mode][k] = next(s[s.mode][k]);
    } },
    { id: "mode", options: [["copy", "Nusxa"], ["fn", "Funksiya"], ["arg", "Parametr"]], on: (s) => { s.edits = 0; s.i = 0; s.at = 0; } },
  ],
  live: true,
  tick(s, dt) { s.at += dt; const t = times(s); if (s.at >= hold(t[s.i])) { s.at = 0; s.i = (s.i + 1) % 3; } },
  draw(s) {
    const t = times(s);
    return t.map((v, i) => { const x = 62 + i * 118, on = s.i === i, w = 14 + (v / 1000) * 82; return `${on ? dot(x - 26, 36, 29, "#ff5a4a", { o: 0.32 }) : ""}${g(x - 26, 42, led({ on: on ? 1 : 0 }), { s: 0.7 })}${T(x + 24, 38, `${5 + i}-oyoq`, { size: 14, f: SOFT })}${T(x + 24, 62, `${v} ms`, { size: 16, w: 700 })}<rect x="${x - 48}" y="92" width="96" height="12" rx="6" fill="var(--line)"/><rect x="${x - 48}" y="92" width="${w}" height="12" rx="6" fill="${ACC}" opacity=".4"/>${on ? `<rect x="${x - 48}" y="92" width="${(w * Math.min(1, s.at / hold(v))).toFixed(1)}" height="12" rx="6" fill="${ACC}"/>` : ""}`; }).join("");
  },
  read: (s) => [s.edits, s.mode === "copy" ? "marta tuzatdingiz: har nusxa alohida o‘zgaradi" : s.mode === "fn" ? "marta tuzatdingiz: bitta son uchala LEDga ta’sir qiladi" : "marta tuzatdingiz: har chaqiruv o‘z sonini beradi"],
  goals: [
    { ok: (s) => s.mode === "copy" && s.copy.every((v) => v === 500), hold: 900 },
    { ok: (s) => s.mode === "fn" && s.one === 300 && s.edits > 0, hold: 900 },
    { ok: (s) => s.mode === "arg" && new Set(s.arg).size === 3, hold: 1200 },
  ],
});
