// Multimetr (kuchlanish, tok, qarshilik) va shtangensirkul bilan o'lchash.
import { sim } from "./kit.js";
import { led, resistor } from "../art.js";
import { num } from "../ui.js";
import { T, box, line, flow, g, dot, battery, clamp, INK, SOFT, STEEL, DARK, YEL, GOLD, RED, PINK } from "../draw.js";

const MODES = { V: ["V", -52], A: ["mA", 0], R: ["Ω", 52] };
const MM = 9, X0 = 34, PART = 12.4;
const glows = (s) => s.power && !s.burnt && !(s.at === "ser" && (s.dial !== "A" || s.fuse));
const reading = (s) => {
  if (s.dial === "V") return s.at === "bat" ? "9.00" : s.at === "res" ? (glows(s) ? "7.00" : "0.00") : s.power && !s.burnt ? "7.40" : "0.00";
  if (s.dial === "A") return s.fuse ? "0.00" : s.at === "ser" && s.power && !s.burnt ? "14.9" : "0.00";
  return s.at === "res" ? (s.power ? "Err" : "470") : s.at === "bat" ? "Err" : "OL";
};
const PROBES = { bat: [[176, 70], [176, 150]], res: [[243, 40], [309, 40]], ser: [[270, 182], [236, 182]] };
const LEADS = {
  bat: ["M96 192C130 214 146 160 146 120S150 70 174 70", "M46 192C60 224 130 214 146 176S160 150 174 150"],
  res: ["M96 192C140 214 148 120 150 80S196 4 243 38", "M46 192C70 232 156 220 154 130S240 -26 309 38"],
  ser: ["M96 192C120 214 230 226 268 184", "M46 192C60 226 190 216 234 184"],
};
// Noto'g'ri ulanish oqibati
const hurt = (s, api) => {
  if (s.tool !== "dmm" || s.dial !== "A" || s.fuse || s.burnt) return;
  if (s.at === "bat") { s.fuse = true; s.bang = 1.4; s.blew = true; }
  if (s.at === "res" && s.power) { s.burnt = true; s.bang = 1.2; }
};

function meter(s) {
  const [unit, a] = MODES[s.dial];
  return `<rect x="16" y="8" width="106" height="194" rx="15" fill="#e0a12b"/><rect x="24" y="16" width="90" height="178" rx="10" fill="${DARK}"/>
    <rect x="32" y="24" width="74" height="38" rx="5" fill="#cfe0c8"/>${T(98, 51, reading(s), { a: "end", size: 22, w: 600, mono: 1, f: "#15181b" })}
    ${Object.entries(MODES).map(([k, [name, r]]) => { const p = (r * Math.PI) / 180, x = 69 + 43 * Math.sin(p), y = 124 - 43 * Math.cos(p); return `<g data-k="dial-${k}" style="cursor:pointer"><circle cx="${x}" cy="${y}" r="15" fill="${k === s.dial ? YEL : "#3b4147"}"/>${T(x, y + 5, name, { size: 14, w: 700, f: k === s.dial ? "#15181b" : "#fff" })}</g>`; }).join("")}
    ${g(69, 124, `<circle r="23" fill="#4a5056"/><circle r="19" fill="#5c6268"/><path d="M0 -18V6" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`, { r: a })}
    ${dot(46, 184, 8, "#0b0c0d", { s: "#8b9399" })}${dot(96, 184, 8, "#0b0c0d", { s: RED })}${T(46, 169, "COM", { size: 11, w: 600, f: "#cfd4d8" })}${T(96, 169, s.dial === "A" ? "mA" : "V Ω", { size: 11, w: 600, f: "#cfd4d8" })}`;
}
function circuit(s) {
  const on = glows(s), cut = s.at === "ser", [r, b] = PROBES[s.at], [lr, lb] = LEADS[s.at];
  const loop = "M176 70V40H330V92M322 138V182H176V150";
  return `${line(cut ? "M176 70V40H196M222 40H330V90M322 138V182H272M234 182H176V150" : "M176 70V40H196M222 40H330V90M322 138V182H176V150", { w: 5, s: STEEL })}
    ${line(s.power ? "M196 40H222" : "M196 40L218 24", { w: 5 })}${dot(196, 40, 4.5)}${dot(222, 40, 4.5)}
    ${on ? flow(loop, { t: s.t, v: 0.9 }) : ""}
    <g transform="translate(176 110) rotate(-90) scale(.98)">${battery("9 V")}</g>
    ${g(276, 40, resistor([4, 7, 1]), { s: 0.7 })}${T(276, 70, "470 Ω", { size: 14, w: 600 })}
    ${on ? dot(330, 96, 34, "#ff5a4a", { o: 0.3 }) : ""}${g(331, 104, led({ on: on ? 1 : 0, burnt: s.burnt }), { s: 0.82 })}
    ${line(lb, { w: 5, s: "#4a5056" })}${line(lr, { w: 5, s: RED })}${dot(...b, 5.5, "#4a5056", { s: "#fff" })}${dot(...r, 5.5, RED, { s: "#fff" })}
    ${s.bang > 0 ? g(s.fuse ? 69 : 330, s.fuse ? 150 : 96, `${Array.from({ length: 8 }, (_, i) => `<path transform="rotate(${i * 45 + Math.round(s.t * 18) * 22})" d="M0 -8L5 -${24 + (i % 2) * 12}L-5 -20z" fill="${YEL}"/>`).join("")}<circle r="9" fill="#fff"/>`) : ""}`;
}
function caliper(s) {
  const x = X0 + s.jaw * MM, shut = s.jaw <= PART + 0.02, hint = s.tries > 0 && shut;
  let main = "", ver = "";
  for (let i = 0; i <= 34; i++) main += `<path d="M${X0 + i * MM} 74v-${i % 10 ? (i % 5 ? 9 : 14) : 19}" stroke="#15181b" stroke-width="1.5"/>${i % 10 ? "" : T(X0 + i * MM + (i ? 0 : 1), 51, i, { size: 14, w: 700, f: "#15181b" })}`;
  for (let i = 0; i <= 10; i++) { const hit = hint && i === Math.round((s.jaw % 1) * 10); ver += `<path d="M${(x + i * MM * 0.9).toFixed(2)} 75v${i % 5 ? 11 : 16}" stroke="${hit ? RED : "#15181b"}" stroke-width="${hit ? 3 : 1.5}"/>${i % 5 ? "" : T(x + i * MM * 0.9 + (i ? 0 : 5), 105, i, { size: 13, w: 600, f: "#15181b" })}`; }
  return `<path d="M${X0 - 26} 34H356V74H${X0}V176L${X0 - 26} 152z" fill="#c9cfd3"/>${main}
    ${g(X0 + (PART * MM) / 2, 146, `<rect x="${(-PART * MM) / 2}" y="-26" width="${PART * MM}" height="52" rx="5" fill="#8a6b2f"/><rect x="${(-PART * MM) / 2}" y="-26" width="${PART * MM}" height="16" rx="5" fill="${GOLD}"/><path d="M${(-PART * MM) / 2 + 30} -26V26M${(PART * MM) / 2 - 30} -26V26" stroke="#0003" stroke-width="3"/>${T(0, 14, "gayka", { size: 14, w: 600, f: "#fff" })}`)}
    <g data-k="jaw" style="cursor:ew-resize"><path d="M${x} 75H${x + 106}V112H${x + 26}V152L${x} 176z" fill="#e6eaec" stroke="#8b9399" stroke-width="1.5"/>${ver}<rect x="${x + 62}" y="112" width="34" height="13" rx="4" fill="#8b9399"/><path d="M${x + 70} 114v9M${x + 77} 114v9M${x + 84} 114v9" stroke="#5c6268" stroke-width="2"/></g>
    ${shut ? "" : `${T(x + 62, 158, "suring", { size: 14, f: SOFT })}${line(`M${x + 82} 172H${x + 44}`, { w: 3, s: SOFT })}<path d="M0 0l10-6v12z" transform="translate(${x + 36} 172)" fill="${SOFT}"/>`}`;
}

export default sim({
  label: "Multimetr, LED zanjiri va shtangensirkul", view: [360, 210],
  state: () => ({ tool: "dmm", dial: "V", at: "res", power: true, fuse: false, burnt: false, bang: 0, jaw: 24, tries: 0, pick: null }),
  controls: [
    { id: "tool", options: [["dmm", "Multimetr"], ["cal", "Shtangensirkul"]] },
    { id: "dial", options: [["V", "Kuchlanish, V"], ["A", "Tok, mA"], ["R", "Qarshilik, Ω"]], show: (s) => s.tool === "dmm" && !s.fuse && !s.burnt, on: hurt },
    { id: "at", label: "Shuplar qayerda", options: [["bat", "Batareya"], ["res", "Rezistor"], ["ser", "Zanjir orasi"]], show: (s) => s.tool === "dmm" && !s.fuse && !s.burnt, on: hurt },
    { id: "power", toggle: "Zanjir kaliti", show: (s) => s.tool === "dmm" && !s.fuse && !s.burnt, on: hurt },
    { btn: (s) => (s.fuse ? "Saqlagichni almashtirish" : "Yangi LED qo‘yish"), main: 1, show: (s) => s.tool === "dmm" && (s.fuse || s.burnt), on: (s) => { s.fuse = s.burnt = false; s.dial = "V"; } },
    { show: (s) => s.tool === "cal", pool: (s) => ["10,4", "12,0", "12,4", "14,2"].map((v) => [v, `${v} mm`, s.jaw > PART + 0.02 ? "off" : s.pick === v ? (v === "12,4" ? "ok" : "bad") : "quiet"]), pick: (s, k) => { s.pick = k; if (k !== "12,4") s.tries++; } },
  ],
  live: (s) => s.tool === "dmm",
  tick: (s, dt) => { s.bang = Math.max(0, s.bang - dt); },
  draw: (s) => (s.tool === "dmm" ? meter(s) + circuit(s) : caliper(s)),
  grab: (s, p, k) => (s.tool === "cal" ? "jaw" : k?.startsWith("dial-") && !s.fuse && !s.burnt ? k : null),
  drag(s, k, p, phase, api) {
    if (k !== "jaw") { if (phase === "down") { s.dial = k.slice(5); hurt(s); } return; }
    if (phase === "down") s.from = p.x - s.jaw * MM;
    s.jaw = clamp((p.x - s.from) / MM, PART, 25);
    if (s.jaw < PART + 0.35) s.jaw = PART;
  },
  touch: "pan-y",
  say(s) {
    if (s.tool === "cal") {
      if (s.jaw > PART + 0.02) return "Pastki qismni chapga suring, jag‘lar gaykani siqsin.";
      if (s.pick === "12,4") return "<b>To‘g‘ri.</b> 0 chizig‘i 12 dan o‘tgan, pastki to‘rtinchi chiziq esa yuqoridagi chiziqqa mos: 12,4\u00a0mm.";
      return s.tries ? "Pastki 0 qaysi butun mm dan o‘tganini ko‘ring. Keyin yuqoridagi chiziqqa aynan mos tushgan pastki chiziqni toping, u qizil." : "Pastki shkaladagi 0 butun mm ni, mos tushgan chiziq esa o‘ndan birini beradi. O‘lcham necha?";
    }
    if (s.fuse) return "<b>Saqlagich kuydi.</b> Tok rejimida multimetr oddiy simdek: batareya qisqa ulandi.";
    if (s.burnt) return "<b>LED kuydi.</b> Tok rezistorni chetlab, multimetr orqali o‘tdi.";
    if (s.dial === "V") return s.at === "ser" ? "Voltmetr deyarli tok o‘tkazmaydi, shuning uchun LED o‘chdi." : s.at === "bat" ? "Batareyaning ikki uchi orasida 9 V bor." : glows(s) ? "Rezistor 7 V ni o‘ziga olyapti, qolgani LEDda." : "Tok yo‘q, demak rezistorda kuchlanish ham yo‘q.";
    if (s.dial === "A") return s.at === "ser" ? (s.power ? "Tok multimetr orqali o‘tyapti: 14,9 mA." : "Kalit ochiq, tok yo‘q.") : "Kalit ochiq. Yopsangiz, tok rezistorni chetlab o‘tadi.";
    return s.at === "res" ? (s.power ? "Quvvat ulangan paytda qarshilik o‘lchanmaydi. Kalitni oching." : "Quvvat uzilgan, qarshilik to‘g‘ri chiqdi.") : s.at === "bat" ? "Qarshilikni batareyada o‘lchab bo‘lmaydi." : "OL: ikki nuqta orasida yo‘l yo‘q.";
  },
  goals: [
    (s) => s.tool === "dmm" && s.dial === "V" && s.at === "bat",
    { ok: (s) => s.dial === "A" && s.at === "ser" && s.power && !s.fuse, hold: 700 },
    { ok: (s) => s.blew, hold: 900 },
    { ok: (s) => s.tool === "cal" && s.pick === "12,4", hold: 500 },
  ],
  after: (s, i) => { s.blew = false; },
});
