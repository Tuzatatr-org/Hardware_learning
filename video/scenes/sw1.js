// Dasturlash 1-dars: algoritm. Robotga choy damlatish.
import * as L from "../lib.js";
const { W, H, INK, WHITE, LIT, GOLD, RED, OK, STEEL, SOFT, go, pop, show, mix, clamp, io, out, back, wave, rnd, g, box, dot, line, txt, word, tag, face, glow, rays, smoke, burst, check, cross, pcb, fill, robot, person, hand, finale } = L;

const MASK = "#50267f", TRACE = "#7544ad", CARD = "#3b1a61", DEEP = "#2a1048", TEA = "#b8621b";
const odam = person.slice(0, person.indexOf('<path d="M22 128l44-22"')) + "</g>";
const rot = (x, y, a) => { const q = (a * Math.PI) / 180; return [x * Math.cos(q) - y * Math.sin(q), x * Math.sin(q) + y * Math.cos(q)]; };

/* ---------- Buyumlar ---------- */
const paxta = (x, y, s = 1) => g(x, y, [[-4, -4], [4, -4], [-4, 4], [4, 4]].map(([a, b]) => dot(a, b, 4.6, WHITE)).join("") + dot(0, 0, 2.6, GOLD) + line("M0 9v7M-6 13q6 2 12 0", WHITE, 2), { s });
const lid = `<path d="M-25 5a25 15 0 0 1 50 0z" fill="#1d489c"/><path d="M-25 5h50" stroke="${GOLD}" stroke-width="3"/><circle cy="-13" r="6" fill="${GOLD}"/>`;
const teapot = (open = 0) => `<path d="M-40 -8C-80 -26 -80 30 -38 24" fill="none" stroke="#1d489c" stroke-width="9" stroke-linecap="round"/><path d="M36 26C66 26 58 -8 80 -20l8 9C74 -2 78 38 40 38z" fill="#1d489c"/><path d="M-46 4a46 38 0 0 1 92 0c0 26-16 40-30 40h-32c-14 0-30-14-30-40z" fill="#2a62c4"/><path d="M-22 44h44v6h-44z" fill="${GOLD}"/>${paxta(0, 6, 1.15)}${paxta(-29, 8, 0.7)}${paxta(29, 8, 0.7)}${g(0 + 20 * open, -34 - 40 * open, lid, { r: 24 * open })}`;
const piyola = (tea = 0, dry = 0) => `<ellipse cy="-15" rx="33" ry="8.500" fill="${tea > 0 ? L.hex("#f4f6f5", TEA, tea) : "#f4f6f5"}"/>${dry > 0 ? Array.from({ length: Math.round(14 * dry) }, (_, i) => g(-22 + rnd(i) * 44, -17 + rnd(i + 40) * 5 - (i % 3) * 3, `<path d="M-4 0q4 -3 8 0" stroke="#4b3a1c" stroke-width="3.500" fill="none" stroke-linecap="round"/>`, { r: rnd(i + 7) * 180 })).join("") : ""}<path d="M-33 -15a33 8.500 0 0 0 66 0c-2 22-14 34-24 34h-18c-10 0-22-12-24-34z" fill="#2a62c4"/><path d="M-33 -15a33 8.500 0 0 0 66 0" fill="none" stroke="${GOLD}" stroke-width="3"/><rect x="-12" y="18" width="24" height="5" rx="2" fill="${GOLD}"/>${paxta(0, 4, 0.72)}`;
const kettle = (k = 0, hot = 0, t = 0) => `<path d="M-30 -34C-66 -40 -64 30 -36 32" fill="none" stroke="#2b3238" stroke-width="10" stroke-linecap="round"/><path d="M26 -40l24 -4l-14 26z" fill="#98a1a8"/><path d="M-30 -44h60l10 88h-80z" fill="#c4cbd0"/><path d="M-30 -44h16l-6 88h-20z" fill="#dfe4e7"/><rect x="4" y="-28" width="17" height="60" rx="5" fill="#2b3238"/>${k > 0 ? box(6, 30 - 38 * k, 13, 38 * k, "#59b4f2", { r: 2 }) : ""}${hot ? [0, 1, 2].map((i) => dot(9 + i * 3.5, 28 - ((t * 60 + i * 13) % 34), 2, WHITE)).join("") : ""}<rect x="-34" y="-50" width="68" height="9" rx="4" fill="#2b3238"/><rect x="-44" y="42" width="88" height="9" rx="4" fill="#2b3238"/>`;
const steam = (x, y, t, c = "#ffffff") => [-10, 4, 16].map((d, i) => { const k = (t * 0.5 + i * 0.33) % 1; return line(`M${x + d} ${y - k * 34}q7 -8 0 -16t0 -16`, c, 4.5, { o: Math.sin(k * 3.14) * 0.75 }); }).join("");
const spoon = (load) => `<path d="M-52 -26L-8 -4" stroke="${STEEL}" stroke-width="6" stroke-linecap="round"/><ellipse rx="15" ry="7" fill="${STEEL}"/>${load ? `<path d="M-13 -2q13 -14 26 0z" fill="#4b3a1c"/>` : ""}`;
const leaves = (x, y, t, n = 9, spread = 9, drop = 34) => t < 0 || t > 1.1 ? "" : Array.from({ length: n }, (_, i) => { const q = t - i * 0.045; return q < 0 || 260 * q * q > drop ? "" : g(x + (rnd(i) - 0.5) * 2 * spread, y + 260 * q * q, `<path d="M-4 0q4 -3 8 0" stroke="#6b5327" stroke-width="3.500" fill="none" stroke-linecap="round"/>`, { r: rnd(i + 3) * 180 + t * 300 }); }).join("");

/** Robot: boshi (0,0) da. lh, rh: qo'l uchlari */
function bot(t, { mood = "ok", look = 0, lh = [-66, 92], rh = [66, 92], bob = 1, h = 92 } = {}) {
  const b = 2.2 * wave(t, 0.8) * bob, arm = (d, [x, y]) => line(`M${d * 38} 62Q${d * 62} ${Math.max(62, y) + 14} ${x} ${y - b}`, "#30263d", 10) + g(x, y - b, `<circle r="9" fill="${STEEL}"/><path d="M${-7} -5a9 9 0 0 1 14 0" stroke="#5b646b" stroke-width="4" fill="none"/>`);
  return g(0, b, line("M0 -40V-56", "#30263d", 5) + dot(0, -60, 7, Math.floor(t * 1.5) % 2 ? "#ff6a58" : RED) + (h > 92 ? "" : box(-36, 124, 28, 17, "#30263d", { r: 7 }) + box(8, 124, 28, 17, "#30263d", { r: 7 })) + box(-39, 38, 78, h, "#e3bd2e", { r: 16 }) + box(-39, 38, 78, 34, LIT, { r: 16 }) + box(-19, 64, 38, 24, "#30263d", { r: 6 }) + dot(-8, 76, 4, OK) + dot(6, 76, 4, "#ff8a3c") + arm(-1, lh) + arm(1, rh) + box(-10, 28, 20, 14, "#8d7a2a", { r: 3 }) + box(-50, -38, 100, 72, LIT, { r: 20 }) + box(-50, 14, 100, 20, "#e3bd2e", { r: 10 }) + box(-38, -26, 76, 48, "#241b30", { r: 13 }) + g(0, -4, face({ mood, look, t, id: 5, c: WHITE }), { s: 2.9 }));
}
const wall = (c = "#5d3090") => `${fill(c)}${[0, 1, 2, 3, 4, 5, 6].map((i) => line(`M${i * 60} -10V520`, "#673a9b", 3)).join("")}${[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => line(`M-10 ${i * 60 + 20}H370`, "#673a9b", 3)).join("")}`;
const counter = `<rect x="-10" y="500" width="380" height="16" fill="#e0a868"/><rect x="-10" y="514" width="380" height="140" fill="${DEEP}"/>`;
const bubble = (x, y, w, h, body, { k = 1, tail = "", f = WHITE } = {}) => g(x, y, (tail ? `<path d="${tail}" fill="${f}"/>` : "") + box(-w / 2, -h / 2, w, h, f, { r: 22 }) + body, { s: k });

/* 1: robot qimirlamadi */
function hook(t) {
  const q = (at, x, y, s, r) => g(x, y, box(-s.length * 6.9 - 16, -25, s.length * 13.8 + 32, 50, WHITE, { r: 25 }) + txt(0, 10, s, { size: 29, f: INK }), { s: pop(t, at), r });
  const mood = t < 1.6 ? "ok" : t < 5 ? "bored" : t < 10 ? "wow" : "ok", gone = go(t, 4.95, 0.3);
  return `${wall()}${g(180, 326, bot(t, { h: 140, mood, look: t < 5 ? wave(t, 0.2) * 0.4 : wave(t, 0.6), bob: t > 3 && t < 5 ? 0 : 1, lh: t > 6.5 ? [-78, 40 + 4 * wave(t, 2)] : [-66, 92], rh: t > 6.5 ? [78, 40 - 4 * wave(t, 2)] : [66, 92] }), { s: 1.45 })}${counter}
    ${g(70, 460, teapot(), { s: 0.86 })}${g(306, 478, piyola())}
    ${t > 0.9 ? bubble(152, 128, 274, 92, txt(0, 17, "Choy damla!", { size: 48, f: INK }), { k: pop(t, 1.1) * (1 - gone), tail: "M-96 38L-128 96L-52 42z" }) : ""}
    ${t > 3.2 && t < 5 ? [0, 1, 2].map((i) => dot(268 + i * 22, 236, 7, WHITE, { o: go(t, 3.25 + i * 0.22, 0.12) * (1 - gone) })).join("") : ""}
    ${t > 4.2 ? g(292, 150, txt(0, 0, "Nega?", { size: 54, f: LIT }), { s: pop(t, 4.3) * (1 - gone), r: 7 }) : ""}
    ${q(6.7, 126, 78, "Qancha suv?", -4)}${q(7.7, 226, 144, "Necha qoshiq?", 3)}${q(9.0, 128, 197, "Necha daqiqa?", -3)}`;
}

/* 2: odam va kompyuter */
const cloud = (x, y, body, k) => g(x, y, `<path d="M-66 26a30 30 0 0 1-6-58a40 38 0 0 1 66-22a36 34 0 0 1 60 16a32 32 0 0 1 10 64z" fill="#fff"/>` + body, { s: k });
function two(t) {
  const up = go(t, 14.15, 0.55, io), y0 = 640 - 590 * up;
  return `<rect width="${W}" height="302" fill="#e6dcf3"/><rect y="296" width="${W}" height="360" fill="${CARD}"/>
    ${g(92, 151, odam, { s: 0.98 })}<rect y="272" width="${W}" height="30" fill="#e6dcf3" opacity="0"/>
    ${dot(170, 128, 7, WHITE, { o: go(t, 10.7, 0.1) })}${dot(186, 112, 10, WHITE, { o: go(t, 10.8, 0.1) })}${cloud(262, 104, g(-38, -7, teapot(), { s: 0.36 }) + txt(35, -12, "3 qoshiq", { size: 20, f: INK, o: go(t, 11.2, 0.2) }) + txt(35, 12, "5 daqiqa", { size: 20, f: INK, o: go(t, 11.5, 0.2) }), pop(t, 10.85))}
    ${tag(238, 246, "O‘zi taxmin qiladi", { f: OK, size: 23, k: pop(t, 11.45) })}
    ${g(268, 386, bot(t, { mood: t > 12.4 ? "bored" : "ok", look: -0.6 }), { s: 0.96 })}
    ${t > 12.4 ? dot(206, 384, 7, WHITE) + dot(190, 368, 10, WHITE) + cloud(104, 372, txt(0, 10, "?", { size: 62, f: RED }), pop(t, 12.6)) : ""}
    ${tag(122, 508, "Taxmin qilmaydi", { f: RED, size: 23, k: pop(t, 13.2) })}
    ${up > 0 ? `<rect width="${W}" height="${H}" fill="${DEEP}" opacity="${(0.75 * up).toFixed(3)}"/>` + g(180, y0, box(-150, 0, 300, 478, "#fbf8ff", { r: 18 }) + box(-52, -18, 104, 34, "#8d979f", { r: 10 }) + dot(0, -8, 7, "#fbf8ff") + g(0, 92, txt(0, 0, "Algoritm", { size: 62, f: MASK }), { s: pop(t, 14.7) }) + txt(0, 134, "aniq qadamlar", { size: 32, f: SOFT, o: go(t, 16.1, 0.25) }) + [0, 1, 2, 3, 4].map((i) => g(-104, 196 + i * 56, dot(0, 0, 20, MASK) + txt(0, 9, i + 1, { size: 26 }) + box(36, -8, [168, 190, 130, 156, 178][i] * go(t, 15.5 + i * 0.16, 0.3), 16, "#d8cbe8", { r: 8 }), { s: pop(t, 15.3 + i * 0.16) })).join("")) : ""}`;
}

/* 3, 4: choy damlash */
const STEPS = ["0,5 litr suv qaynat", "2 qoshiq choy sol", "Ustiga suv quy", "4 daqiqa kut", "Piyolaga quy"];
/** Ro'yxat: pos = har bir qadamning qatori */
const list = (t, hl, pos, done, bad = -1) => box(20, 22, 320, 214, "#fbf8ff", { r: 18 }) + STEPS.map((s, i) => { const y = 34 + pos[i] * 38.5, on = hl === i, ok = done.includes(i); return g(0, 0, (on ? box(28, y, 304, 37, i === bad ? "#ffd3cd" : LIT, { r: 10 }) : "") + dot(50, y + 18.5, 14, on ? INK : ok ? OK : "#b9a6d3") + (ok && !on ? line(`M43 ${y + 19}l5 5l9 -10`, WHITE, 3.5) : txt(50, y + 26, Math.round(pos[i]) + 1, { size: 21 })) + txt(74, y + 27.5, s, { size: 26, f: INK, a: "start" })); }).join("");
const KET = [66, 452], POT = [186, 454], CUP = [304, 480];
function brew(t) {
  const hl = t < 17.55 ? -1 : t < 20.05 ? 0 : t < 23.15 ? 1 : t < 25.25 ? 2 : t < 27.45 ? 3 : t < 29.35 ? 4 : -1, done = [20.05, 23.15, 25.25, 27.45, 29.35].flatMap((a, i) => (t >= a ? [i] : []));
  const level = 0.72 * go(t, 18.2, 0.9, io) * (1 - go(t, 24.1, 0.8, io)), hot = t > 19.0 && t < 24.9;
  // choynakka suv quyish
  const lift = go(t, 23.3, 0.55, io) * (1 - go(t, 24.95, 0.45, io)), kx = mix(KET[0], 96, lift), ky = mix(KET[1], 344, lift), kr = 50 * go(t, 23.75, 0.35, io) * (1 - go(t, 24.8, 0.3, io)), [sx, sy] = rot(48, -42, kr), pour1 = go(t, 24.0, 0.15) * (1 - go(t, 24.75, 0.12));
  // piyolaga quyish
  const l2 = go(t, 27.5, 0.5, io) * (1 - go(t, 29.0, 0.4, io)), px = mix(POT[0], 226, l2), py = mix(POT[1], 392, l2), pr = 34 * go(t, 27.95, 0.3, io) * (1 - go(t, 28.95, 0.25, io)), [qx, qy] = rot(84, -16, pr), pour2 = go(t, 28.15, 0.12) * (1 - go(t, 28.9, 0.12));
  const open = go(t, 20.6, 0.3) * (1 - go(t, 25.0, 0.3)), sp = [21.35, 22.05], sIn = go(t, 20.8, 0.3) * (1 - go(t, 22.75, 0.25)), dip = Math.max(...sp.map((a) => show(t, a - 0.05, a + 0.45, 0.14))), tea = go(t, 28.3, 0.6), wait = clamp((t - 25.5) / 1.6), won = t > 29.35;
  const rh = l2 > 0.05 ? [(px - 60 - 180) / 1.0, py - 278] : sIn > 0.05 ? [-30 + 0 * dip, 78] : [62, 96], lh = lift > 0.05 ? [kx - 52 - 180, ky - 282] : [-62, 96];
  return `${wall()}${won ? rays(180, 300, go(t, 29.4, 0.4), 74, 190, "#8a55c4", 16, t * 14) : ""}${g(180, 288, bot(t, { h: 210, mood: won ? "wow" : "ok", look: [-0.9, 0.2, 0, 0.2, 0.9][hl] ?? 0, lh: won ? [-76, 8] : lh, rh: won ? [76, 8] : rh }))}${counter}
    ${list(t, hl, [0, 1, 2, 3, 4], done)}
    ${pour1 > 0 ? line(`M${kx + sx} ${ky + sy}Q${POT[0] - 6} ${ky + sy + 6} ${POT[0]} 440`, "#59b4f2", 9, { o: pour1 }) : ""}${g(kx, ky, kettle(level, hot, t), { r: kr })}${hot && lift < 0.1 ? steam(KET[0] + 30, 392, t) : ""}
    ${t > 18.2 && t < 20.1 ? tag(66, 372, "0,5 l", { f: "#1f7fd0", size: 25, k: pop(t, 18.4) * (1 - go(t, 19.9, 0.15)) }) : ""}
    ${pour2 > 0 ? line(`M${px + qx} ${py + qy}Q${CUP[0] + 2} ${py + qy + 4} ${CUP[0]} 466`, TEA, 7, { o: pour2 }) : ""}${g(px, py, teapot(open), { r: pr })}${t > 25.0 && t < 27.6 ? steam(POT[0], 404, t) : ""}
    ${sIn > 0 ? sp.map((a) => leaves(196, 392, t - a - 0.18, 9)).join("") + g(mix(110, 184, sIn), mix(330, 376, sIn) + 6 * dip, spoon(!(dip > 0.7) || t < 22.05), { r: 34 * dip, o: sIn }) + tag(270, 372, t < 22.05 ? "1" : "2", { f: LIT, c: INK, size: 34, k: t < 21.4 ? 0 : pop(t, t < 22.05 ? 21.4 : 22.05) }) : ""}
    ${t > 25.4 && t < 27.6 ? g(284, 386, `<circle r="37" fill="#fff"/><circle r="29" fill="none" stroke="#d8cbe8" stroke-width="8"/><circle r="29" fill="none" stroke="${MASK}" stroke-width="8" transform="rotate(-90)" pathLength="1" stroke-dasharray="${wait.toFixed(3)} 2"/>` + txt(0, 10, `${Math.min(4, Math.floor(wait * 4.01))}:00`, { size: 24, f: INK }), { s: pop(t, 25.45) * (1 - go(t, 27.35, 0.2)) }) : ""}
    ${g(...CUP, piyola(tea))}${tea > 0.9 ? steam(CUP[0], 456, t) : ""}
    ${won ? g(180, 214, box(-138, -34, 276, 68, OK, { r: 18 }) + txt(0, 15, "Choy tayyor!", { size: 45 }), { s: pop(t, 29.45), r: -3 }) + burst(304, 440, t - 29.45, { r: 110, n: 16 }) : ""}`;
}
function swap(t) {
  const k = go(t, 31.3, 0.95, io), pos = [0, 1, mix(2, 4, k), 3, mix(4, 2, k)], hl = t < 30.9 ? -1 : t < 32.7 ? (t < 31.5 ? 2 : 4) : t < 33.2 ? 0 : t < 33.7 ? 1 : t < 35.95 ? 4 : -1;
  const l2 = go(t, 33.65, 0.45, io) * (1 - go(t, 35.7, 0.3, io)), px = mix(POT[0], 226, l2), py = mix(POT[1], 392, l2), pr = 40 * go(t, 34.0, 0.25, io) * (1 - go(t, 35.6, 0.25, io)), [qx, qy] = rot(84, -16, pr), dry = go(t, 34.75, 0.9, L.lin), oops = go(t, 35.15, 0.2);
  const cmp = go(t, 36.0, 0.45, io), row = (at, y, a, b, c) => g(180, y, box(-158, -33, 316, 66, "#fbf8ff", { r: 16 }) + txt(-138, 11, a, { size: 31, f: INK, a: "start" }) + txt(138, 11, b, { size: 33, f: c, a: "end" }), { s: pop(t, at) });
  const kitchen = `${wall()}${g(180, 288, bot(t, { h: 210, mood: oops > 0 ? "sad" : t > 33.6 ? "ok" : "ok", look: t < 33 ? 0 : 0.9, rh: l2 > 0.05 ? [px - 240, py - 278] : [62, 96] }))}${counter}${list(t, hl, pos, t < 32.7 ? [] : t < 33.2 ? [] : t < 33.7 ? [0] : [0, 1], oops ? 4 : -1)}
    ${g(...KET, kettle(0.72, t > 32.7, t))}${g(px, py, teapot(), { r: pr })}${[34.45, 34.8, 35.15].map((a, i) => leaves(px + qx + 6, py + qy + 4, t - a, 10, 6 + i)).join("")}${g(...CUP, piyola(0, dry))}
    ${oops > 0 ? g(180, 214, box(-128, -34, 256, 68, RED, { r: 18 }) + txt(0, 15, "Quruq choy!", { size: 45 }), { s: pop(t, 35.25) * (1 - cmp), r: 3 }) : ""}
    ${k > 0 && k < 1 ? line(`M334 ${34 + 38.5 * 2.5}Q372 ${34 + 38.5 * 3.5} 334 ${34 + 38.5 * 4.5}`, "#ff8a3c", 7) : ""}`;
  return cmp <= 0 ? kitchen : `${kitchen}<g transform="translate(0 ${(H * (1 - cmp)).toFixed(1)})">${pcb(MASK, TRACE, { pads: false })}
    ${row(36.3, 86, "Buyruqlar", "o‘sha", OK)}${row(37.45, 166, "Tartib", "boshqa", RED)}${row(38.55, 246, "Natija", "boshqa!", RED)}
    ${g(96, 420, g(0, 0, piyola(1), { s: 1.7 }) + steam(0, -40, t), { s: pop(t, 38.6) })}${g(264, 420, g(0, 0, piyola(0, 1), { s: 1.7 }), { s: pop(t, 38.75) })}${line("M180 316V516", "#ffffff40", 4)}${check(96, 505, pop(t, 38.9), 20)}${cross(264, 505, pop(t, 39.05), 20)}</g>`;
}

/* 5: debug */
const C = 62, X0 = 25, Y0 = 84, at = (c, r) => [X0 + C * c + C / 2, Y0 + C * r + C / 2];
const crate = `<rect x="-24" y="-24" width="48" height="48" rx="5" fill="#c98d56"/><path d="M-24 14h48v5a5 5 0 0 1-5 5h-38a5 5 0 0 1-5-5z" fill="#8a5a34"/><path d="M-24 -8h48M0 -24v16" stroke="#8a5a34" stroke-width="3"/>`;
const charger = `<rect x="-24" y="-24" width="48" height="48" rx="9" fill="${OK}"/><path d="M5 -17L-10 3H-1L-5 17L11 -4H1z" fill="${LIT}"/>`;
const ico = { up: "M0 13V-12M-10 -2L0 -12L10 -2", left: "M12 14V3a9 9 0 0 0-9-9H-12M-4 -15L-13 -6L-4 3", right: "M-12 14V3a9 9 0 0 1 9-9H12M4 -15L13 -6L4 3" };
const bug = (t) => `<ellipse rx="13" ry="17" fill="#241b30"/><circle cy="-17" r="8" fill="#241b30"/><path d="M0 -10V16" stroke="#ff8a7c" stroke-width="2.500"/>${[-8, 1, 10].map((y, i) => `<path d="M-12 ${y}l-11 ${-3 + 2 * wave(t, 5, i * 0.3)}M12 ${y}l11 ${-3 - 2 * wave(t, 5, i * 0.3)}" stroke="#241b30" stroke-width="4" stroke-linecap="round"/>`).join("")}<circle cx="-3.500" cy="-19" r="2" fill="#fff"/><circle cx="3.500" cy="-19" r="2" fill="#fff"/><path d="M-4 -24l-5 -7M4 -24l5 -7" stroke="#241b30" stroke-width="3" stroke-linecap="round"/>`;
/** Yo'l: [vaqt, ustun, qator, burchak] nuqtalari orasida silliq yuradi */
const walk = (t, keys, d = 0.34) => { let s = keys[0].slice(1); for (const k of keys) { if (t >= k[0]) { const p = keys[Math.max(0, keys.indexOf(k) - 1)], q = go(t, k[0], d, io); s = [mix(p[1], k[1], q), mix(p[2], k[2], q), mix(p[3], k[3], q)]; } } return s; };
const FAST = [[0, 1, 3, 0], [40.05, 1, 2, 0], [40.35, 1, 1, 0], [40.65, 1, 1, -90], [40.95, 0.32, 1, -90], [41.75, 1, 3, 0], [43.0, 1, 2, 0], [44.0, 1, 1, 0], [45.0, 1, 1, -90], [48.95, 1, 1, 90], [49.4, 2, 1, 90], [49.8, 3, 1, 90]];
const GHOST = [[0, 1, 1, 0], [45.75, 1, 1, 90]];
function debug(t) {
  const [c, r, a] = walk(t, FAST), [x, y] = at(c, r), hit = t > 41.15 && t < 41.75, cur = t < 40 ? -1 : t < 41.7 ? [40.05, 40.35, 40.65, 40.95].filter((v) => t >= v).length - 1 : t < 43 ? -1 : t < 44 ? 0 : t < 45 ? 1 : t < 48.95 ? 2 : t < 49.4 ? 2 : t < 49.8 ? 3 : 4;
  const diff = go(t, 47.1, 0.25), fixed = t >= 48.95, ghost = show(t, 45.6, 48.9, 0.2), prog = ["up", "up", fixed ? "right" : "left", "up", "up"], done = go(t, 50.05, 0.35, io), sh = L.shake(t, 6 * show(t, 41.15, 41.55, 0.1));
  let cells = "";
  for (let j = 0; j < 4; j++) for (let i = 0; i < 5; i++) { const [cx, cy] = at(i, j); cells += box(cx - 28, cy - 28, 56, 56, "#3b1a61", { r: 9 }); }
  return `${pcb(MASK, TRACE, { pads: false })}${L.cam(cells + g(...at(0, 1), crate) + g(...at(2, 2), crate) + g(...at(4, 3), crate) + g(...at(3, 1), charger, { s: 1 + 0.12 * show(t, 50.0, 50.6, 0.2) })
    + (ghost > 0 ? g(...at(1, 1), "", {}) + (() => { const [gc, gr, ga] = walk(t, GHOST); const [gx, gy] = at(gc, gr); return g(gx, gy, `<path d="M0 -34V-62M-9 -53L0 -63L9 -53" stroke="${OK}" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`, { r: ga, o: ghost }); })() : "")
    + (t > 45.2 && t < 48.9 ? g(x, y, `<path d="M0 -34V-62M-9 -53L0 -63L9 -53" stroke="#ff6a58" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`, { r: a, o: go(t, 45.3, 0.2) }) : "")
    + g(x, y, robot, { s: 1.28, r: a }) + (hit ? burst(...at(0.12, 1), t - 41.15, { r: 66, n: 12 }) : ""), sh)}
    ${t < 41.7 ? word(t, 39.95, 180, 58, "Dastur xato qildi", { size: 39 }) : t < 44.15 ? word(t, 42.1, 180, 58, "Bittadan yurgizamiz", { size: 37, f: LIT }) : t < 48.85 ? tag(98, 52, "hozir", { f: "#ff6a58", size: 27, k: pop(t, 45.25) }) + tag(248, 52, "kerak edi", { f: OK, size: 27, k: pop(t, 46.0) }) : ""}
    ${prog.map((k, i) => { const cx = 56 + i * 62, on = cur === i, wrong = i === 2 && diff > 0 && !fixed, okk = (t > 42 && t < 50 && i < cur) || (fixed && i <= cur && t > 49.2); return g(cx, 382, box(-27, -30, 54, 60, wrong ? RED : on ? LIT : "#fbf8ff", { r: 12 }) + line(ico[k], wrong ? WHITE : INK, 6), { s: 1 + (on ? 0.1 : 0) + 0.12 * (wrong ? Math.abs(wave(t, 1.2)) : 0) }) + (okk ? check(cx + 20, 356, 1, 11) : ""); }).join("")}
    ${t > 43 && t < 47.05 ? word(t, 44.3, 180, 470, cur < 2 ? "Robot joyidami?" : "Farq bormi?", { size: 36 }) : ""}
    ${diff > 0 && t < 50.05 ? g(180, 478, txt(0, 0, fixed ? "Tuzatdik!" : "Xato shu yerda", { size: 41, f: fixed ? "#8ff0b4" : "#ff9a8d" }), { s: pop(t, fixed ? 49.0 : 47.85) }) + (t > 47.9 && !fixed ? g(180, 432, bug(t), { s: 0.9 * pop(t, 48.05) }) : "") : ""}
    ${done > 0 ? g(180, 478, box(-150, -50, 300, 96, LIT, { r: 20 }) + g(-104, 4, bug(t), { s: 1.05 }) + line("M-134 -30L-72 38", RED, 8) + txt(34, 0, "Debug", { size: 48, f: INK }) + txt(34, 30, "xatoni topib tuzatish", { size: 20, f: "#5b4d12" }), { s: pop(t, 50.1) }) : ""}`;
}

/* 6: xulosa va ilova */
const press = [[57.6, "up", 44], [58.15, "right", 44], [58.7, "up", 0], [59.25, "up", 0]];
const APP = [[0, 0, 2, 0], [57.65, 0, 1, 0], [58.2, 0, 1, 90], [58.75, 1, 1, 90], [59.3, 2, 1, 90]];
function end(t) {
  const [c, r, a] = walk(t, APP, 0.26), P = (i, j) => [-63 + i * 42, -88 + j * 42], now = press.findIndex(([q]) => Math.abs(t - q) < 0.13), bx = { left: -56, up: 0, right: 56 }, tgt = press.reduce((v, [q, k]) => mix(v, bx[k], go(t, q - 0.32, 0.28, io)), 0), won = t > 59.6;
  const app = () => { let s = ""; for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { const [x, y] = P(i, j); s += box(x - 19, y - 19, 38, 38, "#dfd6ea", { r: 6 }); } const [x, y] = P(c, r); return `${s}${g(...P(1, 0), crate, { s: 0.7 })}${g(...P(3, 2), crate, { s: 0.7 })}${g(...P(1, 3), crate, { s: 0.7 })}${g(...P(2, 1), charger, { s: 0.7 })}${g(x, y, robot, { s: 0.8, r: a })}${won ? burst(...P(2, 1), t - 59.6, { r: 60, n: 12 }) + check(P(2, 1)[0] + 24, P(2, 1)[1] - 22, pop(t, 59.65), 14) : ""}
    ${["left", "up", "right"].map((k) => g(bx[k], 124 + (now >= 0 && press[now][1] === k ? 3 : 0), box(-24, -26, 48, 52, INK, { r: 11 }) + line(ico[k], WHITE, 5))).join("")}${hand(tgt + 4, 128 + (now >= 0 ? 0 : 9), { o: go(t, 57.0, 0.2) })}`; };
  return finale(t, { at: 51.35, turn: 56.45, mask: MASK, trace: TRACE, card: CARD, y0: 214, gap: 172, title: "Robotni yetkazing", body: app, sign: "O‘rgan: Dasturlash, 1-dars", signAt: 60.65, rows: [
    { at: 52.4, art: g(0, -12, bot(t, { mood: "bored" }), { s: 0.46 }), a: "Siz xohlagan", b: "ishni qilmaydi", mark: "no", markAt: 54.1 },
    { at: 54.55, art: box(-32, -42, 64, 84, "#fbf8ff", { r: 9 }) + [0, 1, 2].map((i) => dot(-18, -22 + i * 22, 6, MASK) + box(-6, -26 + i * 22, 28, 8, "#c7b5dd", { r: 4 })).join(""), a: "Siz aytgan", b: "ishni qiladi", mark: "ok", markAt: 55.75 }] });
}

export default (words) => L.film([
  { at: 0, draw: hook },
  { at: 10.3, draw: two, enter: "up" },
  { at: 17.3, draw: brew, enter: "circle", cx: 180, cy: 300 },
  { at: 30.45, draw: swap, enter: "cut" },
  { at: 39.65, draw: debug, enter: "left" },
  { at: 51.25, draw: end, enter: "circle", cy: 300 },
], words, 62.1);
export const poster = 9.9;
export const music = 0.2;
export const sounds = [
  [0.15, "beep"], [1.1, "pop"], [3.25, "tick"], [3.47, "tick"], [3.69, "tick"], [4.3, "ding", 0], [6.7, "pop"], [7.7, "pop"], [9.0, "pop"],
  [10.3, "whoosh"], [10.85, "pop"], [11.45, "ding", 3], [12.6, "pop"], [13.2, "fail"], [14.2, "whoosh"], [14.7, "ding", 1], ...[0, 1, 2, 3, 4].map((i) => [15.3 + i * 0.16, "tick"]),
  [17.3, "whoosh"], [17.6, "click"], [18.25, "stream", 0.8], [19.0, "bubbles", 1.6], [20.1, "click"], [21.35, "tick"], [21.45, "page"], [22.05, "tick"], [22.15, "page"], [23.2, "click"], [23.95, "stream", 0.8], [25.3, "click"], ...[25.9, 26.3, 26.7, 27.1].map((a) => [a, "tick"]), [27.5, "click"], [28.15, "stream", 0.8], [29.45, "win"],
  [31.0, "tick"], [31.3, "swipe"], [31.8, "swipe"], [32.7, "click"], [33.2, "click"], [33.7, "click"], [34.45, "page"], [34.8, "page"], [35.15, "page"], [35.25, "fail"], [36.0, "whoosh"], [36.3, "pop"], [37.45, "pop"], [38.55, "pop"], [38.9, "ding", 3], [39.05, "fail"],
  [39.65, "whoosh"], [40.05, "beep"], [40.35, "beep"], [40.65, "beep"], [41.15, "knock"], [41.75, "swipe"], [43.0, "beep"], [43.35, "ding", 2], [44.0, "beep"], [44.35, "ding", 2], [45.0, "beep"], [45.25, "pop"], [46.0, "pop"], [47.1, "fail"], [48.05, "pop"], [48.95, "click"], [49.4, "beep"], [49.8, "beep"], [50.1, "win"],
  [51.25, "whoosh"], [52.4, "pop"], [54.1, "fail"], [54.55, "pop"], [55.75, "ding", 4], [56.4, "swipe"], ...press.map(([a]) => [a, "click"]), [59.65, "win"], [60.6, "pop"],
];
