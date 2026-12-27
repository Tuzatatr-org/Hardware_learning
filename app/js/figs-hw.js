// Hardware darslarining jonli diagrammalari va katta rasmlari (hw2, hw3, hw4, hw6, hw7, hw8)
import { resistor, led, chip } from "./art.js";
import { T, box, line, dot, g, svg, head, arrow, yes, no, vary, turn, spin, slide, ride, flow, battery, tr, via, hero, INK, SOFT, ACC, LINE, BG, FILL, RED, BLUE, GREEN, ORANGE, YEL, GOLD, DARK, STEEL } from "./draw.js";

const res = (x, y, b, s = 0.62) => g(x, y, `<path d="M-52 0h104" stroke="${STEEL}" stroke-width="6"/>${resistor(b)}`, { s });
const cell = (x, y, label, s = 0.72) => g(x, y, battery(label), { r: -90, s });
const show = (i, n, dur, body) => `<g opacity="${i ? 0 : 1}">${turn(i, n, dur)}${body}</g>`;
const diode = (x, y, r = 0, s = 1, f = INK) => g(x, y, `<path d="M-13 -13v26l22-13z" fill="${f}"/><path d="M11 -14v28" stroke="${f}" stroke-width="5" stroke-linecap="round"/>`, { r, s });
const fan = (x, y, s = 1, dur = 1.2) => g(x, y, `<circle r="26" fill="#8b9399"/><circle r="22" fill="${DARK}"/><g>${dur ? spin(dur) : ""}${[0, 120, 240].map((r) => `<path transform="rotate(${r})" d="M0 0C-8 -7 -7 -17 0 -19C8 -17 5 -7 0 0z" fill="${ORANGE}"/>`).join("")}</g><circle r="3.5" fill="${STEEL}"/>`, { s });
const burst = (x, y, s = 1) => g(x, y, `<path d="M0 -26L6 -9L22 -16L11 -1L26 9L8 9L6 26L-3 11L-19 18L-10 3L-26 -6L-8 -8z" fill="${YEL}"/><circle r="6" fill="#fff"/>`, { s });

export const figs = {
  bands: () => {
    const at = [119, 153, 187, 251], cap = ["1-raqam: qizil, 2", "2-raqam: qizil, 2", "jigarrang: 1 ta nol", "tillarang: ±5% aniqlik"];
    return svg(196, "Rezistor halqalari: ikki raqam, nollar soni va aniqlik", `${g(180, 66, `<path d="M-64 0h128" stroke="${STEEL}" stroke-width="5"/>${resistor([2, 2, 1])}`, { s: 2.85 })}
      <g><animateTransform attributeName="transform" type="translate" values="${at.map((x) => `${x} 0`).join(";")}" dur="8s" repeatCount="indefinite" calcMode="discrete"/><path d="M0 116l-9 14h18z" fill="${ACC}"/></g>
      ${cap.map((c, i) => show(i, 4, 8, T(180, 152, c, { w: 600, size: 17 }))).join("")}${T(180, 184, "220 Ω", { size: 26, w: 700, head: 1, f: ACC })}`);
  },
  serpar: () => {
    const a = "M8 56H168", b = "M192 74H214V40H326V74H352M214 74V108H326V74";
    return svg(184, "Ketma-ket ulashda yo‘l bitta, parallel ulashda ikkita", `${line(a, { w: 5, s: STEEL })}${flow(a, { v: 0.5 })}${res(52, 56, [1, 0, 1])}${res(124, 56, [1, 0, 1])}
      ${line(b, { w: 5, s: STEEL })}${flow("M192 74H214V40H326V74H352", { v: 1 })}${flow("M214 74V108H326V74", { v: 1 })}${res(270, 40, [1, 0, 1])}${res(270, 108, [1, 0, 1])}
      ${line("M180 18V166", { w: 1.5, s: LINE })}${T(88, 24, "yo‘l bitta", { size: 14, f: SOFT })}${T(270, 18, "yo‘l ikkita", { size: 14, f: SOFT })}
      ${T(88, 146, "100 + 100", { size: 15, f: SOFT })}${T(88, 170, "200 Ω", { size: 24, w: 700, head: 1 })}${T(270, 146, "100 va 100", { size: 15, f: SOFT })}${T(270, 170, "50 Ω", { size: 24, w: 700, head: 1 })}`);
  },
  heat: () => svg(198, "Kichik quvvatda rezistor sovuq, katta quvvatda kuyadi", `${line("M12 64H168M192 64H348", { w: 5, s: STEEL })}${flow("M12 64H168", { v: 0.35 })}${flow("M192 64H348", { v: 1.8 })}
      ${res(90, 64, [1, 0, 2], 0.95)}<circle cx="270" cy="64" r="44" fill="#ff5a3c" opacity=".3">${vary("r", "38;50;38", 1.1)}</circle>${res(270, 64, [1, 0, 1], 0.95)}<rect x="232" y="50" width="76" height="28" rx="8" fill="#7a1d10" opacity=".45">${vary("opacity", ".25;.6;.25", 1.1)}</rect>
      <g fill="${SOFT}">${[0, 1, 2].map((i) => `<circle cx="${256 + i * 14}" cy="40" r="7" opacity="0">${vary("cy", "44;2", 1.8, { at: i * 0.6 })}${vary("opacity", "0;.5;0", 1.8, { at: i * 0.6 })}</circle>`).join("")}</g>
      ${T(90, 112, "12 V, 1 kΩ", { size: 14, f: SOFT })}${T(90, 138, "0,14 W", { size: 24, w: 700, head: 1 })}${yes(90, 164)}${T(270, 112, "12 V, 100 Ω", { size: 14, f: SOFT })}${T(270, 138, "1,44 W", { size: 24, w: 700, head: 1, f: "var(--bad)" })}${no(270, 164)}${T(180, 186, "chegara 0,25 W", { size: 14, w: 600 })}`),
  tank: () => svg(204, "Kondensator suv idishidek to‘ladi va bo‘shaydi", `
      <path d="M12 40H132V62" fill="none" stroke="${INK}" stroke-width="16"/><path d="M12 40H132V62" fill="none" stroke="${BG}" stroke-width="10"/><path d="M12 40H132V140" fill="none" stroke="#4b8fe0" stroke-width="9">${vary("opacity", "1;1;0;0", 7, { keys: "0;.5;.5;1", step: 1 })}</path>
      <rect x="92" y="66" width="120" height="112" rx="8" fill="${BG}"/><rect x="95" y="170" width="114" height="5" fill="#4b8fe0">${vary("y", "168;84;84;168", 7, { keys: "0;.4;.5;1" })}${vary("height", "7;91;91;7", 7, { keys: "0;.4;.5;1" })}</rect><path d="M92 66V172a6 6 0 0 0 6 6H206a6 6 0 0 0 6-6V66" fill="none" stroke="${INK}" stroke-width="5"/>
      <path d="M212 164H300" stroke="${INK}" stroke-width="16"/><path d="M212 164H302" stroke="#4b8fe0" stroke-width="10"/>${flow("M216 164H300", { c: "#fff", w: 4, v: 0.8 })}
      <g><animate attributeName="opacity" values="1;1;1;.35" keyTimes="0;.4;.8;1" dur="7s" repeatCount="indefinite"/>${dot(322, 138, 30, "#ff5a4a", { o: 0.35 })}${g(322, 146, led({ on: 1 }), { s: 0.8 })}</g>
      ${T(152, 26, "manba", { a: "start", size: 14, f: SOFT })}${T(152, 198, "kondensator", { w: 600 })}
      <g>${vary("opacity", "1;1;0;0", 7, { keys: "0;.5;.5;1", step: 1 })}${T(290, 62, "manba bor:", { size: 14, f: SOFT })}${T(290, 84, "to‘lyapti", { size: 19, w: 700, head: 1 })}</g><g opacity="0">${vary("opacity", "0;0;1;1", 7, { keys: "0;.5;.5;1", step: 1 })}${T(290, 62, "manba uzildi:", { size: 14, f: SOFT })}${T(290, 84, "qaytaryapti", { size: 19, w: 700, head: 1, f: ACC })}</g>`),
  rc: () => {
    const X = (k) => 44 + k * 56, Y = (v) => 150 - v * 116, d = Array.from({ length: 41 }, (_, i) => `${i ? "L" : "M"}${X(i / 8).toFixed(1)} ${Y(1 - Math.exp(-i / 8)).toFixed(1)}`).join("");
    const pts = Array.from({ length: 11 }, (_, i) => i / 10);
    return svg(200, "Kondensator R karra C vaqtda 63 foiz to‘ladi", `<path d="M44 34H336" stroke="${SOFT}" stroke-width="1.5" stroke-dasharray="4 5"/>${T(336, 27, "100%", { a: "end", size: 14, f: SOFT })}${line("M44 22V150H342", { w: 2.5 })}
      <path d="M${X(1)} 150V${Y(0.632)}H44" stroke="${ORANGE}" stroke-width="2.5" stroke-dasharray="5 5" fill="none"/><path d="${d}" fill="none" stroke="${ACC}" stroke-width="5" stroke-linecap="round"/>
      <circle r="8" fill="${YEL}" stroke="${INK}" stroke-width="2.5">${ride(d, 5)}</circle>${dot(X(1), Y(0.632), 5, ORANGE)}${T(X(1) + 12, Y(0.632) + 20, "63%", { a: "start", w: 700, size: 18, head: 1 })}
      ${[1, 2, 3, 4, 5].map((k) => `${line(`M${X(k)} 150v7`, { w: 2 })}${T(X(k), 174, k, { w: 600 })}`).join("")}${T(190, 194, "vaqt, necha marta R × C", { size: 14, f: SOFT })}<g transform="translate(26 92) rotate(-90)">${T(0, 0, "kuchlanish", { size: 14, f: SOFT })}</g>`);
  },
  gcoil: () => {
    const turns = Array.from({ length: 6 }, (_, i) => `<path d="M${46 + i * 18} 74c-10-46 22-46 14 0" fill="none" stroke="#c46a35" stroke-width="6" stroke-linecap="round"/>`).join("");
    const X = (k) => 226 + k * 23, cur = Array.from({ length: 31 }, (_, i) => `${i ? "L" : "M"}${X(i / 6).toFixed(1)} ${(122 - 74 * (1 - Math.exp(-i / 9))).toFixed(1)}`).join("");
    return svg(188, "G‘altak tokning birdan o‘zgarishiga qarshilik qiladi", `<g fill="none" stroke="#4b8fe0" stroke-width="2.5">${[30, 42, 54].map((r, i) => `<ellipse cx="98" cy="56" rx="${54 + i * 13}" ry="${r}" opacity=".6">${vary("opacity", "0;.75;.75;0", 4, { keys: `0;${0.15 + i * 0.12};.8;1` })}</ellipse>`).join("")}</g>
      <path d="M10 76H40M156 76H188" stroke="${STEEL}" stroke-width="6"/>${turns}${flow("M10 76H188", { v: 0.8 })}${T(98, 140, "magnit maydon", { size: 14, f: "#4b8fe0", w: 600 })}${T(98, 160, "sekin o‘sadi", { size: 14, f: SOFT })}
      ${line("M226 34V122H350", { w: 2.5 })}${line("M226 48H346", { w: 2, s: SOFT, d: "4 5" })}<path d="${cur}" fill="none" stroke="${ORANGE}" stroke-width="5" stroke-linecap="round"/><circle r="7" fill="${YEL}" stroke="${INK}" stroke-width="2.5">${ride(cur, 4)}</circle>
      ${T(288, 28, "g‘altakdagi tok", { w: 600, size: 14 })}${T(288, 144, "vaqt", { size: 14, f: SOFT })}${T(180, 182, "birdan ham oshmaydi, birdan ham to‘xtamaydi", { size: 14, w: 600 })}`);
  },
  valve: () => {
    const K = "0;.45;.55;1", D = 5;
    return svg(210, "Baza toki kichik kranni ochadi, katta tok oqadi", `<path d="M196 10V200M284 10V200" stroke="${INK}" stroke-width="5"/>
      <rect x="199" y="10" width="82" height="86" fill="#4b8fe0"/><rect x="199" y="112" width="82" height="88" fill="#4b8fe0" opacity="0">${vary("opacity", "0;0;1;1", D, { keys: K })}</rect>
      <g>${flow("M222 14V92M258 14V92", { c: "#fff", v: 0.25 })}</g><g opacity="0">${vary("opacity", "0;0;1;1", D, { keys: K })}${flow("M222 14V198M240 14V198M258 14V198", { c: "#fff", v: 1.6 })}</g>
      <g>${slide("0 0;0 0;72 0;72 0", D, { keys: K })}<rect x="194" y="96" width="92" height="16" rx="3" fill="${GOLD}" stroke="${INK}" stroke-width="2.5"/></g>
      <path d="M12 104H150" stroke="${INK}" stroke-width="20"/><path d="M12 104H150" stroke="${BG}" stroke-width="14"/><g opacity="0">${vary("opacity", "0;0;1;1", D, { keys: "0;.35;.4;1" })}<path d="M12 104H150" stroke="#4b8fe0" stroke-width="14"/>${flow("M16 104H148", { c: "#fff", w: 4, v: 1 })}</g>${arrow(152, 104, 190, 104, { w: 4, s: ACC })}
      ${T(74, 78, "Baza", { w: 700, size: 17 })}${T(74, 138, "kichik tok, 3 mA", { size: 14, f: SOFT })}${T(296, 32, "Kollektor", { a: "start", w: 600, size: 14 })}${T(296, 192, "Emitter", { a: "start", w: 600, size: 14 })}${T(74, 184, "katta tok, 300 mA", { size: 14, w: 600 })}${line("M136 180H196", { w: 2, s: SOFT })}`);
  },
  oneway: () => svg(188, "Diod tokni bir tomonga o‘tkazadi, teskarisiga to‘sadi", `
      ${line("M20 50H300", { w: 5, s: STEEL })}${flow("M20 50H296", { v: 1 })}${g(150, 50, `<circle r="25" fill="${FILL}"/>`)}${diode(150, 50, 0, 1.15)}${dot(316, 40, 26, "#ff5a4a", { o: 0.3 })}${g(316, 48, led({ on: 1 }), { s: 0.7 })}${T(150, 92, "to‘g‘ri: o‘tadi, 0,6 V oladi", { w: 600 })}
      ${line("M20 134H300", { w: 5, s: STEEL })}<g><animateTransform attributeName="transform" type="translate" values="0 0;5 0;0 0" dur="1.2s" repeatCount="indefinite"/><path d="M26 134H112" stroke="${YEL}" stroke-width="5" stroke-dasharray="0.1 17" stroke-linecap="round"/></g>${g(150, 134, `<circle r="25" fill="${FILL}"/>`)}${diode(150, 134, 180, 1.15)}${no(112, 112, 0.8)}${g(316, 132, led(), { s: 0.7 })}${T(150, 178, "teskari: to‘sadi", { w: 600, f: "var(--bad)" })}`),
  kick: () => {
    const half = (x, d) => `${line(`M${x} 30H${x + 96}M${x} 30V46M${x} 106V128M${x + 96} 30V122`, { w: 5, s: STEEL })}${line(`M${x} 128V136M${x + 6} 160L${x + 26} 140`, { w: 5 })}${fan(x, 76, 1.1, d ? 2.4 : 2.4)}`;
    return svg(204, "Diodsiz uchqun chiqadi, diod bilan tok aylanib so‘nadi", `${line("M180 14V160", { w: 1.5, s: LINE })}
      ${half(56, 0)}<g>${vary("opacity", "0;1;.2;1;0;0", 2, { keys: "0;.1;.2;.3;.45;1" })}${burst(58, 142, 0.95)}</g>${T(88, 92, "kuchlanish", { a: "start", size: 13, f: SOFT })}<text x="88" y="114" font-size="19" font-weight="700" fill="var(--bad)" font-family="Barlow Semi,sans-serif">&gt; 100 V</text>
      ${half(226, 1)}${line("M226 44H288V62M288 92V112H226", { w: 4, s: STEEL })}${diode(288, 77, -90, 0.95)}${flow("M226 112H288V44H226", { c: "#1fbf6b", v: 1.1 })}
      ${no(24, 184)}${T(42, 189, "diodsiz: uchqun", { a: "start", w: 600 })}${yes(204, 184)}${T(222, 189, "diod tokni yutadi", { a: "start", w: 600 })}`);
  },
  meters: () => {
    const M = (x, y, t, c) => `${dot(x, y, 19, "#e0a12b", { s: DARK, sw: 4 })}${T(x, y + 7, t, { size: 19, w: 700, f: "#15181b" })}`;
    return svg(206, "Voltmetr parallel, ampermetr ketma-ket ulanadi", `${line("M180 14V162", { w: 1.5, s: LINE })}
      ${line("M34 62V30H112V56M108 104V132H34V104", { w: 5, s: STEEL })}${flow("M34 62V30H112V56M108 104V132H34V104", { v: 0.7 })}${cell(34, 83, "9 V")}${dot(112, 66, 22, "#ff5a4a", { o: 0.3 })}${g(114, 72, led({ on: 1 }), { s: 0.7 })}${line("M112 34C150 34 154 44 154 60M154 98C154 124 146 130 112 130", { w: 3.5, s: RED })}${M(154, 79, "V")}
      ${line("M214 62V30H258M296 30H330V56M324 104V132H214V104", { w: 5, s: STEEL })}${flow("M214 62V30H330V56M324 104V132H214V104", { v: 0.7 })}${cell(214, 83, "9 V")}${dot(329, 66, 22, "#ff5a4a", { o: 0.3 })}${g(331, 72, led({ on: 1 }), { s: 0.7 })}${M(277, 30, "A")}
      ${T(90, 164, "Kuchlanish: yonidan", { w: 600 })}${T(90, 184, "zanjir uzilmaydi", { size: 14, f: SOFT })}${T(272, 164, "Tok: ichidan", { w: 600 })}${T(272, 184, "zanjir uzilib, ulanadi", { size: 14, f: SOFT })}`);
  },
  fuse: () => svg(192, "Tok rejimida batareya multimetr orqali qisqa ulanadi va saqlagich kuyadi", `
      <rect x="150" y="18" width="196" height="136" rx="16" fill="#e0a12b"/><rect x="160" y="28" width="176" height="116" rx="10" fill="${DARK}"/>${T(248, 124, "multimetr, mA rejimi", { size: 13, f: "#cfd4d8" })}
      <path d="M52 52V34H200M298 34H322V108H52V101" fill="none" stroke="${RED}" stroke-width="5" stroke-linejoin="round" transform="translate(0 28)"/>${cell(52, 98, "9 V", 0.86)}
      <g>${vary("opacity", "1;0", 4, { keys: "0;.55", step: 1 })}${flow("M52 80V62H322V136H52V120", { v: 3 })}</g>
      <rect x="196" y="46" width="106" height="32" rx="8" fill="#dfe5e8" opacity=".95"/><rect x="196" y="46" width="16" height="32" rx="5" fill="${STEEL}"/><rect x="286" y="46" width="16" height="32" rx="5" fill="${STEEL}"/>
      <path d="M212 62H286" stroke="#7d868c" stroke-width="4">${vary("stroke", "#7d868c;#ff8a1f;#ff3b1f;#ff3b1f", 4, { keys: "0;.3;.54;1" })}${vary("opacity", "1;0", 4, { keys: "0;.55", step: 1 })}</path><g opacity="0">${vary("opacity", "0;1", 4, { keys: "0;.55", step: 1 })}<path d="M212 62h22l6 5M286 62h-20l-6-5" stroke="#5c6268" stroke-width="4" fill="none"/>${burst(249, 62, 0.62)}</g>
      ${T(249, 102, "saqlagich", { size: 14, w: 600, f: "#fff" })}${T(180, 182, "qarshilik deyarli yo‘q, tok juda katta", { w: 600 })}`),
  ways: () => {
    const M = "#c9cfd3", E = "#8b9399", ar = (a, b, y) => `<g>${vary("opacity", ".35;1;.35", 1.8)}${line(`M${a} ${y}H${b}`, { w: 3, s: ACC })}${head(a, y, "l", ACC, 0.9)}${head(b, y, "r", ACC, 0.9)}</g>`;
    return svg(186, "Shtangensirkul tashqi, ichki va chuqurlik o‘lchamini oladi", `${line("M124 16V140M240 16V140", { w: 1.5, s: LINE })}
      <path d="M14 24H112V40H36V96L18 82V40H14z" fill="${M}" stroke="${E}" stroke-width="1.5"/><path d="M80 40H104V56H92V82L78 96V40z" fill="#e6eaec" stroke="${E}" stroke-width="1.5"/><rect x="37" y="58" width="40" height="34" rx="4" fill="${GOLD}"/>${ar(37, 77, 116)}
      <path d="M140 96H228V80H164V52L150 38V80H140z" fill="${M}" stroke="${E}" stroke-width="1.5"/><path d="M196 80H214V64L206 38V80z" transform="translate(-6 0)" fill="#e6eaec" stroke="${E}" stroke-width="1.5"/><path d="M130 30h16v38h-16zM206 30h22v38h-22z" fill="${GOLD}"/><path d="M146 34h60" stroke="${GOLD}" stroke-width="8" opacity=".35"/>${ar(147, 205, 116)}
      <path d="M252 28H296V44H252z" fill="${M}" stroke="${E}" stroke-width="1.5"/><path d="M296 33H336V39H296z" fill="#e6eaec" stroke="${E}" stroke-width="1.5"/><path d="M256 50V104H346V22H338V50H338V96H296V50z" fill="none"/><path d="M296 46h10v10h30V22h12V102H296z" fill="${GOLD}"/><path d="M296 26h42v20h-32v-0h-10z" fill="${BG}"/><path d="M296 33H337V39H296z" fill="${E}"/>${ar(297, 337, 116)}
      ${T(62, 146, "tashqi", { w: 600 })}${T(62, 164, "gayka, plata", { size: 14, f: SOFT })}${T(182, 146, "ichki", { w: 600 })}${T(182, 164, "teshik", { size: 14, f: SOFT })}${T(300, 146, "chuqurlik", { w: 600 })}${T(300, 164, "o‘yiq", { size: 14, f: SOFT })}`);
  },
  symbols: () => {
    const wire = "M60 92V46H112M150 46H198M262 46H308V84M308 130V168H60V120", D = 6, K = "0;.42;.5;.92;1";
    return svg(214, "Bir xil zanjir: rasm va sxema ko‘rinishida", `<g>${vary("opacity", "1;1;0;0;1", D, { keys: K })}${line("M60 78V46H112M150 46H204M256 46H308V76M302 122V168H60V136", { w: 6, s: STEEL })}${cell(60, 106, "9 V", 0.86)}
        <rect x="108" y="36" width="46" height="22" rx="5" fill="#5c6268"/><path d="M118 38L142 28" stroke="${RED}" stroke-width="8" stroke-linecap="round"/>${res(230, 46, [4, 7, 1], 0.78)}${g(309, 88, led({ on: 1 }), { s: 0.82 })}${T(180, 112, "Rasm", { size: 26, w: 700, head: 1 })}${T(180, 134, "ko‘rinishi", { size: 14, f: SOFT })}</g>
      <g opacity="0">${vary("opacity", "0;0;1;1;0", D, { keys: K })}${line(wire, { w: 3 })}${line("M42 96H78", { w: 3 })}${line("M51 106H69", { w: 6 })}${line("M42 112H78", { w: 3, o: 0 })}${T(34, 92, "+", { size: 20, w: 700 })}${line("M60 106V120", { w: 3 })}${line("M112 46L146 30", { w: 3 })}${dot(112, 46, 4)}${dot(150, 46, 4)}
        <rect x="198" y="36" width="64" height="20" fill="${BG}" stroke="${INK}" stroke-width="3"/>${T(230, 28, "R 470", { size: 14, w: 600 })}${diode(308, 104, 90, 1)}${line("M326 92l12-10M330 102l12-10", { w: 2.5 })}${T(180, 112, "Sxema", { size: 26, w: 700, head: 1, f: ACC })}${T(180, 134, "belgilari", { size: 14, f: SOFT })}</g>
      ${T(180, 204, "ulanish ikkalasida ham bir xil", { size: 14, w: 600 })}`);
  },
  mah: () => svg(196, "1000 mAh: katta tok qisqa, kichik tok uzoq", `${line("M40 14V150H346", { w: 2.5 })}
      <rect x="44" y="22" width="14" height="126" fill="${RED}">${vary("height", "0;126;126", 6, { keys: "0;.2;1" })}${vary("y", "148;22;22", 6, { keys: "0;.2;1" })}</rect>${T(66, 40, "1000 mA, 1 soat", { a: "start", w: 600, size: 14 })}
      <rect x="66" y="112" width="49" height="36" fill="${ORANGE}">${vary("width", "0;0;49;49", 6, { keys: "0;.2;.4;1" })}</rect>${T(124, 104, "100 mA, 10 soat", { a: "start", w: 600, size: 14 })}
      <rect x="122" y="140" width="220" height="8" fill="${GREEN}">${vary("width", "0;0;220;220", 6, { keys: "0;.4;.75;1" })}</rect>${T(342, 132, "10 mA, 100 soat", { a: "end", w: 600, size: 14 })}
      <g transform="translate(26 84) rotate(-90)">${T(0, 0, "tok", { size: 14, f: SOFT })}</g>${T(338, 168, "vaqt", { a: "end", size: 14, f: SOFT })}${T(180, 188, "tok × vaqt har safar 1000 mAh", { w: 600 })}`),
  duty: () => {
    const pulses = [0, 1, 2, 3, 4].map((i) => `M${44 + i * 60} 164V112h7V164`).join("");
    return svg(196, "Doim ishlasa o‘rtacha 120 mA, uxlab ishlasa 8 mA", `${T(44, 20, "Hech uxlamaydi", { a: "start", w: 600 })}<rect x="44" y="30" width="300" height="46" fill="${ACC}" opacity=".3"/>${line("M44 30H344", { w: 4, s: ACC })}${line("M44 76H346", { w: 2 })}${T(344, 20, "o‘rtacha 120 mA", { a: "end", size: 14, w: 600 })}
      ${T(44, 102, "Har 5 daqiqada uyg‘onadi", { a: "start", w: 600 })}<path d="${pulses}" fill="${ACC}" stroke="${ACC}" stroke-width="2"/>${line("M44 164H346", { w: 2 })}${line("M44 159H344", { w: 2.5, s: ORANGE, d: "6 5" })}${T(344, 102, "o‘rtacha 8 mA", { a: "end", size: 14, w: 600, f: ORANGE })}
      <g>${slide("0 0;300 0", 5)}${line("M44 26V80M44 108V168", { w: 2 })}${dot(44, 172, 4)}</g>${T(195, 190, "vaqt", { size: 14, f: SOFT })}`);
  },
  params: () => {
    const D = 6, K = "0;.4;.5;.9;1", w = (a, b) => `${a};${a};${b};${b};${a}`;
    return svg(204, "Plata o‘zgarsa, korpus o‘zi moslashadi", `<rect x="92" y="34" width="176" height="96" rx="8" fill="${ORANGE}">${vary("x", w(92, 72), D, { keys: K })}${vary("width", w(176, 216), D, { keys: K })}</rect><rect x="102" y="44" width="156" height="76" rx="3" fill="${FILL}">${vary("x", w(102, 82), D, { keys: K })}${vary("width", w(156, 196), D, { keys: K })}</rect>
      <rect x="107" y="49" width="146" height="66" rx="2" fill="#0b6844">${vary("x", w(107, 87), D, { keys: K })}${vary("width", w(146, 186), D, { keys: K })}</rect><rect x="140" y="66" width="30" height="30" rx="2" fill="${DARK}"/><rect x="190" y="70" width="34" height="20" rx="2" fill="${STEEL}"/>
      ${line("M92 24H268", { w: 1.8 })}${show(0, 2, D, T(180, 19, "65 mm", { w: 700 }))}${show(1, 2, D, T(180, 19, "75 mm", { w: 700, f: ACC }))}
      ${T(180, 156, "korpus = plata + 2 × tirqish + 2 × devor", { size: 14, w: 600 })}${show(0, 2, D, T(180, 186, "60 + 1 + 4 = 65", { size: 24, w: 700, head: 1 }))}${show(1, 2, D, `${T(180, 186, "70 + 1 + 4 = 75", { size: 24, w: 700, head: 1, f: ACC })}`)}`);
  },
  steps: () => {
    const P = (x, y, z) => [(x - y) * 0.86, (x + y) * 0.5 - z], poly = (pts, f, s = INK) => `<path d="M${pts.map((p) => P(...p).map((v) => v.toFixed(1)).join(" ")).join("L")}z" fill="${f}" stroke="${s}" stroke-width="1.8" stroke-linejoin="round"/>`;
    const W = 44, L = 34, top = (z, f) => poly([[0, 0, z], [W, 0, z], [W, L, z], [0, L, z]], f);
    const solid = (h) => poly([[0, L, 0], [W, L, 0], [W, L, h], [0, L, h]], "#c9650f") + poly([[W, 0, 0], [W, L, 0], [W, L, h], [W, 0, h]], "#a8520a") + top(h, ORANGE);
    const e = 5, open = (h) => [[e, e, h], [W - e, e, h], [W - e, L - e, h], [e, L - e, h]].map((p) => P(...p).join(" ")).join("L");
    let id = 0;
    const hollow = (h) => solid(h) + poly([[e, e, h], [W - e, e, h], [W - e, L - e, h], [e, L - e, h]], "#7d3c06") + `<clipPath id="stp${++id}"><path d="M${open(h)}z"/></clipPath><g clip-path="url(#stp${id})">` + poly([[e, e, h], [W - e, e, h], [W - e, e, 4], [e, e, 4]], "#b85c0c") + poly([[e, e, h], [e, L - e, h], [e, L - e, 4], [e, e, 4]], "#d9700f") + "</g>" + poly([[e, e, h], [W - e, e, h], [W - e, L - e, h], [e, L - e, h]], "none");
    const hole = (h) => hollow(h) + `<ellipse cx="${P(W / 2, L, h / 2)[0]}" cy="${P(W / 2, L, h / 2)[1]}" rx="5" ry="6" fill="${DARK}" transform="rotate(8 ${P(W / 2, L, h / 2)[0]} ${P(W / 2, L, h / 2)[1]})"/>`;
    const it = [["Eskiz", top(0, "#2f78d833")], ["Ko‘tarish", solid(26)], ["O‘yish", hollow(26)], ["Teshik", hole(26)]];
    return svg(164, "CAD qadamlari: eskiz, ko‘tarish, o‘yish, teshik ochish", it.map(([n, b], i) => { const x = 46 + i * 90; return `<rect x="${x - 41}" y="8" width="82" height="118" rx="12" fill="${BG}" stroke="${ACC}" stroke-width="3" stroke-opacity="${i ? 0 : 1}">${vary("stroke-opacity", [0, 1, 2, 3].map((k) => +(k === i)).join(";"), 6, { step: 1 })}</rect>${g(x - 4, 60, b)}${T(x, 148, `${i + 1}. ${n}`, { w: 600, size: 14 })}`; }).join(""));
  },
  gaps: () => svg(216, "Korpus kesimi: tirqish, devor, vint teshigi va qopqoq", `
      <path d="M64 58V160H296V58H276V142H84V58z" fill="${ORANGE}"/><path d="M60 40H300V54H270V66H90V54H60z" fill="#c9650f"/><rect x="100" y="118" width="16" height="24" fill="#c9650f"/><rect x="244" y="118" width="16" height="24" fill="#c9650f"/>
      <rect x="92" y="108" width="176" height="10" rx="1.5" fill="#0b6844"/><rect x="130" y="94" width="34" height="14" fill="${DARK}" stroke="#5d646a"/><rect x="196" y="92" width="30" height="16" rx="2" fill="${STEEL}"/><path d="M104 98v26h8V98zM248 98v26h8V98z" fill="${STEEL}"/><path d="M100 94h16v6h-16zM244 94h16v6h-16z" fill="#8b9399"/>
      ${[[88, 112, 28, 112, "0,5 mm", "tirqish"], [74, 146, 28, 176, "2 mm", "devor"]].map(([x, y, a, b, n]) => `${line(`M${x} ${y}L${a + 8} ${b}`, { w: 2 })}${dot(x, y, 4)}`).join("")}${T(28, 100, "0,5 mm", { w: 700, size: 14 })}${T(30, 192, "2 mm", { w: 700, size: 14 })}${T(30, 208, "devor", { size: 14, f: SOFT })}${T(30, 84, "tirqish", { size: 14, f: SOFT })}
      ${line("M252 112L316 112", { w: 2 })}${dot(252, 112, 4)}${T(328, 100, "3,4 mm", { w: 700, size: 14 })}${T(328, 84, "M3 teshik", { size: 13, f: SOFT })}${line("M273 60L318 34", { w: 2 })}${dot(273, 60, 4)}${T(318, 26, "0,3 mm", { w: 700, size: 14 })}${T(268, 26, "qopqoq", { a: "end", size: 14, f: SOFT })}
      ${T(196, 200, "plastik yoyiladi, joy qoldiring", { w: 600 })}`),
};

export const heroArt = {
  resistors: () => hero(186, `${tr("M-20 46H60L92 78H128M380 46H300L268 78H232M-20 142H70M380 142H290")}${via(60, 46)}${via(300, 46)}${via(70, 142)}${via(290, 142)}
    ${g(108, 66, `<path d="M-74 0h148" stroke="#ccd2d6" stroke-width="5"/>${resistor([2, 2, 1])}`, { s: 1.15, r: -14 })}${g(252, 66, `<path d="M-74 0h148" stroke="#ccd2d6" stroke-width="5"/>${resistor([4, 7, 1])}`, { s: 1.15, r: 12 })}
    ${g(180, 138, `<path d="M-90 0h180" stroke="#ccd2d6" stroke-width="5"/>${resistor([3, 3, 1])}`, { s: 1.45 })}`),
  capacitor: () => hero(196, `${tr("M-20 150H88M380 150H292M140 210V176M160 210V176M-20 60H70L96 86")}${via(70, 60)}${via(60, 150)}${via(312, 150)}
    <ellipse cx="146" cy="166" rx="52" ry="15" fill="#0003"/><path d="M96 46V158a50 15 0 0 0 100 0V46z" fill="#27486e"/><path d="M166 58V171a50 15 0 0 0 30-13V46z" fill="#c8d3de"/><path d="M176 74v10M176 100v10M176 126v10" transform="translate(5 0)" stroke="#27486e" stroke-width="5"/><ellipse cx="146" cy="46" rx="50" ry="16" fill="#dfe5ea"/><path d="M126 46h40M146 38v16" stroke="#8d979f" stroke-width="2.5"/><text x="128" y="112" text-anchor="middle" fill="#fff" font-size="17" font-weight="700" font-family="Barlow Semi,sans-serif">1000</text><text x="128" y="130" text-anchor="middle" fill="#fff" font-size="14" font-weight="600">µF</text>
    <circle cx="272" cy="78" r="66" fill="#ff5a4a" opacity=".45">${vary("opacity", ".5;.5;.05;.5", 5, { keys: "0;.3;.9;1" })}</circle><g transform="translate(272 100) scale(1.5)"><g>${led({ on: 0 })}</g><g>${vary("opacity", "1;1;0;1", 5, { keys: "0;.3;.9;1" })}${led({ on: 1 })}</g></g>`),
  transistor: () => hero(196, `${tr("M-20 92H70M380 40H300L262 78M108 210V150M126 210V150M144 210V150M380 150H296")}${via(40, 92)}${via(312, 40)}${via(312, 150)}
    <path d="M104 118V186M126 118V196M148 118V186" stroke="#ccd2d6" stroke-width="7" stroke-linecap="round"/><path d="M78 122V66a48 48 0 0 1 96 0V122z" fill="#1d2023"/><path d="M78 122V80h96v42z" fill="#2a2f33"/><text x="126" y="108" text-anchor="middle" fill="#d9dee1" font-size="17" font-weight="600">2N2222</text>
    <circle cx="268" cy="98" r="66" fill="#8b9399"/><circle cx="268" cy="98" r="57" fill="#15181b"/><g transform="translate(268 98)"><g>${spin(1.6)}${[0, 72, 144, 216, 288].map((r) => `<path transform="rotate(${r})" d="M0 0C-20 -14 -20 -42 2 -50C20 -44 14 -16 0 0z" fill="${ORANGE}"/>`).join("")}</g><circle r="9" fill="#ccd2d6"/></g>`),
  meter: () => hero(196, `${tr("M-20 40H40M380 150H320")}${via(40, 40)}${via(320, 150)}<path d="M150 176C150 214 60 206 56 150S70 80 40 60" fill="none" stroke="#15181b" stroke-width="7"/><path d="M212 176C212 214 306 206 304 150S290 80 322 52" fill="none" stroke="#cf2a2a" stroke-width="7"/><path d="M40 60L26 34M322 52L338 26" stroke="#ccd2d6" stroke-width="5" stroke-linecap="round"/><path d="M44 70L32 46" stroke="#15181b" stroke-width="13" stroke-linecap="round"/><path d="M317 62L330 38" stroke="#cf2a2a" stroke-width="13" stroke-linecap="round"/>
    <rect x="112" y="2" width="136" height="188" rx="20" fill="#e0a12b"/><rect x="122" y="12" width="116" height="168" rx="13" fill="#1d2023"/><rect x="132" y="22" width="96" height="46" rx="6" fill="#cfe0c8"/><text x="220" y="56" text-anchor="end" font-size="29" font-weight="600" font-family="JetBrains Mono,monospace" fill="#15181b">9.00</text><circle cx="180" cy="116" r="33" fill="#4a5056"/><circle cx="180" cy="116" r="28" fill="#5c6268"/><path d="M180 116L160 97" stroke="#fff" stroke-width="7" stroke-linecap="round"/><g fill="#fff" font-size="14" font-weight="700" text-anchor="middle"><text x="140" y="98">V</text><text x="180" y="80">mA</text><text x="221" y="98">Ω</text></g><circle cx="150" cy="166" r="8" fill="#0b0c0d" stroke="#8b9399" stroke-width="2"/><circle cx="212" cy="166" r="8" fill="#0b0c0d" stroke="#cf2a2a" stroke-width="2"/>`),
  battery: () => hero(190, `${tr("M174 66H230M174 124H230M380 95H330M-20 40H20")}${via(20, 40)}${via(346, 95)}<rect x="26" y="30" width="136" height="130" rx="16" fill="#1d2023" stroke="#4a5056" stroke-width="2"/><rect x="162" y="66" width="13" height="58" rx="4" fill="#ccd2d6"/><g>${[0, 1, 2, 3].map((i) => `<rect x="${38 + i * 29}" y="42" width="25" height="106" rx="5" fill="${["#cf2a2a", "#ee7d18", "#dcb44e", "#1f9a52"][i]}">${i ? vary("opacity", ["1;1;1;0;1", "1;1;0;0;1", "1;0;0;0;1"][i - 1], 7, { step: 1 }) : ""}</rect>`).join("")}</g>
    <g transform="translate(276 98) scale(1.3)">${chip(66, "", 6)}</g><path d="M256 98q8 8 16 0M282 98q8 8 16 0" stroke="#a4abb0" stroke-width="4" fill="none" stroke-linecap="round"/><g font-family="Barlow Semi,sans-serif" font-weight="700" fill="#ffe45c"><text x="306" y="40" font-size="26">z${vary("opacity", ".2;1;.2", 2.4)}</text><text x="324" y="22" font-size="34">z${vary("opacity", ".2;1;.2", 2.4, { at: 0.5 })}</text></g>`),
  cad: () => {
    const P = (x, y, z) => [180 + (x - y) * 0.866, 92 + (x + y) * 0.5 - z], poly = (p, f, o = 1) => `<path d="M${p.map((q) => P(...q).map((v) => v.toFixed(1)).join(" ")).join("L")}z" fill="${f}" stroke="#15181b" stroke-width="2" stroke-linejoin="round" opacity="${o}"/>`;
    const W = 150, L = 100, H = 38, e = 9, x0 = -W / 2, y0 = -L / 2, B = (x, y, z) => [x0 + x, y0 + y, z];
    return hero(204, `<g fill="none" stroke="#ffffff2e" stroke-width="1.5">${Array.from({ length: 13 }, (_, i) => `<path d="M${i * 30} 0V204M0 ${i * 30}H360"/>`).join("")}</g>
      <g transform="translate(0 32)">${poly([B(0, L, 0), B(W, L, 0), B(W, L, H), B(0, L, H)], "#c9650f")}${poly([B(W, 0, 0), B(W, L, 0), B(W, L, H), B(W, 0, H)], "#a8520a")}${poly([B(0, 0, H), B(W, 0, H), B(W, L, H), B(0, L, H)], ORANGE)}${poly([B(e, e, H), B(W - e, e, H), B(W - e, L - e, H), B(e, L - e, H)], "#6b3305")}<clipPath id="hcad"><path d="M${[B(e, e, H), B(W - e, e, H), B(W - e, L - e, H), B(e, L - e, H)].map((q) => P(...q).join(" ")).join("L")}z"/></clipPath><g clip-path="url(#hcad)">${poly([B(e, e, H), B(W - e, e, H), B(W - e, e, 6), B(e, e, 6)], "#b85c0c")}${poly([B(e, e, H), B(e, L - e, H), B(e, L - e, 6), B(e, e, 6)], "#d9700f")}</g>${poly([B(e, e, H), B(W - e, e, H), B(W - e, L - e, H), B(e, L - e, H)], "none")}
      <g>${slide("0 0;0 40;0 40;0 0", 5, { keys: "0;.35;.75;1" })}${poly([B(13, 13, 92), B(W - 13, 13, 92), B(W - 13, L - 13, 92), B(13, L - 13, 92)], "#1c8b5f")}${poly([B(40, 30, 94), B(78, 30, 94), B(78, 62, 94), B(40, 62, 94)], "#15181b")}${poly([B(98, 40, 94), B(124, 40, 94), B(124, 60, 94), B(98, 60, 94)], "#ccd2d6")}</g></g>`);
  },
};
