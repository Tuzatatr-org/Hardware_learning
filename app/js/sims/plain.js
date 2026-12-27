// Tushuntirish: gapdagi atamalarni oddiy so'zga almashtirasiz, tinglovchilar yuzi darrov o'zgaradi. Auditoriya boshqa bo'lsa, gap ham boshqa.
import { sim } from "./kit.js";
import { T, g, face, line, clamp, INK, SOFT, BG, LINE, YEL, GOLD, RED, BLUE, GREEN, ORANGE, DARK, STEEL } from "../draw.js";

const WORDS = [["Transformator", "Zaryadlagich ichidagi quticha"], ["220 V o‘zgaruvchan kuchlanishni", "rozetkadagi kuchli tokni"], ["elektromagnit induksiya orqali", "magnit yordamida"], ["12 V gacha pasaytiradi", "telefonga mos holga tushiradi"]];
const LIKE = [
  ["a", "Protsessorga o‘xshaydi: ma’lumotni qayta ishlaydi.", "Buvingiz protsessorni ham bilmaydi. O‘xshatish tanish narsadan olinadi."],
  ["b", "Jo‘mrakka o‘xshaydi: quvurda suv kuchli, jo‘mrakdan esa keragicha oqadi.", "Jo‘mrak hammaning oshxonasida bor. Notanish narsa tanish narsaga ulandi."],
  ["c", "Magnit oqimining hosilasiga o‘xshaydi.", "O‘xshatishning o‘zi atama bo‘lib qoldi, endi ikkita tushunarsiz gap bor."],
];
const need = [4, 2, 1, 3]; // nechta so'z mos kelsa, shu odam tushunadi
const fit = (s) => (s.who === "oila" ? s.easy.filter(Boolean).length : 4 - s.easy.filter(Boolean).length);
const moods = (s) => need.map((n) => (s.stage === 1 && s.who === "oila" ? (s.like === "b" ? 1 : s.like ? -1 : 0.1) : clamp((fit(s) - n) / 1.5 + 0.7, -1, 1)));

const HATS = {
  oila: [
    `<path d="M-27 24C-33 -10 -22 -31 0 -31S33 -10 27 24C22 4 20 -14 0 -14S-22 4 -27 24z" fill="${RED}" stroke="#15181b" stroke-width="2"/>${[[-20, 2], [20, 2], [0, -24], [-13, -20], [13, -20]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.500" fill="#fff"/>`).join("")}<g fill="none" stroke="#15181b" stroke-width="1.800"><circle cx="-7" cy="-4" r="5.500"/><circle cx="7" cy="-4" r="5.500"/></g>`,
    `<path d="M-20 -8C-20 -26 20 -26 20 -8L31 -5C31 -9 26 -11 20 -11" fill="${BLUE}" stroke="#15181b" stroke-width="2" stroke-linejoin="round"/>`,
    `<path d="M-17 -12L-14 -27H14L17 -12z" fill="#15181b" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/><path d="M-9 -16q3 -8 6 0M3 -16q3 -8 6 0" stroke="#fff" stroke-width="2.200" fill="none" stroke-linecap="round"/><path d="M-7 5q7 -5 14 0" stroke="#6b4a36" stroke-width="4" fill="none" stroke-linecap="round"/>`,
    `<path d="M-22 14C-28 -22 -14 -26 0 -26S28 -22 22 14C20 -4 16 -13 0 -13S-20 -4 -22 14z" fill="#3b2a20"/>`,
  ],
  ustalar: [
    `<path d="M-23 -9C-23 -32 23 -32 23 -9z" fill="${ORANGE}" stroke="#15181b" stroke-width="2"/><path d="M-27 -9H27" stroke="#15181b" stroke-width="4" stroke-linecap="round"/><path d="M-5 -26V-10M5 -26V-10" stroke="#15181b" stroke-width="1.500"/>`,
    `<g fill="#ffffff60" stroke="#15181b" stroke-width="2"><rect x="-15" y="-10" width="13" height="11" rx="3"/><rect x="2" y="-10" width="13" height="11" rx="3"/></g><path d="M-20 -9C-20 -25 20 -25 20 -9C12 -16 -12 -16 -20 -9z" fill="#3b2a20"/>`,
    `<path d="M-23 -9C-23 -32 23 -32 23 -9z" fill="#fff" stroke="#15181b" stroke-width="2"/><path d="M-27 -9H27" stroke="#15181b" stroke-width="4" stroke-linecap="round"/>`,
    `<path d="M-22 8C-26 -24 -12 -26 0 -26S26 -24 22 8C20 -6 16 -13 0 -13S-20 -6 -22 8z" fill="#8a4a24"/><g fill="none" stroke="#15181b" stroke-width="1.800"><circle cx="-7" cy="-4" r="5.500"/><circle cx="7" cy="-4" r="5.500"/></g>`,
  ],
};
const COAT = { oila: ["#7a5cd0", GREEN, "#8b6b4a", "#c94f7c"], ustalar: ["#3d6ea5", "#5c6268", "#c98a1e", "#3f7d5c"] };

export default sim({
  label: "Tinglovchilar", view: [360, 146],
  state: () => ({ who: "oila", easy: [0, 0, 0, 0], like: null, m: [-1, -1, -1, -1], hop: 0 }),
  controls: [
    { id: "who", options: [["oila", "Buvingiz va qo‘shnilar"], ["ustalar", "Muhandislar"]], show: (s) => s.stage > 2 },
    { cls: "phrase", show: (s) => s.stage !== 1, html: (s) => `${WORDS.map((w, i) => `<button data-k="${i}" class="${s.easy[i] ? "easy" : ""}">${w[+!!s.easy[i]]}</button>`).join(" ")}.`, tap(s, k) { s.easy[+k] = +!s.easy[+k]; s.hop = 1; } },
    { cls: "picks", show: (s) => s.stage === 1, html: (s) => LIKE.map(([k, t]) => `<button data-k="${k}" class="${s.like === k ? (k === "b" ? "ok" : "nope") : ""}">${t}</button>`).join(""), tap(s, k) { s.like = k; s.hop = 1; } },
  ],
  live: true,
  tick(s, dt) { const to = moods(s); s.m = s.m.map((m, i) => m + (to[i] - m) * Math.min(1, dt * 7)); s.hop = Math.max(0, s.hop - dt * 2.5); },
  draw(s) {
    return `<rect x="0" y="126" width="360" height="20" fill="${LINE}"/>${need.map((_, i) => { const x = 46 + i * 89, m = s.m[i], up = m > 0.5 ? Math.abs(Math.sin(s.t * 6 + i)) * 7 * s.hop : 0, k = i === 0 ? 1.12 : 1; return g(x, 78 - up, `<path d="M-31 56C-31 30 -16 25 0 25S31 30 31 56z" fill="${COAT[s.who][i]}" stroke="#15181b" stroke-width="2"/>${face(m)}${HATS[s.who][i]}${m > 0.5 ? `<g transform="translate(26 -34)"><circle r="11" fill="${GREEN}"/><path d="M-5 0l3.500 4L5 -4" stroke="#fff" stroke-width="2.500" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>` : m < -0.1 ? `<g transform="translate(28 -36)"><circle r="12" fill="${BG}" stroke="${INK}" stroke-width="2"/>${T(0, 6, "?", { size: 17, w: 700, f: "var(--bad)" })}</g>` : ""}`, { s: k }); }).join("")}`;
  },
  read(s) { const n = moods(s).filter((m) => m > 0.5).length; return [`${n} / 4`, s.who === "oila" ? "tinglovchi tushundi" : "muhandis ishondi"]; },
  say(s) {
    if (s.stage === 1) return s.like ? LIKE.find((x) => x[0] === s.like)[2] : "Buvingiz so‘radi: “Xo‘sh, u nimaga o‘xshaydi?” Qaysi biri yordam beradi?";
    const f = fit(s);
    if (s.who === "oila") return f === 4 ? "Atama qolmadi. Endi gapni istagan odam qayta aytib bera oladi." : "Sariq so‘zlar atama. Ularni bosib, oddiysiga almashtiring.";
    return f === 4 ? "Aniq atama va raqam. Muhandisga aynan shu kerak edi." : "Muhandis uchun “quticha” degan so‘z noaniq. Atama va raqamni qaytaring.";
  },
  goals: [
    { ok: (s) => s.who === "oila" && fit(s) === 4, hold: 1100 },
    { ok: (s) => s.stage === 1 && s.like === "b", hold: 1300 },
    { ok: (s) => s.who === "ustalar" && fit(s) === 4, hold: 1100 },
  ],
  after(s, i, api) { if (i === 1) api.later(1400, () => { s.who = "ustalar"; }); },
});
