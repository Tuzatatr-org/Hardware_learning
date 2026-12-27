// Video dars pleyeri. Video ilova bilan bitta joyda turadi.
import { icon } from "./ui.js";
import { haptic } from "./api.js";

const url = (id) => `video/${id}.mp4`;
export const clock = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

// iPhone videoni faqat bo'lak-bo'lak beradigan serverdan ijro etadi. Server buni bilmasa, faylni to'liq yuklab olamiz.
let ranges = null;
const files = new Map();
const asFile = (id) => {
  if (!files.has(id)) {
    files.set(id, fetch(url(id)).then((r) => (r.ok ? r.blob() : Promise.reject(r.status))).then((b) => URL.createObjectURL(new Blob([b], { type: "video/mp4" }))));
    files.get(id).catch(() => files.delete(id));
  }
  return files.get(id);
};
/** Dars ochilganda chaqiriladi: "Videoni ko'rish" bosilguncha manba tayyor turadi */
export function prepare(id) {
  ranges ??= fetch(url(id), { headers: { Range: "bytes=0-1" } }).then((r) => { r.body?.cancel(); return r.status !== 200; }).catch(() => true);
  ranges.then((ok) => { ready = ok; if (!ok) asFile(id).then((u) => { local.set(id, u); }).catch(() => {}); });
}
let ready = null;
const local = new Map();

const SPEED = [1, 1.25, 1.5];
let rate = 1;

/** box ichiga pleyer qo'yadi. Qaytgan funksiya uni to'xtatadi. */
export function player(box, bar, { id, sec, onEnd }) {
  box.innerHTML = `<div class="film"><video playsinline webkit-playsinline preload="auto" poster="video/${id}.jpg"></video><button class="big" aria-label="Videoni boshlash">${icon.play}</button><p class="load" hidden>Video yuklanmoqda…</p></div>`;
  bar.innerHTML = `<button data-play aria-label="Ijro yoki pauza">${icon.play}</button><input type="range" min="0" max="${sec}" step="0.1" value="0" aria-label="Video vaqti"><span class="tn">0:00 / ${clock(sec)}</span><button data-rate aria-label="Tezlik">${rate}x</button>`;
  const v = box.querySelector("video"), big = box.querySelector(".big"), load = box.querySelector(".load");
  const play = bar.querySelector("[data-play]"), seek = bar.querySelector("input"), time = bar.querySelector("span"), speed = bar.querySelector("[data-rate]");
  let alive = true, held = false, fell = false;
  const paint = () => {
    const on = !v.paused && !v.ended;
    play.innerHTML = on ? icon.pause : icon.play;
    big.hidden = on || v.ended || !load.hidden;
    if (!held) seek.value = v.ended ? sec : v.currentTime;
    seek.style.setProperty("--k", `${(seek.value / sec) * 100}%`);
    time.textContent = `${clock(+seek.value)} / ${clock(sec)}`;
  };
  const start = () => { v.playbackRate = rate; return v.play().catch(() => paint()); };
  const toggle = () => { haptic.tap(); if (v.ended) v.currentTime = 0; v.paused || v.ended ? start() : v.pause(); };
  const useFile = () => {
    if (fell) return;
    fell = true;
    load.hidden = false;
    paint();
    asFile(id).then((u) => { if (!alive) return; const at = v.currentTime; load.hidden = true; v.src = u; v.currentTime = at; start(); })
      .catch(() => { if (alive) { fell = false; load.hidden = false; load.textContent = "Video yuklanmadi. Internetni tekshirib, qayta bosing."; big.hidden = false; } });
  };
  v.onclick = toggle;
  big.onclick = () => (v.src ? toggle() : useFile());
  play.onclick = () => (v.src ? toggle() : useFile());
  speed.onclick = () => { rate = SPEED[(SPEED.indexOf(rate) + 1) % SPEED.length]; v.playbackRate = rate; speed.textContent = `${String(rate).replace(".", ",")}x`; };
  speed.textContent = `${String(rate).replace(".", ",")}x`;
  seek.oninput = () => { held = true; v.currentTime = +seek.value; paint(); };
  seek.onchange = () => { held = false; };
  ["play", "pause", "timeupdate", "loadedmetadata"].forEach((e) => v.addEventListener(e, paint));
  v.addEventListener("waiting", () => { if (alive && !v.paused) load.hidden = false; });
  v.addEventListener("playing", () => { load.hidden = true; paint(); });
  v.addEventListener("ended", () => { paint(); haptic.ok(); onEnd?.(); });
  v.addEventListener("error", () => { if (alive && v.src && !v.src.startsWith("blob:")) useFile(); });
  const smooth = setInterval(() => { if (!v.paused) paint(); }, 200);
  if (local.has(id)) { v.src = local.get(id); start(); }
  else if (ready === false) useFile();
  else { v.src = url(id); start(); }
  paint();
  return () => { alive = false; clearInterval(smooth); v.pause(); v.removeAttribute("src"); v.load(); };
}
