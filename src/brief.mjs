import { plan } from './assignments.mjs';
import { card } from './cards.mjs';

export function brief(n) {
  const p = plan(n), c = card(n), NNN = String(n).padStart(3, '0');
  return [
    'You are designing page ' + NNN + ' of THE HUNDRED: one hundred pages, one hundred designers.',
    '',
    'Repo: https://github.com/LangerSword/hundred (public, master).',
    'First: git clone https://github.com/LangerSword/hundred.git ~/page-' + NNN + ' && cd ~/page-' + NNN + ' && npm i',
    'Then read BRIEF.md, and look at three finished pages — p/001.html, p/009.html, p/011.html. That is the bar.',
    'They share nothing but quality: different palettes, different compositions, different heroes.',
    '',
    '## YOUR ART-DIRECTION CARD — this is the design, the movement is only a flavour note',
    'Palette (exact, background · ink · accent one · accent two): ' + c.palette.join('  '),
    'Composition rule: ' + c.composition.rule,
    'Hero (what carries the page): ' + c.hero,
    'FORBIDDEN on this page:',
    c.forbidden.map((f) => '  - ' + f).join('\n'),
    '',
    'Subject: ' + p.subject + ' (' + p.kind + ') — a loose flavour note, not the composition.',
    '',
    '## Deliver exactly two files',
    '  p/' + NNN + '.html  — one self-contained page (own CSS, markup, script; may link ../assets/fonts.css)',
    '  m/' + NNN + '.json  — { "n": ' + n + ', "file": "' + NNN + '.html", "title", "movement", "subject", "tech", "palette": ' + JSON.stringify(c.palette) + ' }',
    'Touch nothing else.',
    '',
    '## Non-negotiables',
    '  - the four card hexes, used with intent, background included',
    '  - the composition rule followed literally',
    '  - at least six structural graphic elements doing real work',
    '  - one live element woven into the composition, not parked in a rectangle',
    '  - under 25 words of text; works at 1440x900 and at 390x844',
    '',
    '## Prove it, then commit',
    '  node src/build.mjs',
    '  CHROME_PATH=~/.local/bin/chromium node src/verify.mjs ' + NNN,
    'Screenshot at 1440x900 and 390x844 with playwright and LOOK. Squint test, default test, 60% crop test.',
    'If it could be mistaken for p/001, p/009 or p/011, rebuild the composition and look again.',
    '',
    '  git checkout -b page-' + NNN + ' && git add p/' + NNN + '.html m/' + NNN + '.json && git commit -m "page ' + NNN + ': <title>" && git push -u origin page-' + NNN,
    '',
    'Report: branch, the one idea, the palette relationship, and what you would still fix.',
  ].join('\n');
}
if (process.argv[2]) console.log(brief(Number(process.argv[2])));
