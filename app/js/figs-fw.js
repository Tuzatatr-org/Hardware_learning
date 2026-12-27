// Firmware darslarining jonli diagrammalari va katta rasmlari (fw3 – fw8)
import { led, chip } from "./art.js";
import { T, box, line, dot, g, svg, head, arrow, yes, no, vary, turn, spin, slide, ride, flow, battery, button, router, waves, face, code, tr, via, hero, INK, SOFT, ACC, LINE, BG, FILL, RED, BLUE, GREEN, ORANGE, YEL, GOLD, DARK, STEEL, PINK } from "./draw.js";

const show = (i, n, dur, body) => `<g opacity="${i ? 0 : 1}">${turn(i, n, dur)}${body}</g>`;
/** O'z vaqtida ko'rinadigan bo'lak: keys oralig'ida v qiymatlari */
const at = (v, keys, dur, body, first = 0) => `<g opacity="${first}">${vary("opacity", v, dur, { keys, step: 1 })}${body}</g>`;
const esp = (x, y, s = 1, name = "ESP32") => g(x, y, `<rect x="-46" y="-32" width="92" height="64" rx="7" fill="${DARK}" stroke="#4a5056"/><rect x="-38" y="-25" width="42" height="28" rx="3" fill="#c7cdd1"/><path d="M12 -23h8v8h-8v8h8v8h-8" fill="none" stroke="${GOLD}" stroke-width="2.5"/>${T(-14, 23, name, { size: 14, w: 700, f: "#fff" })}`, { s });
const lamp = (x, y, s, body) => g(x, y, `<g>${led({ on: 0 })}</g>${body}`, { s });
const chipbox = (x, y, w, h, name, f = DARK) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7" fill="${f}" stroke="#4a5056"/>${T(x + w / 2, y + h / 2 + 5, name, { size: 14, w: 700, f: "#fff" })}`;
const wavepath = (x, y, h, cells, w) => { let d = `M${x} ${cells[0] ? y : y + h}`; cells.forEach((c, i) => { d += `V${c ? y : y + h}H${(x + (i + 1) * w).toFixed(1)}`; }); return d; };

export const figs = {
  pullup: () => {
    const D = 5, K = "0;.5;1", open = "1;0;1", shut = "0;1;0";
    return svg(202, "Tugma bosilmaganda oyoq 1, bosilganda 0 bo‘ladi", `<rect x="12" y="10" width="182" height="146" rx="12" fill="none" stroke="${SOFT}" stroke-width="2" stroke-dasharray="6 5"/>${T(184, 30, "chip ichida", { size: 14, f: SOFT, a: "end" })}
      ${T(52, 36, "+5 V", { w: 700, size: 16 })}${line("M52 44V56M52 100V122H250M250 122V130M250 168V182", { w: 4, s: STEEL })}<rect x="40" y="56" width="24" height="44" rx="4" fill="#e7cf9d" stroke="${INK}" stroke-width="2"/>${T(72, 84, "yordamchi", { size: 14, a: "start", f: SOFT })}${T(72, 68, "rezistor", { size: 14, a: "start", w: 600 })}
      <g opacity="0">${vary("opacity", shut, D, { keys: K, step: 1 })}${flow("M52 44V122H250V182", { v: 0.5 })}</g>${dot(52, 122, 5, INK)}${dot(250, 130, 5, INK)}${dot(250, 168, 5, INK)}
      <g transform="translate(250 168)"><g><animateTransform attributeName="transform" type="rotate" values="28;0;28" keyTimes="${K}" calcMode="discrete" dur="${D}s" repeatCount="indefinite"/><path d="M0 0V-38" stroke="${INK}" stroke-width="6" stroke-linecap="round"/></g></g>${line("M238 184H262M243 190H257", { w: 3, s: INK })}${T(272, 192, "GND", { size: 14, a: "start", w: 600 })}
      ${T(122, 146, "oyoq 2", { size: 14, w: 600 })}
      ${at(open, K, D, `${T(306, 62, "1", { size: 52, w: 700, head: 1, f: ACC })}${T(299, 90, "qo‘yib yuborilgan", { size: 14, w: 600 })}`, 1)}${at(shut, K, D, `${T(306, 62, "0", { size: 52, w: 700, head: 1, f: "var(--bad)" })}${T(306, 90, "bosilgan", { size: 14, w: 600 })}`)}`);
  },
  chatter: () => {
    const D = 4, K = "0;.2;.26;.32;.37;.42;.46;.5;.54;.94;1", Y = "0 -34;0 0;0 -14;0 0;0 -9;0 0;0 -5;0 0;0 0;0 0;0 -34";
    const d = "M196 60H232V136H243V60H254V136H263V60H270V136H277V60H282V136H344";
    return svg(196, "Kontakt birinchi tegishda bir necha marta sakraydi", `<rect x="20" y="126" width="126" height="14" rx="3" fill="${GOLD}" stroke="${INK}" stroke-width="2.5"/>${T(83, 164, "qo‘zg‘almas kontakt", { size: 14, f: SOFT })}
      <g>${slide(Y, D, { keys: K })}<path d="M83 84V46" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><rect x="52" y="30" width="62" height="20" rx="8" fill="${RED}"/><path d="M28 100Q83 70 138 100V112H28z" fill="${STEEL}" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/><rect x="66" y="110" width="34" height="14" rx="4" fill="${STEEL}" stroke="${INK}" stroke-width="2.5"/></g>
      ${[0.2, 0.32, 0.42, 0.5].map((k) => at("0;1;0", `0;${k};${k + 0.03}`, D, `<g transform="translate(83 126)"><path d="M-30 -4l-14 -8M30 -4l14 -8M-24 -12l-8 -12M24 -12l8 -12" stroke="${ORANGE}" stroke-width="4" stroke-linecap="round"/></g>`)).join("")}
      <rect x="184" y="36" width="170" height="118" rx="8" fill="#10171a"/><path d="M196 60H346M196 136H346" stroke="#2a3a3c"/><clipPath id="chat"><rect x="190" y="40" width="0" height="110"><animate attributeName="width" values="0;40;92;160;160" keyTimes="0;.2;.5;.8;1" dur="${D}s" repeatCount="indefinite"/></rect></clipPath><path d="${d}" fill="none" stroke="#46d492" stroke-width="3.5" stroke-linejoin="round" clip-path="url(#chat)"/>
      ${T(269, 26, "oyoqdagi signal", { size: 14, w: 600 })}${T(269, 176, "titrash 1–6 ms davom etadi", { size: 14, f: SOFT })}`);
  },
  quiet: () => {
    const D = 5, raw = "M70 36H120V74H129V36H138V74H147V36H153V74H348", clean = "M70 124H120V162H348";
    return svg(212, "Birinchi o‘zgarishdan keyin 20–50 ms kutiladi", `<rect x="120" y="22" width="118" height="150" fill="${YEL}" opacity=".4"/><rect x="120" y="86" width="118" height="26" fill="${YEL}"/>${T(179, 104, "50 ms qaramaymiz", { size: 13.5, w: 600, f: "#15181b" })}
      ${T(62, 60, "oyoqda", { size: 14, a: "end", f: SOFT })}${T(62, 148, "dasturda", { size: 14, a: "end", f: SOFT })}${line(raw, { s: "var(--bad)", w: 3.5 })}${line(clean, { s: "var(--ok)", w: 4.5 })}
      <g>${slide("0 0;278 0", D)}${line("M70 18V174", { w: 2, s: INK })}</g>${T(140, 198, "3 ta tushish", { size: 14, w: 600, f: "var(--bad)" })}${head(196, 193, "r", INK)}${T(262, 198, "1 ta bosish", { size: 14, w: 600, f: "var(--ok)" })}`);
  },
  pwm3: () => {
    const col = (cx, k, label) => {
      const w = 34, x0 = cx - 51, d = Array.from({ length: 5 }, (_, i) => `V108H${(x0 + i * w + w * k).toFixed(1)}V146H${x0 + (i + 1) * w}`).join("");
      return `${dot(cx, 40, 34, "#ff5a4a", { o: k * 0.42 })}${g(cx, 48, led({ on: 0 }), { s: 0.8 })}<g opacity="${Math.min(1, k + 0.12)}">${g(cx, 48, led({ on: 1 }), { s: 0.8 })}</g>
        <clipPath id="pw${label}"><rect x="${x0}" y="100" width="102" height="54"/></clipPath><g clip-path="url(#pw${label})"><g>${slide(`0 0;${-w} 0`, 0.9)}${line(`M${x0} 146${d}`, { s: ACC, w: 4 })}</g></g>${T(cx, 178, `${label}%`, { size: 22, w: 700, head: 1 })}`;
    };
    return svg(190, "Vaqtning necha foizida yoniq bo‘lsa, LED shuncha yorug‘", `${col(62, 0.1, 10)}${col(180, 0.5, 50)}${col(298, 0.9, 90)}`);
  },
  adcsteps: () => {
    const D = 10, X = (v) => 32 + (v / 5) * 296, vals = [[0, 0], [1, 205], [2.5, 512], [3.3, 676], [5, 1023]], n = vals.length;
    return svg(196, "0 dan 5 V gacha kuchlanish 0 dan 1023 gacha songa aylanadi", `${vals.map(([v, a], i) => show(i, n, D, `${T(104, 40, `${String(v).replace(".", ",")} V`, { size: 32, w: 700, head: 1 })}${arrow(156, 30, 200, 30, { w: 3 })}${T(256, 40, a, { size: 32, w: 700, head: 1, f: ACC })}<rect x="32" y="84" width="${X(v) - 32}" height="34" fill="${ACC}"/>${dot(X(v), 101, 15, YEL, { s: INK, sw: 3 })}`)).join("")}
      <rect x="32" y="84" width="296" height="34" fill="none" stroke="${INK}" stroke-width="2.5"/>
      ${[0, 1, 2, 3, 4, 5].map((v) => `${line(`M${X(v)} 84v-7M${X(v)} 118v7`, { w: 2 })}${T(X(v), 72, v, { size: 14, w: 600 })}${T(X(v), 142, Math.round(v * 204.6), { size: 14, w: 600, f: ACC })}`).join("")}${T(12, 72, "V", { size: 14, f: SOFT })}
      ${T(180, 178, "bitta qadam 5 V ÷ 1023 ≈ 0,005 V", { size: 15, f: SOFT })}`);
  },
  flicker: () => {
    const half = (cx, w, n, dur, body, a, b) => {
      const d = Array.from({ length: n + 1 }, (_, i) => `V112H${cx - 66 + i * w + w / 2}V140H${cx - 66 + (i + 1) * w}`).join("");
      return `${lamp(cx, 48, 0.86, body)}<clipPath id="fl${n}"><rect x="${cx - 66}" y="106" width="132" height="42"/></clipPath><g clip-path="url(#fl${n})"><g>${slide(`0 0;${-w} 0`, dur)}${line(`M${cx - 66} 140${d}`, { s: ACC, w: n > 6 ? 2.2 : 4 })}</g></g>${T(cx, 172, a, { size: 19, w: 700, head: 1 })}${T(cx, 191, b, { size: 14, f: SOFT })}`;
    };
    return svg(200, "Sekin impulsda LED miltillaydi, tez impulsda tekis yonadi", `${half(92, 66, 2, 1, `<g>${vary("opacity", "1;0", 1, { step: 1 })}<circle cy="-8" r="40" fill="#ff5a4a" opacity=".3"/>${led({ on: 1 })}</g>`, "2 Hz", "ko‘z miltillashni ko‘radi")}
      ${line("M180 14V188", { w: 1.5, s: LINE })}${half(268, 9, 15, 0.3, `<circle cy="-8" r="40" fill="#ff5a4a" opacity=".16"/><g opacity=".6">${led({ on: 1 })}</g>`, "490 Hz", "ko‘zga tekis va xira")}`);
  },
  wires: () => {
    const row = (y, name, how, body) => `${T(8, y - 16, name, { size: 18, w: 700, head: 1, a: "start", f: ACC })}${T(352, y - 16, how, { size: 14, a: "end", f: SOFT })}${body}`;
    return svg(266, "UART, I2C va SPI simlari", `<g transform="translate(0 8)">${row(28, "UART", "2 sim, 2 qurilma", `${chipbox(8, 22, 62, 40, "A")}${chipbox(290, 22, 62, 40, "B", "#7c40b2")}${line("M70 32H130L230 52H290M70 52H130L230 32H290", { w: 3.5, s: STEEL })}${flow("M70 32H130L230 52H290", { v: 0.8 })}${flow("M290 32H230L130 52H70", { v: 0.8, c: PINK })}`)}
      ${line("M8 74H352", { w: 1.5, s: LINE })}${row(106, "I2C", "2 sim, ko‘p qurilma", `${chipbox(8, 98, 62, 50, "chip")}${line("M70 126H352M70 140H352", { w: 3.5, s: STEEL })}${flow("M70 126H352", { v: 0.8 })}${[130, 210, 290].map((x, i) => `${chipbox(x, 96, 56, 22, ["0x3C", "0x68", "0x76"][i], "#7c40b2")}${line(`M${x + 20} 118V126M${x + 36} 118V140`, { w: 3, s: STEEL })}${dot(x + 20, 126, 3.5, INK)}${dot(x + 36, 140, 3.5, INK)}`).join("")}`)}
      ${line("M8 160H352", { w: 1.5, s: LINE })}${row(192, "SPI", "4 sim, eng tez", `${chipbox(8, 186, 62, 62, "chip")}${chipbox(276, 186, 76, 62, "ekran", "#7c40b2")}${[0, 1, 2, 3].map((i) => `${line(`M70 ${194 + i * 15}H276`, { w: 3.5, s: STEEL })}${flow(i === 1 ? `M276 ${194 + i * 15}H70` : `M70 ${194 + i * 15}H276`, { v: i === 3 ? 0.3 : 2, c: i === 1 ? PINK : YEL })}`).join("")}`)}</g>`);
  },
  letter: () => {
    const bits = [0, 1, 0, 0, 0, 0, 0, 1, 0, 1], w = 30, x0 = 34, D = 7, n = bits.length;
    return svg(196, "A harfi UART simida o‘nta bo‘lak bo‘lib ketadi", `${T(180, 30, "“A” harfi, ya’ni 65-raqam, ya’ni 01000001", { size: 15, w: 600 })}
      <g><animateTransform attributeName="transform" type="translate" values="${bits.map((_, i) => `${x0 + i * w} 0`).join(";")}" dur="${D}s" repeatCount="indefinite" calcMode="discrete"/><rect y="50" width="${w}" height="98" fill="${ACC}" opacity=".26"/></g>
      ${line(`M8 66H${x0}${wavepath(x0, 66, 44, bits, w).replace(/^M[\d.]+ [\d.]+/, "")}H352`, { s: ACC, w: 4 })}${bits.map((b, i) => T(x0 + i * w + w / 2, 138, b, { size: 17, w: 700, mono: 1 })).join("")}
      ${line(`M${x0 + w} 156v6H${x0 + 9 * w}v-6`, { w: 2, s: SOFT })}${T(x0 + 5 * w, 184, "8 bit, eng kichigidan boshlab", { size: 14, f: SOFT })}${T(x0 + 9, 172, "start", { size: 14, w: 600 })}${T(x0 + 9.7 * w, 172, "stop", { size: 14, w: 600 })}`);
  },
  names: () => {
    const D = 6, K = "0;.12;1", kid = (x, name, mood, f) => `${g(x, 92, face(mood, f), { s: 1.1 })}${T(x, 134, name, { size: 15, w: 600 })}`;
    return svg(206, "Ustoz ism bilan chaqiradi, faqat o‘sha bola javob beradi", `${g(46, 92, face(0.6, "#ffb27a"), { s: 1.35 })}${T(46, 140, "ustoz", { size: 14, f: SOFT })}
      ${at("0;1;1;0;0", "0;.08;.86;.9;1", D, `${box(20, 14, 82, 34, { r: 10 })}<path d="M44 46l4 16 12 -16z" fill="${BG}" stroke="${INK}" stroke-width="2"/><path d="M45 45h14" stroke="${BG}" stroke-width="4"/>${T(61, 37, "Aziz!", { size: 17, w: 700 })}`)}
      ${kid(158, "Olim", 0.2, YEL)}${kid(238, "Aziz", 1, YEL)}${kid(318, "Laylo", 0.2, YEL)}
      ${at("0;1;0;0", "0;.36;.86;1", D, `${line("M256 84L272 52", { w: 7, s: YEL })}${dot(273, 49, 6, YEL)}${box(206, 12, 62, 32, { r: 10, s: "var(--ok)" })}${T(237, 34, "Men!", { size: 16, w: 700, f: "var(--ok)" })}`)}
      <path d="M92 84H128" stroke="${SOFT}" stroke-width="3" stroke-dasharray="2 8" stroke-linecap="round"/>
      ${line("M8 152H352", { w: 1.5, s: LINE })}${T(46, 184, "chip: 0x76?", { size: 15, w: 600, a: "middle" })}${T(158, 184, "0x3C", { size: 16, mono: 1, f: SOFT })}${T(238, 184, "0x76", { size: 16, w: 700, mono: 1, f: "var(--ok)" })}${T(318, 184, "0x68", { size: 16, mono: 1, f: SOFT })}`);
  },
  watch: () => {
    const D = 7, seg = (x, w, t, f, c = "#fff") => `<rect x="${x}" y="${"Y"}" width="${w}" height="34" fill="${f}"/>${T(x + w / 2, "Z", t, { size: 14, w: 600, f: c })}`;
    const row = (y, s) => s.replaceAll('"Y"', `"${y}"`).replaceAll('y="NaN"', `y="${y + 22}"`).replaceAll('y="Z"', `y="${y + 22}"`);
    return svg(206, "delay bilan choyga qarab turasiz, millis bilan orada ish qilasiz", `${g(28, 48, face(-0.9), { s: 0.95 })}${T(62, 28, "delay()", { size: 16, w: 700, mono: 1, a: "start" })}${row(38, seg(62, 286, "choynakka qarab turadi", "#8b9399"))}
      ${g(28, 142, face(1), { s: 0.95 })}${T(62, 122, "millis()", { size: 16, w: 700, mono: 1, a: "start" })}${row(132, [["non", 0, 70, BLUE], ["salat", 74, 66, GREEN], ["telefon", 144, 70, "#7c40b2"], ["stol", 218, 68, ORANGE]].map(([t, x, w, f]) => seg(62 + x, w, t, f)).join(""))}
      ${[134, 204, 278].map((x) => `<circle cx="${x}" cy="180" r="9" fill="${BG}" stroke="${INK}" stroke-width="2"/><path d="M${x} 180v-5M${x} 180h4" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>`).join("")}${T(62, 185, "soatga", { size: 13.5, a: "start", f: SOFT })}${T(294, 185, "qaraydi", { size: 13.5, a: "start", f: SOFT })}
      <g>${slide("0 0;286 0", D)}<path d="M62 32V78M62 126V172" stroke="${YEL}" stroke-width="5" stroke-linecap="round"/><path d="M62 32V78M62 126V172" stroke="${INK}" stroke-width="1.5"/></g>${T(348, 96, "choy qaynadi", { size: 14, a: "end", w: 600 })}`);
  },
  since: () => {
    const D = 4, K = "0;.8;.8;1";
    return svg(196, "Hozirgi vaqtdan oxirgi vaqtni ayirib, 1000 dan oshganini tekshiramiz", `${line("M20 104H340", { w: 3 })}${[0, 1, 2, 3, 4].map((i) => `${line(`M${40 + i * 65} 98v12`, { w: 2.5 })}`).join("")}
      <rect x="105" y="80" width="0" height="20" fill="${ACC}" opacity=".85"><animate attributeName="width" values="0;195;195;195" keyTimes="${K}" dur="${D}s" repeatCount="indefinite"/></rect>
      <path d="M105 74V112" stroke="${INK}" stroke-width="4"/>${T(105, 64, "oxirgi", { size: 15, w: 600, mono: 1 })}${T(105, 132, "3000", { size: 14, f: SOFT })}
      <g><animateTransform attributeName="transform" type="translate" values="0 0;195 0;195 0;195 0" keyTimes="${K}" dur="${D}s" repeatCount="indefinite"/><path d="M105 74V112" stroke="${ORANGE}" stroke-width="5"/>${dot(105, 72, 7, ORANGE)}</g>${T(300, 132, "4000", { size: 14, f: SOFT })}${T(202, 132, "farq o‘sib boradi", { size: 14, f: SOFT })}
      <g opacity="0">${vary("opacity", "0;0;1;1", D, { keys: K, step: 1 })}${dot(300, 38, 24, "#ff5a4a", { o: 0.35 })}${g(300, 44, led({ on: 1 }), { s: 0.52 })}</g><g>${vary("opacity", "1;1;0;0", D, { keys: K, step: 1 })}${g(300, 44, led({ on: 0 }), { s: 0.52 })}</g>
      ${box(22, 152, 316, 34, { sw: 0, f: "#15181b", r: 8 })}${T(180, 174, "millis() - oxirgi &gt;= 1000", { size: 15, mono: 1, f: "#dfe5e8" })}`);
  },
  doorbell: () => {
    const path = "M16 132H148V54H250V132H346";
    return svg(196, "Uzilish ishni to‘xtatadi, bajaradi va o‘sha joyga qaytaradi", `${line("M16 132H148M250 132H346", { w: 16, s: STEEL })}${line("M148 132V54H250V132", { w: 5, s: ORANGE, d: "2 9" })}<rect x="150" y="32" width="98" height="44" rx="9" fill="${ORANGE}"/>${T(199, 59, "sanoq++", { size: 15, w: 700, mono: 1, f: "#15181b" })}
      ${T(199, 22, "uzilish funksiyasi", { size: 14, w: 600 })}${T(74, 164, "loop() ishlayapti", { size: 14, w: 600 })}${T(300, 164, "davom etadi", { size: 14, w: 600 })}
      ${g(148, 160, `<g><animateTransform attributeName="transform" type="rotate" values="0;0;-14;14;-14;14;0;0" keyTimes="0;.3;.32;.35;.38;.41;.44;1" dur="5s" repeatCount="indefinite"/><path d="M-11 8C-9 4 -9 -2 -8 -7a8 8 0 0 1 16 0C9 -2 9 4 11 8z" fill="${YEL}" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/><path d="M-3 12a3.500 3.500 0 0 0 6 0" stroke="${INK}" stroke-width="2.5" fill="none" stroke-linecap="round"/></g>`)}
      ${T(148, 188, "tugma bosildi", { size: 14, f: SOFT })}<circle r="10" fill="${YEL}" stroke="${INK}" stroke-width="3">${ride(path, 5, { keys: "0;.33;.45;.62;.74;1", pts: "0;.283;.45;.669;.836;1" })}</circle>`);
  },
  request: () => {
    const D = 5, K = "0;.1;.4;.5;.55;.85;1";
    return svg(190, "Telefon so‘raydi, ESP32 bajaradi va javob beradi", `<rect x="14" y="16" width="76" height="140" rx="12" fill="${DARK}" stroke="#4a5056"/><rect x="20" y="28" width="64" height="116" rx="5" fill="${BG}"/><rect x="28" y="106" width="48" height="26" rx="7" fill="${ACC}"/>${T(52, 124, "Yoq", { size: 14, w: 700, f: BG })}${T(52, 176, "telefon", { size: 14, f: SOFT })}
      ${at("0;1;1", "0;.86;1", D, dot(52, 66, 18, PINK))}${at("1;0;0", "0;.86;1", D, dot(52, 66, 18, STEEL), 1)}
      ${esp(302, 112)}${T(302, 176, "veb-server", { size: 14, f: SOFT })}${lamp(302, 36, 0.62, `<g opacity="0">${vary("opacity", "0;1;1", D, { keys: "0;.45;1", step: 1 })}<circle cy="-8" r="38" fill="#ff5a4a" opacity=".32"/>${led({ on: 1 })}</g>`)}
      ${line("M102 82H246M102 126H246", { w: 2.5, s: LINE, d: "2 9" })}${head(248, 82, "r", SOFT, 0.9)}${head(100, 126, "l", SOFT, 0.9)}
      <g opacity="0">${vary("opacity", "0;1;0;0", D, { keys: "0;.08;.43;1", step: 1 })}<g>${`<animateMotion path="M128 82H222" dur="${D}s" repeatCount="indefinite" keyTimes="0;.08;.42;1" keyPoints="0;0;1;1" calcMode="linear"/>`}<rect x="-38" y="-14" width="76" height="28" rx="8" fill="${YEL}" stroke="${INK}" stroke-width="2"/>${T(0, 5, "GET /on", { size: 14, w: 700, mono: 1, f: "#15181b" })}</g></g>
      <g opacity="0">${vary("opacity", "0;1;0;0", D, { keys: "0;.5;.86;1", step: 1 })}<g>${`<animateMotion path="M222 126H128" dur="${D}s" repeatCount="indefinite" keyTimes="0;.5;.84;1" keyPoints="0;0;1;1" calcMode="linear"/>`}<rect x="-34" y="-14" width="68" height="28" rx="8" fill="#8fe0b4" stroke="${INK}" stroke-width="2"/>${T(0, 5, "200 OK", { size: 14, w: 700, mono: 1, f: "#15181b" })}</g></g>
      ${T(174, 60, "1. so‘rov", { size: 14, w: 600 })}${T(174, 160, "2. javob", { size: 14, w: 600 })}`);
  },
  bands24: () => {
    const wv = (y, x1, x2, p, a) => { let d = `M${x1} ${y}`; for (let x = x1; x < x2; x += p) d += `q${p / 4} ${-a} ${p / 2} 0t${p / 2} 0`; return d; };
    return svg(196, "ESP32 faqat 2,4 GHz tarmoqni eshitadi", `${g(46, 104, router(true), { s: 1 })}${T(46, 146, "router", { size: 14, f: SOFT })}
      <rect x="186" y="14" width="20" height="166" fill="#c9784e"/><path d="M186 42h20M186 70h20M186 98h20M186 126h20M186 154h20M196 14v28M190 42v28M202 70v28M192 98v28M200 126v28M194 154v26" stroke="#8a4a2c" stroke-width="2"/>
      <g>${line(wv(56, 86, 176, 12, 12), { s: ORANGE, w: 3.5 })}${line(wv(56, 208, 226, 12, 7), { s: ORANGE, w: 3, o: 0.5 })}${vary("opacity", "1;.45;1", 1.2)}</g>${T(130, 36, "5 GHz", { size: 17, w: 700, head: 1 })}${T(286, 34, "tez, lekin yaqinga", { size: 14, f: SOFT })}
      <g>${line(wv(134, 86, 250, 28, 20), { s: ACC, w: 4.5 })}${vary("opacity", "1;.45;1", 1.2, { at: 0.4 })}</g>${T(130, 176, "2,4 GHz", { size: 17, w: 700, head: 1 })}
      ${esp(302, 134, 0.98)}${no(300, 70, 1.05)}${yes(342, 183, 1)}${T(326, 188, "ESP32 eshitadi", { size: 14, w: 600, a: "end" })}`);
  },
  sleepma: () => {
    const rows = [["Wi-Fi’da yuboradi", 240, "240 mA", RED], ["Wi-Fi’da tinglaydi", 100, "100 mA", ORANGE], ["yengil uyqu", 0.8, "0,8 mA", GREEN], ["chuqur uyqu", 0.01, "0,01 mA", GREEN]];
    return svg(196, "ESP32 qaysi holatda qancha tok oladi", rows.map(([n, v, t, f], i) => { const y = 14 + i * 46, w = Math.max(3, (v / 240) * 250); return `${T(8, y + 10, n, { size: 14.5, a: "start", w: 600 })}<rect x="8" y="${y + 16}" width="${w}" height="16" rx="3" fill="${f}">${i === 0 ? vary("width", "120;250;150;250;120", 1.4) : i === 1 ? vary("width", "98;106;98", 2) : ""}</rect>${T(352, y + 30, t, { size: 18, w: 700, head: 1, a: "end" })}`; }).join(""));
  },
  pipeline: () => {
    const st = [[42, "CubeMX", "oyoqlar", ACC], [134, "C kod", "HAL", "#7c40b2"], [226, "CubeIDE", "yig‘adi", ORANGE], [318, "ST-Link", "yozadi", GREEN]];
    return svg(204, "Rasmdan chipgacha to‘rt qadam", `${line("M42 58H318V128", { w: 5, s: STEEL })}${flow("M42 58H318V128", { v: 0.9 })}
      ${st.map(([x, a, b, f], i) => `<rect x="${x - 38}" y="34" width="76" height="48" rx="9" fill="${f === ACC ? "var(--mask)" : f}"/>${T(x, 63, a, { size: 15, w: 700, f: i === 2 ? "#15181b" : "#fff" })}${T(i === 3 ? x - 8 : x, 102, b, { size: 14, f: SOFT, a: i === 3 ? "end" : "middle" })}${dot(x, 34, 12, INK)}${T(x, 39, i + 1, { size: 14, w: 700, f: BG })}`).join("")}
      ${g(318, 156, chip(52, "STM32", 5), { s: 0.95 })}${line("M286 156H232V146", { w: 4, s: STEEL })}${lamp(224, 132, 0.62, `<g>${vary("opacity", "1;0", 1.2, { step: 1 })}<circle cy="-8" r="34" fill="#ff5a4a" opacity=".32"/>${led({ on: 1 })}</g>`)}
      ${T(96, 150, "Oyoqni o‘zgartirsangiz,", { size: 14, f: SOFT })}${T(96, 170, "1-qadamdan boshlaysiz", { size: 14, w: 600 })}`);
  },
  keepzone: () => {
    const D = 6, rows = ["/* USER CODE BEGIN 3 */", "sanoq++;", "HAL_Delay(500);", "/* USER CODE END 3 */"];
    return svg(218, "Belgilar orasidagi kod qayta yaratishda saqlanadi", `<rect x="8" y="8" width="344" height="158" rx="10" fill="#15181b"/><rect x="8" y="16" width="344" height="100" fill="#1f9a52" opacity=".22"/>
      ${rows.map((r, i) => `<text x="22" y="${36 + i * 24}" font-size="14.5" font-family="JetBrains Mono,monospace" font-weight="500" fill="${r.startsWith("/*") ? "#8fe0b4" : "#dfe5e8"}">${r}</text>`).join("")}${yes(328, 66, 1.05)}
      ${at("1;0;0", "0;.5;1", D, `<text x="22" y="146" font-size="14.5" font-family="JetBrains Mono,monospace" font-weight="500" fill="#dfe5e8">tezlik = 3;</text>`, 1)}
      ${at("0;1;0;0", "0;.38;.5;1", D, `<path d="M18 141H124" stroke="${PINK}" stroke-width="3.5" stroke-linecap="round"/>`)}${at("0;1", "0;.5", D, `<text x="22" y="146" font-size="14.5" font-family="JetBrains Mono,monospace" fill="#ff8f7a">o‘chib ketdi</text>`)}${no(328, 141, 1.05)}
      ${T(180, 196, "CubeMX kodni qayta yozadi, yashil joyga tegmaydi", { size: 14.5, w: 600 })}`);
  },
  pll: () => {
    const sq = (x, y, h, n, w) => `M${x} ${y + h}${Array.from({ length: n }, (_, i) => `V${y}H${(x + i * w + w / 2).toFixed(2)}V${y + h}H${(x + (i + 1) * w).toFixed(2)}`).join("")}`;
    return svg(204, "Kvars 8 MHz beradi, PLL uni 9 ga ko‘paytiradi", `<g fill="none" stroke="${INK}" stroke-width="2.5"><rect x="14" y="26" width="46" height="26" rx="13" fill="${STEEL}"/></g>${T(37, 72, "kvars", { size: 14, f: SOFT })}${T(196, 22, "8 MHz: bitta turtki", { size: 15, w: 600 })}
      <clipPath id="pll1"><rect x="84" y="28" width="260" height="36"/></clipPath><g clip-path="url(#pll1)"><g>${slide("0 0;-108 0", 3)}${line(sq(84, 32, 26, 4, 108), { s: ACC, w: 4 })}</g></g>
      ${line("M196 74V92", { w: 3 })}${head(196, 100, "d", INK)}<rect x="212" y="74" width="74" height="26" rx="7" fill="${GOLD}"/>${T(249, 92, "PLL × 9", { size: 15, w: 700, f: "#15181b" })}
      <clipPath id="pll2"><rect x="84" y="126" width="260" height="36"/></clipPath><g clip-path="url(#pll2)"><g>${slide("0 0;-108 0", 3)}${line(sq(84, 130, 26, 36, 12), { s: ORANGE, w: 2.6 })}</g></g>
      ${g(37, 142, chip(38, "", 4), { s: 0.9 })}${T(37, 184, "CPU", { size: 14, f: SOFT })}${T(196, 122, "72 MHz: o‘sha vaqtda 9 turtki", { size: 15, w: 600 })}${T(214, 188, "bitta turtki 0,014 µs", { size: 14, f: SOFT })}`);
  },
};

export const heroArt = {
  press: () => hero(196, `${tr("M-20 98H60M380 60H300L262 84M380 140H300L262 112M180 210V170")}${via(40, 98)}${via(312, 60)}${via(312, 140)}<rect x="104" y="22" width="152" height="152" rx="16" fill="#8b9399"/><rect x="116" y="34" width="128" height="128" rx="10" fill="#1d2023"/>${[[126, 44], [234, 44], [126, 152], [234, 152]].map(([x, y]) => dot(x, y, 5, "#5c6268")).join("")}
    <g>${slide("0 0;0 0;0 7;0 1;0 7;0 7;0 0", 3.2, { keys: "0;.4;.46;.5;.54;.8;1" })}<circle cx="180" cy="104" r="45" fill="#8f1f1a"/><circle cx="180" cy="92" r="45" fill="${RED}"/><path d="M154 74a34 34 0 0 1 28-16" stroke="#fff9" stroke-width="7" fill="none" stroke-linecap="round"/></g>
    <g fill="none" stroke="${YEL}" stroke-width="6" stroke-linecap="round" opacity="0">${vary("opacity", "0;0;1;0;1;1;0;0", 3.2, { keys: "0;.45;.46;.5;.54;.6;.66;1", step: 1 })}<path d="M88 66q-10 32 0 64M272 66q10 32 0 64M70 54q-16 44 0 88M290 54q16 44 0 88"/></g>`),
  dimmer: () => hero(196, `${tr("M-20 98H50M160 98H214M380 150H300")}${via(180, 98)}${via(312, 150)}<circle cx="104" cy="98" r="66" fill="#8b9399"/><circle cx="104" cy="98" r="54" fill="#1d2023"/><g transform="translate(104 98)"><g><animateTransform attributeName="transform" type="rotate" values="-120;120;-120" dur="6s" repeatCount="indefinite"/><path d="M0 -46V-16" stroke="${YEL}" stroke-width="10" stroke-linecap="round"/></g></g>
    ${Array.from({ length: 9 }, (_, i) => { const a = ((-120 + i * 30) * Math.PI) / 180; return `<path d="M${(104 + Math.sin(a) * 74).toFixed(1)} ${(98 - Math.cos(a) * 74).toFixed(1)}L${(104 + Math.sin(a) * 84).toFixed(1)} ${(98 - Math.cos(a) * 84).toFixed(1)}" stroke="#ffffffb0" stroke-width="4" stroke-linecap="round"/>`; }).join("")}
    <circle cx="272" cy="78" r="70" fill="#ff5a4a" opacity=".1">${vary("opacity", ".04;.55;.04", 6)}</circle><g transform="translate(272 104) scale(1.55)">${led({ on: 0 })}<g>${vary("opacity", ".06;1;.06", 6)}${led({ on: 1 })}</g></g>`),
  bus: () => hero(196, `${tr("M96 118H380M96 146H380", 8)}<rect x="14" y="68" width="92" height="112" rx="10" fill="#1d2023" stroke="#4a5056" stroke-width="2"/><rect x="26" y="80" width="68" height="44" rx="4" fill="#c7cdd1"/><text x="60" y="154" text-anchor="middle" fill="#fff" font-size="19" font-weight="700">ESP32</text>
    ${[["#2f78d8", "0x3C", 0], ["#ee7d18", "0x68", 1], ["#7c40b2", "0x76", 2]].map(([f, t, i]) => { const x = 128 + i * 78; return `<path d="M${x + 20} 70V118M${x + 44} 70V146" stroke="#ccd2d6" stroke-width="6"/><circle cx="${x + 20}" cy="118" r="7" fill="${GOLD}"/><circle cx="${x + 44}" cy="146" r="7" fill="${GOLD}"/><rect x="${x}" y="22" width="66" height="54" rx="8" fill="${f}"/><rect x="${x}" y="22" width="66" height="54" rx="8" fill="none" stroke="${YEL}" stroke-width="5" opacity="0">${vary("opacity", ["0;1;0;0", "0;0;1;0", "0;0;0;1"][i], 4, { step: 1 })}</rect><text x="${x + 33}" y="56" text-anchor="middle" fill="#fff" font-size="19" font-weight="600" font-family="JetBrains Mono,monospace">${t}</text>`; }).join("")}
    ${flow("M106 118H372", { v: 1.2, w: 9, gap: 26 })}`),
  timer: () => hero(196, `${tr("M-20 60H60L84 84M-20 140H60L84 116M380 60H300M380 140H300")}${via(44, 60)}${via(44, 140)}${via(316, 60)}${via(316, 140)}<circle cx="146" cy="100" r="80" fill="#15181b"/><circle cx="146" cy="100" r="70" fill="#f1f3f2"/>${Array.from({ length: 12 }, (_, i) => `<path transform="rotate(${i * 30} 146 100)" d="M146 36v${i % 3 ? 8 : 14}" stroke="#15181b" stroke-width="${i % 3 ? 3 : 6}"/>`).join("")}
    <g transform="translate(146 100)"><g>${spin(12)}<path d="M0 6V-34" stroke="#15181b" stroke-width="8" stroke-linecap="round"/></g><g>${spin(2)}<path d="M0 14V-56" stroke="${RED}" stroke-width="4" stroke-linecap="round"/></g><circle r="7" fill="${RED}"/></g>
    <g transform="translate(280 100)"><g><animateTransform attributeName="transform" type="rotate" values="0;0;-16;16;-16;16;0;0" keyTimes="0;.5;.54;.6;.66;.72;.78;1" dur="4s" repeatCount="indefinite"/><path d="M-40 34C-32 20 -32 -6 -28 -22a28 28 0 0 1 56 0C32 -6 32 20 40 34z" fill="${YEL}" stroke="#15181b" stroke-width="5" stroke-linejoin="round"/><path d="M-12 44a14 14 0 0 0 24 0" fill="#15181b"/></g></g>`),
  wifi: () => hero(196, `${tr("M380 150H330M-20 40H20")}${via(20, 40)}${via(344, 150)}<rect x="30" y="12" width="92" height="172" rx="16" fill="#15181b" stroke="#4a5056" stroke-width="2"/><rect x="38" y="26" width="76" height="142" rx="6" fill="#f1f3f2"/><rect x="50" y="118" width="52" height="32" rx="9" fill="#12479d"/><circle cx="76" cy="72" r="22" fill="#c7cdd1"/><circle cx="76" cy="72" r="22" fill="#ff5a4a">${vary("opacity", "0;0;1;1", 4, { keys: "0;.5;.55;1", step: 1 })}</circle>
    <g transform="translate(150 98) rotate(90)" >${[26, 46, 66].map((r, i) => `<path d="M${-r * 0.7} ${-r * 0.7}A${r} ${r} 0 0 1 ${r * 0.7} ${-r * 0.7}" fill="none" stroke="${YEL}" stroke-width="8" stroke-linecap="round">${vary("opacity", ".15;1;.15;.15", 2, { keys: `0;${(0.2 + i * 0.15).toFixed(2)};${(0.45 + i * 0.15).toFixed(2)};1` })}</path>`).join("")}</g>
    <rect x="232" y="96" width="112" height="80" rx="9" fill="#1d2023" stroke="#4a5056" stroke-width="2"/><rect x="242" y="106" width="52" height="36" rx="4" fill="#c7cdd1"/><path d="M304 108h12v12h-12v12h12v12h-12" fill="none" stroke="${GOLD}" stroke-width="4"/><text x="268" y="166" text-anchor="middle" fill="#fff" font-size="17" font-weight="700">ESP32</text>
    <circle cx="320" cy="42" r="46" fill="#ff5a4a" opacity="0">${vary("opacity", "0;0;.45;.45", 4, { keys: "0;.5;.55;1", step: 1 })}</circle><g transform="translate(320 54) scale(.98)">${led({ on: 0 })}<g opacity="0">${vary("opacity", "0;0;1;1", 4, { keys: "0;.5;.55;1", step: 1 })}${led({ on: 1 })}</g></g>`),
  stm: () => hero(200, `${tr("M-20 46H80M-20 74H80M-20 102H80M-20 130H80M-20 158H80M380 46H280M380 74H280M380 102H280M380 130H280M380 158H280")}${via(34, 46)}${via(52, 102)}${via(34, 158)}${via(326, 74)}${via(308, 130)}
    ${g(180, 100, chip(150, "", 9))}<text x="180" y="98" text-anchor="middle" fill="#fff" font-size="32" font-weight="700" font-family="Barlow Semi,sans-serif">STM32</text><text x="180" y="124" text-anchor="middle" fill="#a4abb0" font-size="17" font-weight="600">32 bit, 72 MHz</text>
    ${[["PA9", 74, 0], ["PC13", 130, 1]].map(([t, y, i]) => `<g>${vary("opacity", i ? "0;1;1;0" : "1;1;0;1", 4, { step: 1 })}<rect x="278" y="${y - 17}" width="72" height="34" rx="8" fill="${GREEN}"/><text x="314" y="${y + 6}" text-anchor="middle" fill="#fff" font-size="17" font-weight="700">${t}</text></g>`).join("")}`),
};
