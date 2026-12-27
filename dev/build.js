// app/ + content/ → dist/ (Telegram uchun) va dist-demo/ (brauzerda ko'rish uchun).
// Test javoblari dist/ ga tushmaydi: ular tgcloud/lib/keys.js da, serverda turadi.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import TRACKS from '../content/tracks.js';
import LESSONS from '../content/lessons.js';
import { chapter, glue as keep } from './book.js';
import { uz } from './uz.js';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const at = (...p) => path.join(ROOT, ...p);

// Variantlar tartibi savol raqamiga bog'liq: har buildda bir xil, lekin oldindan bilib bo'lmaydi.
function order(id, n) {
  let h = 2166136261;
  for (const c of `organ:${id}`) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0;
  const list = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i--) {
    h = (Math.imul(h, 1664525) + 1013904223) >>> 0;
    const j = Math.floor((h / 2 ** 32) * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
}

// Matn: ' o'rniga ‘ yoki ’, "220 V", "15 mA" va "Wi-Fi" esa qator oxirida bo'linmaydi
const glue = (v, key) => {
  if (typeof v === 'string') return ['code', 'url', 'id', 'sim', 'art', 'fig', 'track'].includes(key) ? v : keep(uz(v));
  if (Array.isArray(v)) return v.map((x) => glue(x, key));
  return v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, glue(x, k)])) : v;
};

const keys = {}, sizes = {}, lessons = {};
for (const lesson of LESSONS.map((l) => glue(l))) {
  if (lesson.quiz.some((q) => q.options.length !== 4)) throw new Error(`${lesson.id}: har savolda 4 ta variant bo'lishi kerak`);
  sizes[lesson.id] = lesson.quiz.length;
  const film = at('video', 'out', `${lesson.id}.json`);
  lessons[lesson.id] = {
    ...lesson,
    ...(fs.existsSync(film) ? { video: JSON.parse(fs.readFileSync(film, 'utf8')) } : {}),
    quiz: lesson.quiz.map((q, i) => {
      const id = `${lesson.id}-${i + 1}`;
      const seq = order(id, 4);
      keys[id] = { lesson: lesson.id, right: seq.indexOf(0), why: q.why };
      return { id, q: q.q, ...(q.code ? { code: q.code } : {}), options: seq.map((k) => q.options[k]) };
    }),
  };
}
for (const t of TRACKS) {
  for (const l of t.lessons) {
    if (lessons[l]?.track !== t.id) throw new Error(`${t.id}: ${l} darsi topilmadi`);
  }
}

// Darslik boblari: faqat ro'yxatdagi darslarniki qo'shiladi
const book = {}, open = new Set(TRACKS.flatMap((t) => t.lessons));
for (const id of open) {
  const f = at('content', 'book', `${id}.md`);
  if (fs.existsSync(f)) book[id] = chapter(id, fs.readFileSync(f, 'utf8'));
}
// Chizma va hisoblagichlar brauzersiz ham o'qilsin: nomi noto'g'ri yozilgan diagramma yig'ishda ushlanadi
Object.assign(globalThis, { matchMedia: () => ({ matches: false }), document: { documentElement: { dataset: {} } }, window: globalThis });
const { figs, heroArt } = await import('../app/js/figures.js'), { calcs } = await import('../app/js/calc.js');
const missing = [];
for (const l of Object.values(lessons)) {
  if (!fs.existsSync(at('app', 'js', 'sims', `${l.sim}.js`))) missing.push(`${l.id}: sims/${l.sim}.js`);
  if (!heroArt[l.art]) missing.push(`${l.id}: heroArt.${l.art}`);
  l.why.forEach((w) => figs[w.fig] || missing.push(`${l.id}: figs.${w.fig}`));
}
for (const [id, b] of Object.entries(book)) { b.use.figs.forEach((f) => figs[f] || missing.push(`${id}.md: figs.${f}`)); b.use.calcs.forEach((c) => calcs[c] || missing.push(`${id}.md: calcs.${c}`)); delete b.use; }
if (missing.length) throw new Error(`Topilmadi:\n${missing.join('\n')}`);

const J = (v) => JSON.stringify(v, null, 1);
const NOTE = '// Bu fayl "npm run build" bilan yaratiladi, qo‘lda o‘zgartirmang.\n';
const keysJs = `${NOTE}export const KEYS = ${J(keys)};\nexport const SIZES = ${J(sizes)};\n`;
const contentJs = `${NOTE}export const TRACKS = ${J(glue(TRACKS))};\nexport const LESSONS = ${J(lessons)};\n`;
fs.writeFileSync(at('tgcloud', 'lib', 'keys.js'), keysJs);

for (const out of ['dist', 'dist-demo']) {
  const demo = out === 'dist-demo';
  fs.rmSync(at(out), { recursive: true, force: true });
  fs.cpSync(at('app'), at(out), { recursive: true });
  fs.writeFileSync(at(out, 'js', 'content.js'), contentJs);
  fs.writeFileSync(at(out, 'js', 'book.js'), `${NOTE}export const BOOK = ${J(book)};\n`);
  fs.mkdirSync(at(out, 'video'));
  for (const id of Object.keys(lessons).filter((k) => lessons[k].video)) for (const ext of ['mp4', 'jpg']) fs.copyFileSync(at('video', 'out', `${id}.${ext}`), at(out, 'video', `${id}.${ext}`));
  if (demo) {
    fs.writeFileSync(at(out, 'js', 'keys.js'), keysJs);
    const html = fs.readFileSync(at(out, 'index.html'), 'utf8')
      .replace(/\s*<script src="https:\/\/telegram\.org[^>]*><\/script>/, '')
      .replace('data-mode="telegram"', 'data-mode="demo"');
    if (/telegram\.org/.test(html) || !/data-mode="demo"/.test(html)) throw new Error('demo index.html almashtirilmadi');
    fs.writeFileSync(at(out, 'index.html'), html);
  } else {
    fs.rmSync(at(out, 'js', 'demo.js'));
  }
}
const spread = [0, 0, 0, 0];
Object.values(keys).forEach((k) => spread[k.right]++);
console.log(`${LESSONS.length} ta dars, ${Object.keys(book).length} ta darslik bobi, ${Object.values(lessons).filter((l) => l.video).length} ta video, ${Object.keys(keys).length} ta savol. To'g'ri javoblar o'rni: ${spread.join(', ')}`);
