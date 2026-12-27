// Ssenariy: 100 tomoshabin. Boshlanishni tanlaysiz, qismlarni joylashtirasiz, ortiqchasini kesasiz. Egri chiziq darrov o'zgaradi.
import { sim } from "./kit.js";
import { T, box, line, dot, clamp, INK, SOFT, LINE, BG, ORANGE, GREEN, BLUE, RED, STEEL } from "../draw.js";

const OPEN = { salom: ["“Salom, men Ali…”", 0.56, "Salomlashishni hamma tashlab ketadi: nima olishi hali noma’lum."], logo: ["Logo, 3 soniya", 0.48, "Logo sizga qiziq, tomoshabinga esa yo‘q. Yarmi ketib qoldi."], savol: ["“Telefon tez o‘tiradimi?”", 0.86, "Savol tomoshabinning o‘z muammosi haqida, u javobni kutib qoladi."], natija: ["Avval natija: 3 kun quvvat", 0.92, "Natijani ko‘rgan odam “qanday qildi?” deb qiziqadi."] };
const PART = {
  p: ["Muammo", 5, ORANGE], y: ["Yechim", 8, "#7a5cd0"], i: ["Isbot", 8, GREEN], c: ["Chaqiruv", 4, BLUE],
  k: ["Kanal tarixi", 9, "#8b9399"], u: ["Uzr so‘rash", 7, "#8b9399"],
};
const need = { y: "p", i: "y", c: "i" }, WHY = { y: "muammo aytilmasdan yechim berildi", i: "yechim aytilmasdan isbot ko‘rsatildi", c: "isbotdan oldin iltimos qilindi", p: "yechimdan keyin muammo aytildi", k: "kanal tarixi hech kimga kerak emas", u: "uzr so‘rash vaqtni yeydi" };
const keep = (k, seen) => (k === "k" ? 0.55 : k === "u" ? 0.6 : k === "p" ? (seen.includes("y") ? 0.75 : 0.95) : seen.includes(need[k]) ? { y: 0.93, i: 0.93, c: 0.92 }[k] : { y: 0.68, i: 0.7, c: 0.5 }[k]);

/** Qismlar: [kalit, boshi, oxiri, boshida qolgan, oxirida qolgan] */
function plan(s) {
  let t = 3, n = 100 * OPEN[s.open][1];
  const out = [["o", 0, 3, 100, n]], seen = [];
  for (const k of s.order) { if (s.cut[k]) continue; const m = n * keep(k, seen); out.push([k, t, t + PART[k][1], n, m]); t += PART[k][1]; n = m; seen.push(k); }
  return out;
}
const at = (list, t) => { const p = list.find((x) => t < x[2]) || list[list.length - 1]; const k = clamp((t - p[1]) / (p[2] - p[1])); return p[3] + (p[4] - p[3]) * (1 - (1 - k) ** 2); };
const total = (l) => l[l.length - 1][2], last = (l) => l[l.length - 1][4];

export default sim({
  label: "Tomoshabinlar soni vaqt o‘tishi bilan", view: [360, 184],
  state: () => ({ open: "salom", order: ["y", "c", "p", "i"], cut: {}, pick: null, head: 0 }),
  controls: [
    { pool: (s) => Object.entries(OPEN).map(([k, v]) => [k, v[0], s.open === k ? "on" : "quiet"]), pick: (s, k) => { s.open = k; s.head = 0; }, show: (s) => s.stage === 0 },
    { cls: "blocks", show: (s) => s.stage > 0,
      html: (s) => s.order.map((k, i) => `<button data-k="${k}" style="--c:${PART[k][2]}" class="${s.cut[k] ? "cut" : s.pick === k ? "on" : ""}"><b>${PART[k][0]}</b><small>${s.cut[k] ? "kesildi" : `${i + 1}-o‘rin, ${PART[k][1]} s`}</small></button>`).join(""),
      tap(s, k) {
        if (s.stage > 1) { s.cut[k] = !s.cut[k]; s.head = 0; return; }
        if (s.pick && s.pick !== k) { const a = s.order.indexOf(s.pick), b = s.order.indexOf(k); [s.order[a], s.order[b]] = [k, s.pick]; s.pick = null; s.head = 0; } else s.pick = s.pick === k ? null : k;
      } },
  ],
  live: true,
  tick(s, dt) { s.head += dt * 7; if (s.head > total(plan(s)) + 5) s.head = 0; },
  draw(s) {
    const l = plan(s), end = Math.max(total(l), 30), X = (t) => 34 + (t / end) * 318, Y = (n) => 136 - n * 0.98, h = Math.min(s.head, total(l)), now = at(l, h);
    const area = l.map(([k, a, b, n, m]) => { const pts = Array.from({ length: 9 }, (_, i) => { const u = i / 8; return `${X(a + (b - a) * u).toFixed(1)} ${Y(n + (m - n) * (1 - (1 - u) ** 2)).toFixed(1)}`; }); return `<path d="M${X(a).toFixed(1)} 136L${pts.join("L")}L${X(b).toFixed(1)} 136z" fill="${k === "o" ? RED : PART[k][2]}" opacity=".32"/><path d="M${pts.join("L")}" stroke="${k === "o" ? RED : PART[k][2]}" stroke-width="4" fill="none" stroke-linejoin="round"/><rect x="${(X(a) + 1).toFixed(1)}" y="140" width="${(X(b) - X(a) - 2).toFixed(1)}" height="9" rx="3" fill="${k === "o" ? RED : PART[k][2]}"/>`; }).join("");
    return `${[0, 50, 100].map((v) => `${line(`M34 ${Y(v)}H352`, { w: 1.2, s: LINE })}${T(28, Y(v) + 5, v, { size: 13, a: "end", f: SOFT })}`).join("")}${area}
      ${s.stage === 0 ? `${line(`M${X(3)} 30V136`, { w: 2, s: INK, d: "3 6" })}${T(X(3) + 6, 44, "3-soniya", { size: 14, w: 600, a: "start" })}` : ""}${line(`M${X(h).toFixed(1)} 30V149`, { w: 2.5, s: INK })}${dot(X(h), Y(now), 6, BG, { s: INK, sw: 3 })}
      ${s.stage > 1 ? `${line(`M${X(30)} 30V152`, { w: 2, s: INK, d: "3 6" })}${T(X(30) - 6, 44, "30 soniya", { size: 14, w: 600, a: "end" })}` : ""}${T(34, 164, "0 s", { size: 13, a: "start", f: SOFT })}${T(X(total(l)), 164, `${total(l)} s`, { size: 13, a: "end", w: 600 })}
      ${Array.from({ length: 25 }, (_, i) => { const on = i < Math.round(now / 4); return `<g transform="translate(${44 + i * 12.4} 12)" opacity="${on ? 1 : 0.28}"><circle r="3.800" cy="-3" fill="${on ? INK : STEEL}"/><path d="M-5 9a5 6 0 0 1 10 0z" fill="${on ? INK : STEEL}"/></g>`; }).join("")}${T(180, 181, "1 ta odamcha = 4 tomoshabin", { size: 12.500, f: SOFT })}`;
  },
  read(s) { const l = plan(s); return s.stage === 0 ? [`${Math.round(l[0][4])} kishi`, "3-soniyada qoldi, 100 kishidan"] : [`${Math.round(last(l))} kishi`, `oxirigacha qoldi, jami ${total(l)} s`]; },
  say(s) {
    if (s.stage === 0) return OPEN[s.open][2];
    const l = plan(s).slice(1), seen = [];
    let bad = null, low = 0.9;
    for (const [k, , , n, m] of l) { if (m / n < low) { low = m / n; bad = k; } seen.push(k); }
    if (s.stage > 1 && ["p", "y", "i", "c"].some((k) => s.cut[k])) return "Asosiy qism kesilib ketdi, endi gap tushunarsiz. Uni bosib qaytaring.";
    return bad ? `Eng ko‘p odam “${PART[bad][0]}” joyida ketdi: ${WHY[bad]}.` : s.stage === 1 && s.pick ? "Endi u bilan joy almashadigan qismni bosing." : "Har qism o‘z o‘rnida, odamlar oxirigacha qolyapti.";
  },
  goals: [
    { ok: (s) => OPEN[s.open][1] >= 0.8, hold: 1200 },
    { ok: (s) => s.stage === 1 && last(plan(s)) >= 58, hold: 900 },
    { ok: (s) => s.order.length > 4 && total(plan(s)) <= 30 && ["p", "y", "i", "c"].every((k) => !s.cut[k]), hold: 900 },
  ],
  after(s, i, api) { s.pick = null; if (i === 1) api.later(1500, () => { s.order = ["p", "k", "y", "u", "i", "c"]; s.head = 0; }); },
});
