// Hardware 1-dars: LED rezistorsiz nega kuyadi. Vaqtlar ovozdagi so'zlarga bog'langan (audio/hw1.json).
import * as L from "../lib.js";
const { W, H, INK, NIGHT, WHITE, LIT, GOLD, RED, OK, BLUE, STEEL, go, pop, show, mix, clamp, io, out, rnd, wave, g, box, dot, line, txt, word, tag, track, spark, battery, glow, rays, smoke, burst, check, cross, pcb, fill, paper, cam, shake, led, resistor, hex } = L;

const comma = (n, d = 1) => n.toFixed(d).replace(".", ",");
const GREEN = "#0b6844", TRACE = "#1c8b5f";

/* 1-2: LED to'g'ridan-to'g'ri batareyada */
function direct(t) {
  const boom = 5.28, dead = t >= boom, heat = clamp((t - 0.3) / 4.9);
  const col = heat < 0.5 ? hex("#ff3b2f", "#ff8a3c", heat * 2) : hex("#ff8a3c", "#fff0b0", heat * 2 - 1);
  const digit = (n, a) => (t < a || t > a + 0.95 ? "" : g(180, 300, txt(0, 118, n, { size: 340, f: RED }), { s: mix(1.5, 1, go(t, a, 0.28)), o: 0.75 * (1 - go(t, a + 0.55, 0.4)) }));
  const run = track([[157, 398], [157, 232], [203, 232], [203, 398]]);
  let flow = "";
  if (!dead) for (let i = 0; i < 16; i++) { const s = (t * (120 + heat * 420) + i * (run.L / 16)) % run.L, [x, y] = run.at(s); flow += Math.abs(y - 232) < 1 ? "" : dot(x, y, 4.2, LIT); }
  const amp = dead ? 9 * (1 - go(t, boom, 0.6)) : heat > 0.35 ? (heat - 0.35) * 4.5 : 0;
  const zoom = io(clamp((t - 6.0) / 0.9));
  const q = go(t, 6.48, 0.7);
  const wires = line("M157 398V358M203 398V328", "#30363b", 11) + line("M157 398V358", RED, 8) + line("M203 398V328", "#5b646b", 8);
  const scene = `${dead ? "" : glow(180, 182, heat * 1.6, col, 78 + wave(t, 5) * 3)}
    ${digit("3", 2.7)}${digit("2", 3.52)}${digit("1", 4.52)}
    ${wires}${flow}${g(180, 215, led({ on: 1, burnt: dead, color: col }), { s: 2.5 })}
    ${dead ? smoke(180, 128, t - boom, { n: 8 }) + burst(180, 180, t - boom, { r: 190, n: 22 }) : ""}
    ${g(180, 480, battery("9V"), { s: 1 + 0.1 * show(t, 7.34, 8.3, 0.25) })}
    ${q > 0 ? line("M157 392V240", LIT, 12, { k: q, o: 1 - go(t, 8.6, 0.5) }) + line("M203 240V392", LIT, 12, { k: go(t, 7.0, 0.6), o: 1 - go(t, 8.6, 0.5) }) : ""}`;
  const flash = dead ? 1 - go(t, boom, 0.38) : 0;
  const ask = pop(t, 9.36);
  return `${pcb(NIGHT, "#1c2226", { pads: t > 2.4 })}${cam(scene, { s: 1.04 - 0.1 * zoom + 0.03 * heat * (dead ? 0 : 1), cy: 330, ...shake(t, amp) })}
    ${g(180, 48, txt(0, 0, "LED nega", { size: 45 }) + txt(0, 44, "kuyadi?", { size: 45, f: LIT }), { o: 1 - go(t, 2.2, 0.3), s: 1 + 0.02 * wave(t, 0.8) })}
    ${t > 6.4 && t < 9.5 ? tag(180, 60, "to‘g‘ridan-to‘g‘ri", { f: LIT, c: INK, size: 25, k: pop(t, 6.48), o: 1 - go(t, 9.1, 0.3) }) : ""}
    ${ask ? g(272, 128, txt(0, 48, "?", { size: 150, f: LIT }), { s: ask, r: 9 * wave(t, 1.1) }) + g(80, 150, txt(0, 22, "?", { size: 78, f: "#8a7a2a" }), { s: pop(t, 9.7), r: -12 + 6 * wave(t, 0.9) }) : ""}
    ${flash > 0 ? `<rect width="${W}" height="${H}" fill="#fff" opacity="${flash.toFixed(3)}"/>` : ""}`;
}

/* 3: suv baki va quvur */
const SKY = "#e6eff2", PIPE = "#77828a";
const surf = (x0, x1, y, t, amp = 4, len = 60) => { let d = `M${x0} ${y.toFixed(1)}`; for (let x = x0; x <= x1; x += 6) d += `L${x} ${(y + Math.sin(x / len * 6.283 + t * 5) * amp).toFixed(1)}`; return d; };
function water(t) {
  const born = 12.05, tank = pop(t, born, 0.5), level = mix(252, 116, go(t, 12.2, 0.9)) + 14 * go(t, 18.6, 2.6, L.lin);
  const wire = go(t, 13.6, 0.55, io), pipe = go(t, 14.24, 0.45), wide = go(t, 18.5, 0.8, L.back), w = mix(6, 30, pipe) + 46 * wide;
  const P = "M176 236H292V392", run = track([[176, 236], [292, 236], [292, 400]]);
  const flow = go(t, 14.6, 0.4), v = 90 + 330 * wide;
  let chev = "";
  if (flow > 0) for (let i = 0; i < 7 + 7 * (wide > 0.5); i++) {
    const n = wide > 0.5 ? 14 : 7, s = (t * v + (i * run.L) / n) % run.L, [x, y] = run.at(s), down = s > 116;
    chev += g(x, y, `<path d="M-7 -8L3 0L-7 8" stroke="#fff" stroke-width="4.500" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`, { s: 0.8 + 0.6 * wide, r: down ? 90 : 0, o: flow });
  }
  const flood = go(t, 19.3, 2.1, io), fy = mix(668, 432, flood);
  const jet = flow > 0 ? `<path d="M${292 - w * 0.42} 400L${292 - w * 0.46} ${mix(400, 506, flow)}H${292 + w * 0.46}L${292 + w * 0.42} 400z" fill="${BLUE}"/>` : "";
  const press = go(t, 14.9, 0.4), arrows = [82, 112, 142].map((x, i) => g(x, level - 34 + 9 * wave(t, 1.5, i * 0.12), `<path d="M0 -20V12M-10 3L0 14L10 3" stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`, { o: press, s: 0.8 })).join("");
  return `${fill(SKY)}
    <rect x="-20" y="508" width="400" height="160" fill="#cbdadf"/>
    ${jet}
    ${pipe > 0 ? line(P, PIPE, w + 11, { cap: "butt" }) + line(P, BLUE, w, { cap: "butt" }) : line(P, RED, 7, { k: wire })}${chev}
    ${pipe > 0 ? box(292 - w / 2 - 10, 388, w + 20, 14, "#5b666e", { r: 4 }) : ""}
    ${g(292, 480, `<path d="M-44 -26H44L35 32H-35z" fill="#f7b733"/><path d="M-44 -26H44L42 -14H-42z" fill="#d9971a"/>${flow > 0 ? `<ellipse cx="0" cy="-25" rx="${40 * flow}" ry="6" fill="${BLUE}"/>` : ""}`, { s: pop(t, 13.9) })}
    ${tank < 1 ? g(112, 178, battery("9V"), { s: pop(t, 11.3) * (1 - go(t, born, 0.22)) }) : ""}
    ${g(112, 176, `<clipPath id="tk"><rect x="-62" y="-80" width="124" height="166" rx="8"/></clipPath><rect x="-68" y="-86" width="136" height="178" rx="13" fill="#fff" opacity=".7"/><g clip-path="url(#tk)"><path d="${surf(-70, 70, level - 176, t)}V100H-70z" fill="${BLUE}"/><path d="${surf(-70, 70, level - 172, t + 0.4)}V100H-70z" fill="#1f67c4" opacity=".45"/></g><rect x="-65" y="-83" width="130" height="172" rx="11" fill="none" stroke="${PIPE}" stroke-width="7"/>`, { s: Math.max(tank, 0) })}
    ${tank > 0.6 ? arrows : ""}
    ${tag(26, 52, "Kuchlanish = bosim", { f: INK, size: 23, a: "start", k: pop(t, 14.94), o: 1 - go(t, 18.4, 0.3) })}
    ${tag(26, 326, "Tok = oqayotgan suv", { f: BLUE, size: 23, a: "start", k: pop(t, 16.96), o: 1 - go(t, 18.4, 0.3) })}
    ${tag(26, 326, "Quvur keng", { f: INK, size: 25, a: "start", k: pop(t, 18.55) })}
    ${tag(26, 376, "Suv juda ko‘p!", { f: RED, size: 28, a: "start", k: pop(t, 20.0) * (1 + 0.03 * wave(t, 3)) })}
    ${flood > 0 ? `<path d="${surf(-10, 370, fy, t, 7, 130)}V700H-10z" fill="${BLUE}" opacity=".93"/>${g(126 + 10 * wave(t, 0.5), fy - 2 + Math.sin(126 / 130 * 6.283 + t * 5) * 7, led({ on: 0 }), { s: 1.25, r: 24 * wave(t, 0.7) })}<path d="${surf(-10, 370, fy + 16, t + 0.5, 7, 130)}V700H-10z" fill="#1f67c4" opacity=".8"/>` : ""}`;
}

/* 4: LED ichidagi eshik */
const PILE = [[158, 408], [138, 409], [118, 408], [98, 409], [149, 391], [128, 391], [107, 391], [87, 393], [159, 374], [139, 373], [118, 373], [97, 374], [150, 356], [129, 355], [108, 356]];
function door(t) {
  const open = 28.6, burn = 34.3, dead = t >= burn;
  const sw = t < open ? (t > 26.9 ? 4 * Math.abs(wave(t, 3)) * clamp((t - 26.9) / 1.2) : 0) : 104 * L.back(clamp((t - open) / 0.5)) + 5 * wave(t, 6);
  const hot = go(t, 31.6, 2.3, L.lin);
  const dome = "M-108.800 25.600v-128a108.800 108.800 0 0 1 217.600 0v128z";
  const lane = track([[122, 620], [122, 402], [180, 396], [238, 402], [238, 620]]);
  let crowd = "";
  if (!dead) {
    PILE.forEach(([x, y], i) => {
      const at = 22.7 + i * 0.22;
      if (t < at) return;
      const k = go(t, at, 0.9, io), up = track([[122, 600], [122, 420], [x, y]]);
      let [px, py] = up.at(up.L * k);
      if (t > open) {
        const s = Math.max(0, t - open - i * 0.035) * 520, ex = track([[x, y], [180, 398], [238, 404], [238, 640]]);
        if (s > ex.L) return;
        [px, py] = ex.at(s);
      }
      crowd += spark(px, py - Math.abs(wave(t, 1.1, rnd(i))) * (t > open ? 0 : 3), { mood: t > open ? "wow" : t > 25.4 ? "bored" : "ok", look: 1, t, id: i, s: 1.08 });
    });
    if (t > open + 0.15) for (let i = 0; i < 26; i++) {
      const s = (t - open - 0.15) * 560 - i * 33, r = s % (26 * 33);
      if (s < 0 || r > lane.L) continue;
      const [x, y] = lane.at(r), jig = (rnd(i + 20) - 0.5) * (y > 430 ? 8 : 46);
      crowd += spark(x + (y > 430 ? jig : 0), y - (y > 430 ? 0 : Math.abs(jig)), { mood: "wow", look: 1, t, id: i + 30, s: 1.08 });
    }
  }
  const u = t < 27.1 ? 1.9 * go(t, 23.2, 3.2, io) : 1.9 + 0.35 * go(t, 27.2, 1.5, io), bar = clamp(u / 3) * 270;
  const meter = `${txt(45, 62, "LEDdagi kuchlanish", { size: 17, w: 600, font: "body", a: "start", f: "#d7efe4" })}${txt(315, 66, `${comma(u)} V`, { size: 36, a: "end", f: u > 2 ? LIT : WHITE })}
    ${box(45, 78, 270, 16, "#00000055", { r: 8 })}${box(45, 78, bar, 16, u > 2 ? LIT : WHITE, { r: 8 })}
    ${line("M225 72V104", LIT, 4)}${txt(225, 124, "2 V", { size: 21, f: LIT })}`;
  const mA = t < 30.9 ? 20 * go(t, 30.1, 0.8, io) : 20 + 20 * go(t, 31.1, 1.5, io), a0 = Math.PI * (1 - clamp(mA / 40));
  const arc = (p, q, c) => { const f = (v) => { const a = Math.PI * (1 - v / 40); return `${(130 + 84 * Math.cos(a)).toFixed(1)} ${(146 - 84 * Math.sin(a)).toFixed(1)}`; }; return line(`M${f(p)}A84 84 0 0 1 ${f(q)}`, c, 17, { cap: "butt" }); };
  const amps = `${arc(0, 20, "#37c281")}${arc(20.6, 40, RED)}${txt(130, 46, "20", { size: 23, f: WHITE })}
    ${line(`M130 146L${(130 + 70 * Math.cos(a0)).toFixed(1)} ${(146 - 70 * Math.sin(a0)).toFixed(1)}`, WHITE, 7)}${dot(130, 146, 9, WHITE)}
    ${txt(230, 108, "Tok", { size: 23, f: "#d7efe4", a: "start" })}${txt(230, 146, `${Math.round(mA)}${mA > 39.5 ? "+" : ""} mA`, { size: 36, f: mA > 20.5 ? "#ffb0a6" : WHITE, a: "start" })}`;
  const swap = go(t, 29.95, 0.35, io);
  const lamp = `${g(180, 392, `<path d="${dome}" fill="${dead ? "#2a2624" : hex("#8f2420", "#ff7a2e", hot)}"/><path d="M-94 14v-116a94 94 0 0 1 50 -83v199z" fill="#fff" opacity=".09"/>`)}
    ${dead ? "" : glow(180, 372, hot * 1.3, "#ffd76a", 74)}
    ${box(171, 176, 18, 146, "#2a0d0b", { r: 3 })}${crowd}
    ${dead ? "" : g(180, 320, `<rect x="-11" y="0" width="22" height="98" rx="4" fill="${hex("#c98a45", "#ffdf7a", hot)}" stroke="#5a3514" stroke-width="3"/><rect x="-5" y="12" width="10" height="28" rx="2" fill="#5a351455"/><rect x="-5" y="50" width="10" height="28" rx="2" fill="#5a351455"/><circle cx="5" cy="56" r="0" fill="${GOLD}"/>`, { r: -sw })}
    ${g(180, 392, `<path d="${dome}" fill="none" stroke="${dead ? "#58504c" : "#ffc2ba"}" stroke-width="5"/><rect x="-124" y="24" width="248" height="28" rx="9" fill="${dead ? "#3a3330" : hex("#b53a33", "#ff8a3c", hot)}"/>`)}`;
  const legs = line("M122 444V640M238 444V640", "#c9cfd3", 15) + line("M126 444V640M242 444V640", "#98a2a9", 5);
  const heat = hot > 0 && !dead ? [0, 1, 2].map((i) => { const k = (t * 0.8 + i / 3) % 1; return line(`M${120 + i * 60} ${168 - k * 34}q10 -9 0 -18t0 -18`, "#ffd76a", 5, { o: hot * (1 - k) }); }).join("") : "";
  const amp = dead ? 10 * (1 - go(t, burn, 0.5)) : hot * 2.6;
  return `${pcb(GREEN, TRACE, { pads: false })}<rect width="${W}" height="${H}" fill="#7a0f0a" opacity="${(hot * 0.62).toFixed(3)}"/>
    ${cam(`${legs}${lamp}${heat}${dead ? smoke(180, 230, t - burn, { s: 1.5 }) + burst(180, 340, t - burn, { r: 210, n: 24 }) : ""}
      ${!dead ? tag(284, 262, "Kristall", { f: LIT, c: INK, size: 21, k: pop(t, 32.6) }) + (t > 32.6 ? line("M262 276L198 330", LIT, 4, { k: go(t, 32.7, 0.3) }) : "") : ""}`, { cy: 380, ...shake(t, amp) })}
    ${g(0, -170 * swap, meter, { o: 1 - swap })}${swap > 0 ? g(0, -190 * (1 - swap), amps) : ""}
    ${t < 27 ? tag(278, 300, "yopiq", { f: INK, size: 24, k: pop(t, 24.3), o: 1 - go(t, 26.7, 0.3) }) : tag(278, 250, "ochildi!", { f: LIT, c: INK, size: 26, k: pop(t, 28.8), o: 1 - go(t, 31.2, 0.3) })}
    ${dead ? `<rect width="${W}" height="${H}" fill="#fff" opacity="${(1 - go(t, burn, 0.3)).toFixed(3)}"/>` : ""}`;
}

/* 5: quvur torayadi va rezistorga aylanadi */
function squeeze(t) {
  const ts = 36.15, k = go(t, ts, 0.65, io), near = go(t, 35.75, 0.42, io), res = go(t, 38.42, 0.5, io), Y = 310;
  const half = (x) => mix(mix(58, 13, k * Math.exp(-(((x - 180) / 62) ** 2))), 5, res);
  let top = "", bot = "";
  for (let x = -10; x <= 370; x += 8) { top += `L${x} ${(Y - half(x)).toFixed(1)}`; bot = `L${x} ${(Y + half(x)).toFixed(1)}` + bot; }
  const body = `M${top.slice(1)}${bot}z`;
  let men = "";
  const move = t < ts ? t * 330 : ts * 330 + (t - ts) * 95;
  for (let row = 0; row < 3; row++) for (let i = 0; i < 10; i++) {
    const span = 440, x0 = ((i * 44 + row * 15 + ts * 330) % span) - 40;       // toraygan paytdagi joyi
    let x = t < ts ? ((i * 44 + row * 15 + t * 330) % span) - 40 : x0;
    if (t >= ts) {
      if (row === 0) x = ((x0 + 40 + (t - ts) * 95) % span) - 40;
      else if (x0 > 128) { x = x0 + (t - ts) * 330; if (x > 400) continue; }
      else { x = Math.min(x0 + (t - ts) * 95, 124 - (i % 5) * 25 - (row === 2 ? 11 : 0)); }
    }
    const y = Y + [0, -1, 1][row] * Math.min(36, Math.max(0, half(x) - 15)) ;
    if (row && res > 0.02) continue;
    if (row && t > ts && x < 128 && half(x) < 24) continue;
    men += spark(x, y + 1.5 * wave(t, 2, rnd(i + row * 7)), { mood: t < ts ? "wow" : row ? "bored" : "ok", look: 1, t, id: i + row * 10, s: 1.12 });
  }
  const jaw = (dir) => g(180, Y + dir * mix(mix(345, 74, near), 19, k), `<path d="M-34 ${dir * 74}V${dir * 26}L-13 0H13L34 ${dir * 26}V${dir * 74}z" fill="${INK}"/><rect x="-44" y="${dir > 0 ? 60 : -82}" width="88" height="22" rx="6" fill="#3a4147"/>`, { o: 1 - res });
  const lampOn = k > 0.6 ? 1 : 0.2 + 0.8 * Math.abs(wave(t, 9));
  return `${fill(SKY)}<rect y="470" width="${W}" height="190" fill="#cbdadf"/>
    ${t < 36 ? g(180, 118, txt(0, 0, "Yechim oddiy", { size: 50, f: INK }), { s: pop(t, 34.95), o: 1 - go(t, 35.7, 0.25) }) : ""}${t > 36 ? g(180, 82, txt(0, 0, "Torroq quvur,", { size: 43, f: INK }) + txt(0, 44, "tinchroq oqim", { size: 43, f: BLUE }), { s: pop(t, 36.55), o: 1 - go(t, 38.2, 0.2) }) : ""}
    <path d="${body}" fill="${hex(BLUE, "#e2362e", res)}" stroke="${res > 0.7 ? RED : PIPE}" stroke-width="${mix(11, 1, res).toFixed(1)}" stroke-linejoin="round" paint-order="stroke"/>
    ${men}${jaw(-1)}${jaw(1)}
    ${res > 0 ? g(180, Y, line("M-120 0H120", "#c9cfd3", 5) + resistor([4, 7, 1]), { s: 2.35 * pop(t, 38.45, 0.5) }) + g(180, 128, txt(0, 0, "Rezistor", { size: 64, f: INK }), { s: pop(t, 38.6) }) + g(180, 424, txt(0, 0, "tokni cheklaydi", { size: 32, f: "#0b6844" }), { o: go(t, 39.0, 0.2) }) : ""}`;
}

/* 6: hisob */
function math(t) {
  const intro = 1 - go(t, 41.75, 0.3, io);
  const q = `${g(180, 150, txt(0, 0, "Qanday rezistor", { size: 46, f: INK }) + txt(0, 48, "kerak?", { size: 46, f: "#0b6844" }), { s: pop(t, 39.75), o: intro })}${g(180, 330, line("M-70 0H70", "#aab2b8", 5) + resistor([], false) + txt(-1, 9, "? ? ?", { size: 27, f: INK }), { s: 2.3 * pop(t, 40.0), o: intro, r: 5 * wave(t, 0.8) })}`;
  let cells = "";
  for (let i = 0; i < 9; i++) {
    const at = 42.1 + i * 0.075, own = i >= 7, k = own ? go(t, 43.85 + (i - 7) * 0.12, 0.4, L.back) : go(t, 45.5 + i * 0.05, 0.35);
    const x = 44 + i * 34 + (own ? 6 * k : -6 * k * 0.6), col = own ? hex("#262b30", "#e2362e", k) : hex("#262b30", "#0b6844", k);
    cells += g(x, 118, box(-15, -25, 30, 50, col, { r: 7 }) + txt(0, 8, "1", { size: 22 }), { s: pop(t, at, 0.3), });
  }
  const f = go(t, 50.05, 0.5, io), f2 = go(t, 50.85, 0.5, io), n = Math.round(467 * go(t, 53.0, 1.25, io));
  const fly = (x0, y0, x1, y1, k, body) => g(mix(x0, x1, k), mix(y0, y1, k) - 30 * Math.sin(k * 3.14), body);
  const shop = [[330, [3, 3, 1]], [470, [4, 7, 1]], [680, [6, 8, 1]]].map(([v, b], i) => {
    const on = i === 1 ? pop(t, 56.32) : 0, x = 64 + i * 116;
    return g(x, 484 - 5 * on, box(-52, -40, 104, 80, i === 1 && on > 0 ? LIT : WHITE, { r: 12, s: i === 1 && on > 0 ? INK : "#c3ccc7", sw: i === 1 && on > 0 ? 3 : 2 }) + g(0, -13, line("M-46 0H46", "#aab2b8", 5) + resistor(b), { s: 0.92 }) + txt(0, 27, `${v} Ω`, { size: 25, f: INK }), { s: pop(t, 55.2 + i * 0.12) * (1 + 0.1 * on), o: i === 1 ? 1 : 1 - 0.55 * clamp(on) });
  }).join("");
  return `${paper()}${intro > 0 ? q : ""}${t > 42 ? `<g transform="translate(0 ${(130 - 75 * go(t, 47.4, 0.5, io) - 55 * go(t, 49.8, 0.5, io)).toFixed(2)})">
    ${word(t, 42.1, 180, 72, "Batareya: 9 V", { size: 31, f: INK })}${cells}
    ${line("M28 156V166H249V156", "#0b6844", 4, { k: go(t, 45.6, 0.4) })}${line("M276 156V166H337V156", RED, 4, { k: go(t, 44.1, 0.3) })}
    ${tag(300, 192, "LED: 2 V", { f: RED, size: 21, k: pop(t, 44.2) })}${tag(138, 192, "Rezistorga: 7 V", { f: "#0b6844", size: 21, k: pop(t, 46.0) })}
    ${t > 47.6 ? g(180, 258, box(-150, -25, 300, 50, INK, { r: 14 }) + [0, 1, 2].map((i) => spark(-122 + i * 23, 0, { t, id: i, look: 1 })).join("") + txt(44, 9, "Kerakli tok: 15 mA", { size: 25 }), { s: pop(t, 47.75) }) : ""}
    ${f > 0 ? fly(190, 192, 96, 346, f, txt(0, 0, "7 V", { size: 50, f: "#0b6844" })) + line("M42 362H150", INK, 6, { k: go(t, 50.5, 0.3) }) : ""}
    ${f2 > 0 ? fly(275, 258, 96, 411, f2, txt(0, 0, "15 mA", { size: 42, f: INK })) : ""}
    ${word(t, 52.5, 178, 378, "≈", { size: 46, f: INK })}${t > 53 ? g(272, 384, txt(0, 0, `${n} Ω`, { size: 58, f: INK }), { s: 1 + 0.12 * show(t, 54.2, 54.7, 0.2) }) : ""}
    ${shop}${t > 56.4 ? check(230, 436, pop(t, 56.6), 15) : ""}</g>` : ""}`;
}

/* 7: rezistor bilan */
function works(t) {
  const shut = go(t, 57.75, 0.38, L.back), on = go(t, 58.72, 0.18), t0 = 58.72;
  const wires = line("M157 398V386M157 336V318", RED, 8) + line("M203 398V374M203 330V296", "#5b646b", 8);
  const run = track([[157, 398], [157, 215], [203, 215], [203, 398]]);
  let men = "";
  if (on > 0) for (let i = 0; i < 7; i++) { const s = ((t - t0) * 58 + i * (run.L / 7)) % run.L, [x, y] = run.at(s); men += y < 236 || (x < 180 && y > 326 && y < 394) ? "" : spark(x, y, { t, id: i, s: 0.95 }); }
  const year = 2026 + Math.floor(clamp((t - 60.2) / 1.2) * 9), flip = ((t - 60.2) * 7.5) % 1;
  return `${pcb(NIGHT, "#1c2226")}${on > 0 ? `<rect width="${W}" height="${H}" fill="#5b0d0a" opacity="${(0.42 * on).toFixed(2)}"/>` : ""}
    ${cam(`${on > 0 ? rays(180, 160, go(t, t0, 0.5), 92, 158, "#ff8a7a", 14, t * 9) + glow(180, 160, on * (1.25 + 0.08 * wave(t, 0.7)), "#ff5a4a", 84) : ""}
      ${wires}${g(180, 190, led({ on }), { s: 2.3 })}${men}
      ${g(157, 361, resistor([4, 7, 1]), { s: 0.68, r: -90 })}
      ${dot(203, 374, 6, WHITE)}${dot(203, 330, 6, WHITE)}${line(`M203 374L${(203 + 44 * Math.sin((1 - shut) * 0.75)).toFixed(1)} ${(374 - 44 * Math.cos((1 - shut) * 0.75)).toFixed(1)}`, WHITE, 7)}
      ${g(180, 480, battery("9V"))}`, { s: 1 + 0.05 * go(t, t0, 0.3), cy: 330 })}
    ${tag(86, 361, "470 Ω", { f: GOLD, c: INK, size: 23, k: pop(t, 57.9) })}${tag(282, 300, "15 mA", { f: OK, size: 27, k: pop(t, 59.0) })}${on > 0 ? check(282, 344, pop(t, 59.2), 15) : ""}
    ${t > 60.2 ? g(292, 96, box(-42, -40, 84, 84, WHITE, { r: 10 }) + `<path d="M-42 -30a10 10 0 0 1 10 -10h64a10 10 0 0 1 10 10v14h-84z" fill="${RED}"/>` + txt(0, 24, year, { size: 35, f: INK }) + (year < 2035 ? `<g transform="translate(0 -16) scale(1 ${(1 - flip).toFixed(2)})"><rect x="-42" width="84" height="58" fill="#e8ebea"/></g>` : ""), { s: pop(t, 60.2) }) : ""}`;
}

/* 8: xulosa va chaqiriq */
function recap(t) {
  const gone = go(t, 65.75, 0.35, io), ph = go(t, 65.95, 0.5, out);
  const row = (at, y, art, a, b, mark, bc) => g(180 - 380 * gone, y, g(0, 0, box(-164, -66, 328, 132, "#084a31", { r: 20 }) + g(-114, 0, art) + txt(-64, -8, a, { size: 32, a: "start" }) + txt(-64, 30, b, { size: 32, a: "start", f: bc }) + mark, { s: pop(t, at) }));
  const down = 67.3, dead = 68.56, fixed = 69.3, v = t < dead ? 1 - go(t, down, 1.1, io) : go(t, 69.05, 0.45, io) * 0.62, burnt = t >= dead && t < fixed;
  const mA = v < 0.05 ? 40 : Math.min(40, 9 / Math.max(v, 0.05)), lit = t >= fixed ? 1 : t < dead ? clamp(0.5 + (1 - v) * 0.9) : 0;
  const x = -62 + 124 * v;
  const phone = `<rect x="-104" y="-190" width="208" height="380" rx="28" fill="${INK}"/><rect x="-93" y="-178" width="186" height="356" rx="18" fill="#f2f4f2"/><rect x="-93" y="-178" width="186" height="54" rx="18" fill="${GREEN}"/><rect x="-93" y="-142" width="186" height="18" fill="${GREEN}"/>${txt(0, -144, "LEDni qutqaring", { size: 21 })}
    ${burnt ? smoke(0, -92, t - dead, { s: 0.6 }) + burst(0, -60, t - dead, { r: 90, n: 14 }) : glow(0, -56, lit * 1.1, "#ff5a4a", 44)}${line("M-13 22V44H-60M12 6V44H60", "#5b646b", 5)}${g(0, -46, led({ on: lit, burnt }), { s: 1.35 })}
    ${box(-70, 58, 140, 13, "#c9d2cd", { r: 6 })}${box(-70, 58, 35, 13, STEEL, { r: 6 })}${box(-35, 58, 35, 13, OK, { r: 0 })}${box(0, 58, 35, 13, "#ee7d18", { r: 0 })}${box(35, 58, 35, 13, RED, { r: 6 })}${box(-72 + 140 * clamp(mA / 40), 51, 5, 27, INK, { r: 2 })}
    ${txt(0, 108, `${v < 0.05 ? 0 : Math.round(v * 760 / 10) * 10} Ω`, { size: 26, f: INK })}${line("M-66 136H66", INK, 7)}${dot(x, 136, 14, GOLD, { s: INK, sw: 5 })}
    ${t > 66.9 ? g(x + 4, 140 + (t < down - 0.1 ? 10 : 0), `<path d="M-6 2C-6 -8 8 -8 8 2V24l16 5c7 2 9 8 7 15l-6 24H-2L-16 44c-4-7 4-11 9-6z" fill="#fff" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`, { o: go(t, 66.9, 0.2), s: 0.95 }) : ""}`;
  return `${pcb(GREEN, TRACE, { shift: -20 * go(t, 61.5, 9, L.lin), pads: false })}
    ${gone < 1 ? row(61.7, 190, led({ on: 0 }), "LED tokni o‘zi", "cheklamaydi", cross(136, 44, pop(t, 63.5), 17), "#ffb9ae") + row(64.15, 356, line("M-40 0H40", STEEL, 5) + g(0, 0, resistor([4, 7, 1]), { s: 0.82 }), "Tokni rezistor", "cheklaydi", check(136, 44, pop(t, 65.2), 17), LIT) + word(t, 61.6, 180, 88, "Eslab qoling", { size: 42, o: 1 - gone }) : ""}
    ${t > 65.7 ? word(t, 66.1, 180, 84, "Endi navbat sizga", { size: 43, f: LIT }) + g(180, 326 + 420 * (1 - ph), phone, { r: 1.2 * wave(t, 0.4) }) : ""}
    ${t > 70.75 ? tag(180, 584, "O‘rgan: Hardware, 1-dars", { f: "#0b0d0e", size: 24, k: pop(t, 70.8) }) : ""}`;
}

export default (words) => L.film([
  { at: 0, draw: direct },
  { at: 11.18, draw: water, enter: "circle", cx: 180, cy: 470 },
  { at: 21.6, draw: door, enter: "left" },
  { at: 34.72, draw: squeeze, enter: "circle", cy: 330 },
  { at: 39.5, draw: math, enter: "up" },
  { at: 57.42, draw: works, enter: "circle", cy: 484 },
  { at: 61.36, draw: recap, enter: "left" },
], words, 72);
export const poster = 1.6;
/** Ovoz effektlari: [sekund, nomi, davomiyligi yoki balandligi] (sound.py o'qiydi) */
export const music = 6.0;
export const sounds = [
  [0.1, "hum", 5.1], [2.7, "beep"], [3.52, "beep"], [4.52, "beep"], [5.28, "boom"], [5.32, "fizz"], [6.48, "pop"], [7.34, "tick"], [9.36, "pop"], [9.7, "pop"],
  [11.18, "whoosh"], [12.1, "bubbles", 1], [13.9, "pop"], [14.5, "stream", 4], [14.94, "pop"], [16.96, "pop"], [18.5, "wide"], [18.9, "flood", 2.6], [20, "pop"],
  [21.6, "whoosh"], ...Array.from({ length: 15 }, (_, i) => [23.4 + i * 0.22, "blip", i % 5]), [24.3, "tick"], [27.15, "knock"], [27.55, "knock"], [27.95, "knock"], [28.6, "open"], [28.8, "pop"],
  [30.1, "heat", 4.15], [32.6, "pop"], [34.3, "boom", 0.7], [34.34, "fizz"], [34.72, "whoosh"], [35.75, "swipe"], [36.15, "squeeze"], [38.45, "ding", 2],
  [39.5, "whoosh"], [40, "pop"], ...Array.from({ length: 9 }, (_, i) => [42.1 + i * 0.075, "blip", i]), [43.85, "tick"], [43.97, "tick"], [44.2, "pop"], [45.55, "swipe"], [46, "pop"], [47.75, "pop"], [50.05, "swipe"], [50.85, "swipe"], [52.5, "tick"], [53, "count", 1.25], [54.25, "ding", 0], [55.2, "tick"], [55.32, "tick"], [55.44, "tick"], [56.32, "ding", 4],
  [57.42, "whoosh"], [58.02, "click"], [58.72, "win"], [59, "pop"], ...Array.from({ length: 9 }, (_, i) => [60.3 + i * 0.133, "page"]),
  [61.36, "whoosh"], [61.7, "pop"], [63.5, "fail"], [64.15, "pop"], [65.2, "ding", 2], [65.75, "swipe"], [66.1, "pop"], [68.56, "boom", 0.5], [68.58, "fizz"], [69.35, "ding", 4], [70.8, "win"],
];
