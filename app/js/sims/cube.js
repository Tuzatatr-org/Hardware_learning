// CubeMX uslubidagi sozlash: oyoqqa vazifa berish, takt va chiqqan HAL kodi.
import { sim } from "./kit.js";
import { chip } from "../art.js";
import { T, box, g, INK, SOFT, YEL, GREEN, DARK, STEEL } from "../draw.js";

const IO = ["GPIO_Output", "GPIO_Input"];
const PINS = [
  ["PC13", [...IO]], ["PA0", ["ADC1_IN0", ...IO]], ["PA5", ["SPI1_SCK", ...IO]], ["PA2", ["USART2_TX", ...IO]], ["PB0", ["TIM3_CH3", ...IO]],
  ["PA9", ["USART1_TX", ...IO]], ["PA10", ["USART1_RX", ...IO]], ["PB6", ["I2C1_SCL", ...IO]], ["PB7", ["I2C1_SDA", ...IO]], ["PA13", ["SWDIO", ...IO]],
];
const USE = { ADC1_IN0: "kuchlanish o‘qiydi", SPI1_SCK: "SPI takti", USART2_TX: "2-UART, yuborish", TIM3_CH3: "PWM chiqishi", USART1_TX: "UART, yuborish", USART1_RX: "UART, qabul", I2C1_SCL: "I2C takti", I2C1_SDA: "I2C ma’lumoti", SWDIO: "dastur yuklash", GPIO_Output: "chiqish", GPIO_Input: "kirish" };
const at = (i) => ({ left: i < 5, y: 21 + (i % 5) * 35 });
const uart = (s) => s.f.PA9 === "USART1_TX" && s.f.PA10 === "USART1_RX";
/** Tanlangan oyoq uchun HAL buyrug'i, ikki qatorda */
const code = (s) => {
  const n = s.sel, f = s.f[n], pin = `GPIO${n[1]}, GPIO_PIN_${n.slice(2)});`;
  if (!f) return [`// ${n} ga vazifa bering`, ""];
  if (f === "GPIO_Output") return ["HAL_GPIO_TogglePin(", `  ${pin}`];
  if (f === "GPIO_Input") return ["HAL_GPIO_ReadPin(", `  ${pin}`];
  if (f.startsWith("USART1")) return uart(s) ? ["HAL_UART_Transmit(", "  &amp;huart1, matn, 5, 100);"] : ["// UART uchun ikkinchi oyoq", `// ham kerak: ${f.endsWith("TX") ? "PA10" : "PA9"}`];
  if (f.startsWith("I2C1")) return s.f.PB6 === "I2C1_SCL" && s.f.PB7 === "I2C1_SDA" ? ["HAL_I2C_Master_Transmit(", "  &amp;hi2c1, manzil, …);"] : ["// I2C uchun ikkinchi oyoq", `// ham kerak: ${f.endsWith("SCL") ? "PB7" : "PB6"}`];
  return { ADC1_IN0: ["HAL_ADC_Start(&amp;hadc1);", "HAL_ADC_GetValue(&amp;hadc1);"], TIM3_CH3: ["HAL_TIM_PWM_Start(", "  &amp;htim3, TIM_CHANNEL_3);"], SPI1_SCK: ["HAL_SPI_Transmit(", "  &amp;hspi1, matn, 5, 100);"], USART2_TX: ["HAL_UART_Transmit(", "  &amp;huart2, matn, 5, 100);"], SWDIO: ["// ST-Link shu oyoq orqali", "// dastur yuklaydi"] }[f];
};

export default sim({
  label: "STM32F103 oyoqlari", view: [360, 184],
  state: () => ({ sel: "PC13", f: { PA13: "SWDIO" }, mul: 1 }),
  controls: [
    { cls: "ctl", html: (s) => { const fn = PINS.find(([n]) => n === s.sel)[1]; return `<span class="lab">${s.sel} oyog‘ining vazifasi</span><div class="seg" role="group">${fn.map((f) => `<button data-k="${f}" aria-pressed="${s.f[s.sel] === f}">${f}</button>`).join("")}</div>`; },
      tap: (s, k) => { s.f[s.sel] = s.f[s.sel] === k ? undefined : k; } },
    { id: "mul", label: (s) => `Takt: 8 MHz × ${s.mul}`, min: 1, max: 12, fmt: (v) => (v * 8 > 72 ? `${v * 8} MHz, juda ko‘p` : `${v * 8} MHz`) },
    { cls: "code", html: (s) => code(s).map((l) => `<div>${l || " "}</div>`).join("") },
  ],
  tap: (s, k) => { s.sel = k; },
  draw(s) {
    return `${g(180, 91, chip(116, "", 10), { s: 1 })}${T(180, 81, "STM32", { size: 20, w: 700, head: 1, f: "#fff" })}${T(180, 103, "F103C8", { size: 15, f: "#cfd4d8" })}${T(180, 125, s.mul * 8 > 72 ? "ishlamaydi" : `${s.mul * 8} MHz`, { size: 15, w: 600, f: s.mul * 8 > 72 ? "#ff8f7a" : YEL })}
      ${PINS.map(([n], i) => { const { left, y } = at(i), f = s.f[n], on = s.sel === n, x = left ? 4 : 252, lost = n === "PA13" && f !== "SWDIO";
        return `<g data-k="${n}" style="cursor:pointer"><rect x="${x}" y="${y - 17.5}" width="104" height="35" fill="transparent"/><path d="M${left ? 108 : 252} ${y}h${left ? 7 : -7}" stroke="${STEEL}" stroke-width="7"/><rect x="${x}" y="${y - 16}" width="104" height="32" rx="7" fill="${lost ? "#c23a12" : f ? GREEN : "var(--bg)"}" stroke="${on ? INK : f ? "none" : "var(--line)"}" stroke-width="${on ? 3.5 : 1.5}"/>${f ? `${T(x + 52, y - 2, n, { size: 12, w: 600, f: "#ffffffd9" })}${T(x + 52, y + 12, f, { size: 13, w: 700, f: "#fff" })}` : T(x + 52, y + 5, lost ? "PA13: uzildi" : n, { size: 15, w: 600, f: lost ? "#fff" : INK })}</g>`; }).join("")}`;
  },
  say(s) {
    if (s.f.PA13 !== "SWDIO") return "<b>Diqqat:</b> PA13 dastur yuklash oyog‘i. Uni band qilsangiz, ST-Link chipni topa olmay qoladi.";
    if (s.mul * 8 > 72) return "Bu chip eng ko‘pi 72 MHz da ishlaydi. Undan yuqorisi beqaror.";
    const f = s.f[s.sel];
    return f ? `${s.sel}: ${USE[f]}. Eng pastda shu vazifaning HAL kodi.` : `${s.sel} bo‘sh. Oyoqni chizmadan, vazifani pastdan tanlang.`;
  },
  goals: [
    { ok: (s) => s.f.PC13 === "GPIO_Output", hold: 400 },
    { ok: uart, hold: 400 },
    { ok: (s) => s.mul === 9, hold: 700 },
  ],
});
