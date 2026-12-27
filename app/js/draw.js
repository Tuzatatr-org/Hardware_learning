// Diagramma va simulyatorlar uchun umumiy chizma qismlari. Hammasi SVG matni qaytaradi.
export const INK = "var(--ink)", SOFT = "var(--soft)", ACC = "var(--accent)", LINE = "var(--line)", BG = "var(--bg)", FILL = "var(--fill)";
export const RED = "#cf2a2a", BLUE = "#2f78d8", GREEN = "#1f9a52", ORANGE = "#ee7d18", YEL = "#ffe45c", GOLD = "#dcb44e", DARK = "#1d2023", STEEL = "#b9bfc4", PINK = "#ff5a4a";
const n = (v) => (typeof v === "number" ? +v.toFixed(2) : v);

/** Matn. o: size, w (qalinlik), a (tekislash), f (rang), mono, head, o (shaffoflik) */
export const T = (x, y, s, o = {}) =>
  `<text x="${n(x)}" y="${n(y)}" font-size="${o.size || 15}" font-weight="${o.w || 500}" text-anchor="${o.a || "middle"}" fill="${o.f || INK}"${o.mono ? ' font-family="JetBrains Mono,monospace"' : o.head ? ' font-family="Barlow Semi,sans-serif"' : ""}${o.o !== undefined ? ` opacity="${n(o.o)}"` : ""}>${s}</text>`;
export const box = (x, y, w, h, o = {}) =>
  `<rect x="${n(x)}" y="${n(y)}" width="${n(Math.max(0, w))}" height="${n(Math.max(0, h))}" rx="${o.r ?? 9}" fill="${o.f || BG}"${o.sw === 0 ? "" : ` stroke="${o.s || INK}" stroke-width="${o.sw ?? 2}"`}${o.d ? ` stroke-dasharray="${o.d}"` : ""}${o.o !== undefined ? ` opacity="${n(o.o)}"` : ""}${o.k ? ` data-k="${o.k}" style="cursor:pointer"` : ""}/>`;
export const line = (d, o = {}) =>
  `<path d="${d}" stroke="${o.s || INK}" stroke-width="${o.w || 2.5}" fill="${o.f || "none"}" stroke-linejoin="round" stroke-linecap="round"${o.d ? ` stroke-dasharray="${o.d}"` : ""}${o.o !== undefined ? ` opacity="${n(o.o)}"` : ""}/>`;
export const dot = (x, y, r, f = INK, o = {}) => `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="${f}"${o.s ? ` stroke="${o.s}" stroke-width="${o.sw || 2}"` : ""}${o.o !== undefined ? ` opacity="${n(o.o)}"` : ""}/>`;
export const g = (x, y, body, o = {}) =>
  `<g transform="translate(${n(x)} ${n(y)})${o.r ? ` rotate(${n(o.r)})` : ""}${o.s && o.s !== 1 ? ` scale(${n(o.s)})` : ""}"${o.o !== undefined ? ` opacity="${n(o.o)}"` : ""}${o.k ? ` data-k="${o.k}" style="cursor:pointer"` : ""}>${body}</g>`;
export const svg = (h, label, body) => `<svg viewBox="0 0 360 ${h}" role="img" aria-label="${label}">${body}</svg>`;
export const head = (x, y, dir, f = INK, s = 1) =>
  `<path d="M0 0l-10-6v12z" transform="translate(${n(x)} ${n(y)}) rotate(${{ r: 0, d: 90, l: 180, u: 270 }[dir] ?? dir}) scale(${s})" fill="${f}"/>`;
export const arrow = (x1, y1, x2, y2, o = {}) => {
  const a = Math.atan2(y2 - y1, x2 - x1), e = 8;
  return line(`M${n(x1)} ${n(y1)}L${n(x2 - Math.cos(a) * e)} ${n(y2 - Math.sin(a) * e)}`, o) + head(x2, y2, (a * 180) / Math.PI, o.s || INK, o.h || 1);
};
export const yes = (x, y, s = 1) => g(x, y, `<circle r="11" fill="${GREEN}"/><path d="M-5 0l3.500 4L5-4" stroke="#fff" stroke-width="2.500" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`, { s });
export const no = (x, y, s = 1) => g(x, y, `<circle r="11" fill="#c23a12"/><path d="M-4-4l8 8M4-4l-8 8" stroke="#fff" stroke-width="2.500" stroke-linecap="round"/>`, { s });

/* Harakat. Diagrammalarda SMIL, simulyatorlarda vaqt (t) bilan. */
export const vary = (attr, values, dur, o = {}) =>
  `<animate attributeName="${attr}" values="${values}" dur="${dur}s" repeatCount="indefinite"${o.keys ? ` keyTimes="${o.keys}"` : ""}${o.step ? ' calcMode="discrete"' : ""}${o.at ? ` begin="${o.at}s"` : ""}/>`;
/** Navbatma-navbat ko'rinish: n bosqichdan i-chisi */
export const turn = (i, n, dur) => vary("opacity", Array.from({ length: n }, (_, k) => +(k === i)).join(";"), dur, { step: 1 });
export const spin = (dur, o = {}) => `<animateTransform attributeName="transform" type="rotate" values="${o.v || "0;360"}" dur="${dur}s" repeatCount="indefinite"${o.keys ? ` keyTimes="${o.keys}"` : ""} additive="sum"/>`;
export const slide = (values, dur, o = {}) => `<animateTransform attributeName="transform" type="translate" values="${values}" dur="${dur}s" repeatCount="indefinite"${o.keys ? ` keyTimes="${o.keys}"` : ""}${o.step ? ' calcMode="discrete"' : ""} additive="sum"/>`;
export const ride = (path, dur, o = {}) => `<animateMotion path="${path}" dur="${dur}s" repeatCount="indefinite"${o.at ? ` begin="${o.at}s"` : ""}${o.keys ? ` keyTimes="${o.keys}" keyPoints="${o.pts}" calcMode="linear"` : ""}/>`;
/** Sim bo'ylab oqayotgan zaryadlar. t berilsa JS vaqti bilan, berilmasa o'zi yuradi. v manfiy bo'lsa teskari. */
export const flow = (d, o = {}) => {
  const gap = o.gap || 17, base = `d="${d}" stroke="${o.c || YEL}" stroke-width="${o.w || 5}" stroke-dasharray="0.100 ${gap}" fill="none" stroke-linecap="round"${o.o !== undefined ? ` opacity="${n(o.o)}"` : ""}`;
  if (o.t !== undefined) return `<path ${base} stroke-dashoffset="${n(-((o.t * (o.v ?? 1) * 40) % (gap + 0.1)))}"/>`;
  return `<path ${base}>${vary("stroke-dashoffset", (o.v ?? 1) < 0 ? `0;${gap + 0.1}` : `${gap + 0.1};0`, 0.42 / Math.abs(o.v ?? 1))}</path>`;
};
export const wave = (t, hz = 1, at = 0) => Math.sin((t * hz + at) * Math.PI * 2);
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const mix = (a, b, k) => a + (b - a) * k;
export const ease = (k) => { k = clamp(k); return k * k * (3 - 2 * k); };

/* ---------- Detallar ---------- */
/** Yotiq batareya: chapda minus, o'ngda plus. Markazi (0,0), 74x34 */
export const battery = (label = "", level = 1) => `<rect x="-37" y="-17" width="68" height="34" rx="5" fill="${DARK}" stroke="#4a5056"/><rect x="31" y="-8" width="7" height="16" rx="2" fill="${STEEL}"/><rect x="-33" y="-13" width="${n(60 * clamp(level))}" height="26" rx="3" fill="${level > 0.5 ? GREEN : level > 0.2 ? ORANGE : RED}"/>${T(-3, 6, label, { size: 15, w: 700, f: "#fff" })}`;
/** Motor markazi (0,0), a: parrak burchagi */
export const motor = (a = 0, o = {}) => `<rect x="-20" y="-14" width="40" height="58" rx="8" fill="#9aa3a9"/><rect x="-20" y="30" width="40" height="14" rx="6" fill="#6c757b"/><path d="M-20 0h40M-20 8h40" stroke="#848d93" stroke-width="2"/><g transform="translate(0 -20) rotate(${n(a)})"${o.blur ? ' opacity=".55"' : ""}><path d="M0 0C-8 -14 -10 -40 4 -44C14 -34 8 -12 0 0C8 14 10 40 -4 44C-14 34 -8 12 0 0z" fill="${o.f || ORANGE}"/></g>${o.blur ? `<circle cy="-20" r="43" fill="${ORANGE}" opacity=".2"/>` : ""}<circle cy="-20" r="6" fill="${DARK}"/>`;
/** Plastinkali kondensator belgisi: ikki plastinka orasi (0,0) */
export const plates = (q = 0, o = {}) => { const k = Math.round(clamp(q) * 5); return `<path d="M-34 -8H34M-34 8H34" stroke="${o.s || INK}" stroke-width="6" stroke-linecap="round"/>${Array.from({ length: k }, (_, i) => { const x = (i - (k - 1) / 2) * 13; return `<path d="M${x - 4} -18h8M${x} -22v8" stroke="${RED}" stroke-width="2.500"/><path d="M${x - 4} 18h8" stroke="${BLUE}" stroke-width="2.500"/>`; }).join("")}`; };
/** Taktil tugma, markazi (0,0), 48x48 */
export const button = (down = false, o = {}) => `<rect x="-24" y="-24" width="48" height="48" rx="6" fill="#8b9399"/><rect x="-20" y="-20" width="40" height="40" rx="4" fill="#2a2f33"/><circle r="${down ? 12.500 : 14}" fill="${o.f || RED}"/><circle r="${down ? 12.500 : 14}" cy="${down ? 0 : -2}" fill="${o.f || RED}"/><path d="M-7 ${down ? -5 : -8}a10 10 0 0 1 9-3" stroke="#fff9" stroke-width="2.500" fill="none" stroke-linecap="round"/>`;
/** Telefon: chap yuqori burchagi (0,0) */
export const phone = (w, h, body, o = {}) => `<rect width="${w}" height="${h}" rx="${o.r || 14}" fill="${DARK}" stroke="#4a5056" stroke-width="1.500"/><rect x="6" y="${o.top ?? 12}" width="${w - 12}" height="${h - (o.top ?? 12) - 10}" rx="6" fill="${o.f || BG}"/>${body}`;
export const router = (on = true) => `<path d="M-22 -6V-30M22 -6V-30" stroke="#6c757b" stroke-width="5" stroke-linecap="round"/><rect x="-36" y="-10" width="72" height="24" rx="7" fill="${DARK}" stroke="#4a5056"/><circle cx="-22" cy="2" r="3.500" fill="${on ? "#46d492" : "#5c6268"}"/><circle cx="-10" cy="2" r="3.500" fill="${on ? "#46d492" : "#5c6268"}"/><circle cx="2" cy="2" r="3.500" fill="${on ? YEL : "#5c6268"}"/>`;
/** Radio to'lqin yoylari, markaz (0,0), yuqoriga */
export const waves = (c = ACC, o = {}) => [10, 19, 28].map((r, i) => `<path d="M${n(-r * 0.7)} ${n(-r * 0.7)}A${r} ${r} 0 0 1 ${n(r * 0.7)} ${n(-r * 0.7)}" fill="none" stroke="${c}" stroke-width="3.500" stroke-linecap="round"${o.t !== undefined ? ` opacity="${n(0.25 + 0.75 * Math.max(0, wave(o.t, 0.8, -i * 0.18)))}"/>` : `>${vary("opacity", ".2;1;.2", 1.4, { at: i * 0.2 })}</path>`}`).join("");
/** Ossillograf ekrani: chap yuqori burchagi (x,y) */
export const scope = (x, y, w, h, d, o = {}) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="#10171a"/><path d="${Array.from({ length: 5 }, (_, i) => `M${n(x + ((i + 1) * w) / 6)} ${y + 4}v${h - 8}`).join("")}M${x + 4} ${n(y + h / 2)}h${w - 8}" stroke="#2a3a3c" stroke-width="1"/><path d="${d}" fill="none" stroke="${o.c || "#46d492"}" stroke-width="${o.w || 3}" stroke-linejoin="round" stroke-linecap="round"/>`;
/** Bir necha qatorli kod (qora fonda) */
export const code = (x, y, w, rows, o = {}) => {
  const lh = o.lh || 20, size = o.size || 13, on = o.on ?? -1;
  return `<rect x="${x}" y="${y}" width="${w}" height="${rows.length * lh + 14}" rx="9" fill="#15181b"/>${rows.map((r, i) => (i === on || o.on?.includes?.(i) ? `<rect x="${x}" y="${y + 7 + i * lh}" width="${w}" height="${lh}" fill="${o.hl || YEL}"/>` : "") + `<text x="${x + 11}" y="${y + 7 + i * lh + lh * 0.72}" font-size="${size}" font-weight="500" font-family="JetBrains Mono,monospace" fill="${i === on || o.on?.includes?.(i) ? "#15181b" : r.startsWith("//") ? "#8b9399" : "#dfe5e8"}" xml:space="preserve">${r.replace(/&/g, "&amp;").replace(/</g, "&lt;")}</text>`).join("")}`;
};
/** Yuz: mood -1 (xafa) .. 1 (xursand) */
export const face = (mood = 1, f = YEL) => `<circle r="20" fill="${f}"/><circle cx="-7" cy="-4" r="2.800" fill="#15181b"/><circle cx="7" cy="-4" r="2.800" fill="#15181b"/><path d="M-9 ${n(8 - mood * 2)}Q0 ${n(8 + mood * 7)} 9 ${n(8 - mood * 2)}" stroke="#15181b" stroke-width="3" fill="none" stroke-linecap="round"/>`;
/** Hero rasm uchun: plata yo'lagi va teshigi */
export const tr = (d, w = 6) => `<path d="${d}" stroke="var(--trace)" stroke-width="${w}" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`;
export const via = (x, y) => `<circle cx="${x}" cy="${y}" r="8" fill="#dcb44e"/><circle cx="${x}" cy="${y}" r="3.400" fill="var(--mask)"/>`;
export const hero = (h, body) => `<svg class="art" viewBox="0 0 360 ${h}" aria-hidden="true">${body}</svg>`;
