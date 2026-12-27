// ESP32 veb-server: telefondan kelgan so'rov yo'li va uchta odatiy nosozlik.
import { sim } from "./kit.js";
import { led } from "../art.js";
import { T, box, line, g, dot, no, phone, router, waves, clamp, ease, INK, SOFT, STEEL, DARK, YEL, BG, GREEN, FILL } from "../draw.js";

const IP = "192.168.1.42", ok = (s) => s.esp === "2" && s.join >= 1;
const PT = { phone: [112, 122], router: [180, 158], esp: [252, 122], tower: [180, 44] };
function send(s) {
  s.want = !s.led; s.p = 0; s.out = null;
  s.fail = s.net === "lte" ? "lte" : ok(s) ? null : "esp";
}
/** p: 0–1 telefondan, 1–2 ESP32 ga, 2–3 qaytish, 3–4 telefonga */
const legs = (s) => (s.fail === "lte" ? ["phone", "tower"] : s.fail ? ["phone", "router"] : ["phone", "router", "esp", "router", "phone"]);

export default sim({
  label: "Telefon, router va ESP32: so‘rov va javob yo‘li", view: [360, 208],
  state: () => ({ esp: "", join: 0, net: "wifi", led: false, p: null, want: true, fail: null, out: null, sent: 0 }),
  controls: [
    { btn: (s) => (s.led ? "Sahifada: LEDni o‘chirish" : "Sahifada: LEDni yoqish"), main: 1, on: send, lock: (s) => s.p !== null },
    { id: "esp", label: "ESP32 qaysi tarmoqqa ulansin?", options: [["", "Hech qaysi"], ["5", "Uy, 5 GHz"], ["2", "Uy, 2,4 GHz"]], on: (s) => { s.join = 0; s.out = null; } },
    { id: "net", options: [["wifi", "Telefon: uy Wi-Fi"], ["lte", "Telefon: mobil"]], on: (s) => { s.out = null; } },
  ],
  live: true,
  tap: (s, k) => { if (k === "page" && s.p === null) send(s); },
  tick(s, dt) {
    if (s.esp && s.join < 1) s.join = Math.min(s.esp === "2" ? 1 : 0.92, s.join + dt / 1.4);
    if (s.p === null) return;
    const end = legs(s).length - 1;
    s.p += dt / 0.62;
    if (!s.fail && s.p >= 2 && s.led !== s.want) s.led = s.want;
    if (s.p >= end + (s.fail ? 0.7 : 0)) { s.out = s.fail || "ok"; s.sent += s.fail ? 0 : 1; s.p = null; }
  },
  draw(s) {
    const on = ok(s), L = legs(s), i = s.p === null ? 0 : Math.min(L.length - 2, Math.floor(s.p)), k = s.p === null ? 0 : ease(s.p - i), [ax, ay] = PT[L[i]], [bx, by] = PT[L[i + 1]];
    const back = i >= 2, tag = s.fail || !back ? (s.want ? "/on" : "/off") : "200 OK", W = back ? 62 : 48;
    const page = s.out === "lte" || s.out === "esp";
    return `${line("M112 122Q146 150 180 158Q214 150 252 122", { w: 2.5, s: "var(--line)", d: "2 8" })}${line("M112 108Q140 62 168 48", { w: 2.5, s: "var(--line)", d: "2 8" })}
      ${g(6, 14, phone(100, 184, `${box(12, 18, 76, 20, { r: 10, sw: 0, f: FILL })}${T(50, 33, IP, { size: 11.5, w: 600 })}
        ${page ? `${no(50, 76, 1.3)}${T(50, 114, "Sahifa", { size: 14, w: 600 })}${T(50, 132, "ochilmadi", { size: 14, w: 600 })}` : `${dot(50, 72, 20, s.led ? "#ff5a4a" : "#8b9399", { o: s.led ? 1 : 0.5 })}${T(50, 112, s.led ? "LED yoniq" : "LED o‘chiq", { size: 14, w: 600 })}`}
        <g data-k="page" style="cursor:pointer"><rect x="13" y="140" width="74" height="28" rx="7" fill="var(--accent)"/>${T(50, 159, s.led ? "O‘chirish" : "Yoqish", { size: 14, w: 700, f: BG })}</g>`))}
      ${g(180, 176, router(true))}<g>${g(180, 158, waves("var(--accent)", { t: s.net === "wifi" || on ? s.t : 0.1 }), { s: 0.9, o: 0.9 })}</g>${T(180, 204, "router", { size: 13, f: SOFT })}
      ${g(180, 58, `<path d="M-13 14L0 -22L13 14M-9 4H9M-5 -8H5" stroke="${s.net === "lte" ? INK : STEEL}" stroke-width="3.5" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`)}${T(180, 90, "mobil internet", { size: 13, f: SOFT })}
      ${s.led ? dot(330, 40, 28, "#ff5a4a", { o: 0.32 }) : ""}${g(330, 46, led({ on: s.led ? 1 : 0 }), { s: 0.72 })}${line("M324 86V102M336 80V102", { w: 3, s: STEEL })}
      <rect x="258" y="100" width="94" height="66" rx="7" fill="${DARK}" stroke="#4a5056"/><rect x="266" y="108" width="42" height="30" rx="3" fill="#c7cdd1"/><path d="M314 110h8v8h-8v8h8v8h-8" fill="none" stroke="#dcb44e" stroke-width="2.5"/>${T(287, 157, "ESP32", { size: 13, w: 700, f: "#fff" })}${dot(338, 152, 5, on ? "#46d492" : s.esp && Math.floor(s.t * 3) % 2 ? YEL : "#5c6268")}
      ${T(305, 184, on ? IP : s.esp ? "ulanmoqda…" : "ulanmagan", { size: 13.5, w: 600, f: on ? INK : SOFT })}
      ${s.p !== null ? g(ax + (bx - ax) * k, ay + (by - ay) * k, `<rect x="${-W / 2}" y="-13" width="${W}" height="26" rx="7" fill="${back ? "#8fe0b4" : YEL}" stroke="#15181b" stroke-width="2"/>${T(0, 5, tag, { size: 13, w: 700, mono: 1, f: "#15181b" })}`) : ""}${s.p !== null && s.fail && s.p >= 1 ? no(bx + 26, by - 14, 1.2) : ""}`;
  },
  say(s) {
    if (s.p !== null) return s.fail ? "So‘rov yo‘lga chiqdi…" : s.p < 2 ? `So‘rov <code>http://${IP}${s.want ? "/on" : "/off"}</code> routerdan ESP32 ga boryapti.` : "ESP32 oyoqni almashtirdi va “200 OK” deb javob qaytaryapti.";
    if (s.out === "lte") return "<b>Topilmadi.</b> 192.168… manzili faqat uy tarmog‘i ichida ishlaydi.";
    if (s.out === "esp") return "<b>Javob yo‘q.</b> Router bunday qurilmani ko‘rmayapti: ESP32 hali Wi-Fi’ga ulanmagan.";
    if (s.esp === "5") return "ESP32 qidiryapti, lekin 5 GHz tarmoqni ko‘ra olmaydi: uning radiosi faqat 2,4 GHz.";
    if (s.out === "ok") return "Tayyor: so‘rov bordi, LED almashdi, javob qaytdi.";
    return ok(s) ? `Router ESP32 ga manzil berdi: ${IP}. Endi sahifadagi tugmani bosing.` : s.esp ? "ESP32 tarmoqqa ulanmoqda…" : "ESP32 hali hech qayerga ulanmagan.";
  },
  goals: [
    { ok, hold: 500 },
    { ok: (s) => s.sent >= 1 && s.led && s.p === null, hold: 500 },
    { ok: (s) => s.sent >= 2 && s.p === null && s.out === "ok", hold: 400 },
  ],
  after: (s, i, api) => { if (i === 1) api.later(900, () => { s.net = "lte"; s.out = null; }); },
});
