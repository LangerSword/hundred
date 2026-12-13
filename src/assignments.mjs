// 25 movements × 4 subjects = 100 pages, each its own designer.
export const MOVEMENTS = [
  { id: 'international', name: 'International Typographic Style', rule: 'Strict grid, one grotesk at two sizes, huge flush-left type, asymmetric balance, one photograph or figure cropped hard. White space is structural.' },
  { id: 'brutalist', name: 'Digital Brutalism', rule: 'Raw system type at extreme scale, visible borders, unstyled elements as a feature, black on acid or white on black, deliberate ugliness held with total control.' },
  { id: 'constructivist', name: 'Constructivism', rule: 'Diagonal axes, red and black, geometric masses, type rotated and set on the diagonal, photographic fragment cut into a hard shape.' },
  { id: 'destijl', name: 'De Stijl', rule: 'Rectangles in primary colour on white or black, black rules of varying weight, type set flush into the grid, nothing curved.' },
  { id: 'bauhaus', name: 'Bauhaus', rule: 'Circle, square, triangle as load-bearing elements, primary palette, lowercase type, shapes overlapping the grid at exactly 45 degrees.' },
  { id: 'nouveau', name: 'Art Nouveau', rule: 'Whiplash curves, botanical linework, ornamental frames, lettering integrated into the illustration, muted gold and olive.' },
  { id: 'woodcut', name: 'Woodcut / Folk Print', rule: 'Coarse hatching, carved silhouettes, two inks slightly misregistered, hand-lettered caption block, the grain left in.' },
  { id: 'specimen', name: 'Victorian Type Specimen', rule: 'Dense ornamental borders, condensed display type stacked in many weights, rules and florets, a catalogue of the letterform itself.' },
  { id: 'japanese', name: 'Japanese Minimal', rule: 'One mark, immense space, vertical type, a single seasonal colour, everything else removed.' },
  { id: 'swiss-editorial', name: 'Swiss Editorial', rule: 'Twelve columns, a serif headline over a grotesk caption, small caps labels, one oversized numeral, rules used as punctuation.' },
  { id: 'blueprint', name: 'Technical Blueprint', rule: 'White or cyanotype lines on blue, dimension arrows with real measurements, callouts and leader lines, part numbers, dashed hidden edges.' },
  { id: 'isometric', name: 'Isometric Diagram', rule: 'Everything drawn on a 30-degree isometric grid, exploded parts, thin uniform lines, numbered keys.' },
  { id: 'kinetic', name: 'Kinetic Typography', rule: 'The type itself moves: letters that travel, mask, split or stack. Motion is the subject, not decoration.' },
  { id: 'riso', name: 'Risograph Print', rule: 'Two spot inks, halftone dots and overprint multiply, slight misregistration, paper texture, no gradients.' },
  { id: 'collage', name: 'Cut-Paper Collage', rule: 'Hard-edged fragments at angles, torn edges, photographic scraps against flat colour, type cut and pasted, shadow of paper.' },
  { id: 'darkroom', name: 'Darkroom / Photographic', rule: 'Grain, halation, deep blacks, one warm highlight, a single exposed frame and a contact-sheet margin with frame numbers.' },
  { id: 'fashion', name: 'Fashion Editorial', rule: 'Serif display in italic, tiny tracked sans for credits, one full-bleed crop, immense margins, the page numbered like a look.' },
  { id: 'sleeve', name: 'Album Sleeve', rule: 'Square composition, absurdly small type in the corner, one image with total commitment, catalogue number in the margin.' },
  { id: 'film-poster', name: 'Film Poster', rule: 'Credits block in condensed caps at the bottom, one dramatic image, title treatment as the artwork, billing order.' },
  { id: 'zine', name: 'Xerox Zine', rule: 'Degraded photocopy texture, halftone at 45 degrees, typewriter captions, staples and a crooked edge.' },
  { id: 'baroque', name: 'Baroque Ornament', rule: 'Symmetry, cartouche, flourishes, deep shadow, gold on black, engraved scrollwork framing the subject.' },
  { id: 'scientific', name: 'Scientific Plate', rule: 'Specimen numbering, leader lines with names, scale bar, precise fine linework, a caption written like a journal entry.' },
  { id: 'cartographic', name: 'Cartographic', rule: 'Graticule, contour lines, hachures, compass rose, place names set along paths, a legend in a bordered panel.' },
  { id: 'datagraphic', name: 'Data Graphic', rule: 'A real quantity plotted honestly, annotation over decoration, one accent colour for one meaning, axis and units visible.' },
  { id: 'terminal', name: 'Terminal / CRT', rule: 'Monospace everything, phosphor glow, scanlines, cursor as an element, status lines, a readout that updates.' },
];

export const SUBJECTS = [
  { kind: 'machine', list: ['an escapement', 'a jacquard loom', 'a centrifugal governor', 'a nautilus pump', 'a camera iris', 'a telegraph key', 'a printing press', 'a gyroscope', 'a clock train', 'a pipe organ action'] },
  { kind: 'phenomenon', list: ['the tide', 'a sunset', 'a storm front', 'an aurora', 'a drought', 'a snowfall', 'the moonrise', 'a flood', 'a heatwave', 'a fog bank'] },
  { kind: 'text', list: ['an alphabet', 'a poem', 'a newspaper front page', 'a dictionary entry', 'a letter', 'a manifesto', 'a map legend', 'a timetable', 'an index', 'a signature'] },
  { kind: 'ritual', list: ['a funeral', 'a wedding', 'a harvest', 'a meal', 'a procession', 'a prayer', 'a market', 'a crossing', 'a farewell', 'a birth'] },
];

export const plan = (n) => {
  const m = MOVEMENTS[Math.floor((n - 1) / 4) % MOVEMENTS.length];
  const all = SUBJECTS.flatMap((s) => s.list.map((x) => ({ kind: s.kind, subject: x })));
  const s = all[(n - 1) % all.length];
  return { movement: m, subject: s.subject, kind: s.kind };
};
