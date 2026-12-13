import { chromium } from 'playwright-core';
import { readdir, mkdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import path from 'node:path';
const run = promisify(execFile);

const ROOT = path.resolve(import.meta.dirname, '..');
const only = process.argv[2] ? String(process.argv[2]).padStart(3, '0') : null;
const files = (await readdir(path.join(ROOT, 'p')).catch(() => [])).filter((f) => f.endsWith('.html')).sort()
  .filter((f) => !only || f.startsWith(only));
await mkdir(path.join(ROOT, 'thumbs'), { recursive: true });

const CAND = [process.env.CHROME_PATH, '/usr/bin/chromium', '/usr/bin/google-chrome', `${process.env.HOME}/.local/bin/chromium`].filter(Boolean);
const exe = CAND.find((p) => existsSync(p));
const browser = await chromium.launch(exe ? { executablePath: exe, args: ['--hide-scrollbars', '--enable-unsafe-swiftshader'] } : { args: ['--hide-scrollbars', '--enable-unsafe-swiftshader'] });

const rows = [];
let bad = 0;
for (const f of files) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
  const errs = [];
  page.on('pageerror', (e) => errs.push(e.message));
  page.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
  const fails = [];
  page.on('requestfailed', (r) => fails.push(r.url()));
  await page.goto('file://' + path.join(ROOT, 'p', f), { waitUntil: 'load' });
  await page.mouse.move(820, 420);
  await page.mouse.move(1040, 560, { steps: 10 });
  await page.mouse.down(); await page.mouse.up();
  await page.waitForTimeout(2200);
  const shot = path.join(ROOT, 'thumbs', f.replace('.html', '.png'));
  await page.screenshot({ path: shot });
  await page.close();

  // any-tech blank check: decode the screenshot small and count pixels that differ from the field colour
  const { stdout } = await run('ffmpeg', ['-v', 'error', '-i', shot, '-vf', 'scale=160:100', '-f', 'rawvideo', '-pix_fmt', 'gray', '-'], { maxBuffer: 1 << 26, encoding: 'buffer' });
  const d = stdout;
  let sum = 0; for (let i = 0; i < d.length; i++) sum += d[i];
  const mean = sum / d.length;
  let content = 0; for (let i = 0; i < d.length; i++) if (Math.abs(d[i] - mean) > 8) content++;
  const blank = content < 200;
  if (errs.length || blank) bad++;
  rows.push({ n: f.slice(0, 3), content, err: errs.length, blank, msg: (errs[0] || '').slice(0, 60) });
}
await browser.close();
for (const r of rows) console.log(`${r.n}  content=${String(r.content).padStart(5)}  err=${r.err} ${r.blank ? 'BLANK' : ''} ${r.msg}`);
console.log(`\n${rows.length} checked, ${bad} problem(s)`);
if (bad) process.exit(1);
