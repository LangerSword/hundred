// One bespoke art-direction card per page. No two cards share a palette,
// and composition + hero are strided so neighbours never match.
const COMPOSITIONS = [
  { id: 'object-air',   rule: 'One small object, immense margins. The page is mostly empty field with a single artefact and a hairline. Nothing else.' },
  { id: 'dense-grid',   rule: 'A dense grid of many small marks or cells — 40 to 200 of them. The page reads as texture at a glance and detail up close.' },
  { id: 'bands',        rule: 'Horizontal bands of unequal height stacked edge to edge. Type sits inside a band, not on top of the page.' },
  { id: 'diagonal',     rule: 'The page is split on a hard diagonal. Two fields, two tones, type crossing the seam.' },
  { id: 'stack',        rule: 'Everything centred on one vertical axis and stacked, symmetric. Classical, frontal, still.' },
  { id: 'type-texture', rule: 'Type itself is the image: set at enormous scale, repeated, cropped, half off-page, treated as material rather than as a message.' },
  { id: 'plate',        rule: 'A technical or scientific plate: numbered callouts, leader lines, a scale bar, a caption block. Reads like documentation of a real thing.' },
  { id: 'collage',      rule: 'Overlapping planes at slight angles with visible edges and shadow — cut paper, not flat rectangles.' },
  { id: 'line-only',    rule: 'A single continuous line drawing, no fills, no shading, on a bare field. The drawing carries everything.' },
  { id: 'two-column',   rule: 'Two columns with a hard rule between them, unequal widths, content deliberately unbalanced across the divide.' },
];

// 92+ distinct palettes: golden-angle hue with a rotating relationship, so no two are alike.
const REL = [
  (h) => ({ bg: hsl(h, 8, 96), ink: hsl(h, 30, 12), a1: hsl(h, 72, 42), a2: hsl((h + 40) % 360, 60, 34) }),
  (h) => ({ bg: hsl(h, 26, 8), ink: hsl(h, 12, 94), a1: hsl(h, 85, 58), a2: hsl((h + 180) % 360, 60, 50) }),
  (h) => ({ bg: hsl(h, 14, 90), ink: hsl(h, 20, 16), a1: hsl((h + 180) % 360, 80, 46), a2: hsl(h, 55, 30) }),
  (h) => ({ bg: hsl(h, 10, 14), ink: hsl(h, 8, 88), a1: hsl(h, 70, 66), a2: hsl((h + 120) % 360, 55, 58) }),
  (h) => ({ bg: hsl((h + 60) % 360, 30, 88), ink: hsl(h, 45, 18), a1: hsl(h, 80, 40), a2: hsl((h + 210) % 360, 65, 38) }),
  (h) => ({ bg: hsl(h, 18, 20), ink: hsl(h, 20, 92), a1: hsl((h + 90) % 360, 88, 62), a2: hsl((h + 300) % 360, 60, 64) }),
];
function hsl(h, s, l) {
  h = ((h % 360) + 360) % 360;
  const a = (s / 100) * Math.min(l, 100 - l) / 100;
  const f = (n) => { const k = (n + h / 30) % 12; const c = l / 100 - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)); return Math.round(255 * c).toString(16).padStart(2, '0'); };
  return '#' + f(0) + f(8) + f(4);
}
export function card(n) {
  const h = (n * 137.508 + 23) % 360;
  const rel = REL[(n - 1) % REL.length];
  const p = rel(h);
  const comp = COMPOSITIONS[(n * 7) % COMPOSITIONS.length];
  const hero = ['object', 'typography', 'pattern', 'diagram', 'field'][(n * 3) % 5];
  const forbidden = [
    'a giant single word anchored at the bottom of the page',
    'dark field + one accent + centred title',
    'rounded corners, soft drop shadows, glassmorphism',
    'a rectangle of artwork parked beside a column of text',
  ];
  if (hero !== 'typography') forbidden.push('one enormous display word as the main element — this page is carried by ' + hero);
  return { palette: [p.bg, p.ink, p.a1, p.a2], composition: comp, hero, forbidden, hue: Math.round(h) };
}
