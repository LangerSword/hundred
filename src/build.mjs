import { readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
const ROOT = path.resolve(import.meta.dirname, '..');
const P = (...p) => path.join(ROOT, ...p);

const files = (await readdir(P('m')).catch(() => [])).filter((f) => f.endsWith('.json'));
const metas = [];
for (const f of files) {
  try { metas.push(JSON.parse(await readFile(P('m', f), 'utf8'))); } catch (e) { console.warn('bad meta', f); }
}
metas.sort((a, b) => a.n - b.n);
const have = new Set(metas.map((m) => m.n));

const cells = [];
for (let n = 1; n <= 100; n++) {
  const m = metas.find((x) => x.n === n);
  if (!m) { cells.push(`<div class="cell empty"><span>${String(n).padStart(3, '0')}</span></div>`); continue; }
  const sw = (m.palette || ['#111', '#eee']).slice(0, 5).map((c) => `<i style="background:${c}"></i>`).join('');
  cells.push(`<a class="cell" href="p/${m.file || String(n).padStart(3, '0') + '.html'}">
    <div class="cell__top"><span class="n">${String(n).padStart(3, '0')}</span><span class="mov">${esc(m.movement)}</span></div>
    <h2>${esc(m.title || '')}</h2>
    <p>${esc(m.subject || '')}</p>
    <div class="sw">${sw}</div>
    <span class="tech">${esc(m.tech || '')}</span>
  </a>`);
}

function esc(s) { return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }

await writeFile(P('index.html'), `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>The Hundred — 100 pages, 100 designers</title>
<meta name="description" content="One hundred pages, each designed from scratch against a different movement.">
<link rel="stylesheet" href="assets/fonts.css">
<style>
:root{--bg:#0B0C0E;--ink:#F0EDE6;--mid:#7E8288;--rule:rgba(240,237,230,.13);--acc:#E4572E}
*,*::before,*::after{margin:0;padding:0;box-sizing:border-box}
body{background:var(--bg);color:var(--ink);font-family:"Space Grotesk",system-ui,sans-serif;-webkit-font-smoothing:antialiased}
a{color:inherit;text-decoration:none}
header{padding:clamp(44px,7vw,104px) clamp(16px,3.4vw,44px) clamp(20px,3vw,36px);position:relative;overflow:hidden}
header::after{content:"";position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(50% 44% at 10% 0%,rgba(228,87,46,.16),transparent 70%),radial-gradient(44% 40% at 86% 8%,rgba(60,120,190,.13),transparent 70%)}
header>*{position:relative}
.k{font-family:"JetBrains Mono",monospace;font-size:9px;letter-spacing:.34em;text-transform:uppercase;color:var(--acc)}
h1{font-family:"Instrument Serif",Georgia,serif;font-weight:400;font-size:clamp(40px,8.6vw,120px);line-height:.9;letter-spacing:-.03em;margin-top:14px}
h1 em{font-style:italic;color:var(--acc)}
.lede{max-width:58ch;margin-top:18px;color:var(--mid);font-size:clamp(13px,1.05vw,15.5px);line-height:1.65}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:1px;background:var(--rule);
  border-top:1px solid var(--rule);border-bottom:1px solid var(--rule)}
.cell{background:var(--bg);padding:16px 16px 14px;display:flex;flex-direction:column;gap:7px;min-height:150px;
  transition:background .4s cubic-bezier(.22,1,.36,1)}
a.cell:hover{background:#121418}
.cell.empty{opacity:.25}
.cell__top{display:flex;justify-content:space-between;gap:10px;font-family:"JetBrains Mono",monospace;font-size:8.5px;
  letter-spacing:.16em;text-transform:uppercase;color:var(--mid)}
.cell .n{color:var(--acc)}
.cell h2{font-family:"Instrument Serif",serif;font-weight:400;font-size:17px;line-height:1.1;letter-spacing:-.01em}
.cell p{font-size:11.5px;color:var(--mid);line-height:1.4}
.sw{display:flex;gap:3px;margin-top:auto}
.sw i{display:block;width:14px;height:14px;border-radius:50%;border:1px solid rgba(255,255,255,.14)}
.tech{font-family:"JetBrains Mono",monospace;font-size:8px;letter-spacing:.2em;text-transform:uppercase;color:var(--mid)}
footer{padding:24px clamp(16px,3.4vw,44px) 44px;display:flex;justify-content:space-between;
  font-family:"JetBrains Mono",monospace;font-size:9px;letter-spacing:.2em;text-transform:uppercase;color:var(--mid)}
</style></head><body>
<header>
  <div class="k">one hundred pages &middot; one hundred designers</div>
  <h1>The <em>Hundred</em></h1>
  <p class="lede">A hundred pages, each built from scratch against a different design movement — constructivist,
  blueprint, riso, terminal, specimen, darkroom. No shared layout, no shared components. The only thing
  in common is that someone designed it on purpose.</p>
</header>
<main class="grid">${cells.join('')}</main>
<footer><span>the hundred</span><span>${metas.length} / 100 built</span></footer>
</body></html>`);

console.log(`index written — ${metas.length} / 100 pages present`);
const missing = [];
for (let i = 1; i <= 100; i++) if (!have.has(i)) missing.push(i);
if (missing.length) console.log(`missing: ${missing.join(',')}`);
