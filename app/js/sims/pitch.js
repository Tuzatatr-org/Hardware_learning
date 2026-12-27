// Pitch bloklari va 60 soniyalik mashq taymeri.
import { $, $$, icon, loop } from "../ui.js";

// Tartib Y Combinator maslahatidagi yetti savolga mos. Soniyalar bizning taxminimiz.
export const BLOCKS = [
  { name: "Nima qilamiz", sec: 9, say: "Issiqxona haroratini telefondan boshqaradigan qurilma yasaymiz.", tip: "Avval tinglovchi nima haqida gap ketayotganini bilsin." },
  { name: "Bozor", sec: 9, say: "Viloyatimizda 2 000 ta issiqxona bor, har biri yiliga 100 dollar to‘lashi mumkin.", tip: "Mahsulot ma’lum bo‘ldi. Endi u kimga va qancha odamga kerak?" },
  { name: "Natija", sec: 9, say: "Uch oyda prototip yasadik, u hozir 5 ta issiqxonada ishlayapti.", tip: "Bozor bor ekan. Shu paytgacha nimaga erishdingiz?" },
  { name: "Asosiy kashfiyot", sec: 10, say: "Hosilni sovuq emas, tungi namlik buzayotganini o‘lchab topdik.", tip: "Natijadan keyin boshqalar bilmagan narsani ayting." },
  { name: "Qanday pul topamiz", sec: 8, say: "Qurilmani sotamiz va oylik xizmat haqi olamiz.", tip: "G‘oya tushunarli. Endi undan qanday daromad keladi?" },
  { name: "Jamoa", sec: 7, say: "Uch kishimiz: elektronika, dastur va agronom.", tip: "Reja bor. Uni kim bajaradi?" },
  { name: "So‘rov", sec: 8, say: "30 ta qurilma yasash uchun 5 000 dollar kerak.", tip: "Oxirida aniq so‘rov qoladi." },
];
const POOL = [3, 6, 0, 5, 1, 4, 2];

export default function mount(root, { solve }) {
  let at = 0, stop = null, practiced = false;
  function build() {
    root.innerHTML = `<ol class="slots">${BLOCKS.map((b, i) => {
      const full = i < at;
      return `<li class="${full ? "full" : i === at ? "next" : ""}"><i>${i + 1}</i><div>${full ? `<b>${b.name}</b><span>${b.say}</span>` : i === at ? "Bu yerga nima qo‘yamiz?" : ""}</div></li>`;
    }).join("")}</ol>
    <p class="say" role="status">${at === 0 ? BLOCKS[0].tip : BLOCKS[Math.min(at, 6)].tip}</p>
    <div class="pool">${POOL.filter((i) => i >= at).map((i) => `<button data-i="${i}">${BLOCKS[i].name}</button>`).join("")}</div>`;
    $$("[data-i]", root).forEach((b) => (b.onclick = () => {
      if (+b.dataset.i !== at) {
        b.classList.remove("shake"); void b.offsetWidth; b.classList.add("shake");
        $(".say", root).textContent = `Hali erta. ${BLOCKS[at].tip}`;
        return;
      }
      at++;
      if (at === BLOCKS.length) { solve(0); practice(); } else build();
    }));
  }
  function practice() {
    let t = 0, run = false;
    root.innerHTML = `<div class="timer"><div class="bars">${BLOCKS.map((b) => `<i style="flex:${b.sec}"><u style="width:0"></u></i>`).join("")}</div>
      <div class="sec tn">60</div><p></p><button class="btn small" style="background:#fff;color:#15181b;width:100%"></button></div>
      <p class="soft" style="font-size:14px;padding-top:10px">Misoldagi issiqxona loyihasi va raqamlar to‘qima.</p>`;
    const show = () => {
      let acc = 0, cur = BLOCKS.length - 1;
      BLOCKS.forEach((b, i) => {
        const part = Math.max(0, Math.min(1, (t - acc) / b.sec));
        $$(".bars u", root)[i].style.width = `${part * 100}%`;
        if (t >= acc && t < acc + b.sec) cur = i;
        acc += b.sec;
      });
      $(".sec", root).textContent = Math.max(0, Math.ceil(60 - t));
      const line = `${BLOCKS[cur].name}. ${BLOCKS[cur].say}`;
      if ($(".timer p", root).textContent !== line) $(".timer p", root).textContent = line;
      $(".btn", root).innerHTML = run ? `${icon.pause}To‘xtatish` : `${icon.play}${t >= 60 ? "Yana bir marta" : t > 0 ? "Davom etish" : "Taymerni yoqish"}`;
    };
    $(".btn", root).onclick = () => {
      if (t >= 60) t = 0;
      run = !run;
      if (run && !practiced) { practiced = true; solve(1); }
      show();
    };
    let last = -1;
    stop = loop((dt) => {
      if (!run) return;
      t += dt / 1000;
      if (t >= 60) { t = 60; run = false; show(); return; }
      if (Math.floor(t * 10) !== last) { last = Math.floor(t * 10); show(); }
    });
    show();
  }
  build();
  return () => stop?.();
}
