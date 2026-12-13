import { readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { plan } from './assignments.mjs';
import { card } from './cards.mjs';

function dna(n) {
  const pl = plan(n), c = card(n);
  return [
    'PAGE ' + String(n).padStart(3, '0') + ' — ' + pl.movement.name,
    'Subject: ' + pl.subject + ' (' + pl.kind + ')',
    'Composition: ' + c.composition.rule,
    'Hero: ' + c.hero,
    'Palette: ' + c.palette.join(' · '),
    'Forbidden: ' + c.forbidden.join('; '),
    'Constraints: under 25 words of text · works at 1440x900 and 390x844 · one live element woven into the composition, never parked in a rectangle.',
  ].join('\n');
}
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
const PROMPTS = {};
for (let n = 1; n <= 100; n++) {
  const m = metas.find((x) => x.n === n);
  PROMPTS[n] = dna(n);
  if (!m) { cells.push(`<div class="cell empty"><span>${String(n).padStart(3, '0')}</span></div>`); continue; }
  const sw = (m.palette || ['#111', '#eee']).slice(0, 5).map((c) => `<i style="background:${c}"></i>`).join('');
  const file = m.file || String(n).padStart(3, '0') + '.html';
  cells.push(`<article class="cell" data-n="${n}" data-file="p/${file}">
    <a class="cell__art" href="p/${file}" aria-label="${esc(m.title || '')}">
      <img src="thumbs/${String(n).padStart(3, '0')}.png" alt="" loading="lazy" width="1440" height="900">
    </a>
    <div class="cell__top"><span class="n">${String(n).padStart(3, '0')}</span><span class="mov">${esc(m.movement)}</span></div>
    <h2><a href="p/${file}">${esc(m.title || '')}</a></h2>
    <p>${esc(m.subject || '')}</p>
    <div class="cell__foot">
      <div class="sw">${sw}</div>
      <div class="cell__acts">
        <button class="act" data-act="preview">preview</button>
        <button class="act" data-act="prompt">prompt</button>
      </div>
    </div>
  </article>`);
}

function esc(s) { return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }

await writeFile(P('index.html'), `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>The Hundred — 100 pages, 100 designers</title>
<meta name="description" content="One hundred pages, each designed from scratch against a different movement.">
<meta property="og:type" content="website">
<meta property="og:site_name" content="The Hundred">
<meta property="og:title" content="The Hundred — 100 pages, 100 designers">
<meta property="og:description" content="One hundred pages, each designed from scratch against a different movement. No shared layout, no shared components.">
<meta property="og:url" content="https://langersword.github.io/hundred/">
<meta property="og:image" content="https://langersword.github.io/hundred/assets/og.jpg">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="The Hundred — a page designed as a cut-paper flood map.">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="The Hundred — 100 pages, 100 designers">
<meta name="twitter:description" content="A hundred pages, each built against a different design movement. No shared layout, no shared components.">
<meta name="twitter:image" content="https://langersword.github.io/hundred/assets/og.jpg">
<link rel="canonical" href="https://langersword.github.io/hundred/">
<link rel="icon" href="assets/favicon.svg" type="image/svg+xml">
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
.bar{display:flex;justify-content:space-between;align-items:center;gap:14px;flex-wrap:wrap;
  padding:12px clamp(16px,3.4vw,44px);border-bottom:1px solid var(--rule);position:sticky;top:0;z-index:20;
  background:rgba(10,12,15,.9);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px)}
.bar--foot{border-bottom:0;border-top:1px solid var(--rule);position:static;background:none;margin-top:8px}
.bar__l,.bar__r{display:flex;align-items:center;gap:8px}
.k,.count,.pager{font-family:"JetBrains Mono",monospace;font-size:9px;letter-spacing:.2em;text-transform:uppercase;color:var(--mid)}
.pager{min-width:86px;text-align:center;font-variant-numeric:tabular-nums}
.seg{font-family:"JetBrains Mono",monospace;font-size:9px;letter-spacing:.18em;text-transform:uppercase;
  background:none;border:1px solid var(--rule);color:var(--mid);padding:6px 10px;border-radius:2px;cursor:pointer;
  transition:color .3s,border-color .3s,background .3s}
.seg:hover{color:var(--ink);border-color:rgba(240,237,230,.4)}
.seg.on{color:#0A0B0C;background:var(--ink);border-color:var(--ink)}
.seg:disabled{opacity:.3;cursor:default}
.grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:1px;background:var(--rule);
  border-top:1px solid var(--rule);border-bottom:1px solid var(--rule)}
.cell{background:var(--bg);padding:16px 16px 14px;display:flex;flex-direction:column;gap:7px;min-height:150px;overflow:hidden;
  transition:background .4s cubic-bezier(.22,1,.36,1)}
a.cell:hover{background:#121418}
.cell.empty{opacity:.25}
.cell__top{display:flex;justify-content:space-between;gap:10px;font-family:"JetBrains Mono",monospace;font-size:8.5px;
  letter-spacing:.16em;text-transform:uppercase;color:var(--mid)}
.cell .n{color:var(--acc)}
.cell__art{display:block;margin:-16px -16px 12px;background:#000;border-bottom:1px solid var(--rule);overflow:hidden;aspect-ratio:16/10}
.cell__art img{width:100%;height:100%;object-fit:cover;display:block;filter:saturate(.96);transition:transform 1s cubic-bezier(.22,1,.36,1)}
.cell:hover .cell__art img{transform:scale(1.03)}
.cell__foot{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:auto}
.cell__acts{display:flex;gap:6px}
.act{font-family:"JetBrains Mono",monospace;font-size:8px;letter-spacing:.18em;text-transform:uppercase;
  background:none;border:1px solid var(--rule);color:var(--mid);padding:4px 7px;border-radius:2px;cursor:pointer;
  transition:color .3s,border-color .3s,background .3s}
.act:hover{color:var(--ink);border-color:rgba(240,237,230,.44);background:rgba(240,237,230,.05)}
.act.done{color:#8BE08B;border-color:#4E8F4E}
.modal{position:fixed;inset:0;z-index:50;display:none;place-items:center;padding:24px;background:rgba(5,6,8,.86);
  -webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px)}
.modal.on{display:grid}
.modal__box{width:min(1400px,100%);height:min(86vh,900px);display:flex;flex-direction:column;background:#0B0C0E;border:1px solid var(--rule)}
.modal__bar{display:flex;justify-content:space-between;align-items:center;gap:16px;padding:9px 12px;border-bottom:1px solid var(--rule);
  font-family:"JetBrains Mono",monospace;font-size:9px;letter-spacing:.2em;text-transform:uppercase;color:var(--mid)}
.modal__bar a{color:var(--acc)}
.modal iframe{flex:1;border:0;width:100%;background:#fff}
.toast{position:fixed;left:50%;bottom:28px;transform:translate(-50%,14px);z-index:60;opacity:0;pointer-events:none;
  background:#EDEAE3;color:#0A0B0C;font-family:"JetBrains Mono",monospace;font-size:10px;letter-spacing:.16em;
  text-transform:uppercase;padding:9px 14px;border-radius:3px;transition:opacity .4s,transform .4s}
.toast.on{opacity:1;transform:translate(-50%,0)}
.cell h2{font-family:"Instrument Serif",serif;font-weight:400;font-size:17px;line-height:1.1;letter-spacing:-.01em}
.cell p{font-size:11.5px;color:var(--mid);line-height:1.4}
/* max grid: thumbnails only, as dense as the width allows */
body.maxgrid .cell{padding:0;min-height:0;gap:0;border:0}
body.maxgrid .cell__top,body.maxgrid .cell h2,body.maxgrid .cell p,body.maxgrid .cell__foot{display:none}
body.maxgrid .cell__art{margin:0;border-bottom:0;aspect-ratio:16/10}
body.maxgrid .grid{grid-template-columns:repeat(6,minmax(0,1fr));gap:2px;background:var(--rule);border:0}
body.maxgrid .cell__art img{filter:none}
body.maxgrid .cell__art:hover{outline:2px solid var(--acc);outline-offset:-2px;position:relative;z-index:2}
body.maxgrid .cell.empty{display:none}
@media (max-width:700px){
  .bar{padding:10px 14px}
  .k{display:none}
  body.maxgrid .grid{grid-template-columns:repeat(2,1fr);gap:2px}
  .grid{grid-template-columns:1fr}
}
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
<div class="bar">
  <div class="bar__l">
    <span class="k">view</span>
    <button class="seg on" data-view="cards">cards</button>
    <button class="seg" data-view="grid">max grid</button>
  </div>
  <div class="bar__r">
    <span class="count" id="count"></span>
    <button class="seg" id="prev" aria-label="previous page">‹</button>
    <span class="pager" id="pager"></span>
    <button class="seg" id="next" aria-label="next page">›</button>
  </div>
</div>
<main class="grid" id="grid">${cells.join('')}</main>
<div class="bar bar--foot">
  <div class="bar__l"><span class="k" id="footcount"></span></div>
  <div class="bar__r">
    <button class="seg" id="prev2" aria-label="previous page">‹ prev</button>
    <span class="pager" id="pager2"></span>
    <button class="seg" id="next2" aria-label="next page">next ›</button>
  </div>
</div>
<footer><span>the hundred</span><span>${metas.length} / 100 built</span></footer>
<div class="modal" id="modal" aria-hidden="true">
  <div class="modal__box">
    <div class="modal__bar"><span id="modalTitle">preview</span><a id="modalOpen" href="#" target="_blank" rel="noopener">open full page ↗</a><button class="act" id="modalClose">close</button></div>
    <iframe id="modalFrame" title="page preview" sandbox="allow-scripts allow-same-origin"></iframe>
  </div>
</div>
<div class="toast" id="toast">prompt copied</div>
<script>
const PROMPTS = ${JSON.stringify(PROMPTS)};
const modal = document.getElementById('modal'), frame = document.getElementById('modalFrame');
const toast = document.getElementById('toast');
function say(t) { toast.textContent = t; toast.classList.add('on'); clearTimeout(say._t); say._t = setTimeout(() => toast.classList.remove('on'), 1800); }
document.querySelectorAll('.cell').forEach((cell) => {
  const n = Number(cell.dataset.n), file = cell.dataset.file;
  cell.querySelectorAll('.act').forEach((b) => b.addEventListener('click', async (ev) => {
    ev.preventDefault();
    if (b.dataset.act === 'preview') {
      document.getElementById('modalTitle').textContent = String(n).padStart(3, '0') + ' · ' + cell.querySelector('h2').textContent;
      document.getElementById('modalOpen').href = file;
      frame.src = file;
      modal.classList.add('on');
    } else {
      try { await navigator.clipboard.writeText(PROMPTS[n]); say('prompt copied · ' + String(n).padStart(3, '0')); }
      catch (e) {
        const ta = document.createElement('textarea'); ta.value = PROMPTS[n]; document.body.appendChild(ta);
        ta.select(); document.execCommand('copy'); ta.remove(); say('prompt copied · ' + String(n).padStart(3, '0'));
      }
      b.classList.add('done'); b.textContent = 'copied'; setTimeout(() => { b.classList.remove('done'); b.textContent = 'prompt'; }, 1600);
    }
  }));
});
const cells = [...document.querySelectorAll('.cell')];
const state = { view: localStorage.getItem('hundred.view') === 'grid' ? 'grid' : 'cards', page: 1 };
// Columns are whatever the grid actually resolved to at this width, so a page
// is always a whole number of rows and never leaves a grey remainder.
// Fixed column counts (see the CSS) keep paging deterministic: grid = 6 cols x
// 5 rows, cards = 4 cols x 4 rows, phones = 10 either way.
const COLS = () => (window.innerWidth <= 700 ? 2 : state.view === 'grid' ? 6 : 4);
const perPage = () => (window.innerWidth <= 700 ? 10 : COLS() * (state.view === 'grid' ? 5 : 4));
const pages = () => Math.max(1, Math.ceil(cells.length / perPage()));

/** Stretch the tail of a final partial row so it fills the full width. */
const fillLastRow = (shown, cols) => {
  const remainder = shown.length % cols;
  shown.forEach((c) => { c.style.gridColumn = ''; });
  if (remainder === 0 || window.innerWidth <= 700) return;
  const tail = shown.slice(shown.length - remainder);
  const base = Math.floor(cols / remainder);
  let spare = cols - base * remainder;
  tail.forEach((c) => {
    const span = base + (spare-- > 0 ? 1 : 0);
    c.style.gridColumn = 'span ' + span;
  });
};
function render() {
  const n = perPage(), total = pages();
  state.page = Math.min(Math.max(1, state.page), total);
  const from = (state.page - 1) * n, to = from + n;
  const shown = cells.slice(from, to);
  cells.forEach((c, i) => { c.style.display = i >= from && i < to ? '' : 'none'; });
  fillLastRow(shown, COLS());
  document.body.classList.toggle('maxgrid', state.view === 'grid');
  document.querySelectorAll('.seg[data-view]').forEach((b) => b.classList.toggle('on', b.dataset.view === state.view));
  const label = state.page + ' / ' + total;
  document.getElementById('pager').textContent = label;
  const p2 = document.getElementById('pager2'); if (p2) p2.textContent = label;
  const visibleCount = Math.min(to, cells.length) - from;
  document.getElementById('count').textContent = visibleCount + ' of ' + cells.length;
  const fc = document.getElementById('footcount'); if (fc) fc.textContent = 'plates ' + (from + 1) + '–' + Math.min(to, cells.length) + ' of ' + cells.length;
  ['prev', 'prev2'].forEach((id) => { const el = document.getElementById(id); if (el) el.disabled = state.page === 1; });
  ['next', 'next2'].forEach((id) => { const el = document.getElementById(id); if (el) el.disabled = state.page === total; });
  const single = total === 1;
  document.querySelectorAll('.bar--foot').forEach((el) => { el.style.display = single ? 'none' : ''; });
  document.querySelectorAll('#prev, #next, #pager, .bar__r .count').forEach((el) => {
    if (el) el.style.display = single ? 'none' : '';
  });
  history.replaceState(null, '', '#p=' + state.page);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
document.querySelectorAll('.seg[data-view]').forEach((b) => b.addEventListener('click', () => {
  state.view = b.dataset.view; localStorage.setItem('hundred.view', state.view); state.page = 1; render();
}));
['prev', 'prev2'].forEach((id) => { const el = document.getElementById(id); if (el) el.addEventListener('click', () => { state.page--; render(); }); });
['next', 'next2'].forEach((id) => { const el = document.getElementById(id); if (el) el.addEventListener('click', () => { state.page++; render(); }); });
document.addEventListener('keydown', (e) => {
  if (modal.classList.contains('on')) return;
  if (e.key === 'ArrowRight') { state.page++; render(); }
  if (e.key === 'ArrowLeft') { state.page--; render(); }
});
let rt; window.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(render, 180); });
const m = location.hash.match(/p=(\d+)/); if (m) state.page = Number(m[1]);
render();
const close = () => { modal.classList.remove('on'); frame.src = 'about:blank'; };
document.getElementById('modalClose').addEventListener('click', close);
modal.addEventListener('click', (e) => { if (e.target === modal) close(); });
addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
</script>
</body></html>`);

console.log(`index written — ${metas.length} / 100 pages present`);
const missing = [];
for (let i = 1; i <= 100; i++) if (!have.has(i)) missing.push(i);
if (missing.length) console.log(`missing: ${missing.join(',')}`);
