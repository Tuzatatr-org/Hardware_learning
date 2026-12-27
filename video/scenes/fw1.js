// Firmware 1-dars: chip LEDni qachon yoqishni qayerdan biladi.
import * as L from "../lib.js";
const { W, H, INK, WHITE, LIT, GOLD, RED, OK, STEEL, go, pop, show, mix, clamp, io, out, back, wave, g, box, dot, line, txt, word, tag, track, face, spark, glow, burst, check, pcb, fill, led, resistor, chip, hand, code, finale } = L;

const MASK = "#12479d", TRACE = "#2c67c9", DEEP = "#0c3274", CARD = "#0d3a85";
const LINES = ["void loop() {", "  digitalWrite(13, HIGH);", "  delay(1000);", "  digitalWrite(13, LOW);", "  delay(1000);", "}"];
const DAFTAR = ["13-oyoqni tayyorla", "13-oyoqqa 5 V ber", "1 soniya kut", "13-oyoqqa 0 V ber", "1 soniya kut"];

/** Ishchi (protsessor): markazi (0,0), oyoq tagi y = 78. rh, lh: qo'l uchlari */
function worker(t, { look = 0, rh = [58, 22], lh = [-58, 26], step = 0, mood = "ok", hat = 1 } = {}) {
  const q = step ? wave(t, 3) * 9 * step : 0, arm = (x, y, [a, b]) => line(`M${x} ${y}Q${(x + a) / 2} ${Math.max(y, b) + 12} ${a} ${b}`, "#c9cfd3", 8) + dot(a, b, 9, WHITE, { s: INK, sw: 3 });
  const pins = [-20, 0, 20].map((y) => `<rect x="-47" y="${y - 3}" width="12" height="6" rx="2" fill="${GOLD}"/><rect x="35" y="${y - 3}" width="12" height="6" rx="2" fill="${GOLD}"/>`).join("");
  return line(`M-16 30L${-16 + q} 74h-9`, "#c9cfd3", 8) + line(`M16 30L${16 - q} 74h9`, "#c9cfd3", 8) + arm(-38, 6, lh) + pins + box(-38, -36, 76, 72, "#1d2023", { r: 11, s: "#3a4147", sw: 3 }) + g(0, 4, face({ mood, look, t, id: 3, c: WHITE }), { s: 3.5 }) + arm(38, 6, rh)
    + (hat ? `<path d="M-33 -36a33 29 0 0 1 66 0z" fill="${LIT}"/><path d="M-8 -64h16v28h-16z" fill="#fff3a8"/><rect x="-42" y="-41" width="84" height="10" rx="5" fill="#e9bf2f"/>` : "");
}
/** Daftar (Flash): 5 qator, k = nechta qator yozilgan, hl = o'qilayotgan qator */
const notebook = (hl, k = 9) => `${box(-146, -88, 292, 184, "#00000030", { r: 12 })}${box(-150, -94, 292, 184, "#f8f5ea", { r: 12 })}<path d="M-112 -92V88" stroke="#e58f86" stroke-width="2"/>${Array.from({ length: 11 }, (_, i) => `<rect x="${-139 + i * 26}" y="-104" width="7" height="22" rx="3.500" fill="#8d979f"/>`).join("")}
  ${DAFTAR.map((s, i) => { const y = -76 + i * 32, on = Math.abs(hl - i) < 0.5, q = clamp(k - i); return q <= 0 ? "" : (on ? box(-146, y, 284, 31, LIT, { r: 6 }) : "") + txt(-131, y + 23, i + 1, { size: 20, f: on ? INK : "#a9a489" }) + `<clipPath id="dq${i}"><rect x="-108" y="${y}" width="${(250 * q).toFixed(1)}" height="32"/></clipPath><g clip-path="url(#dq${i})">${txt(-102, y + 23, s, { size: 25, f: INK, a: "start" })}</g>`; }).join("")}`;
/** Bir soniyalik soat halqasi */
const ring = (x, y, k, s = 1) => g(x, y, `<circle r="38" fill="#0b0d0e"/><circle r="30" fill="none" stroke="#2b3238" stroke-width="8"/>${k > 0.003 ? `<circle r="30" fill="none" stroke="${LIT}" stroke-width="8" stroke-linecap="round" transform="rotate(-90)" pathLength="1" stroke-dasharray="${clamp(k).toFixed(3)} 2"/>` : ""}${txt(0, 9, "1 s", { size: 26 })}`, { s });

/* 1: ko'zi ham, qo'li ham yo'q */
function hook(t) {
  const e = Math.max(0, t - 0.95), a = Math.max(0, t - 1.85), drop = (q, v = 160) => -v * q + 760 * q * q;
  const lit = t < 2.6 ? 0 : t < 7.7 ? (Math.floor((t - 2.7) / 0.9) % 2 === 0 ? go(t - 2.7, Math.floor((t - 2.7) / 0.9) * 0.9, 0.08) : 0) : 1;
  const eye = (x, id) => g(x, -6 + drop(e, 210 + id * 60), `<ellipse rx="19" ry="23" fill="#fff"/><circle cx="${4 * wave(t, 0.5)}" cy="2" r="9" fill="${INK}"/><circle cx="${4 * wave(t, 0.5) + 3}" cy="-2" r="3" fill="#fff"/>`, { r: e * (id ? 190 : -230) });
  const arm = (d) => g(d * 82, 26 + drop(a, 130), line(`M0 0C${d * 26} 12 ${d * 34} -14 ${d * 28} ${-44 - 5 * wave(t, 2)}`, WHITE, 11) + g(d * 28, -56 - 5 * wave(t, 2), `<circle r="16" fill="#fff"/><path d="M-9 -8v-16M0 -12v-17M9 -8v-16" stroke="#fff" stroke-width="8" stroke-linecap="round"/>`, { r: d * 12 }), { r: d * a * 150 });
  const page = go(t, 6.75, 0.75, io), eat = go(t, 7.6, 0.45, io), ask = pop(t, 4.4);
  return `${pcb(MASK, TRACE, { pads: false })}
    ${line("M212 330H294.6V232", GOLD, 8) + line("M212 366H323.4V224", "#0d2f6b", 8)}${lit ? glow(309, 150, lit * 1.2, "#ff6a58", 74) : ""}${g(309, 158, led({ on: lit }), { s: 1.6 })}
    ${t < 3.2 ? g(130, 330, arm(-1) + arm(1)) : ""}${g(130, 330, chip(150, "", 9) + (t < 2.8 ? eye(-26, 0) + eye(26, 1) : "") + (t > 2.2 ? txt(0, 13, "CHIP", { size: 38, f: "#8d979f", o: go(t, 2.3, 0.3) * (1 - go(t, 7.9, 0.2)) }) : ""), { s: 1 + 0.05 * Math.sin(clamp((t - 7.9) / 0.5) * 3.14) })}
    ${t < 2.95 ? "" : word(t, 4.4, 130, 206, "Kim?", { size: 76, f: LIT, o: 1 - go(t, 6.8, 0.25) })}
    ${page > 0 ? g(mix(-150, 130, page), mix(120, 200, page) + 130 * eat, code(-105, -62, 210, LINES, { size: 12, num: false }), { s: 1 - 0.88 * eat, r: -8 + 8 * page, o: 1 - go(t, 7.95, 0.1) }) : ""}
    ${t > 7.9 ? glow(130, 330, 1 - go(t, 8.5, 0.5) * 0.4, LIT, 110) + g(130, 330, `<path d="M-52 -34h64M-52 -12h88M-40 10h70M-52 32h50" stroke="${LIT}" stroke-width="9" stroke-linecap="round"/>`, { s: pop(t, 7.95) }) : ""}
    ${t > 7.1 ? g(180, 84, txt(0, 0, "Siz yozgan dastur!", { size: 43, f: LIT }), { s: pop(t, 7.25) }) : ""}`;
}

/* 2: chip ichida: daftar, ishchi, stol */
function inside(t) {
  const small = go(t, 16.5, 0.6, io), off = show(t, 15.2, 16.6, 0.15), hl = t < 19.3 ? -1 : t < 22.1 ? 1 : t < 23.4 ? 2 : -1, k = 5 * go(t, 13.3, 1.3, L.lin);
  const come = go(t, 16.9, 0.6, out), lampIn = go(t, 18.2, 0.5) * (1 - go(t, 23.3, 0.4, io)), desk = go(t, 23.5, 0.6, out), press = show(t, 20.95, 21.5, 0.12), on = go(t, 21.15, 0.1), wx = mix(-80, 104, come) + 0 * desk;
  const toDesk = go(t, 25.3, 0.4, io);
  const rh = t < 23.5 ? [mix(58, 66, press), mix(-6, 18, press)] : [mix(58, 84 + 4 * wave(t, 3), toDesk), mix(22, 14 + 4 * wave(t, 4), toDesk)];
  const note = (at, x, y, c, s, r) => g(x, y, box(-31, -23, 62, 46, c, { r: 3 }) + txt(0, 9, s, { size: 25, f: INK }), { s: pop(t, at), r });
  return `${fill(DEEP)}${line("M-20 120H40L70 150V300", "#133f8e", 9) + line("M380 70H330L300 100V330", "#133f8e", 9)}<rect y="508" width="${W}" height="140" fill="#08224f"/>
    ${off > 0 ? "" : ""}
    ${t < 17 ? g(180, 118, txt(0, 0, "Flash xotira", { size: 54 }), { s: pop(t, 10.8), o: (1 - go(t, 16.5, 0.25)) * (1 - off) }) + g(180, 172, txt(0, 0, "o‘chmaydigan daftar", { size: 32, f: LIT }), { s: pop(t, 12.3), o: (1 - go(t, 16.5, 0.25)) * (1 - off) }) : ""}
    ${off > 0 ? `<rect x="-10" y="-10" width="380" height="660" fill="#02060d" opacity="${(0.86 * off).toFixed(3)}"/>` : ""}
    ${g(180, mix(322, 192, small), notebook(hl, k), { s: pop(t, 10.4, 0.5) * mix(1.12, 1, small) })}
    ${off > 0.1 ? g(180, 118, txt(0, 0, "Tok yo‘q...", { size: 48, f: "#ff8a7c" }), { o: off }) : ""}${t < 17 ? check(326, 226, pop(t, 15.8) * (1 - small), 26) : ""}
    ${tag(180, 74, "Flash: daftar", { f: LIT, c: INK, size: 24, k: pop(t, 16.95) })}
    ${hl >= 0 && t < 22.0 ? line(`M${wx + 20} 408L150 ${192 - 76 + hl * 32 + 32}`, LIT, 4, { dash: "3 10", off: -t * 40, o: go(t, 19.9, 0.2) }) : ""}
    ${lampIn > 0 ? g(180 * (1 - lampIn), 0, line("M196 470H280V440", GOLD, 7) + line("M304 430V506", "#0a1a3a", 7) + glow(292, 374, on, "#ff6a58", 64) + g(292, 378, led({ on }), { s: 1.35 }) + box(166, 454 + 6 * press, 38, 16, RED, { r: 5 }) + box(158, 468, 54, 40, "#c9cfd3", { r: 6 }) + txt(185, 497, "13", { size: 22, f: INK })) : ""}
    ${desk > 0 ? g(230 * (1 - desk), 0, line("M196 484V508M338 484V508", "#8a5a34", 9) + `<path d="M196 424H338L352 474H182z" fill="#c98d56"/><rect x="180" y="472" width="174" height="14" rx="4" fill="#8a5a34"/>` + note(25.7, 226, 448, "#ffe45c", t < 27.1 ? "x = 5" : "x = 6", -5) + note(26.4, 306, 446, "#ffb3c1", "y = 8", 4)) : ""}
    ${come > 0 ? g(wx, 432, worker(t, { look: 0.6, rh, step: come < 1 ? 1 : 0, lh: [-54, 24] })) : ""}
    ${t > 21.0 && t < 22.0 ? burst(292, 366, t - 21.15, { r: 60, n: 10 }) : ""}
    ${tag(104, 536, "Protsessor: ishchi", { f: LIT, c: INK, size: 20, k: pop(t, 18.2) })}${tag(284, 536, "RAM: stol", { f: LIT, c: INK, size: 20, k: pop(t, 24.6) })}`;
}

/* 3: setup va loop */
const steps = ["yoq", "kut", "o‘chir", "kut"];
function parts(t) {
  const c1 = pop(t, 28.75), c2 = pop(t, 29.05), live = go(t, 31.9, 0.4), dim1 = go(t, 33.3, 0.4), spin = Math.max(0, t - 33.9), ang = -90 + spin * 150, near = (i) => Math.max(0, 1 - Math.abs((((ang + 90 - i * 90) % 360) + 540) % 360 - 180) / 40) * (spin > 0 ? 1 : 0);
  const R = 68, q = (a) => [R * Math.cos((a * Math.PI) / 180), R * Math.sin((a * Math.PI) / 180)], [rx, ry] = q(ang);
  return `${pcb(MASK, TRACE, { shift: -2 * (t - 28), pads: false })}
    ${word(t, 28.2, 180, 72, "Dastur ikki qismdan", { size: 39 })}
    ${g(180, 176, box(-162, -72, 324, 144, CARD, { r: 20, s: t < 33.3 && t > 29.7 ? LIT : "none", sw: 4 }) + txt(-142, -24, "setup()", { size: 33, f: LIT, a: "start", font: "mono" }) + txt(-142, 12, "13-oyoqni", { size: 27, a: "start", o: go(t, 31.4, 0.3) }) + txt(-142, 44, "tayyorlaydi", { size: 27, a: "start", o: go(t, 31.9, 0.3) })
      + g(118, 34, box(-24, -20, 48, 40, live > 0.5 ? GOLD : "#5b6b8a", { r: 8 }) + txt(0, 9, "13", { size: 25, f: live > 0.5 ? INK : WHITE }), { s: go(t, 31.3, 0.3) * (1 + 0.25 * Math.sin(live * 3.14)) }) + g(92, -32, `<circle r="33" fill="none" stroke="#ff8a7c" stroke-width="5"/>` + txt(0, 2, "1", { size: 32, f: "#ff8a7c" }) + txt(0, 18, "marta", { size: 15, f: "#ff8a7c" }), { s: mix(2.4, 1, go(t, 30.15, 0.22)) * (t > 30.15 ? 1 : 0), r: -12, o: go(t, 30.15, 0.12) }), { s: c1, o: 1 - 0.35 * dim1 })}
    ${g(180, 394, box(-162, -124, 324, 248, CARD, { r: 20, s: dim1 > 0.5 ? LIT : "none", sw: 4 }) + txt(-142, -78, "loop()", { size: 33, f: LIT, a: "start", font: "mono" }) + txt(-142, 92, "to‘xtovsiz", { size: 27, a: "start", o: go(t, 34.8, 0.3) })
      + g(48, 6, `<circle r="${R}" fill="none" stroke="#2f62bd" stroke-width="12"/>${spin > 0 ? `<g transform="rotate(${ang.toFixed(1)})"><path d="M${R} 0A${R} ${R} 0 0 0 ${q(-70).map((v) => v.toFixed(1)).join(" ")}" fill="none" stroke="${LIT}" stroke-width="12" stroke-linecap="round" opacity=".55"/></g>` : ""}${steps.map((s, i) => { const [x, y] = q(-90 + i * 90), n = near(i); return g(x, y, box(-37, -18, 74, 36, n > 0.3 ? WHITE : "#1d55b5", { r: 10 }) + txt(0, 8, s, { size: 24, f: n > 0.3 ? INK : WHITE }), { s: 1 + 0.16 * n }); }).join("")}${spin > 0 ? g(rx * 0.56, ry * 0.56, spark(0, 0, { t, look: Math.cos(((ang + 90) * Math.PI) / 180), mood: "wow" }), { s: 1.5 }) : ""}`), { s: c2 })}`;
}

/* 4: kod va sxema */
const HL = [[37.2, 1], [40.4, 2], [41.4, 3], [43.6, 4], [44.9, 1]];
const row = (t) => { let r = -1; for (const [a, i] of HL) if (t >= a) r = i; return r; };
/** Chip, 13-oyoq va LED. on = 0..1 */
function circuit(t, on) {
  const P = track([[150, 402], [272.4, 402], [272.4, 344], [298.6, 344], [298.6, 456], [150, 456]]), n = 8, men = on > 0.5 ? Array.from({ length: n }, (_, i) => { const [x, y] = P.at((i * P.L) / n + ((t * 70) % (P.L / n))); return y > 344.5 ? spark(x, y, { t, id: i, s: 0.9 }) : ""; }).join("") : "";
  return line("M140 402H272.4", on > 0.5 ? GOLD : "#6f86b3", 8) + line("M298.6 392V456H140", on > 0.5 ? GOLD : "#6f86b3", 8) + glow(286, 320, on * 1.2, "#ff6a58", 78) + g(286, 326, led({ on }), { s: 1.4 }) + g(74, 430, chip(96, "", 7)) + txt(70, 439, "CHIP", { size: 24, f: "#aab4bb" }) + men + g(206, 402, resistor([2, 2, 1]), { s: 0.5 }) + box(106, 384, 42, 36, on > 0.5 ? GOLD : "#d9dee1", { r: 8 }) + txt(127, 411, "13", { size: 24, f: INK }) + box(106, 440, 42, 32, "#2b3238", { r: 8, s: "#59626a", sw: 2 }) + txt(127, 463, "0 V", { size: 18 });
}
function watch(t) {
  const r = row(t), on = (t >= 38.9 && t < 42.35) || t >= 45.35 ? 1 : 0, w1 = clamp((t - 40.4) / 1), w2 = clamp((t - 43.6) / 1.2), hop = go(t, 44.75, 0.5, io) * (1 - go(t, 45.9, 0.3));
  return `${pcb(MASK, TRACE, { pads: false })}
    ${word(t, 36.5, 180, 66, "Kuzating", { size: 44, f: LIT })}
    ${code(16, 88, 328, LINES, { size: 18.5, num: false, hl: r, lh: 27 })}
    ${hop > 0 ? line("M318 222C346 214 346 144 318 133", "#ff8a7c", 6, { k: hop }) + (hop > 0.95 ? line("M331 123L317 133L328 147", "#ff8a7c", 6) : "") : ""}
    ${circuit(t, on)}
    ${tag(204, 362, on ? "5 V" : "0 V", { f: on ? RED : "#5b6b8a", size: 28, k: pop(t, 38.0) * (1 + 0.18 * Math.sin(clamp((t - (t < 42 ? 38.9 : t < 45 ? 42.35 : 45.35)) / 0.3) * 3.14)) })}
    ${ring(196, 508, t < 42 ? w1 : w2, t < 42 ? pop(t, 40.35) * (1 - go(t, 41.4, 0.2)) : pop(t, 43.55) * (1 - go(t, 44.9, 0.2)))}
    ${t > 39.4 && t < 40.4 ? tag(196, 512, "yondi!", { f: LIT, c: INK, size: 30, k: pop(t, 39.45) * (1 - go(t, 40.2, 0.15)) }) : ""}${t > 42.4 && t < 43.6 ? tag(196, 512, "o‘chdi", { f: "#0b0d0e", size: 30, k: pop(t, 42.75) * (1 - go(t, 43.4, 0.15)) }) : ""}${t > 45.6 ? tag(196, 512, "va yana boshidan", { f: LIT, c: INK, size: 25, k: pop(t, 45.65) }) : ""}`;
}

/* 5: kutishsiz */
function fast(t) {
  const cut = go(t, 47.05, 0.3, L.lin), fly = go(t, 47.5, 0.6, io), n = Math.round(16e6 * go(t, 49.0, 1.5, io)), num = String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " "), show2 = go(t, 51.45, 0.4, io), sp = clamp((t - 51.7) / 2.0), steady = go(t, 53.5, 0.4);
  const bars = []; // zichlashib boradigan to'lqin
  let x = 24, i = 0;
  while (x < 336 && i < 400) { const k = (x - 24) / 312, w = Math.max(1.3, 40 * Math.pow(0.05, k * 1.15)); if (x - 24 < 312 * sp) bars.push(`<rect x="${x.toFixed(1)}" y="376" width="${Math.min(w, 336 - x).toFixed(1)}" height="42" fill="${LIT}"/>`); x += 2 * w; i++; }
  const keep = [0, 1, 3, 5], drawn = LINES.map((s, j) => { const wait = j === 2 || j === 4, y = 60 + (wait ? j * 29 : mix(j, keep.indexOf(j), fly) * 29), c = "#dfe5e8"; return wait && fly >= 1 ? "" : g(wait ? 420 * fly * (j === 2 ? 1 : -1) : 0, wait ? -40 * fly : 0, `<text x="32" y="${y + 21}" font-family='"JetBrains Mono"' font-size="18.500" font-weight="600" fill="${wait ? "#ff8a7c" : c}" xml:space="preserve">${s}</text>` + (wait ? line(`M50 ${y + 15}H182`, RED, 5, { k: cut }) : ""), { r: wait ? 18 * fly * (j === 2 ? 1 : -1) : 0 }); }).join("");
  const blink = t < 51.7 ? 0 : steady > 0 ? 0.75 : 0.45 + 0.3 * (Math.sin((t - 51.7) * (8 + 22 * sp)) > 0 ? 1 : -1) * (1 - sp);
  return `${pcb(MASK, TRACE, { pads: false })}
    ${box(16, 48, 328, mix(6, 4, fly) * 29 + 20, INK, { r: 14 })}${drawn}
    ${t < 48.6 ? g(180, 340, txt(0, 0, "Kutish bo‘lmasa-chi?", { size: 37, f: LIT }), { s: pop(t, 46.65), o: 1 - go(t, 48.35, 0.2) }) : ""}
    ${show2 < 1 ? g(180, 340 - 60 * show2, txt(0, 0, num, { size: 62, f: LIT }) + txt(0, 46, "takt har soniyada", { size: 31, o: go(t, 50.2, 0.3) }) + tag(0, -92, "Arduino", { f: WHITE, c: INK, size: 26, k: pop(t, 48.55) }), { o: t < 48.5 ? 0 : 1 - show2, s: t > 49 ? 1 : 0.0001 + 0.999 * go(t, 48.55, 0.2) }) : ""}
    ${show2 > 0 ? g(0, 60 * (1 - show2), glow(100, 262, blink * 1.2, "#ff6a58", 84) + g(100, 262, led({ on: blink > 0.05 ? 1 : 0 }), { s: 1.6 })
      + g(262, 262, `<path d="M-62 0Q0 -58 62 0Q0 58 -62 0z" fill="#fff"/><circle r="27" fill="#5a86d8"/><circle r="13" fill="${INK}"/><circle cx="6" cy="-7" r="5" fill="#fff"/>${line("M-62 0Q0 -58 62 0", INK, 6)}`, { s: pop(t, 53.3) }) + (t > 53.5 ? line("M144 262H190", LIT, 5, { dash: "4 10", off: -t * 50 }) : "")
      + box(24, 376, 312, 42, "#0b0d0e66", { r: 4 }) + bars.join("") + txt(24, 446, "sekin", { size: 24, a: "start" }) + txt(336, 446, "juda tez", { size: 24, a: "end", o: go(t, 52.6, 0.3) }), { o: show2 }) : ""}
    ${tag(180, 506, "ko‘zga doim yoniq", { f: LIT, c: INK, size: 31, k: pop(t, 54.1) })}`;
}

/* 6: xulosa va ilova */
const mini = `${box(-34, -40, 68, 80, "#15181b", { r: 8 })}${[0, 1, 2, 3].map((i) => box(-26, -30 + i * 17, [44, 50, 34, 46][i], 9, i === 1 ? LIT : "#59626a", { r: 3 })).join("")}<path d="M-46 -17l12 7.500l-12 7.500z" fill="${LIT}"/>`;
const press = [61.3, 62.35, 63.45];
function end(t) {
  const n = press.filter((a) => t >= a).length, hl = [3, 4, 0, 1][n], on = go(t, 63.5, 0.1), near = Math.min(...press.map((a) => Math.abs(t - a)));
  const app = () => `${code(-87, -118, 174, LINES, { size: 10.4, num: false, hl, r: 9, lh: 17.4 })}${line("M-34 60H21", on ? GOLD : "#aab4bb", 5)}${line("M-34 80H35V60", on ? GOLD : "#aab4bb", 5)}${g(-58, 66, chip(46, "", 5), { s: 1 })}${glow(28, 22, on, "#ff6a58", 40)}${g(28, 28, led({ on }), { s: 0.78 })}${check(68, 24, pop(t, 63.75), 15)}${box(-80, 112 + (near < 0.1 ? 3 : 0), 160, 42, INK, { r: 12 })}${txt(0, 140 + (near < 0.1 ? 3 : 0), "Keyingi qator", { size: 23 })}${hand(44, 142 + (near < 0.12 ? 0 : 9), { o: go(t, 60.7, 0.2) })}${burst(28, 20, t - 63.5, { r: 56, n: 10, c: [RED, "#ff8a3c", GOLD] })}`;
  return finale(t, { at: 55.8, turn: 60.0, mask: MASK, trace: TRACE, card: CARD, y0: 214, gap: 172, title: "Kodni yurgizing", body: app, sign: "O‘rgan: Firmware, 1-dars", signAt: 65.0, rows: [
    { at: 56.9, art: g(0, 2, chip(56, "", 5)) + g(0, 4, face({ mood: "sleep", c: WHITE }), { s: 2.4 }), a: "Chip o‘zi", b: "o‘ylamaydi", mark: "no", markAt: 57.5 },
    { at: 58.15, art: mini, a: "Qatorma-qator", b: "bajaradi", mark: "ok", markAt: 59.3 }] });
}

export default (words) => L.film([
  { at: 0, draw: hook },
  { at: 9.15, draw: inside, enter: "circle", cx: 130, cy: 330 },
  { at: 27.9, draw: parts, enter: "left" },
  { at: 36.25, draw: watch, enter: "up" },
  { at: 46.45, draw: fast, enter: "cut" },
  { at: 55.7, draw: end, enter: "circle", cy: 300 },
], words, 66.4);
export const poster = 5.2;
export const music = 0.2;
export const sounds = [
  [0.95, "pop"], [1.0, "swipe"], [1.85, "pop"], [1.9, "swipe"], ...[2.7, 3.6, 4.5, 5.4, 6.3].map((a) => [a, "click"]), [4.4, "pop"], [6.8, "whoosh"], [7.95, "win"],
  [9.15, "whoosh"], [10.4, "page"], [10.8, "pop"], [12.3, "pop"], [13.3, "key"], [13.6, "key"], [13.9, "key"], [14.2, "key"], [15.2, "fail"], [15.8, "ding", 3], [16.6, "swipe"], [16.95, "pop"], [18.2, "pop"], [20.0, "tick"], [21.1, "click"], [21.18, "ding", 2], [22.1, "tick"],
  [23.5, "swipe"], [24.6, "pop"], [25.7, "page"], [26.4, "page"], [27.1, "key"],
  [27.9, "whoosh"], [28.75, "pop"], [29.05, "pop"], [30.2, "knock"], [32.0, "ding", 1], ...Array.from({ length: 4 }, (_, i) => [33.95 + i * 0.6, "tick"]),
  [36.25, "whoosh"], [37.2, "key"], [38.9, "click"], [38.95, "ding", 2], ...[40.45, 40.95].map((a) => [a, "tick"]), [41.4, "key"], [42.35, "click"], ...[43.7, 44.25].map((a) => [a, "tick"]), [44.9, "swipe"], [45.35, "click"],
  [47.05, "swipe"], [47.5, "whoosh"], [48.55, "pop"], [49.0, "count", 1.5], [50.45, "ding", 4], [51.7, "beep"], [53.3, "pop"], [54.1, "ding", 3],
  [55.7, "whoosh"], [56.9, "pop"], [57.5, "fail"], [58.15, "pop"], [59.3, "ding", 4], [60.0, "swipe"], ...press.map((a) => [a, "click"]), [63.5, "win"], [65.0, "pop"],
];
