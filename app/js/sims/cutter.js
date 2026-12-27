// Montaj: 1) jim joylarni kesish, 2) kadrlarni tartiblash, 3) harakat ustida kesish.
import { sim } from "./kit.js";
import { shot, talker } from "../figs-md.js";
import { T, box, line, dot, g, wave, clamp, INK, SOFT, ACC, LINE, BG, DARK, STEEL, YEL, GOLD, ORANGE, RED } from "../draw.js";

const SEG = [[4, "Salom! Bugun ESP32’ni"], [3, null], [5, "telefonga ulaymiz."], [2, null, "mmm…"], [4, "Avval dasturni yozamiz,"], [4, null]];
const NAME = { wide: "Umumiy", medium: "O‘rta", close: "Yaqin" }, K = 15.4;
const film = (x, y, w, body, o = {}) => `<g transform="translate(${x} ${y}) scale(${w / 160})"${o.k ? ` data-k="${o.k}" style="cursor:pointer"` : ""}${o.o ? ` opacity="${o.o}"` : ""}><defs><clipPath id="${o.id}"><rect width="160" height="90" rx="${o.r ?? 5}"/></clipPath></defs><g clip-path="url(#${o.id})">${body}</g><rect width="160" height="90" rx="${o.r ?? 5}" fill="none" stroke="${o.s || INK}" stroke-width="${o.sw || 2.5}"/></g>`;
const len = (s) => SEG.reduce((a, [d], i) => a + (s.off[i] ? 0 : d), 0);
const right = (s) => s.order.join() === "wide,medium,close";

export default sim({
  label: "Montaj oynasi: ekran va vaqt chizig‘i", view: [360, 196],
  state: () => ({ step: 0, off: {}, w: SEG.map(() => 1), head: 0, msg: "", order: ["close", "wide", "medium"], pick: null, cut: 85, play: 0 }),
  controls: [
    { id: "step", options: [[0, "Jimlik"], [1, "Tartib"], [2, "Harakat"]], show: (s) => s.stage > 2, on: (s) => { s.play = 0; } },
    { btn: "Kesilganini qaytarish", show: (s) => s.step === 0 && Object.values(s.off).some(Boolean), on: (s) => { s.off = {}; s.msg = ""; } },
    { id: "cut", label: "Birinchi kadrni kesish joyi", min: 10, max: 100, step: 1, fmt: (v) => `${v}%`, show: (s) => s.step === 2, on: (s) => { s.play = 0; } },
  ],
  live: true,
  tick(s, dt) {
    s.w = s.w.map((w, i) => w + ((s.off[i] ? 0 : 1) - w) * Math.min(1, dt * 10));
    s.head = (s.head + dt * 2.6) % len(s); s.play += dt;
  },
  tap(s, k) {
    if (s.step === 0) { const i = +k; if (SEG[i][1]) s.msg = "Bu yerda gap bor. Kesilsa, ma’no yo‘qoladi."; else { s.off[i] = 1; s.msg = "Pauza ketdi, gap uzilmadi."; } return; }
    if (s.step === 1) { if (s.pick && s.pick !== k) { const a = s.order.indexOf(s.pick), b = s.order.indexOf(k); [s.order[a], s.order[b]] = [k, s.pick]; s.pick = null; s.play = 0; } else s.pick = s.pick === k ? null : k; }
  },
  draw(s) {
    if (s.step === 0) {
      let t = s.head, cur = 0;
      for (let i = 0; i < SEG.length; i++) { if (s.off[i]) continue; if (t < SEG[i][0]) { cur = i; break; } t -= SEG[i][0]; }
      const [, txt, mm] = SEG[cur], m = txt ? Math.abs(wave(s.t, 2.6)) * 0.8 + 0.1 : 0;
      let x = 8, px = 8;
      const strip = SEG.map(([d, tx, hm], i) => {
        const w = d * K * s.w[i], a = x; x += w;
        if (i === cur) px = a + (t / d) * w;
        if (w < 3) return "";
        const n = Math.floor(w / 5), bars = Array.from({ length: n }, (_, j) => { const h = tx ? 7 + 30 * Math.abs(Math.sin(j * 1.9 + i * 3) * Math.cos(j * 0.7 + i)) : hm ? 4 + 5 * Math.abs(Math.sin(j * 1.1)) : 2; return `<rect x="${(a + 3 + j * 5).toFixed(1)}" y="${(160 - h / 2).toFixed(1)}" width="3" height="${h.toFixed(1)}" rx="1.500" fill="${tx ? "#fff" : "#fff"}" opacity="${tx ? 0.9 : 0.6}"/>`; }).join("");
        return `<g data-k="${i}" style="cursor:pointer"><rect x="${a.toFixed(1)}" y="134" width="${Math.max(0, w - 2).toFixed(1)}" height="52" rx="6" fill="${tx ? "#b0202c" : "#8b9399"}"/>${bars}${!tx && w > 28 ? `<g transform="translate(${(a + w / 2 - 1).toFixed(1)} 146)"><circle r="9" fill="${YEL}" stroke="#15181b" stroke-width="1.500"/><path d="M-4 -4l8 8M4 -4l-8 8" stroke="#15181b" stroke-width="2.200" stroke-linecap="round"/></g>` : ""}</g>`;
      }).join("");
      return `${film(8, 4, 208, talker(m), { id: "ctA" })}<rect x="${8 + 12}" y="98" width="184" height="19" rx="5" fill="#000000b0"/>${T(112, 112, txt || mm || "…", { size: 13.500, w: 600, f: txt ? "#fff" : "#ffcf9a" })}
        ${T(288, 52, `${len(s)} s`, { size: 42, w: 700, head: 1, f: ACC })}${T(288, 76, "video uzunligi", { size: 14, f: SOFT })}${T(288, 98, "boshida 22 s edi", { size: 14, f: SOFT })}
        <rect x="4" y="130" width="352" height="60" rx="9" fill="${LINE}"/>${strip}<path d="M${px.toFixed(1)} 126V192" stroke="${RED}" stroke-width="3" stroke-linecap="round"/><path d="M${(px - 6).toFixed(1)} 123h12l-6 8z" fill="${RED}"/>`;
    }
    if (s.step === 1) {
      const i = Math.floor(s.play / 1.3) % 3, k = s.order[i];
      return `${film(84, 2, 192, shot(k, k === "wide" ? 1 : clamp((s.play % 1.3) * 1.4)), { id: "ctB" })}${s.order.map((n, j) => { const x = 6 + j * 119; return `${film(x, 126, 110, shot(n), { id: `ct${j}`, k: n, s: s.pick === n ? GOLD : j === i ? RED : INK, sw: s.pick === n ? 8 : j === i ? 5 : 3 })}<g data-k="${n}" style="cursor:pointer"><rect x="${x}" y="126" width="110" height="62" fill="transparent"/><rect x="${x + 5}" y="131" width="${NAME[n].length * 8 + 12}" height="19" rx="5" fill="#000000b5"/>${T(x + 11, 145, NAME[n], { size: 13.500, w: 600, a: "start", f: "#fff" })}</g>`; }).join("")}`;
    }
    const c = s.cut / 100, all = c + 0.5 + 0.55, ph = (s.play * 0.5) % all, inA = ph < c, pa = inA ? ph : c, pb = inA ? 0.5 : Math.min(1, 0.5 + ph - c), X = (t) => 16 + t * 218, Y = (p) => 126 + p * 50;
    const x = X(ph < c + 0.5 ? ph : c + 0.5), y = Y(inA ? pa : pb), ok = Math.abs(s.cut - 50) <= 6;
    return `${film(6, 2, 170, shot("medium", pa), { id: "ctC", s: inA ? RED : INK, sw: inA ? 5 : 2.5 })}${film(184, 2, 170, shot("close", pb), { id: "ctD", s: inA ? INK : RED, sw: inA ? 2.5 : 5 })}
      ${line(`M${X(0)} ${Y(0)}L${X(c)} ${Y(c)}`, { w: 5, s: ACC })}${line(`M${X(c)} ${Y(0.5)}L${X(c + 0.5)} ${Y(1)}`, { w: 5, s: ORANGE })}${ok ? "" : line(`M${X(c)} ${Y(c)}V${Y(0.5)}`, { w: 4, s: RED, d: "2 7" })}${line(`M${X(c)} 112V188`, { w: 2, s: INK, d: "3 6" })}${dot(x, y, 7, BG, { s: INK, sw: 3 })}
      ${T(X(c) + (c > 0.6 ? -8 : 8), 124, "kesish", { size: 14, w: 600, a: c > 0.6 ? "end" : "start" })}${T(354, 132, "qo‘l", { size: 13, a: "end", f: SOFT })}${T(354, 148, "balandligi", { size: 13, a: "end", f: SOFT })}`;
  },
  read(s) {
    if (s.step === 0) return [`${22 - len(s)} s`, "ortiqcha vaqt kesildi"];
    if (s.step === 1) return [right(s) ? "Tushunarli" : "Chalkash", s.order.map((k) => NAME[k].toLowerCase()).join(", ")];
    return [s.cut > 56 ? "Takrorlandi" : s.cut < 44 ? "Sakradi" : "Silliq", "kadrlar orasida harakat"];
  },
  say(s) {
    if (s.step === 0) return s.msg || "To‘lqin past joylarda hech kim gapirmayapti. O‘sha bo‘laklarni bosing.";
    if (s.step === 1) return s.pick ? "Endi u bilan joy almashadigan kadrni bosing." : right(s) ? "Avval joy, keyin odam, oxirida detal. Ko‘z adashmaydi." : s.order[0] !== "wide" ? "Tomoshabin hali qayerdaligini bilmaydi. Qaysi kadr joyni ko‘rsatadi?" : "Umumiydan birdan detalga sakradi. Orasiga nima kerak?";
    return s.cut > 56 ? "Qo‘l ikkinchi kadrda orqaga qaytib, harakatni takrorladi." : s.cut < 44 ? "Harakatning bir bo‘lagi yo‘qoldi, qo‘l pastga sakradi." : "Harakat uzilmadi, ko‘z kesilgan joyni sezmaydi.";
  },
  goals: [
    { ok: (s) => s.step === 0 && [1, 3, 5].every((i) => s.off[i]) && len(s) === 13, hold: 900 },
    { ok: (s) => s.step === 1 && right(s), hold: 900 },
    { ok: (s) => s.step === 2 && Math.abs(s.cut - 50) <= 6, hold: 1200 },
  ],
  after(s, i, api) { s.pick = null; if (i < 2) api.later(1500, () => { if (s.stage === i + 1) { s.step = i + 1; s.play = 0; } }); },
});
