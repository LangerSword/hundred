# The Hundred

One hundred designed pages. Each is a plate: a kicker, a title, a standfirst, a paragraph worth
reading, a live figure, and a caption beneath it. The figure is one element of the composition —
not the whole page.

**Live: https://langersword.github.io/hundred/**

Nine layout archetypes (`l-split`, `l-bleed`, `l-plate`, `l-band`, `l-margin`, `l-numeral`,
`l-quad`, `l-diagonal`, `l-vertical`) and eight editions (ink, paper, oxblood, petrol, ember,
frost, moss, bone). Set in Gloock, Archivo and IBM Plex Mono.

```bash
npm i && node src/build.mjs     # src/pages/*.mjs -> p/*.html + index.html
node src/verify.mjs             # headless check + thumbnails
```
