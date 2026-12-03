// One-off: renders PNG icons and per-language OG images into src/static with the preinstalled Playwright.
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
import fs from 'node:fs';
const ROOT = new URL('..', import.meta.url).pathname;
const logo = fs.readFileSync(ROOT + 'dist/favicon.svg', 'utf8');
const L = Object.fromEntries(['en', 'de', 'fr', 'es', 'pt', 'tr'].map((l) => [l, JSON.parse(fs.readFileSync(`${ROOT}src/i18n/${l}.json`, 'utf8'))]));
fs.mkdirSync(ROOT + 'src/static/icons', { recursive: true }); fs.mkdirSync(ROOT + 'src/static/og', { recursive: true });
const b = await chromium.launch(); const p = await b.newPage();
for (const [name, size, pad] of [['icon-32', 32, 0], ['icon-192', 192, 0], ['icon-512', 512, 0], ['apple-touch-icon', 180, 0], ['maskable-512', 512, 0.12]]) {
  await p.setViewportSize({ width: size, height: size });
  const inner = pad ? `<div style="width:100%;height:100%;background:#059669;display:grid;place-items:center"><div style="width:${100 - pad * 200}%;height:${100 - pad * 200}%">${logo}</div></div>` : logo;
  await p.setContent(`<style>html,body{margin:0;background:transparent}svg{width:100%;height:100%;display:block}</style>${inner}`);
  await p.screenshot({ path: `${ROOT}src/static/icons/${name}.png`, omitBackground: !pad });
}
await p.setViewportSize({ width: 1200, height: 630 });
for (const [l, t] of Object.entries(L)) {
  const chips = Object.values(t.cats).map((c) => `<span>${c}</span>`).join('');
  await p.setContent(`<style>body{margin:0;width:1200px;height:630px;font-family:system-ui,sans-serif;background:radial-gradient(900px 500px at 85% 10%,rgba(16,185,129,.35),transparent),#090E17;color:#F8FAFC;display:flex;flex-direction:column;justify-content:center;padding:0 80px;box-sizing:border-box}
  .b{display:flex;align-items:center;gap:20px;font-size:44px;font-weight:800}.b svg{width:84px;height:84px}.b i{font-style:normal;color:#10B981}
  h1{font-size:62px;line-height:1.1;margin:40px 0 28px;max-width:950px;letter-spacing:-1.5px}.c{display:flex;flex-wrap:wrap;gap:12px}.c span{border:1px solid #1F2937;background:#111827;border-radius:999px;padding:10px 20px;font-size:24px;color:#A7B1C2}</style>
  <div class="b">${logo}Calcu<i>Day</i></div><h1>${t.home.h1}</h1><div class="c">${chips}</div>`);
  await p.screenshot({ path: `${ROOT}src/static/og/${l}.png` });
}
await b.close(); console.log('images ok');
