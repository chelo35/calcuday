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
// AI & tech group
await p.goto(B + '/llm-token-api-cost-calculator/', { waitUntil: 'networkidle' });
log((await p.textContent('.kpi .kv')).includes('$840.00'), 'llm en default: Sonnet 5.5 3000/800 × 60k req → $840.00/month');
log((await p.$$('#charts .hbars .hb')).length === 14 && (await p.textContent('#res-note')).includes('2026-12-03'), 'llm: 14-model bar chart + dated price note');
await p.fill('#f-cached', '50'); await p.waitForTimeout(300);
log((await p.textContent('.kpi .kv')).includes('$669.00'), 'llm: 50% cache → $669.00');
await p.selectOption('#f-mode', 'batch'); await p.fill('#f-cached', '0'); await p.waitForTimeout(300);
log((await p.textContent('.kpi .kv')).includes('$420.00'), 'llm: batch → $420.00');
await p.goto(B + '/llm-token-api-cost-calculator/?model=claude-haiku-5-5&inTok=150000&reqDay=100', { waitUntil: 'networkidle' });
log((await p.textContent('.kpi .kv')).includes('$231.00'), 'llm: Haiku 5.5 long-prompt rate card (150k in) → $231.00');
await p.fill('#f-inTok', '1200000'); await p.waitForTimeout(300);
log((await p.textContent('#kpis')).includes('context window'), 'llm: prompt larger than context shows error');
await p.goto(B + '/gpu-vram-calculator-llm/', { waitUntil: 'networkidle' });
let k = await p.textContent('#kpis');
log(k.includes('157') && k.includes('$5,095'), 'gpu en default: 70B FP16 → 157 GB, 2× H100, $5,095/month');
await p.selectOption('#f-prec', 'int4'); await p.waitForTimeout(300); k = await p.textContent('#kpis');
log(k.includes('46.3') && k.includes('$2,548'), 'gpu: INT4 → 46.3 GB on one H100, $2,548');
await p.selectOption('#f-gpu', 'rtx4090'); await p.waitForTimeout(300);
log((await p.inputValue('#f-gpuMem')) === '24' && (await p.inputValue('#f-gpuPrice')) === '0.48', 'gpu: GPU select fills memory + price');
await p.selectOption('#f-preset', 'm7'); await p.waitForTimeout(300);
log((await p.inputValue('#f-params')) === '7' && (await p.inputValue('#f-layers')) === '32', 'gpu: model preset fills params + layers');
await p.goto(B + '/video-bitrate-storage-calculator/', { waitUntil: 'networkidle' });
k = (await p.textContent('#kpis')).replace(/ /g, ' ');
log(k.includes('1.88 GB') && k.includes('13 min') && k.includes('180 GB') && k.includes('30 TB'), 'video en default: 1.88 GB, 13 min, 180 GB, 30 TB');
await p.selectOption('#f-preset', 'podaudio'); await p.waitForTimeout(300);
log((await p.inputValue('#f-vbr')) === '0' && (await p.textContent('#kpis')).includes('MB'), 'video: podcast preset → audio-only file in MB');
await p.goto(B + '/tr/video-bitrate-depolama-hesaplama/', { waitUntil: 'networkidle' });
log((await p.textContent('#kpis')).includes('16 dk'), 'video tr default: 16 Mbps upload → 16 dk');
await p.goto(B + '/saas-churn-ltv-valuation-calculator/', { waitUntil: 'networkidle' });
k = await p.textContent('#kpis');
log(k.includes('$288,000') && k.includes('$1,600') && k.includes('3.6×') && k.includes('$4,040,852'), 'saas en default: ARR $288k, LTV $1,600, 3.6×, valuation $4.04M');
await p.goto(B + '/tr/saas-churn-ltv-degerleme-hesaplama/', { waitUntil: 'networkidle' });
log((await p.textContent('#kpis')).includes('₺40.000'), 'saas tr default: LTV ₺40.000');
await browser.close(); srv.close();
console.log(fails ? `FAILED: ${fails}` : 'ALL CHECKS PASSED'); process.exit(fails ? 1 : 0);
