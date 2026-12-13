// Two plates at the design-dense bar: the page is the composition, words are labels.
export const list = [

{
  n: 1,
  title: 'The Long Exposure',
  bigTitle: 'EXPOSURE',
  section: 'light',
  kicker: 'plate one / a study in accumulation',
  stand: 'the shutter never closes',
  line: 'the shutter never closes',
  vlabel: 'light · plate 001 · accumulation buffer',
  caption: 'fig. 1 — accumulation buffer, 340 particles, no shutter',
  figLabel: 'fig. 1',
  hint: 'drag to expose',
  edition: 'ink',
  layout: 'l-poster',
  meter: { label: 'open for' },
  css: `.l-poster .figure{opacity:1}`,
  script: `
let parts = [], drag = 0, seconds = 0, tally = null;
__init = __rs = function () {
  parts = [];
  for (let i = 0; i < 380; i++) parts.push({ x: rnd(W), y: rnd(H), a: rnd(TAU), s: rnd(1.5, .3), h: rnd(1), life: rnd(1, .45) });
  ctx.fillStyle = C.stage; ctx.fillRect(0, 0, W, H);
  tally = document.getElementById('tally');
  if (tally && !tally.childElementCount) for (let i = 0; i < 60; i++) tally.appendChild(document.createElement('i'));
};
__pm = function () { drag = 1; };
function draw(t, dt) {
  ctx.fillStyle = 'rgba(6,8,11,0.007)';
  ctx.fillRect(0, 0, W, H);
  drag *= 0.985;
  seconds = t;
  for (const p of parts) {
    const flow = Math.sin(p.x * .006 + t * .3) * .9 + Math.cos(p.y * .008 - t * .2) * .9;
    p.a += flow * dt * 2.4 + (p.h - .5) * dt * 1.5;
    if (P.moved) {
      const dx = p.x - P.x, dy = p.y - P.y, d = Math.hypot(dx, dy) + 1;
      if (d < 200) p.a += (Math.atan2(dy, dx) - p.a) * .05 * (0.4 + drag);
    }
    const nx = p.x + Math.cos(p.a) * p.s * 230 * dt;
    const ny = p.y + Math.sin(p.a) * p.s * 230 * dt;
    ctx.strokeStyle = p.h > .76 ? 'rgba(201,85,61,' + (0.8 * p.life) + ')' : 'rgba(108,138,166,' + (0.55 * p.life) + ')';
    ctx.lineWidth = p.h > .9 ? 1.7 : 1.0;
    ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(nx, ny); ctx.stroke();
    p.x = (nx + W) % W; p.y = (ny + H) % H;
  }
  // a rule stack: the horizon and its registry
  const hz = H * .82;
  ctx.strokeStyle = 'rgba(237,234,226,0.14)'; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(0, hz); ctx.lineTo(W, hz); ctx.stroke();
  for (let i = 1; i < 5; i++) {
    ctx.strokeStyle = 'rgba(237,234,226,' + (0.05 - i * 0.008) + ')';
    ctx.beginPath(); ctx.moveTo(0, hz + i * 7); ctx.lineTo(W, hz + i * 7); ctx.stroke();
  }
  const m = document.getElementById('meter');
  if (m) m.textContent = seconds.toFixed(1) + ' s';
  if (tally) {
    const n = Math.min(60, Math.floor(seconds * 1.4));
    for (let i = 0; i < tally.childElementCount; i++) {
      tally.children[i].style.opacity = i < n ? '1' : '0.14';
      tally.children[i].style.height = (10 + (i % 5) * 3) + 'px';
    }
  }
}`,
},

{
  n: 2,
  title: 'Forty-One Ways to Measure Silence',
  section: 'sound',
  kicker: 'plate two / an inventory of a room',
  stand: 'the quietest thing here is you, moving',
  caption: 'fig. 2 — 41 band levels of a room noise floor',
  figLabel: 'fig. 2 — band levels',
  hint: 'hold to quieten it',
  edition: 'paper',
  layout: 'l-index',
  ledger: 41,
  ledgerWord: 'band',
  mark: 17,
  field: { big: '−18.4 dB', small: 'noise floor / 1.4 s window' },
  script: `
let bands = [];
__init = __rs = function () {
  bands = [];
  for (let i = 0; i < 41; i++) bands.push({ v: rnd(.5, .1), p: rnd(TAU), s: rnd(1.6, .6) });
};
function draw(t, dt) {
  ctx.fillStyle = C.stage; ctx.fillRect(0, 0, W, H);
  const n = bands.length, gap = W / (n + 1), mid = H * .62;
  ctx.strokeStyle = 'rgba(23,24,26,0.2)'; ctx.setLineDash([3, 5]); ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(0, mid); ctx.lineTo(W, mid); ctx.stroke(); ctx.setLineDash([]);
  for (let i = 0; i < n; i++) {
    const b = bands[i];
    const prox = P.moved ? cl(1 - Math.abs(i * gap - P.x) / 130, 0, 1) : 0;
    const target = P.down ? .05 + rnd(.04) : .16 + Math.abs(Math.sin(t * b.s + b.p)) * .26 + prox * .46;
    b.v = lerp(b.v, target, .08);
    const h = b.v * H * .62, x = gap * (i + 1);
    ctx.strokeStyle = b.v > .48 ? 'rgba(47,75,94,0.95)' : 'rgba(47,75,94,0.4)';
    ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(x, mid - h); ctx.lineTo(x, mid + h * .3); ctx.stroke();
    ctx.fillStyle = 'rgba(168,84,60,0.95)'; ctx.fillRect(x - 1.7, mid - h - 3.5, 3.4, 2.4);
  }
  ctx.strokeStyle = 'rgba(23,24,26,0.34)'; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(8, H - 16); ctx.lineTo(W - 8, H - 16); ctx.stroke();
  for (let i = 0; i <= 10; i++) {
    const x = 8 + (W - 16) * (i / 10);
    ctx.beginPath(); ctx.moveTo(x, H - 16); ctx.lineTo(x, H - (i % 5 === 0 ? 26 : 21)); ctx.stroke();
  }
}`,
},

{
  n: 3,
  title: 'The Tide Room',
  section: 'water',
  kicker: 'plate three / a room that fills',
  stand: 'a tide is a slow argument between two large objects',
  caption: 'fig. 3 — surface displacement, two interfering trains',
  figLabel: 'fig. 3 — surface',
  hint: 'stir the water',
  edition: 'petrol',
  layout: 'l-bleed',
  body: [],
  script: `
let rip = [];
__pd = function () { rip.push({ x: P.x, y: P.y, r: 0, a: 1 }); };
function draw(t, dt) {
  ctx.fillStyle = C.stage; ctx.fillRect(0, 0, W, H);
  const hz = H * .40;
  const g = ctx.createLinearGradient(0, 0, 0, hz);
  g.addColorStop(0, 'rgba(79,179,199,0.18)'); g.addColorStop(1, 'rgba(4,10,14,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, hz);
  const rows = 48;
  for (let i = 0; i < rows; i++) {
    const f = i / rows, y = hz + f * (H - hz) * 1.05;
    ctx.beginPath();
    for (let x = 0; x <= W; x += 7) {
      let y2 = y + Math.sin(x * .017 + t * 1.1 - f * 4) * (2 + f * 11)
                 + Math.sin(x * .043 - t * .8 + f * 7) * (1.2 + f * 5);
      for (const r of rip) {
        const d = Math.hypot(x - r.x, y2 - r.y);
        if (d > r.r - 30 && d < r.r + 30) y2 -= Math.sin((d - r.r) * .17) * 14 * r.a;
      }
      x ? ctx.lineTo(x, y2) : ctx.moveTo(x, y2);
    }
    ctx.strokeStyle = 'rgba(223,237,242,' + (0.04 + f * 0.34) + ')';
    ctx.lineWidth = .85; ctx.stroke();
  }
  for (let i = rip.length - 1; i >= 0; i--) { rip[i].r += 200 * dt; rip[i].a -= dt * .48; if (rip[i].a <= 0) rip.splice(i, 1); }
  ctx.beginPath(); ctx.arc(W * .82, hz * .5, Math.min(W, H) * .055, 0, TAU);
  ctx.fillStyle = 'rgba(201,162,39,0.95)'; ctx.fill();
  ctx.beginPath(); ctx.arc(W * .82, hz * .5, Math.min(W, H) * .1, 0, TAU);
  ctx.fillStyle = 'rgba(201,162,39,0.09)'; ctx.fill();
}`,
},

{
  n: 4,
  title: 'An Inventory of Small Weather',
  section: 'air',
  kicker: 'plate four / a catalogue',
  stand: 'every room has a climate; most are never recorded',
  caption: 'fig. 4 — isobars of one room over eighteen minutes',
  figLabel: 'fig. 4 — isobars',
  hint: 'hold to warm the room',
  edition: 'bone',
  layout: 'l-plate',
  body: [],
  script: `
function draw(t, dt) {
  ctx.fillStyle = C.stage; ctx.fillRect(0, 0, W, H);
  const cx = W * (.5 + (P.moved ? (P.x / W - .5) * .08 : 0));
  const cy = H * (.52 + (P.moved ? (P.y / H - .5) * .08 : 0));
  const warm = P.down ? 1 : 0;
  for (let k = 0; k < 18; k++) {
    const base = 10 + k * (Math.min(W, H) * .026);
    ctx.beginPath();
    for (let a = 0; a <= 72; a++) {
      const ang = (a / 72) * TAU;
      const wob = Math.sin(ang * 3 + t * (0.5 + warm * .9) + k * .35) * (2.5 + k * 1.5)
                + Math.sin(ang * 5 - t * .7 + k * .7) * (1.2 + k * .55);
      const r = base + wob * (1 + warm * .5);
      const x = cx + Math.cos(ang) * r * 1.3, y = cy + Math.sin(ang) * r;
      a ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
    }
    ctx.closePath();
    ctx.strokeStyle = k % 4 === 0 ? 'rgba(140,47,27,' + (0.55 - k * 0.016 + warm * .12) + ')' : 'rgba(20,20,20,' + (0.3 - k * 0.009) + ')';
    ctx.lineWidth = k % 4 === 0 ? 1.3 : .65;
    ctx.stroke();
  }
  ctx.fillStyle = 'rgba(140,47,27,0.9)';
  ctx.fillRect(W - 26, H - 30 - (10 + warm * 30), 2, 10 + warm * 30);
  ctx.strokeStyle = 'rgba(20,20,20,0.45)'; ctx.lineWidth = 1;
  for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(W - 31, H - 30 - i * 8); ctx.lineTo(W - 21, H - 30 - i * 8); ctx.stroke(); }
}`,
},
];
