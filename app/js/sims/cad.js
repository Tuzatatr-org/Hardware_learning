// CAD: eskizni o'lchamlar bilan qotirish, plata tirqishi va vint teshigi.
import { sim } from "./kit.js";
import { num } from "../ui.js";
import { T, box, line, g, dot, clamp, ease, wave, yes, no, arrow, INK, SOFT, STEEL, DARK, ACC, BLUE, GOLD, BG, LINE, ORANGE } from "../draw.js";

const mm = (v) => num(v, v % 1 ? 1 : 0), K = 3.1, CX = 180, CY = 104;
const free = (s) => [!s.L, !s.W, !s.P].filter(Boolean).length;
const dim = (x1, y1, x2, y2, label, ok, side) => {
  const f = ok ? INK : BLUE, v = x1 === x2;
  return `${line(`M${x1} ${y1}L${x2} ${y2}`, { w: 1.8, s: f })}<path d="M0 0l9-4v8z" transform="translate(${x1} ${y1}) rotate(${v ? 90 : 0})" fill="${f}"/><path d="M0 0l-9-4v8z" transform="translate(${x2} ${y2}) rotate(${v ? 90 : 0})" fill="${f}"/><g style="paint-order:stroke;stroke:var(--fill);stroke-width:7px;stroke-linejoin:round">${v ? T(x1 + side, (y1 + y2) / 2 + 5, label, { w: 700, f, a: side < 0 ? "end" : "start" }) : T((x1 + x2) / 2, y1 + side, label, { w: 700, f })}</g>`;
};

function sketch(s) {
  const l = s.L ? 60 : 60 + 13 * wave(s.t, 0.32), w = s.W ? 40 : 38 + 8 * wave(s.t, 0.27, 0.2), dx = s.P ? 0 : 20 * wave(s.t, 0.21), dy = s.P ? 0 : 9 * wave(s.t, 0.25, 0.3);
  const x = CX + dx - (l * K) / 2, y = CY + dy - (w * K) / 2, W = l * K, H = w * K, done = !free(s), c = done ? "var(--ok)" : BLUE;
  return `<path d="${Array.from({ length: 17 }, (_, i) => `M${10 + i * 21.25} 6V202`).join("")}${Array.from({ length: 10 }, (_, i) => `M10 ${8 + i * 21.25}H350`).join("")}" stroke="${LINE}" stroke-width="1"/>
    ${line(`M${CX} 6V202M10 ${CY}H350`, { w: 1.5, s: SOFT, d: "10 5 2 5", o: 0.7 })}${dot(CX, CY, 4, SOFT)}
    <rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${W.toFixed(1)}" height="${H.toFixed(1)}" rx="3" fill="${c}" fill-opacity=".12" stroke="${c}" stroke-width="4"/>
    ${s.L ? dim(x, y + H + 13, x + W, y + H + 13, "60", 1, 17) : ""}${s.W ? dim(x + W + 13, y, x + W + 13, y + H, "40", 1, 7) : ""}${s.P ? `${dot(CX, CY, 7, "var(--ok)")}<circle cx="${CX}" cy="${CY}" r="12" fill="none" stroke="var(--ok)" stroke-width="2.5"/>` : ""}`;
}
function drop(s) {
  const c = s.gapMm, fits = c >= 0.3, loose = c > 0.7, px = 15 * c, half = 92, wall = s.wall * 7, k = s.go === null ? 0 : clamp(s.go / 0.9);
  const y = 34 + (fits ? ease(k) * 96 : Math.min(ease(k * 1.4) * 34, 34) - (k > 0.7 ? Math.abs(Math.sin(k * 20)) * 2 : 0)), dx = loose && k >= 1 ? wave(s.t, 1.8) * (px - 7) : 0, inner = half + px, top = 74, bot = 184;
  const wallAt = (sgn) => `<rect x="${sgn < 0 ? CX - inner - wall : CX + inner}" y="${top}" width="${wall}" height="${bot - top}" fill="${ORANGE}"/>`;
  return `${wallAt(-1)}${wallAt(1)}<rect x="${CX - inner - wall}" y="${bot - 14}" width="${(inner + wall) * 2}" height="14" fill="${ORANGE}"/>${[-62, 62].map((x) => `<rect x="${CX + x - 9}" y="140" width="18" height="${bot - 14 - 140}" fill="#c9650f"/>`).join("")}
    ${g(CX + dx, y, `<rect x="${-half}" y="0" width="${half * 2}" height="10" rx="1.5" fill="#0b6844"/><rect x="-60" y="-13" width="34" height="13" fill="${DARK}"/><rect x="-8" y="-9" width="22" height="9" fill="${DARK}"/><rect x="40" y="-16" width="26" height="16" rx="2" fill="${STEEL}"/>`)}
    ${k >= 1 ? (fits ? (loose ? "" : yes(CX, 34, 1.3)) : `${no(CX - half, 72, 1)}${no(CX + half, 72, 1)}`) : ""}
    ${dim(CX - half, 22, CX + half, 22, "plata 60 mm", 1, -7)}
    ${T(CX, 203, `korpus tashqi o‘lchami: ${mm(60 + 2 * c + 2 * s.wall)} × ${mm(40 + 2 * c + 2 * s.wall)} mm`, { size: 14, w: 600 })}`;
}
function screw(s) {
  const Z = 21, r = (s.hole * Z) / 2, k = s.go === null ? 0 : clamp(s.go / 1.1), pass = s.hole >= 3.3 && s.hole <= 3.7, wide = s.hole > 3.7, tight = s.hole < 3.3;
  const deep = tight ? (s.hole <= 2.6 ? 26 : 12) : 78, y = 18 + ease(k) * deep, tilt = wide && k >= 1 ? wave(s.t, 0.9) * 5 : 0;
  return `<rect x="${CX - 130}" y="126" width="${130 - r}" height="34" fill="${ORANGE}"/><rect x="${CX + r}" y="126" width="${130 - r}" height="34" fill="${ORANGE}"/>${line(`M${CX - r} 126v34M${CX + r} 126v34`, { w: 2, s: "#8f4a09" })}
    ${g(CX, y, `<rect x="-${1.5 * Z}" y="28" width="${3 * Z}" height="86" fill="#9aa3a9"/><path d="${Array.from({ length: 11 }, (_, i) => `M-${1.5 * Z} ${34 + i * 7.5}l${3 * Z}-4`).join("")}" stroke="#5c6268" stroke-width="2"/><path d="M-${1.5 * Z} 114l8 8h${3 * Z - 16}l8-8z" fill="#7d868c"/><rect x="-56" y="0" width="112" height="28" rx="7" fill="${STEEL}"/><rect x="-14" y="0" width="28" height="11" fill="#5c6268"/>`, { r: tilt })}
    ${k >= 1 ? (pass ? yes(CX + 104, 60, 1.4) : tight ? no(CX + 104, 60, 1.4) : "") : ""}${T(CX - 128, 184, `teshik ${mm(s.hole)} mm`, { a: "start", w: 600 })}${T(CX + 128, 184, "vint 3 mm", { a: "end", f: SOFT })}`;
}

export default sim({
  label: "CAD eskizi, korpusga yig‘ish va vint teshigi", view: [360, 210],
  state: () => ({ mode: "sk", L: false, W: false, P: false, gapMm: 0, wall: 2, hole: 3, go: null }),
  controls: [
    { id: "mode", options: [["sk", "Eskiz"], ["box", "Korpus"], ["m3", "Vint"]], on: (s) => { s.go = null; } },
    { show: (s) => s.mode === "sk", pool: (s) => [["L", "Uzunlik 60 mm"], ["W", "Kenglik 40 mm"], ["P", "Markazga bog‘lash"]].map(([k, t]) => [k, t, s[k] ? "ok" : "quiet"]), pick: (s, k) => { s[k] = !s[k]; } },
    { id: "gapMm", label: "Plata va devor orasidagi tirqish", min: 0, max: 1.2, step: 0.1, fmt: (v) => `${mm(v)} mm`, show: (s) => s.mode === "box", on: (s) => { s.gapMm = Math.round(s.gapMm * 10) / 10; s.go = null; } },
    { id: "wall", label: "Devor qalinligi", min: 1.2, max: 3.2, step: 0.4, fmt: (v) => `${mm(v)} mm`, show: (s) => s.mode === "box", on: (s) => { s.wall = Math.round(s.wall * 10) / 10; } },
    { id: "hole", label: "Teshik diametri", min: 2.4, max: 4.2, step: 0.2, fmt: (v) => `${mm(v)} mm`, show: (s) => s.mode === "m3", on: (s) => { s.hole = Math.round(s.hole * 10) / 10; s.go = null; } },
    { btn: (s) => (s.mode === "box" ? "Yig‘ib ko‘rish" : "Vintni tushirish"), main: 1, show: (s) => s.mode !== "sk", on: (s) => { s.go = 0; } },
  ],
  live: (s) => s.mode === "sk" ? free(s) > 0 : s.go !== null,
  tick: (s, dt) => { if (s.go !== null) s.go += dt; },
  draw: (s) => ({ sk: sketch, box: drop, m3: screw })[s.mode](s),
  say(s) {
    if (s.mode === "sk") { const n = free(s); return n ? `Chiziqlar ko‘k va qimirlayapti: yana ${n} ta shart yetishmayapti.` : "<b>Eskiz to‘liq aniqlandi.</b> Endi u o‘zicha o‘zgarmaydi."; }
    if (s.go === null || s.go < 0.9) return s.mode === "box" ? "Tirqishni tanlang va platani tushirib ko‘ring." : "Teshikni tanlang va M3 vintni tushirib ko‘ring.";
    if (s.mode === "box") return s.gapMm < 0.3 ? "Plata tiqilib qoldi. Printer devorni biroz qalin chiqaradi, joy kerak." : s.gapMm > 0.7 ? "Plata kirdi, lekin qaltirab turibdi. Tirqish katta." : "<b>Joyiga tushdi.</b> Osongina kirdi va qaltiramaydi.";
    return s.hole <= 2.6 ? "Vint plastikka o‘zi rezba ochib kiryapti. Bu ham kerak bo‘ladi, lekin faqat qotirish uchun." : s.hole < 3.3 ? "Tiqilib qoldi: bosib chiqarilgan teshik chizmadagidan kichikroq bo‘ladi." : s.hole > 3.7 ? "Vint o‘tdi, lekin likillayapti." : "<b>Vint erkin o‘tdi.</b> M3 uchun 3,4 mm atrofi qulay.";
  },
  goals: [(s) => s.mode === "sk" && !free(s), { ok: (s) => s.mode === "box" && s.go > 1 && s.gapMm >= 0.3 && s.gapMm <= 0.7, hold: 300 }, { ok: (s) => s.mode === "m3" && s.go > 1.2 && s.hole >= 3.3 && s.hole <= 3.7, hold: 300 }],
});
