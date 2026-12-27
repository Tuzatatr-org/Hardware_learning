// To'rtta loyiha, uchta plata.
import { $, $$, icon } from "../ui.js";
import { devBoard } from "../art.js";

const BOARDS = [
  { id: "uno", name: "Arduino Uno R3", spec: "16 MHz, 2 KB RAM, 5 V. Simsiz aloqasi yo‘q" },
  { id: "esp32", name: "ESP32", spec: "240 MHz, 520 KB RAM, 3,3 V. Wi-\u2060Fi va Bluetooth" },
  { id: "stm32", name: "STM32 Blue Pill", spec: "72 MHz, 20 KB RAM, 3,3 V. CAN va USB" },
];
const TASKS = [
  { need: "Xonadagi chiroqni telefondan, Wi-\u2060Fi orqali yoqish", ok: "esp32", yes: "To‘g‘ri: Wi-Fi faqat ESP32 ichida bor, qo‘shimcha modul kerak emas.", no: { uno: "Uno’da Wi-Fi yo‘q, alohida modul ulash kerak bo‘ladi.", stm32: "Blue Pill’da Wi-Fi yo‘q, alohida modul ulash kerak bo‘ladi." } },
  { need: "Birinchi loyiha: 5 V li sensorni to‘g‘ridan-to‘g‘ri ulash", ok: "uno", yes: "To‘g‘ri: Uno 5 V bilan ishlaydi, sensorni to‘g‘ridan-to‘g‘ri ulasa bo‘ladi.", no: { esp32: "ESP32 oyoqlari 3,3 V uchun. 5 V uni kuydirishi mumkin.", stm32: "Blue Pill 3,3 V bilan ishlaydi. Qaysi oyog‘i 5 V ga chidashini hujjatdan tekshirish kerak." } },
  { need: "Kamera rasmini xotirada saqlab, qayta ishlash", ok: "esp32", yes: "To‘g‘ri: rasmga ko‘p xotira kerak, ESP32 da 520 KB RAM bor.", no: { uno: "2 KB xotiraga bitta kichik rasm ham sig‘maydi.", stm32: "20 KB xotira rasm uchun juda kam." } },
  { need: "Avtomobil bloki: CAN tarmog‘i kerak, simsiz aloqa kerak emas", ok: "stm32", yes: "To‘g‘ri: STM32F103 ichida CAN bor, keraksiz Wi-Fi esa yo‘q.", no: { uno: "Uno’da CAN yo‘q, alohida modul kerak bo‘ladi.", esp32: "Ishlashi mumkin, lekin loyihaga keraksiz Wi-Fi qo‘shiladi. Soddaroq yo‘li bor." } },
];

export default function mount(root, { solve }) {
  let at = 0, open = true;
  root.innerHTML = `<div class="need"><small></small><b></b></div>
    ${BOARDS.map((b) => `<button class="brd" data-b="${b.id}">${devBoard[b.id]}<div><b>${b.name}</b><span>${b.spec}</span></div></button>`).join("")}
    <p class="say" role="status"></p><button class="btn small" hidden style="width:100%">Keyingi loyiha ${icon.next}</button>`;
  const say = $(".say", root), next = $(".btn", root);
  function draw() {
    open = true;
    $(".need small", root).textContent = `${at + 1}-loyiha, jami ${TASKS.length} ta`;
    $(".need b", root).textContent = TASKS[at].need;
    $$(".brd", root).forEach((b) => b.classList.remove("right", "wrong"));
    say.textContent = "Mos platani bosing.";
    next.hidden = true;
  }
  $$(".brd", root).forEach((b) => (b.onclick = () => {
    if (!open) return;
    const t = TASKS[at];
    if (b.dataset.b !== t.ok) { b.classList.add("wrong"); say.textContent = t.no[b.dataset.b]; return; }
    $$(".brd", root).forEach((x) => x.classList.remove("wrong"));
    b.classList.add("right");
    say.textContent = t.yes;
    open = false;
    if (at === TASKS.length - 1) solve(0);
    else next.hidden = false;
  }));
  next.onclick = () => { at++; draw(); root.scrollIntoView({ block: "start", behavior: "smooth" }); };
  draw();
  return () => {};
}
