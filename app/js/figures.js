// Hamma diagramma va katta rasmlar bir joyda. Yangi fayl qo'shilsa, shu yerga ulanadi.
import { reduced } from "./ui.js";
import * as base from "./figs.js";
import * as hw from "./figs-hw.js";
import * as fw from "./figs-fw.js";
import * as sw from "./figs-sw.js";
import * as md from "./figs-md.js";

export const figs = { ...base.figs, ...hw.figs, ...fw.figs, ...sw.figs, ...md.figs };
export const heroArt = { ...base.heroArt, ...hw.heroArt, ...fw.heroArt, ...sw.heroArt, ...md.heroArt };

/** Harakatsiz rejim uchun payt (soniya): eng ko'p narsa ko'rinib, chizmalar oxirigacha chizilgan joy.
    Kvadrat yarim ko'ringan (almashayotgan) rasmlarni chetlab o'tadi */
function still(svg) {
  const list = [...svg.querySelectorAll("animate")].filter((a) => ["opacity", "width", "height"].includes(a.getAttribute("attributeName"))).map((a) => {
    const v = a.getAttribute("values").split(";").map(Number), jump = a.getAttribute("calcMode") === "discrete";
    return { v, jump, max: Math.max(...v) || 1, d: parseFloat(a.getAttribute("dur")), k: a.getAttribute("keyTimes")?.split(";").map(Number) || v.map((_, i) => i / (jump ? v.length : v.length - 1)) };
  });
  const long = Math.max(0, ...list.map((a) => a.d));
  let best = 1.2, top = -1;
  for (let i = 0; i < 40 && long; i++) {
    const t = (long * (i + 0.5)) / 40;
    const sum = list.reduce((n, { v, jump, max, d, k }) => {
      const u = (t % d) / d;
      let j = 0;
      while (j < k.length - 1 && k[j + 1] <= u) j++;
      const now = jump || j === v.length - 1 ? v[j] : v[j] + ((v[j + 1] - v[j]) * (u - k[j])) / (k[j + 1] - k[j] || 1);
      return n + (now / max) ** 2;
    }, 0);
    if (sum > top - 0.01) { top = Math.max(top, sum); best = t; }
  }
  return best;
}

/** Jonli diagrammalarni faqat ekranda ko'ringanda yurgizadi. "Harakatni kamaytirish" yoqilgan bo'lsa, qimirlamaydi. */
export function animate(root) {
  const all = [...root.querySelectorAll("figure svg, svg.art")].filter((s) => s.querySelector("animate,animateTransform,animateMotion"));
  if (reduced) { all.forEach((s) => { s.setCurrentTime?.(still(s)); s.pauseAnimations?.(); }); return () => {}; }
  if (!all.length || !("IntersectionObserver" in window)) return () => {};
  const eye = new IntersectionObserver((list) => list.forEach((e) => (e.isIntersecting ? e.target.unpauseAnimations?.() : e.target.pauseAnimations?.())), { rootMargin: "60px" });
  all.forEach((s) => eye.observe(s));
  return () => eye.disconnect();
}
