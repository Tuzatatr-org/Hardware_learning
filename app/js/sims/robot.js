// Robot faqat berilgan buyruqlarni tartib bilan bajaradi.
import { $, $$, icon } from "../ui.js";
import { robot } from "../art.js";

const N = 5, C = 60;
const DIR = [[0, -1], [1, 0], [0, 1], [-1, 0]]; // tepa, o'ng, past, chap
export const LEVELS = [
  { start: [0, 4, 0], goal: [2, 1], walls: [[0, 2], [1, 2], [3, 2], [2, 4], [3, 0], [0, 0]], program: "", max: 12 },
  { start: [4, 4, 3], goal: [1, 1], walls: [[4, 2], [3, 2], [1, 3], [0, 4], [2, 0], [0, 1]], program: "FFRFFFRF", max: 8, fixed: true },
];
const LABEL = { F: "Oldinga", L: "Chapga buril", R: "O‘ngga buril" };
const SHORT = { F: "Oldinga", L: "Chapga<br>buril", R: "O‘ngga<br>buril" };
const IC = { F: icon.up, L: icon.left, R: icon.right };

// Dasturni hisoblab chiqadi: har qadamdan keyingi holatlar ro'yxati.
export function simulate(level, program) {
  let [x, y, d] = level.start;
  const steps = [];
  for (const c of program) {
    let crash = false;
    if (c === "L") d = (d + 3) % 4;
    else if (c === "R") d = (d + 1) % 4;
    else {
      const nx = x + DIR[d][0], ny = y + DIR[d][1];
      crash = nx < 0 || ny < 0 || nx >= N || ny >= N || level.walls.some(([a, b]) => a === nx && b === ny);
      if (!crash) { x = nx; y = ny; }
    }
    steps.push({ x, y, d, crash });
    if (crash) break;
    if (x === level.goal[0] && y === level.goal[1]) break;
  }
  return steps;
}

export default function mount(root, { solve }) {
  let lv = 0, prog = [], sel = -1, timer = 0, now = -1, busy = false, angle = 0;
  root.innerHTML = `<div class="sim"><svg class="map" viewBox="0 0 316 316" role="img" aria-label="Robot maydoni"><g transform="translate(8 8)">
      <rect width="300" height="300" rx="10" fill="var(--bg)"/>
      <g class="cells"></g><g class="goal"></g><g class="bot" style="transition:transform .3s"></g></g></svg>
    <div class="ctls"><p class="say" role="status" style="padding:0"></p><div class="prog" aria-label="Dastur"></div>
      <div class="cmds">${["L", "F", "R"].map((c) => `<button data-c="${c}">${IC[c]}<span>${SHORT[c]}</span></button>`).join("")}<button class="alt" data-del>${icon.del}<span>O‘chirish</span></button></div>
      <button class="btn small go" style="width:100%">${icon.play}Ishga tushirish</button></div></div>`;
  const say = $(".say", root), bot = $(".bot", root), box = $(".prog", root);

  const place = (p) => { bot.style.transform = `translate(${p.x * C + 30}px, ${p.y * C + 32}px) rotate(${angle}deg)`; };
  function reset() {
    clearTimeout(timer);
    busy = false; now = -1;
    const [x, y, d] = LEVELS[lv].start;
    angle = d === 3 ? -90 : d * 90;
    place({ x, y });
  }
  function load() {
    const L = LEVELS[lv];
    prog = [...L.program];
    sel = -1;
    let cells = "";
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      const wall = L.walls.some(([a, b]) => a === x && b === y);
      cells += wall
        ? `<g transform="translate(${x * C + 5} ${y * C + 5})"><rect width="50" height="50" rx="6" fill="#b98a55"/><rect y="38" width="50" height="12" rx="6" fill="#93683a"/><path d="M25 1v36M4 14h42" stroke="#93683a" stroke-width="3"/></g>`
        : `<rect x="${x * C + 3}" y="${y * C + 3}" width="54" height="54" rx="7" fill="var(--fill)"/>`;
    }
    $(".cells", root).innerHTML = cells;
    $(".goal", root).innerHTML = `<g transform="translate(${L.goal[0] * C + 30} ${L.goal[1] * C + 30})"><rect x="-21" y="-21" width="42" height="42" rx="9" fill="#1f9a52"/><path d="M3-14L-9 3h8l-2 12L10-3H2z" fill="#ffe45c"/></g>`;
    bot.innerHTML = robot;
    say.textContent = lv === 0 ? "Robot hozir tepaga qarab turibdi. Buyruqlarni tartib bilan bosing." : "Dastur tayyor, lekin robot yetib bormayapti. Avval ishga tushirib ko‘ring.";
    reset();
    draw();
  }
  function draw() {
    box.innerHTML = prog.map((c, i) => `<button data-i="${i}" class="${i === now ? "now" : ""}" aria-pressed="${i === sel}" aria-label="${i + 1}-buyruq: ${LABEL[c]}">${IC[c]}</button>`).join("") || `<span class="soft" style="align-self:center">Dastur bo‘sh</span>`;
    $$("[data-i]", box).forEach((b) => (b.onclick = () => { if (busy) return; sel = sel === +b.dataset.i ? -1 : +b.dataset.i; reset(); if (sel >= 0) say.textContent = "Endi pastdan yangi buyruqni bosing, u almashadi."; draw(); }));
  }
  $$("[data-c]", root).forEach((b) => (b.onclick = () => {
    if (busy) return;
    reset();
    if (sel >= 0) { prog[sel] = b.dataset.c; sel = -1; }
    else if (LEVELS[lv].fixed) { say.textContent = "Avval dasturdagi shubhali buyruqni bosib tanlang."; return; }
    else if (prog.length < LEVELS[lv].max) prog.push(b.dataset.c);
    else say.textContent = `Ko‘pi bilan ${LEVELS[lv].max} ta buyruq sig‘adi.`;
    draw();
  }));
  $("[data-del]", root).onclick = () => {
    if (busy) return;
    reset();
    if (LEVELS[lv].fixed) { prog = [...LEVELS[lv].program]; sel = -1; say.textContent = "Dastur boshlang‘ich holatiga qaytdi."; }
    else if (sel >= 0) { prog.splice(sel, 1); sel = -1; }
    else prog.pop();
    draw();
  };
  $(".go", root).onclick = () => {
    if (busy || !prog.length) return;
    reset();
    sel = -1; busy = true;
    const steps = simulate(LEVELS[lv], prog);
    let i = 0;
    const tick = () => {
      if (i >= steps.length) {
        busy = false; now = -1; draw();
        const last = steps.at(-1), g = LEVELS[lv].goal;
        if (last.x === g[0] && last.y === g[1]) win();
        else say.textContent = "Buyruqlar tugadi, lekin robot yetib bormadi. Yana nima yetishmayapti?";
        return;
      }
      const st = steps[i];
      now = i;
      if (prog[i] === "L") angle -= 90;
      if (prog[i] === "R") angle += 90;
      place(st);
      draw();
      if (st.crash) {
        say.textContent = `${i + 1}-buyruqda robot to‘siqqa urildi. U faqat aytganingizni qildi.`;
        $("svg", root).classList.remove("shake"); void root.offsetWidth; $("svg", root).classList.add("shake");
        busy = false;
        return;
      }
      i++;
      timer = setTimeout(tick, 420);
    };
    say.textContent = "Bajarilyapti…";
    timer = setTimeout(tick, 200);
  };
  function win() {
    solve(lv);
    if (lv === 0) {
      say.textContent = "Yetib keldi! Endi boshqa odam yozgan dasturni tuzatamiz.";
      busy = true;
      timer = setTimeout(() => { lv = 1; load(); }, 1700);
    } else say.textContent = "Topdingiz! Bitta noto‘g‘ri buyruq butun yo‘lni buzgan edi.";
  }
  load();
  return () => clearTimeout(timer);
}
