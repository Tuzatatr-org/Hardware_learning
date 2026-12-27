// Muqova: matn uzunligi, harf balandligi va ranglar. Chapda muqovaning o'zi, o'ngda telefondagi haqiqiy kichik ko'rinishi.
import { sim } from "./kit.js";
import { ratio } from "../calc.js";
import { T, box, g, clamp, INK, SOFT, BG, LINE, DARK, STEEL, ORANGE, GREEN, RED } from "../draw.js";

const TEXT = {
  long: ["8 so‘z", ["ESP32 yordamida uydagi", "hamma chiroqlarni telefon", "orqali boshqarish"]],
  mid: ["3 so‘z", ["Chiroqni", "telefondan", "yoqing"]],
  short: ["2 so‘z", ["Aqlli", "chiroq"]],
};
const INKS = [["#ffffff", "Oq"], ["#ffe45c", "Sariq"], ["#15181b", "Qora"], ["#9aa3a9", "Kulrang"]], BACK = [["#c9ced2", "Kulrang"], ["#ffe45c", "Sariq"], ["#b0202c", "Qizil"], ["#0d3b66", "Ko‘k"]];
// harf balandligi 1280 piksellik muqovada; telefonda muqova 160 piksel, ya'ni 8 barobar kichik
const phonePx = (s) => s.px / 8;
const words = (s) => ({ long: 8, mid: 3, short: 2 })[s.txt];

/** Muqova chizmasi 1280x720 o'lchamda */
function cover(s, id) {
  const rows = TEXT[s.txt][1], size = s.px / 0.72, lh = size * 1.02, top = 360 - ((rows.length - 1) * lh) / 2 + size * 0.36;
  return `<defs><clipPath id="${id}"><rect width="1280" height="720" rx="26"/></clipPath></defs><g clip-path="url(#${id})"><rect width="1280" height="720" fill="${s.bg}"/>
    <g transform="translate(1035 330)"><circle r="215" fill="#ffffff" opacity=".28"/><circle r="150" fill="#ffe45c" stroke="#15181b" stroke-width="14"/><path d="M-62 150h124v70a30 30 0 0 1 -30 30h-64a30 30 0 0 1 -30 -30z" fill="#6c757b" stroke="#15181b" stroke-width="14"/><path d="M-50 60l50 -110 50 110" fill="none" stroke="#15181b" stroke-width="14" stroke-linejoin="round" stroke-linecap="round"/></g>
    ${rows.map((r, i) => `<text x="56" y="${(top + i * lh).toFixed(0)}" font-size="${size.toFixed(0)}" font-weight="700" font-family="Barlow Semi,sans-serif" fill="${s.ink}">${r}</text>`).join("")}</g>`;
}

export default sim({
  label: "Muqova va uning telefondagi kichik ko‘rinishi", view: [360, 200],
  state: () => ({ txt: "long", px: 60, ink: "#9aa3a9", bg: "#c9ced2" }),
  controls: [
    { id: "txt", options: Object.entries(TEXT).map(([k, v]) => [k, v[0]]), show: (s) => s.stage !== 2 },
    { id: "px", label: "Harf balandligi", min: 40, max: 160, step: 5, fmt: (v) => `${v} piksel`, show: (s) => s.stage > 0 },
    { cls: "swatch", show: (s) => s.stage > 1, tap: (s, k) => { s[k[0] === "i" ? "ink" : "bg"] = k.slice(1); },
      html: (s) => [["Yozuv", "i", INKS, s.ink], ["Fon", "b", BACK, s.bg]].map(([n, p, list, on]) => `<div><span>${n}</span>${list.map(([c, name]) => `<button data-k="${p}${c}" aria-label="${n}: ${name}" aria-pressed="${on === c}" style="--c:${c}"></button>`).join("")}</div>`).join("") },
  ],
  draw(s) {
    const px = phonePx(s), c = ratio(s.ink, s.bg), ok = px >= 12 && c >= 4.5 && words(s) <= 4;
    return `<g transform="translate(4 6) scale(.166)">${cover(s, "cvA")}</g><rect x="4" y="6" width="212.500" height="119.500" rx="5" fill="none" stroke="${INK}" stroke-width="2"/>${T(110, 146, "kompyuterda", { size: 14, f: SOFT })}
      <rect x="232" y="2" width="122" height="196" rx="15" fill="${DARK}" stroke="#4a5056" stroke-width="1.500"/><rect x="238" y="14" width="110" height="174" rx="6" fill="${BG}"/>
      ${[0, 1, 2].map((i) => { const y = 20 + i * 58; return i === 1 ? `<g transform="translate(243 ${y}) scale(.078125)">${cover(s, "cvB")}</g><rect x="243" y="${y}" width="100" height="56.250" rx="3" fill="none" stroke="${ok ? GREEN : ORANGE}" stroke-width="3"/>` : `<rect x="243" y="${y}" width="100" height="50" rx="3" fill="${LINE}"/><path d="M286 ${y + 15}l18 10 -18 10z" fill="${STEEL}"/>`; }).join("")}
      ${T(110, 176, ok ? "Uzoqdan ham o‘qiladi" : words(s) > 4 ? "So‘z ko‘p" : px < 12 ? "Harf mayda" : "Rang qo‘shilib ketgan", { size: 19, w: 700, head: 1, f: ok ? "var(--ok)" : "var(--bad)" })}`;
  },
  read(s) { const px = phonePx(s), c = ratio(s.ink, s.bg); return s.stage < 2 ? [`${px.toFixed(1).replace(".0", "").replace(".", ",")} px`, "telefonda harf balandligi"] : [`${c.toFixed(1).replace(".", ",")} : 1`, "yozuv va fon kontrasti"]; },
  say(s) {
    const px = phonePx(s), c = ratio(s.ink, s.bg);
    if (words(s) > 4) return "Muqovaga odam bir soniyadan kam qaraydi. 8 ta so‘zni o‘qib ulgurmaydi.";
    if (s.stage < 1) return "Qisqa matn tez o‘qiladi. Tafsilot sarlavhaga yoziladi.";
    if (px < 12) return "Telefonda muqova 8 barobar kichrayadi. Harfni kattalashtiring.";
    if (s.stage < 2) return "Harf yetarlicha katta. Endi rangga qaraymiz.";
    return c < 3 ? "Yozuv va fon yorqinligi deyarli bir xil, matn yo‘qolib qolyapti." : c < 4.5 ? "Yaxshiroq, lekin quyoshda ko‘rinmaydi. Farq kattaroq bo‘lsin." : "Yozuv fondan yaqqol ajralib turibdi.";
  },
  goals: [
    { ok: (s) => words(s) <= 4, hold: 900 },
    { ok: (s) => words(s) <= 4 && phonePx(s) >= 14, hold: 900 },
    { ok: (s) => words(s) <= 4 && phonePx(s) >= 12 && ratio(s.ink, s.bg) >= 4.5, hold: 900 },
  ],
});
