// Simulyatorlar uchun umumiy asos. Har bir simulyator faqat holat, chizma va topshiriqlarni yozadi:
//   sim({ label, view: [w, h], state: () => ({...}), controls: [...], draw(s), read(s), say(s), tick(s, dt), live, goals: [(s) => bool] })
// controls: { range } { seg } { btn } { toggle } { pool } { html } { write } { row: [...] }. Hammasida show(s) bo'lishi mumkin.
import { $, loop, reduced } from "../ui.js";
import { haptic } from "../api.js";

let ids = 0;
const make = (tag, cls) => { const e = document.createElement(tag); if (cls) e.className = cls; return e; };
const text = (v, s) => (typeof v === "function" ? v(s) : v);

const KINDS = {
  /** { id, label, min, max, step } yoki { id, label, list: [...] }, fmt(v, s) */
  range(c, s, api) {
    const el = make("div", "ctl"), id = `k${++ids}`;
    el.innerHTML = `<label for="${id}"><span></span><output></output></label><input type="range" id="${id}" min="${c.list ? 0 : c.min}" max="${c.list ? c.list.length - 1 : c.max}" step="${c.list ? 1 : c.step || 1}">`;
    const input = $("input", el), out = $("output", el), name = $("label span", el);
    input.oninput = () => { s[c.id] = c.list ? c.list[+input.value] : +input.value; c.on?.(s, api); api.paint(); };
    return [el, () => {
      const v = c.list ? c.list.indexOf(s[c.id]) : s[c.id], shown = c.fmt ? c.fmt(s[c.id], s) : s[c.id];
      if (+input.value !== v) input.value = v;
      name.textContent = text(c.label, s);
      if (out.textContent !== String(shown)) { out.textContent = shown; input.setAttribute("aria-valuetext", shown); }
      input.disabled = !!c.lock?.(s);
    }];
  },
  /** { id, label?, options: [[qiymat, matn], ...] } */
  seg(c, s, api) {
    const el = make("div", "ctl");
    el.innerHTML = `${c.label ? '<span class="lab"></span>' : ""}<div class="seg" role="group">${c.options.map(([, t], i) => `<button data-i="${i}">${t}</button>`).join("")}</div>`;
    const buttons = [...el.querySelectorAll("button")], name = $(".lab", el);
    buttons.forEach((b, i) => (b.onclick = () => { s[c.id] = c.options[i][0]; haptic.tap(); c.on?.(s, api); api.paint(); }));
    return [el, () => { if (name) name.textContent = text(c.label, s); buttons.forEach((b, i) => { b.setAttribute("aria-pressed", String(c.options[i][0] === s[c.id])); b.disabled = !!c.lock?.(s); }); }];
  },
  /** { btn: matn, on(s, api) } yoki bosib turish uchun { btn, down(s), up(s) }. main: qora tugma */
  btn(c, s, api) {
    const el = make("button", `btn small${c.main ? "" : " line"}`);
    if (c.down) {
      const off = () => { if (el.dataset.on) { delete el.dataset.on; c.up(s, api); api.paint(); } };
      const on = () => { if (!el.dataset.on) { el.dataset.on = "1"; haptic.tap(); c.down(s, api); api.paint(); } };
      el.onpointerdown = (e) => { el.setPointerCapture?.(e.pointerId); on(); };
      el.onpointerup = el.onpointercancel = el.onblur = off;
      el.onkeydown = (e) => { if ((e.key === " " || e.key === "Enter") && !e.repeat) { e.preventDefault(); on(); } };
      el.onkeyup = off;
      el.oncontextmenu = (e) => e.preventDefault();
      el.style.touchAction = "none";
    } else el.onclick = () => { haptic.tap(); c.on(s, api); api.paint(); };
    return [el, () => { const t = text(c.btn, s); if (el.innerHTML !== t) el.innerHTML = t; el.disabled = !!c.lock?.(s); }];
  },
  /** { toggle: matn, id } */
  toggle(c, s, api) {
    const el = make("button", "switch");
    el.setAttribute("role", "switch");
    el.innerHTML = "<span></span><i></i>";
    el.onclick = () => { s[c.id] = !s[c.id]; haptic.tap(); c.on?.(s, api); api.paint(); };
    return [el, () => { $("span", el).textContent = text(c.toggle, s); el.setAttribute("aria-checked", String(!!s[c.id])); el.disabled = !!c.lock?.(s); }];
  },
  /** { pool(s) => [[kalit, matn, holat?], ...], pick(s, kalit) }: tanlash tugmalari */
  pool(c, s, api) {
    const el = make("div", "pool");
    let last = "";
    el.onclick = (e) => { const b = e.target.closest("button"); if (b && !b.disabled) { haptic.tap(); c.pick(s, b.dataset.k, api); api.paint(); } };
    return [el, () => { const h = c.pool(s).map(([k, t, st]) => `<button data-k="${k}" class="${st || ""}"${st === "off" ? " disabled" : ""}>${t}</button>`).join(""); if (h !== last) el.innerHTML = last = h; }];
  },
  /** { html(s) => matn, tap?(s, kalit) }: o'zi chizadigan blok, ichida data-k tugmalar */
  html(c, s, api) {
    const el = make("div", c.cls || "");
    let last = null;
    if (c.tap) el.onclick = (e) => { const b = e.target.closest("[data-k]"); if (b && !b.disabled) { haptic.tap(); c.tap(s, b.dataset.k, api); api.paint(); } };
    return [el, () => { const h = c.html(s); if (h !== last) el.innerHTML = last = h; }];
  },
  /** { write: true, id, label, rows }: odam o'zi matn yozadigan maydon */
  write(c, s, api) {
    const el = make("div", "ctl"), id = `k${++ids}`;
    el.innerHTML = `<label for="${id}"><span>${c.label}</span></label><textarea id="${id}" rows="${c.rows || 3}" maxlength="${c.max || 400}" spellcheck="false"></textarea>`;
    const area = $("textarea", el);
    area.oninput = () => { s[c.id] = area.value; api.paint(); };
    return [el, () => { if (area.value !== s[c.id]) area.value = s[c.id]; }];
  },
  row(c, s, api) {
    const el = make("div", "row");
    const parts = c.row.map((x) => build(x, s, api));
    parts.forEach(([e]) => el.append(e));
    return [el, () => parts.forEach(([, p]) => p())];
  },
};
const kind = (c) => ["pool", "html", "row", "btn", "toggle", "write"].find((k) => k in c) || (c.options ? "seg" : "range");
/** Bitta boshqaruv elementini quradi: [element, yangilash funksiyasi]. Darslikdagi hisoblagichlar ham shundan foydalanadi. */
export function build(c, s, api) {
  const [el, paint] = KINDS[kind(c)](c, s, api);
  return [el, () => { if (c.show) el.hidden = !c.show(s); if (!el.hidden) paint(); }];
}

export function sim(def) {
  return (root, { solve }) => {
    const [W, H] = def.view, s = { ...def.state(), stage: 0, t: 0 }, timers = new Set();
    root.innerHTML = `<div class="sim">${def.top ? '<div class="top"></div>' : ""}<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${def.label}"></svg>${def.read ? '<div class="read"><b class="tn"></b><span role="status"></span></div>' : ""}<div class="ctls">${def.say ? '<p class="say" role="status"></p>' : ""}</div></div>`;
    const pic = $("svg", root), ctls = $(".ctls", root), top = $(".top", root), big = $(".read b", root), small = $(".read span", root), say = $(".say", root);
    let dirty = true, acc = 1e3, since = 0, grab = null;
    const api = {
      paint() { dirty = true; },
      later(ms, fn) { const id = setTimeout(() => { timers.delete(id); fn(); dirty = true; }, ms); timers.add(id); return id; },
      stop(id) { clearTimeout(id); timers.delete(id); },
    };
    const parts = def.controls.map((c) => build(c, s, api));
    parts.forEach(([e]) => ctls.append(e));
    ctls.hidden = !parts.length && !def.say;

    const put = (el, v) => { if (el && el.innerHTML !== v) el.innerHTML = v; };
    function paint() {
      pic.innerHTML = def.draw(s);
      if (top) { const h = def.top(s); if (top.dataset.h !== h) { top.dataset.h = h; top.innerHTML = h; } }
      if (def.read) { const [a, b] = def.read(s); put(big, String(a)); put(small, b); }
      if (say) { const v = def.say(s); if (say.dataset.v !== v) { say.dataset.v = v; say.innerHTML = v; } }
      parts.forEach(([, p]) => p());
    }
    function check() {
      const goal = def.goals[s.stage];
      if (!goal) return;
      const ok = (goal.ok || goal)(s), now = performance.now();
      if (!ok) { since = 0; return; }
      since ||= now;
      if (now - since < (goal.hold ?? 350)) return;
      const i = s.stage++;
      since = 0;
      solve(i);
      def.after?.(s, i, api);
      dirty = true;
    }
    if (def.tap || def.drag) {
      const at = (e) => { const r = pic.getBoundingClientRect(); return { x: ((e.clientX - r.left) * W) / r.width, y: ((e.clientY - r.top) * H) / r.height }; };
      if (def.drag) pic.style.touchAction = def.touch || "none";
      pic.onpointerdown = (e) => {
        const p = at(e), k = e.target.closest?.("[data-k]")?.dataset.k;
        if (def.drag) {
          grab = def.grab ? def.grab(s, p, k) : k ?? null;
          if (grab !== null && grab !== undefined) { pic.setPointerCapture?.(e.pointerId); def.drag(s, grab, p, "down", api); dirty = true; return; }
        }
        if (k && def.tap) { haptic.tap(); def.tap(s, k, p, api); dirty = true; }
      };
      pic.onpointermove = (e) => { if (grab !== null && grab !== undefined) { def.drag(s, grab, at(e), "move", api); dirty = true; } };
      pic.onpointerup = pic.onpointercancel = (e) => { if (grab !== null && grab !== undefined) { def.drag(s, grab, at(e), "up", api); grab = null; dirty = true; } };
    }
    def.start?.(s, api);
    paint();
    const stop = loop((dt) => {
      s.t += dt / 1000;
      acc += dt;
      if (def.tick?.(s, dt / 1000, api) || text(def.live, s)) dirty = true;
      if (dirty && acc >= (reduced ? 140 : 32)) { dirty = false; acc = 0; paint(); }
      check();
    });
    root.sim = { s, paint: () => { dirty = true; } }; // sinov uchun
    return () => { stop(); timers.forEach(clearTimeout); };
  };
}
