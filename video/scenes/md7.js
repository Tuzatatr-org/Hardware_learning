// Media 7-dars: 1 daqiqada pitch. Liftdagi suhbat.
import * as L from "../lib.js";
const { W, H, INK, WHITE, LIT, GOLD, RED, OK, STEEL, SOFT, go, pop, show, mix, clamp, io, out, back, wave, rnd, g, box, dot, line, txt, word, tag, glow, rays, burst, check, cross, pcb, fill, person, hand, finale } = L;

const MASK = "#b0202c", TRACE = "#d6454f", CARD = "#7c1420", DEEP = "#4a0b13";
const cut = person.indexOf('<path d="M22 128l44-22"');
const bust = person.slice(0, cut) + "</g>";
const wear = (a, b, h) => bust.replaceAll("#d6454f", a).replaceAll("#a82f39", b).replaceAll("#2a201c", h);
const investor = wear("#33415c", "#232d42", "#8b9099").replace(/<\/g>$/, `<path d="M-6 76L4 96L14 76L4 70z" fill="#fff"/><path d="M4 84l7 10-4 40h-6l-4-40z" fill="#c99a2e"/><g fill="none" stroke="#15181b" stroke-width="3"><circle cx="7" cy="0" r="9"/><circle cx="26" cy="0" r="8"/><path d="M16 0h2M-2 -1L-24 -3"/></g></g>`);
const team = [wear("#2c67c9", "#1d4a96", "#2a201c"), wear("#1f9a52", "#156b39", "#5a3420"), wear("#7544ad", "#50267f", "#1c1614")];

/* ---------- Belgilar ---------- */
const house = `<path d="M-46 34V0Q-46 -38 0 -38T46 0V34z" fill="#c9f0dc" stroke="#2f8f62" stroke-width="5" stroke-linejoin="round"/><path d="M-16 -36V34M16 -36V34M-46 2H46" stroke="#2f8f62" stroke-width="3.500"/>${[-31, 0, 31].map((x) => `<path d="M${x} 32V14M${x} 22q-11 0 -12 -10q11 0 12 10q0 -12 11 -12q0 11 -11 12" fill="#1f9a52" stroke="#1f9a52" stroke-width="2.500"/>`).join("")}<rect x="-52" y="32" width="104" height="8" rx="3" fill="#8a5a34"/>`;
const thermo = (k) => `<rect x="-11" y="-42" width="22" height="62" rx="11" fill="#fff" stroke="${INK}" stroke-width="4"/><circle cy="26" r="17" fill="#fff" stroke="${INK}" stroke-width="4"/><circle cy="26" r="11" fill="${RED}"/><rect x="-4.500" y="${(16 - 46 * k).toFixed(1)}" width="9" height="${(12 + 46 * k).toFixed(1)}" rx="4.500" fill="${RED}"/>`;
const mob = (s) => `<rect x="-24" y="-42" width="48" height="84" rx="9" fill="${INK}"/><rect x="-19" y="-34" width="38" height="66" rx="3" fill="#dff4ff"/>${txt(0, 6, s, { size: 24, f: "#1f7fd0" })}<rect x="-13" y="16" width="26" height="8" rx="4" fill="${OK}"/>`;
const gadget = (t) => `<rect x="-36" y="-24" width="72" height="50" rx="6" fill="#0b6844"/><rect x="-14" y="-12" width="28" height="26" rx="3" fill="${INK}"/><circle cx="-27" cy="-15" r="3" fill="${GOLD}"/><circle cx="-27" cy="17" r="3" fill="${GOLD}"/><circle cx="27" cy="17" r="4" fill="${Math.floor(t * 2) % 2 ? "#ff5a4a" : "#7a2a24"}"/><path d="M26 -24V-40" stroke="${STEEL}" stroke-width="5" stroke-linecap="round"/>${[9, 17].map((r, i) => `<path d="M${26 - r} ${-44 - r * 0.6}A${r * 1.2} ${r * 1.2} 0 0 1 ${26 + r} ${-44 - r * 0.6}" fill="none" stroke="${LIT}" stroke-width="4" stroke-linecap="round" opacity="${(0.4 + 0.6 * Math.max(0, wave(t, 1, -i * 0.25))).toFixed(2)}"/>`).join("")}`;
const coin = (r = 20) => `<circle r="${r}" fill="${GOLD}"/><circle r="${r * 0.78}" fill="#f0cd6b"/>${txt(0, r * 0.38, "$", { size: r * 1.15, f: "#8a6410" })}`;
const idea = (k) => `${k > 0 ? glow(0, -8, k, "#ffd76a", 40) : ""}<path d="M-9 20c0-9-13-12-13-27a22 22 0 0 1 44 0c0 15-13 18-13 27z" fill="${k > 0.4 ? LIT : "#8d6a6f"}"/><rect x="-9" y="20" width="18" height="14" rx="4" fill="#c9cfd3"/>`;
/** Gap pufagi */
const say = (x, y, w, h, body, { k = 1, tail, f = WHITE, s = "none" } = {}) => g(x, y, `<path d="${tail}" fill="${f}"/>` + box(-w / 2, -h / 2, w, h, f, { r: 22, s, sw: 5 }) + body, { s: k });

/* ---------- Lift ---------- */
const sec = (t) => Math.max(0, Math.round(60 - Math.max(0, t - 3.7) * (60 / 45)));
/** open: eshik ochiqligi, x1, x2: odamlar joyi */
function lift(t, { open = 0, x1 = 92, x2 = 268, timer = 1, floor = 1, glad = 0, nod = 0 } = {}) {
  const d = 122 * open, hum = open > 0.02 ? 0 : 0.7 * wave(t, 6);
  const door = (s) => `<g transform="translate(${(s * d).toFixed(1)} 0)">${box(s < 0 ? 58 : 180, 104, 122, 470, "#9aa5ad", { r: 0 })}${box(s < 0 ? 66 : 190, 116, 104, 458, "#aeb8bf", { r: 4 })}<path d="M${s < 0 ? 84 : 208} 120V570" stroke="#c4ccd1" stroke-width="10" opacity=".7"/>${line(`M${s < 0 ? 179 : 181} 104V574`, "#5b646b", 2.5)}</g>`;
  return `${fill("#6d7880")}<rect x="0" y="0" width="${W}" height="104" fill="#56616a"/><clipPath id="hole"><rect x="58" y="104" width="244" height="470"/></clipPath><g clip-path="url(#hole)"><rect x="58" y="104" width="244" height="470" fill="#ffeeb0"/>${rays(180, 330, 1, 40, 300, "#fff8dc", 16, t * 10)}${door(-1)}${door(1)}</g>
    <rect x="50" y="98" width="260" height="10" fill="#3f484f"/><rect x="48" y="98" width="10" height="480" fill="#3f484f"/><rect x="302" y="98" width="10" height="480" fill="#3f484f"/>
    ${box(96, 26, 168, 58, "#0b0d0e", { r: 13 })}${g(0, 0, `<path d="M118 62l12 -18l12 18z" fill="#ff8a3c"/>` + txt(162, 66, floor, { size: 36, f: "#ff8a3c" }))}${timer > 0 ? line("M190 38V72", "#2b3238", 3) + txt(228, 67, `${t < 3.6 ? "" : sec(t)}`, { size: 38, f: LIT, o: timer }) : ""}
    ${g(x1, 402 + hum + 1.2 * wave(t, 0.5), person, { s: 1.0 })}${g(x2, 402 + hum + 1.2 * wave(t, 0.5, 0.4) - 7 * Math.abs(Math.sin(nod * 9)) * clamp(nod * 4) * clamp(3 - nod * 2.4), glad ? investor.replace('M6 28c6 5 13 4 17-1', "M4 25c6 10 16 9 20-2") : investor.replace('M6 28c6 5 13 4 17-1', "M7 30h15"), { sx: -1.0, sy: 1.0 })}`;
}
/* 1: liftda */
function hook(t) {
  const close = 1 - go(t, 0.25, 1.1, io), fl = 1 + Math.floor(clamp((t - 1.6) / 3.6) * 3);
  return `${lift(t, { open: close, timer: go(t, 3.6, 0.15), floor: fl })}
    ${t > 3.55 ? g(180, 190, `<circle r="66" fill="#0b0d0e"/><circle r="54" fill="none" stroke="#2b3238" stroke-width="10"/><circle r="54" fill="none" stroke="${LIT}" stroke-width="10" stroke-linecap="round" transform="rotate(-90)" pathLength="1" stroke-dasharray="${(1 - go(t, 3.8, 1.9, L.lin) * 0.05).toFixed(3)} 2"/>` + txt(0, 12, "60", { size: 58 }) + txt(0, 34, "soniya", { size: 19, f: "#aab4bb" }), { s: pop(t, 3.6) }) : ""}
    ${t > 4.65 ? say(150, 298, 232, 70, txt(0, 14, "Nima deysiz?", { size: 40, f: MASK }), { k: pop(t, 4.7), tail: "M-60 20L-56 66L-20 26z" }) : ""}`;
}
/* 2: chiroyli, lekin tushunarsiz gap */
function vague(t) {
  const w = [[7.6, "Biz", -118, -34], [8.0, "innovatsion", 18, -34], [8.7, "ekotizim", -72, 10], [9.3, "yaratyapmiz", 34, 52]], bad = go(t, 11.0, 0.25);
  return `${lift(t, { floor: 4 + Math.floor((t - 5.6) / 3.6) })}
    ${t > 7.3 ? say(180, 208, 318, 158, w.map(([a, s, x, y]) => word(t, a, x, y + 6, s, { size: 41, f: bad > 0 ? "#a9a3a4" : MASK })).join("") + (t > 9.6 && bad < 0.5 ? [[-130, 46], [128, 0], [-140, -64], [136, -60]].map(([x, y], i) => g(x, y, `<path d="M0 -12L3 -3L12 0L3 3L0 12L-3 3L-12 0L-3 -3z" fill="${GOLD}"/>`, { s: pop(t, 9.6 + i * 0.12) * (1 + 0.2 * wave(t, 1.5, i * 0.25)), r: t * 40 })).join("") : ""), { k: pop(t, 7.35), tail: "M-108 60L-92 126L-58 64z" }) : ""}
    ${t > 5.7 && t < 7.4 ? word(t, 5.85, 180, 200, "Ko‘pchilik shunday:", { size: 38, f: WHITE }) : ""}
    ${t > 11.0 ? [0, 1, 2].map((i) => g(230 + i * 34, 338 - (i === 1 ? 7 : 0), txt(0, 0, "?", { size: 52, f: LIT }), { s: pop(t, 11.05 + i * 0.22), r: (i - 1) * 14 + 5 * wave(t, 0.8, i * 0.3) })).join("") : ""}${cross(326, 138, pop(t, 12.2), 24)}`;
}
/* 3: aniq gap */
function clear(t) {
  const icons = [[14.5, -112, house, 0.62], [15.0, -40, thermo(0.35 + 0.35 * Math.abs(wave(t, 0.35))), 0.72], [15.8, 32, mob("24°"), 0.76], [17.0, 108, gadget(t), 0.8]];
  const L1 = [[14.5, "Issiqxona haroratini", -46], [15.7, "telefondan boshqaradigan", -14], [17.0, "qurilma yasaymiz.", 18]];
  const good = t > 18.2;
  return `${lift(t, { floor: 6 + Math.floor((t - 13) / 3.4), glad: good, nod: good ? t - 18.4 : 0 })}
    ${t < 14.3 ? g(0, 0, word(t, 13.25, 180, 200, "Endi buni eshiting:", { size: 39, f: LIT }), { o: 1 - go(t, 14.08, 0.17) }) : ""}
    ${t > 14.2 ? say(180, 202, 332, 176, icons.map(([a, x, art, s]) => g(x, -40, art, { s: s * pop(t, a) })).join("") + L1.slice(0, 3).map(([a, s], i) => { const y = 24 + i * 26; return g(0, y, txt(0, 0, s, { size: 25, f: INK }), { o: go(t, a, 0.2) }); }).join(""), { k: pop(t, 14.25), tail: "M-108 70L-92 122L-58 74z", s: good ? OK : "none" }) : ""}
    ${good ? g(284, 317, idea(1), { s: 0.82 * pop(t, 18.35) }) + g(180, 526, box(-152, -32, 304, 60, OK, { r: 16 }) + txt(0, 11, t < 19.1 ? "Bitta gap" : "Bitta gap, hammasi aniq!", { size: t < 19.1 ? 36 : 28 }), { s: pop(t, 18.4) }) : ""}`;
}

/* 4: yetti blok */
const B = [[0, "Nima qilamiz"], [22.15, "Bozor"], [31.25, "Natija"], [33.55, "Kashfiyot"], [37.35, "Pul"], [39.55, "Jamoa"], [42.7, "So‘rov"]];
const bars = (t, n) => Array.from({ length: 7 }, (_, i) => box(18 + i * 46.7, 26, 42, 11, i < n ? LIT : "#ffffff40", { r: 5.5 })).join("");
const money = (v) => String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
function body(t, n) {
  if (n === 1) {
    const cnt = 2000 * go(t, 26.5, 0.8, io), sum = 200000 * go(t, 29.6, 0.8, io), field = go(t, 26.4, 0.3), ask = 1 - go(t, 26.2, 0.25);
    const many = Array.from({ length: 20 }, (_, i) => g(-126 + (i % 5) * 63, -78 + Math.floor(i / 5) * 45, house, { s: 0.5 * pop(t, 26.5 + i * 0.035) })).join("");
    return `${ask > 0 ? g(0, -28, house, { s: 1.5 * pop(t, 22.4) * ask }) + g(0, 100, txt(0, 0, "nechta mijoz bor?", { size: 34, o: go(t, 23.0, 0.2) }) + txt(0, 42, "qancha to‘laydi?", { size: 34, f: LIT, o: go(t, 24.6, 0.2) }), { o: ask }) : ""}
      ${field > 0 ? many + (t > 28.2 ? [-126, -63, 0, 63, 126].map((x, i) => g(x + 14, -92 + 3 * wave(t, 1, i * 0.2), coin(13), { s: pop(t, 28.3 + i * 0.07) })).join("") : "") : ""}
      ${t > 26.4 ? g(0, 134, txt(-92, 0, money(cnt), { size: 46, f: WHITE }) + txt(-92, 26, "issiqxona", { size: 21, f: "#ffc9c4" }) + (t > 28.1 ? txt(0, 0, "×", { size: 44, f: LIT, o: go(t, 28.1, 0.2) }) + g(84, 0, txt(0, 0, "100 $", { size: 46 }) + txt(0, 26, "yiliga", { size: 21, f: "#ffc9c4" }), { s: pop(t, 28.3) }) : "")) : ""}
      ${t > 29.45 ? g(0, 208, box(-140, -36, 280, 62, LIT, { r: 15 }) + txt(0, 12, `= ${money(sum)} $`, { size: 44, f: INK }), { s: pop(t, 29.5) }) : ""}`;
  }
  const at = B[n][0];
  if (n === 2) return `${g(0, -22, gadget(t), { s: 1.75 * pop(t, at + 0.15) })}${[["prototip bor", 31.9], ["sinovdan o‘tdi", 32.35], ["3 ta mijoz ishlatyapti", 32.8]].map(([s, a], i) => g(0, 88 + i * 50, box(-140, -21, 280, 43, "#ffffff1f", { r: 11 }) + check(-116, 0, 1, 14) + txt(-90, 9, s, { size: 26, a: "start" }), { s: pop(t, a) })).join("")}`;
  if (n === 3) { const lit = go(t, 34.5, 0.3), head = (x, y, a, s) => g(x, y, a, { s }); return `${[-112, -56, 56, 112].map((x, i) => head(x, 34, wear("#8b5a5e", "#6e4448", "#3a2023"), 0.52) + g(x + 4, -22, txt(0, 0, "?", { size: 40, f: "#ffc9c4" }), { s: pop(t, 35.4 + i * 0.14) })).join("")}${head(0, 16, bust, 0.78)}${g(3, -66, idea(lit), { s: 0.95 * pop(t, 34.3) })}<rect x="-150" y="108" width="300" height="60" fill="${CARD}"/>${txt(0, 150, "siz bilasiz,", { size: 34, f: LIT, o: go(t, 34.6, 0.2) })}${txt(0, 190, "boshqalar hali bilmaydi", { size: 28, o: go(t, 35.4, 0.2) })}`; }
  if (n === 4) return `${[[-74, 3], [0, 5], [74, 8]].map(([x, h], c) => Array.from({ length: h }, (_, i) => { const a = at + 0.2 + c * 0.22 + i * 0.07, k = go(t, a, 0.24, (q) => q * q); return t < a ? "" : g(x, mix(-108, 72 - i * 17, k), `<path d="M-30 0v10a30 11 0 0 0 60 0V0z" fill="#a87b1c"/><ellipse rx="30" ry="11" fill="${GOLD}"/><ellipse rx="21" ry="7" fill="#f0cd6b"/>`, { o: go(t, a, 0.1) }); }).join("")).join("")}${g(-76, 148, txt(0, 0, "sotuv", { size: 36, f: INK }).replace("<text", `<rect x="-62" y="-36" width="124" height="54" rx="14" fill="${WHITE}"/><text`), { s: pop(t, 38.15) })}${g(76, 148, txt(0, 0, "obuna", { size: 36, f: INK }).replace("<text", `<rect x="-62" y="-36" width="124" height="54" rx="14" fill="${LIT}"/><text`), { s: pop(t, 38.45) })}`;
  if (n === 5) return `${team.map((p, i) => g([-96, 0, 96][i], [6, -20, 6][i], p, { s: 0.7 * pop(t, at + 0.15 + i * 0.13) })).join("")}<rect x="-162" y="82" width="324" height="60" fill="${CARD}"/>${["hardware", "dastur", "media"].map((s, i) => tag([-100, 0, 100][i], 116, s, { f: ["#2c67c9", OK, "#7544ad"][i], size: 21, k: pop(t, 40.4 + i * 0.2) })).join("")}${txt(0, 186, "nega aynan siz?", { size: 37, f: LIT, o: go(t, 40.5, 0.2) })}`;
  return `${g(0, -26, box(-86, -62, 172, 112, WHITE, { r: 26 }) + `<path d="M-40 40L-58 82L-4 44z" fill="#fff"/>` + txt(0, 26, "?", { size: 104, f: MASK }), { s: pop(t, at + 0.15), r: 3 * wave(t, 0.8) })}${[["pul", 43.45, -120], ["mijoz", 43.75, -32], ["maslahat", 44.05, 88]].map(([s, a, x]) => tag(x, 112, s, { f: LIT, c: INK, size: 27, k: pop(t, a) })).join("")}${txt(0, 184, "sizga nima kerak?", { size: 37, o: go(t, 43.4, 0.2) })}`;
}
function blocks(t) {
  let n = 0; B.forEach(([a], i) => { if (t >= a) n = i; });
  const a = B[n][0], k = n ? go(t, a, 0.34, io) : 1, one = (q, i, dx) => g(180 + dx, 316, box(-162, -224, 324, 456, CARD, { r: 26 }) + dot(-120, -172, 27, LIT) + txt(-120, -160, i + 1, { size: 34, f: INK }) + txt(-82, -157, B[i][1], { size: 46, a: "start" }) + body(q, i));
  const intro = go(t, 21.95, 0.3, io);
  return `${pcb(MASK, TRACE, { shift: -2 * (t - 20), pads: false })}${bars(t, n + 1)}
    ${n === 0 ? word(t, 20.5, 180, 128, "Keyin tartib bilan", { size: 45, o: 1 - intro }) + B.map(([, s], i) => g(180, 186 + i * 52, box(-130, -21, 260, 43, i ? CARD : OK, { r: 12 }) + dot(-104, 0, 15, i ? "#ffffff30" : WHITE) + (i ? txt(-104, 8, i + 1, { size: 22 }) : line("M-111 0l5 6l10 -11", OK, 4)) + txt(-76, 10, s, { size: 28, a: "start" }), { s: pop(t, 20.6 + i * 0.1) * (1 - intro) })).join("") : ""}
    ${n > 1 && k < 1 ? one(t, n - 1, -400 * k) : ""}${n > 0 ? one(t, n, 400 * (1 - k)) : ""}`;
}

/* 5: 7 x 8 soniya, eshik ochiladi */
function door(t) {
  const lines = go(t, 47.7, 0.4, io), open = go(t, 49.25, 0.7, io);
  if (lines < 1) {
    const fillN = clamp((t - 46.0) / 1.5) * 7;
    return `${pcb(MASK, TRACE, { shift: -2 * (t - 45), pads: false })}${g(180, 150, txt(-86, 0, "7", { size: 130, f: LIT }) + txt(-86, 38, "savol", { size: 34 }), { s: pop(t, 45.05) })}${t > 46 ? g(180, 150, txt(0, -20, "×", { size: 60 }) + txt(92, 0, "8", { size: 130, f: LIT }) + txt(92, 38, "soniya", { size: 34 }), { s: pop(t, 46.15) }) : ""}
      ${Array.from({ length: 7 }, (_, i) => { const q = clamp(fillN - i); return g(180, 238 + i * 40, box(-150, -16, 300, 32, CARD, { r: 9 }) + box(-150, -16, 300 * q, 32, i % 2 ? "#f0cd6b" : LIT, { r: 9 }) + txt(-136, 8, B[i][1], { size: 22, a: "start", f: q > 0.45 ? INK : WHITE }) + txt(138, 8, `${(i + 1) * 8} s`, { size: 22, a: "end", f: q > 0.9 ? INK : WHITE }), { s: pop(t, 45.2 + i * 0.05) }); }).join("")}`;
  }
  return `${lift(t, { open, floor: 12, glad: 1, x1: 88, x2: 272 })}${t > 48.3 ? word(t, 48.35, 180, 176, "Ulgurdik!", { size: 58, f: open > 0.4 ? MASK : LIT }) : ""}${t > 49.75 ? say(192, 262, 280, 74, txt(0, 13, "Ertaga gaplashamiz!", { size: 30, f: INK }), { k: pop(t, 49.8), tail: "M44 20L70 74L88 22z" }) : ""}`;
}
function doorIn(t) { return door(t); }

/* 6: xulosa va ilova */
function end(t) {
  const names = ["Nima qilamiz", "Bozor", "Natija", "Kashfiyot", "Pul", "Jamoa", "So‘rov"], at = (i) => 55.05 + i * 0.26, n = names.filter((_, i) => t >= at(i)).length, run = clamp((t - 57.35) / 1.5), left = Math.round(56 * (1 - go(t, 57.45, 2.6, L.lin)));
  const app = () => `${names.map((s, i) => { const y = -102 + i * 31, on = i < n, hot = run > 0 && Math.floor(run * 6.99) >= i; return box(-84, y - 13, 168, 27, on ? (hot ? LIT : WHITE) : "#dfe5e1", { r: 7, s: on ? "#cdd5d1" : "none", sw: 2 }) + txt(-72, y + 7, i + 1, { size: 18, f: SOFT }) + (on ? g(-50, y + 7, txt(0, 0, s, { size: 20, f: INK, a: "start" }), { s: pop(t, at(i), 0.25) }) : ""); }).join("")}
    ${box(-84, 120, 168, 44, t > 57.3 ? MASK : "#cfd6d2", { r: 12 })}${t > 57.3 ? txt(0, 151, `0:${String(left).padStart(2, "0")}`, { size: 30 }) : txt(0, 150, "Taymer", { size: 24, f: SOFT })}${hand(40, t < 57.0 ? -90 + Math.min(6, n) * 31 : 146 + (Math.abs(t - 57.3) < 0.12 ? 0 : 9), { o: go(t, 54.8, 0.2) })}`;
  return finale(t, { at: 50.5, turn: 53.95, mask: MASK, trace: TRACE, card: CARD, y0: 214, gap: 172, title: "Pitchni yig‘ing", body: app, sign: "O‘rgan: Media, 7-dars", signAt: 59.15, rows: [
    { at: 51.35, art: g(0, 0, `<path d="M0 -40L10 -10L40 0L10 10L0 40L-10 10L-40 0L-10 -10z" fill="${GOLD}"/>`, { r: 12 * wave(t, 0.3) }), a: "Chiroyli gap", b: "yetmaydi", mark: "no", markAt: 52.2 },
    { at: 52.75, art: `<circle r="38" fill="#fff"/><circle r="27" fill="${RED}"/><circle r="16" fill="#fff"/><circle r="7" fill="${RED}"/><path d="M4 -4L38 -38M28 -40l11 1l1 11" stroke="${LIT}" stroke-width="6" stroke-linecap="round" fill="none"/>`, a: "Aniq gap", b: "ishlaydi", mark: "ok", markAt: 53.3 }] });
}

export default (words) => L.film([
  { at: 0, draw: hook },
  { at: 5.55, draw: vague, enter: "cut" },
  { at: 13.0, draw: clear, enter: "cut" },
  { at: 20.3, draw: blocks, enter: "circle", cx: 180, cy: 220 },
  { at: 44.95, draw: doorIn, enter: "left" },
  { at: 50.4, draw: end, enter: "circle", cy: 300 },
], words, 60.6);
export const poster = 5.2;
export const music = 0.2;
export const sounds = [
  [0.2, "swipe"], [1.3, "knock"], [1.7, "hum", 1.6], [3.6, "ding", 3], [4.7, "pop"], [5.85, "pop"], [7.35, "pop"], ...[7.6, 8.0, 8.7, 9.3].map((a) => [a, "tick"]), [9.6, "ding", 5], [11.05, "blip", 2], [11.27, "blip", 1], [11.49, "blip", 0], [12.2, "fail"],
  [13.25, "pop"], [14.25, "pop"], ...[14.5, 15.0, 15.8, 17.0].map((a, i) => [a, "ding", i]), [18.35, "win"], [19.1, "pop"],
  [20.3, "whoosh"], ...Array.from({ length: 7 }, (_, i) => [20.6 + i * 0.1, "tick"]), [22.15, "swipe"], [22.4, "pop"], [26.5, "count", 0.8], [28.3, "ding", 2], [29.5, "count", 0.8], [30.45, "ding", 5],
  [31.25, "swipe"], [31.9, "tick"], [32.35, "tick"], [32.8, "ding", 2], [33.55, "swipe"], [34.5, "ding", 4], ...[0, 1, 2, 3].map((i) => [35.4 + i * 0.14, "tick"]), [37.35, "swipe"], ...Array.from({ length: 9 }, (_, i) => [37.86 + i * 0.09, "ding", 6 + (i % 3)]), [39.55, "swipe"], [40.4, "tick"], [40.6, "tick"], [40.8, "tick"], [42.7, "swipe"], [43.45, "pop"], [43.75, "pop"], [44.05, "pop"],
  [44.95, "whoosh"], [45.05, "pop"], [46.15, "count", 1.3], [48.35, "pop"], [48.5, "ding", 7], [49.25, "swipe"], [49.8, "win"],
  [50.4, "whoosh"], [51.35, "pop"], [52.2, "fail"], [52.75, "pop"], [53.3, "ding", 4], [53.9, "swipe"], ...Array.from({ length: 7 }, (_, i) => [55.05 + i * 0.26, "click"]), [57.3, "click"], ...[57.7, 58.1, 58.5].map((a) => [a, "tick"]), [59.15, "win"],
];
