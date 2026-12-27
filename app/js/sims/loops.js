// for siklining uchta soni va 10 ta LED.
import { $, $$, icon } from "../ui.js";

const GOALS = [
  [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
  [0, 2, 4, 6, 8],
  [7, 8, 9],
];
const LIM = { from: [0, 9], to: [0, 11], step: [0, 4] };
const NAME = { from: "Boshlanish", to: "Chegara", step: "Qadam" };

export default function mount(root, { solve }) {
  const s = { from: 0, to: 5, step: 1 };
  let stage = 0, lit = new Set(), i = null, timer = 0, run = false, msg = "Uchta sonni o‘zgartiring va ishga tushiring.";
  root.innerHTML = `<div class="sim"><pre class="code"></pre>
    <svg viewBox="0 0 360 112" role="img" aria-label="0 dan 9 gacha raqamlangan 10 ta LED"></svg>
    <div class="ctls" style="padding-top:0"><p class="say" role="status" style="padding:0"></p>
      <div class="tri">${Object.keys(NAME).map((k) => `<div><span class="lab">${NAME[k]}</span><div class="stepper"><button data-k="${k}" data-d="-1" aria-label="${NAME[k]}: kamaytirish">${icon.minus}</button><b></b><button data-k="${k}" data-d="1" aria-label="${NAME[k]}: oshirish">${icon.plus}</button></div></div>`).join("")}</div>
      <button class="btn small go" style="width:100%"></button></div></div>`;

  function draw() {
    const hi = (v) => `<span style="color:#ffe45c;font-weight:700">${v}</span>`;
    $(".code", root).innerHTML = `<div>for (int i = ${hi(s.from)}; i &lt; ${hi(s.to)}; i = i + ${hi(s.step)}) {</div><div>  yoq(i);</div><div>}</div>`;
    const goal = GOALS[Math.min(stage, 2)];
    let out = "";
    for (let n = 0; n < 10; n++) {
      const x = 26 + n * 34.200, on = lit.has(n), want = stage < 3 && goal.includes(n);
      out += `<g transform="translate(${x.toFixed(1)} 40)">${on ? '<circle r="22" fill="#ff5a4a" opacity=".3"/>' : ""}${want ? '<circle r="15" fill="none" stroke="var(--ink)" stroke-width="2" stroke-dasharray="4 3.500"/>' : ""}<circle r="11.500" fill="${on ? "#ff3b2f" : "#8f2f2b"}"/><path d="M-6-3a7 7 0 0 1 5-5" stroke="#fff9" stroke-width="2.500" fill="none" stroke-linecap="round"/><text y="40" text-anchor="middle" font-size="16" font-weight="${i === n ? 700 : 500}" fill="${i === n ? "var(--accent)" : "var(--ink)"}">${n}</text></g>`;
    }
    out += stage < 3 ? `<text x="180" y="106" text-anchor="middle" font-size="13" fill="var(--soft)">Uzuq halqa: shu LEDlar yonishi kerak</text>` : "";
    $("svg", root).innerHTML = out;
    $$(".stepper", root).forEach((el, n) => ($("b", el).textContent = Object.values(s)[n]));
    $(".say", root).textContent = msg;
    $(".go", root).innerHTML = run ? `${icon.pause}To‘xtatish` : `${icon.play}Ishga tushirish`;
  }
  function halt(text) { run = false; clearTimeout(timer); i = null; if (text) msg = text; draw(); }
  function finish() {
    const goal = GOALS[stage];
    if (!goal) return halt("Sikl tugadi. Endi xohlagancha tajriba qiling.");
    const same = goal.length === lit.size && goal.every((n) => lit.has(n));
    if (same) {
      solve(stage++);
      return halt(stage < 3 ? "Aynan kerakli LEDlar yondi. Keyingi naqshga o‘ting." : "Uchala naqsh ham bitta qator kod bilan chiqdi.");
    }
    const miss = goal.filter((n) => !lit.has(n)), extra = [...lit].filter((n) => !goal.includes(n));
    halt(!lit.size ? "Birorta LED yonmadi: shart boshidayoq “yo‘q” bo‘ldi." : miss.length ? `Yetishmayapti: ${miss.join(", ")}.${extra.length ? ` Ortiqcha: ${extra.join(", ")}.` : ""}` : `Ortiqcha yondi: ${extra.join(", ")}.`);
  }
  function start() {
    lit = new Set(); run = true; i = s.from;
    let turns = 0;
    const tick = () => {
      if (!(i < s.to)) { msg = `i = ${i}: ${i} < ${s.to}? Yo‘q, sikl tugadi.`; draw(); timer = setTimeout(finish, 700); return; }
      if (i > 9) return halt(`i = ${i}: bunday raqamli LED yo‘q. Chegarani tekshiring.`);
      lit.add(i);
      msg = `i = ${i}: ${i} < ${s.to}? Ha, ${i}-LED yonadi.`;
      draw();
      if (s.step === 0 && ++turns > 5) return halt("Qadam 0, shuning uchun i o‘zgarmayapti. Bu sikl hech qachon tugamaydi!");
      timer = setTimeout(() => { i += s.step; tick(); }, 380);
    };
    tick();
  }
  $$(".stepper button", root).forEach((b) => (b.onclick = () => {
    const k = b.dataset.k, [lo, hi] = LIM[k];
    if (run) halt();
    s[k] = Math.max(lo, Math.min(hi, s[k] + +b.dataset.d));
    lit = new Set();
    msg = `Hozir: ${s.from} dan boshlab, ${s.to} ga yetguncha, har safar ${s.step} qo‘shiladi.`;
    draw();
  }));
  $(".go", root).onclick = () => (run ? halt("To‘xtatildi.") : start());
  draw();
  return () => clearTimeout(timer);
}
