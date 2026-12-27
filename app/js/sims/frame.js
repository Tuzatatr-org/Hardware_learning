// Kadr qurish: odamni 16:9 kadr ichida surish.
import { $ } from "../ui.js";
import { person } from "../art.js";

const W = 360, H = 202;

export default function mount(root, { solve }) {
  const s = { x: 246, y: 128, stage: 0 };
  root.innerHTML = `<div class="sim" style="background:#15181b">
    <svg viewBox="0 0 ${W} ${H + 24}" role="application" aria-label="Kadr. Odamni barmoq yoki strelka tugmalari bilan suring" tabindex="0" style="touch-action:none;cursor:grab">
      <defs><clipPath id="fr"><rect x="12" y="12" width="336" height="${H}" rx="8"/></clipPath></defs>
      <g clip-path="url(#fr)"><rect x="0" y="0" width="${W}" height="${H + 24}" fill="#cfd9d2"/><rect y="150" width="${W}" height="90" fill="#a9b7ad"/>
        <g><rect x="196" y="44" width="140" height="7" rx="2" fill="#8a6a48"/><rect x="208" y="20" width="16" height="24" fill="#2c67c9"/><rect x="227" y="14" width="12" height="30" fill="#dcb44e"/><rect x="242" y="24" width="18" height="20" fill="#0b6844"/><rect x="290" y="22" width="30" height="22" rx="3" fill="#4a5056"/><rect x="295" y="27" width="20" height="10" fill="#9fe0c0"/></g>
        <g><rect x="30" y="34" width="66" height="78" rx="4" fill="#eef4f0"/><path d="M63 34v78M30 73h66" stroke="#b7c4bb" stroke-width="4"/></g>
        <g class="who"></g></g>
      <g class="grid" stroke="#fff" stroke-width="1.500" opacity=".9"><path d="M124 12v${H}M236 12v${H}M12 ${(12 + H / 3).toFixed(1)}h336M12 ${(12 + (2 * H) / 3).toFixed(1)}h336"/></g>
      <circle class="eye" r="6" fill="none" stroke="#ffe45c" stroke-width="3"/>
      <circle cx="28" cy="28" r="5" fill="#ff5148"/><text x="39" y="33" font-size="14" font-weight="600" fill="#15181b">REC</text>
    </svg></div>
    <p class="say" role="status"></p>`;
  const svg = $("svg", root), who = $(".who", root), eye = $(".eye", root), say = $(".say", root);
  who.innerHTML = person;
  const LINE = 12 + H / 3, LEFT = 124;

  function draw() {
    who.setAttribute("transform", `translate(${s.x - 13} ${s.y}) scale(.920)`);
    eye.setAttribute("cx", s.x); eye.setAttribute("cy", s.y);
    const dy = s.y - LINE, dx = s.x - LEFT;
    const okY = Math.abs(dy) <= 9, okX = Math.abs(dx) <= 16;
    eye.setAttribute("stroke", okY && (s.stage === 0 || okX) ? "#46d492" : "#ffe45c");
    say.textContent = !okY ? (dy > 0 ? "Bosh ustida bo‘sh joy juda ko‘p. Odamni ko‘taring." : "Bosh kadrga tiralib qoldi. Odamni pasaytiring.")
      : okX ? "Zo‘r kadr: ko‘z chiziqda, qaragan tomonida joy bor."
      : dx > 0 ? (s.x > 270 ? "Oldida joy yo‘q, u kadr chetiga qarab qoldi. Chapga suring." : "Ko‘z chiziqda. Endi oldida ko‘proq joy qoldiring, chapga suring.")
      : "Juda chetda, orqasi kesilib qoldi. Sal o‘ngga suring.";
    return { okY, okX };
  }
  function settle() {
    const { okY, okX } = draw();
    if (s.stage === 0 && okY) { s.stage = 1; solve(0); draw(); }
    if (s.stage === 1 && okY && okX) { s.stage = 2; solve(1); }
  }
  const move = (dx, dy) => { s.x = Math.max(40, Math.min(330, s.x + dx)); s.y = Math.max(20, Math.min(190, s.y + dy)); };
  let from = null;
  svg.onpointerdown = (e) => { from = [e.clientX, e.clientY]; svg.setPointerCapture(e.pointerId); svg.style.cursor = "grabbing"; };
  svg.onpointermove = (e) => {
    if (!from) return;
    const k = W / svg.getBoundingClientRect().width;
    move((e.clientX - from[0]) * k, (e.clientY - from[1]) * k);
    from = [e.clientX, e.clientY];
    draw();
  };
  svg.onpointerup = svg.onpointercancel = () => { if (from) { from = null; svg.style.cursor = "grab"; settle(); } };
  svg.onkeydown = (e) => {
    const d = { ArrowUp: [0, -6], ArrowDown: [0, 6], ArrowLeft: [-6, 0], ArrowRight: [6, 0] }[e.key];
    if (!d) return;
    e.preventDefault();
    move(...d); settle();
  };
  draw();
  return () => {};
}
