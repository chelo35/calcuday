// Playwright QA: every page at 390x844 and 1440x900 → no horizontal overflow, no console/page errors.
// Also verifies the mortgage example result and core UX (compare, charts toggle, theme, URL state).
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import { serve } from './serve.mjs';
const { chromium } = createRequire(import.meta.url)('playwright');
const ROOT = path.join(path.dirname(new URL(import.meta.url).pathname), '..');
const DIST = path.join(ROOT, 'dist');
const SHOTS = process.env.SHOTS || '';
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(path.join(d, e.name)) : e.name === 'index.html' ? ['/' + path.relative(DIST, d) + (d === DIST ? '' : '/')] : []);
const urls = walk(DIST).map((u) => u.replace('//', '/')).concat(['/does-not-exist/', '/tr/yok/']);
const VPS = { mobile: { width: 390, height: 844 }, desktop: { width: 1440, height: 900 } };
const srv = await serve(4173); const B = 'http://localhost:4173';
const browser = await chromium.launch();
let fails = 0; const log = (ok, msg) => { if (!ok) fails++; console.log(`${ok ? '✓' : '✗'} ${msg}`); };
for (const [vn, vp] of Object.entries(VPS)) {
  const ctx = await browser.newContext({ viewport: vp, deviceScaleFactor: 1 });
  for (const u of urls) {
    const page = await ctx.newPage(); const errs = [];
    page.on('console', (m) => { if (m.type() === 'error' && !/404 \(Not Found\)/.test(m.text())) errs.push(m.text()); });
    page.on('pageerror', (e) => errs.push(String(e)));
    await page.goto(B + u, { waitUntil: 'networkidle' });
    const ov = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    log(ov <= 0 && !errs.length, `[${vn}] ${u} overflow=${ov}px errors=${errs.length}${errs.length ? ' ' + errs.join(' | ') : ''}`);
    await page.close();
  }
  await ctx.close();
}
// functional checks
const ctx = await browser.newContext({ viewport: VPS.desktop });
const p = await ctx.newPage();
await p.goto(B + '/mortgage-calculator/', { waitUntil: 'networkidle' });
await p.fill('#f-extra', '0'); await p.waitForTimeout(300);
log((await p.textContent('.kpi .kv')).includes('$1,896'), 'en example: $300k @6.5% 30y → $1,896 payment');
await p.click('#b-compare'); await p.fill('#f-rate', '5.5'); await p.waitForTimeout(300);
log(await p.isVisible('#cmp table'), 'A/B compare table renders');
log(p.url().includes('rate=5.5'), 'URL state written: ' + p.url().replace(B, ''));
await p.click('#b-charts'); log(await p.isHidden('#charts'), 'charts hide'); await p.click('#b-charts'); log(await p.isVisible('#charts'), 'charts show');
await p.goto(B + '/tr/konut-kredisi-hesaplama/?amount=3000000&extra=10000', { waitUntil: 'networkidle' });
log((await p.textContent('#kpis')).includes('3 yıl 10 ay') || (await p.textContent('#kpis')).includes('6 yıl 2 ay'), 'tr URL state restored + monthly-rate example: ' + (await p.textContent('.kpi:nth-child(4) .kv')));
await p.fill('#f-amount', 'abc'); await p.waitForTimeout(300); log(await p.isVisible('.msg'), 'invalid input shows message');
// finance group
await p.goto(B + '/rent-vs-buy-calculator/', { waitUntil: 'networkidle' });
log((await p.textContent('#kpis')).includes('$1,281,240'), 'rent-vs-buy en default: buy net worth $1,281,240');
await p.goto(B + '/compound-interest-calculator/', { waitUntil: 'networkidle' });
log((await p.textContent('.kpi .kv')).includes('$828,314'), 'compound en default: $828,314');
await p.goto(B + '/debt-payoff-calculator/', { waitUntil: 'networkidle' });
log((await p.textContent('#kpis')).includes('$528.76'), 'debt en default: avalanche saves $528.76');
for (let i = 1; i <= 4; i++) await p.fill('#f-m' + i, '1'); await p.fill('#f-extra', '0'); await p.waitForTimeout(300);
log((await p.textContent('#kpis')).includes('never'), 'debt: unpayable plan shows warning');
for (let i = 1; i <= 5; i++) await p.fill('#f-b' + i, ''); await p.waitForTimeout(300);
log((await p.textContent('#kpis')).includes('at least one debt'), 'debt: empty list shows hint');
await p.goto(B + '/salary-calculator-gross-to-net/', { waitUntil: 'networkidle' });
log((await p.textContent('.kpi .kv')).includes('$5,152'), 'salary en default: $5,152 net/month');
await p.selectOption('#f-preset', 'de'); await p.waitForTimeout(300);
log((await p.inputValue('#f-social')) === '21' && (await p.inputValue('#f-cur')) === 'EUR', 'salary: country template fills rates + currency');
await p.goto(B + '/tr/enflasyon-hesaplama/', { waitUntil: 'networkidle' });
log((await p.textContent('#kpis')).includes('2 yıl 8 ay'), 'inflation tr default: halves in 2 yıl 8 ay');
await browser.close(); srv.close();
console.log(fails ? `FAILED: ${fails}` : 'ALL CHECKS PASSED'); process.exit(fails ? 1 : 0);
