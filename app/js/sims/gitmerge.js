// Git: shoxcha, commit, merge va konflikt.
import { sim } from "./kit.js";
import { T, box, line, g, dot, no, yes, ease, INK, SOFT, ACC, BG, ORANGE, BLUE, YEL } from "../draw.js";

const NAMES = ["LED", "pauza", "marta"], BASE = ["int LED = 13;", "int pauza = 1000;", "int marta = 3;"], YOU = ["int LED = 5;", "int pauza = 200;", "int marta = 8;"], BEK = ["int LED = 9;", "int pauza = 500;", "int marta = 6;"];
const C = { you: ORANGE, bek: BLUE };
const reset = (s) => { s.step = 0; s.p = 1; s.pick = null; };

export default sim({
  label: "Git tarixi va fayl", view: [360, 216],
  state: () => ({ you: 1, bek: 2, step: 0, p: 1, pick: null, done: "" }),
  controls: [
    { cls: "ctl", html: (s) => `<span class="lab">Siz o‘zgartiradigan qator</span><div class="seg" role="group">${NAMES.map((t, i) => `<button data-k="${i}" aria-pressed="${s.you === i}">${t}</button>`).join("")}</div>`, tap: (s, k) => { s.you = +k; reset(s); }, show: (s) => s.step < 3 },
    { cls: "ctl", html: (s) => `<span class="lab">Bek o‘zgartiradigan qator</span><div class="seg" role="group">${NAMES.map((t, i) => `<button data-k="${i}" aria-pressed="${s.bek === i}">${t}</button>`).join("")}</div>`, tap: (s, k) => { s.bek = +k; reset(s); }, show: (s) => s.step < 3 },
    { btn: (s) => ["Shoxcha ochish: <code>git switch -c yangi</code>", "O‘zgarishni saqlash: <code>git commit</code>", "Birlashtirish: <code>git merge yangi</code>"][s.step] || "", main: 1, show: (s) => s.step < 3, lock: (s) => s.p < 1, on: (s) => { s.step++; s.p = 0; } },
    { row: [{ btn: "Mening qatorim", on: (s) => { s.pick = "you"; s.p = 0; } }, { btn: "Bekning qatori", on: (s) => { s.pick = "bek"; s.p = 0; } }], show: (s) => s.step === 3 && s.you === s.bek && !s.pick },
    { btn: "Qaytadan boshlash", show: (s) => s.step === 3 && (s.you !== s.bek || s.pick) && s.p >= 1, on: reset },
  ],
  tick(s, dt) { if (s.p < 1) { s.p = Math.min(1, s.p + dt / 0.7); return true; } },
  draw(s) {
    const k = ease(s.p), clash = s.step === 3 && s.you === s.bek, bad = clash && !s.pick, st = s.step, yM = 74, yB = 30;
    const grow = (d, len, on, c) => (on === 2 ? line(d, { w: 5, s: c }) : on === 1 ? `<path d="${d}" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round" stroke-dasharray="${len}" stroke-dashoffset="${(len * (1 - k)).toFixed(1)}"/>` : "");
    const phase = (n) => (st > n ? 2 : st === n ? 1 : 0), merged = clash ? (s.pick ? 2 : 0) : phase(3);
    const node = (x, y, c, t, on, ty) => (on ? g(x, y, `${dot(0, 0, 10, c, { s: INK, sw: 2.5 })}${t ? T(0, ty, t, { size: 13, w: 600 }) : ""}`, { o: on === 1 ? k : 1 }) : "");
    const text = BASE.map((b, i) => { const y = st >= 2 && s.you === i, z = st >= 2 && s.bek === i; return { b, i, y, z }; });
    const rows = [];
    if (bad) { text.forEach(({ b, i }) => { if (i === s.you) rows.push(["<<<<<<< HEAD", "bek"], [BEK[i], "bek"], ["=======", "mid"], [YOU[i], "you"], [">>>>>>> yangi", "you"]); }); } else text.forEach(({ b, i, y, z }) => { if (st < 3) rows.push([b, "", i]); else if (y && z) rows.push([s.pick === "you" ? YOU[i] : BEK[i], s.pick]); else rows.push([y ? YOU[i] : z ? BEK[i] : b, y ? "you" : z ? "bek" : ""]); });
    const lh = bad ? 15.4 : 25, y0 = 108;
    const two = st < 3, col = (x, w, arr, name, c) => `<rect x="${x}" y="${y0}" width="${w}" height="104" rx="9" fill="#15181b"/>${T(x + 10, y0 + 18, name, { size: 13, w: 700, a: "start", f: c })}${arr.map((r, i) => `${r[1] ? `<rect x="${x}" y="${y0 + 26 + i * lh}" width="${w}" height="${lh - 1}" fill="${r[1] === "mid" ? "#3a4046" : C[r[1]]}" opacity="${r[1] === "mid" ? 1 : 0.42}"/>` : ""}${`<text x="${x + 10}" y="${(y0 + 26 + i * lh + lh * 0.7).toFixed(1)}" font-size="${bad ? 13 : two ? 13.5 : 15}" font-weight="500" font-family="JetBrains Mono,monospace" fill="#dfe5e8">${r[0].replace(/</g, "&lt;").replace(/>/g, "&gt;")}</text>`}`).join("")}`;
    const mine = BASE.map((b, i) => (st >= 2 && s.you === i ? [YOU[i], "you"] : [b])), his = BASE.map((b, i) => (st >= 2 && s.bek === i ? [BEK[i], "bek"] : [b]));
    return `${T(8, yM + 5, "main", { size: 14, w: 700, a: "start" })}${line(`M56 ${yM}H118`, { w: 5, s: SOFT })}${st >= 2 ? grow(`M118 ${yM}H236`, 118, phase(2), C.bek) : ""}${st >= 3 ? grow(`M236 ${yM}H316`, 80, bad ? 1 : 2, bad ? "#c23a12" : SOFT) : ""}
      ${st >= 1 ? `${grow(`M118 ${yM}C140 ${yM} 136 ${yB} 160 ${yB}H190`, 100, phase(1), C.you)}${g(0, 0, T(128, yB - 6, "yangi", { size: 14, w: 700, a: "end", f: C.you }), { o: st === 1 ? k : 1 })}` : ""}${st >= 2 ? grow(`M190 ${yB}H236`, 46, phase(2), C.you) : ""}${st >= 3 ? grow(`M236 ${yB}C280 ${yB} 280 ${yM} 316 ${yM}`, 110, bad ? 1 : 2, bad ? "#c23a12" : C.you) : ""}
      ${node(62, yM, BG, "", 2)}${node(118, yM, BG, "", 2)}${node(222, yB, C.you, "siz", phase(2), -15)}${node(222, yM, C.bek, "Bek", phase(2), 25)}${bad ? g(318, yM, no(0, 0, 1.25), { o: k }) : st === 3 ? `${g(318, yM, yes(0, 0, 1.25), { o: s.pick || !clash ? 1 : k })}` : ""}${st === 3 ? T(318, yM - 22, bad ? "konflikt" : "birlashdi", { size: 14, w: 700, f: bad ? "var(--bad)" : "var(--ok)" }) : ""}
      ${two ? `${col(6, 170, mine, st ? "yangi (siz)" : "sizdagi fayl", C.you)}${col(184, 170, his, "main (Bek)", "#7fb0ff")}` : col(6, 348, rows, "birlashgan fayl", "#dfe5e8")}`;
  },
  say(s) {
    if (s.step === 3) return s.you !== s.bek ? "Har xil qatorlar o‘zgargan. Git ikkalasini ham o‘zi qo‘shib qo‘ydi." : s.pick ? "Kerakli qatorni qoldirdingiz. Endi <code>git add</code> va <code>git commit</code> bilan yakunlanadi." : "<b>Konflikt.</b> Bitta qatorda ikki xil javob bor. Git tanlay olmaydi, siz hal qilasiz.";
    return ["Avval kim qaysi qatorni o‘zgartirishini tanlang, keyin tugmani bosing.", "Shoxcha ochildi. Endi ishingiz main faylga xalaqit bermaydi.", "Ikkovingiz ham commit qildingiz: bitta faylning ikki xil holati bor."][s.step];
  },
  goals: [
    { ok: (s) => s.step === 3 && s.you !== s.bek && s.p >= 1, hold: 700 },
    { ok: (s) => s.step === 3 && s.you === s.bek && s.p >= 1, hold: 900 },
    { ok: (s) => s.step === 3 && s.you === s.bek && !!s.pick && s.p >= 1, hold: 500 },
  ],
});
