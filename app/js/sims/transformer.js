// Ideal transformator: U2 = U1 × N2 / N1. O'zgarmas tokda chiqish nolga teng.
import { $, $$, num, loop, reduced } from "../ui.js";

const PRIMARY = [220, 550, 1100];

// Chulg'am: o'zak ustunini o'rab turgan o'ramlar
function coil(cx, turns, color, dark) {
  const top = 78, bottom = 168, gap = (bottom - top) / Math.max(turns - 1, 1);
  let s = "";
  for (let i = 0; i < turns; i++) {
    const y = turns === 1 ? 123 : top + i * gap;
    s += `<path d="M${cx - 23} ${y + 3}C${cx - 23} ${y - 4} ${cx + 23} ${y - 6} ${cx + 23} ${y}" stroke="${dark}" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M${cx - 23} ${y + 2}C${cx - 23} ${y - 5} ${cx + 23} ${y - 7} ${cx + 23} ${y - 1}" stroke="${color}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  }
  return s;
}

export default function mount(root, { solve }) {
  const s = { n1: 1100, n2: 100, ac: true, stage: 0 };
  root.innerHTML = `<div class="sim">
    <svg viewBox="0 0 360 236" role="img" aria-label="Transformator: chapda birinchi, o‘ngda ikkinchi chulg‘am">
      <g><rect x="106" y="38" width="148" height="170" rx="5" fill="#8b9399"/><rect x="142" y="74" width="76" height="98" fill="var(--fill)"/><path d="M106 48h148M106 58h148M106 68h148M106 178h148M106 188h148M106 198h148M114 38v170M124 38v170M134 38v170M226 38v170M236 38v170M246 38v170" stroke="#737b81" stroke-width="1"/></g>
      <path class="flux" d="M124 56H236V190H124Z" fill="none" stroke="#ffe45c" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="1 15"/>
      <g class="c1"></g><g class="c2"></g>
      <path d="M101 80H52V104M101 168H52V146" stroke="#b5562b" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M259 80H310V100M259 168H310V148" stroke="#b5562b" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <g><circle cx="52" cy="125" r="23" fill="var(--bg)" stroke="var(--ink)" stroke-width="3"/><path class="wave" d="M39 125c4-12 9-12 13 0s9 12 13 0" stroke="var(--ink)" stroke-width="3" fill="none" stroke-linecap="round"/><path class="flat" d="M40 121h24M40 130h5M49.500 130h5M59 130h5" stroke="var(--ink)" stroke-width="3" fill="none" stroke-linecap="round"/></g>
      <circle class="halo" cx="310" cy="120" r="44" fill="#ffd84a" opacity="0"/>
      <g><path d="M302 141h16v9a3 3 0 0 1-3 3h-10a3 3 0 0 1-3-3z" fill="#9aa0a5"/><path class="bulb" d="M302 141c0-7-9-11-9-23a17 17 0 0 1 34 0c0 12-9 16-9 23z" fill="#fff" stroke="var(--ink)" stroke-width="2.500"/><path d="M304 140l-3-17 5 4 4-5 4 5 5-4-3 17" fill="none" stroke="#7b4422" stroke-width="2"/></g>
      <text x="52" y="62" text-anchor="middle" font-size="16" font-weight="600" fill="var(--ink)">220 V</text>
      <text class="ut" x="310" y="62" text-anchor="middle" font-size="16" font-weight="600" fill="var(--ink)"></text>
      <text class="n1t" x="124" y="27" text-anchor="middle" font-size="15" font-weight="500" fill="var(--ink)"></text>
      <text class="n2t" x="236" y="27" text-anchor="middle" font-size="15" font-weight="500" fill="var(--ink)"></text>
      <text x="180" y="127" text-anchor="middle" font-size="13" font-weight="500" fill="var(--soft)">o‘zak</text>
      <text class="ft" x="180" y="228" text-anchor="middle" font-size="14" font-weight="500" fill="var(--soft)"></text>
    </svg>
    <div class="read"><b class="tn"></b><span role="status"></span></div>
    <div class="ctls">
      <div class="ctl"><label for="tr-n2">Ikkinchi chulg‘am <output></output></label><input type="range" id="tr-n2" min="2" max="120" step="2"></div>
      <div class="ctl"><span class="lab">Birinchi chulg‘am, o‘ram</span><div class="seg">${PRIMARY.map((n) => `<button data-n="${n}">${n}</button>`).join("")}</div></div>
      <div class="ctl"><span class="lab">Manba turi</span><div class="seg"><button data-ac="1">O‘zgaruvchan (AC)</button><button data-ac="0">O‘zgarmas (DC)</button></div></div>
    </div></div>`;
  const range = $("input", root), flux = $(".flux", root);
  let hold = 0, t = 0;

  function draw() {
    const u2 = s.ac ? (220 * s.n2) / s.n1 : 0;
    $(".c1", root).innerHTML = coil(124, Math.round(6 + (s.n1 / 1100) * 7), s.ac ? "#e08a4f" : "#ff6a3d", s.ac ? "#9c4a22" : "#8f1d10");
    $(".c2", root).innerHTML = coil(236, Math.max(1, Math.round((s.n2 / 120) * 9)), "#e08a4f", "#9c4a22");
    $(".n1t", root).textContent = `${s.n1} o‘ram`;
    $(".n2t", root).textContent = `${s.n2} o‘ram`;
    $(".ut", root).textContent = `${num(u2, u2 < 100 ? 1 : 0)} V`;
    $(".ft", root).textContent = s.ac ? "magnit oqimi o‘zgarib turibdi" : "magnit oqimi bor, lekin o‘zgarmayapti";
    $(".wave", root).style.display = s.ac ? "" : "none";
    $(".flat", root).style.display = s.ac ? "none" : "";
    const k = Math.min(u2 / 12, 1.6);
    $(".halo", root).setAttribute("opacity", (k * 0.4).toFixed(2));
    $(".bulb", root).setAttribute("fill", u2 < 2 ? "#e6e8ea" : u2 > 14 ? "#fffbe6" : `rgb(255,${Math.round(240 - k * 14)},${Math.round(215 - k * 95)})`);
    $(".read b", root).textContent = `${num(u2, u2 < 100 ? 1 : 0)} V`;
    $(".read span", root).textContent = !s.ac ? "Lampa o‘chdi. Haqiqiy hayotda chulg‘am qizib kuyadi."
      : u2 < 9 ? "12 V li lampaga kam, xira yonyapti" : u2 < 11.5 ? "Yana ozgina yetmaydi" : u2 <= 12.5 ? "Aynan kerakligi, lampa to‘liq yonyapti" : u2 <= 14 ? "Sal ko‘p" : "Juda ko‘p, bu lampa kuyib qoladi";
    $("output", root).textContent = `${s.n2} o‘ram`;
    range.value = s.n2;
    range.setAttribute("aria-valuetext", `${s.n2} o‘ram`);
    $$("[data-n]", root).forEach((b) => b.setAttribute("aria-pressed", String(+b.dataset.n === s.n1)));
    $$("[data-ac]", root).forEach((b) => b.setAttribute("aria-pressed", String((b.dataset.ac === "1") === s.ac)));
    clearTimeout(hold);
    if (s.stage === 0 && s.ac && u2 >= 11.5 && u2 <= 12.5) hold = setTimeout(() => { s.stage = 1; solve(0); if (!s.ac) draw(); }, 450);
    if (s.stage === 1 && !s.ac) hold = setTimeout(() => { s.stage = 2; solve(1); }, 700);
  }
  range.oninput = () => { s.n2 = +range.value; draw(); };
  $$("[data-n]", root).forEach((b) => (b.onclick = () => { s.n1 = +b.dataset.n; draw(); }));
  $$("[data-ac]", root).forEach((b) => (b.onclick = () => { s.ac = b.dataset.ac === "1"; draw(); }));
  draw();

  const stop = reduced ? () => {} : loop((dt) => {
    if (!s.ac) return;
    t += dt;
    flux.setAttribute("stroke-dashoffset", (Math.sin(t / 420) * 46).toFixed(1));
  });
  return () => { stop(); clearTimeout(hold); };
}
