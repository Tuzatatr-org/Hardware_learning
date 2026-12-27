// Video darslar uchun chizish vositalari. Kadr faqat vaqtga bog'liq: bir xil t doim bir xil rasm beradi.
// O'lcham 360 x 640 birlik, 3 marta kattalashtirib 1080 x 1920 da yoziladi.
import { led, resistor, chip, devBoard, robot, person, CODE } from "../app/js/art.js";
export { led, resistor, chip, devBoard, robot, person, CODE };

export const W = 360, H = 640;
export const INK = "#15181b", NIGHT = "#0e1113", PAPER = "#f2f4f2", WHITE = "#ffffff";
export const LIT = "#ffe45c", GOLD = "#dcb44e", RED = "#e2362e", OK = "#1f9a52", BLUE = "#2f7fe0", STEEL = "#aab2b8", SOFT = "#5a6168";

export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const mix = (a, b, k) => a + (b - a) * k;
export const out = (k) => 1 - (1 - k) ** 3;
export const io = (k) => (k < 0.5 ? 4 * k ** 3 : 1 - (-2 * k + 2) ** 3 / 2);
export const back = (k) => 1 + 2.4 * (k - 1) ** 3 + 1.4 * (k - 1) ** 2;
export const lin = (k) => k;
/** a sekundda boshlanib, d sekundda 0 dan 1 ga boradi */
export const go = (t, a, d = 0.5, ease = out) => ease(clamp((t - a) / d));
/** Sakrab paydo bo'lish: 0 dan 1 ga, ozgina oshib ketib qaytadi */
export const pop = (t, a, d = 0.42) => (t < a ? 0 : back(clamp((t - a) / d)));
/** a dan b gacha ko'rinib turadi, chetlarida yumshoq */
export const show = (t, a, b, d = 0.2) => Math.min(go(t, a, d), 1 - go(t, b - d, d));
export const rnd = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
export const wave = (t, hz = 1, ph = 0) => Math.sin((t * hz + ph) * Math.PI * 2);
export const hex = (a, b, k) => {
  const p = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)), x = p(a), y = p(b);
  return `rgb(${x.map((v, i) => Math.round(mix(v, y[i], clamp(k)))).join(",")})`;
};

export const g = (x, y, body, { s = 1, sx = s, sy = s, r = 0, o = 1 } = {}) =>
  o <= 0.004 || Math.abs(sx) < 0.004 || Math.abs(sy) < 0.004 ? "" : `<g transform="translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${r.toFixed(2)}) scale(${sx.toFixed(4)} ${sy.toFixed(4)})" opacity="${o.toFixed(3)}">${body}</g>`;
export const box = (x, y, w, h, f, { r = 10, s = "none", sw = 0, o = 1 } = {}) =>
  `<rect x="${x.toFixed(2)}" y="${y.toFixed(2)}" width="${Math.max(0, w).toFixed(2)}" height="${Math.max(0, h).toFixed(2)}" rx="${r}" fill="${f}" stroke="${s}" stroke-width="${sw}" opacity="${o}"/>`;
export const dot = (x, y, r, f, { s = "none", sw = 0, o = 1 } = {}) => `<circle cx="${x.toFixed(2)}" cy="${y.toFixed(2)}" r="${Math.max(0, r).toFixed(2)}" fill="${f}" stroke="${s}" stroke-width="${sw}" opacity="${o}"/>`;
export const line = (d, c, w = 6, { k = 1, o = 1, dash = "", cap = "round", off = 0 } = {}) =>
  k <= 0 ? "" : `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="${cap}" stroke-linejoin="round" opacity="${o}"${k < 1 ? ` pathLength="1" stroke-dasharray="${k.toFixed(4)} 2"` : dash ? ` stroke-dasharray="${dash}" stroke-dashoffset="${off.toFixed(2)}"` : ""}/>`;
const FONT = { head: '"Barlow Semi"', body: "Barlow", mono: '"JetBrains Mono"' };
export const txt = (x, y, s, { size = 24, w = 700, f = WHITE, a = "middle", font = "head", o = 1, ls = 0 } = {}) =>
  o <= 0.004 ? "" : `<text x="${x.toFixed(2)}" y="${y.toFixed(2)}" font-family='${FONT[font]}' font-size="${size}" font-weight="${w}" fill="${f}" text-anchor="${a}" opacity="${o.toFixed(3)}"${ls ? ` letter-spacing="${ls}"` : ""}>${s}</text>`;
/** Sakrab chiqadigan yozuv */
export const word = (t, at, x, y, s, opt = {}) => g(x, y, txt(0, 0, s, opt), { s: pop(t, at), o: go(t, at, 0.12) });
/** Fonli yorliq */
export const tag = (x, y, s, { f = INK, c = WHITE, size = 18, k = 1, o = 1, w = 0, a = "middle" } = {}) => {
  const len = w || s.length * size * 0.475 + size * 1.1, x0 = a === "middle" ? -len / 2 : a === "start" ? 0 : -len;
  return g(x, y, box(x0, -size * 0.92, len, size * 1.75, f, { r: size * 0.42 }) + txt(x0 + len / 2, size * 0.3, s, { size, f: c }), { s: k, o });
};

/** Siniq chiziq bo'ylab nuqta: points = [[x, y], ...], s = bosib o'tilgan yo'l */
export function track(points) {
  const seg = [];
  let L = 0;
  for (let i = 1; i < points.length; i++) {
    const [x0, y0] = points[i - 1], [x1, y1] = points[i], d = Math.hypot(x1 - x0, y1 - y0);
    seg.push({ x0, y0, x1, y1, d, at: L });
    L += d;
  }
  return { L, at(s) { const q = seg.find((v) => s <= v.at + v.d) || seg.at(-1), k = clamp((s - q.at) / (q.d || 1)); return [mix(q.x0, q.x1, k), mix(q.y0, q.y1, k)]; } };
}
/** Egri chiziqni nuqtalarga aylantiradi: kubik Bezier bo'laklari ro'yxati */
export function curve(list, n = 24) {
  const pts = [];
  for (const [p0, p1, p2, p3] of list) for (let i = 0; i <= n; i++) {
    const k = i / n, q = 1 - k;
    pts.push([0, 1].map((a) => q ** 3 * p0[a] + 3 * q * q * k * p1[a] + 3 * q * k * k * p2[a] + k ** 3 * p3[a]));
  }
  return pts;
}
export const poly = (pts) => "M" + pts.map((p) => p.map((v) => v.toFixed(1)).join(" ")).join("L");

/** Yuz: ko'zlar va og'iz, eni taxminan 14. mood: ok, bored, wow, sleep, sad */
export function face({ mood = "ok", look = 0, t = 0, id = 0, c = INK } = {}) {
  const shut = mood === "sleep", blink = shut || (t * 0.7 + rnd(id)) % 1 < 0.04 ? 0.12 : 1;
  const eye = (ex) => shut ? `<path d="M${ex - 2.6} -1q2.600 2.400 5.200 0" stroke="${c}" stroke-width="1.300" fill="none" stroke-linecap="round"/>` : `<ellipse cx="${ex}" cy="-1.600" rx="2.700" ry="${(mood === "wow" ? 3.4 : mood === "bored" ? 1.6 : 2.7) * blink}" fill="#fff"/><circle cx="${ex + look * 1.1}" cy="${mood === "bored" ? -1.2 : -1.6}" r="${1.35 * (blink < 1 ? 0 : 1)}" fill="${INK}"/>`;
  const mouth = mood === "wow" ? `<ellipse cx="0" cy="4.600" rx="2" ry="2.400" fill="${c}"/>` : mood === "bored" ? `<path d="M-2.600 4.800h5.200" stroke="${c}" stroke-width="1.300" stroke-linecap="round"/>` : shut ? `<circle cx="0" cy="4.400" r="1.300" fill="${c}"/>` : mood === "sad" ? `<path d="M-2.800 5.600q2.800 -3 5.600 0" stroke="${c}" stroke-width="1.300" fill="none" stroke-linecap="round"/>` : `<path d="M-2.800 3.400q2.800 3 5.600 0" stroke="${c}" stroke-width="1.300" fill="none" stroke-linecap="round"/>`;
  return eye(-3.3) + eye(3.3) + mouth;
}
/** Tok zarrasi: yuzi bor sariq nuqta */
export const spark = (x, y, { s = 1, dim = 0, ...f } = {}) =>
  g(x, y, `<circle r="9" fill="${dim ? "#cdbd74" : LIT}"/><path d="M-9 0a9 9 0 0 0 18 0a9 7 0 0 1-18 0z" fill="${dim ? "#ab9c58" : "#e9bf2f"}"/>${face(f)}`, { s });
/** Uxlayotgan zarraning "z z" belgisi */
export const zzz = (x, y, t, id = 0, c = WHITE) => [0, 0.5].map((q) => { const k = (t * 0.45 + q + rnd(id)) % 1; return g(x + 8 + k * 14, y - 10 - k * 26, txt(0, 0, "z", { size: 11 + k * 9, f: c }), { o: Math.sin(k * 3.14) * 0.9 }); }).join("");

/* ---------- Telefon, qo'l, xulosa kartalari ---------- */
/** Telefon, markazi (0,0). Ekrani x: -93..93, y: -124..178 */
export const phone = (body, { mask = GOLD, title = "" } = {}) => `<rect x="-104" y="-190" width="208" height="380" rx="28" fill="${INK}"/><rect x="-93" y="-178" width="186" height="356" rx="18" fill="#f2f4f2"/><rect x="-93" y="-178" width="186" height="54" rx="18" fill="${mask}"/><rect x="-93" y="-142" width="186" height="18" fill="${mask}"/>${txt(0, -144, title, { size: title.length > 18 ? 19 : 21 })}${body}`;
/** Bosayotgan barmoq: uchi (x, y) da */
export const hand = (x, y, { o = 1, s = 0.95 } = {}) => g(x, y, `<path d="M-6 2C-6 -8 8 -8 8 2V24l16 5c7 2 9 8 7 15l-6 24H-2L-16 44c-4-7 4-11 9-6z" fill="#fff" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`, { o, s });
/** Dars oxiri: "Eslab qoling" kartalari, keyin "Endi navbat sizga" va telefon.
 *  rows: [{ at, art, a, b, c, mark, markAt }], go: telefon chiqadigan vaqt */
export function finale(t, { at, rows, turn, mask, trace, card, title, body, sign, signAt, y0 = 190, gap = 166, bow }) {
  const gone = go(t, turn - 0.2, 0.35, io), up = go(t, turn, 0.5, out);
  const list = rows.map((r, i) => g(W / 2 - 380 * gone, y0 + i * gap, box(-164, -66, 328, 132, card, { r: 20 }) + g(-114, 0, r.art) + txt(-64, r.b ? -8 : 11, r.a, { size: r.size ?? 32, a: "start" }) + (r.b ? txt(-64, 30, r.b, { size: r.size ?? 32, a: "start", f: r.c ?? LIT }) : "") + (r.mark ? (r.mark === "ok" ? check : cross)(136, 44, pop(t, r.markAt ?? r.at + 0.8), 17) : ""), { s: pop(t, r.at) })).join("");
  return `${pcb(mask, trace, { shift: -2.4 * (t - at), pads: false })}
    ${gone < 1 ? list + word(t, at + 0.15, 180, 88, "Eslab qoling", { size: 42, o: 1 - gone }) : ""}
    ${t > turn - 0.3 ? word(t, turn + 0.1, 180, 84, "Endi navbat sizga", { size: 43, f: LIT }) + g(180, 326 + 420 * (1 - up) + (bow ? 700 * bow : 0), phone(body(t), { mask, title }), { r: 1.2 * wave(t, 0.4) }) : ""}
    ${sign && t > signAt - 0.05 ? tag(180, 584, sign, { f: "#0b0d0e", size: 24, k: pop(t, signAt) }) : ""}`;
}
/** Kod oynasi: lines = ["matn", ...], hl = yoritilgan qator, k = nechta qator ochilgan */
export function code(x, y, w, lines, { size = 15, hl = -1, k = 99, r = 14, num = true, lh = size * 1.72, colors = {} } = {}) {
  const pad = num ? size * 2 : size * 0.8;
  return g(x, y, box(0, 0, w, lines.length * lh + size * 1.3, "#15181b", { r }) + lines.map((s, i) => {
    const yy = size * 0.65 + i * lh, on = Math.abs(i - hl) < 0.5;
    return i >= k ? "" : (on ? box(4, yy, w - 8, lh, LIT, { r: 6 }) : "") + (num ? txt(size * 1.15, yy + lh * 0.7, i + 1, { size: size * 0.8, f: on ? "#7a6a10" : "#59626a", font: "mono", w: 500 }) : "") + `<text x="${pad}" y="${(yy + lh * 0.7).toFixed(2)}" font-family='"JetBrains Mono"' font-size="${size}" font-weight="600" fill="${on ? INK : colors[i] ?? "#dfe5e8"}" xml:space="preserve">${s.replace(/&/g, "&amp;").replace(/</g, "&lt;")}</text>`;
  }).join(""));
}

export const battery = (label = "9V") => `<rect x="-34" y="-82" width="22" height="16" rx="3" fill="#c9cfd3"/><rect x="12" y="-82" width="22" height="16" rx="3" fill="#c9cfd3"/><rect x="-37" y="-72" width="28" height="8" rx="2" fill="#8d979f"/><rect x="9" y="-72" width="28" height="8" rx="2" fill="#8d979f"/>
  <rect x="-56" y="-66" width="112" height="136" rx="10" fill="#262b30"/><path d="M-56-56a10 10 0 0 1 10-10h92a10 10 0 0 1 10 10v30H-56z" fill="${GOLD}"/><rect x="-56" y="-66" width="12" height="136" rx="6" fill="#ffffff1c"/>
  <text x="0" y="36" text-anchor="middle" font-family='"Barlow Semi"' font-size="58" font-weight="700" fill="#fff">${label}</text><text x="-23" y="-37" text-anchor="middle" font-family='"Barlow Semi"' font-size="25" font-weight="700" fill="${INK}">+</text><text x="23" y="-38" text-anchor="middle" font-family='"Barlow Semi"' font-size="25" font-weight="700" fill="${INK}">−</text>`;

/** Nur va shu'la: LED atrofidagi doiralar */
export const glow = (x, y, k, c = "#ff5a4a", r = 60) => (k <= 0.01 ? "" : dot(x, y, r * (0.7 + 0.5 * k), c, { o: 0.16 * Math.min(1, k) }) + dot(x, y, r * (0.45 + 0.35 * k), c, { o: 0.22 * Math.min(1, k) }));
export const rays = (x, y, k, r0, r1, c = LIT, n = 12, turn = 0) =>
  k <= 0.01 ? "" : Array.from({ length: n }, (_, i) => { const a = ((i / n) * 360 + turn) * Math.PI / 180, q = mix(r0, r1, k * (i % 2 ? 0.72 : 1)); return line(`M${(x + Math.cos(a) * r0).toFixed(1)} ${(y + Math.sin(a) * r0).toFixed(1)}L${(x + Math.cos(a) * q).toFixed(1)} ${(y + Math.sin(a) * q).toFixed(1)}`, c, 5, { o: clamp(k * 1.4) }); }).join("");
export const smoke = (x, y, t, { n = 7, c = "#c8ced2", s = 1 } = {}) =>
  t < 0 ? "" : Array.from({ length: n }, (_, i) => { const k = (t * 0.42 + i / n) % 1, born = t > (i / n) / 0.42 - 0.6; return born ? dot(x + Math.sin(k * 5 + i * 2) * 13 * s, y - k * 120 * s, (6 + k * 20) * s, c, { o: (1 - k) * 0.42 * clamp(t * 3) }) : ""; }).join("");
/** Portlash uchqunlari */
export const burst = (x, y, t, { n = 14, r = 120, c = [LIT, "#ff8a3c", WHITE] } = {}) =>
  t < 0 || t > 0.8 ? "" : Array.from({ length: n }, (_, i) => { const a = (i / n) * 6.283 + rnd(i) * 0.5, k = out(clamp(t / (0.45 + rnd(i + 9) * 0.35))), d = r * (0.55 + rnd(i + 3) * 0.6), x1 = x + Math.cos(a) * d * k, y1 = y + Math.sin(a) * d * k + 40 * k * k, q = Math.max(0, k - 0.22); return line(`M${(x + Math.cos(a) * d * q).toFixed(1)} ${(y + Math.sin(a) * d * q + 40 * q * q).toFixed(1)}L${x1.toFixed(1)} ${y1.toFixed(1)}`, c[i % c.length], 4.5 * (1 - k) + 0.5, { o: 1 - k * k }); }).join("");

export const check = (x, y, k, r = 20) => g(x, y, `<circle r="${r}" fill="${OK}"/><path d="M${-r * 0.42} ${r * 0.02}l${r * 0.3} ${r * 0.32}L${r * 0.46} ${-r * 0.34}" stroke="#fff" stroke-width="${r * 0.2}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`, { s: k });
export const cross = (x, y, k, r = 20) => g(x, y, `<circle r="${r}" fill="${RED}"/><path d="M${-r * 0.34} ${-r * 0.34}l${r * 0.68} ${r * 0.68}M${r * 0.34} ${-r * 0.34}l${-r * 0.68} ${r * 0.68}" stroke="#fff" stroke-width="${r * 0.2}" stroke-linecap="round"/>`, { s: k });

/** Plata foni: mis yo'laklar */
export function pcb(mask, trace, { shift = 0, o = 1, pads = true } = {}) {
  const T = ["M-20 70H60L96 106V190", "M380 40H300L262 78V120", "M-20 330H34L70 366V470", "M380 250H330L300 280V360", "M-20 560H90L120 590H220", "M380 520H320L286 554V660", "M150 -20V30L180 60H230"];
  const P = [[96, 190], [262, 120], [70, 470], [300, 360], [230, 60]];
  return `<rect width="${W}" height="${H}" fill="${mask}"/><g opacity="${o}" transform="translate(0 ${shift.toFixed(2)})">${T.map((d) => line(d, trace, 7)).join("")}${P.map(([x, y]) => dot(x, y, 8, pads ? GOLD : trace) + dot(x, y, 3.2, "#0006")).join("")}</g>`;
}
export const fill = (c) => `<rect x="-60" y="-60" width="${W + 120}" height="${H + 120}" fill="${c}"/>`;
/** Millimetrli qog'oz */
export const paper = (c = PAPER, l = "#dfe5e1") => fill(c) + Array.from({ length: 16 }, (_, i) => `<path d="M${i * 24} 0V${H}" stroke="${l}" stroke-width="1"/>`).join("") + Array.from({ length: 28 }, (_, i) => `<path d="M0 ${i * 24}H${W}" stroke="${l}" stroke-width="1"/>`).join("");
/** Kamera: markaz atrofida kattalashtirish va silkinish */
export const cam = (body, { s = 1, x = 0, y = 0, cx = W / 2, cy = H / 2, r = 0 } = {}) => `<g transform="translate(${(cx + x).toFixed(2)} ${(cy + y).toFixed(2)}) rotate(${r.toFixed(3)}) scale(${s.toFixed(4)}) translate(${-cx} ${-cy})">${body}</g>`;
export const shake = (t, amp) => ({ x: (rnd(Math.floor(t * 30)) - 0.5) * 2 * amp, y: (rnd(Math.floor(t * 30) + 50) - 0.5) * 2 * amp });

/* ---------- Taglavhalar ---------- */
const nice = (w) => w.replace(/([oOgG])'/g, "$1‘").replace(/'/g, "’").replace(/\.\.\.$/, "…").replace(/^led/i, "LED");
export function captions(words, max = 25) {
  const groups = [];
  let cur = null;
  words.forEach(([w, a, b], i) => {
    const s = nice(w);
    if (!cur || (cur.text + " " + s).length > max || cur.stop) groups.push((cur = { text: "", words: [], from: a }));
    cur.text += (cur.text ? " " : "") + s;
    cur.words.push({ s, a, b });
    cur.to = b;
    // Gap tugasa yoki vergulda yetarlicha uzun bo'lsa, yangi qatordan
    cur.stop = /[.?!…]$/.test(s) || (/[,:;]$/.test(s) && cur.text.length > 9);
  });
  groups.forEach((q, i) => { const n = groups[i + 1]; q.end = n ? Math.min(n.from, q.to + 0.7) : q.to + 0.25; });
  return groups;
}
export function caption(t, groups, y = 586) {
  const q = groups.find((v) => t >= v.from - 0.06 && t < v.end - 0.06);
  if (!q) return "";
  const size = q.text.length > 23 ? 24 : 26, len = q.text.length * size * 0.468 + 30, k = go(t, q.from - 0.06, 0.16);
  const body = q.words.map((w, i) => `<tspan fill="${t >= w.a - 0.04 && t < (q.words[i + 1]?.a ?? 1e9) - 0.04 ? LIT : WHITE}">${w.s}</tspan>`).join(" ");
  return g(W / 2, y + (1 - k) * 8, box(-len / 2, -23, len, 45, "#0b0d0e", { r: 11 }) + `<text y="8.500" text-anchor="middle" font-family='"Barlow Semi"' font-size="${size}" font-weight="700">${body}</text>`, { o: 0.4 + 0.6 * k });
}

/* ---------- Sahnalar ---------- */
/** scenes: [{ at, draw(t), enter: "cut" | "circle" | "up" | "left", cx, cy }]. t: butun videodagi vaqt */
export function film(scenes, words, length) {
  const groups = captions(words);
  let n = 0;
  return {
    length,
    frame(t) {
      let i = scenes.findIndex((s, j) => t >= s.at && (j === scenes.length - 1 || t < scenes[j + 1].at));
      if (i < 0) i = 0;
      const s = scenes[i], D = s.d ?? 0.42, k = i && s.enter !== "cut" ? clamp((t - s.at) / D) : 1;
      let svg = "";
      if (k >= 1) svg = s.draw(t);
      else {
        const e = io(k), under = scenes[i - 1].draw(t), id = `c${++n}`;
        if (s.enter === "up") svg = `<g transform="translate(0 ${(-H * e * 0.35).toFixed(2)})">${under}</g><g transform="translate(0 ${(H * (1 - e)).toFixed(2)})">${s.draw(t)}</g>`;
        else if (s.enter === "left") svg = `<g transform="translate(${(-W * e * 0.35).toFixed(2)} 0)">${under}</g><g transform="translate(${(W * (1 - e)).toFixed(2)} 0)">${s.draw(t)}</g>`;
        else svg = `${under}<clipPath id="${id}"><circle cx="${s.cx ?? 180}" cy="${s.cy ?? 300}" r="${(e * 760).toFixed(1)}"/></clipPath><g clip-path="url(#${id})">${s.draw(t)}</g>`;
      }
      return svg + caption(t, groups);
    },
  };
}
