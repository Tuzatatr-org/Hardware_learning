import { TRACKS, LESSONS } from "./content.js";
import { call, setup, chrome, haptic, openLink, demo, tg } from "./api.js";
import { $, $$, esc, icon, ago, initials, toast } from "./ui.js";
import { boardArt, rankMark, CODE, CODE_NAMES } from "./art.js";
import { figs, heroArt, animate } from "./figures.js";
import { library, chapter, openBook } from "./library.js";
import { player, prepare, clock } from "./video.js";

// Simulyator faqat o'z darsi ochilganda yuklanadi
const openSim = (l) => import(`./sims/${l.sim}.js`).then((m) => m.default);
// Yangi a'zoga tavsiya qilinadigan tartib: har yo'nalishdan navbatma-navbat bittadan
const PATH = TRACKS[0].lessons.flatMap((_, i) => TRACKS.map((t) => t.lessons[i]));
const app = $("#app");

let data = null;                 // bootstrap javobi
let view = { name: "home" };     // ochiq sahifa
let leave = () => {};            // sahifadan chiqishda simulyator va taymerlarni to'xtatadi
let ticket = 0;                  // kech kelgan javob boshqa sahifani buzmasin

const track = (id) => TRACKS.find((t) => t.id === id);
const isDone = (id) => data.done.includes(id);
const nextLesson = (after) => PATH.find((id) => id !== after && !isDone(id));

/* ---------- Sahifalar orasida yurish ---------- */
function go(name, params = {}) {
  leave();
  leave = () => {};
  ticket++;
  view = { name, ...params };
  delete app.dataset.track;
  SCREENS[name]();
  window.scrollTo(0, 0);
  const root = ["home", "library", "rating", "team"].includes(name);
  const field = $(".track, .cover, .lesson.full, .lesson.watch", app);
  chrome({ color: toHex(getComputedStyle(field || document.body).backgroundColor), back: !root });
}
function toHex(rgb) {
  const n = rgb.match(/\d+/g) || [255, 255, 255];
  return "#" + n.slice(0, 3).map((v) => (+v).toString(16).padStart(2, "0")).join("");
}
function back() {
  if ($(".sheet")) return $(".sheet").remove();
  if (view.name === "lesson" && view.from === "track") return go("track", { id: LESSONS[view.id].track });
  if (view.name === "lesson" && view.from === "chapter") return go("chapter", { id: view.id, from: "library", keep: true });
  if (view.name === "chapter") return view.from === "lesson" ? go("lesson", view.lesson) : go("library", { tab: LESSONS[view.id].track });
  go("home");
}
// Darslik sahifalariga kerak bo'ladigan umumiy narsalar
function shared() {
  const mine = ticket;
  return { app, view, go, back, nav, bindNav, failed, live: () => mine === ticket, onLeave: (fn) => { leave = fn; } };
}

const nav = (now) => `<nav class="nav" aria-label="Asosiy menyu"><div>${[["home", "board", "Darslar"], ["library", "book", "Darslik"], ["rating", "rating", "Reyting"], ["team", "team", "Jamoa"]]
  .map(([id, ic, name]) => `<button data-nav="${id}"${id === now ? ' aria-current="page"' : ""}>${icon[ic]}${name}</button>`).join("")}</div></nav>`;
const bindNav = () => $$("[data-nav]", app).forEach((b) => (b.onclick = () => { haptic.tap(); go(b.dataset.nav); }));
const avatar = (m) => (m.photo ? `<img class="ava" src="${esc(m.photo)}" alt="" loading="lazy">` : `<span class="ava" aria-hidden="true">${esc(initials(m.name))}</span>`);
const percent = (v) => (v === null ? "–" : `${v}%`);
const demoNote = () => (demo ? `<p class="demo">Bu sinov nusxasi. Boshqa a’zolarning ismi va ballari to‘qima, sizning natijangiz faqat shu brauzerda saqlanadi.</p>` : "");

/* ---------- Bosh sahifa ---------- */
function home() {
  const id = nextLesson(), l = LESSONS[id], me = data.me;
  const hero = l
    ? `<p>${track(l.track).name}, ${l.minutes} daqiqa</p><h1>${l.hook}</h1><button class="btn" data-start="${id}">Bilib olish ${icon.next}</button>`
    : `<p>Barakalla</p><h1>${PATH.length} ta darsning hammasini tugatdingiz</h1><button class="btn" data-nav="rating">Reytingni ko‘rish ${icon.next}</button>`;
  const gap = me.ahead === null ? "Hozir hammadan oldindasiz" : `Yuqoriga ko‘tarilish uchun ${me.ahead - me.points + 1} ball kerak`;
  app.innerHTML = `<div class="page"><div class="wrap">
    <header class="bar"><span class="brand">O‘rgan</span><span class="stat tn"><span>${icon.coin}${me.points} ball</span><span>${icon.bolt}${me.streak} kun</span></span></header>
    <section class="hero">${hero}</section>
    <section class="panel" aria-label="Yo‘nalishlar">${TRACKS.map(board).join("")}
      ${[25, 75].map((p) => `<span class="tab v" style="top:calc(${p}% - 13px)" aria-hidden="true"><i></i></span><span class="tab h" style="left:calc(${p}% - 13px);top:calc(50% - 6px)" aria-hidden="true"><i></i></span>`).join("")}</section>
    <button class="rankline" data-nav="rating">${rankMark(me.rank)}<span><b>Reytingda ${me.rank}-o‘rin</b><br><span class="soft">${gap}</span></span>${icon.next}</button>
    ${demoNote()}</div></div>${nav("home")}`;
  bindNav();
  $("[data-start]", app)?.addEventListener("click", () => go("lesson", { id }));
  $$("[data-track-go]", app).forEach((b) => (b.onclick = () => go("track", { id: b.dataset.trackGo })));
}
function board(t) {
  const n = t.lessons.length, done = t.lessons.filter(isDone).length;
  return `<button class="board" data-track="${t.id}" data-track-go="${t.id}">${boardArt[t.id]()}
    <b>${t.name}</b><small>${done ? `${n} tadan ${done} tasi tugadi` : `${n} ta dars`}</small>${leds(t)}</button>`;
}
const leds = (t, fresh, done = data.done) => `<span class="leds" aria-hidden="true">${t.lessons.map((l) => `<i class="${done.includes(l) ? (l === fresh ? "on new" : "on") : ""}"></i>`).join("")}</span>`;

/* ---------- Yo'nalish ---------- */
function trackPage() {
  const t = track(view.id), H = 96;
  app.dataset.track = t.id;
  const px = (i) => (i % 2 ? 66 : 32), py = (i) => H * i + H / 2;
  let wires = "", pads = "";
  t.lessons.forEach((l, i) => {
    const done = isDone(l);
    if (i < t.lessons.length - 1) {
      const mid = py(i) + H / 2;
      wires += `<path d="M${px(i)} ${py(i)}V${mid - 17}L${px(i + 1)} ${mid + 17}V${py(i + 1)}" stroke="${done ? "#dcb44e" : "var(--trace)"}" stroke-width="7" fill="none" stroke-linejoin="round"/>`;
    }
    pads += `<g transform="translate(${px(i)} ${py(i)})">${done
      ? `<circle r="22" fill="#dcb44e"/><path d="M-8 0l6 6L9-6" stroke="#15181b" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`
      : `<circle r="22" fill="#dcb44e"/><circle r="15" fill="var(--mask)"/><text y="6" text-anchor="middle" font-size="17" font-weight="700" fill="#fff">${i + 1}</text>`}</g>`;
  });
  const total = H * t.lessons.length;
  app.innerHTML = `<div class="track"><div class="wrap"><button class="back" data-back>${icon.back}Darslar</button>
    <h1>${t.name}</h1><p>${t.about}</p>
    <div class="path"><svg viewBox="0 0 96 ${total}" height="${total}" aria-hidden="true">${wires}${pads}</svg><ol>${t.lessons.map((l) => `<li><button data-lesson="${l}"><b>${LESSONS[l].title}</b><span>${LESSONS[l].video ? `<i class="len">${icon.play}${clock(LESSONS[l].video.sec)}</i>` : ""}${isDone(l) ? "Tugadi, takrorlash mumkin" : LESSONS[l].hook}</span></button></li>`).join("")}</ol></div></div></div>`;
  $("[data-back]", app).onclick = back;
  $$("[data-lesson]", app).forEach((b) => (b.onclick = () => go("lesson", { id: b.dataset.lesson, from: "track" })));
}

/* ---------- Dars: savol, video, tajriba, tushuntirish, test, natija ---------- */
const STEPS = { hook, watch, experiment, explain, quiz, result };
const flow = (l) => Object.keys(STEPS).filter((n) => n !== "watch" || l.video);
function lesson() {
  const l = LESSONS[view.id];
  app.dataset.track = l.track;
  view.missions ??= l.missions.map(() => false);
  view.q ??= 0;
  view.score ??= { good: 0, earned: 0, bonus: 0 };
  view.step ??= "hook";
  STEPS[view.step](l);
}
function shell(l, full, body, foot) {
  const steps = flow(l).slice(0, -1), now = view.step === "result" ? steps.length : steps.indexOf(view.step);
  app.innerHTML = `<div class="lesson${full ? " full" : ""}"><header class="lhead"><div class="wrap"><button data-back aria-label="Darsni yopish">${icon.close}</button>
    <div class="steps" role="img" aria-label="${Math.min(now + 1, steps.length)}-bosqich, jami ${steps.length} ta">${steps.map((_, i) => `<i class="${i <= now ? "on" : ""}"></i>`).join("")}</div></div></header>
    <div class="lbody"><div class="wrap">${body}</div></div><footer class="lfoot"><div class="wrap">${foot}</div></footer></div>`;
  $("[data-back]", app).onclick = back;
}
const step = (name) => go("lesson", { ...view, step: name });

function hook(l) {
  shell(l, true, `<div class="hook">${heroArt[l.art]()}<h1>${l.hook}</h1><p>${l.video ? "Avval taxmin qiling, keyin videoni ko‘ring." : "Avval taxmin qiling, keyin birga tekshiramiz."}</p>
    <div class="pick">${l.guess.options.map((o, i) => `<button data-i="${i}" aria-pressed="false">${o}</button>`).join("")}</div></div>`,
  `<button class="btn" data-next disabled>${l.video ? `Videoni ko‘rish, ${clock(l.video.sec)} ${icon.play}` : `Tekshirib ko‘rish ${icon.next}`}</button>`);
  if (l.video) prepare(l.id);
  openSim(l).catch(() => {});
  leave = animate(app);
  const next = $("[data-next]", app);
  $$("[data-i]", app).forEach((b) => (b.onclick = () => {
    haptic.tap();
    view.guess = +b.dataset.i;
    $$("[data-i]", app).forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    next.disabled = false;
  }));
  next.onclick = () => step(l.video ? "watch" : "experiment");
}

function watch(l) {
  shell(l, false, `<div class="cinema"></div>`, `<div class="tape"></div><button class="btn line" data-next>Videosiz davom etish</button>`);
  $(".lesson", app).classList.add("watch");
  const next = $("[data-next]", app), again = view.again;
  if (again) next.textContent = "Tushuntirishga qaytish";
  next.onclick = () => go("lesson", { ...view, again: false, step: again ? "explain" : "experiment" });
  leave = player($(".cinema", app), $(".tape", app), { id: l.id, sec: l.video.sec, onEnd() {
    if (again) return;
    next.className = "btn";
    next.innerHTML = `Endi o‘zim sinab ko‘raman ${icon.next}`;
  } });
}

function experiment(l) {
  shell(l, false, `<h2 class="try">${l.tryTitle}</h2><div class="mission" role="status"></div><div class="stage"></div>`, `<button class="btn" data-next></button>`);
  const bar = $(".mission", app), next = $("[data-next]", app);
  const draw = () => {
    const at = view.missions.indexOf(false), all = at < 0;
    bar.className = `mission${all ? " ok" : ""}`;
    bar.innerHTML = `<i>${all ? icon.check : at + 1}</i><p>${all ? "Hammasi bajarildi. Endi sababini ko‘ramiz." : l.missions[at]}</p>${l.missions.length > 1 && !all ? `<small>${at + 1}/${l.missions.length}</small>` : ""}`;
    next.className = all ? "btn" : "btn line";
    next.innerHTML = all ? `Nega shunday? ${icon.next}` : "Tajribasiz davom etish";
  };
  next.onclick = () => step("explain");
  document.querySelector(".lesson").classList.add("lab");
  // Dars qayta ochilganda topshiriqlar boshidan boshlanadi: simulyator ham boshidan
  view.missions = l.missions.map(() => false);
  draw();
  const mine = ticket, stage = $(".stage", app);
  openSim(l).then((sim) => {
    if (mine !== ticket) return;
    leave = sim(stage, {
      solve(i) {
        if (view.missions[i]) return;
        view.missions[i] = true;
        haptic.ok();
        draw();
        bar.classList.add("flash");
        setTimeout(() => bar.classList.remove("flash"), 700);
      },
    });
  }).catch(() => { if (mine === ticket) failed(stage, () => step("experiment")); });
}

function explain(l) {
  const g = l.guess, mine = view.guess;
  const verdict = mine === undefined ? "" : mine === g.right
    ? `<p class="guess"><b>Taxminingiz to‘g‘ri chiqdi:</b> “${g.options[mine]}”.</p>`
    : `<p class="guess">Siz “${g.options[mine]}” deb taxmin qildingiz. <b>To‘g‘ri javob: “${g.options[g.right]}”.</b></p>`;
  const film = l.video ? `<button class="replay" data-film><img src="video/${l.id}.jpg" alt="" width="54" height="96"><span><b>Videoni qayta ko‘rish</b><small>${clock(l.video.sec)}, ovozli animatsiya</small></span>${icon.play}</button>` : "";
  shell(l, false, `${verdict}${film}<div class="why">${l.why.map((w) => `<section><figure>${figs[w.fig]()}</figure><h3>${w.title}</h3><p>${w.text}</p></section>`).join("")}</div>${l.note ? `<p class="note">${l.note}</p>` : ""}${bookLink()}`,
    `<button class="btn" data-next>Testga o‘tish ${icon.next}</button>`);
  leave = animate(app);
  bindBook();
  $("[data-next]", app).onclick = () => step("quiz");
  $("[data-film]", app)?.addEventListener("click", () => go("lesson", { ...view, again: true, step: "watch" }));
}

// Darsdan shu mavzuning darslik bobiga o'tish. Orqaga qaytganda dars o'sha joyidan davom etadi.
const bookLink = () => `<button class="replay" data-book><i>${icon.book}</i><span><b>Darslikda to‘liq o‘qish</b><small>Misollar, jadvallar va hisoblagichlar bilan</small></span>${icon.next}</button>`;
function bindBook() {
  openBook().catch(() => {});
  $("[data-book]", app).onclick = () => { haptic.tap(); go("chapter", { id: view.id, from: "lesson", lesson: { ...view } }); };
}

function quiz(l) {
  const item = l.quiz[view.q], last = view.q === l.quiz.length - 1;
  shell(l, false, `<div class="quiz"><p class="count">${view.q + 1}-savol, jami ${l.quiz.length} ta</p><h2>${esc(item.q)}</h2>${item.code ? `<pre>${esc(item.code)}</pre>` : ""}
    <div class="pick">${item.options.map((o, i) => `<button data-i="${i}"><i></i><span>${esc(o)}</span></button>`).join("")}</div><div class="answer" role="status"></div></div>`,
  `<button class="btn" data-next disabled>Javobni tanlang</button>`);
  const buttons = $$("[data-i]", app), next = $("[data-next]", app), mine = ticket;
  buttons.forEach((b) => (b.onclick = async () => {
    buttons.forEach((x) => (x.disabled = true));
    b.classList.add("wait");
    let r;
    try {
      r = await call("answer", { question: item.id, choice: +b.dataset.i });
    } catch (err) {
      if (mine !== ticket) return;
      buttons.forEach((x) => (x.disabled = false));
      b.classList.remove("wait");
      toast(err.type === "ENDPOINT_ERROR" ? err.message : "Internet uzildi. Javobni yana bir marta bosing.");
      return;
    }
    // Ball serverda yozildi: a'zo sahifadan chiqib ketgan bo'lsa ham holatni yangilaymiz
    data.me.points = r.points;
    data.me.rank = r.rank;
    if (r.bonus && !isDone(l.id)) data.done.push(l.id);
    if (mine !== ticket) return;
    view.score.good += r.ok ? 1 : 0;
    view.score.earned += r.earned + r.bonus;
    view.score.bonus += r.bonus;
    r.ok ? haptic.ok() : haptic.no();
    b.classList.remove("wait");
    b.classList.add(r.ok ? "right" : "wrong");
    $("i", b).innerHTML = r.ok ? icon.check : icon.cross;
    if (!r.ok) { buttons[r.right].classList.add("right"); $("i", buttons[r.right]).innerHTML = icon.check; }
    const a = $(".answer", app);
    a.classList.add(r.ok ? "ok" : "no");
    a.innerHTML = `<b>${r.ok ? (r.earned ? `To‘g‘ri, +${r.earned} ball` : "To‘g‘ri") : "Bu safar emas"}</b>${esc(r.why)}`;
    next.disabled = false;
    next.innerHTML = last ? `Natijani ko‘rish ${icon.next}` : `Keyingi savol ${icon.next}`;
    next.onclick = () => (last ? step("result") : go("lesson", { ...view, q: view.q + 1 }));
    a.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }));
}

function result(l) {
  const s = view.score, t = track(l.track), nextId = nextLesson(l.id);
  const n = l.quiz.length;
  refresh();
  shell(l, true, `<div class="done"><p>${l.title}</p><div class="big tn">${s.earned ? `+${s.earned}` : `${s.good}/${n}`}</div>
    <h2>${s.earned ? `ball. ${n} tadan ${s.good} tasi to‘g‘ri` : "to‘g‘ri. Takrorlash uchun yangi ball yo‘q"}</h2>${leds(t, s.bonus ? l.id : null)}
    <section><h3>Amalda sinang</h3><p>${l.task}</p></section>
    <section><h3>Darslikda</h3><button class="inbook" data-book>${icon.book}<span>${l.title}: to‘liq bob</span></button></section>
    <section><h3>Chuqurroq o‘rganish</h3>${l.links.map((a) => `<a href="${esc(a.url)}" data-out rel="noopener" target="_blank">${icon.out}<span>${a.label}</span></a>`).join("")}</section></div>`,
  `${nextId ? `<button class="btn" data-start>Keyingi: ${LESSONS[nextId].title} ${icon.next}</button>` : ""}<button class="btn line" data-home style="margin-top:10px">${s.good < n ? "Shu darsni takrorlash" : "Bosh sahifaga"}</button>`);
  bindBook();
  $("[data-start]", app)?.addEventListener("click", () => go("lesson", { id: nextId }));
  $("[data-home]", app).onclick = () => (s.good < n ? go("lesson", { id: l.id, step: "quiz", from: view.from }) : go("home"));
  $$("[data-out]", app).forEach((a) => (a.onclick = (e) => { if (tg) { e.preventDefault(); openLink(a.href); } }));
  haptic.ok();
}

/* ---------- Reyting ---------- */
async function rating() {
  view.period ??= "week";
  const mine = ticket;
  app.innerHTML = `<div class="page"><div class="wrap"><div class="head"><h1>Reyting</h1></div>
    <div class="seg" role="group" aria-label="Davr">${[["week", "Shu hafta"], ["all", "Hammasi"]].map(([id, n]) => `<button data-p="${id}" aria-pressed="${id === view.period}">${n}</button>`).join("")}</div>
    <div class="rows" aria-live="polite"><p class="soft" style="padding:20px 0">Yuklanmoqda…</p></div>
    <section class="legend"><b>O‘rinlar rezistor kodi bilan belgilangan.</b> Haqiqiy rezistordagi halqalar ham xuddi shu raqamlarni bildiradi.
      <div>${CODE.map((c, i) => `<span><i style="background:${c}"></i>${i} ${CODE_NAMES[i]}</span>`).join("")}</div></section>${demoNote()}</div></div>${nav("rating")}`;
  bindNav();
  $$("[data-p]", app).forEach((b) => (b.onclick = () => go("rating", { period: b.dataset.p })));
  try {
    const r = await call("rating", { period: view.period });
    if (mine !== ticket) return;
    const top = Math.max(1, ...r.rows.map((x) => x.points));
    $(".rows", app).innerHTML = `<ol>${r.rows.map((m) => `<li class="${m.id === r.me ? "me" : ""}"><span class="rank tn"><span>${m.rank}</span>${rankMark(m.rank)}</span>${avatar(m)}
      <span><b>${esc(m.name)}${m.id === r.me ? " (siz)" : ""}</b><small>${m.lessons ? `${m.lessons} ta dars` : view.period === "week" ? "bu hafta dars tugatmagan" : "hali dars tugatmagan"}</small><span class="meter" aria-hidden="true" style="display:block"><i style="width:${(m.points / top) * 100}%"></i></span></span>
      <span class="pt tn">${m.points}</span></li>`).join("")}</ol>`;
  } catch { if (mine === ticket) failed($(".rows", app), () => go("rating", { period: view.period })); }
}
function failed(el, again) {
  el.innerHTML = `<p style="padding:16px 0">Ma’lumot kelmadi. Internetni tekshiring.</p><button class="btn small line">Yana urinish</button>`;
  $("button", el).onclick = again;
}

/* ---------- Jamoa ---------- */
async function team() {
  const mine = ticket;
  app.innerHTML = `<div class="page"><div class="wrap"><div class="head"><h1>Jamoa</h1></div><div class="body"><p class="soft">Yuklanmoqda…</p></div></div></div>${nav("team")}`;
  bindNav();
  let r;
  try { r = await call("team"); } catch { if (mine === ticket) failed($(".body", app), () => go("team")); return; }
  if (mine !== ticket) return;
  const size = r.members.length, today = r.days.at(-1).n, max = Math.max(1, ...r.days.map((d) => d.n));
  $(".body", app).innerHTML = `
    <section class="sect" style="padding-top:0"><h2>${today === size && size > 1 ? "Bugun hamma kirdi" : `Bugun ${size} kishidan ${today} tasi kirdi`}</h2><p>Oxirgi 14 kun, har kuni necha kishi kirgani</p>
      <div class="days">${r.days.map((d, i) => `<div class="${i === 13 ? "today" : ""}"><span class="tn">${d.n || ""}</span><i style="height:${(d.n / max) * 92}px"></i><span>${+d.day.slice(8)}</span></div>`).join("")}</div></section>
    <section class="sect"><h2>Kim qachon kirdi</h2><p>Batafsil ko‘rish uchun ismni bosing</p>
      <ul class="who">${r.members.map((m, i) => `<li><button data-m="${i}">${avatar(m)}<span><b>${esc(m.name)}${m.id === r.me ? " (siz)" : ""}</b><small>${ago(m.seenAt)}</small></span><span class="mini tn"><b>${m.lessons.length}/${PATH.length}</b><small>dars</small></span><span class="mini tn"><b>${percent(m.accuracy)}</b><small>aniqlik</small></span></button></li>`).join("")}</ul></section>
    <section class="sect"><h2>Yo‘nalishlar bo‘yicha</h2><p>Jamoa darslarning qancha qismini tugatgan</p>
      <ul class="bars">${TRACKS.map((t) => { const n = r.members.reduce((a, m) => a + m.lessons.filter((l) => t.lessons.includes(l)).length, 0), p = Math.round((n / (t.lessons.length * size)) * 100); return `<li data-track="${t.id}"><span>${t.name}</span><span class="meter"><i style="width:${p}%"></i></span><span class="tn">${p}%</span></li>`; }).join("")}</ul></section>
    ${r.hard.length ? `<section class="sect"><h2>Eng ko‘p xato qilingan savollar</h2><p>Birinchi urinishda necha foiz a’zo to‘g‘ri topgani</p><ul class="hard">${r.hard.map((h) => { const l = LESSONS[h.question.split("-")[0]], q = l?.quiz.find((x) => x.id === h.question); return q ? `<li><span>${esc(q.q)}<br><small>${l.title}, ${h.answers} kishi javob bergan</small></span><b class="tn">${h.good}%</b></li>` : ""; }).join("")}</ul></section>` : ""}
    ${data.me.role === "admin" ? `<section class="box"><h2>Yangi a’zo qo‘shish</h2>${data.invite
      ? `<p>Havolani jamoadoshingizga yuboring. U botda “Start”ni bossa, a’zo bo‘ladi.</p><code></code><div class="row"><button class="btn small" data-copy>Nusxa olish</button><button class="btn small line" data-renew>Havolani yangilash</button></div>`
      : `<p style="margin:0">Bot ishga tushganda taklif havolasi shu yerda chiqadi. Uni faqat rahbar ko‘radi.</p>`}</section>` : ""}${demoNote()}`;
  $$("[data-m]", app).forEach((b) => (b.onclick = () => person(r.members[+b.dataset.m], r)));
  if (data.invite) {
    $(".box code", app).textContent = data.invite;
    $("[data-copy]", app).onclick = async () => {
      try { await navigator.clipboard.writeText(data.invite); toast("Havola nusxalandi"); } catch { toast("Nusxa olinmadi. Havolani bosib turib belgilang."); }
    };
    $("[data-renew]", app).onclick = async () => {
      try { data.invite = (await call("admin", { action: "renewInvite" })).invite; $(".box code", app).textContent = data.invite; toast("Yangi havola tayyor, eskisi endi ishlamaydi"); } catch { toast("Havola yangilanmadi. Yana urinib ko‘ring."); }
    };
  }
}
function person(m, r) {
  const el = document.createElement("div");
  el.className = "sheet";
  const canRemove = data.me.role === "admin" && m.id !== r.me && !demo;
  el.innerHTML = `<div role="dialog" aria-modal="true" aria-label="${esc(m.name)}"><div class="who">${avatar(m)}<div><h2>${esc(m.name)}</h2><span class="soft">${ago(m.seenAt)}${m.streak > 1 ? `, ketma-ket ${m.streak} kun` : ""}</span></div></div>
    <div class="facts"><div><b class="tn">${m.points}</b><span>ball</span></div><div><b class="tn">${percent(m.accuracy)}</b><span>birinchi urinishda to‘g‘ri</span></div><div><b class="tn">${m.visits}</b><span>kun kirgan</span></div></div>
    <ul class="bars">${TRACKS.map((t) => { const n = m.lessons.filter((l) => t.lessons.includes(l)).length; return `<li data-track="${t.id}"><span>${t.name}</span><span class="meter"><i style="width:${(n / t.lessons.length) * 100}%"></i></span><span class="tn">${n}/${t.lessons.length}</span></li>`; }).join("")}</ul>
    <div class="row">${canRemove ? `<button class="btn small line" data-remove>Jamoadan chiqarish</button>` : ""}<button class="btn small" data-close>Yopish</button></div></div>`;
  const close = () => { el.remove(); removeEventListener("keydown", key); };
  const key = (e) => e.key === "Escape" && close();
  addEventListener("keydown", key);
  el.onclick = (e) => { if (e.target === el) close(); };
  $("[data-close]", el).onclick = close;
  $("[data-remove]", el)?.addEventListener("click", async (e) => {
    const b = e.currentTarget;
    if (!b.dataset.sure) { b.dataset.sure = "1"; b.textContent = "Natijalari ham o‘chadi. Tasdiqlaysizmi?"; return; }
    b.disabled = true;
    try { data.invite = (await call("admin", { action: "remove", id: m.id })).invite; close(); toast(`${m.name} jamoadan chiqarildi`); go("team"); } catch { b.disabled = false; toast("Chiqarib bo‘lmadi. Yana urinib ko‘ring."); }
  });
  document.body.append(el);
  $("[data-close]", el).focus();
}

/* ---------- Ishga tushirish ---------- */
const SCREENS = { home, track: trackPage, lesson, library: () => library(shared()), chapter: () => chapter(shared()), rating, team };
const state = (title, text, button) => {
  app.innerHTML = `<div class="state"><h1>${title}</h1><p>${text}</p>${button ? `<button class="btn">${button}</button>` : ""}</div>`;
  if (button) $("button", app).onclick = boot;
};
async function refresh() {
  try { data = await call("bootstrap"); } catch { /* keyingi ochilishda yangilanadi */ }
}
async function boot() {
  if (!demo && !tg) return state("Telegram’da oching", "O‘rgan Telegram ichida ishlaydi. Botga kiring va “O‘rganishni boshlash” tugmasini bosing.");
  try {
    data = await call("bootstrap");
  } catch (err) {
    if (err.parameters?.code === "NEED_INVITE") return state("Taklif havolasi kerak", "Bu jamoaning yopiq ilovasi. Jamoa rahbaridan havolani so‘rang va o‘sha havola orqali kiring.");
    return state("Ulanib bo‘lmadi", "Internetni tekshiring va yana urinib ko‘ring.", "Yana urinish");
  }
  go("home");
}
setup(back);
boot();
