// Renders the raster brand assets in public/ from the SVG sources.
// Needs Playwright with Chromium: `npx playwright install chromium` if missing.
//   node scripts/render-brand-assets.mjs
import { chromium } from 'playwright';
import { readFileSync } from 'node:fs';

// Run from the repository root.
const pub = new URL('public/', `file://${process.cwd()}/`);
const favicon = readFileSync(new URL('favicon.svg', pub), 'utf8');
const mark = readFileSync(new URL('mark.svg', pub), 'utf8');

const page = (body, w, h) => `<!doctype html><html><head>
<link href="https://fonts.googleapis.com/css2?family=Inter:opsz,wght@14..32,300..700&family=JetBrains+Mono:wght@500&display=swap" rel="stylesheet">
<style>*{margin:0;box-sizing:border-box}html,body{width:${w}px;height:${h}px;overflow:hidden}
body{font-family:Inter,system-ui,sans-serif}svg{display:block}</style></head><body>${body}</body></html>`;

const og = `
<div style="width:1200px;height:630px;background:#fff;position:relative;padding:84px 96px;display:flex;flex-direction:column;justify-content:space-between;border-top:8px solid #B83228">
  <div style="display:flex;align-items:center;gap:18px">
    <div style="width:64px;height:64px">${mark.replace('width="512" height="512"', 'width="64" height="64"')}</div>
    <div style="font-size:40px;letter-spacing:-0.035em;color:#111"><b style="font-weight:620">Redarc</b> <span style="font-weight:420;opacity:.55">Labs</span></div>
  </div>
  <div>
    <div style="font-family:'JetBrains Mono',monospace;font-size:20px;letter-spacing:.12em;text-transform:uppercase;color:#B83228;margin-bottom:22px">Non-model capabilities · AI safety research</div>
    <div style="font-size:68px;font-weight:360;letter-spacing:-0.04em;line-height:1.08;color:#111;max-width:900px">What a deployed system can do that its model cannot.</div>
  </div>
  <div style="position:absolute;right:-90px;top:120px;width:420px;height:420px;opacity:.07">${mark.replace('width="512" height="512"', 'width="420" height="420"')}</div>
</div>`;

const jobs = [
  { out: 'og.png', w: 1200, h: 630, html: og },
  { out: 'apple-touch-icon.png', w: 180, h: 180, html: favicon.replace('<svg ', '<svg width="180" height="180" ').replace('rx="7"', 'rx="0"') },
  { out: 'favicon-32.png', w: 32, h: 32, html: favicon.replace('<svg ', '<svg width="32" height="32" ') },
  { out: 'mark.png', w: 512, h: 512, html: `<div style="background:#fff;width:512px;height:512px;padding:56px">${mark.replace('width="512" height="512"', 'width="400" height="400"')}</div>` },
];

const browser = await chromium.launch();
for (const j of jobs) {
  const p = await browser.newPage({ viewport: { width: j.w, height: j.h } });
  await p.setContent(page(j.html, j.w, j.h), { waitUntil: 'networkidle' }).catch(() => {});
  await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: new URL(j.out, pub).pathname, omitBackground: j.out === 'favicon-32.png' });
  await p.close();
  console.log('wrote public/' + j.out);
}
await browser.close();
