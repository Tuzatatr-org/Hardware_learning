// Darslik ichidagi kichik hisoblagichlar: surgichni surasiz, natija darrov o'zgaradi.
//   nom: { title, state, controls (kit.js dagi kabi), out(s) => [katta natija, izoh, rasm?] }
import { build } from "./sims/kit.js";
import { resistor } from "./art.js";
import { num as fix } from "./ui.js";
import { T, STEEL } from "./draw.js";

// 10000 dan katta sonlar uchtadan ajratiladi: 200 000
const num = (v, d = 0) => { const [a, b] = fix(v, d).split(","); return (a.replace("-", "").length > 4 ? a.replace(/\B(?=(\d{3})+$)/g, "\u00a0") : a) + (b ? `,${b}` : ""); };
const E12 = [10, 12, 15, 18, 22, 27, 33, 39, 47, 56, 68, 82];
const E12_ALL = [1, 10, 100, 1000, 10000].flatMap((k) => E12.map((v) => v * k)).concat(1e6);
export const ohm = (v) => (v >= 1e6 ? `${num(v / 1e6, 1).replace(",0", "")} MΩ` : v >= 1000 ? `${num(v / 1000, 2).replace(/,?0+$/, "")} kΩ` : `${num(v, v < 10 && v % 1 ? 1 : 0)} Ω`);
const trim = (v, d = 2) => (Math.abs(v) >= 100 ? num(v) : num(v, d).replace(/(,\d*?)0+$/, "$1").replace(/,$/, ""));
const amp = (a) => (a >= 1 ? `${trim(a)} A` : a >= 0.001 ? `${trim(a * 1000, 1)} mA` : `${trim(a * 1e6, 0)} µA`);
const watt = (p) => (p >= 1 ? `${trim(p)} W` : `${trim(p * 1000, 0)} mW`);
const sec = (t) => (t >= 1 ? `${trim(t)} s` : t >= 0.001 ? `${trim(t * 1000, 1)} ms` : `${trim(t * 1e6, 1)} µs`);
const nearest = (v) => E12_ALL.find((x) => x >= v * 0.999) || 1e6;
const bandsOf = (v) => { let z = 0; while (v >= 100) { v /= 10; z++; } return v < 10 ? [0, Math.round(v), 0] : [Math.floor(v / 10), Math.round(v) % 10, z]; };
const life = (h) => (h < 48 ? `${trim(h, 1)} soat` : h < 24 * 60 ? `${trim(h / 24, 0)} kun` : `${trim(h / 24 / 30, 1)} oy`);
const bars = (rows) => `<div class="cbars">${rows.map(([n, k, t]) => `<div><span>${n}</span><i><u style="width:${Math.max(1, Math.min(100, k * 100))}%"></u></i><b>${t}</b></div>`).join("")}</div>`;
const R = [47, 100, 150, 220, 330, 470, 680, 1000, 2200, 3300, 4700, 10000, 47000];

// Raqamli zoom uchun manzara: yashil platada yozuvli chip. x, y kameraning 1x dagi pikselida o'lchanadi.
const GLYPH = { E: "111100110100111", S: "111100111001111", P: "111101111100100", 3: "111001111001111", 2: "111001111100111" }, LABEL = "ESP32", CELL = 0.56;
function board(x, y) {
  if (Math.abs(x) < 7 && Math.abs(y) < 4.5) {
    const c = Math.floor((x + 5.3) / CELL), r = Math.floor((y + 1.4) / CELL), ch = LABEL[Math.floor(c / 4)];
    if (ch && c >= 0 && c % 4 < 3 && r >= 0 && r < 5 && GLYPH[ch][r * 3 + (c % 4)] === "1") return "#ffffff";
    return Math.hypot(x + 5.4, y + 3.1) < 0.7 ? "#8b9399" : "#1d2023";
  }
  if (Math.abs(x) < 6.5 && Math.abs(y) < 6.2 && (x + 6.5) % 2 < 1) return "#dfe5e8";
  if (Math.hypot(x - 28, y - 15) < 7) return Math.hypot(x - 28, y - 15) < 5 ? "#dfe5e8" : "#8b9399";
  if (Math.abs(x + 24) < 5 && Math.abs(y + 14) < 3) return Math.abs(x + 24) > 3 ? "#dfe5e8" : "#cf2a2a";
  if ((y > 14 && y < 15.6 && x < 17) || (x > 17 && x < 18.6 && y < 15.6) || (y > -15 && y < -13.6 && x < -30)) return "#dcb44e";
  return null;
}
/** Manzaraning o'rtasi z barobar kattalashgan holda, eniga n ta namuna bilan. Namuna kam bo'lsa, rasm xira. */
function photo(z, n) {
  const k = 100 / n, w = 100 / z / n, out = [];
  for (let j = 0; j < n * 0.74; j++) for (let i = 0, from = 0, last = null; i <= n; i++) {
    const c = i < n ? board((i + 0.5 - n / 2) * w, (j + 0.5 - n * 0.37) * w) : null;
    if (c !== last) { if (last) out.push(`<rect x="${(from * k).toFixed(1)}" y="${(j * k).toFixed(1)}" width="${((i - from) * k + 0.15).toFixed(1)}" height="${(k + 0.15).toFixed(1)}" fill="${last}"/>`); last = c; from = i; }
  }
  return out.join("");
}
// Texnikadan uzoq odam bilmasligi mumkin bo'lgan so'zlar va ularning oddiy ma'nosi
const PLAIN = {
  kuchlanish: "zaryadni itaradigan bosim", chastota: "soniyasiga necha marta", transformator: "kuchlanishni o‘zgartiradigan qism", mikrokontroller: "kichik kompyuter",
  rezistor: "tokni kamaytiradigan detal", kondensator: "zaryadni qisqa vaqt ushlab turadigan detal", tranzistor: "elektron kalit", diod: "tokni bir tomonga o‘tkazadigan detal",
  datchik: "o‘lchaydigan detal", sensor: "o‘lchaydigan detal", proshivka: "qurilma ichidagi dastur", firmware: "qurilma ichidagi dastur", algoritm: "qadamlar tartibi",
  protokol: "gaplashish qoidasi", server: "doim yoniq turadigan kompyuter", interfeys: "boshqaruv oynasi", kalibr: "o‘lchagichni to‘g‘rilash", induksiya: "magnit yordamida tok hosil qilish",
  modul: "tayyor qism", optimal: "eng tez yoki eng arzon", innovatsion: "olib tashlang, ma’no o‘zgarmaydi", integratsiya: "ulash", ekotizim: "birga ishlaydigan narsalar", platforma: "narsaning o‘zini ayting",
  avtomatlashtir: "o‘zi bajaradigan qilish", parametr: "o‘lchangan qiymat", signal: "xabar", impuls: "qisqa turtki", modulyatsiya: "to‘lqinga ma’lumot yuklash", telemetriya: "o‘lchovlarni masofadan yuborish",
  pwm: "juda tez yoqib-o‘chirish", adc: "kuchlanishni songa aylantirish", gpio: "chip oyog‘i", api: "dasturlar gaplashadigan yo‘l", iot: "internetga ulangan buyumlar", mqtt: "qurilmalar xabar almashadigan usul",
  pcb: "detallar o‘rnatilgan plata", cad: "kompyuterda chizish", esp: "Wi-Fi bor kichik kompyuter", stm: "kichik kompyuter", rtos: "bir necha ishni navbatlaydigan dastur", mosfet: "elektron kalit",
};
const say = (t) => { const list = t.toLowerCase().replace(/[‘’ʻʼ`]/g, "'").match(/[\p{L}\d'-]+/gu) || []; const found = [...new Set(list.map((w) => Object.keys(PLAIN).find((k) => w.startsWith(k))).filter(Boolean))]; const long = t.split(/[.!?…]+/).some((x) => (x.match(/[\p{L}\d'’‘-]+/gu) || []).length > 14); return { n: list.length, found, long }; };

export const calcs = {
  ohm: { title: "Om qonuni", state: { u: 5, r: 330 }, controls: [{ id: "u", label: "Kuchlanish", min: 1, max: 24, step: 0.5, fmt: (v) => `${trim(v, 1)} V` }, { id: "r", label: "Qarshilik", list: R, fmt: ohm }],
    out: (s) => [amp(s.u / s.r), `${trim(s.u, 1)} V / ${ohm(s.r)}`] },
  ledr: { title: "LED uchun rezistor", state: { u: 5, led: 2, i: 15 }, controls: [{ id: "led", label: "LED rangi", options: [[2, "Qizil"], [2.1, "Sariq"], [3, "Ko‘k, oq"]] }, { id: "u", label: "Manba", list: [3.3, 5, 9, 12, 24], fmt: (v) => `${trim(v, 1)} V` }, { id: "i", label: "Kerakli tok", min: 2, max: 20, fmt: (v) => `${v} mA` }],
    out: (s) => { const r = ((s.u - s.led) / s.i) * 1000; return r <= 0 ? ["Yetmaydi", "manba LED kuchlanishidan past"] : [ohm(nearest(r)), `hisob ${ohm(Math.round(r))}, undan katta eng yaqin standart qiymat olindi`]; } },
  rcode: { title: "Qiymatdan halqaga", state: { r: 4700 }, controls: [{ id: "r", label: "Rezistor", list: E12_ALL.slice(12, 61), fmt: ohm }],
    out: (s) => { const b = bandsOf(s.r); return [ohm(s.r), `${b[0]}, ${b[1]} va ${b[2]} ta nol`, `<svg viewBox="-70 -24 140 48" width="190" height="65"><path d="M-70 0H70" stroke="${STEEL}" stroke-width="4"/>${resistor(b)}</svg>`]; } },
  serpar: { title: "Ikki rezistor", state: { a: 220, b: 470 }, controls: [{ id: "a", label: "R1", list: R, fmt: ohm }, { id: "b", label: "R2", list: R, fmt: ohm }],
    out: (s) => { const p = (s.a * s.b) / (s.a + s.b); return [`${ohm(s.a + s.b)}`, `ketma-ket. Parallel ulansa ${ohm(Math.round(p))}`]; } },
  power: { title: "Rezistor qiziydimi", state: { u: 12, r: 470 }, controls: [{ id: "u", label: "Rezistordagi kuchlanish", min: 1, max: 24, step: 1, fmt: (v) => `${v} V` }, { id: "r", label: "Qarshilik", list: R, fmt: ohm }],
    out: (s) => { const p = (s.u * s.u) / s.r; return [watt(p), p <= 0.125 ? "0,25 W lik rezistor bemalol chidaydi" : p <= 0.25 ? "chegarada: 0,5 W lik oling" : p <= 0.5 ? "0,25 W lik kuyadi, 1 W lik kerak" : `kuyadi, kamida ${trim(Math.ceil(p * 2), 0)} W lik kerak`]; } },
  rc: { title: "Kondensator qancha vaqtda to‘ladi", state: { r: 10000, c: 100 }, controls: [{ id: "r", label: "Rezistor", list: R, fmt: ohm }, { id: "c", label: "Kondensator", list: [0.1, 1, 10, 47, 100, 470, 1000, 2200], fmt: (v) => (v < 1 ? `${v * 1000} nF` : `${v} µF`) }],
    out: (s) => { const t = s.r * s.c * 1e-6; return [sec(t), `63 foizgacha. To‘liq to‘lishi ${sec(5 * t)}`]; } },
  base: { title: "Baza rezistori", state: { i: 300, u: 5 }, controls: [{ id: "i", label: "Yuk toki", min: 20, max: 500, step: 10, fmt: (v) => `${v} mA` }, { id: "u", label: "Oyoq kuchlanishi", options: [[5, "Arduino, 5 V"], [3.3, "ESP32, 3,3 V"]] }],
    out: (s) => { const b = (s.i / 100) * 2, r = ((s.u - 0.7) / b) * 1000, e = [...E12_ALL].reverse().find((x) => x <= r * 1.001); return b > 18 ? ["MOSFET oling", `baza toki ${trim(b, 1)} mA chiqdi, bu oyoq uchun ko‘p`] : [ohm(e), `baza toki ${trim(b, 1)} mA: kerakligidan ikki barobar ko‘p`]; } },
  ratio: { title: "Transformator nisbati", state: { u: 220, a: 1100, b: 60 }, controls: [{ id: "u", label: "Kirish kuchlanishi", list: [12, 24, 110, 220, 380], fmt: (v) => `${v} V` }, { id: "a", label: "1-chulg‘am", min: 100, max: 2000, step: 50, fmt: (v) => `${v} o‘ram` }, { id: "b", label: "2-chulg‘am", min: 10, max: 2000, step: 10, fmt: (v) => `${v} o‘ram` }],
    out: (s) => { const u = (s.u * s.b) / s.a; return [`${trim(u, 1)} V`, u < s.u ? `pasaytiruvchi, ${trim(s.a / s.b, 1)} barobar` : u > s.u ? `kuchaytiruvchi, ${trim(s.b / s.a, 1)} barobar` : "kuchlanish o‘zgarmaydi"]; } },
  power2: { title: "Manba tanlash", state: { u: 5, i: 400 }, controls: [{ id: "u", label: "Kuchlanish", options: [[3.3, "3,3 V"], [5, "5 V"], [12, "12 V"]] }, { id: "i", label: "Eng katta tok", min: 50, max: 3000, step: 50, fmt: (v) => amp(v / 1000) }],
    out: (s) => { const p = (s.u * s.i) / 1000, z = Math.ceil((s.i * 1.4) / 100) * 100; return [watt(p), `zaxira bilan ${trim(s.u, 1)} V, ${amp(z / 1000)} lik manba oling${s.u === 5 && z > 500 && z <= 2000 ? ". Oddiy kompyuter USB porti kamlik qiladi" : ""}`]; } },
  battery: { title: "Batareya necha soat yetadi", state: { c: 2000, i: 50 }, controls: [{ id: "c", label: "Sig‘im", list: [220, 500, 1000, 2000, 2600, 3400, 5000, 10000], fmt: (v) => `${num(v)} mAh` }, { id: "i", label: "O‘rtacha tok", list: [0.1, 0.5, 1, 5, 8, 20, 50, 100, 200, 500], fmt: (v) => `${trim(v, 1)} mA` }],
    out: (s) => [life((s.c * 0.8) / s.i), `${num(s.c)} × 0,8 / ${trim(s.i, 1)}`] },
  case: { title: "Korpus o‘lchami", state: { l: 60, g: 0.5, w: 2 }, controls: [{ id: "l", label: "Plata uzunligi", min: 20, max: 120, fmt: (v) => `${v} mm` }, { id: "g", label: "Tirqish", min: 0.2, max: 1, step: 0.1, fmt: (v) => `${trim(v, 1)} mm` }, { id: "w", label: "Devor", min: 1.2, max: 3.2, step: 0.4, fmt: (v) => `${trim(v, 1)} mm` }],
    out: (s) => [`${trim(s.l + 2 * s.g + 2 * s.w, 1)} mm`, `${s.l} + ${trim(2 * s.g, 1)} + ${trim(2 * s.w, 1)}, ichki bo‘shliq ${trim(s.l + 2 * s.g, 1)} mm`] },

  tact: { title: "Bir takt qancha vaqt", state: { f: 16 }, controls: [{ id: "f", label: "Chip", options: [[16, "Uno, 16 MHz"], [72, "STM32, 72"], [240, "ESP32, 240"]] }],
    out: (s) => [`${trim(1000 / s.f, 1)} ns`, `bir soniyada ${num(s.f)} million takt`] },
  divider: { title: "Kuchlanish bo‘luvchi", state: { u: 5, a: 2200, b: 3300 }, controls: [{ id: "u", label: "Kirish", list: [3.3, 5, 9, 12], fmt: (v) => `${trim(v, 1)} V` }, { id: "a", label: "R1, yuqoridagi", list: R.slice(3), fmt: ohm }, { id: "b", label: "R2, yerga ulangan", list: R.slice(3), fmt: ohm }],
    out: (s) => { const u = (s.u * s.b) / (s.a + s.b); return [`${trim(u)} V`, u <= 3.3 ? (u >= 2.5 ? "ESP32 uchun xavfsiz va yaxshi o‘qiladi" : "xavfsiz, lekin HIGH deb o‘qilmasligi mumkin") : "3,3 V dan yuqori, ESP32 ga berib bo‘lmaydi"]; } },
  bounce: { title: "Titrash filtri", state: { t: 50 }, controls: [{ id: "t", label: "Kutish vaqti", min: 0, max: 200, step: 5, fmt: (v) => `${v} ms` }],
    out: (s) => (s.t < 10 ? ["Kam", "titrash ba’zan ikki marta sanaladi"] : s.t <= 60 ? ["Yaxshi", "titrash tugaydi, odam kechikishni sezmaydi"] : s.t <= 100 ? ["Bo‘ladi", "tez-tez bosishda sezila boshlaydi"] : ["Ko‘p", "tugma sekin ishlayotgandek tuyuladi"]) },
  adc: { title: "Kuchlanishdan raqamga", state: { u: 1.6, b: 1023 }, controls: [{ id: "b", label: "Plata", options: [[1023, "Uno, 5 V"], [4095, "ESP32, 3,3 V"]], on: (s) => { s.u = Math.min(s.u, s.b === 1023 ? 5 : 3.3); } }, { id: "u", label: "Oyoqdagi kuchlanish", min: 0, max: 5, step: 0.1, fmt: (v, s) => `${trim(Math.min(v, s.b === 1023 ? 5 : 3.3), 1)} V` }],
    out: (s) => { const m = s.b === 1023 ? 5 : 3.3, u = Math.min(s.u, m); return [num(Math.round((u / m) * s.b)), `${s.b === 1023 ? "10 bit: 0 dan 1023 gacha" : "12 bit: 0 dan 4095 gacha"}, bir qadam ${trim((m / s.b) * 1000, 1)} mV`]; } },
  pwm: { title: "PWM hisoblagich", state: { d: 25, u: 5 }, controls: [{ id: "d", label: "To‘ldirish", min: 0, max: 100, fmt: (v) => `${v}%` }, { id: "u", label: "Plata", options: [[5, "5 V"], [3.3, "3,3 V"]] }],
    out: (s) => [`analogWrite(${Math.round(s.d * 2.55)})`, `o‘rtacha ${trim((s.u * s.d) / 100)} V`, `<svg viewBox="0 0 200 44" width="200" height="44"><path d="${[0, 1, 2, 3, 4].map((i) => `${i ? "L" : "M"}${2 + i * 39} ${s.d ? 6 : 38}H${2 + i * 39 + s.d * 0.39}V${s.d === 100 ? 6 : 38}H${2 + (i + 1) * 39}`).join("")}" fill="none" stroke="var(--accent)" stroke-width="3.5" stroke-linejoin="round"/></svg>`] },
  baud: { title: "UART tezligi", state: { b: 9600, n: 20 }, controls: [{ id: "b", label: "Tezlik", list: [9600, 19200, 38400, 57600, 115200, 921600], fmt: (v) => `${num(v)} bod` }, { id: "n", label: "Xabar uzunligi", min: 1, max: 200, fmt: (v) => `${v} belgi` }],
    out: (s) => [sec((s.n * 10) / s.b), `har belgi 10 bit, soniyasiga ${num(s.b / 10)} ta belgi`] },
  every: { title: "Vazifa necha marta bajariladi", state: { t: 500 }, controls: [{ id: "t", label: "Oraliq", list: [10, 20, 50, 100, 200, 500, 1000, 5000, 60000], fmt: (v) => (v < 1000 ? `${v} ms` : `${v / 1000} s`) }],
    out: (s) => [`${s.t <= 1000 ? `${trim(1000 / s.t, 1)} marta / soniya` : `${trim(60000 / s.t, 1)} marta / daqiqa`}`, `bir kunda ${num(86400000 / s.t)} marta`] },
  timer: { title: "STM32 taymeri", state: { p: 7199, a: 9999 }, controls: [{ id: "p", label: "Prescaler (PSC)", list: [0, 71, 719, 7199, 35999], fmt: (v) => num(v) }, { id: "a", label: "Period (ARR)", list: [99, 999, 1999, 4999, 9999, 19999, 49999], fmt: (v) => num(v) }],
    out: (s) => { const f = 72e6 / (s.p + 1) / (s.a + 1); return [f >= 1 ? (f >= 1000 ? `${trim(f / 1000, 1)} kHz` : `${trim(f, 1)} Hz`) : `${trim(1 / f, 1)} soniyada bir`, `72 000 000 / ${num(s.p + 1)} / ${num(s.a + 1)}`]; } },

  steps: { title: "Qadamlar soni", state: { n: 4, m: 3 }, controls: [{ id: "n", label: "Buyruqlar", min: 1, max: 12, fmt: (v) => `${v} ta` }, { id: "m", label: "Takrorlash", min: 1, max: 50, fmt: (v) => `${v} marta` }],
    out: (s) => [`${num(s.n * s.m)} qadam`, `sikl bilan ${s.n + 1} qator, siklsiz ${num(s.n * s.m)} qator`] },
  overflow: { title: "Son qutiga sig‘adimi", state: { v: 200, k: "byte" }, controls: [{ id: "k", label: "Tur", options: [["byte", "byte"], ["int", "int (Uno)"], ["long", "long"]] }, { id: "v", label: "Saqlamoqchi bo‘lgan son", list: [100, 200, 255, 256, 300, 32767, 32768, 40000, 100000], fmt: (v) => num(v) }],
    out: (s) => { const [lo, n] = { byte: [0, 256], int: [-32768, 65536], long: [-2147483648, 4294967296] }[s.k], got = ((((s.v - lo) % n) + n) % n) + lo; return [num(got), got === s.v ? "to‘g‘ri saqlandi" : `sig‘madi: ${num(s.v)} o‘rniga ${num(got)} chiqdi`]; } },
  looptime: { title: "Sikl qancha davom etadi", state: { n: 10, d: 100 }, controls: [{ id: "n", label: "Takrorlash", list: [5, 10, 30, 60, 100, 300, 1000], fmt: (v) => `${num(v)} marta` }, { id: "d", label: "Har qadamdagi delay", list: [1, 5, 10, 50, 100, 200, 500], fmt: (v) => `${v} ms` }],
    out: (s) => [sec((s.n * s.d) / 1000), `${num(s.n)} × ${s.d} ms`] },
  memory: { title: "Massiv qancha xotira oladi", state: { n: 100, k: 2 }, controls: [{ id: "k", label: "Tur", options: [[1, "byte"], [2, "int"], [4, "float"]] }, { id: "n", label: "Elementlar", list: [7, 24, 100, 500, 1000, 2000], fmt: (v) => `${num(v)} ta` }],
    out: (s) => { const b = s.n * s.k; return [`${num(b)} bayt`, b > 2048 ? "Uno’ga sig‘maydi: unda jami 2048 bayt bor" : `Uno xotirasining ${num((b / 2048) * 100)} foizi`, bars([["Uno, 2 KB", b / 2048, `${num((b / 2048) * 100)}%`], ["ESP32, 520 KB", b / 532480, `${trim((b / 532480) * 100, 2)}%`]])]; } },

  truth: { title: "Shartni sinab ko‘ring", state: { t: 34, y: 0 }, controls: [{ id: "t", label: "Harorat t", min: 20, max: 40, fmt: (v) => `${v} °C` }, { id: "y", label: "Yomg‘ir", options: [[0, "Yo‘q"], [1, "Bor"]] }],
    out: (s) => { const a = s.t > 30, b = !s.y, ha = (v) => (v ? "ha" : "yo‘q"); return [`t > 30: ${ha(a)}`, `!yomgir: ${ha(b)}`, bars([["ikkalasi &&", +(a && b), ha(a && b)], ["bittasi ||", +(a || b), ha(a || b)]])]; } },
  args: { title: "Funksiyani chaqiring", state: { k: "yuza", a: 3, b: 4 }, controls: [{ id: "k", label: "Funksiya", options: [["yuza", "yuza"], ["orta", "ortacha"], ["katta", "kattasi"]] }, { id: "a", label: "Parametr a", min: 1, max: 20, fmt: (v) => `${v}` }, { id: "b", label: "Parametr b", min: 1, max: 20, fmt: (v) => `${v}` }],
    out: (s) => ({ yuza: [num(s.a * s.b), "return a * b;"], orta: [trim((s.a + s.b) / 2, 1), "return (a + b) / 2.0;"], katta: [num(Math.max(s.a, s.b)), "if (a > b) return a; return b;"] })[s.k] },
  halving: { title: "Nechta tekshiruv yetadi", state: { n: 200 }, controls: [{ id: "n", label: "Dastur uzunligi", list: [8, 16, 50, 100, 200, 500, 1000, 5000], fmt: (v) => `${num(v)} qator` }],
    out: (s) => [`${Math.ceil(Math.log2(s.n))} ta tekshiruv`, `bittalab qaralsa, ${num(s.n)} qatorgacha o‘qish kerak`] },
  words: { title: "Matn necha soniya", state: { w: 80, t: 2.2 }, controls: [{ id: "w", label: "So‘zlar soni", min: 10, max: 300, step: 5, fmt: (v) => `${v} ta` }, { id: "t", label: "Gapirish tezligi", options: [[1.8, "Sekin"], [2.2, "O‘rtacha"], [2.7, "Tez"]] }],
    out: (s) => { const t = s.w / s.t; return [t < 90 ? `${num(t)} soniya` : `${trim(t / 60, 1)} daqiqa`, t <= 60 ? "qisqa video yoki pitch uchun qulay" : "bir daqiqadan oshdi, qisqartirish haqida o‘ylang"]; } },
  contrast: { title: "Kontrast", state: { a: "#ffffff", b: "#b0202c" }, controls: [{ id: "a", label: "Yozuv rangi", options: [["#ffffff", "Oq"], ["#ffe45c", "Sariq"], ["#15181b", "Qora"]] }, { id: "b", label: "Fon", options: [["#b0202c", "Qizil"], ["#12479d", "Ko‘k"], ["#9aa3a9", "Kulrang"], ["#ffe45c", "Sariq"]] }],
    out: (s) => { const c = ratio(s.a, s.b); return [`${trim(c, 1)} : 1`, c >= 4.5 ? "yaxshi o‘qiladi" : c >= 3 ? "faqat katta yozuv uchun yetadi" : "o‘qilmaydi, rangni almashtiring", `<span class="chip" style="background:${s.b};color:${s.a}">ESP32</span>`]; } },
  light: { title: "Chiroq uzoqlashsa", state: { d: 1 }, controls: [{ id: "d", label: "Chiroqdan yuzgacha", min: 0.5, max: 4, step: 0.5, fmt: (v) => `${trim(v, 1)} m` }],
    out: (s) => [`${num(100 / (s.d * s.d))}%`, "1 metrdagi yorug‘likka nisbatan", bars([["Yorug‘lik", 1 / (s.d * s.d) / 4, `${num(100 / (s.d * s.d))}%`]])] },
  filesize: { title: "Video qancha joy oladi", state: { m: 5, r: 17 }, controls: [{ id: "m", label: "Uzunligi", min: 1, max: 60, fmt: (v) => `${v} daqiqa` }, { id: "r", label: "Sifat", options: [[8, "720p"], [17, "1080p"], [50, "4K"]] }],
    out: (s) => { const mb = (s.r * 60 * s.m) / 8; return [mb < 1000 ? `${num(mb)} MB` : `${trim(mb / 1000, 1)} GB`, `taxminan ${s.r} Mbit/s, 30 kadr`]; } },
  zoom: { title: "Zoom yoki qadam", state: { m: 12, z: 4 }, controls: [{ id: "z", label: "Necha barobar yirik kerak", min: 1, max: 8, step: 0.5, fmt: (v) => `${trim(v, 1)}x` }, { id: "m", label: "Kamera", options: [[12, "12 MP"], [50, "50 MP"]] }],
    out: (s) => { const m = s.m / (s.z * s.z); return [`${trim(m, 1)} MP`, `zoomdan keyin qoldi, ${m >= 8.3 ? "4K videoga ham yetadi" : m >= 2.1 ? "Full HD videoga yetadi" : "Full HD uchun ham kam"}`,
      `<svg viewBox="0 0 212 96" style="width:100%;max-width:380px"><defs><clipPath id="zmA"><rect width="100" height="74" rx="5"/></clipPath></defs>${[["zoom qilinsa", Math.max(8, Math.min(160, Math.round((100 / s.z) * Math.sqrt(s.m / 12)))), 1], ["yaqinroq borilsa", 100, 111]].map(([t, n, x]) => `<g transform="translate(${x} 1)"><g clip-path="url(#zmA)"><rect width="100" height="74" fill="#0b6844"/>${photo(s.z, n)}</g>${T(50, 90, t, { size: 10.5, w: 600 })}</g>`).join("")}</svg>`]; } },
  plaintext: { title: "Gapingizni tekshiring", state: { t: "Qurilmamizdagi datchik harorat signalini MQTT orqali serverga yuboradi." }, controls: [{ write: true, id: "t", label: "Loyihangiz haqida bir-ikki gap yozing", rows: 3 }],
    out: (s) => { const { n, found, long } = say(s.t); return [n < 3 ? "Yozing" : found.length ? `${found.length} ta atama` : "Tushunarli", n < 3 ? "kamida uchta so‘z kerak" : `${n} ta so‘z, ${Math.max(1, Math.round(n / 2.2))} soniyada aytiladi${long ? ". Gap uzun, ikkiga bo‘ling" : ""}`,
      n > 2 && found.length ? `<ul class="terms">${found.map((k) => `<li><b>${k.length < 6 && /^(pwm|adc|gpio|api|iot|mqtt|pcb|cad|esp|stm|rtos)$/.test(k) ? k.toUpperCase() : k}</b><span>${PLAIN[k]}</span></li>`).join("")}</ul>` : ""]; } },
  answer: { title: "Javobni bo‘lib chiqish", state: { t: 30 }, controls: [{ id: "t", label: "Berilgan vaqt", min: 12, max: 90, step: 6, fmt: (v) => `${v} soniya` }],
    out: (s) => [`${Math.round(s.t * 2.2)} ta so‘z`, `${s.t} soniyada shoshmasdan aytiladi`, bars([["Javob", 1 / 3, `${s.t / 6} s`], ["Dalil", 1, `${s.t / 2} s`], ["Keyingi qadam", 2 / 3, `${s.t / 3} s`]])] },
  market: { title: "Bozor hisobi", state: { n: 2000, p: 100, k: 5 }, controls: [{ id: "n", label: "Mijozlar", list: [100, 500, 1000, 2000, 5000, 10000, 50000], fmt: (v) => `${num(v)} ta` }, { id: "p", label: "Bittasidan yiliga", list: [5, 10, 20, 50, 100, 200, 500], fmt: (v) => `${v} $` }, { id: "k", label: "Birinchi yilda olamiz", list: [1, 2, 5, 10, 20], fmt: (v) => `${v}%` }],
    out: (s) => [`${num(s.n * s.p)} $`, `yillik bozor. Birinchi yil: ${num((s.n * s.k) / 100)} mijoz, ${num((s.n * s.p * s.k) / 100)} $`] },
};
export function ratio(a, b) {
  const l = (h) => { const [r, g, c] = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)); return 0.2126 * r + 0.7152 * g + 0.0722 * c; };
  const [x, y] = [l(a), l(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
}

/** Sahifadagi bitta hisoblagichni jonlantiradi */
export function mount(root, name) {
  const def = calcs[name], s = { ...def.state };
  root.innerHTML = `<h4>${def.title}</h4><div class="res"><b class="tn"></b><span role="status"></span></div><div class="pic"></div>`;
  const [big, small, pic] = [root.querySelector("b"), root.querySelector(".res span"), root.querySelector(".pic")];
  const parts = def.controls.map((c) => build(c, s, { paint, later() {} }));
  parts.forEach(([e], i) => (def.controls[i].write ? root.querySelector("h4").after(e) : root.append(e))); // yoziladigan maydon tepada turadi
  function paint() {
    parts.forEach(([, p]) => p());
    const [a, b, c = ""] = def.out(s);
    big.textContent = a; small.textContent = b; pic.innerHTML = c; pic.hidden = !c;
  }
  paint();
}
