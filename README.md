# The Hundred

One hundred pages. One hundred designers. Each page is designed from scratch against a different
design movement — constructivist, blueprint, riso, terminal, specimen, darkroom, isometric — with no
shared layout, no shared components, and nothing in common except that someone designed it on purpose.

**Live: https://langersword.github.io/hundred/**

```bash
node src/build.mjs                     # collect m/*.json into index.html
CHROME_PATH=~/.local/bin/chromium node src/verify.mjs   # headless check + thumbnails
```

`p/NNN.html` is one page. `m/NNN.json` is its catalogue entry. `BRIEF.md` is the contract.
