// Firmware 2-dars: Arduino, ESP32 yoki STM32. Vazifaga mos plata.
import * as L from "../lib.js";
const { W, H, INK, WHITE, LIT, GOLD, RED, OK, STEEL, NIGHT, go, pop, show, mix, clamp, io, out, wave, rnd, g, box, dot, line, txt, word, tag, track, face, spark, glow, rays, smoke, burst, check, cross, pcb, fill, led, resistor, devBoard, hand, shake, cam, finale } = L;

const MASK = "#12479d", TRACE = "#2c67c9", CARD = "#0d3a85";
const board = (k) => devBoard[k].replace("<svg", '<svg x="-56" y="-36" width="112" height="72"');
/** Jangchi plata: ko'zlari tepada, qo'lida qo'lqop */
function fighter(k, t, { id = 0, look = 0, mood = "ok", fists = 1, jab = 0, dead = 0 } = {}) {
  const top = { uno: -30, esp32: -24, stm32: -20 }[k], b = 2.5 * Math.abs(wave(t, 1.3, id * 0.3)), blink = (t * 0.6 + rnd(id)) % 1 < 0.04 ? 0.12 : 1;
  const eye = (x) => g(x, top - 6, `<ellipse rx="10" ry="${(mood === "sleep" ? 1.5 : 11.5 * blink).toFixed(1)}" fill="#fff" stroke="${INK}" stroke-width="2.500"/>${blink < 1 || mood === "sleep" ? "" : `<circle cx="${look * 4}" cy="1" r="4.800" fill="${INK}"/>`}`);
  const glove = (d) => { const x = d * (66 + (d > 0 ? 16 * jab : 0)), y = 4 - 8 * Math.abs(wave(t, 1.3, id * 0.3 + (d > 0 ? 0.25 : 0))); return line(`M${d * 52} 8L${x - d * 4} ${y + 4}`, "#e9ecea", 7) + g(x, y, `<circle r="13" fill="#e2362e"/><ellipse cx="${-d * 7}" cy="7" rx="6" ry="5" fill="#b32018"/><path d="M-6 -7a8 8 0 0 1 6 -3" stroke="#fff9" stroke-width="3" fill="none" stroke-linecap="round"/>`); };
  return g(0, -b, eye(-13) + eye(13) + g(0, 0, board(k)) + (dead ? `<rect x="-52" y="-24" width="104" height="48" rx="3" fill="#0b0c0d" opacity="${(0.72 * dead).toFixed(2)}"/>` : "") + (fists ? glove(-1) + glove(1) : ""));
}
const cup = `<path d="M-26 -34h52v18a26 26 0 0 1-52 0z" fill="${LIT}"/><path d="M-26 -28h-14c0 18 6 26 18 27M26 -28h14c0 18-6 26-18 27" fill="none" stroke="#e9bf2f" stroke-width="6"/><path d="M-6 8h12v14h-12z" fill="#e9bf2f"/><rect x="-19" y="20" width="38" height="11" rx="3" fill="${GOLD}"/><path d="M-17 -28v12" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`;
const wifi = (k = 3, c = LIT) => [0, 1, 2].map((i) => (i < k ? line(`M${-10 - i * 10} ${-8 - i * 10}A${14.1 + i * 14.1} ${14.1 + i * 14.1} 0 0 1 ${10 + i * 10} ${-8 - i * 10}`, c, 7) : "")).join("") + dot(0, 4, 6, c);
const gear = (r, n, c, a) => g(0, 0, Array.from({ length: n }, (_, i) => `<rect x="${-r * 0.17}" y="${-r * 1.22}" width="${r * 0.34}" height="${r * 0.5}" rx="3" fill="${c}" transform="rotate(${(i * 360) / n})"/>`).join("") + `<circle r="${r}" fill="${c}"/><circle r="${r * 0.42}" fill="${CARD}"/>`, { r: a });

/* 1: ringda uchta plata */
function ring(t) {
  const wrong = go(t, 8.3, 0.15), hop = t < 5.6 ? 0 : (t - 5.6) * 1.35, seat = [[92, 262], [268, 262], [180, 402]], i0 = Math.floor(hop) % 3, k = io(clamp((hop % 1) / 0.55)), a = seat[i0], b = seat[(i0 + 1) % 3];
  const ropes = [286, 318, 350].map((y, i) => line(`M-10 ${y}H370`, ["#e2362e", "#f4f6f5", "#2f7fe0"][i], 6)).join("");
  const post = (x) => box(x - 9, 262, 18, 122, "#c9cfd3", { r: 4 }) + box(x - 12, 256, 24, 16, x < 180 ? RED : "#2f7fe0", { r: 5 });
  const beam = (x, r) => `<path d="M${x} -20L${x + r - 90} 560h180z" fill="#fff" opacity=".055"/>`;
  const f = (kk, id, at, x, y, s, from, name) => { const e = go(t, at, 0.45, L.back); return t < at ? "" : g(mix(from, x, e), y, fighter(kk, t, { id, s, look: t < 5.6 ? 0 : clamp((mix(a[0], b[0], k) - x) / 90, -1, 1), jab: Math.max(0, wave(t, 0.7, id * 0.33)) * (1 - wrong), mood: "ok" }), { s }) + tag(x, y + (kk === "stm32" ? 54 : 58) * s * 0.92, name, { f: LIT, c: INK, size: 22, k: pop(t, at + 0.25) }); };
  const sh = shake(t, 5 * show(t, 8.3, 8.75, 0.1));
  return cam(`${fill("#0b1730")}${beam(60, 40)}${beam(300, -40)}${beam(180, 0)}<path d="M-20 372H380L420 660H-60z" fill="#1d3f86"/><path d="M-20 372H380v10H-20z" fill="#3a66bd"/>${ropes}${post(22)}${post(338)}
    ${f("uno", 0, 2.0, 92, 262, 1.02, -140, "Arduino")}${f("esp32", 1, 2.65, 268, 262, 1.02, 500, "ESP32")}${f("stm32", 2, 4.2, 180, 402, 1.3, 180, "STM32")}
    ${t < 5.6 ? word(t, 0.55, 180, 84, "Kim eng zo‘ri?", { size: 50, f: WHITE }) + g(180, 150, cup, { s: 1.05 * pop(t, 0.9), r: 5 * wave(t, 0.8) }) : ""}
    ${t >= 5.6 && t < 8.45 ? word(t, -1, 180, 84, "Kim eng zo‘ri?", { size: 50 }) + g(mix(hop < 1 ? 180 : a[0], b[0], hop < 1 ? io(clamp(hop / 0.55)) : k), mix(hop < 1 ? 220 : a[1], b[1], hop < 1 ? io(clamp(hop / 0.55)) : k) - 74 - 46 * Math.sin(3.14 * (hop < 1 ? clamp(hop / 0.55) : clamp((hop % 1) / 0.55))), cup, { s: 0.86 }) : ""}
    ${wrong > 0 ? `<rect x="-20" y="-20" width="400" height="190" fill="${RED}"/>` + g(180, 72, txt(0, 0, "Noto‘g‘ri savol!", { size: 47 }), { s: pop(t, 8.32) }) + g(180, 122, `<circle r="33" fill="#fff"/>` + cross(0, 0, 1, 27), { s: pop(t, 8.62) }) : ""}`, wrong ? sh : {});
}

/* 2-4: tanishuv kartalari */
const bar = (t, y, at, name, val, k, no) => { const e = go(t, at, 0.7, io), on = go(t, at, 0.15); return (k === null ? on : 1) <= 0 ? "" : txt(-140, y, name, { size: 27, a: "start", f: "#b9cdf2", o: k === null ? on : 0.5 + 0.5 * on }) + txt(140, y, on > 0 ? val : "?", { size: 32, a: "end", f: no ? "#ff9a8d" : WHITE, o: on > 0 ? on : 0.4 }) + (k === null ? "" : box(-140, y + 11, 280, 16, "#ffffff22", { r: 8 }) + (e > 0 ? box(-140, y + 11, Math.max(5, 280 * k * e), 16, LIT, { r: 8 }) : "")); };
function card(t, o) {
  const at = o.at, bob = 5 * wave(t, 0.5), s = pop(t, at + 0.05, 0.5);
  return `${pcb(MASK, TRACE, { shift: -3 * (t - at), pads: false })}
    ${rays(180, 160, go(t, at + 0.1, 0.5), 96, 172, "#4f86e4", 16, t * 12)}${o.back ?? ""}${g(180, 160 + bob, fighter(o.k, t, { id: 1, fists: 0, look: wave(t, 0.23), mood: "ok" }), { s: 1.85 * s, r: -4 + 2 * wave(t, 0.3) })}${o.front ?? ""}
    ${box(16, 262, 328, 282, CARD, { r: 22 })}
    ${word(t, at + 0.15, 180, 310, o.name, { size: 45 })}${tag(180, 342, o.slogan, { f: LIT, c: INK, size: 26, k: pop(t, o.sat) })}
    ${g(180, 0, o.rows)}`;
}
const uno = (t) => card(t, { at: 9.7, k: "uno", name: "Arduino Uno", slogan: "eng soddasi", sat: 12.45, rows: bar(t, 398, 13.4, "Tezlik", "16 MHz", 16 / 240) + bar(t, 454, 14.6, "Xotira", "2 KB", 2 / 520) + (t < 17.4 ? bar(t, 516, 16.0, "Internet", "yo‘q", null, 1) : g(0, 508, txt(0, 8, "O‘rganishga juda qulay", { size: 29, f: LIT }), { s: pop(t, 17.5) })) });
const esp = (t) => { const w = go(t, 26.15, 0.2), q = (i) => ((t * 0.9 + i / 3) % 1); return card(t, { at: 19.4, k: "esp32", name: "ESP32", slogan: "eng kuchlisi", sat: 21.05, back: w ? [0, 1, 2].map((i) => `<circle cx="214" cy="150" r="${(60 + q(i) * 130).toFixed(1)}" fill="none" stroke="${LIT}" stroke-width="6" opacity="${((1 - q(i)) * 0.8 * w).toFixed(2)}"/>`).join("") : "", rows: bar(t, 398, 22.2, "Tezlik", "240 MHz", 1) + bar(t, 454, 23.6, "Xotira", "520 KB", 1) + (t > 26.1 ? tag(-72, 514, "Wi‑Fi", { f: OK, size: 29, k: pop(t, 26.2) }) + tag(58, 514, "Bluetooth", { f: "#2f7fe0", size: 29, k: pop(t, 26.95) }) : "") }); };
const stm = (t) => card(t, { at: 28.4, k: "stm32", name: "STM32", slogan: "eng aniqi", sat: 30.1, front: t > 34.0 ? g(306, 210, gear(34, 9, STEEL, t * 90), { s: pop(t, 34.1) }) + g(264, 240, gear(21, 7, GOLD, -t * 146), { s: pop(t, 34.25) }) : "", rows: bar(t, 398, 31.0, "Tezlik", "72 MHz", 72 / 240) + bar(t, 454, 32.4, "Xotira", "20 KB", 20 / 520) + (t > 34 ? g(0, 508, txt(0, 8, t < 35.15 ? "Zavodlarda ishlaydi" : t < 35.6 ? "motorlar" : "motorlar, stanoklar", { size: 30, f: LIT }), { s: pop(t, 34.15) }) : "") });

/* 5: to'g'ri savol */
const lampBtn = g(-14, 4, led({ on: 1 }), { s: 0.82 }) + box(10, 24, 30, 10, "#c9cfd3", { r: 3 }) + box(16, 14, 18, 12, RED, { r: 4 });
const motor = (t) => `<rect x="-34" y="-22" width="52" height="44" rx="8" fill="#5b646b"/><rect x="-34" y="-22" width="12" height="44" rx="5" fill="#3a4147"/><rect x="18" y="-6" width="12" height="12" fill="${STEEL}"/>` + g(34, 0, `<ellipse rx="4" ry="${(27 * Math.abs(Math.cos(t * 9)) + 3).toFixed(1)}" fill="${GOLD}"/>`);
function asks(t) {
  const row = (at, y, art, a, b, ans, k, name, need) => t < at - 0.05 ? "" : g(180, y, box(-164, -58, 328, 116, CARD, { r: 20, s: t > ans ? LIT : "none", sw: 4 }) + g(-112, -14 * go(t, ans, 0.25), art, { s: 1 - 0.2 * go(t, ans, 0.25) }) + txt(-110, 47, need, { size: 19, f: "#b9cdf2", o: go(t, ans + 0.1, 0.2) }) + (t < ans ? txt(-68, b ? -6 : 10, a, { size: 28, a: "start" }) + (b ? txt(-68, 27, b, { size: 28, a: "start" }) : "") : g(50, -8, g(0, 0, board(k), { s: 1.12 }), { s: pop(t, ans) }) + tag(50, 44, name, { f: LIT, c: INK, size: 23, k: pop(t, ans + 0.1) }) + check(136, -32, pop(t, ans + 0.25), 17)), { s: pop(t, at) });
  return `${pcb(MASK, TRACE, { shift: -2 * (t - 37), pads: false })}
    ${t < 40.2 ? g(180, 170 - 100 * go(t, 39.7, 0.4, io), txt(0, 0, "To‘g‘ri savol:", { size: 40, f: LIT, o: 1 - go(t, 39.7, 0.3) }) + txt(0, 0 + 62, "", {}), { s: pop(t, 37.55) }) : ""}
    ${t > 38.8 ? g(180, mix(250, 78, go(t, 39.75, 0.45, io)), txt(0, 0, "Loyihaga nima kerak?", { size: 39 }), { s: pop(t, 38.9) }) : ""}
    ${row(40.35, 168, g(0, 16, wifi(1 + Math.floor((t * 2.4) % 3))), "Internet", "kerakmi?", 41.6, "esp32", "ESP32", "internet")}${row(43.1, 300, lampBtn, "Birinchi marta", "tugma va LED?", 45.65, "uno", "Arduino", "o‘rganish")}${row(46.7, 432, motor(t), "Motorni aniq", "boshqarish?", 48.65, "stm32", "STM32", "aniq motor")}`;
}

/* 6: 5 V tuzog'i */
function trap(t) {
  const join = go(t, 58.6, 0.5), burnt = t >= 60.15 && t < 61.2, back = go(t, 61.2, 0.3), r1 = pop(t, 61.75), r2 = pop(t, 62.1), safe = t >= 61.3, ok = go(t, 62.35, 0.3);
  const J = 326, hot = join > 0 && !safe, P = track([[110, 236], [110, 384]]), v = safe ? OK : RED;
  const men = join >= 1 && t < 60.2 ? Array.from({ length: 5 }, (_, i) => { const [x, y] = P.at((i * 30 + t * 150) % 148); return spark(x, y, { t, id: i, mood: "wow", s: 1.05 }); }).join("") : ok > 0.5 ? Array.from({ length: 4 }, (_, i) => { const [x, y] = P.at((i * 37 + t * 60) % 148); return y > 262 && y < 308 ? "" : spark(x, y, { t, id: i, s: 0.9 }); }).join("") : "";
  const haz = (y) => `<g transform="translate(0 ${y})"><rect width="${W}" height="30" fill="${LIT}"/>${Array.from({ length: 14 }, (_, i) => `<path d="M${i * 46 - 130 + ((t * 20) % 46)} 0h26l-30 30h-26z" fill="${INK}"/>`).join("")}</g>`;
  const open = go(t, 52.1, 0.4, io), sh = shake(t, 7 * show(t, 60.15, 60.8, 0.1));
  return cam(`${fill(NIGHT)}
    ${open > 0 ? g(0, 0, `${g(180, 164, board("uno"), { s: 1.95 })}${tag(262, 74, "Arduino", { f: LIT, c: INK, size: 25, k: pop(t, 52.2) })}
      ${line(`M110 236V${mix(262, 384, safe ? 1 : join)}`, safe ? GOLD : hot ? RED : "#59626a", 9)}${r2 > 0.05 ? line(`M110 ${J}H262`, "#59626a", 8) : ""}${men}
      ${r1 > 0 ? g(110, 286, resistor([1, 0, 2]), { s: 0.78 * r1, r: 90 }) : ""}${r2 > 0 ? g(188, J, resistor([2, 0, 2]), { s: 0.78 * r2 }) + tag(284, J, "0 V", { f: "#2b3238", size: 22, k: r2 }) : ""}
      ${g(180, 456, board("esp32") + (burnt ? `<rect x="-52" y="-24" width="104" height="48" rx="3" fill="#0b0c0d" opacity=".78"/><path d="M-20 -24l8 16-10 8 14 12-6 12M30 -20l-8 14 12 10-9 16" stroke="#ff8a3c" stroke-width="2" fill="none"/>` : ""), { s: 1.95 * (t > 54.4 ? pop(t, 54.45) : 0) })}${tag(268, 534, "ESP32", { f: LIT, c: INK, size: 25, k: pop(t, 54.6) })}
      ${dot(110, 232, 9, GOLD, { s: INK, sw: 4 })}${t > 54.6 ? dot(110, 390, 9, GOLD, { s: INK, sw: 4 }) : ""}
      ${tag(50, 262, "5 V", { f: RED, size: 34, k: pop(t, 53.35) * (1 + 0.1 * show(t, 58.7, 60, 0.2) * wave(t, 3)) })}
      ${t > 56.1 ? tag(54, 364, hot && join >= 1 ? "5 V!" : "3,3 V", { f: hot && join >= 1 ? RED : OK, size: 26, k: pop(t, 56.2) }) : ""}
      ${burnt || (t >= 60.15 && t < 62) ? burst(180, 440, t - 60.15, { r: 170, n: 22 }) + (burnt ? smoke(200, 420, t - 60.2, { s: 1.5, n: 9 }) : "") : ""}
      ${t > 60.2 && t < 61.2 ? g(222, 318, txt(0, 0, "Kuydi!", { size: 60, f: "#ff8a3c" }), { s: pop(t, 60.25), r: -5 }) : ""}
      ${t > 62.3 ? check(290, 416, pop(t, 62.45), 26) : ""}`, { o: open }) : ""}
    ${open < 1 ? g(0, 0, haz(120) + haz(420) + g(180, 262, `<path d="M0 -62L70 58H-70z" fill="${LIT}" stroke="${LIT}" stroke-width="14" stroke-linejoin="round"/>` + txt(0, 46, "!", { size: 104, f: INK }), { s: pop(t, 50.5), r: 5 * wave(t, 1.6) }) + word(t, 50.75, 180, 392, "Bitta tuzoq bor", { size: 45 }), { o: 1 - open }) : ""}`, sh);
}

/* 7: xulosa va ilova */
function end(t) {
  const pick = t >= 70.85, hy = t < 70.6 ? mix(150, 88, go(t, 69.6, 0.8, io)) : 86, opt = (k, y, name, i) => g(0, y, box(-82, -27, 164, 54, pick && i === 1 ? "#d9f2e2" : WHITE, { r: 11, s: pick && i === 1 ? OK : "#cdd5d1", sw: 3 }) + g(-46, 0, board(k), { s: 0.56 }) + txt(-6, 8, name, { size: 21, f: INK, a: "start" }), { s: pop(t, 69.0 + i * 0.12) });
  const app = () => `${box(-84, -114, 168, 62, MASK, { r: 11 })}${txt(0, -89, "Uydagi chiroqni", { size: 20 })}${txt(0, -65, "telefondan yoqish", { size: 20 })}${opt("uno", -16, "Arduino", 0)}${opt("esp32", 46, "ESP32", 1)}${opt("stm32", 108, "STM32", 2)}${check(72, 30, pop(t, 70.95), 14)}${dot(-18, 156, 5, INK)}${dot(-2, 156, 4, "#b9c2be")}${dot(13, 156, 4, "#b9c2be")}${dot(28, 156, 4, "#b9c2be")}${hand(42, (pick && t < 71.05 ? 56 : 62) + (hy - 86), { o: go(t, 69.5, 0.2) })}`;
  return finale(t, { at: 63.05, turn: 68.1, mask: MASK, trace: TRACE, card: CARD, y0: 214, gap: 172, title: "Plata tanlang", body: app, sign: "O‘rgan: Firmware, 2-dars", signAt: 71.9, rows: [
    { at: 64.1, art: g(0, 2, cup, { s: 0.95 }), a: "Eng kuchlisi", b: "shart emas", mark: "no", markAt: 64.85 },
    { at: 65.45, art: g(0, 0, board("uno"), { s: 0.78 }), a: "Ishga yetadigan", b: "eng soddasi", mark: "ok", markAt: 67.1 }] });
}

export default (words) => L.film([
  { at: 0, draw: ring },
  { at: 9.7, draw: uno, enter: "circle", cx: 92, cy: 262 },
  { at: 19.4, draw: esp, enter: "left" },
  { at: 28.4, draw: stm, enter: "left" },
  { at: 37.4, draw: asks, enter: "up" },
  { at: 50.2, draw: trap, enter: "cut" },
  { at: 62.95, draw: end, enter: "circle", cy: 300 },
], words, 73.2);
export const poster = 7.3;
export const music = 0.2;
export const sounds = [
  [0.1, "ding", 5], [0.55, "pop"], [0.9, "pop"], [2.0, "whoosh"], [2.35, "knock"], [2.65, "whoosh"], [3.0, "knock"], [4.2, "whoosh"], [4.55, "knock"], [5.6, "blip", 0], [6.35, "blip", 2], [7.1, "blip", 4], [7.85, "blip", 0], [8.3, "horn"], [8.75, "fail"],
  [9.7, "whoosh"], [12.45, "pop"], [13.4, "count", 0.6], [14.6, "count", 0.5], [16.6, "fail"], [17.5, "ding", 2],
  [19.4, "whoosh"], [21.05, "pop"], [22.2, "count", 0.7], [23.6, "count", 0.7], [26.2, "ding", 3], [26.95, "ding", 5],
  [28.4, "whoosh"], [30.1, "pop"], [31.0, "count", 0.7], [32.4, "count", 0.5], [34.1, "motor", 2.4],
  [37.4, "whoosh"], [37.55, "pop"], [38.9, "ding", 1], [40.35, "pop"], [41.6, "ding", 3], [43.1, "pop"], [45.65, "ding", 4], [46.7, "pop"], [47.2, "motor", 1.2], [48.65, "ding", 5],
  [50.25, "horn"], [52.1, "swipe"], [53.35, "pop"], [54.45, "pop"], [56.2, "ding", 1], [58.6, "swipe"], [59.1, "zap", 1.0], [60.15, "boom", 0.8], [60.25, "fizz"], [61.2, "swipe"], [61.75, "pop"], [62.1, "pop"], [62.45, "win"],
  [62.95, "whoosh"], [64.1, "pop"], [64.85, "fail"], [65.45, "pop"], [67.1, "ding", 4], [68.0, "swipe"], [69.0, "pop"], [69.12, "pop"], [69.24, "pop"], [70.85, "click"], [70.95, "win"], [71.9, "pop"],
];
