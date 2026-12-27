// node video/render.mjs hw1            -> video/out/hw1.mp4
// node video/render.mjs hw1 --sound    -> kadrlar qayta chizilmaydi, faqat ovoz va mp4 yangilanadi
// node video/render.mjs hw1 --from 58 -> faqat 58-soniyadan keyingi kadrlar qayta chiziladi, qolgani o'zgarmaydi
// node video/render.mjs hw1 --still 1.5,5.4   -> /tmp/video/hw1-*.jpg (tekshirish uchun)
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const TMP = "/tmp/video", FPS = 30, WORKERS = 4;
const { default: puppeteer } = await import(process.env.PUPPETEER || "puppeteer-core");
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".woff2": "font/woff2" };
const server = http.createServer((q, r) => {
  const f = path.join(ROOT, path.normalize(new URL(q.url, "http://x").pathname));
  if (!f.startsWith(ROOT) || !fs.existsSync(f)) return r.writeHead(404).end();
  r.writeHead(200, { "Content-Type": TYPES[path.extname(f)] || "application/octet-stream" }).end(fs.readFileSync(f));
}).listen(0);
const base = `http://localhost:${server.address().port}/video/stage.html?id=`;

const [id, flag, list] = process.argv.slice(2);
fs.mkdirSync(TMP, { recursive: true });
const browser = await puppeteer.launch({ executablePath: process.env.CHROME || "/usr/bin/google-chrome", headless: true, protocolTimeout: 120000, args: ["--no-sandbox", "--hide-scrollbars", "--force-color-profile=srgb"] });
async function open() {
  const page = await (await browser.createBrowserContext()).newPage();
  page.on("pageerror", (e) => { console.error("XATO", e.message); process.exitCode = 1; });
  await page.setViewport({ width: 1080, height: 1920, deviceScaleFactor: 1 });
  await page.goto(base + id);
  await page.waitForFunction("window.ready", { timeout: 20000 });
  const cdp = await page.createCDPSession();
  return { page, async shot(t, file) {
    await page.evaluate((v) => window.seek(v), t);
    const { data } = await cdp.send("Page.captureScreenshot", { format: "jpeg", quality: 93, optimizeForSpeed: true });
    fs.writeFileSync(file, Buffer.from(data, "base64"));
  } };
}
if (flag === "--still") {
  const p = await open();
  for (const t of list.split(",")) await p.shot(+t, `${TMP}/${id}-${(+t).toFixed(2)}.jpg`);
} else {
  const dir = `${TMP}/${id}`;
  // --sound: kadrlar tayyor bo'lsa, faqat ovozi va yakuniy fayli qayta yig'iladi
  const keep = flag === "--sound" || flag === "--from";
  if (!keep) fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(dir, { recursive: true });
  const first = await open(), N = Math.round((await first.page.evaluate("window.length")) * FPS), t0 = Date.now();
  const start = flag === "--sound" ? N : flag === "--from" ? Math.floor(+list * FPS) : 0;
  let next = start;
  const work = async (p) => { while (next < N) { const i = next++; await p.shot(i / FPS, `${dir}/${String(i).padStart(5, "0")}.jpg`); } };
  await Promise.all([work(first), ...Array.from({ length: WORKERS - 1 }, async () => work(await open()))]);
  console.log(`${N - start} kadr, ${((Date.now() - t0) / 1000).toFixed(0)} s`);
  // Ovoz va yakuniy fayl
  const scene = await import(`./scenes/${id}.js`), out = path.join(ROOT, "video/out"), ev = `${dir}/events.json`;
  fs.mkdirSync(out, { recursive: true });
  fs.writeFileSync(ev, JSON.stringify({ length: N / FPS, music: scene.music ?? 0, sounds: scene.sounds }));
  const run = (cmd, args) => execFileSync(cmd, args, { stdio: ["ignore", "inherit", "inherit"] });
  run("python3", [path.join(ROOT, "video/sound.py"), id, ev, `${dir}/mix.wav`]);
  run("ffmpeg", ["-y", "-v", "error", "-framerate", FPS, "-i", `${dir}/%05d.jpg`, "-i", `${dir}/mix.wav`, "-map", "0:v", "-map", "1:a", "-vf", "scale=in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv420p", "-c:v", "libx264", "-preset", "medium", "-crf", "27", "-tune", "animation", "-g", "60", "-color_range", "tv", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-c:a", "aac", "-b:a", "96k", "-movflags", "+faststart", "-shortest", `${out}/${id}.mp4`].map(String));
  run("ffmpeg", ["-y", "-v", "error", "-i", `${dir}/${String(Math.round((scene.poster ?? 1) * FPS)).padStart(5, "0")}.jpg`, "-vf", "scale=540:-1:flags=lanczos", "-q:v", "4", `${out}/${id}.jpg`]);
  fs.writeFileSync(`${out}/${id}.json`, JSON.stringify({ sec: Math.round(N / FPS) }));
  console.log(`${id}.mp4 ${(fs.statSync(`${out}/${id}.mp4`).size / 1e6).toFixed(1)} MB, jami ${((Date.now() - t0) / 1000).toFixed(0)} s`);
}
await browser.close();
server.close();
