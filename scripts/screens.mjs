// Preview screenshots → $OUT (default ./reports/screens)
import { createRequire } from 'node:module';
import fs from 'node:fs';
import { serve } from './serve.mjs';
const { chromium } = createRequire(import.meta.url)('playwright');
const OUT = process.env.OUT || new URL('../reports/screens/', import.meta.url).pathname; fs.mkdirSync(OUT, { recursive: true });
const DSF = +(process.env.DSF || 1);
const srv = await serve(4175); const B = 'http://localhost:4175'; const b = await chromium.launch();
const shots = [
  ['home-desktop-light', '/', 1440, 900, 'light', false],
  ['home-mobile-dark', '/tr/', 390, 844, 'dark', false],
  ['mortgage-desktop-light', '/mortgage-calculator/', 1440, 900, 'light', true],
  ['mortgage-desktop-dark-compare', '/de/tilgungsrechner-sondertilgung/', 1440, 900, 'dark', 'compare'],
  ['mortgage-mobile-light', '/tr/konut-kredisi-hesaplama/', 390, 844, 'light', true],
  ['mortgage-mobile-dark', '/pt/simulador-financiamento-imobiliario/?method=linear', 390, 844, 'dark', false]
];
for (const [name, u, w, h, theme, full] of shots) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: DSF });
  await ctx.addInitScript((t) => localStorage.setItem('cd:theme', t), theme);
  const p = await ctx.newPage(); await p.goto(B + u, { waitUntil: 'networkidle' });
  if (full === 'compare') { await p.click('#b-compare'); await p.fill('#f-rate', '3.2'); await p.waitForTimeout(400); }
  await p.screenshot({ path: `${OUT}${name}.png`, fullPage: full === true });
  await ctx.close();
}
await b.close(); srv.close(); console.log('screens →', OUT);
