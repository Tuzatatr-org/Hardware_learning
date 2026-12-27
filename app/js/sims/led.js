// Manba, rezistor va LED. Tok: I = (U − 2 V) / R.
import { $, $$, num, loop, reduced } from "../ui.js";
import { resistor, led } from "../art.js";

const OHMS = [0, 47, 100, 150, 220, 330, 470, 680, 1000];
const BANDS = { 47: [4, 7, 0], 100: [1, 0, 1], 150: [1, 5, 1], 220: [2, 2, 1], 330: [3, 3, 1], 470: [4, 7, 1], 680: [6, 8, 1], 1000: [1, 0, 2] };
const VOLTS = [3, 5, 9, 12];
const DROP = 2, BURN = 30;

export default function mount(root, { solve }) {
  const s = { volts: 9, r: 8, burnt: false, stage: 0 };
  root.innerHTML = `<div class="sim">
    <svg viewBox="0 0 360 236" role="img" aria-label="Manba, rezistor va LEDdan iborat sxema">
      <path d="M40 140V52H104M202 52H238V178H275V150" stroke="#cf2a2a" stroke-width="6" fill="none" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M293 138V214H146V112H100V140" stroke="#2b2f33" stroke-width="6" fill="none" stroke-linejoin="round" stroke-linecap="round" class="blk"/>
      <path class="flow" d="M40 140V52H238V178H275V150M293 138V214H146V112H100V140" stroke="#ffe45c" stroke-width="5" stroke-dasharray="0.100 17" fill="none" stroke-linecap="round"/>
      <circle class="halo" cx="284" cy="78" r="66" fill="#ff5a4a" opacity="0"/>
      <g transform="translate(284 92)" class="lamp"></g>
      <g transform="translate(153 52) scale(1.160)" class="res"></g>
      <g><rect x="14" y="138" width="112" height="84" rx="9" fill="#d7dadc"/><rect x="14" y="206" width="112" height="16" rx="8" fill="#b4babe"/><rect x="25" y="156" width="90" height="38" rx="5" fill="#15181b"/><text class="disp" x="107" y="184" text-anchor="end" font-family="JetBrains Mono,monospace" font-size="24" font-weight="600" fill="#ffe45c"></text>
      <circle cx="40" cy="146" r="7" fill="#cf2a2a"/><circle cx="100" cy="146" r="7" fill="#2b2f33"/></g>
      <text x="52" y="126" font-size="17" font-weight="600" fill="#cf2a2a">+</text><text x="78" y="126" font-size="19" font-weight="600" fill="var(--ink)">−</text>
      <text class="ohm" x="153" y="96" text-anchor="middle" font-size="16" font-weight="600" fill="var(--ink)"></text>
      <g class="smoke" fill="var(--soft)" opacity="0"><circle cx="276" cy="50" r="9"/><circle cx="292" cy="36" r="13"/><circle cx="280" cy="18" r="10"/></g>
    </svg>
    <div class="read"><b class="tn"></b><span role="status"></span></div>
    <div class="gauge" aria-hidden="true"><i style="width:12.500%;background:#9aa0a5"></i><i style="width:12.500%;background:#e6c96a"></i><i style="width:25%;background:#1f9a52"></i><i style="width:25%;background:#ee7d18"></i><i style="width:25%;background:#b0202c"></i></div>
    <div class="pin" aria-hidden="true"><i></i></div>
    <div class="scale" aria-hidden="true"><span>0</span><span>10</span><span>20</span><span>30</span><span>40</span></div>
    <div class="ctls">
      <div class="ctl"><label for="led-r">Rezistor <output></output></label><input type="range" id="led-r" min="0" max="8" step="1"></div>
      <div class="ctl"><span class="lab">Manba kuchlanishi</span><div class="seg">${VOLTS.map((v) => `<button data-v="${v}">${v} V</button>`).join("")}</div></div>
      <button class="btn small" hidden style="width:100%">Yangi LED qo‘yish</button>
    </div></div>`;

  const flow = $(".flow", root), range = $("input", root), fresh = $(".btn", root);
  let mA = 0, offset = 0, hold = 0;

  function draw() {
    const ohm = OHMS[s.r];
    const over = s.volts - DROP;
    const raw = ohm ? (over / ohm) * 1000 : 9999;
    if (!s.burnt && raw > BURN) { s.burnt = true; done(0); }
    mA = s.burnt ? 0 : raw;
    const glow = Math.min(mA / 20, 1.3);
    $(".lamp", root).innerHTML = led({ on: glow, burnt: s.burnt });
    $(".halo", root).setAttribute("opacity", s.burnt ? 0 : (glow * 0.36).toFixed(2));
    $(".halo", root).setAttribute("r", 34 + glow * 34);
    $(".smoke", root).setAttribute("opacity", s.burnt ? 0.45 : 0);
    $(".res", root).innerHTML = ohm
      ? `<path d="M-42 0h84" stroke="#b9bfc4" stroke-width="5"/>${resistor(BANDS[ohm])}`
      : `<path d="M-46 0h92" stroke="#cf2a2a" stroke-width="5.200"/>`;
    $(".ohm", root).textContent = ohm ? `${ohm} Ω` : "Rezistorsiz";
    $(".disp", root).textContent = `${s.volts}.0V`;
    $("output", root).textContent = `${ohm} Ω`;
    range.value = s.r;
    range.setAttribute("aria-valuetext", `${ohm} om`);
    $$("[data-v]", root).forEach((b) => b.setAttribute("aria-pressed", String(+b.dataset.v === s.volts)));
    flow.style.display = s.burnt || mA < 0.5 ? "none" : "";
    fresh.hidden = !s.burnt;
    const shown = s.burnt ? raw : mA;
    $(".pin i", root).style.left = `${Math.min(shown / 40, 1) * 100}%`;
    const big = $(".read b", root), say = $(".read span", root);
    if (s.burnt) {
      big.textContent = raw > 999 ? "1000+ mA" : `${num(raw)} mA`;
      say.textContent = raw > BURN ? "LED kuydi. Chegarasi 20 mA edi." : "LED kuygan. Yangisini qo‘ying.";
    } else {
      big.textContent = `${num(mA, 1)} mA`;
      say.textContent = mA < 1 ? "Tok yetmaydi, LED deyarli yonmayapti" : mA < 5 ? "Xira yonyapti" : mA <= 20.05 ? "Yaxshi, LED uzoq ishlaydi" : "Chegaradan oshdi, LED qiziyapti";
    }
    clearTimeout(hold);
    const good = !s.burnt && mA >= 9.95 && mA <= 20.05;
    if (good) hold = setTimeout(() => { if (s.stage === 1 && s.volts === 9) done(1); else if (s.stage === 2 && s.volts === 5) done(2); }, 450);
  }
  function done(i) {
    if (s.stage !== i) return;
    s.stage = i + 1;
    solve(i);
  }

  range.oninput = () => { s.r = +range.value; draw(); };
  $$("[data-v]", root).forEach((b) => (b.onclick = () => { s.volts = +b.dataset.v; draw(); }));
  fresh.onclick = () => { s.burnt = false; if (OHMS[s.r] === 0 || ((s.volts - DROP) / OHMS[s.r]) * 1000 > BURN) s.r = 8; draw(); };
  draw();

  const stop = reduced ? () => {} : loop((dt) => {
    if (mA < 0.5) return;
    offset -= dt * 0.012 * Math.min(mA, 30) / 4;
    flow.setAttribute("stroke-dashoffset", offset.toFixed(1));
  });
  return () => { stop(); clearTimeout(hold); };
}
