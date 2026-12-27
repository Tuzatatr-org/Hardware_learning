// Chizmalar: detallar va platalar. Hammasi SVG matni qaytaradi.

// Rezistor rang kodi: indeks = raqam. Reytingdagi o'rinlar ham shu ranglar bilan belgilanadi.
export const CODE = ["#1c1c1c", "#7b4422", "#cf2a2a", "#ee7d18", "#f4cb20", "#1f9a52", "#2163c9", "#7c40b2", "#8c9197", "#fafaf8"];
export const CODE_NAMES = ["qora", "jigarrang", "qizil", "to‘q sariq", "sariq", "yashil", "ko‘k", "binafsha", "kulrang", "oq"];
const GOLD = "#c89d38";

let uid = 0;
const nid = (p) => `${p}${++uid}`;

// Rezistor markazi (0,0), kengligi 84. bands: rang kodi raqamlari.
export function resistor(bands, tolerance = true) {
  const id = nid("r");
  const xs = [-25, -13, -1];
  const marks = bands.map((b, i) => `<rect x="${bands.length === 1 ? -4 : xs[i]}" y="-16" width="7" height="32" fill="${CODE[b]}"/>`).join("");
  return `<g><clipPath id="${id}"><path d="M-42-9c0-4 3-6 7-6h12c4 0 5 3 9 3h28c4 0 5-3 9-3h12c4 0 7 2 7 6V9c0 4-3 6-7 6H23c-4 0-5-3-9-3h-28c-4 0-5 3-9 3h-12c-4 0-7-2-7-6z"/></clipPath>
  <g clip-path="url(#${id})"><rect x="-42" y="-16" width="84" height="32" fill="#e7cf9d"/><rect x="-42" y="4" width="84" height="12" fill="#cdb079"/><rect x="-42" y="-12" width="84" height="4" fill="#f6e8c8"/>${marks}${tolerance ? `<rect x="22" y="-16" width="6" height="32" fill="${GOLD}"/>` : ""}</g></g>`;
}

// Kichik rezistor belgisi: o'rin raqamini rang bilan ko'rsatadi.
export function rankMark(n) {
  const digits = String(n).split("").map(Number);
  const x0 = digits.length === 1 ? 10.5 : 7;
  return `<svg width="24" height="16" viewBox="0 0 24 16" aria-hidden="true"><path d="M0 8h24" stroke="#9aa0a5" stroke-width="2"/><rect x="3" y="2" width="18" height="12" rx="4" fill="#e7cf9d"/><path d="M3 10.500h18v0a3.500 3.500 0 0 1-3.500 3.500h-11A3.500 3.500 0 0 1 3 10.500z" fill="#cdb079"/>${digits.map((d, i) => `<rect x="${x0 + i * 6}" y="2" width="3.500" height="12" fill="${CODE[d]}"/>`).join("")}</svg>`;
}

// LED: gumbaz markazi tepada, oyoqlari pastda. Oyoq uchlari (-9,58) va (9,46).
export function led({ on = 0, burnt = false, color = "#ff3b2f", dim = "#8f2f2b" } = {}) {
  const fill = burnt ? "#3a3330" : on > 0.02 ? color : dim;
  return `<g><path d="M-9 8V58M9 8V46" stroke="#b9bfc4" stroke-width="3.500" stroke-linecap="round"/>
  <path d="M-17 4v-20a17 17 0 0 1 34 0V4z" fill="${fill}"/>
  <path d="M-10 4v-10l6-5v15zM3 4v-17h9V4z" fill="#0003"/>
  <path d="M-11-15a11 11 0 0 1 7-9" stroke="#fff9" stroke-width="3" fill="none" stroke-linecap="round"/>
  ${burnt ? '<path d="M-6-20l5 7-6 5 7 8" stroke="#0b0b0b" stroke-width="2.500" fill="none"/>' : ""}
  <rect x="-20" y="2" width="40" height="7" rx="2.500" fill="${fill}"/><rect x="-20" y="6" width="40" height="3" rx="1.500" fill="#0003"/></g>`;
}

export function chip(size = 64, label = "", pins = 7) {
  const h = size / 2, step = (size - 14) / (pins - 1);
  let p = "";
  for (let i = 0; i < pins; i++) {
    const o = -h + 7 + i * step;
    p += `<rect x="${o - 1.8}" y="${-h - 8}" width="3.600" height="10"/><rect x="${o - 1.8}" y="${h - 2}" width="3.600" height="10"/><rect x="${-h - 8}" y="${o - 1.8}" width="10" height="3.600"/><rect x="${h - 2}" y="${o - 1.8}" width="10" height="3.600"/>`;
  }
  return `<g><g fill="#ccd2d6">${p}</g><rect x="${-h}" y="${-h}" width="${size}" height="${size}" rx="4" fill="#1d2023"/><path d="M${-h + 3} ${-h + 3}h${size - 6}" stroke="#4a5056" stroke-width="2"/><circle cx="${-h + 10}" cy="${h - 10}" r="3" fill="#4a5056"/>${label ? `<text y="5" text-anchor="middle" fill="#d9dee1" font-size="13" font-weight="600" font-family="Barlow,sans-serif">${label}</text>` : ""}</g>`;
}

const pad = (x, y, r = 5) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#dcb44e"/><circle cx="${x}" cy="${y}" r="${r * 0.42}" fill="#0005"/>`;
const wires = (d, w = 3) => `<path d="${d}" stroke="var(--trace)" stroke-width="${w}" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`;

// 7 qatorli nuqtali ekran uchun belgilar
const GLYPH = [
  "...##...........##...",
  "..##.......##....##..",
  ".##.......##......##.",
  "##.......##........##",
  ".##.....##........##.",
  "..##...##........##..",
  "...##...........##...",
];

export const boardArt = {
  hardware: () => `<svg class="art" viewBox="0 0 170 128" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    ${wires("M-4 34H28M112 34H134L146 46V84M-4 96H30L44 82H70M100 82H118L130 94H176M60 -4V10L74 24")}
    ${pad(28, 34)}${pad(112, 34)}${pad(70, 82)}${pad(100, 82)}${pad(146, 84)}
    <g transform="translate(70 34)"><path d="M-42 0h84" stroke="#ccd2d6" stroke-width="4"/>${resistor([4, 7, 1])}</g>
    <g transform="translate(85 82)"><ellipse cx="0" cy="17" rx="19" ry="6" fill="#0003"/><path d="M-19-18v34a19 6 0 0 0 38 0v-34z" fill="#27486e"/><path d="M9-13v34a19 6 0 0 0 10-5v-34z" fill="#c8d3de"/><ellipse cx="0" cy="-18" rx="19" ry="7" fill="#dfe5ea"/><path d="M-8-18h16M0-21v6" stroke="#8d979f" stroke-width="1.500"/></g>
    <g transform="translate(146 70) scale(.62)"><circle r="44" cy="-12" fill="#ff5a4a" opacity=".28"/>${led({ on: 1 })}</g></svg>`,
  firmware: () => `<svg class="art" viewBox="0 0 170 128" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    ${wires("M-4 18H40L62 40M-4 32H34L62 56M-4 48H26L46 68H62M-4 78H62M-4 92H40L58 82M176 26H138L124 40M176 42H146L132 56M176 74H124M176 90H140L128 80M176 104H132L112 88M78 -4V32M94 -4V32M108 -4V30M82 132V94M98 132V94")}
    ${pad(18, 18, 4)}${pad(12, 32, 4)}${pad(20, 48, 4)}${pad(14, 78, 4)}${pad(22, 92, 4)}${pad(156, 26, 4)}${pad(150, 42, 4)}${pad(158, 74, 4)}${pad(152, 90, 4)}${pad(150, 104, 4)}
    <g transform="translate(93 63)">${chip(62, "", 7)}<path d="M-14-3h28M-14 5h18" stroke="#7d868c" stroke-width="3" stroke-linecap="round"/></g></svg>`,
  dasturlash: () => {
    let d = "";
    GLYPH.forEach((row, y) => [...row].forEach((c, x) => {
      d += `<circle cx="${21 + x * 6.400}" cy="${32 + y * 8}" r="2.500" fill="${c === "#" ? "#ffe45c" : "#ffffff1f"}"/>`;
    }));
    return `<svg class="art" viewBox="0 0 170 128" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      ${wires("M-4 100H30L44 88M176 100H140L126 88M85 88V132M30 -4V14M140 -4V14")}
      <rect x="10" y="18" width="150" height="76" rx="7" fill="#15111c"/><path d="M14 20.500h142" stroke="#5b5268" stroke-width="2" stroke-linecap="round"/>${d}${pad(30, 104, 4)}${pad(140, 104, 4)}</svg>`;
  },
  media: () => `<svg class="art" viewBox="0 0 170 128" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    ${wires("M-4 30H26L40 44M-4 90H24L44 74M176 24H148L134 38M176 96H150L132 80")}
    ${pad(20, 30, 4)}${pad(16, 90, 4)}${pad(154, 24, 4)}${pad(156, 96, 4)}
    <rect x="42" y="16" width="92" height="92" rx="16" fill="#191b1e"/><path d="M56 18.500h64" stroke="#5c6268" stroke-width="2" stroke-linecap="round"/>
    <circle cx="88" cy="62" r="37" fill="#2c3034"/><circle cx="88" cy="62" r="31" fill="#0b0d0f"/><circle cx="88" cy="62" r="22" fill="#1b3a5c"/><circle cx="88" cy="62" r="12" fill="#0a1522"/><path d="M71 53a20 20 0 0 1 14-11" stroke="#bfe0ff" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="97" cy="72" r="3.500" fill="#7fb0e6"/>
    <circle cx="124" cy="27" r="4.500" fill="#ff5148"/><g fill="#5c6268"><circle cx="53" cy="98" r="1.800"/><circle cx="59" cy="98" r="1.800"/><circle cx="65" cy="98" r="1.800"/></g></svg>`,
};

// Uchta plata (taxminiy ko'rinish, 112x72)
export const devBoard = {
  uno: `<svg viewBox="0 0 112 72" aria-hidden="true"><path d="M8 6h88l8 8v44l-6 6H8a4 4 0 0 1-4-4V10a4 4 0 0 1 4-4z" fill="#0f7f8a"/><rect x="0" y="13" width="22" height="17" rx="1.500" fill="#c4cace"/><rect x="2" y="47" width="18" height="13" rx="2" fill="#1d2023"/><rect x="30" y="9" width="66" height="6" fill="#1d2023"/><rect x="42" y="56" width="56" height="6" fill="#1d2023"/><rect x="42" y="38" width="54" height="11" rx="1.500" fill="#1d2023"/><circle cx="46" cy="43.500" r="1.600" fill="#5c6268"/><rect x="31" y="22" width="11" height="11" rx="1" fill="#1d2023"/><circle cx="52" cy="23" r="2.200" fill="#ffe45c"/><circle cx="30" cy="42" r="4" fill="#dde2e5"/><circle cx="12" cy="38" r="2.200" fill="#fff"/><circle cx="101" cy="26" r="2.200" fill="#fff"/><circle cx="101" cy="46" r="2.200" fill="#fff"/></svg>`,
  esp32: `<svg viewBox="0 0 112 72" aria-hidden="true"><rect x="4" y="12" width="104" height="48" rx="3" fill="#202327"/><rect x="60" y="17" width="46" height="38" rx="2" fill="#c7cdd1"/><path d="M62 19h42" stroke="#eef1f2" stroke-width="2"/><path d="M93 22v6h-5v5h5v5h-5v5h5v7" stroke="#dcb44e" stroke-width="2" fill="none"/><rect x="0" y="28" width="13" height="16" rx="2" fill="#aab1b6"/><rect x="26" y="26" width="11" height="11" rx="1" fill="#0b0c0d" stroke="#4a5056"/><rect x="18" y="17" width="6" height="6" fill="#dde2e5"/><rect x="18" y="49" width="6" height="6" fill="#dde2e5"/><circle cx="46" cy="24" r="2.200" fill="#ff5148"/><g fill="#dcb44e">${Array.from({ length: 11 }, (_, i) => `<circle cx="${16 + i * 9}" cy="14.500" r="1.700"/><circle cx="${16 + i * 9}" cy="57.500" r="1.700"/>`).join("")}</g></svg>`,
  stm32: `<svg viewBox="0 0 112 72" aria-hidden="true"><rect x="4" y="16" width="104" height="40" rx="2" fill="#1b57b5"/><rect x="0" y="28" width="12" height="16" rx="2" fill="#c4cace"/><g transform="translate(58 36) rotate(45) scale(.42)">${chip(48, "", 7)}</g><rect x="78" y="22" width="16" height="7" rx="3" fill="#dde2e5"/><rect x="24" y="21" width="12" height="4" rx="1" fill="#f4cb20"/><rect x="24" y="27" width="12" height="4" rx="1" fill="#f4cb20"/><circle cx="86" cy="42" r="3.500" fill="#dde2e5"/><g fill="#dcb44e">${Array.from({ length: 11 }, (_, i) => `<circle cx="${14 + i * 8.600}" cy="18.500" r="1.700"/><circle cx="${14 + i * 8.600}" cy="53.500" r="1.700"/>`).join("")}</g><g fill="#dcb44e"><circle cx="103" cy="28" r="1.700"/><circle cx="103" cy="34" r="1.700"/><circle cx="103" cy="40" r="1.700"/><circle cx="103" cy="46" r="1.700"/></g></svg>`,
};

// Robot: markazi (0,0), yuqoriga qarab turadi, o'lchami taxminan 40x40
export const robot = `<g><rect x="-20" y="-13" width="7" height="26" rx="3" fill="#15181b"/><rect x="13" y="-13" width="7" height="26" rx="3" fill="#15181b"/><rect x="-14" y="-17" width="28" height="34" rx="8" fill="#ffe45c"/><path d="M-14 8h28v1a8 8 0 0 1-8 8H-6a8 8 0 0 1-8-8z" fill="#d9b92e"/><circle cx="-6" cy="-8" r="4.200" fill="#15181b"/><circle cx="6" cy="-8" r="4.200" fill="#15181b"/><circle cx="-5" cy="-9.300" r="1.400" fill="#fff"/><circle cx="7" cy="-9.300" r="1.400" fill="#fff"/><path d="M0-17v-6" stroke="#15181b" stroke-width="2.500"/><circle cy="-24" r="2.800" fill="#cf2a2a"/></g>`;

// Odam: ko'zlari orasidagi nuqta (0,0). O'ngga qaragan, qo'lida plata.
export const person = `<g><path d="M-62 150c0-52 20-74 50-78h30c30 5 48 26 52 78z" fill="#d6454f"/><path d="M-62 150c0-52 20-74 50-78h6c-26 10-34 38-32 78z" fill="#a82f39"/><path d="M-14 44h30v28c-4 12-26 12-30 0z" fill="#c98f6a"/><path d="M-27-12c0-26 14-38 31-38s30 12 30 34v22c0 24-13 44-30 44S-27 30-27 8z" fill="#e3ae86"/><path d="M-27-12c0-26 14-38 31-38 5 0 9 1 13 3-22 2-30 16-30 37v26c0 16 4 28 11 34C-16 44-27 26-27 8z" fill="#cf9670"/><path d="M-31 4c-7-38 6-62 36-62 24 0 34 12 32 30-16 3-36-2-46-12-4 14-10 20-14 24-1 8-2 14-8 20z" fill="#2a201c"/><circle cx="7" cy="0" r="3.600" fill="#1d1613"/><circle cx="25" cy="0" r="3.600" fill="#1d1613"/><path d="M1-9c4-3 8-3 11-1M20-10c3-2 7-2 10 1" stroke="#2a201c" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M18 4l5 12-6 2" stroke="#b67a57" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M6 28c6 5 13 4 17-1" stroke="#8d4a35" stroke-width="3.500" fill="none" stroke-linecap="round"/><path d="M22 128l44-22" stroke="#d6454f" stroke-width="26" stroke-linecap="round"/><g transform="translate(88 92) rotate(-12)"><rect x="-22" y="-16" width="46" height="32" rx="3" fill="#0b6844"/><rect x="-8" y="-9" width="18" height="18" rx="2" fill="#1d2023"/><g fill="#dcb44e"><circle cx="-17" cy="-11" r="2"/><circle cx="-17" cy="-3" r="2"/><circle cx="-17" cy="5" r="2"/><circle cx="19" cy="-9" r="2"/><circle cx="19" cy="8" r="2"/></g></g><circle cx="70" cy="104" r="11" fill="#e3ae86"/></g>`;
