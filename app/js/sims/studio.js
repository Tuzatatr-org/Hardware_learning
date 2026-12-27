// Yorug'lik va ovoz: chapda xona tepadan, o'ngda telefon ekrani. Odamni buring, chiroqni suring, mikrofonni yaqinlashtiring.
import { sim } from "./kit.js";
import { T, box, line, dot, g, phone, scope, wave, clamp, mix, ease, INK, SOFT, ACC, BG, DARK, STEEL, YEL, ORANGE, GREEN, RED } from "../draw.js";

const RAD = Math.PI / 180, PX = 100, PY = 104;
// a: yorug'lik yuzga qaysi burchakdan tushadi, 0 = ro'para, + = rasmning o'ng tomonidan
const halves = (a, fill = 0) => [-45, 45].map((n) => clamp(0.16 + fill * 0.45 * (Math.cos((a - n) * RAD) < 0.3) + 0.84 * Math.max(0, Math.cos((a - n) * RAD))));
const pct = (h) => Math.round(clamp((h[0] + h[1]) / 1.508) * 100);
const SHADE = [30, 35, 48], lit = (c, k) => `rgb(${c.map((v, i) => Math.round(mix(SHADE[i], v, clamp(k)))).join(",")})`; // soyada rang ko'kish kulrangga o'tadi
const RATIO = (d) => 300 / d;

/** Telefon ekranidagi portret */
function face([l, r], o) {
  const avg = (l + r) / 2, SK = [250, 196, 150], shirt = [70, 124, 196];
  return `<defs><linearGradient id="stF"><stop offset=".22" stop-color="${lit(SK, l)}"/><stop offset=".78" stop-color="${lit(SK, r)}"/></linearGradient><linearGradient id="stS"><stop offset=".2" stop-color="${lit(shirt, l)}"/><stop offset=".8" stop-color="${lit(shirt, r)}"/></linearGradient><clipPath id="stC"><rect x="6" y="12" width="120" height="172" rx="6"/></clipPath></defs>
    <g clip-path="url(#stC)"><rect x="6" y="12" width="120" height="172" fill="${lit(o.wall, o.k)}"/>${o.win !== null ? `<g transform="translate(${o.win.toFixed(1)} 0)"><rect x="24" y="26" width="84" height="92" fill="#fffdf0"/><path d="M24 26h84v92h-84zM66 26v92M24 72h84" stroke="#e9dfc2" stroke-width="5" fill="none"/></g><rect x="6" y="12" width="120" height="172" fill="#fffbe0" opacity="${(0.25 * clamp(1 - Math.abs(o.win) / 90)).toFixed(2)}"/>` : ""}
    ${o.rim ? `<ellipse cx="66" cy="88" rx="35" ry="43" fill="#ffe9a8"/>` : ""}<path d="M14 190C16 146 40 138 66 138S116 146 118 190z" fill="url(#stS)"/><rect x="55" y="112" width="22" height="32" rx="9" fill="${lit(SK, avg * 0.82)}"/><ellipse cx="66" cy="88" rx="30" ry="38" fill="url(#stF)"/>
    <path d="M35 86C30 48 48 42 66 42S102 48 97 86C94 70 88 64 66 64S38 70 35 86z" fill="${lit([92, 62, 44], Math.max(0.35, avg))}"/>${[54, 78].map((x, i) => `<ellipse cx="${x}" cy="88" rx="3.600" ry="4.600" fill="${lit([44, 32, 28], Math.max(0.3, i ? r : l))}"/>`).join("")}
    <path d="M54 104Q66 ${avg > 0.5 ? 114 : 106} 78 104" stroke="${lit([150, 62, 52], Math.max(0.35, avg))}" stroke-width="3.500" fill="none" stroke-linecap="round"/></g>`;
}
/** Tepadan ko'rinish: odam d burchakka qarab turibdi (0 = pastga) */
const person = (r) => g(PX, PY, `<ellipse rx="31" ry="15" fill="#467cc4" stroke="${INK}" stroke-width="2.500"/><path d="M-6 13L0 26L6 13z" fill="#fac496" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/><circle r="16" fill="#5c3e2c" stroke="${INK}" stroke-width="2.500"/>`, { r });
const camera = (r) => g(PX, PY, `<path d="M0 60L-26 18H26z" fill="${ACC}" opacity=".13"/><rect x="-13" y="60" width="26" height="9" rx="3" fill="${DARK}" stroke="${INK}" stroke-width="1.500"/><circle cy="60" r="3.500" fill="#6ea8ff"/>`, { r });

const SC = {
  win: { say: (s) => (s.a < 50 ? "Deraza orqada. Telefon yorug‘ derazaga moslashadi, yuz esa qorayib qoladi." : s.a < 140 ? "Yorug‘lik yondan tushyapti: yuzning yarmi soyada." : "Deraza ro‘parada: yuz yorug‘, ko‘zlar yaxshi ko‘rinadi.") },
  lamp: { say: (s) => (s.l > 110 ? "Chiroq orqada: faqat chetlari yaltiraydi, yuz qorong‘i." : s.l > 65 ? "Chiroq yondan: yuzning yarmi butunlay qorong‘i." : s.l >= 25 ? (s.paper ? "Oq qog‘oz yorug‘likni qaytarib, soyani yumshatdi." : "Yuz yorug‘, yengil soya unga hajm beradi. Aynan shu kerak.") : "Chiroq ro‘parada: yuz yorug‘, lekin yassi ko‘rinadi.") },
  mic: { say: (s) => (s.d > 60 ? "Uzoqdan yozilgan ovoz xona shovqiniga ko‘milib ketadi." : s.d > 30 ? "Yaxshiroq. Yana yaqinlashtirsa, shovqin deyarli yo‘qoladi." : "Ovoz aniq. Mikrofonni ko‘krakka, kadrdan tashqariga yashirsa bo‘ladi.") },
};

export default sim({
  label: "Xonaning tepadan ko‘rinishi va telefon ekrani", view: [360, 206],
  state: () => ({ scene: "win", a: 0, l: 135, d: 150, paper: false, turn: 0 }),
  controls: [
    { id: "scene", options: [["win", "Deraza"], ["lamp", "Chiroq"], ["mic", "Mikrofon"]], show: (s) => s.stage > 2 },
    { id: "a", label: "Deraza qayerda", min: 0, max: 180, step: 5, fmt: (v) => (v < 50 ? "orqada" : v < 140 ? "yonda" : "ro‘parada"), show: (s) => s.scene === "win" },
    { id: "l", label: "Chiroq burchagi", min: 0, max: 180, step: 5, fmt: (v) => `${v}°`, show: (s) => s.scene === "lamp" },
    { toggle: "Soya tomonga oq qog‘oz qo‘yish", id: "paper", show: (s) => s.scene === "lamp" && s.stage > 1 },
    { id: "d", label: "Mikrofongacha", list: [150, 120, 100, 80, 60, 50, 40, 30, 20, 15], fmt: (v) => `${v} sm`, show: (s) => s.scene === "mic" },
  ],
  live: true,
  tick(s, dt) { const to = s.scene === "win" ? s.a : 0; s.turn += (to - s.turn) * Math.min(1, dt * 9); },
  draw(s) {
    if (s.scene === "mic") {
      const amp = 38 * (15 / s.d), x = 96 + s.d * 0.92, talk = 0.55 + 0.45 * Math.abs(wave(s.t, 1.1));
      const w = Array.from({ length: 87 }, (_, i) => { const u = s.t * 3 + i * 0.16, env = Math.abs(Math.sin(u * 0.55)) * Math.abs(Math.sin(u * 0.21 + 1)); const y = Math.sin(u * 5.1) * env * amp + Math.sin(i * 7.7 + s.t * 40) * 2.4 + Math.sin(i * 3.1 + s.t * 57) * 1.6; return `${i ? "L" : "M"}${8 + i * 4} ${(158 + y).toFixed(1)}`; }).join("");
      return `<circle cx="52" cy="46" r="30" fill="#fac496" stroke="${INK}" stroke-width="2.500"/><path d="M24 40C18 12 40 8 54 10S86 22 80 40C70 32 40 30 24 40z" fill="#5c3e2c"/><circle cx="66" cy="42" r="3.500" fill="#2c201c"/><path d="M78 46l7 5 -6 3" stroke="${INK}" stroke-width="2.500" fill="none" stroke-linejoin="round"/><ellipse cx="73" cy="62" rx="5" ry="${(2 + 5 * talk).toFixed(1)}" fill="#8a2f28"/>
        ${[0, 1, 2, 3, 4].map((i) => { const k = (s.t * 0.7 + i / 5) % 1, r = 14 + k * 190; return `<path d="M${(80 + r * 0.8).toFixed(1)} ${(60 - r * 0.32).toFixed(1)}A${r.toFixed(1)} ${r.toFixed(1)} 0 0 1 ${(80 + r * 0.8).toFixed(1)} ${(60 + r * 0.32).toFixed(1)}" fill="none" stroke="${ACC}" stroke-width="${(5 * (1 - k) + 1).toFixed(1)}" opacity="${((1 - k) * 0.75).toFixed(2)}" stroke-linecap="round"/>`; }).join("")}
        <g transform="translate(${x.toFixed(1)} 60)"><path d="M12 0H60" stroke="${INK}" stroke-width="3" stroke-linecap="round"/><rect x="-3" y="-9" width="25" height="18" rx="9" fill="${DARK}" stroke="${INK}" stroke-width="2"/><path d="M4 -7V7M10 -8V8" stroke="${STEEL}" stroke-width="1.500"/></g>${T(Math.max(120, (88 + x) / 2), 102, `${s.d} sm`, { size: 15, w: 700 })}${line(`M84 86H${x}`, { w: 2, s: SOFT, d: "2 6" })}
        <rect x="4" y="112" width="352" height="90" rx="10" fill="#10171a"/><path d="${w}" stroke="${amp > 16 ? "#46d492" : amp > 8 ? "#e8c35a" : "#ff8f7a"}" stroke-width="2.200" fill="none" stroke-linejoin="round"/>${T(16, 130, "yozilgan ovoz", { size: 13, a: "start", f: "#8b9399" })}`;
    }
    const night = s.scene === "lamp", sun = 180 - s.turn, a = night ? s.l : sun, h = halves(a, night && s.paper ? 1 : 0), la = s.l * RAD, lx = PX + Math.sin(la) * 72, ly = PY + Math.cos(la) * 72;
    const wx = -(s.turn * 1.9);
    return `<rect x="6" y="8" width="190" height="192" rx="6" fill="${night ? "#2b3036" : BG}" stroke="${INK}" stroke-width="4"/>
      <rect x="54" y="4" width="92" height="9" fill="${night ? "#5a6a80" : "#fff7c4"}" stroke="${INK}" stroke-width="2"/>${night ? "" : `<path d="M58 14H142L176 150H24z" fill="${YEL}" opacity=".42"/>`}
      ${night ? `<g transform="translate(${lx.toFixed(1)} ${ly.toFixed(1)}) rotate(${(180 - s.l).toFixed(1)})"><path d="M-9 6L-34 74H34L9 6z" fill="${YEL}" opacity=".5"/><rect x="-14" y="-9" width="28" height="15" rx="4" fill="${ORANGE}" stroke="${INK}" stroke-width="2.500"/></g>${s.paper ? `<g transform="translate(${PX - 58} ${PY + 26}) rotate(52)"><rect x="-24" y="-4" width="48" height="8" rx="2" fill="#fff" stroke="${INK}" stroke-width="2"/></g>` : ""}` : ""}
      ${camera(-s.turn)}${person(-s.turn)}${T(24, 190, night ? "kechasi" : "kunduzi", { size: 13, a: "start", f: night ? "#c9d1d6" : SOFT })}
      ${g(216, 4, phone(132, 196, face(h, night ? { wall: [150, 140, 126], k: 0.42, win: null, rim: s.l > 110 } : { wall: [226, 214, 194], k: mix(0.55, 0.95, ease((s.turn - 20) / 70)), win: s.turn < 62 ? wx : null, rim: false })))}`;
  },
  read(s) {
    if (s.scene === "mic") return [`${RATIO(s.d) < 10 ? RATIO(s.d).toFixed(1).replace(".0", "").replace(".", ",") : Math.round(RATIO(s.d))}×`, "ovoz shovqindan shuncha baland"];
    const h = halves(s.scene === "lamp" ? s.l : 180 - s.a, s.scene === "lamp" && s.paper ? 1 : 0);
    return [`${pct(h)}%`, "yuzga tushgan yorug‘lik"];
  },
  say: (s) => SC[s.scene].say(s),
  goals: [
    { ok: (s) => s.scene === "win" && s.a >= 140, hold: 900 },
    { ok: (s) => s.scene === "lamp" && s.l >= 25 && s.l <= 65, hold: 900 },
    { ok: (s) => s.scene === "mic" && s.d <= 30, hold: 700 },
  ],
  after(s, i, api) { if (i < 2) api.later(1300, () => { if (s.stage === i + 1) s.scene = ["lamp", "mic"][i]; }); },
});
