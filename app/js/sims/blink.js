// Blink dasturini qatorma-qator bajaradigan "chip".
import { $, $$, loop, icon } from "../ui.js";
import { chip, led, resistor } from "../art.js";

const SETUP = 1, LOOP = 4, ORDER = [1, 4, 5, 6, 7];

export default function mount(root, { solve }) {
  const s = { line: -1, on: false, ms: 1000, run: false, wait: 0, stage: 0, flips: 0, trace: [] };
  const lines = () => [
    "void setup() {",
    "  pinMode(13, OUTPUT);",
    "}",
    "void loop() {",
    "  digitalWrite(13, HIGH);",
    `  delay(${s.ms});`,
    "  digitalWrite(13, LOW);",
    `  delay(${s.ms});`,
    "}",
  ];
  root.innerHTML = `<div class="sim">
    <div class="code" aria-label="Dastur kodi">${lines().map((l, i) => `<div data-l="${i}"></div>`).join("")}</div>
    <svg viewBox="0 0 360 172" role="img" aria-label="Mikrokontroller, 13-oyoq va LED">
      <path d="M104 62H232V88H250" class="w" stroke="var(--line)" stroke-width="6" fill="none" stroke-linejoin="round"/><path d="M264 80V104H40V88" stroke="var(--ink)" stroke-width="5" fill="none" stroke-linejoin="round"/>
      <g transform="translate(62 58)">${chip(58, "CPU", 6)}</g>
      <rect x="104" y="50" width="40" height="24" rx="6" fill="var(--bg)" stroke="var(--ink)" stroke-width="2"/><text x="124" y="67" text-anchor="middle" font-size="15" font-weight="600" fill="var(--ink)">13</text>
      <g transform="translate(196 62) scale(.46)">${resistor([2, 2, 1])}</g>
      <text class="lv" x="188" y="48" text-anchor="middle" font-size="15" font-weight="600" fill="var(--ink)"></text>
      <circle class="halo" cx="257" cy="34" r="46" fill="#ff5a4a" opacity="0"/>
      <g transform="translate(257 46) scale(.800)" class="lamp"></g>
      <g><text x="16" y="131" font-size="13" font-weight="500" fill="var(--soft)">13-oyoqdagi kuchlanish</text><path d="M16 164H344" stroke="var(--line)" stroke-width="2"/><path class="sig" d="" stroke="#cf2a2a" stroke-width="3.500" fill="none" stroke-linejoin="round"/></g>
    </svg>
    <div class="ctls">
      <p class="say" role="status" style="padding:0"></p>
      <div class="row"><button class="btn small step">Keyingi qator</button><button class="btn small line run"></button></div>
      <div class="ctl"><label for="bl-ms">Pauza <output></output></label><input type="range" id="bl-ms" min="100" max="2000" step="100"></div>
    </div></div>`;
  const range = $("input", root);

  const SAY = {
    1: "13-oyoq chiqish qilib sozlandi. Bu faqat bir marta bajariladi.",
    4: "HIGH: oyoqda 5 V paydo bo‘ldi, LED yondi.",
    5: "Kutish. Oyoq holati o‘zgarmaydi, LED yonib turibdi.",
    6: "LOW: kuchlanish nolga tushdi, LED o‘chdi.",
    7: "Kutish. Keyin loop() yana boshidan boshlanadi.",
  };

  function draw() {
    const text = lines();
    $$("[data-l]", root).forEach((el, i) => {
      el.textContent = text[i];
      el.classList.toggle("on", i === s.line);
      if (i === s.line && s.run && s.wait > 0 && (i === 5 || i === 7)) {
        const bar = document.createElement("i");
        bar.className = "wait";
        bar.style.width = `${(1 - s.wait / s.ms) * 100}%`;
        el.append(bar);
      }
    });
    $(".lamp", root).innerHTML = led({ on: s.on ? 1 : 0 });
    $(".halo", root).setAttribute("opacity", s.on ? 0.3 : 0);
    $$(".w", root).forEach((w) => w.setAttribute("stroke", s.on ? "#cf2a2a" : "#9aa0a5"));
    $(".lv", root).textContent = s.on ? "5 V" : "0 V";
    $(".say", root).textContent = s.line < 0 ? "Dastur Flash xotirada kutib turibdi." : SAY[s.line];
    $(".run", root).innerHTML = s.run ? `${icon.pause}To‘xtatish` : `${icon.play}Avtomatik`;
    $("output", root).textContent = `${s.ms} ms`;
    range.value = s.ms;
  }
  function signal() {
    const w = 328, span = 60;
    const pts = s.trace.slice(-span);
    let d = "";
    pts.forEach((v, i) => { const x = 16 + (i / span) * w, y = v ? 140 : 162; d += i ? `H${x.toFixed(1)}V${y}` : `M${x.toFixed(1)} ${y}`; });
    $(".sig", root).setAttribute("d", d);
  }
  function step() {
    const at = ORDER.indexOf(s.line);
    s.line = at < 0 ? SETUP : at === ORDER.length - 1 ? LOOP : ORDER[at + 1];
    if (s.line === 4 || s.line === 6) {
      s.on = s.line === 4;
      s.flips++;
      if (s.on && !s.run && s.stage === 0) { s.stage = 1; solve(0); s.flips = 0; }
    }
    s.wait = s.line === 5 || s.line === 7 ? s.ms : 280;
    if (!s.run) for (let i = 0; i < 5; i++) s.trace.push(s.on);
    signal();
    draw();
  }
  $(".step", root).onclick = () => { s.run = false; step(); };
  $(".run", root).onclick = () => { s.run = !s.run; s.flips = 0; if (s.run && s.line < 0) step(); draw(); };
  range.oninput = () => { s.ms = +range.value; s.wait = Math.min(s.wait, s.ms); s.flips = 0; draw(); };
  draw();

  let sample = 0;
  const stop = loop((dt) => {
    if (!s.run) return;
    s.wait -= dt;
    sample += dt;
    if (sample > 50) { sample = 0; s.trace.push(s.on); if (s.trace.length > 200) s.trace.splice(0, 100); signal(); }
    if (s.wait <= 0) step();
    else if (s.line === 5 || s.line === 7) { const bar = $(".wait", root); if (bar) bar.style.width = `${(1 - s.wait / s.ms) * 100}%`; else draw(); }
    if (s.stage === 1 && s.ms <= 200 && s.flips >= 6) { s.stage = 2; solve(1); }
  });
  return stop;
}
