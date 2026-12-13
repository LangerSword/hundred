# BRIEF — one page, one designer

You are designing **one** page of *The Hundred*. No shared layout. No component library. Nothing to
inherit except a typeface stack. If your page could be produced by changing the palette on someone
else's page, it has failed.

## You deliver exactly two files

**`p/NNN.html`** — a complete, self-contained page: your own `<style>`, your own markup, your own
script. You may link `../assets/fonts.css` and nothing else. No CDN, no images, no frameworks.

**`m/NNN.json`** — the catalogue entry:

```json
{ "n": 7, "file": "007.html", "title": "Escapement", "movement": "International Typographic Style",
  "subject": "an escapement", "tech": "canvas", "palette": ["#0B0C0E", "#F0EDE6", "#E4572E", "#3C78BE", "#7E8288"] }
```

## What is on the page

A **designed page**, not a canvas with a caption. Concretely:

- **One enormous typographic element** — a word, a numeral, a letterform — at *at least* 15vw, and it
  is allowed (encouraged) to crop off the page, sit behind the artwork, invert, or be set as outline.
- **At least six graphic elements** doing structural work: rules, grids, tally marks, index numerals,
  crop marks, colour fields, patterns, arcs, halftone, dimension lines, captions, folios.
- **A live element** — something that moves or answers the pointer — integrated into the composition,
  not parked in a rectangle.
- **A real palette of 4–6 colours** used with intent. One accent doing one job.
- **Words are labels, not paragraphs.** Under 25 words total. Kickcaps, tracked caps, small numerals.

## The three tests your page must pass

1. **The squint test.** Blur your eyes: is there a composition — a dominant mass, a counterweight, a
   direction? Or is it a title with a rectangle beside it?
2. **The default test.** Does it look like something a language model would produce by default —
   dark field, one accent, centred title, rounded corners, soft shadow? If yes, break it.
3. **The crop test.** Zoom to 60%. Does the page still read as designed, or does it become pale and
   empty? A designed page survives at any scale because its geometry is strong.

## Non-negotiables

- The movement you are assigned is the *rule set*, not a costume. Follow its actual constraints.
- Every page must be legible: contrast 4.5:1 for text under 18px.
- It must work at 1440×900 and at 390×844. Test both.
- `prefers-reduced-motion` must be respected if you animate continuously.

## Before you commit

```bash
node src/build.mjs                  # writes index.html
CHROME_PATH=~/.local/bin/chromium node src/verify.mjs NNN
```

Then **screenshot it yourself at 1440×900 and at 390×844 and look at both**. Fix what is weak.
Look again. Only then commit:

```bash
git checkout -b page-NNN && git add p/NNN.html m/NNN.json && git commit -m "page NNN: <title>" && git push -u origin page-NNN
```

## Your card (this overrides the movement)

Every page is issued an art-direction card: a palette of four hex colours, a composition rule, a hero
element, and a list of forbidden moves. The card wins; the movement is only a flavour note.

- Use the four hexes exactly as the palette.
- Follow the composition rule literally.
- Whatever the hero is (object, typography, pattern, diagram, field), that carries the page.
- Read the forbidden list twice.
