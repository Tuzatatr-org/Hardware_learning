// Darslik boblari: content/book/<id>.md → { html, toc, terms, min }.
// Oddiy markdown (## sarlavha, ro'yxat, jadval, ``` kod) va ::: buyruqlari:
//   :::fig nom | izoh     app/js/figs*.js dagi diagramma
//   :::calc nom           app/js/calc.js dagi hisoblagich
//   :::lab matn           darsdagi tajribani ochadigan tugma
//   :::formula matn       ajratib ko'rsatilgan formula
//   :::tip / :::warn      keyingi qatorlar (bo'sh qatorgacha) maslahat yoki ogohlantirish
//   :::savol savol | javob     bosilganda javobi ochiladi
//   :::atama so'z | ta'rif     bob oxiridagi va umumiy lug'atga tushadi
import { uz } from './uz.js';

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
export const glue = (s) => s.replace(/Wi-Fi/g, 'Wi-\u2060Fi').replace(/(\d[-–])(?=[\d\p{L}])/gu, '$1\u2060').replace(/(\d) (?=(?:V|A|mA|µA|W|mW|Ω|kΩ|MΩ|µF|nF|mm|sm|MHz|kHz|GHz|KB|MB|Hz|mAh|ms|µs|ns|°C|ta|s|bit|soniya|daqiqa|soat)(?![\p{L}\d]))/gu, '$1\u00a0');
const inline = (s) => esc(s).split(/(`[^`]+`)/).map((p) => (p[0] === '`' && p.length > 1 ? `<code${p.length < 26 ? ' class="n"' : ''}>${p.slice(1, -1)}</code>`
  : glue(uz(p)).replace(/&quot;|"([^"]*\p{L}[^"]*)"/gu, '“$1”').replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\[([^\]]+)\]\((https?:[^)]+)\)/g, (_, t, url) => `<a href="${url.replace(/\u2060/g, '')}" data-out target="_blank" rel="noopener">${t}</a>`))).join('')
  // `kod`'da: kod bilan qo'shimcha orasidagi belgi
  .replace(/<\/code>'(?=\p{L})/gu, '</code>’').replace(/<\/b>'(?=\p{L})/gu, '</b>’');
const parts = (s) => { const i = s.indexOf(' | '); return i < 0 ? [s.trim(), ''] : [s.slice(0, i).trim(), s.slice(i + 3).trim()]; };

export function chapter(id, src) {
  const lines = src.replace(/\r/g, '').split('\n'), html = [], toc = [], terms = [], use = { figs: [], calcs: [] };
  let i = 0;
  const until = (stop) => { const out = []; while (i < lines.length && !stop(lines[i])) out.push(lines[i++]); return out; };
  while (i < lines.length) {
    const l = lines[i];
    if (!l.trim()) { i++; continue; }
    if (l.startsWith('```')) {
      i++;
      const body = until((x) => x.startsWith('```'));
      i++;
      html.push(`<pre>${esc(body.join('\n')).replace(/(\/\/[^\n]*)/g, (m) => `<i>${uz(m)}</i>`)}</pre>`);
    } else if (l.startsWith('## ')) {
      const t = inline(l.slice(3)), n = `b${toc.length + 1}`;
      toc.push(t.replace(/<[^>]+>/g, ''));
      html.push(`<h2 id="${n}">${t}</h2>`);
      i++;
    } else if (l.startsWith('### ')) {
      html.push(`<h3>${inline(l.slice(4))}</h3>`);
      i++;
    } else if (l.startsWith(':::')) {
      const [, name, rest] = l.match(/^:::(\w+)\s*(.*)$/), [a, b] = parts(rest);
      i++;
      if (name === 'fig') { use.figs.push(a); html.push(`<figure data-fig="${a}">${b ? `<figcaption>${inline(b)}</figcaption>` : ''}</figure>`); }
      else if (name === 'calc') { use.calcs.push(a); html.push(`<div class="calc" data-calc="${a}"></div>`); }
      else if (name === 'lab') html.push(`<button class="go" data-lab><span><b>${inline(rest)}</b><small>Darsdagi tajriba ochiladi</small></span></button>`);
      else if (name === 'formula') html.push(`<p class="formula">${inline(rest)}</p>`);
      else if (name === 'tip' || name === 'warn') html.push(`<aside class="${name}"><b>${name === 'tip' ? 'Maslahat' : 'Diqqat'}</b>${inline([rest, ...until((x) => !x.trim())].filter(Boolean).join(' '))}</aside>`);
      else if (name === 'savol') html.push(`<details class="ask"><summary>${inline(a)}</summary><p>${inline(b)}</p></details>`);
      else if (name === 'atama') terms.push([inline(a), inline(b)]);
      else throw new Error(`${id}: noma'lum buyruq :::${name}`);
    } else if (l.startsWith('|')) {
      const rows = until((x) => !x.startsWith('|')).map((r) => r.replace(/^\||\|$/g, '').split('|').map((c) => inline(c.trim())));
      const [h, , ...body] = rows;
      html.push(`<div class="tbl"><table><thead><tr>${h.map((c) => `<th>${c}</th>`).join('')}</tr></thead><tbody>${body.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`);
    } else if (/^(- |\d+\. )/.test(l)) {
      const num = /^\d/.test(l), items = [];
      while (i < lines.length && /^(- |\d+\. |\s{2,}\S)/.test(lines[i])) { if (/^\s/.test(lines[i])) items[items.length - 1] += ` ${lines[i].trim()}`; else items.push(lines[i].replace(/^(- |\d+\. )/, '')); i++; }
      html.push(`<${num ? 'ol' : 'ul'}>${items.map((t) => `<li>${inline(t)}</li>`).join('')}</${num ? 'ol' : 'ul'}>`);
    } else html.push(`<p>${inline(until((x) => !x.trim() || /^(:::|## |### |```|\||- |\d+\. )/.test(x)).join(' '))}</p>`);
  }
  const words = src.replace(/```[\s\S]*?```/g, '').split(/\s+/).length;
  return { min: Math.max(2, Math.round(words / 150)), toc, terms, html: html.join('\n'), use };
}
