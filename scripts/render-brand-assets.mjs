// Writes every brand file in public/ from the geometry in src/lib/logo.mjs.
//   node scripts/render-brand-assets.mjs        (run from the repository root)
// SVGs are written directly; PNGs are rendered with Playwright's Chromium
// (`npx playwright install chromium` if it is missing). Fonts come from public/fonts.
import { chromium } from 'playwright';
import { writeFileSync, readFileSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { MARK, MARK_SMALL, WORDMARK } from '../src/lib/logo.mjs';

const root = `file://${process.cwd()}/`;
const pub = new URL('public/', root);
const RED = '#B83228', RED_DARK = '#EE7466', INK = '#1A1918', INK_DARK = '#EEEBE5', MUTED = '#6B6762';
const PAPER = '#FFFFFF', WARM = '#F6F4EF', NIGHT = '#141312';

const vb = (s) => s.split(' ').map(Number);
const paths = (list, stroke, extra = '') => list.map((d) => `<path d="${d}" stroke="${stroke}"${extra}/>`).join('');

// --- Mark ----------------------------------------------------------------
const markSvg = (m, { ink = INK, red = RED, w, h, cls = false } = {}) => {
  const size = w ? ` width="${w}" height="${h}"` : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${m.viewBox}"${size} fill="none" stroke-width="${m.stroke}">` +
    (cls ? paths(m.ink, ink, ' class="i"') + `<path class="r" d="${m.red}" stroke="${red}"/>`
         : paths(m.ink, ink) + `<path d="${m.red}" stroke="${red}"/>`) +
    `</svg>`;
};

// Favicon: the heavy cut, centred in a square, following the browser theme.
const faviconSvg = (() => {
  const [x, y, w, h] = vb(MARK_SMALL.viewBox);
  const side = w + 24, ox = x - 12, oy = y - (side - h) / 2;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${ox} ${oy} ${side} ${side}" fill="none" stroke-width="${MARK_SMALL.stroke}">` +
    `<style>.i{stroke:${INK}}.r{stroke:${RED}}@media (prefers-color-scheme:dark){.i{stroke:${INK_DARK}}.r{stroke:${RED_DARK}}}</style>` +
    paths(MARK_SMALL.ink, INK, ' class="i"') + `<path class="r" d="${MARK_SMALL.red}" stroke="${RED}"/></svg>`;
})();

// --- Wordmark and lockup ---------------------------------------------------
const [wx, wy, ww, wh] = vb(WORDMARK.viewBox);
const wordSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${WORDMARK.viewBox}" fill="none" stroke-width="${WORDMARK.stroke}">` +
  paths(WORDMARK.ink, INK) + `<path d="${WORDMARK.red}" stroke="${RED}"/></svg>`;

// Lockup: mark at 0.95 of the wordmark's height, gap 0.4 of it, centred (as Logo.astro).
const lockup = (ink = INK, red = RED) => {
  const [mx, my, mw, mh] = vb(MARK.viewBox);
  const k = (wh * 0.95) / mh, gap = wh * 0.4;
  const markW = mw * k, total = markW + gap + ww;
  const ty = (wh - mh * k) / 2;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${total.toFixed(1)} ${wh}" fill="none">` +
    `<g transform="translate(0 ${ty.toFixed(2)}) scale(${k.toFixed(4)}) translate(${-mx} ${-my})" stroke-width="${MARK.stroke}">` +
    paths(MARK.ink, ink) + `<path d="${MARK.red}" stroke="${red}"/></g>` +
    `<g transform="translate(${(markW + gap - wx).toFixed(2)} ${-wy})" stroke-width="${WORDMARK.stroke}">` +
    paths(WORDMARK.ink, ink) + paths([WORDMARK.red], ink) + `</g></svg>`;
};

writeFileSync(new URL('favicon.svg', pub), faviconSvg + '\n');
writeFileSync(new URL('mark.svg', pub), markSvg(MARK) + '\n');
writeFileSync(new URL('wordmark.svg', pub), wordSvg + '\n');
writeFileSync(new URL('logo.svg', pub), lockup() + '\n');
console.log('wrote public/favicon.svg, mark.svg, wordmark.svg, logo.svg');

// --- Rasters ---------------------------------------------------------------
const fontCss = readFileSync(new URL('src/fonts.css', root), 'utf8').replaceAll("url('/fonts/", `url('${pub}fonts/`).replaceAll('url("/fonts/', `url("${pub}fonts/`);
const page = (body, w, h) => `<!doctype html><html><head><style>${fontCss}
*{margin:0;box-sizing:border-box}html,body{width:${w}px;height:${h}px;overflow:hidden}
body{font-family:Switzer,system-ui,sans-serif}svg{display:block}</style></head><body>${body}</body></html>`;

const squareIcon = (side, pad, bg) => {
  const [x, , w] = vb(MARK_SMALL.viewBox);
  const inner = side - pad * 2;
  return `<div style="width:${side}px;height:${side}px;background:${bg};display:flex;align-items:center;justify-content:center">${markSvg(MARK_SMALL, { w: inner, h: Math.round(inner * vb(MARK_SMALL.viewBox)[3] / w) })}</div>`;
};

const lockupHtml = (h, ink = INK, labs = MUTED) =>
  `<div style="display:flex;align-items:baseline;gap:${h * 0.22}px">` +
  `<div style="height:${h}px">${lockup(ink).replace('<svg ', `<svg height="${h}" `)}</div>` +
  `<span style="font-weight:500;font-size:${h * 0.74}px;line-height:1;color:${labs};letter-spacing:-0.01em">labs</span></div>`;

const og = `
<div style="width:1200px;height:630px;background:${WARM};padding:80px 96px;display:flex;flex-direction:column;justify-content:space-between;position:relative">
  ${lockupHtml(40)}
  <div style="font-family:Sentient,Georgia,serif;font-size:72px;font-weight:400;letter-spacing:-0.02em;line-height:1.08;color:${INK};max-width:800px">What a deployed system can do that its model cannot.</div>
  <div style="position:absolute;right:96px;top:80px;width:220px">${markSvg(MARK, { w: 220, h: Math.round(220 * vb(MARK.viewBox)[3] / vb(MARK.viewBox)[2]) })}</div>
</div>`;

const jobs = [
  { out: 'og.png', w: 1200, h: 630, html: og },
  { out: 'apple-touch-icon.png', w: 180, h: 180, html: squareIcon(180, 30, WARM) },
  { out: 'favicon-32.png', w: 32, h: 32, html: squareIcon(32, 2, 'transparent'), transparent: true },
  { out: 'mark.png', w: 512, h: 512, html: squareIcon(512, 72, PAPER) },
  { out: 'logo.png', w: 1200, h: 300, html: `<div style="width:1200px;height:300px;background:${PAPER};display:flex;align-items:center;justify-content:center">${lockupHtml(120)}</div>` },
];

// Pages are loaded from a file:// URL so they may use the local font files.
const tmp = mkdtempSync(join(tmpdir(), 'brand-'));
const browser = await chromium.launch();
for (const j of jobs) {
  const p = await browser.newPage({ viewport: { width: j.w, height: j.h } });
  const file = join(tmp, 'page.html');
  writeFileSync(file, page(j.html, j.w, j.h));
  await p.goto(`file://${file}`, { waitUntil: 'load' });
  await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: new URL(j.out, pub).pathname, omitBackground: !!j.transparent });
  await p.close();
  console.log('wrote public/' + j.out);
}
await browser.close();
rmSync(tmp, { recursive: true, force: true });
