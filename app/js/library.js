// Darslik bo'limi: boblar ro'yxati, qidiruv, atamalar lug'ati va bob sahifasi.
import { TRACKS, LESSONS } from "./content.js";
import { $, $$, esc, icon } from "./ui.js";
import { haptic, openLink, tg } from "./api.js";
import { figs, heroArt, animate } from "./figures.js";

const KEY = "organ.read";
let book = null, calcs = null;
export const openBook = () => (book ||= import("./book.js").then((m) => m.BOOK).catch((e) => { book = null; throw e; }));
const openCalcs = () => (calcs ||= import("./calc.js").catch((e) => { calcs = null; throw e; }));

// Qaysi bob o'qilgani shu telefonda saqlanadi
const readList = () => { try { return JSON.parse(localStorage.getItem(KEY) || "[]"); } catch { return []; } };
export const isRead = (id) => readList().includes(id);
const setRead = (id, on) => { try { localStorage.setItem(KEY, JSON.stringify(on ? [...new Set([...readList(), id])] : readList().filter((x) => x !== id))); } catch { /* xotira yopiq */ } };

const track = (id) => TRACKS.find((t) => t.id === id);
const plain = (s) => s.toLowerCase().replace(/<[^>]+>/g, "").replace(/[‘’'`ʻʼ\u2060-]/g, "").replace(/\u00a0/g, " ");
const places = {};               // bobda qayergacha o'qilgani: orqaga qaytganda o'sha joy ochiladi

const row = (id, note) => `<li><button data-ch="${id}" data-track="${LESSONS[id].track}"><i class="${isRead(id) ? "done" : ""}">${isRead(id) ? icon.check : track(LESSONS[id].track).lessons.indexOf(id) + 1}</i><span><b>${LESSONS[id].title}</b><small>${note}</small></span></button></li>`;

/* ---------- Ro'yxat, qidiruv, lug'at ---------- */
export async function library(cx) {
  const { app, view, go } = cx;
  view.tab ??= TRACKS[0].id;
  app.innerHTML = `<div class="page"><div class="wrap"><div class="head"><h1>Darslik</h1></div>
    <label class="find">${icon.search}<span class="sr">Darslikdan qidirish</span><input type="search" placeholder="Mavzu yoki atama, masalan: sig‘im" autocomplete="off" enterkeyhint="search"></label>
    <div class="shelf"><p class="soft" style="padding:20px 0">Ochilmoqda…</p></div></div></div>${cx.nav("library")}`;
  cx.bindNav();
  let BOOK;
  try { BOOK = await openBook(); } catch { if (cx.live()) cx.failed($(".shelf", app), () => go("library", { tab: view.tab })); return; }
  if (!cx.live()) return;
  const shelf = $(".shelf", app), find = $(".find input", app);
  const terms = Object.entries(BOOK).flatMap(([id, b]) => b.terms.map(([t, d]) => ({ t, d, id }))).sort((a, b) => a.t.localeCompare(b.t, "uz"));
  const word = (x) => `<li><button data-ch="${x.id}"><b>${x.t}</b><span>${x.d}</span><small>${LESSONS[x.id].title}</small></button></li>`;
  const bind = () => $$("[data-ch]", shelf).forEach((b) => (b.onclick = () => { haptic.tap(); go("chapter", { id: b.dataset.ch, from: "library" }); }));

  function shelves() {
    if (view.tab === "words") {
      shelf.innerHTML = `<button class="link" data-tab="${TRACKS[0].id}">${icon.back}Boblarga qaytish</button><h2 class="words-h">Atamalar</h2><ul class="words">${terms.map(word).join("")}</ul>`;
    } else {
      const t = track(view.tab), list = t.lessons.filter((id) => BOOK[id]), done = list.filter(isRead).length;
      shelf.innerHTML = `<div class="seg four" role="group" aria-label="Yo‘nalish">${TRACKS.map((x) => `<button data-tab="${x.id}" aria-pressed="${x === t}">${x.name}</button>`).join("")}</div>
        <section class="tome" data-track="${t.id}"><p>${t.about} ${list.length} bobdan ${done} tasi o‘qilgan.</p><ol>${list.map((id) => row(id, `${LESSONS[id].hook}`)).join("")}</ol></section>
        <button class="rankline" data-tab="words">${icon.words}<span><b>Atamalar lug‘ati</b><br><span class="soft">${terms.length} ta so‘z, qisqa ta’rifi bilan</span></span>${icon.next}</button>`;
    }
    $$("[data-tab]", shelf).forEach((b) => (b.onclick = () => { haptic.tap(); view.tab = b.dataset.tab; shelves(); window.scrollTo(0, 0); }));
    bind();
  }
  function search(q) {
    const hit = Object.keys(BOOK).filter((id) => LESSONS[id]).map((id) => {
      const l = LESSONS[id], title = plain(l.title).includes(q) || plain(l.hook).includes(q), at = BOOK[id].toc.find((h) => plain(h).includes(q));
      return title || at ? { id, note: at && !title ? at : l.hook, title } : null;
    }).filter(Boolean).sort((a, b) => b.title - a.title);
    const w = terms.filter((x) => plain(x.t).includes(q) || plain(x.d).includes(q)).slice(0, 12);
    shelf.innerHTML = hit.length || w.length
      ? `${hit.length ? `<section class="tome plain"><ol>${hit.map((h) => row(h.id, h.note)).join("")}</ol></section>` : ""}${w.length ? `<h2 class="words-h">Atamalar</h2><ul class="words">${w.map(word).join("")}</ul>` : ""}`
      : `<p style="padding:20px 0">“${esc(find.value)}” bo‘yicha hech narsa topilmadi. Boshqa so‘z bilan qidiring, masalan “tok” yoki “sikl”.</p>`;
    bind();
  }
  find.oninput = () => { view.q = find.value; const q = plain(find.value.trim()); q.length > 1 ? search(q) : shelves(); };
  if (view.q) { find.value = view.q; find.oninput(); } else shelves();
}

/* ---------- Bob ---------- */
export async function chapter(cx) {
  const { app, view, go } = cx, l = LESSONS[view.id], t = track(l.track), order = t.lessons, n = order.indexOf(view.id);
  app.dataset.track = t.id;
  app.innerHTML = `<div class="book"><header class="bhead"><div class="wrap"><button data-back aria-label="Orqaga">${icon.back}</button><span>${l.title}</span></div><i class="line"><u></u></i></header>
    <div class="cover"><div class="wrap">${heroArt[l.art]()}<p>${t.name}, ${t.lessons.indexOf(view.id) + 1}-bob</p><h1>${l.title}</h1></div></div>
    <div class="wrap"><article class="text"><p class="soft">Ochilmoqda…</p></article></div></div>`;
  $("[data-back]", app).onclick = cx.back;
  let BOOK;
  try { [BOOK] = await Promise.all([openBook(), openCalcs()]); } catch { if (cx.live()) cx.failed($(".text", app), () => go("chapter", { ...view })); return; }
  if (!cx.live()) return;
  const b = BOOK[view.id], { mount } = await openCalcs(), text = $(".text", app);
  $(".cover p", app).textContent += `, ${b.min} daqiqa`;
  const near = [order[n - 1], order[n + 1]].map((id) => (BOOK[id] ? id : null));
  text.innerHTML = `<details class="toc"><summary>Bu bobda</summary><ol>${b.toc.map((h, i) => `<li><a href="#b${i + 1}" data-to="b${i + 1}">${h}</a></li>`).join("")}</ol></details>${b.html}
    ${b.terms.length ? `<section class="terms"><h2>Atamalar</h2><dl>${b.terms.map(([a, d]) => `<div><dt>${a}</dt><dd>${d}</dd></div>`).join("")}</dl></section>` : ""}
    ${l.links.length ? `<section class="more"><h2>Yana o‘qish uchun</h2>${l.links.map((a) => `<a href="${esc(a.url)}" data-out rel="noopener" target="_blank">${icon.out}<span>${a.label}</span></a>`).join("")}</section>` : ""}
    <div class="after"><button class="btn line" data-read></button><button class="btn" data-lesson>${view.from === "lesson" ? "Darsga qaytish" : "Tajriba va test"} ${icon.next}</button></div>
    <nav class="turn" aria-label="Qo‘shni boblar">${near.map((id, i) => (id ? `<button data-ch="${id}"><small>${i ? "Keyingi bob" : "Oldingi bob"}</small><b>${LESSONS[id].title}</b></button>` : "<span></span>")).join("")}</nav>`;
  $$("[data-fig]", text).forEach((f) => { const make = figs[f.dataset.fig]; if (make) f.insertAdjacentHTML("afterbegin", make()); else f.remove(); });
  $$("[data-calc]", text).forEach((c) => mount(c, c.dataset.calc));
  $$("[data-lab]", text).forEach((x) => { x.insertAdjacentHTML("beforeend", icon.next); x.onclick = () => { haptic.tap(); go("lesson", { id: view.id, step: "experiment", from: "chapter" }); }; });
  $$("[data-to]", text).forEach((a) => (a.onclick = (e) => { e.preventDefault(); $(`#${a.dataset.to}`, text).scrollIntoView({ behavior: "smooth" }); }));
  $$("[data-out]", text).forEach((a) => (a.onclick = (e) => { if (tg) { e.preventDefault(); openLink(a.href); } }));
  $$(".turn [data-ch]", text).forEach((x) => (x.onclick = () => { haptic.tap(); delete places[x.dataset.ch]; go("chapter", { id: x.dataset.ch, from: view.from === "lesson" ? "library" : view.from }); }));
  const read = $("[data-read]", text), paint = () => { const on = isRead(view.id); read.innerHTML = on ? `${icon.check} O‘qilgan` : "O‘qib bo‘ldim"; read.setAttribute("aria-pressed", String(on)); };
  read.onclick = () => { setRead(view.id, !isRead(view.id)); haptic.ok(); paint(); };
  paint();
  $("[data-lesson]", text).onclick = () => (view.from === "lesson" ? cx.back() : go("lesson", { id: view.id, from: "chapter" }));

  const bar = $(".line u", app), still = animate(app);
  const onScroll = () => { const max = document.documentElement.scrollHeight - innerHeight; bar.style.width = `${max > 0 ? Math.min(100, (scrollY / max) * 100) : 100}%`; places[view.id] = scrollY; $(".bhead", app)?.classList.toggle("on", scrollY > 170); };
  addEventListener("scroll", onScroll, { passive: true });
  cx.onLeave(() => { removeEventListener("scroll", onScroll); still(); });
  if (view.keep && places[view.id]) window.scrollTo(0, places[view.id]); else delete places[view.id];
  onScroll();
}
