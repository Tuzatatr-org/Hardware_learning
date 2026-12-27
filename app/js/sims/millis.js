// delay(), millis() va uzilish: bosilgan tugmani chip qachon sezadi.
import { sim } from "./kit.js";
import { led, chip } from "../art.js";
import { T, box, line, g, dot, yes, no, button, clamp, INK, SOFT, STEEL, YEL, GREEN, ORANGE } from "../draw.js";

const SPAN = 4, X0 = 66, X1 = 352, X = (s, t) => X1 - ((s.t - t) / SPAN) * (X1 - X0);
const zero = (s) => { s.press = []; s.polls = []; s.from = s.t; s.n = s.got = 0; s.react = null; s.next = s.t + 0.3; };
const catchIt = (s, p, at) => { p.got = at; s.got++; s.out = !s.out; s.react = (at - p.a) * 1000; };

export default sim({
  label: "Tugma, chip, ikki LED va vaqt chizig‘i", view: [360, 212],
  state: () => ({ mode: "delay", wait: 1000, led: false, out: false, next: 0.3, from: 0, press: [], polls: [], n: 0, got: 0, react: null }),
  controls: [
    { btn: "Tugmani bosish", main: 1, down(s) {
      const p = { a: s.t, b: null, got: null };
      s.press.push(p); s.n++; s.react = null;
      if (s.mode !== "delay") catchIt(s, p, s.t + (s.mode === "millis" ? 0.0004 : 0.000003));
    }, up(s) { const p = s.press.at(-1); if (p) p.b = Math.max(s.t, p.a + 0.05); } },
    { id: "mode", options: [["delay", "delay()"], ["millis", "millis()"], ["isr", "Uzilish"]], on: zero },
    { id: "wait", label: "LED pauzasi", min: 200, max: 2000, step: 100, fmt: (v) => `${v} ms`, on: zero },
  ],
  live: true,
  tap(s, k, p, api) { this.controls[0].down(s); api.later(130, () => this.controls[0].up(s)); },
  tick(s) {
    if (s.t < s.next) return;
    s.led = !s.led;
    if (s.mode !== "millis") s.polls.push(s.next);
    const p = s.press.at(-1);
    if (s.mode === "delay" && p && p.got === null && p.b === null) catchIt(s, p, s.t);
    s.next += s.wait / 1000;
    if (s.next < s.t) s.next = s.t + s.wait / 1000;
    s.polls = s.polls.filter((t) => s.t - t < SPAN + 2.2);
    s.press = s.press.filter((x) => s.t - x.a < SPAN + 0.5 || x.b === null);
  },
  draw(s) {
    const down = s.press.at(-1)?.b === null, left = clamp((s.next - s.t) / (s.wait / 1000)), busy = s.mode !== "millis", hot = s.press.at(-1)?.got && s.t - s.press.at(-1).a < 0.35;
    const cx = 160, cy = 50, a = left * Math.PI * 2, ring = `M${cx} ${cy - 45}A45 45 0 ${a > Math.PI ? 1 : 0} 1 ${(cx + Math.sin(a) * 45).toFixed(1)} ${(cy - Math.cos(a) * 45).toFixed(1)}`;
    const lo = (t) => Math.max(X0, X(s, t)), start = lo(s.from);
    const bars = [];
    if (busy) {
      const p = [...s.polls, s.next];
      for (let i = 0; i < p.length - 1; i++) { const x1 = lo(p[i]), x2 = Math.min(X1, X(s, p[i + 1])); if (x2 > x1 + 1) { bars.push(`<rect x="${x1.toFixed(1)}" y="122" width="${(x2 - x1).toFixed(1)}" height="28" fill="#4a5258"/>`); if (x2 - x1 > 62) bars.push(T((x1 + x2) / 2 + 1, 141, "delay()", { size: 13, mono: 1, f: "#dfe5e8" })); } }
      p.slice(0, -1).forEach((t) => { if (X(s, t) > X0) bars.push(`<rect x="${(X(s, t) - 2.5).toFixed(1)}" y="118" width="5" height="36" rx="2" fill="${YEL}"/>`); });
    } else bars.push(`<rect x="${start.toFixed(1)}" y="122" width="${(X1 - start).toFixed(1)}" height="28" fill="${YEL}"/>${X1 - start > 150 ? T((start + X1) / 2, 141, "tekshiradi, tekshiradi…", { size: 13, w: 600, f: "#15181b" }) : ""}`);
    if (s.mode === "isr") s.press.forEach((p) => { const x = X(s, p.a); if (x > X0) bars.push(`<path d="M${x.toFixed(1)} 114l9 14h-6v26h-6v-26h-6z" fill="${ORANGE}"/>`); });
    return `${g(46, 46, button(down), { s: 1.35, k: "press" })}${T(46, 98, "bosing", { size: 14, f: SOFT })}${line(`M82 46H116`, { w: 4, s: down ? YEL : STEEL })}
      ${busy && !hot ? `<circle cx="${cx}" cy="${cy}" r="45" fill="none" stroke="var(--line)" stroke-width="5"/>${line(ring, { w: 5, s: ORANGE })}` : ""}${g(cx, cy, chip(54, "", 5))}${T(cx, cy + 5, hot ? "sezdi!" : busy ? "kutadi" : "bo‘sh", { size: 14, w: 700, f: hot ? YEL : "#fff" })}
      ${[[250, s.led, "o‘zi yonib-o‘chadi", "#ff5a4a", "#ff3b2f", "#8f2f2b"], [325, s.out, "tugma bilan", "#46d492", "#2fd07c", "#1f5c3e"]].map(([x, on, t, c, color, dim]) => `${on ? dot(x, 42, 28, c, { o: 0.3 }) : ""}${g(x, 48, led({ on: on ? 1 : 0, color, dim }), { s: 0.7 })}`).join("")}
      ${T(250, 104, "miltillaydi", { size: 13, f: SOFT })}${T(322, 104, "tugma LEDi", { size: 13, f: SOFT })}
      <rect y="112" width="360" height="100" fill="#10171a"/>${T(60, 141, "chip", { size: 14, a: "end", f: "#cfd4d8" })}${T(60, 178, "tugma", { size: 14, a: "end", f: "#cfd4d8" })}
      ${bars.join("")}<path d="M${X0} 184H${X1}" stroke="#4a5258" stroke-width="2"/>
      ${s.press.map((p) => { const x1 = lo(p.a), x2 = Math.max(x1 + 4, X(s, p.b ?? s.t)), miss = p.got === null && p.b !== null, mx = clamp((x1 + x2) / 2, X0 + 8, X1 - 8); return X(s, p.b ?? s.t) < X0 ? "" : `<rect x="${x1.toFixed(1)}" y="162" width="${(Math.min(X1, x2) - x1).toFixed(1)}" height="22" fill="${miss ? "#ff8f7a" : "#46d492"}"/>${p.got !== null ? yes(mx, 198, 0.72) : miss ? no(mx, 198, 0.72) : ""}`; }).join("")}`;
  },
  read(s) {
    const p = s.press.at(-1), lost = p && p.got === null && p.b !== null;
    return [`${s.got} / ${s.n}`, !s.n ? "Tugmani bosing: chip nechtasini sezadi?" : lost ? "Bosish yo‘qoldi: chip shu payt delay() ichida edi" : s.react === null ? "Chip hali tugmaga qaramadi…" : s.mode === "delay" ? `Sezdi, lekin ${Math.round(s.react)} ms kechikdi` : s.mode === "millis" ? "Darhol sezdi: chip kutib turmaydi, doim tekshiradi" : "Darhol sezdi: uzilish delay() ni kutib o‘tirmaydi"];
  },
  goals: [
    { ok: (s) => s.mode === "delay" && s.n - s.got - (s.press.at(-1)?.b === null && s.press.at(-1)?.got === null ? 1 : 0) >= 2, hold: 600 },
    { ok: (s) => s.mode === "millis" && s.n >= 3 && s.got === s.n, hold: 600 },
    { ok: (s) => s.mode === "isr" && s.wait >= 1500 && s.n >= 3 && s.got === s.n, hold: 600 },
  ],
});
