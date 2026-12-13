// Four plates at the new bar: designed page + live figure + real copy.
export const list = [

{
  n: 1,
  title: 'The Long Exposure',
  section: 'light',
  kicker: 'plate one · a study in accumulation',
  stand: 'A photograph is an argument about time. This one is made of every particle that passed while the shutter was open — and it never closes.',
  body: [
    'The first photographers could not stop motion, so they learned to accept it. A carriage crossing the boulevard became a smear; a crowd became a soft grey river. What looked like a defect turned out to be a truer picture of the city than any instant could be.',
    'Move your hand across the plate and you add your own exposure to theirs. The bright threads are older. The thin ones are still deciding where to go.',
  ],
  caption: 'fig. 1 — accumulation buffer, 2,400 particles, no shutter',
  figLabel: 'fig. 1 / long exposure',
  hint: 'drag to expose',
  edition: 'ink',
  layout: 'l-split',
  script: `
let parts = [];
__init = __rs = function () {
  parts = [];
  for (let i = 0; i < 340; i++) parts.push({
    x: rnd(W), y: rnd(H), a: rnd(TAU), s: rnd(1.4, .35), h: rnd(1), life: rnd(1, .5)
  });
  ctx.fillStyle = C.stage; ctx.fillRect(0, 0, W, H);
};
function draw(t, dt) {
  // the shutter never closes: fade what is already there instead of clearing it
  ctx.fillStyle = 'rgba(6,8,11,0.008)';
  ctx.fillRect(0, 0, W, H);
  for (const p of parts) {
    const flow = Math.sin(p.x * .006 + t * .3) * .9 + Math.cos(p.y * .008 - t * .2) * .9;
    p.a += flow * dt * 2.2 + (p.h - .5) * dt * 1.4;
    if (P.moved) {
      const dx = p.x - P.x, dy = p.y - P.y, d = Math.hypot(dx, dy) + 1;
      if (d < 150) p.a += (Math.atan2(dy, dx) - p.a) * .03;
    }
    const nx = p.x + Math.cos(p.a) * p.s * 210 * dt;
    const ny = p.y + Math.sin(p.a) * p.s * 210 * dt;
    ctx.strokeStyle = p.h > .76
      ? 'rgba(201,85,61,' + (0.75 * p.life) + ')'
      : 'rgba(108,138,166,' + (0.6 * p.life) + ')';
    ctx.lineWidth = p.h > .9 ? 1.6 : 1.0;
    ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(nx, ny); ctx.stroke();
    p.x = (nx + W) % W; p.y = (ny + H) % H;
  }
  const hz = H * .86;
  ctx.strokeStyle = 'rgba(237,234,226,0.12)'; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(0, hz); ctx.lineTo(W, hz); ctx.stroke();
}`,
},

{
  n: 2,
  title: 'Forty-One Ways to Measure Silence',
  section: 'sound',
  kicker: 'plate two · an inventory',
  stand: 'Silence is not the absence of signal. It is a signal so quiet that the room has to be measured before you can hear it.',
  body: [
    'Anechoic chambers are the quietest rooms humans have built, and nobody can stay in one for long. Without reflections the ears begin to invent sound — the blood in your neck, the fluid in your inner ear. The room is silent; the listener is not.',
    'This plate draws forty-one band levels of a room that is trying very hard to be empty. The loudest thing in it is you, moving.',
  ],
  caption: 'fig. 2 — forty-one band levels, room noise floor, 1.4s window',
  figLabel: 'fig. 2 / band levels',
  hint: 'hold to quiet it',
  edition: 'paper',
  layout: 'l-numeral',
  extra: '',
  numeral: '41',
  script: `
let bands = [];
__init = __rs = function () {
  bands = [];
  const n = 41;
  for (let i = 0; i < n; i++) bands.push({ v: rnd(.5, .1), p: rnd(TAU), s: rnd(1.6, .6) });
};
function draw(t, dt) {
  ctx.fillStyle = C.stage; ctx.fillRect(0, 0, W, H);
  const n = bands.length;
  const gap = W / (n + 1);
  const mid = H * .58;
  // the room's noise floor: a thin dashed rule
  ctx.strokeStyle = 'rgba(23,24,26,0.18)'; ctx.setLineDash([3, 5]); ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(0, mid); ctx.lineTo(W, mid); ctx.stroke(); ctx.setLineDash([]);
  for (let i = 0; i < n; i++) {
    const b = bands[i];
    const target = P.down ? .06 + rnd(.05) : .18 + Math.abs(Math.sin(t * b.s + b.p)) * .3 + (P.moved ? .35 * cl(1 - Math.abs(i * gap - P.x) / 120, 0, 1) : 0);
    b.v = lerp(b.v, target, .08);
    const h = b.v * H * .62;
    const x = gap * (i + 1);
    ctx.strokeStyle = b.v > .5 ? 'rgba(47,75,94,0.95)' : 'rgba(47,75,94,0.42)';
    ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(x, mid - h); ctx.lineTo(x, mid + h * .32); ctx.stroke();
    ctx.fillStyle = 'rgba(168,84,60,0.9)';
    ctx.fillRect(x - 1.6, mid - h - 3, 3.2, 2.2);
  }
  // the measurement bracket
  ctx.strokeStyle = 'rgba(23,24,26,0.30)'; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(10, mid + H * .3); ctx.lineTo(W - 10, mid + H * .3); ctx.stroke();
}`,
},

{
  n: 3,
  title: 'The Tide Room',
  section: 'water',
  kicker: 'plate three · a room that fills',
  stand: 'A tide is a very slow argument between two large objects, conducted through everything wet on the planet.',
  body: [
    'The moon does not pull the sea. It pulls the whole earth, and the sea lags behind — the lag is the tide. Twice a day the water arrives late for an appointment it never agreed to.',
    'This room has been filling since you arrived. Every ripple you make is a smaller tide, arguing with the larger one, and losing.',
  ],
  caption: 'fig. 3 — surface displacement, two interfering wave trains',
  figLabel: 'fig. 3 / surface',
  hint: 'stir the water',
  edition: 'petrol',
  layout: 'l-bleed',
  script: `
let rip = [];
__pd = function () { rip.push({ x: P.x, y: P.y, r: 0, a: 1 }); };
function draw(t, dt) {
  ctx.fillStyle = C.stage; ctx.fillRect(0, 0, W, H);
  const hz = H * .42;
  // sky: a band of light above the water
  const g = ctx.createLinearGradient(0, 0, 0, hz);
  g.addColorStop(0, 'rgba(79,179,199,0.16)'); g.addColorStop(1, 'rgba(4,10,14,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, hz);
  // the water: stacked wave rules with two interfering trains
  const rows = 44;
  for (let i = 0; i < rows; i++) {
    const f = i / rows;
    const y = hz + f * (H - hz) * 1.05;
    ctx.beginPath();
    for (let x = 0; x <= W; x += 8) {
      let y2 = y + Math.sin(x * .018 + t * 1.1 - f * 4) * (3 + f * 9)
                 + Math.sin(x * .041 - t * .8 + f * 7) * (1.5 + f * 4);
      for (const r of rip) {
        const d = Math.hypot(x - r.x, y2 - r.y);
        if (d > r.r - 26 && d < r.r + 26) y2 -= Math.sin((d - r.r) * .18) * 12 * r.a;
      }
      x ? ctx.lineTo(x, y2) : ctx.moveTo(x, y2);
    }
    ctx.strokeStyle = 'rgba(223,237,242,' + (0.05 + f * 0.30) + ')';
    ctx.lineWidth = .9;
    ctx.stroke();
  }
  for (let i = rip.length - 1; i >= 0; i--) { rip[i].r += 190 * dt; rip[i].a -= dt * .5; if (rip[i].a <= 0) rip.splice(i, 1); }
  // moon: the thing doing the arguing
  ctx.beginPath(); ctx.arc(W * .8, hz * .48, Math.min(W, H) * .06, 0, TAU);
  ctx.fillStyle = 'rgba(201,162,39,0.92)'; ctx.fill();
  ctx.beginPath(); ctx.arc(W * .8, hz * .48, Math.min(W, H) * .1, 0, TAU);
  ctx.fillStyle = 'rgba(201,162,39,0.10)'; ctx.fill();
}`,
},

{
  n: 4,
  title: 'An Inventory of Small Weather',
  section: 'air',
  kicker: 'plate four · a catalogue',
  stand: 'Every room has a climate. Most of them are never recorded, which is why we are surprised when a room is cold.',
  body: [
    'Pressed between two panes of glass, a weather system becomes a document: the vapour that was in the air on a Tuesday, made permanent. The nineteenth century called these "weather diaries" and produced them in the tens of thousands.',
    'This is the inventory of one room, drawn as contour lines. The rings breathe because the air does. Hold the plate and you add a body to the room — twenty degrees and a great deal of water.',
  ],
  caption: 'fig. 4 — isobars of one room over eighteen minutes',
  figLabel: 'fig. 4 / isobars',
  hint: 'hold to warm the room',
  edition: 'bone',
  layout: 'l-plate',
  script: `
function draw(t, dt) {
  ctx.fillStyle = C.stage; ctx.fillRect(0, 0, W, H);
  const cx = W * (.5 + (P.moved ? (P.x / W - .5) * .1 : 0));
  const cy = H * (.52 + (P.moved ? (P.y / H - .5) * .1 : 0));
  const warm = P.down ? 1 : 0;
  const rings = 16;
  for (let k = 0; k < rings; k++) {
    const base = 14 + k * (Math.min(W, H) * .028);
    ctx.beginPath();
    for (let a = 0; a <= 64; a++) {
      const ang = (a / 64) * TAU;
      const wob = Math.sin(ang * 3 + t * (0.5 + warm * .8) + k * .35) * (3 + k * 1.4)
                + Math.sin(ang * 5 - t * .7 + k * .7) * (1.4 + k * .5);
      const r = base + wob * (1 + warm * .4);
      const x = cx + Math.cos(ang) * r * 1.25, y = cy + Math.sin(ang) * r;
      a ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
    }
    ctx.closePath();
    ctx.strokeStyle = k % 4 === 0
      ? 'rgba(140,47,27,' + (0.5 - k * 0.015 + warm * .12) + ')'
      : 'rgba(20,20,20,' + (0.28 - k * 0.008) + ')';
    ctx.lineWidth = k % 4 === 0 ? 1.2 : .7;
    ctx.stroke();
  }
  // a small temperature tick in the corner of the plate
  ctx.fillStyle = 'rgba(140,47,27,0.9)';
  ctx.fillRect(W - 30, H - 30 - (12 + warm * 26), 2, 12 + warm * 26);
  ctx.strokeStyle = 'rgba(20,20,20,0.4)'; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(W - 34, H - 28); ctx.lineTo(W - 24, H - 28); ctx.stroke();
}`,
},
];
