// Kichik yordamchilar: HTML xavfsizligi, son va vaqt yozilishi, ikonkalar.
export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

const ENT = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
export const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ENT[c]);

export const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
export const num = (n, digits = 0) => Number(n).toFixed(digits).replace(".", ",");

// requestAnimationFrame ustidagi sikl. Qaytgan funksiya uni to'xtatadi.
export function loop(fn) {
  let id = 0, last = 0, on = true;
  const tick = (t) => {
    if (!on) return;
    fn(last ? Math.min(t - last, 100) : 0, t);
    last = t;
    id = requestAnimationFrame(tick);
  };
  id = requestAnimationFrame(tick);
  return () => { on = false; cancelAnimationFrame(id); };
}

const MONTHS = ["yanvar", "fevral", "mart", "aprel", "may", "iyun", "iyul", "avgust", "sentabr", "oktabr", "noyabr", "dekabr"];
const two = (n) => String(n).padStart(2, "0");
export function ago(sec) {
  const d = new Date(sec * 1000), now = new Date();
  const min = Math.floor((now - d) / 60000);
  if (min < 2) return "hozir";
  if (min < 60) return `${min} daqiqa oldin`;
  const day = (x) => new Date(x.getFullYear(), x.getMonth(), x.getDate()).getTime();
  const days = Math.round((day(now) - day(d)) / 86400000);
  const time = `${two(d.getHours())}:${two(d.getMinutes())}`;
  if (days === 0) return `bugun ${time}`;
  if (days === 1) return `kecha ${time}`;
  if (days < 7) return `${days} kun oldin`;
  return `${d.getDate()}-${MONTHS[d.getMonth()]}`;
}

export const initials = (name) =>
  String(name).trim().split(/\s+/).slice(0, 2).map((w) => w[0] || "").join("").toUpperCase() || "?";

const I = (body, size = 24) =>
  `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
export const icon = {
  board: I('<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 9h4l3 3v3"/><circle cx="8" cy="9" r="1.2"/><circle cx="15" cy="16" r="1.2"/>'),
  rating: I('<path d="M5 20v-7h4v7M10 20V5h4v15M15 20v-10h4v10M3 20h18"/>'),
  team: I('<circle cx="9" cy="8.5" r="3.2"/><path d="M3 19c.6-3.4 2.9-5 6-5s5.4 1.6 6 5M16 6.200a3 3 0 0 1 0 5.200M18 14.600c1.7.7 2.7 2.2 3 4.4"/>'),
  book: I('<path d="M12 6.5C10 5 7 4.5 4 4.500V18c3 0 6 .5 8 2 2-1.5 5-2 8-2V4.500c-3 0-6 .5-8 2zM12 6.500V20"/>'),
  search: I('<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>', 20),
  words: I('<path d="M4 19L9 5l5 14M5.8 14.500h6.400M17 9h4M17 14h4M17 19h4"/>'),
  back: I('<path d="M15 5l-7 7 7 7"/>'),
  close: I('<path d="M6 6l12 12M18 6L6 18"/>'),
  next: I('<path d="M5 12h14M13 6l6 6-6 6"/>', 20),
  check: I('<path d="M5 12.500l4.5 4.500L19 7.5"/>', 16),
  cross: I('<path d="M7 7l10 10M17 7L7 17"/>', 16),
  bolt: I('<path d="M13 3L5 14h6l-1 7 8-11h-6z" fill="currentColor" stroke="none"/>', 18),
  coin: I('<circle cx="12" cy="12" r="8.5"/><path d="M12 8v8M9 10.500l3-2.5 3 2.5"/>', 18),
  play: I('<path d="M8 5l11 7-11 7z" fill="currentColor"/>', 18),
  pause: I('<path d="M8 5v14M16 5v14" stroke-width="3.5"/>', 18),
  up: I('<path d="M12 20V5M6 11l6-6 6 6"/>', 22),
  left: I('<path d="M19 19v-6a4 4 0 0 0-4-4H5M9.5 4.500L5 9l4.5 4.5"/>', 22),
  right: I('<path d="M5 19v-6a4 4 0 0 1 4-4h10M14.5 4.500L19 9l-4.5 4.5"/>', 22),
  del: I('<path d="M9 6h11v12H9l-6-6zM12 9.500l5 5M17 9.500l-5 5"/>', 22),
  minus: I('<path d="M6 12h12"/>', 20),
  plus: I('<path d="M6 12h12M12 6v12"/>', 20),
  out: I('<path d="M9 5H5v14h14v-4M13 4h7v7M20 4l-9 9"/>', 18),
};

let toastTimer = 0;
export function toast(text) {
  $(".toast")?.remove();
  const el = document.createElement("div");
  el.className = "toast";
  el.setAttribute("role", "status");
  el.textContent = text;
  document.body.append(el);
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.remove(), 3200);
}
