import { readFile, writeFile, mkdir, rm } from 'node:fs/promises';
import path from 'node:path';
import * as P1 from './pages/a.mjs';
import * as P2 from './pages/b.mjs';
import * as P3 from './pages/c.mjs';
import * as P4 from './pages/d.mjs';
import * as P5 from './pages/e.mjs';
import * as P6 from './pages/f.mjs';
import * as P7 from './pages/g.mjs';
import * as P8 from './pages/h.mjs';
import * as P9 from './pages/i.mjs';
import * as P10 from './pages/j.mjs';

const ROOT = path.resolve(import.meta.dirname, '..');
const P = (...p) => path.join(ROOT, ...p);
const CSS = await readFile(P('src/edition.css'), 'utf8');


const RIG = `
const fig = document.getElementById('fig');
const cvs = document.getElementById('c'), ctx = cvs.getContext('2d');
let W = 0, H = 0; const DPR = Math.min(2, window.devicePixelRatio || 1);
function cssv(n){ return getComputedStyle(document.body).getPropertyValue(n).trim(); }
let C = { bg: cssv('--bg'), ink: cssv('--ink'), mid: cssv('--mid'), acc: cssv('--acc'), acc2: cssv('--acc2'), stage: cssv('--stage') };
const P = { x: -9e9, y: -9e9, down: false, moved: false };
const TAU = Math.PI * 2;
const cl = (v,a,b) => v<a?a:v>b?b:v, lerp = (a,b,t) => a+(b-a)*t;
const rnd = (a=1,b=0) => b+Math.random()*(a-b);
function fit(){
  const r = fig.getBoundingClientRect();
  W = Math.max(1, r.width); H = Math.max(1, r.height);
  cvs.width = Math.floor(W*DPR); cvs.height = Math.floor(H*DPR);
  ctx.setTransform(DPR,0,0,DPR,0,0);
  if (window.__rs) window.__rs();
}
fig.addEventListener('pointermove', (e) => {
  const r = fig.getBoundingClientRect();
  P.x = e.clientX - r.left; P.y = e.clientY - r.top; P.moved = true;
  fig.classList.add('touched'); if (window.__pm) window.__pm();
}, { passive: true });
fig.addEventListener('pointerdown', () => { P.down = true; fig.classList.add('touched'); if (window.__pd) window.__pd(); }, { passive: true });
window.addEventListener('pointerup', () => { P.down = false; });
window.addEventListener('resize', fit);
new ResizeObserver(fit).observe(fig);
fit();
if (window.__init) window.__init();
let t0 = performance.now(), prev = t0;
function loop(now){
  const t = (now - t0)/1000, dt = Math.min(.05, Math.max(0,(now - prev)/1000));
  prev = now;
  draw(t, dt);
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
`;

export const EDITIONS = {
  ink:    { bg: '#0A0C10', ink: '#EDEAE2', mid: '#8E9297', rule: 'rgba(237,234,226,.14)', acc: '#C9553D', acc2: '#6C8AA6', stage: '#06080B' },
  paper:  { bg: '#EDE7DA', ink: '#17181A', mid: '#5E5C55', rule: 'rgba(23,24,26,.16)', acc: '#2F4B5E', acc2: '#A8543C', stage: '#E3DCCB' },
  oxblood:{ bg: '#120A0B', ink: '#F1E4DC', mid: '#A08C86', rule: 'rgba(241,228,220,.14)', acc: '#C4432B', acc2: '#B08A5E', stage: '#0B0506' },
  petrol: { bg: '#071016', ink: '#DFEDF2', mid: '#7F99A3', rule: 'rgba(223,237,242,.13)', acc: '#4FB3C7', acc2: '#C9A227', stage: '#040A0E' },
  ember:  { bg: '#100A07', ink: '#F3E3CC', mid: '#A08D75', rule: 'rgba(243,227,204,.13)', acc: '#FF7A3D', acc2: '#8A2B1E', stage: '#080403' },
  frost:  { bg: '#EFF2F4', ink: '#101A21', mid: '#5C6A73', rule: 'rgba(16,26,33,.15)', acc: '#3E93B8', acc2: '#8C6A4A', stage: '#E5EBEE' },
  moss:   { bg: '#0B0F0A', ink: '#E9EFDC', mid: '#8C9880', rule: 'rgba(233,239,220,.13)', acc: '#C6E86A', acc2: '#7A5C9E', stage: '#060A05' },
  bone:   { bg: '#F2EDE2', ink: '#141414', mid: '#6A655C', rule: 'rgba(20,20,20,.16)', acc: '#8C2F1B', acc2: '#2F4B5E', stage: '#E9E2D3' },
};

const ALL = [...P1.list, ...P2.list, ...P3.list, ...P4.list, ...P5.list, ...P6.list, ...P7.list, ...P8.list, ...P9.list, ...P10.list]
  .sort((a, b) => a.n - b.n);

const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const pad = (n) => String(n).padStart(3, '0');
const fileOf = (p) => `${pad(p.n)}-${(p.title || 'plate').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 42)}.html`;

function css(ed) {
  return `:root{
  --bg:${ed.bg};--ink:${ed.ink};--mid:${ed.mid};--rule:${ed.rule};--acc:${ed.acc};--acc2:${ed.acc2};--stage:${ed.stage};
}`;
}

function poster(p) {
  return `<main>
  <figure class="figure" id="fig"><canvas id="c"></canvas></figure>
  <span class="vlabel">${esc(p.vlabel || (p.section + ' · plate ' + pad(p.n)))}</span>
  <div class="crop" aria-hidden="true"><s></s><s></s><s></s><s></s></div>
  <div class="meter">${esc((p.meter && p.meter.label) || 'exposure')}<b id="meter">0.0 s</b></div>
  <div class="type"><h1>${esc(p.bigTitle || p.title)}</h1></div>
  <p class="line">${esc(p.line || p.stand)}</p>
  <div class="tally" id="tally"></div>
  ${p.extra || ''}
</main>`;
}

function indexLayout(p) {
  const rows = Array.from({ length: p.ledger || 41 }, (_, i) =>
    `<span class="${i === (p.mark || 17) ? 'hot' : ''}">${String(i + 1).padStart(2, '0')} ${esc((p.ledgerWord || 'band'))}</span>`).join('');
  return `<main>
  <div class="ledger" aria-hidden="true">${rows}</div>
  <div class="stage">
    <div class="type"><h1 class="d">${p.title}</h1></div>
    <figure class="figure figure--frame" id="fig"><canvas id="c"></canvas><span class="fig-note">${esc(p.figLabel || 'fig. 1')}</span><span class="hint">${esc(p.hint || 'move to disturb')}</span></figure>
    <p class="stand">${p.stand}</p>
  </div>
  <div class="field">
    <span class="k">${esc(p.kicker || '')}</span>
    <span class="big">${esc((p.field && p.field.big) || '')}</span>
    <span class="small">${esc((p.field && p.field.small) || p.caption || '')}</span>
  </div>
  ${p.extra || ''}
</main>`;
}

function page(p, all) {
  const ed = EDITIONS[p.edition] || EDITIONS.ink;
  const i = all.findIndex((x) => x.n === p.n);
  const prev = all[(i - 1 + all.length) % all.length];
  const next = all[(i + 1) % all.length];
  const body = (p.body || []).map((t) => `<p>${t}</p>`).join('');
  const figLabel = p.figLabel || 'fig. 1';
  const caption = p.caption || '';
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(p.title)} — The Hundred</title>
<meta name="description" content="${esc(p.stand)}">
<link rel="stylesheet" href="../assets/fonts.css">
<style>${css(ed)}${CSS}${p.css || ''}</style>
</head>
<body class="${p.layout}">
<header class="masthead">
  <span><b>the hundred</b> &nbsp;/&nbsp; ${esc(p.section || 'plates')}</span>
  <nav><a href="../index.html">contents</a><a href="${fileOf(prev)}">‹ ${pad(prev.n)}</a><a href="${fileOf(next)}">${pad(next.n)} ›</a></nav>
</header>

${p.layout === 'l-poster' ? poster(p) : p.layout === 'l-index' ? indexLayout(p) : `<main>
  ${p.numeral ? `<span class="huge" aria-hidden="true">${esc(p.numeral)}</span>` : (p.extra || '')}
  <div class="col">
    <span class="kicker">${esc(p.kicker || '')}</span>
    <h1 class="d">${p.title}</h1>
    <p class="stand">${p.stand}</p>
    <hr class="rule">
    <div class="body">${body}</div>
  </div>
  <figure class="figure figure--frame" id="fig">
    <canvas id="c"></canvas>
    <span class="fig-note">${esc(figLabel)}</span>
    <span class="hint">${esc(p.hint || 'move to disturb')}</span>
  </figure>
  ${p.extra || ''}
</main>`}

<footer class="footline">
  <span class="folio">${pad(p.n)} / ${pad(all.length)}</span>
  <span class="folio">${esc(p.caption || p.stand || '')}</span>
  <span class="folio">${esc(p.edition)} edition</span>
</footer>

<script>${RIG}
${p.script}</script>
</body>
</html>
`;
}

/* ---------- contents ---------- */
function contents(all) {
  const rows = all.map((p) => {
    const ed = EDITIONS[p.edition] || EDITIONS.ink;
    return `<a class="row" href="p/${fileOf(p)}">
      <span class="row__n">${pad(p.n)}</span>
      <span class="row__t">${esc(p.title)}</span>
      <span class="row__s">${esc(p.section || '')}</span>
      <span class="row__dot" style="background:${ed.acc}"></span>
    </a>`;
  }).join('');

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>The Hundred — one hundred designed pages</title>
<meta name="description" content="One hundred pages, each a designed plate: type, figure, caption, and something to disturb.">
<link rel="stylesheet" href="assets/fonts.css">
<style>
:root{--bg:#0A0C10;--ink:#EDEAE2;--mid:#8E9297;--rule:rgba(237,234,226,.14);--acc:#C9553D}
*,*::before,*::after{margin:0;padding:0;box-sizing:border-box}
body{background:var(--bg);color:var(--ink);font-family:"Archivo",system-ui,sans-serif;-webkit-font-smoothing:antialiased}
a{color:inherit;text-decoration:none}
.hero{padding:clamp(40px,7vw,96px) clamp(16px,3.4vw,44px) clamp(24px,3vw,40px);position:relative;overflow:hidden}
.hero::after{content:"";position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(52% 46% at 12% 0%,rgba(201,85,61,.18),transparent 70%),
             radial-gradient(46% 42% at 88% 6%,rgba(108,138,166,.16),transparent 70%)}
.k{position:relative;font-family:"IBM Plex Mono",monospace;font-size:9px;letter-spacing:.34em;text-transform:uppercase;color:var(--acc)}
h1{position:relative;font-family:"Gloock",Georgia,serif;font-weight:400;font-size:clamp(40px,8.4vw,116px);line-height:.9;letter-spacing:-.03em;margin-top:16px}
h1 em{font-style:normal;color:var(--acc)}
.lede{position:relative;max-width:56ch;margin-top:20px;color:var(--mid);font-size:clamp(13.5px,1.05vw,16px);line-height:1.65}
.meta{position:relative;display:flex;gap:clamp(16px,3vw,40px);margin-top:26px;font-family:"IBM Plex Mono",monospace;font-size:9px;letter-spacing:.2em;text-transform:uppercase;color:var(--mid)}
.meta b{display:block;font-family:"Gloock",serif;font-size:clamp(18px,2vw,26px);color:var(--ink);letter-spacing:0;text-transform:none;margin-top:4px}
.list{display:grid;grid-template-columns:1fr 1fr;gap:0 clamp(24px,4vw,64px);padding:0 clamp(16px,3.4vw,44px) clamp(50px,8vw,90px);max-width:1560px;margin-inline:auto}
.row{display:grid;grid-template-columns:34px 1fr auto 8px;gap:12px;align-items:baseline;
  padding:10px 6px;border-bottom:1px solid var(--rule);transition:background .45s cubic-bezier(.22,1,.36,1),padding-left .45s cubic-bezier(.22,1,.36,1)}
.row:hover{background:rgba(237,234,226,.045);padding-left:12px}
.row__n{font-family:"IBM Plex Mono",monospace;font-size:9px;letter-spacing:.1em;color:var(--mid)}
.row__t{font-size:14.5px;letter-spacing:-.005em}
.row__s{font-family:"IBM Plex Mono",monospace;font-size:8.5px;letter-spacing:.16em;text-transform:uppercase;color:var(--mid)}
.row__dot{width:7px;height:7px;border-radius:50%;align-self:center}
footer{padding:22px clamp(16px,3.4vw,44px) 40px;border-top:1px solid var(--rule);display:flex;justify-content:space-between;
  font-family:"IBM Plex Mono",monospace;font-size:9px;letter-spacing:.2em;text-transform:uppercase;color:var(--mid)}
@media (max-width:860px){.list{grid-template-columns:1fr}.row__s{display:none}}
</style>
</head>
<body>
<header class="hero">
  <div class="k">an exhibition of one hundred pages</div>
  <h1>The <em>Hundred</em></h1>
  <p class="lede">Each page is a designed plate — a title, a standfirst, a paragraph worth reading, a live
  figure and a caption beneath it. The figure is one element of the composition, not the whole page.
  Move the pointer over any plate and it answers.</p>
  <div class="meta">
    <div>pages<b>${all.length}</b></div>
    <div>editions<b>8</b></div>
    <div>layouts<b>9</b></div>
  </div>
</header>
<main class="list">${rows}</main>
<footer><span>the hundred</span><span>← → to turn pages</span></footer>
<script>
addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight') { const a = document.querySelector('.row'); if (a) location.href = a.href; }
});
</script>
</body>
</html>
`;
}

await rm(P('p'), { recursive: true, force: true });
await mkdir(P('p'), { recursive: true });
await mkdir(P('thumbs'), { recursive: true });

for (const p of ALL) await writeFile(P('p', fileOf(p)), page(p, ALL));
await writeFile(P('index.html'), contents(ALL));
await writeFile(P('manifest.json'), JSON.stringify(ALL.map((p) => ({ n: p.n, title: p.title, edition: p.edition, layout: p.layout, file: fileOf(p) })), null, 1));

const missing = [];
for (let i = 1; i <= 100; i++) if (!ALL.some((p) => p.n === i)) missing.push(i);
console.log(`built ${ALL.length} pages`);
if (missing.length) console.log(`unwritten: ${missing.join(',')}`);
