// Media 1-dars: uchdan bir qoidasi. Chiroyli kadr siri.
import * as L from "../lib.js";
const { W, H, INK, WHITE, LIT, GOLD, RED, OK, STEEL, SOFT, go, pop, show, mix, clamp, io, out, back, wave, rnd, g, box, dot, line, txt, word, tag, glow, rays, burst, check, cross, pcb, fill, person, phone, hand, finale } = L;

const MASK = "#b0202c", TRACE = "#d6454f", CARD = "#7c1420", DEEP = "#4a0b13", FW = 336, FH = 189, TX = FW / 6, TY = FH / 6;
let cid = 0;
/** Xona: kadr markazi (0,0) */
const room = `<rect x="-300" y="-260" width="600" height="340" fill="#cfdad4"/><rect x="-300" y="52" width="600" height="260" fill="#a7b6ac"/><rect x="-300" y="48" width="600" height="7" fill="#8fa196"/>
  <rect x="-146" y="-72" width="70" height="84" rx="4" fill="#f3f8f5"/><path d="M-111 -72V12M-146 -30h70" stroke="#b5c3bb" stroke-width="5"/>
  <rect x="62" y="-34" width="92" height="7" rx="2" fill="#8a6a48"/><rect x="70" y="-60" width="13" height="26" fill="#2c67c9"/><rect x="85" y="-66" width="11" height="32" fill="${GOLD}"/><rect x="98" y="-56" width="15" height="22" fill="#0b6844"/><rect x="121" y="-58" width="27" height="24" rx="3" fill="#4a5056"/><rect x="126" y="-53" width="17" height="11" fill="#9fe0c0"/>
  <path d="M-160 -150h320" stroke="#b5c3bb" stroke-width="4"/><path d="M-20 -262V-168" stroke="#5b646b" stroke-width="3"/><path d="M-44 -148a24 24 0 0 1 48 0z" fill="#e9bf2f"/>`;
const grid4 = (k = [1, 1, 1, 1], c = WHITE, w = 3, o = 0.95) => line(`M${-FW / 2} ${-TY}H${FW / 2}`, c, w, { k: k[0], o, cap: "butt" }) + line(`M${-FW / 2} ${TY}H${FW / 2}`, c, w, { k: k[1], o, cap: "butt" }) + line(`M${-TX} ${-FH / 2}V${FH / 2}`, c, w, { k: k[2], o, cap: "butt" }) + line(`M${TX} ${-FH / 2}V${FH / 2}`, c, w, { k: k[3], o, cap: "butt" });
/** Kadr: ex, ey = ko'zlar joyi; ox, oy = xonaning siljishi (kamera burilishi) */
function shot(x, y, k, { ex = 0, ey = 0, ps = 0.92, ox = 0, oy = 0, who = person, over = "", under = "", border = WHITE, bw = 5, rec = 1, o = 1, r = 0, inside = "" } = {}) {
  const id = `sh${++cid}`;
  return g(x, y, `<clipPath id="${id}"><rect x="${-FW / 2}" y="${-FH / 2}" width="${FW}" height="${FH}" rx="9"/></clipPath><g clip-path="url(#${id})">${inside || g(ox, oy, room) + under + g(ex - 15 * ps, ey, who, { s: ps })}${over}</g>${rec ? dot(-FW / 2 + 17, -FH / 2 + 17, 6, "#ff3b2f") + txt(-FW / 2 + 29, -FH / 2 + 23, "REC", { size: 17, f: INK, a: "start" }) : ""}<rect x="${-FW / 2}" y="${-FH / 2}" width="${FW}" height="${FH}" rx="9" fill="none" stroke="${border}" stroke-width="${bw}"/>`, { s: k, o, r });
}
const eyeMark = (ex, ey, ok, t) => `<circle cx="${ex}" cy="${ey}" r="${11 + 1.5 * wave(t, 1)}" fill="none" stroke="${ok ? "#35d07f" : LIT}" stroke-width="4"/>`;
const head = (t, at, n, s) => g(180, 64, box(-62, -27, 124, 50, WHITE, { r: 14 }) + txt(0, 10, `${n}-xato`, { size: 34, f: MASK }), { s: pop(t, at) }) + word(t, at + 0.75, 180, 122, s, { size: 34 });
/** Yonidan ko'rinish: telefon, ko'rish burchagi va odam */
const figure = `<circle cy="-40" r="13" fill="#e3ae86"/><path d="M-14 -42a14 14 0 0 1 28 0c-6 -5 -20 -6 -28 0z" fill="#2a201c"/><path d="M-15 -24h30l4 36h-38z" fill="#f2f4f2"/><rect x="-12" y="12" width="10" height="34" fill="#2b3238"/><rect x="2" y="12" width="10" height="34" fill="#2b3238"/>`;
const tilt = (a) => { const p = (d) => { const q = ((a + d) * Math.PI) / 180; return `${(92 + 214 * Math.cos(q)).toFixed(1)} ${(452 + 214 * Math.sin(q)).toFixed(1)}`; }; return `<path d="M92 452L${p(-11)}L${p(11)}z" fill="${LIT}" opacity=".33"/>` + line(`M92 452L${p(0)}`, LIT, 3, { dash: "2 9" }) + g(288, 492, figure) + g(80, 452, `<rect x="-9" y="-34" width="18" height="68" rx="5" fill="${INK}" stroke="#fff" stroke-width="3"/><circle cx="9" cy="0" r="5" fill="${LIT}"/>`, { r: a }); };

/* 1: ikkita video */
function hook(t) {
  const lines = go(t, 8.9, 0.7), pro = go(t, 5.7, 0.3), ask = go(t, 6.95, 0.35, io) * (1 - go(t, 8.55, 0.3, io)), sway = 1.4 * wave(t, 0.35);
  const chips = [[1.2, "telefon"], [2.4, "joy"], [3.4, "odam"]].map(([a, s], i) => g([68, 180, 292][i], 516, box(-52, -29, 104, 58, WHITE, { r: 13 }) + txt(0, -3, s, { size: 24, f: INK }) + txt(0, 20, "bir xil", { size: 21, f: MASK }), { s: pop(t, a) })).join("");
  return `${pcb(MASK, TRACE, { pads: false })}
    ${shot(180, 136, 0.98 * pop(t, 0.05, 0.4), { ex: 8, ey: 28 + sway, oy: 34 + sway, border: WHITE, over: pro > 0 ? `<rect x="-170" y="-96" width="340" height="192" fill="#3a0a10" opacity="${(0.5 * pro).toFixed(2)}"/>` : "" })}
    ${shot(180, 372, 0.98 * pop(t, 0.35, 0.4) * (1 + 0.03 * Math.sin(pro * 3.14)), { ex: -TX, ey: -TY + 0.4 * sway, oy: -8, border: pro ? LIT : WHITE, bw: pro ? 8 : 5, over: grid4([lines, lines, lines, lines], LIT, 4) })}
    ${tag(180, 254, "professional", { f: LIT, c: INK, size: 30, k: pop(t, 5.75) * (1 - ask) })}
    ${t < 6.9 ? chips : ""}
    ${ask > 0 ? `<rect width="${W}" height="${H}" fill="${DEEP}" opacity="${(0.72 * ask).toFixed(2)}"/>` + g(180, 278, box(-164, -58, 328, 96, DEEP, { r: 22 }) + txt(0, 11, "Siri nimada?", { size: 60, f: LIT }), { s: ask }) : ""}
    ${t > 9.2 ? word(t, 9.25, 180, 526, "4 ta chiziqda!", { size: 50, f: LIT }) : ""}`;
}

/* 2: to'qqizta bo'lak */
function thirds(t) {
  const k = [go(t, 10.9, 0.4, io), go(t, 11.2, 0.4, io), go(t, 11.9, 0.4, io), go(t, 12.2, 0.4, io)], who = pop(t, 14.0), slide = go(t, 16.4, 0.6, io), nums = Array.from({ length: 9 }, (_, i) => txt(-FW / 3 + (i % 3) * (FW / 3), -FH / 3 + Math.floor(i / 3) * (FH / 3) + 16, i + 1, { size: 48, f: MASK, o: go(t, 12.85 + i * 0.07, 0.12) * (1 - go(t, 13.9, 0.2)) })).join("");
  const pts = [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b], i) => g(a * TX, b * TY, `<circle r="13" fill="none" stroke="${LIT}" stroke-width="5"/><circle r="5" fill="${LIT}"/>`, { s: pop(t, 15.75 + i * 0.13) * (1 + 0.12 * wave(t, 1.3, i * 0.2)) })).join(""), bad = show(t, 14.75, 16.0, 0.15), ok = go(t, 17.0, 0.2);
  return `${pcb(MASK, TRACE, { shift: -2 * (t - 10), pads: false })}
    ${word(t, 10.35, 180, 92, t < 13 ? "Kadrni bo‘lamiz" : "9 ta bo‘lak", { size: 46 })}
    ${shot(180, 246, 1, { ex: mix(6, -TX, slide), ey: mix(6, -TY, slide), oy: -6, ox: 0, who: who > 0 ? person : "", ps: 0.92 * Math.max(0.01, who), border: ok ? "#35d07f" : WHITE, over: nums + grid4(k, WHITE, 4) + (t > 15.7 ? pts : "") })}
    ${bad > 0 ? cross(300, 186, bad, 30) : ""}
    ${tag(180, 392, "o‘rtaga emas", { f: DEEP, size: 34, k: pop(t, 14.85) * (1 - go(t, 15.65, 0.2)) })}
    ${t > 15.7 ? g(180, 400, txt(0, 0, "Chiziqlar", { size: 46, f: LIT }) + txt(0, 48, "kesishgan joyga", { size: 46, f: LIT }), { s: pop(t, 15.8) }) : ""}${check(180, 500, pop(t, 17.0), 26)}`;
}

/* 3: 1-xato */
function first(t) {
  const m = go(t, 21.7, 1.5, io), ey = mix(34, -TY, m), ok = t > 23.4, gap = show(t, 19.2, 21.4, 0.25), a = mix(-15, -2, m);
  const hatch = Array.from({ length: 16 }, (_, i) => line(`M${-FW / 2 - 60 + i * 26} ${-FH / 2 + 74}L${-FW / 2 + 14 + i * 26} ${-FH / 2}`, "#e2362e", 5, { o: 0.55 * gap })).join("");
  return `${pcb(MASK, TRACE, { shift: -2 * (t - 18), pads: false })}${head(t, 17.8, 1, ok && t > 24.7 ? "Darrov boshqacha!" : "Bosh ustida bo‘sh joy")}
    ${shot(180, 246, 1, { ex: 0, ey, oy: mix(40, -10, m), border: ok ? "#35d07f" : WHITE, under: gap > 0 ? hatch : "", over: grid4([1, 0, 0, 0], ok ? "#35d07f" : WHITE, 4, go(t, 22.6, 0.3)) + (t > 22.7 ? eyeMark(0, ey, ok, t) : "") + (gap > 0 ? line(`M108 ${-FH / 2 + 10}V${-FH / 2 + 66}M97 ${-FH / 2 + 22}L108 ${-FH / 2 + 9}L119 ${-FH / 2 + 22}M97 ${-FH / 2 + 54}L108 ${-FH / 2 + 67}L119 ${-FH / 2 + 54}`, RED, 6, { o: gap }) : "") })}
    ${t > 20.9 ? g(0, 0, tilt(a), { o: go(t, 20.95, 0.3) }) + tag(120, 384, "sal pastga", { f: LIT, c: INK, size: 26, k: pop(t, 21.9) * (1 - go(t, 24.6, 0.2)) }) : ""}${check(316, 340, pop(t, 23.5), 24)}${t > 24.75 ? burst(316, 340, t - 24.8, { r: 70, n: 12 }) : ""}`;
}

/* 4: 2-xato */
const bricks = (k) => { let s = ""; for (let j = 0; j < 10; j++) for (let i = 0; i < 3; i++) s += `<rect x="${118 + i * 30 - (j % 2) * 15}" y="${-FH / 2 + j * 20}" width="28" height="18" rx="2" fill="${(i + j) % 3 ? "#a9502f" : "#8f4126"}"/>`; return g(70 * (1 - k), 0, `<rect x="104" y="${-FH / 2}" width="80" height="${FH}" fill="#d8c2b4"/>` + s); };
function second(t) {
  const m = go(t, 32.25, 1.0, io), ex = mix(72, -TX, m), wall = go(t, 30.0, 0.35, io) * (1 - go(t, 31.9, 0.35, io)), ok = t > 33.2, sight = go(t, 27.6, 0.5), free = go(t, 33.6, 0.6, io), stop = wall > 0.5 ? 100 : FW / 2 - 6, far = ok ? mix(ex + 60, FW / 2 - 14, free) : stop;
  return `${pcb(MASK, TRACE, { shift: -2 * (t - 26), pads: false })}${head(t, 26.0, 2, ok ? "Oldida bo‘sh joy" : "Oldida joy yo‘q")}
    ${shot(180, 246, 1, { ex: ex - 5 * wall * (1 + 0.4 * wave(t, 4)), ey: -TY, ox: 0, oy: -8, border: ok ? "#35d07f" : WHITE, under: "", over: grid4([1, 1, 1, 1], WHITE, 2.5, 0.55) + (wall > 0 ? bricks(wall) : "") + (free > 0 ? box(TX - 46, -FH / 2 + 8, 150, FH - 16, "#35d07f", { r: 8, o: 0.24 * free }) : "") + (sight > 0 && (ok || t < 32.2) ? line(`M${(ex + 34).toFixed(1)} ${-TY}H${mix(ex + 36, far, sight).toFixed(1)}`, ok ? "#35d07f" : RED, 6, { dash: "2 11", off: -t * 30 }) + line(`M${(far - 12).toFixed(1)} ${-TY - 11}L${far.toFixed(1)} ${-TY}L${(far - 12).toFixed(1)} ${-TY + 11}`, ok ? "#35d07f" : RED, 6, { o: sight }) : "") })}
    ${wall > 0.3 ? g(180, 420, txt(0, 0, "Devorga tiralib", { size: 48, f: LIT }) + txt(0, 48, "qolgandek!", { size: 48, f: LIT }), { s: pop(t, 30.15) * (1 - go(t, 31.95, 0.2)) }) : ""}
    ${t > 32.2 ? g(180, 420, line("M96 0H-88M-62 -24L-92 0L-62 24", LIT, 13, { k: 1, o: 1 - go(t, 33.35, 0.2) }), { s: pop(t, 32.25) }) : ""}
    ${ok ? g(180, 424, txt(0, 0, "Chap chiziqda,", { size: 40 }) + txt(0, 46, "oldi ochiq", { size: 40, f: LIT }), { s: pop(t, 33.7) }) : ""}${check(316, 340, pop(t, 34.2), 24)}`;
}

/* 5: 3-xato */
const chipSharp = `<rect x="-170" y="-100" width="340" height="200" fill="#0b6844"/><path d="M-170 -58H-96M-170 -20H-96M-170 18H-96M96 -40H170M96 0H170M96 40H170M-40 -100V-76M20 -100V-76M-20 100V76M40 100V76" stroke="#1c8b5f" stroke-width="8"/>${[-54, -36, -18, 0, 18, 36, 54].map((y) => `<rect x="-104" y="${y - 5}" width="24" height="10" fill="#cfd5d9"/><rect x="80" y="${y - 5}" width="24" height="10" fill="#cfd5d9"/>`).join("")}<rect x="-84" y="-72" width="168" height="144" rx="7" fill="#1b1e21"/><circle cx="-64" cy="52" r="7" fill="#4a5056"/><path d="M-78 -66h156" stroke="#4a5056" stroke-width="3"/><text y="2" text-anchor="middle" font-family='"Barlow Semi"' font-weight="700" font-size="42" fill="#dfe5e8">ESP32</text><text y="34" text-anchor="middle" font-family='"JetBrains Mono"' font-weight="600" font-size="17" fill="#8d979f">WROOM-32</text>`;
const mosaic = (() => { let s = ""; const c = 21; for (let j = 0; j < 9; j++) for (let i = 0; i < 16; i++) { const x = -FW / 2 + i * c, y = -FH / 2 + j * c, mx = x + c / 2, my = y + c / 2, d = Math.max(Math.abs(mx) / 88, Math.abs(my) / 74), txtZone = Math.abs(my + 8) < 18 && Math.abs(mx) < 62; const base = d < 0.95 ? (txtZone ? [120 + rnd(i * 7 + j) * 60, 0] : [30 + rnd(i + j * 9) * 22, 0]) : d < 1.16 && Math.abs(mx) > Math.abs(my) ? [110 + rnd(i * 3 + j) * 50, 1] : [40, 2]; const v = base[0], col = base[1] === 0 ? [v, v + 3, v + 6] : base[1] === 1 ? [v * 0.8, v, v * 0.9] : [18 + rnd(i * 5 + j) * 22, 96 + rnd(i + j * 3) * 26, 70 + rnd(i + j) * 18]; s += `<rect x="${x}" y="${y}" width="${c + 0.6}" height="${c + 0.6}" fill="rgb(${col.map((q) => Math.round(q)).join(",")})"/>`; } return s; })();
const far = `<rect x="-200" y="-120" width="400" height="240" fill="#d9c7a5"/><path d="M-200 -30H200M-200 50H200" stroke="#c9b48d" stroke-width="5"/>`;
function third(t) {
  const z = go(t, 36.8, 0.9, io), blur = go(t, 38.7, 0.5), near = go(t, 41.2, 1.1, io), good = t > 41.2, k = good ? mix(0.17, 1, near) : mix(0.17, 1, z), px = mix(74, 196, near);
  const inside = far + g(0, 0, chipSharp, { s: k }) + (!good && z > 0.25 ? g(0, 0, mosaic, { o: Math.min(0.55 * z + 0.45 * blur, 1) }) : ""), done = t > 42.3;
  return `${pcb(MASK, TRACE, { shift: -2 * (t - 35), pads: false })}${head(t, 35.2, 3, good ? "Yaqinroq olib boring" : t > 38.6 ? "Rasm xira chiqadi" : "Raqamli zum")}
    ${shot(180, 246, 1, { inside, border: done ? "#35d07f" : WHITE, rec: 1 })}
    ${!good && t > 36.7 ? tag(180, 366, `${(1 + 9 * z).toFixed(0)}×`, { f: LIT, c: INK, size: 34, k: pop(t, 36.75) }) + g(180, 416, box(-112, -5, 224, 10, "#ffffff55", { r: 5 }) + box(-112, -5, 224 * z, 10, LIT, { r: 5 }) + dot(-112 + 224 * z, 0, 15, WHITE), { o: go(t, 36.75, 0.2) }) : ""}
    ${good ? g(0, 0, g(300, 470, `<rect x="-34" y="18" width="68" height="12" rx="3" fill="#0b6844"/><rect x="-17" y="2" width="34" height="16" rx="2" fill="${INK}" stroke="#8d979f" stroke-width="2"/>`) + `<path d="M${px + 14} 470L292 448V494z" fill="${LIT}" opacity=".35"/>` + g(px, 470, `<rect x="-11" y="-46" width="22" height="92" rx="6" fill="${INK}" stroke="#fff" stroke-width="4"/><circle cx="11" cy="0" r="6" fill="${LIT}"/>`) + line(`M${px - 62} 470H${px - 28}M${px - 42} 458L${px - 28} 470L${px - 42} 482`, LIT, 7, { o: 1 - near * 0.999 }), { o: go(t, 41.2, 0.25) }) : ""}
    ${done ? check(316, 340, pop(t, 42.35), 24) : ""}${!good && blur > 0.5 ? cross(316, 340, pop(t, 39.0), 24) : ""}`;
}

/* 6: to'r bandi */
function setting(t) {
  const on = go(t, 47.45, 0.25, io), tap = Math.abs(t - 47.4) < 0.14, open = go(t, 45.75, 0.5, io), prev = (k) => { const id = `pv${++cid}`; return `<clipPath id="${id}"><rect x="-93" y="-124" width="186" height="150"/></clipPath><g clip-path="url(#${id})">${g(0, -40, g(0, -10, room) + g(-31 - 11, -24, person, { s: 0.72 }), { s: 1 })}${line("M-93 -74H93M-93 -24H93M-31 -124V26M31 -124V26", WHITE, 3, { o: k })}</g>`; };
  const items = [["Sifat", "4K"], ["HDR", ""], ["To‘r", ""]].map(([a, b], i) => { const y = 52 + i * 46, sel = i === 2, k = i === 1 ? 1 : sel ? on : 0; return (sel ? box(-88, y - 21, 176, 42, on > 0.5 ? "#d9f2e2" : "#fff3c2", { r: 9 }) : "") + txt(-78, y + 8, a, { size: 25, f: INK, a: "start" }) + (b ? txt(78, y + 8, b, { size: 23, f: SOFT, a: "end" }) : box(30, y - 14, 50, 28, L.hex("#b9c2be", OK, k), { r: 14 }) + dot(44 + 22 * k, y, 11, WHITE)); }).join("");
  return `${pcb(MASK, TRACE, { shift: -2 * (t - 43), pads: false })}
    ${t < 45.6 ? word(t, 43.35, 180, 66, "Chiziqlar tayyor", { size: 44 }) : word(t, 45.8, 180, 66, "Kamera sozlamalari", { size: 38, f: LIT })}
    ${g(180, 316 + 460 * (1 - go(t, 43.05, 0.5, out)), phone(prev(on) + (open > 0 ? `<clipPath id="set"><rect x="-93" y="26" width="186" height="152" rx="14"/></clipPath><g clip-path="url(#set)">${g(0, 160 * (1 - open), items)}</g>` : txt(0, 92, "Sozlamalarni oching", { size: 21, f: SOFT }) + g(0, 128, `<circle r="17" fill="#d5dcd8"/><circle r="6.500" fill="#5a6168"/>${[0, 60, 120, 180, 240, 300].map((a) => `<rect x="-3" y="-15" width="6" height="7" fill="#5a6168" transform="rotate(${a})"/>`).join("")}`)), { mask: "#262b30", title: "Kamera" }), { s: 1.16 })}
    ${t > 45.8 ? hand(254, 494 + (tap ? 0 : 10), { o: go(t, 46.4, 0.25), s: 1.05 }) : ""}
    ${on > 0.6 ? burst(180, 262, t - 47.6, { r: 130, n: 14 }) : ""}`;
}

/* 7: xulosa va ilova */
function end(t) {
  const m = go(t, 53.3, 1.1, io), ex = mix(34, -TX, m), ey = mix(30, -TY, m), ok = t > 54.4, k = 0.52;
  const app = () => `${shot(0, -58, k, { ex, ey, oy: -4, rec: 0, border: ok ? OK : INK, bw: 7, over: grid4([1, 1, 1, 1], WHITE, 4) + eyeMark(ex, ey, ok, t) })}${txt(0, 34, ok ? "Zo‘r kadr!" : "Suring", { size: 27, f: ok ? OK : INK })}
    ${box(-74, 62, 148, 14, "#dfe5e1", { r: 7 })}${box(-74, 62, 148 * mix(0.3, 1, m), 14, ok ? OK : GOLD, { r: 7 })}${check(0, 124, pop(t, 54.45), 28)}${hand(ex * k + 6, -58 + ey * k + 34, { o: go(t, 52.7, 0.2) * (1 - go(t, 54.7, 0.3)) })}`;
  return finale(t, { at: 48.3, turn: 52.0, mask: MASK, trace: TRACE, card: CARD, y0: 214, gap: 172, title: "Kadrga joylang", body: app, sign: "O‘rgan: Media, 1-dars", signAt: 55.35, rows: [
    { at: 49.15, art: `<path d="M-40 0Q0 -38 40 0Q0 38 -40 0z" fill="#fff"/><circle r="17" fill="#5a86d8"/><circle r="8" fill="${INK}"/><path d="M-46 -30H46" stroke="${LIT}" stroke-width="5"/>`, a: "Ko‘z yuqori", b: "chiziqda", mark: "ok", markAt: 50.1 },
    { at: 50.65, art: g(-22, -8, person, { s: 0.4 }).replace('opacity="1.000"', 'opacity="1.000"') + line("M8 -8H42M32 -18L42 -8L32 2", LIT, 6), a: "Oldida", b: "bo‘sh joy", mark: "ok", markAt: 51.6 }] });
}

export default (words) => L.film([
  { at: 0, draw: hook },
  { at: 10.05, draw: thirds, enter: "circle", cx: 180, cy: 372 },
  { at: 17.7, draw: first, enter: "left" },
  { at: 25.85, draw: second, enter: "left" },
  { at: 35.1, draw: third, enter: "left" },
  { at: 43.0, draw: setting, enter: "up" },
  { at: 48.2, draw: end, enter: "circle", cy: 300 },
], words, 56.9);
export const poster = 6.4;
export const music = 0.2;
export const sounds = [
  [0.05, "shutter"], [0.35, "shutter"], [1.2, "tick"], [2.4, "tick"], [3.4, "tick"], [5.75, "ding", 4], [6.95, "swipe"], [8.6, "swipe"], [8.9, "swipe"], [9.25, "win"],
  [10.05, "whoosh"], [10.9, "swipe"], [11.2, "swipe"], [11.9, "swipe"], [12.2, "swipe"], ...Array.from({ length: 9 }, (_, i) => [12.85 + i * 0.07, "blip", i]), [14.0, "pop"], [14.85, "fail"], ...[0, 1, 2, 3].map((i) => [15.75 + i * 0.13, "pop"]), [16.4, "swipe"], [17.0, "ding", 3],
  [17.7, "whoosh"], [17.8, "pop"], [19.2, "fail"], [21.7, "swipe"], [23.5, "ding", 3], [24.8, "win"],
  [25.85, "whoosh"], [26.0, "pop"], [27.6, "swipe"], [30.0, "knock"], [30.3, "fail"], [32.25, "whoosh"], [33.7, "pop"], [34.2, "ding", 4],
  [35.1, "whoosh"], [35.2, "pop"], [36.8, "count", 0.9], [38.7, "fizz"], [39.0, "fail"], [41.2, "swipe"], [42.35, "ding", 5], [42.4, "shutter"],
  [43.0, "whoosh"], [45.75, "swipe"], [47.4, "click"], [47.6, "win"], [48.2, "whoosh"], [49.15, "pop"], [50.1, "ding", 2], [50.65, "pop"], [51.6, "ding", 4], [51.95, "swipe"], [53.3, "swipe"], [54.45, "win"], [54.5, "shutter"], [55.35, "pop"],
];
