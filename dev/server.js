// Mahalliy sinov: http://localhost:8080/?user=1  (soxta Telegram, baza xotirada).
// ?user=2&start=KOD boshqa a'zo bo'lib kirish uchun, ?theme=dark to'q mavzu uchun.
import './hooks.js';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const { resetDatabase, EndpointError } = await import('./sdk.js');
await resetDatabase();
const DIST = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'dist');
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.txt': 'text/plain', '.mp4': 'video/mp4', '.jpg': 'image/jpeg' };

const FAKE = `
const p = new URLSearchParams(location.search), on = {};
document.documentElement.style.setProperty('--tg-content-safe-area-inset-top', p.get('inset') || '0px');
window.Telegram = { WebApp: {
  initData: p.get('user') ? 'sinov' : '', colorScheme: p.get('theme') || 'light',
  ready() {}, expand() {}, disableVerticalSwipes() {}, onEvent(n, f) { on[n] = f; }, openLink(u) { console.log('openLink ' + u); },
  setHeaderColor(c) { this.header = c; }, setBackgroundColor(c) { this.background = c; },
  HapticFeedback: { notificationOccurred() {}, selectionChanged() {} },
  BackButton: { visible: false, show() { this.visible = true; }, hide() { this.visible = false; }, onClick(f) { this.click = f; } },
  Serverless: { call(name, input, done) {
    fetch('/api/' + name + location.search, { method: 'POST', body: JSON.stringify(input) }).then(async (r) => {
      const b = await r.json();
      r.ok ? done(null, b) : done({ type: b.type, message: b.description, parameters: b.parameters });
    }, () => done({ type: 'NETWORK_ERROR', message: 'network' }));
  } },
} };`;

http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost');
  const send = (code, type, body) => res.writeHead(code, { 'Content-Type': type, 'Cache-Control': 'no-store' }).end(body);
  const name = url.pathname.match(/^\/api\/(\w+)$/)?.[1];
  if (name) {
    let body = '';
    for await (const part of req) body += part;
    const id = Number(url.searchParams.get('user'));
    const user = { id, first_name: url.searchParams.get('name') || `Azo ${id}` };
    try {
      const run = (await import(`../tgcloud/endpoints/${name}.js`)).default;
      send(200, 'application/json', JSON.stringify(await run(JSON.parse(body), { initData: { user, start_param: url.searchParams.get('start') || undefined } })));
    } catch (e) {
      const own = e instanceof EndpointError;
      if (!own) console.error(e);
      send(own ? 400 : 500, 'application/json', JSON.stringify(own ? { type: 'ENDPOINT_ERROR', description: e.message, parameters: e.parameters } : { type: 'INTERNAL', description: 'error' }));
    }
    return;
  }
  if (url.pathname === '/fake-telegram.js') return send(200, TYPES['.js'], FAKE);
  const file = path.join(DIST, url.pathname === '/' ? 'index.html' : path.normalize(url.pathname));
  if (!file.startsWith(DIST) || !fs.existsSync(file)) return send(404, 'text/plain', 'yoq');
  let out = fs.readFileSync(file);
  const part = req.headers.range?.match(/^bytes=(\d+)-(\d*)$/);
  if (part) {
    const from = +part[1], to = Math.min(part[2] ? +part[2] : out.length - 1, out.length - 1);
    return res.writeHead(206, { 'Content-Type': TYPES[path.extname(file)], 'Accept-Ranges': 'bytes', 'Content-Range': `bytes ${from}-${to}/${out.length}` }).end(out.subarray(from, to + 1));
  }
  if (file.endsWith('index.html')) out = out.toString().replace(/https:\/\/telegram\.org\/js\/telegram-web-app\.js\?\d+/, '/fake-telegram.js');
  send(200, TYPES[path.extname(file)] || 'application/octet-stream', out);
}).listen(process.env.PORT || 8080, () => console.log('http://localhost:' + (process.env.PORT || 8080) + '/?user=1'));
