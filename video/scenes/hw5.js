// Hardware 5-dars: transformator. 220 V dan 12 V qanday chiqadi.
import * as L from "../lib.js";
const { W, H, smoke, INK, NIGHT, WHITE, LIT, GOLD, RED, OK, BLUE, STEEL, SOFT, go, pop, show, mix, clamp, io, out, wave, g, box, dot, line, txt, word, tag, track, spark, zzz, battery, glow, rays, burst, check, cross, pcb, fill, paper, cam, led, hex, hand, finale } = L;

const GREEN = "#0b6844", TRACE = "#1c8b5f", CU = "#e08a4f", CU2 = "#9c4a22";
const socket = (s = 1) => `<rect x="-46" y="-46" width="92" height="92" rx="16" fill="#f4f6f5"/><rect x="-46" y="30" width="92" height="16" rx="8" fill="#ccd3d0"/><circle r="33" fill="#dde3e0"/><circle r="29" fill="#c3cbc7"/><circle cx="-12" cy="0" r="5.500" fill="${INK}"/><circle cx="12" cy="0" r="5.500" fill="${INK}"/><path d="M0 -29V-22M0 29V22" stroke="#9aa39f" stroke-width="6"/>`;
const bulb = (on) => `${on > 0.03 ? glow(0, 0, on * 1.3, "#ffd76a", 62) : ""}<path d="M-12 22h24v14a6 6 0 0 1-6 6h-12a6 6 0 0 1-6-6z" fill="#8d979f"/><path d="M-12 29h24" stroke="#5b646b" stroke-width="3"/><path d="M-12 24c0-10-16-14-16-31a28 28 0 0 1 56 0c0 17-16 21-16 31z" fill="${hex("#59626a", "#ffe45c", clamp(on))}"/><path d="M-6 22V6l6-6 6 6v16" stroke="${on > 0.1 ? "#c58a12" : "#2b3035"}" stroke-width="3" fill="none"/><path d="M-17 -12a18 18 0 0 1 10-12" stroke="#fff9" stroke-width="4" fill="none" stroke-linecap="round"/>`;
function coil(cx, y0, y1, n, k = 1) {
  let s = "";
  for (let i = 0; i < Math.round(n * k); i++) {
    const y = n > 1 ? y0 + (i * (y1 - y0)) / (n - 1) : (y0 + y1) / 2;
    s += line(`M${cx - 36} ${y + 5}C${cx - 36} ${y - 6} ${cx + 36} ${y - 9} ${cx + 36} ${y}`, CU2, 9) + line(`M${cx - 36} ${y + 3.5}C${cx - 36} ${y - 8} ${cx + 36} ${y - 11} ${cx + 36} ${y - 1.5}`, CU, 5);
  }
  return s;
}
/** Transformator: o'zak 220x220, markazi (180, 280). flux: -1..1, a va b: ikki chulg'amdagi zarralar siljishi */
function trafo(t, { core = 1, w1 = 1, w2 = 1, n2 = 4, flux = null, legs = 1, a = null, b = null, sleep = false, wake = 0, lamp = 0, src = "", ink = INK, still = false }) {
  const C = `<path fill-rule="evenodd" d="M70 170h220v220H70zM125 225v110h110V225z" fill="#8b9399"/>${[80, 90, 100, 110].map((d, i) => `<path d="M${d} ${180 + i * 10}h${200 - i * 20}v${200 - i * 20}h${-(200 - i * 20)}z" fill="none" stroke="#757d83" stroke-width="1.500"/>`).join("")}`;
  let F = "";
  if (flux !== null && Math.abs(flux) > 0.02) {
    const q = Math.abs(flux), dir = Math.sign(flux), run = track([[97, 197], [263, 197], [263, 363], [97, 363], [97, 197]]);
    F = line("M97 197H263V363H97z", "#fff36b", 9, { o: 0.35 + 0.5 * q });
    for (let i = 0; i < 12; i++) { const s = (((still ? 0 : t * 60 * dir) + (i * run.L) / 12) % run.L + run.L) % run.L, [x, y] = run.at(s), side = s < 166 ? 0 : s < 332 ? 90 : s < 498 ? 180 : 270; F += g(x, y, `<path d="M-6 -8L5 0L-6 8" stroke="${INK}" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`, { r: side + (dir < 0 ? 180 : 0), o: q }); }
  }
  const P1 = track([[52, 470], [52, 322], [66, 322]]), P2 = track([[28, 470], [28, 244], [66, 244]]), S1 = track([[332, 470], [332, 252], [294, 252]]), S2 = track([[308, 470], [308, 308], [294, 308]]);
  const wire = (d, c) => line(d, "#00000030", 10) + line(d, c, 6);
  let men = "";
  if (a !== null) for (const [P, sg, off] of [[P1, 1, 24], [P2, -1, 12]]) for (let i = 0; i < (P === P1 ? 3 : 4); i++) { const q = P.L - 40; const s = off + (((i * 46 + sg * a) % q) + q) % q, [x, y] = P.at(s); men += spark(x, y, { t, id: i + sg, look: 0, mood: still ? "ok" : "wow", s: 0.95 }); }
  if (b !== null) for (const [P, sg, off] of [[S1, 1, 12], [S2, -1, 24]]) for (let i = 0; i < (P === S1 ? 4 : 3); i++) { const q = P.L - 40; const s = off + (((i * 46 + sg * b) % q) + q) % q, [x, y] = P.at(s), z = sleep && wake < 0.5; men += spark(x, y, { t, id: i + sg * 9, dim: z, mood: z ? "sleep" : "wow", s: 0.95 }) + (z && i % 2 === 0 ? zzz(x, y, t, i + sg * 3, ink) : ""); }
  return `${legs > 0 ? wire("M66 244H28V470", RED) + wire("M66 322H52V470", "#5b646b") + wire("M294 252H332V470", CU) + wire("M294 308H308V470", CU2) : ""}
    ${g(180, 280, g(-180, -280, C), { s: core })}${F}${coil(97.5, 246, 322, 9, w1)}${coil(262.5, n2 > 6 ? 246 : 256, n2 > 6 ? 322 : 308, n2, w2)}${men}
    ${legs > 0 ? g(40, 494, src || socket(), { s: src ? 0.62 : 0.74 }) + g(320, 482, bulb(lamp), { s: 0.95 }) : ""}`;
}

/* 1: rozetka, adapter, lenta */
function hook(t) {
  const on = go(t, 3.5, 0.2), lost = go(t, 5.3, 0.45, L.back), fly = go(t, 6.5, 1.6, io), gone = go(t, 8.6, 0.35);
  const strip = box(34, 462, 292, 50, "#20262b", { r: 10 }) + Array.from({ length: 6 }, (_, i) => { const x = 62 + i * 47; return glow(x, 487, on * 1.1, "#ffd76a", 34) + box(x - 13, 474, 26, 26, on > 0.5 ? "#fff1b0" : "#59626a", { r: 5 }) + box(x - 8, 479, 16, 16, on > 0.5 ? LIT : "#3a4147", { r: 3 }); }).join("");
  const jump = 3 * Math.abs(wave(t, 2.4)) * lost * (1 - gone), lab = 1 - go(t, 5.15, 0.2) + go(t, 8.75, 0.3), poof = go(t, 6.45, 0.4, io);
  const num = lost > 0 && poof < 1 ? g(180, 300 - 34 * poof, txt(0, 36, "208 V", { size: 104, f: "#ff6b57" }), { s: lost * mix(1, 0.2, poof), r: 26 * poof, o: 1 - poof * poof }) : "";
  return `${pcb(NIGHT, "#1c2226", { pads: false })}
    ${line("M180 150V262", "#e9ecea", 9) + line("M180 340V462", "#e9ecea", 9)}
    ${g(180, 116, socket(), { s: 1.35 * pop(t, 0.05, 0.4) })}${tag(290, 116, "220 V", { f: RED, size: 32, k: pop(t, 0.8) })}
    ${strip}${tag(180, 430, "12 V", { f: LIT, c: INK, size: 32, k: pop(t, 3.6) })}
    ${g(180, 302 - jump, box(-74, -48, 148, 96, "#2c3339", { r: 16, s: "#4b555d", sw: 3 }) + txt(0, 11, "ADAPTER", { size: 27, f: "#aab4bb", o: clamp(lab) }), { r: 1.6 * wave(t, 9) * lost * (1 - gone) })}
    ${num}${smoke(180, 296, t - 6.5)}${t > 6.9 ? g(180, 300, txt(0, 44, "?", { size: 150, f: LIT }), { s: pop(t, 6.95), r: 7 * wave(t, 1), o: 1 - gone }) : ""}
    ${tag(180, 212, "Hech qayerga!", { f: LIT, c: INK, size: 40, k: pop(t, 8.65) })}`;
}
/* 2: ichida nima bor */
function inside(t) {
  const core = pop(t, 11.0, 0.5), w1 = go(t, 14.6, 0.9, L.lin), w2 = go(t, 15.2, 0.7, L.lin), near = go(t, 16.4, 0.8, io) * (1 - go(t, 19.3, 0.4, io));
  return `${fill("#e6eff2")}
    ${cam(trafo(t, { core, w1, w2, legs: 0 }) + (t > 17.3 ? line("M150 280H210", RED, 6, { k: go(t, 17.4, 0.4) }) + line("M158 272L148 280L158 288M202 272L212 280L202 288", RED, 6, { o: go(t, 17.6, 0.2) }) : ""), { s: 1 + 0.42 * near, cx: 180, cy: 280 })}
    ${word(t, 11.8, 180, 100, "Transformator", { size: 52, f: INK })}
    ${tag(180, 436, "temir o‘zak", { f: "#5b646b", size: 28, k: pop(t, 13.4), o: 1 - go(t, 16.2, 0.3) })}
    ${tag(92, 496, "1-chulg‘am", { f: CU2, size: 25, k: pop(t, 15.2), o: 1 - go(t, 16.2, 0.3) })}${tag(268, 496, "2-chulg‘am", { f: CU2, size: 25, k: pop(t, 15.5), o: 1 - go(t, 16.2, 0.3) })}
    ${tag(180, 490, "simlar tegmaydi!", { f: RED, size: 34, k: pop(t, 18.7) })}`;
}
/* 3: o'zgaruvchan tok va oqim */
function dance(t) {
  const f = 0.85, A = Math.sin((t - 23.4) * f * 6.283), run = go(t, 23.5, 0.5), fl = go(t, 26.4, 0.7), up = go(t, 32.7, 0.4), swing = -Math.cos((t - 23.4) * f * 6.283);
  const x0 = 24, wavePath = Array.from({ length: 79 }, (_, i) => `${i ? "L" : "M"}${x0 + i * 4} ${(86 - 34 * Math.sin((i / 78) * 4 * 6.283 - t * 5)).toFixed(1)}`).join("");
  return `${pcb(GREEN, TRACE, { pads: false })}
    ${t < 27.4 ? g(0, -120 * go(t, 26.9, 0.4, io), box(12, 34, 336, 104, "#00000040", { r: 16 }) + line(wavePath, LIT, 6) + line(`M${x0} 86H336`, "#ffffff40", 2)) : ""}
    ${trafo(t, { flux: fl ? A * fl : null, a: 20 * swing * run, b: 20 * swing * up, sleep: true, wake: up, lamp: up * (0.72 + 0.28 * Math.abs(A)), ink: WHITE })}
    ${tag(180, 150, "soniyada 100 marta", { f: LIT, c: INK, size: 25, k: pop(t, 21.4), o: 1 - go(t, 23.3, 0.25) })}
    ${t > 27 ? g(180, 78, txt(0, 0, "Magnit oqimi", { size: 42, f: LIT }) + txt(0, 40, A > 0 ? "o‘ngga aylanyapti" : "chapga aylanyapti", { size: 27, o: go(t, 28.7, 0.2) }), { s: pop(t, 27.05), o: 1 - go(t, 30.7, 0.25) }) : ""}
    ${t > 30.8 ? g(180, 78, txt(0, 0, "O‘zgarish", { size: 44, f: LIT }) + txt(0, 42, "2-simni uyg‘otadi", { size: 38 }), { s: pop(t, 31.1) }) : ""}
    ${tag(180, 416, "sekin ko‘rsatilgan", { f: "#00000055", size: 18, o: go(t, 24.5, 0.3) })}`;
}
/* 4: o'ramlar hisobi */
function count(t) {
  const c1 = Math.round(1100 * go(t, 36.0, 1.1, io)), c2 = Math.round(60 * go(t, 38.1, 0.8, io)), w1 = 300 * go(t, 36.0, 1.1, io), w2 = 16.4 * go(t, 38.1, 0.8, io), v = go(t, 42.6, 0.5), big = go(t, 46.35, 0.4, L.back);
  const turns = (y, w) => `<clipPath id="q${y}"><rect x="30" y="${y}" width="${w.toFixed(1)}" height="54" rx="7"/></clipPath><g clip-path="url(#q${y})"><rect x="30" y="${y}" width="300" height="54" fill="${CU}"/>${Array.from({ length: 74 }, (_, i) => `<path d="M${31 + i * 4.1} ${y}v54" stroke="${CU2}" stroke-width="1.400"/>`).join("")}</g>`;
  return `${paper()}
    ${word(t, 34.4, 30, 70, "O‘ramlar soni", { size: 34, f: INK, a: "start" })}
    ${turns(92, w1)}${c1 ? txt(330, 178, c1, { size: 40, f: INK, a: "end" }) + txt(30, 176, "1-chulg‘am", { size: 25, f: SOFT, a: "start" }) : ""}
    ${turns(204, w2)}${c2 ? txt(60, 244, c2, { size: 40, f: INK, a: "start" }) : ""}${t > 38 ? txt(330, 244, "2-chulg‘am", { size: 25, f: SOFT, a: "end" }) : ""}
    ${tag(180, 296, "taxminan 18 barobar kam", { f: CU2, size: 26, k: pop(t, 40.6) })}
    ${v > 0 ? word(t, 42.6, 30, 364, "Kuchlanish", { size: 34, f: INK, a: "start" }) + box(30, 380, 300 * v, 42, GREEN, { r: 7 }) + txt(318, 411, "220 V", { size: 32, a: "end", o: go(t, 43.0, 0.3) }) : ""}
    ${t > 43.4 ? box(30, 440, 16.4 * go(t, 43.6, 0.4), 42, GREEN, { r: 5 }) + tag(196, 462, "yana 18 barobar kam", { f: GREEN, size: 24, k: pop(t, 43.6), o: 1 - go(t, 46.0, 0.25) }) : ""}
    ${big > 0 ? g(120, 476, txt(0, 0, "12 V", { size: 62, f: GREEN }), { s: big }) + g(270, 462, bulb(go(t, 46.6, 0.2)), { s: 0.9 * big }) + burst(270, 455, t - 47.0, { r: 80, n: 14 }) : ""}`;
}
/* 5: batareya bilan */
function direct(t) {
  const on = go(t, 48.5, 0.4);
  return `${pcb(NIGHT, "#1c2226", { pads: false })}
    ${trafo(t, { flux: 0.75 * on, still: true, a: (t - 48) * 42 * on, b: 0, sleep: true, lamp: 0, ink: WHITE, src: g(0, 0, battery("12V")) })}
    ${t < 51.3 ? word(t, 48.3, 180, 84, "Batareya bilan-chi?", { size: 42, o: 1 - go(t, 51.05, 0.25) }) : ""}
    ${t > 51.3 ? g(180, 78, txt(0, 0, "Oqim o‘zgarmaydi", { size: 44, f: LIT }) + txt(0, 42, "2-sim uxlaydi", { size: 38, o: go(t, 52.9, 0.2) }), { s: pop(t, 51.4) }) : ""}
    ${cross(320, 420, pop(t, 53.6), 20)}`;
}
/* 6: xulosa, ilova, ogohlantirish */
const ac = line("M-34 0C-22 -34 -12 -34 0 0S22 34 34 0", LIT, 7);
function end(t) {
  const turns = Math.round(mix(100, 60, go(t, 59.6, 1.5, io))), V = turns / 5, x = mix(48, 4, go(t, 59.6, 1.5, io)), good = turns === 60, danger = go(t, 62.4, 0.35, io);
  const app = () => g(0, -34, trafo(t, { legs: 0, n2: Math.round(turns / 14), flux: Math.sin(t * 5) }), { s: 0 }) + `${g(-6, -44, g(-180, -280, trafo(t, { legs: 0, n2: Math.round(turns / 13), flux: Math.sin(t * 5) })), { s: 0.42 })}${g(64, -50, bulb(good ? 0.7 : 1), { s: 0.56 })}
    ${txt(0, 44, `${V.toFixed(1).replace(".", ",").replace(",0", "")} V`, { size: 40, f: good ? OK : RED })}${check(62, 32, good ? pop(t, 61.35) : 0, 12)}${txt(0, 84, `${turns} o‘ram`, { size: 24, f: INK })}${line("M-66 116H66", INK, 7)}${dot(x, 116, 14, GOLD, { s: INK, sw: 5 })}${hand(x + 4, 120 + (t < 59.4 ? 10 : 0), { o: go(t, 58.9, 0.2) })}`;
  const base = finale(t, { at: 54.4, turn: 58.05, mask: GREEN, trace: TRACE, y0: 214, gap: 172, card: "#084a31", title: "Lampaga 12 V bering", body: app, rows: [
    { at: 55.4, art: ac, a: "O‘zgaruvchan", b: "tok kerak", mark: "ok", markAt: 56.2 },
    { at: 56.6, art: g(-97.5, -284, coil(97.5, 262, 306, 5)), a: "O‘ramlar kam:", b: "volt ham kam", mark: "ok", markAt: 57.3 }] });
  if (danger <= 0) return base;
  const stripes = Array.from({ length: 14 }, (_, i) => `<path d="M${i * 60 - 160 + ((t * 30) % 60)} 0l40 0l-46 46h-40z" fill="${INK}"/>`).join("");
  return `${base}<g transform="translate(0 ${(-H * (1 - danger)).toFixed(1)})"><rect width="${W}" height="${H}" fill="#b0202c"/><rect width="${W}" height="46" fill="${LIT}"/>${stripes}<g transform="translate(0 506)"><rect width="${W}" height="46" fill="${LIT}"/>${stripes}</g>
    ${g(180, 206, socket(), { s: 1.9, r: 2 * wave(t, 7) * show(t, 64, 65.4) })}${g(180, 206, `<path d="M14 -62L-26 8H0L-12 62L30 -12H4z" fill="${LIT}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`, { s: 1.3 * pop(t, 64.1) })}
    ${word(t, 63.3, 180, 372, "Tegmang!", { size: 66 })}${word(t, 64.1, 180, 428, "220 V hayot uchun xavfli", { size: 33, f: LIT })}</g>
    ${t > 66.8 ? tag(180, 584, "O‘rgan: Hardware, 5-dars", { f: "#0b0d0e", size: 24, k: pop(t, 66.85) }) : ""}`;
}

export default (words) => L.film([
  { at: 0, draw: hook },
  { at: 10.0, draw: inside, enter: "circle", cx: 180, cy: 300 },
  { at: 19.55, draw: dance, enter: "left" },
  { at: 33.85, draw: count, enter: "up" },
  { at: 47.75, draw: direct, enter: "left" },
  { at: 54.3, draw: end, enter: "circle", cy: 300 },
], words, 68.4);
export const poster = 7.6;
export const music = 0.2;
export const sounds = [
  [0.05, "pop"], [0.8, "pop"], [3.5, "ding", 4], [5.3, "wide"], [6.5, "whoosh"], [6.95, "pop"], [8.65, "ding", 0],
  [10, "whoosh"], [11.0, "pop"], [11.8, "pop"], [13.4, "tick"], ...Array.from({ length: 9 }, (_, i) => [14.6 + i * 0.1, "blip", i]), [16.4, "swipe"], [17.45, "swipe"], [18.7, "ding", 2],
  [19.55, "whoosh"], [21.4, "pop"], ...Array.from({ length: 11 }, (_, i) => [23.7 + i * 0.588, "blip", i % 2 ? 0 : 3]), [27.05, "pop"], [31.1, "pop"], [32.75, "win"],
  [33.85, "whoosh"], [36.0, "count", 1.1], [38.1, "count", 0.8], [40.6, "pop"], [42.6, "swipe"], [43.6, "pop"], [46.35, "pop"], [46.95, "win"],
  [47.75, "whoosh"], [48.5, "click"], [51.4, "pop"], [53.6, "fail"], [54.3, "whoosh"], [55.4, "pop"], [56.2, "ding", 2], [56.6, "pop"], [57.3, "ding", 4], [57.9, "swipe"], [59.6, "count", 1.5], [61.35, "ding", 5],
  [62.4, "swipe"], [63.3, "horn"], [64.1, "zap", 0.5], [66.85, "win"],
];
