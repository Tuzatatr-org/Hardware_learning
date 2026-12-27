// Issiqxona: shart chegarasi, ikki chegara (gisterezis) va && bilan qo'shilgan shart.
import { sim } from "./kit.js";
import { num } from "../ui.js";
import { T, line, g, dot, clamp, INK, SOFT, STEEL, YEL, ORANGE, BLUE, GREEN, RED } from "../draw.js";

const X = (s, t) => 354 - ((s.t - t) / 12) * 158, Y = (v) => 152 - ((clamp(v, 15, 45) - 15) / 30) * 130;
const move = (s, open) => { if (s.open !== open) { s.open = open; s.flaps.push(s.t); } };

export default sim({
  label: "Issiqxona, oyna va harorat chizig‘i", view: [360, 184],
  state: () => ({ c: 25, r: 25, open: false, a: 0, on: 40, off: 40, rain: false, guard: false, flaps: [], hist: [], at: 0 }),
  controls: [
    { cls: "code", html(s) {
      const both = s.stage > 0;
      return `<div>if (t &gt; ${s.on}${s.guard ? " &amp;&amp; !yomgir" : ""}) och();</div><div>if (t &lt; ${both ? s.off : s.on}${s.guard ? " || yomgir" : ""}) yop();</div>`;
    } },
    { row: [
      { id: "on", label: (s) => (s.stage ? "Ochish" : "Ochish chegarasi"), min: 20, max: 42, fmt: (v) => `${v} °C`, on: (s) => { if (!s.stage || s.off > s.on) s.off = s.on; } },
      { id: "off", label: "Yopish", min: 16, max: 42, fmt: (v) => `${v} °C`, show: (s) => s.stage > 0, on: (s) => { if (s.off > s.on) s.off = s.on; } },
    ] },
    { id: "guard", toggle: "Yomg‘irda oyna yopiq tursin", show: (s) => s.stage > 1 },
  ],
  live: true,
  tick(s, dt) {
    s.a += ((s.open ? 1 : 0) - s.a) * Math.min(1, dt * 9);
    s.c += ((s.open ? 15 : s.rain ? 40 : 45) - s.c) * (dt / (s.open ? 7 : 11));
    s.at += dt;
    if (s.at < 0.14) return;
    s.at = 0;
    s.r = s.c + (Math.random() - 0.5) * 0.9;
    if (s.guard && s.rain) move(s, false);
    else if (s.r > s.on) move(s, true);
    else if (s.r < s.off) move(s, false);
    s.hist.push([s.t, s.r, s.open]);
    s.hist = s.hist.filter(([t]) => s.t - t < 12);
    s.flaps = s.flaps.filter((t) => s.t - t < 6);
  },
  draw(s) {
    const hot = clamp((s.c - 34) / 6), wet = s.rain && s.open, h = s.hist;
    const drop = (x, y0, y1, k) => { const y = y0 + ((s.t * 95 + k * 37) % (y1 - y0)); return `M${x} ${y.toFixed(1)}l-2 9`; };
    const leaf = (r, f) => `<path transform="rotate(${r})" d="M0 0C-9 -12 -8 -30 0 -40C8 -30 9 -12 0 0z" fill="${f}"/>`, green = hot > 0.4 ? "#a8892e" : "#2f9e57", w = hot * 34;
    const bands = []; let from = null;
    h.forEach(([t, , o], i) => { if (o && from === null) from = t; if ((!o || i === h.length - 1) && from !== null) { bands.push(`<rect x="${X(s, from).toFixed(1)}" y="22" width="${Math.max(1, X(s, t) - X(s, from)).toFixed(1)}" height="130" fill="#7fc4ff" opacity=".28"/>`); from = null; } });
    return `${s.rain ? `<path d="M22 26a12 12 0 0 1 12 -14a17 17 0 0 1 31 3a11 11 0 0 1 2 21H30a10 10 0 0 1 -8 -10z" fill="#8b9399"/><path d="${[18, 34, 50, 66, 82, 98, 114, 130, 146, 162].map((x, i) => drop(x, 40, x > 26 && x < 160 ? 74 : 168, i)).join("")}" stroke="${BLUE}" stroke-width="3" stroke-linecap="round" fill="none"/>` : `${dot(38, 30, 15, ORANGE)}<path d="${[0, 45, 90, 135, 180, 225, 270, 315].map((a) => { const r = (a + s.t * 12) * (Math.PI / 180); return `M${(38 + Math.cos(r) * 20).toFixed(1)} ${(30 + Math.sin(r) * 20).toFixed(1)}L${(38 + Math.cos(r) * 26).toFixed(1)} ${(30 + Math.sin(r) * 26).toFixed(1)}`; }).join("")}" stroke="${ORANGE}" stroke-width="3.500" stroke-linecap="round"/>`}
      <path d="M20 168V102L90 62L160 102V168z" fill="#9fd4ea" opacity=".35"/><path d="M20 102L90 62" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><path d="M20 168V102M160 168V102" stroke="${INK}" stroke-width="4"/><path d="M8 170H172" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
      <g transform="translate(92 63) rotate(${(-46 * s.a).toFixed(1)})"><path d="M0 0L68 39" stroke="${s.open ? ORANGE : INK}" stroke-width="6" stroke-linecap="round"/></g>
      ${wet ? `<path d="${[104, 118, 132, 146].map((x, i) => drop(x, 82, 164, i * 2)).join("")}" stroke="${BLUE}" stroke-width="3" stroke-linecap="round" fill="none"/>` : ""}
      <g transform="translate(96 168)"><path d="M-17 0l-4 -20H21l-4 20z" fill="#c9784e"/><g transform="translate(0 -18)">${leaf(-w - 38, green)}${leaf(w + 38, green)}${leaf(-w * 0.6 - 12, green)}${leaf(w * 0.6 + 14, green)}</g></g>
      <rect x="34" y="106" width="14" height="52" rx="7" fill="#fff" stroke="${INK}" stroke-width="2"/>${dot(41, 154, 9, RED, { s: INK, sw: 2 })}<path d="M41 150V${(148 - clamp((s.c - 15) / 30) * 36).toFixed(1)}" stroke="${RED}" stroke-width="6" stroke-linecap="round"/>
      <rect x="196" y="22" width="158" height="130" fill="#10171a"/>${bands.join("")}${line(`M196 ${Y(s.on).toFixed(1)}H354`, { s: ORANGE, w: 2.5, d: "6 5" })}${s.off !== s.on ? line(`M196 ${Y(s.off).toFixed(1)}H354`, { s: "#7fc4ff", w: 2.5, d: "6 5" }) : ""}
      ${h.length > 1 ? `<path d="${h.map(([t, r], i) => `${i ? "L" : "M"}${Math.max(196, X(s, t)).toFixed(1)} ${Y(r).toFixed(1)}`).join("")}" fill="none" stroke="#fff" stroke-width="3" stroke-linejoin="round"/>` : ""}
      ${T(196, 15, "harorat", { size: 13, a: "start", f: SOFT })}${T(354, 15, "ko‘k: oyna ochiq", { size: 13, a: "end", f: SOFT })}${T(275, 170, "oxirgi 12 soniya", { size: 13, f: SOFT })}`;
  },
  read: (s) => [`${num(s.c)} °C`, s.rain && s.open ? "Yomg‘ir ichkariga tushyapti!" : s.c > 36 ? "O‘simlikka juda issiq" : s.flaps.length > 6 ? "Oyna to‘xtovsiz ochilib-yopilyapti" : s.open ? "Oyna ochiq, havo soviyapti" : "Oyna yopiq, havo isiyapti"],
  goals: [
    { ok: (s) => s.on >= 27 && s.on <= 33 && s.flaps.length > 0 && s.c < 34, hold: 2600 },
    { ok: (s) => s.on - s.off >= 3 && s.on <= 34 && s.flaps.length <= 4, hold: 3200 },
    { ok: (s) => s.rain && s.guard && !s.open, hold: 1400 },
  ],
  after: (s, i, api) => { if (i === 1) api.later(500, () => { s.rain = true; }); },
});
