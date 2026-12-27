// Dasturlash 4-dars: sikl. 1000 ta buyruq bitta qatorda.
import * as L from "../lib.js";
const { W, H, INK, WHITE, LIT, GOLD, RED, OK, STEEL, SOFT, go, pop, show, mix, clamp, io, out, back, wave, rnd, g, box, dot, line, txt, word, tag, face, glow, rays, burst, check, cross, pcb, fill, led, robot, hand, finale } = L;

const MASK = "#50267f", TRACE = "#7544ad", CARD = "#3b1a61", DEEP = "#1f0c38", BLACK = "#15181b", PINK = "#ff9a8d";
const mono = (x, y, s, { size = 20, f = "#dfe5e8", a = "start", w = 600, o = 1 } = {}) => `<text x="${x.toFixed(2)}" y="${y.toFixed(2)}" font-family='"JetBrains Mono"' font-size="${size}" font-weight="${w}" fill="${f}" text-anchor="${a}" opacity="${o.toFixed(3)}" xml:space="preserve">${String(s).replace(/</g, "&lt;")}</text>`;
/** Bir qatorga bo'laklar: [matn, rang, fon] */
const parts = (x, y, size, list) => { let q = x; const cw = size * 0.6; return list.map(([s, f = "#dfe5e8", b, k = 1]) => { const r = (b ? box(q - 3, y - size * 1.0, s.length * cw + 6, size * 1.42, b, { r: size * 0.28 }) : "") + g(q + (s.length * cw) / 2, y, mono(0, 0, s, { size, f, a: "middle" }), { s: k }); q += s.length * cw; return r; }).join(""); };
const arrowRing = (x, y, r, turn, c = LIT, w = 14) => g(x, y, [0, 180].map((a) => `<g transform="rotate(${a})"><path d="M${r} 0A${r} ${r} 0 0 1 ${(-r * 0.86).toFixed(1)} ${(r * 0.5).toFixed(1)}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/><path d="M${(-r * 0.86 - w * 1.5).toFixed(1)} ${(r * 0.5 + w * 0.5).toFixed(1)}L${(-r * 0.86 - w * 0.15).toFixed(1)} ${(r * 0.5 - w * 1.45).toFixed(1)}L${(-r * 0.86 + w * 1.35).toFixed(1)} ${(r * 0.5 + w * 0.95).toFixed(1)}z" fill="${c}" stroke="${c}" stroke-width="3" stroke-linejoin="round"/></g>`).join(""), { r: turn });
/** 1000 ta LED: 25 x 40 */
const matrix = (y0, dy, on, k = 1) => { let a = "", b = ""; for (let j = 0; j < 40; j++) for (let i = 0; i < 25; i++) { const x = 18 + i * 13.5, y = y0 + j * dy, q = on(i, j); if (q > 0.5) a += `<circle cx="${x}" cy="${y.toFixed(1)}" r="4.6"/>`; else b += `<circle cx="${x}" cy="${y.toFixed(1)}" r="4"/>`; } return `<g opacity="${k}"><g fill="#6d2f5e">${b}</g><g fill="#ff3b2f" opacity=".28" transform="translate(0 0)">${a.replaceAll('r="4.6"', 'r="6.700"')}</g><g fill="#ff5b4a">${a}</g></g>`; };

/* 1: 1000 ta buyruq */
function hook(t) {
  const list = go(t, 1.95, 0.5, io), scroll = t < 2 ? 0 : 26 * (t - 2) + 190 * Math.max(0, t - 2.6) ** 1.45, no = go(t, 8.05, 0.35, io), min = Math.round(83 * go(t, 5.3, 1.1, io)), first = Math.floor(scroll / 27), fall = go(t, 8.35, 0.75, (k) => k * k);
  const rows = Array.from({ length: 19 }, (_, i) => { const n = first + i; return mono(56, 48 + i * 27 - (scroll % 27), `yoq(${n % 1000});`, { size: 19 }) + mono(42, 48 + i * 27 - (scroll % 27), n + 1, { size: 13, f: "#59626a", a: "end", w: 500 }); }).join("");
  return `${fill(DEEP)}${t < 2.6 ? matrix(24, 13.2, () => 0, 1 - 0.75 * list) : ""}
    ${t < 2.6 ? g(180, 292, box(-142, -100, 284, 176, "#1f0c38ee", { r: 26 }) + txt(0, 16, "1000", { size: 128, f: LIT }) + txt(0, 54, "ta LED", { size: 42 }), { s: pop(t, 0.02, 0.35), o: 1 - list }) : ""}
    ${list > 0 ? `<clipPath id="hk"><rect x="0" y="0" width="${W}" height="545"/></clipPath><g clip-path="url(#hk)"><g transform="translate(${(400 * (1 - list)).toFixed(1)} ${(700 * fall).toFixed(1)}) rotate(${(14 * fall).toFixed(1)} 180 300)">${box(10, 10, 340, 530, BLACK, { r: 16 })}<clipPath id="hr"><rect x="10" y="18" width="340" height="514"/></clipPath><g clip-path="url(#hr)">${rows}</g></g></g>` : ""}
    ${t > 3.55 ? g(252, 110, box(-88, -52, 176, 104, WHITE, { r: 18 }) + txt(0, -10, "1 ta buyruq", { size: 27, f: INK }) + txt(0, 30, "5 soniya", { size: 38, f: MASK }), { s: pop(t, 3.6), r: 3, o: 1 - no }) : ""}
    ${t > 5.25 ? g(180, 332, box(-150, -96, 300, 186, RED, { r: 26 }) + txt(0, 30, min, { size: 150 }) + txt(0, 74, "daqiqa ish!", { size: 40, f: LIT }), { s: pop(t, 5.3) * (1 - no), r: -3 + 1.5 * wave(t, 1.4) }) : ""}
    ${t > 8.1 ? g(180, 280, rays(0, 0, 1, 118, 190, "#6a3aa0", 18, t * 16) + txt(0, -8, "Yo‘q,", { size: 84, f: LIT }) + txt(0, 66, "rahmat!", { size: 84, f: LIT }), { s: pop(t, 8.15) }) : ""}`;
}

/* 2: sikl */
function cycle(t) {
  const ang = -90 + 210 * Math.max(0, t - 9.6), R = 108, q = (ang * Math.PI) / 180, laps = Math.max(0, Math.floor((ang + 90) / 360 + 0.5)), spin = t > 9.6;
  return `${pcb(MASK, TRACE, { shift: -3 * (t - 9.3), pads: false })}
    ${t < 12.3 ? word(t, 9.5, 180, 76, "Kompyuter takrorlasin", { size: 37, o: 1 - go(t, 12.05, 0.25) }) : ""}
    ${t > 12.4 ? g(180, 92, txt(0, 0, "Sikl", { size: 88, f: LIT }), { s: pop(t, 12.65) }) : ""}
    ${g(180, 292, `<circle r="${R}" fill="none" stroke="${CARD}" stroke-width="34"/>` + arrowRing(0, 0, R, t * 70, "#8a55c4", 10) + txt(0, -8, laps, { size: 84 }) + txt(0, 34, "marta", { size: 34, f: "#cdb8e6" }) + (spin ? g(R * Math.cos(q), R * Math.sin(q), robot, { s: 1.5, r: ang + 180 }) : ""), { s: pop(t, 9.4, 0.5) })}
    ${Array.from({ length: 7 }, (_, i) => { const on = i < laps ? 1 : 0; return glow(42 + i * 46, 470, on, "#ff6a58", 28) + g(42 + i * 46, 474, led({ on }), { s: 0.8 }); }).join("")}`;
}

/* 3: uchta savol */
const Q = [[16.0, 17.3, "Qayerdan", "boshlaymiz?", "0", "int i = 0;"], [18.0, 19.7, "Qachongacha?", "", "10 dan kichik", "i < 10;"], [21.2, 23.0, "Har safar", "qancha?", "+1", "i = i + 1"]];
function ask(t) {
  return `${pcb(MASK, TRACE, { shift: -2 * (t - 14), pads: false })}
    ${g(180, 120, box(-164, -96, 328, 186, BLACK, { r: 18 }) + mono(-146, -52, "for (", { size: 27, f: "#c9a6ff" }) + mono(-146, 76, ") { yoq(i); }", { size: 27, f: "#c9a6ff" }) + Q.map(([a, b, , , , c], i) => { const y = -20 + i * 32, k = go(t, b, 0.35, L.lin), now = t >= a && t < (Q[i + 1]?.[0] ?? 99); return (now ? box(-122, y - 24, 268, 32, k > 0 ? LIT : "#ffffff22", { r: 7 }) : "") + (k > 0 ? mono(-114, y, c.slice(0, Math.ceil(c.length * k)), { size: 27, f: now ? INK : "#dfe5e8" }) : mono(-114, y, "?", { size: 27, f: now ? LIT : "#6a737b" })); }).join(""), { s: pop(t, 13.95, 0.5) })}
    ${t < 16 ? g(180, 390, txt(0, 0, "3", { size: 210, f: LIT }) + txt(0, 56, "ta savol", { size: 50 }), { s: pop(t, 14.2), o: 1 - go(t, 15.75, 0.25) }) : ""}
    ${Q.map(([a, b, s1, s2, val], i) => g(180, 276 + i * 102, box(-164, -45, 328, 90, t >= a && t < (Q[i + 1]?.[0] ?? 99) ? "#6a35a3" : CARD, { r: 18 }) + dot(-134, 0, 20, LIT) + txt(-134, 9, i + 1, { size: 27, f: INK }) + txt(-102, s2 ? -6 : 9, s1, { size: 27, a: "start" }) + (s2 ? txt(-102, 24, s2, { size: 27, a: "start" }) : "") + (t > b ? (i === 1 ? g(116, 0, txt(0, -4, "10 dan", { size: 32, f: LIT }) + txt(0, 28, "kichik", { size: 32, f: LIT }), { s: pop(t, b) }) : g(106, 18, txt(0, 0, val, { size: 58, f: LIT }), { s: pop(t, b) })) : ""), { s: pop(t, a - 0.05) })).join("")}`;
}

/* 4: ishlaydi */
const T = [24.8, 25.6, 26.5, 27.1, 27.8, 28.5, 29.1, 29.9, 30.7, 31.4, 33.1];
const spot = (i) => [42 + (i % 5) * 69, i < 5 ? 62 : 164];
const lamps = (t, on, jump = () => 0) => Array.from({ length: 10 }, (_, i) => { const [x, y] = spot(i), k = on(i); return g(0, -jump(i), glow(x, y - 8, k, "#ff6a58", 40) + g(x, y - 6, led({ on: k }), { s: 0.88 }) + txt(x + 24, y + 38, i, { size: 23, f: k ? LIT : "#9d86b8", a: "start" })); }).join("");
function run(t) {
  let i = -1; T.forEach((a, k) => { if (t >= a) i = k; });
  const a0 = T[Math.max(0, i)], a1 = T[i + 1] ?? a0 + 1, frac = i < 0 ? 0 : i >= 10 ? 0 : clamp((t - a0) / Math.min(a1 - a0, 1.0)), ang = -90 + 360 * frac, R = 92, q = (ang * Math.PI) / 180, n = Math.max(0, i), ph = i < 0 ? -1 : i >= 10 ? 0 : Math.floor(frac * 4);
  const ask2 = go(t, 33.75, 0.35, io), end2 = go(t, 36.5, 0.35, io), last = t > 37.5, seg = (k) => (ph === k && t < 36.5 ? LIT : undefined), node = (deg, s, k, w = 92) => { const r = (deg * Math.PI) / 180, on = ph === k; return g(R * Math.cos(r) * (Math.abs(Math.cos(r)) > 0.5 ? 1.08 : 1), R * Math.sin(r), box(-w / 2, -19, w, 38, on ? LIT : "#7a4bb0", { r: 11 }) + (s.includes("(") || s.includes("<") ? mono(0, 7, s, { size: 20, f: on ? INK : WHITE, a: "middle" }) : txt(0, 8, s, { size: 24, f: on ? INK : WHITE }))); };
  return `${pcb(MASK, TRACE, { pads: false })}${lamps(t, (k) => (k <= i && k < 10 ? 1 : 0), (k) => (last ? 12 * Math.max(0, Math.sin((t - 37.55 - k * 0.05) * 9)) * Math.max(0, 1 - (t - 37.55 - k * 0.05) * 1.3) * (t > 37.55 + k * 0.05 ? 1 : 0) : 0))}
    ${box(14, 222, 332, 44, BLACK, { r: 12 })}${parts(23, 251, 17.4, [["for (", "#c9a6ff"], ["i = 0", t > 24 && i < 0 ? INK : undefined, t > 24 && i < 0 ? LIT : undefined], ["; "], ["i < 10", seg(0) ? INK : undefined, seg(0)], ["; "], ["i = i + 1", seg(3) ? INK : undefined, seg(3)], [")", "#c9a6ff"]])}
    ${t < 24.75 ? g(180, 410, txt(0, 20, "Ketdik!", { size: 78, f: LIT }), { s: pop(t, 23.98), o: 1 - go(t, 24.6, 0.12) }) : ""}
    ${t > 24.6 && ask2 < 1 ? g(180, 406, `<circle r="${R}" fill="none" stroke="${CARD}" stroke-width="22"/>` + g(0, 0, txt(0, 28, n, { size: 84, f: LIT }) + mono(0, -34, "i", { size: 26, f: "#cdb8e6", a: "middle" }), { s: 1 + 0.16 * show(t, a0, a0 + 0.22, 0.09) }) + dot(R * Math.cos(q), R * Math.sin(q), 10, LIT) + node(-90, `${n}<10?`, 0, 96) + node(0, "ha", 1, 58) + node(90, `yoq(${Math.min(9, n)})`, 2, 98) + node(180, "+1", 3, 58), { s: pop(t, 24.65), o: 1 - ask2 }) : ""}
    ${ask2 > 0 && end2 < 1 ? g(180, 400, box(-158, -100, 316, 200, CARD, { r: 24, s: t > 35.7 ? RED : "#8a55c4", sw: 5 }) + mono(0, -8, "10<10?", { size: 62, f: WHITE, a: "middle" }) + txt(0, 46, "10 soni 10 dan kichikmi?", { size: 25, f: "#cdb8e6", o: 1 - go(t, 35.65, 0.15) }) + (t > 35.75 ? g(0, 52, box(-86, -36, 172, 66, RED, { r: 16 }) + txt(0, 14, "Yo‘q!", { size: 50 }), { s: mix(2, 1, go(t, 35.75, 0.2)), o: go(t, 35.75, 0.1), r: -4 }) : ""), { s: ask2 * (1 - end2) }) : ""}
    ${t > 36.45 ? g(180, 366, txt(0, 0, "Sikl tugadi", { size: 58, f: LIT }), { s: pop(t, 36.6) }) : ""}${t > 37.5 ? g(180, 452, box(-134, -44, 268, 84, OK, { r: 20 }) + txt(0, 15, "10 ta LED yondi", { size: 37 }), { s: pop(t, 37.6) }) : ""}`;
}

/* 5: 10 ni 1000 ga */
function thousand(t) {
  const flip = go(t, 40.3, 0.9, io), lit = Math.max(0, t - 42.35) * 1500, big = t > 41.4, lift = go(t, 41.75, 0.5, io), n = flip <= 0 ? "10" : flip >= 1 ? "1000" : String(Math.round(10 * Math.pow(100, flip)));
  return `${fill(DEEP)}${t > 41.6 ? matrix(118, 10.8, (i, j) => (Math.hypot((i - 12) * 13.5, (j - 19.5) * 10.8) < lit * 0.35 ? 1 : 0), lift) : ""}
    ${t < 42.3 ? g(180, 150, txt(0, 0, "1000 ta kerakmi?", { size: 45, f: LIT }), { s: pop(t, 39.0), o: 1 - go(t, 41.6, 0.3) }) : ""}
    ${g(180, mix(290, 56, lift), box(-164, -36, 328, 72, BLACK, { r: 16, s: flip > 0 && !big ? LIT : "none", sw: 4 }) + parts(-((5 + n.length) * 21.6) / 2, 12, 36, [["i < ", "#dfe5e8"], [n, INK, LIT, 1 + 0.25 * Math.sin(clamp((t - 40.2) / 1.1) * 3.14)], [";"]]), { s: mix(1, 0.94, lift) })}
    ${t > 40.2 && t < 42 ? g(180, 400, txt(0, 0, "faqat bitta son", { size: 38 }) + txt(0, 44, "o‘zgardi", { size: 38 }), { s: pop(t, 41.1), o: 1 - go(t, 41.7, 0.25) }) : ""}
    ${t > 42.5 ? g(180, 330, box(-124, -66, 248, 118, LIT, { r: 26 }) + txt(0, 26, "Mana!", { size: 86, f: INK }), { s: pop(t, 42.55), r: -4 }) : ""}`;
}

/* 6: 0 qo'shilsa */
function forever(t) {
  const bad = go(t, 44.9, 0.3), laps = t < 46 ? 0 : Math.floor((t - 46) * 3 + (t - 46) ** 3.1), sp = t < 46 ? 0 : (t - 46) * 260 + 60 * Math.max(0, t - 48) ** 2, danger = 0.5 + 0.5 * wave(t, 0.8);
  return `${fill(L.hex(DEEP, "#4a0f22", go(t, 45.0, 0.8) * (0.55 + 0.45 * danger)))}
    ${t < 44.4 ? g(180, 90, `<path d="M0 -58L64 50H-64z" fill="${LIT}" stroke="${LIT}" stroke-width="12" stroke-linejoin="round"/>` + txt(0, 40, "!", { size: 92, f: INK }), { s: pop(t, 43.3) * (1 - go(t, 44.2, 0.2)) }) : ""}
    ${g(180, mix(240, 66, go(t, 44.2, 0.4, io)), box(-164, -36, 328, 72, BLACK, { r: 16, s: bad > 0 ? RED : "none", sw: 4 }) + parts(-97, 12, 36, [["i = i + "], [bad > 0 ? "0" : "1", bad > 0 ? WHITE : INK, bad > 0 ? RED : LIT, 1 + 0.35 * Math.sin(clamp((t - 44.9) / 0.5) * 3.14)]]), {})}
    ${t > 45.8 ? g(180, 300, `<circle r="122" fill="none" stroke="#7a4bb0" stroke-width="16"/><circle r="122" fill="none" stroke="#a678dc" stroke-width="16" stroke-dasharray="6 32" transform="rotate(${(-sp).toFixed(1)})"/>${line("M-70 168L0 0L70 168", "#7a4bb0", 14)}<circle r="13" fill="${GOLD}"/>` + g(4 * wave(t, 6), 62 + 3 * wave(t, 9), `${robot.replace(/<circle cx="-6" cy="-8" r="4.200"[\s\S]*?<path d="M0-17v-6"/, `${[-6, 6].map((x) => `<g transform="translate(${x} -8) rotate(${(t * 420) % 360})"><path d="M0 0a1.500 1.500 0 0 1 2 1.500a3 3 0 0 1-4 1.500a4 4 0 0 1-0.500-5.500a5 5 0 0 1 6.500 0" fill="none" stroke="#15181b" stroke-width="1.500"/></g>`).join("")}<path d="M0-17v-6"`)}`, { s: 2.5, r: 5 * wave(t, 3) }), { s: pop(t, 45.85) }) : ""}
    ${t > 45.9 && t < 50.3 ? tag(76, 156, "i = 0", { f: WHITE, c: INK, size: 32, k: pop(t, 46.25) }) : ""}${t > 47.7 && t < 50.3 ? tag(272, 156, "0 &lt; 10", { f: OK, size: 30, k: pop(t, 47.85), w: 130 }) : ""}
    ${t > 46.2 && t < 50.3 ? g(180, 514, txt(0, 0, `${String(Math.min(99999, laps)).replace(/\B(?=(\d{3})+(?!\d))/g, " ")}-aylanish`, { size: 42, f: LIT }), { s: 1 }) : ""}
    ${t > 50.25 ? g(180, 147, txt(0, 0, "Abadiy sikl", { size: 56, f: PINK }), { s: pop(t, 50.35) }) + g(180, 506, `<path d="M0 0C-20 -34 -72 -34 -72 0S-20 34 0 0S72 -34 72 0S20 34 0 0z" fill="none" stroke="${LIT}" stroke-width="15"/>`, { s: 0.92 * pop(t, 50.5) }) : ""}`;
}

/* 7: xulosa va ilova */
const codeArt = (s) => box(-42, -24, 84, 48, BLACK, { r: 10 }) + mono(0, 9, s, { size: s.length > 5 ? 20 : 25, f: LIT, a: "middle" });
function end(t) {
  const two = t > 59.15, r1 = 57.75, r2 = 59.65, val = [0, 10, two ? 2 : 1], on = (i) => (t < r1 ? 0 : t < 59.2 ? (t > r1 + i * 0.05 ? 1 : 0) : t < r2 ? 0 : i % 2 === 0 && t > r2 + i * 0.05 ? 1 : 0), tapped = [57.7, 59.1, 59.6].some((a) => Math.abs(t - a) < 0.12);
  const hx = t < 58.6 ? 30 : t < 59.3 ? mix(30, 66, go(t, 58.6, 0.4, io)) : mix(66, 30, go(t, 59.25, 0.3, io)), hy = t < 58.6 ? 146 : t < 59.3 ? mix(146, 84, go(t, 58.6, 0.4, io)) : mix(84, 146, go(t, 59.25, 0.3, io));
  const app = () => `${box(-86, -114, 172, 92, INK, { r: 11 })}${Array.from({ length: 10 }, (_, i) => { const x = -66 + (i % 5) * 33, y = i < 5 ? -94 : -50, k = on(i); return glow(x, y, k, "#ff6a58", 17) + dot(x, y, 10, k ? "#ff4b3c" : "#6f2a28") + txt(x, y + 24, i, { size: 13, f: k ? LIT : "#8d979f" }); }).join("")}
    ${["boshi", "chegara", "qadam"].map((s, i) => { const x = -58 + i * 58, hi = i === 2 && two; return txt(x, 6, s, { size: 17, f: SOFT }) + box(x - 25, 16, 50, 56, hi ? LIT : "#dfe5e1", { r: 10 }) + txt(x, 55, val[i], { size: 33, f: INK }); }).join("")}
    ${box(-84, 108 + (tapped && !(Math.abs(t - 59.1) < 0.12) ? 3 : 0), 168, 46, MASK, { r: 12 })}<path d="M-74 ${122}v18l15 -9z" fill="#fff"/>${txt(-50, 138, "Ishga tushirish", { size: 20, a: "start" })}${(t > 58.2 && t < 58.9) || t > 60.2 ? check(74, -116, pop(t, t > 60 ? 60.25 : 58.25), 15) : ""}${hand(hx, hy + (tapped ? 0 : 8), { o: go(t, 57.0, 0.2) })}`;
  return finale(t, { at: 51.75, turn: 55.35, mask: MASK, trace: TRACE, card: CARD, y0: 178, gap: 144, title: "LEDlarni yoqing", body: app, sign: "O‘rgan: Dasturlash, 4-dars", signAt: 61.0, rows: [
    { at: 52.8, art: codeArt("i=0"), a: "Boshlanish", b: "qayerdan?" }, { at: 53.7, art: codeArt("i<10"), a: "Shart", b: "qachongacha?" }, { at: 54.4, art: codeArt("+1"), a: "Qadam", b: "qanchadan?" }] });
}

export default (words) => L.film([
  { at: 0, draw: hook },
  { at: 9.25, draw: cycle, enter: "circle", cx: 180, cy: 290 },
  { at: 13.85, draw: ask, enter: "up" },
  { at: 23.85, draw: run, enter: "left" },
  { at: 38.85, draw: thousand, enter: "cut" },
  { at: 43.2, draw: forever, enter: "cut" },
  { at: 51.65, draw: end, enter: "circle", cy: 300 },
], words, 62.5);
export const poster = 6.7;
export const music = 0.2;
export const sounds = [
  [0.05, "boom", 0.5], [1.95, "whoosh"], ...Array.from({ length: 9 }, (_, i) => [2.3 + i * 0.13, "key"]), [3.6, "pop"], [5.3, "count", 1.1], [6.45, "horn"], [8.15, "ding", 0], [8.4, "whoosh"],
  [9.25, "whoosh"], [9.5, "pop"], ...[0, 1, 2].map((i) => [10.45 + i * 1.71, "click"]), [12.65, "win"], [13.85, "whoosh"], [14.2, "pop"], [16.0, "pop"], [17.3, "ding", 1], [18.0, "pop"], [19.7, "ding", 2], [21.2, "pop"], [23.0, "ding", 3],
  [23.98, "pop"], ...T.slice(0, 10).map((a, i) => [a, "blip", i]), [33.1, "blip", 10], [33.8, "swipe"], [35.75, "fail"], [36.6, "pop"], [37.6, "win"],
  [38.85, "whoosh"], [39.0, "pop"], [40.3, "count", 0.9], [41.2, "ding", 3], [41.75, "swipe"], [42.4, "flood", 0.9], [42.55, "win"],
  [43.2, "horn"], [44.2, "swipe"], [44.9, "fail"], [45.85, "pop"], ...Array.from({ length: 12 }, (_, i) => [46.3 + i * 0.33, "tick"]), [50.35, "fail"],
  [51.65, "whoosh"], [52.8, "pop"], [53.7, "pop"], [54.4, "pop"], [55.3, "swipe"], [57.7, "click"], [57.8, "ding", 2], [59.1, "click"], [59.6, "click"], [59.75, "win"], [61.0, "pop"],
];
