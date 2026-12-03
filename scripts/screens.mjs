// Preview screenshots → $OUT (default ./reports/screens)
import { createRequire } from 'node:module';
import fs from 'node:fs';
import { serve } from './serve.mjs';
const { chromium } = createRequire(import.meta.url)('playwright');
const OUT = process.env.OUT || new URL('../reports/screens/', import.meta.url).pathname; fs.mkdirSync(OUT, { recursive: true });
const DSF = +(process.env.DSF || 1);
const srv = await serve(4175); const B = 'http://localhost:4175'; const b = await chromium.launch();
const SETS = {
  step1: [
  ['home-desktop-light', '/', 1440, 900, 'light', false],
  ['home-mobile-dark', '/tr/', 390, 844, 'dark', false],
  ['mortgage-desktop-light', '/mortgage-calculator/', 1440, 900, 'light', true],
  ['mortgage-desktop-dark-compare', '/de/tilgungsrechner-sondertilgung/', 1440, 900, 'dark', 'compare'],
  ['mortgage-mobile-light', '/tr/konut-kredisi-hesaplama/', 390, 844, 'light', true],
  ['mortgage-mobile-dark', '/pt/simulador-financiamento-imobiliario/?method=linear', 390, 844, 'dark', false]
  ],
  finance: [
    ['rent-vs-buy-desktop-light', '/rent-vs-buy-calculator/', 1440, 900, 'light', true],
    ['compound-interest-mobile-dark', '/tr/bilesik-faiz-hesaplama/', 390, 844, 'dark', true],
    ['debt-payoff-desktop-dark', '/de/schulden-tilgen-rechner/', 1440, 900, 'dark', false],
    ['salary-net-mobile-light', '/tr/brutten-nete-maas-hesaplama/', 390, 844, 'light', true],
    ['inflation-desktop-light', '/pt/calculadora-inflacao/', 1440, 900, 'light', false],
    ['home-desktop-dark', '/es/', 1440, 900, 'dark', false]
  ],
  ai: [
    ['llm-token-cost-desktop-light', '/llm-token-api-cost-calculator/', 1440, 900, 'light', true],
    ['llm-token-cost-mobile-dark', '/tr/llm-token-api-maliyet-hesaplama/', 390, 844, 'dark', true],
    ['gpu-vram-desktop-dark', '/de/gpu-vram-rechner-llm/', 1440, 900, 'dark', true],
    ['gpu-vram-mobile-light', '/tr/gpu-vram-hesaplama-llm/', 390, 844, 'light', false],
    ['video-bitrate-desktop-light', '/fr/calculateur-debit-video-stockage/', 1440, 900, 'light', true],
    ['saas-metrics-mobile-light', '/es/calculadora-saas-churn-ltv-valoracion/', 390, 844, 'light', true],
    ['saas-metrics-desktop-dark', '/pt/calculadora-saas-churn-ltv-valuation/', 1440, 900, 'dark', false]
  ],
  energy: [
    ['ev-vs-gas-desktop-light', '/ev-vs-gas-cost-calculator/', 1440, 900, 'light', true],
    ['ev-vs-gas-desktop-dark-compare', '/tr/elektrikli-arac-benzinli-maliyet-karsilastirma/', 1440, 900, 'dark', 'compare-ev'],
    ['ev-vs-gas-mobile-light', '/de/elektroauto-vs-benziner-kostenrechner/', 390, 844, 'light', true],
    ['solar-roi-desktop-light', '/es/calculadora-rentabilidad-placas-solares/', 1440, 900, 'light', true],
    ['solar-roi-mobile-dark', '/tr/gunes-paneli-geri-donus-hesaplama/', 390, 844, 'dark', true],
    ['ac-btu-desktop-dark', '/fr/calculateur-btu-climatisation/', 1440, 900, 'dark', true],
    ['ac-btu-mobile-light', '/tr/klima-btu-hesaplama/', 390, 844, 'light', true],
    ['appliance-energy-desktop-light', '/pt/calculadora-consumo-energia-eletrodomesticos/', 1440, 900, 'light', true],
    ['appliance-energy-mobile-dark', '/appliance-electricity-cost-calculator/', 390, 844, 'dark', true]
  ],
  build: [
    ['concrete-desktop-light', '/tr/beton-hesaplama-torba/', 1440, 900, 'light', true],
    ['concrete-mobile-dark', '/concrete-calculator-bags/', 390, 844, 'dark', true],
    ['paint-tile-desktop-dark', '/de/farbe-tapete-fliesen-rechner/', 1440, 900, 'dark', true],
    ['cable-size-mobile-light', '/tr/kablo-kesiti-gerilim-dusumu-hesaplama/', 390, 844, 'light', true],
    ['cable-size-desktop-light', '/wire-size-voltage-drop-calculator/', 1440, 900, 'light', true],
    ['ohms-law-desktop-light', '/pt/calculadora-lei-de-ohm/', 1440, 900, 'light', true],
    ['ohms-law-mobile-dark', '/tr/ohm-kanunu-guc-hesaplama/', 390, 844, 'dark', true],
    ['stairs-desktop-dark', '/es/calculadora-escaleras/', 1440, 900, 'dark', true],
    ['stairs-mobile-light', '/tr/merdiven-basamak-hesaplama/', 390, 844, 'light', true],
    ['roof-pitch-desktop-light', '/tr/cati-egimi-alan-hesaplama/', 1440, 900, 'light', true],
    ['roof-pitch-mobile-dark', '/fr/calcul-pente-surface-toiture/', 390, 844, 'dark', true]
  ],
  edu: [
    ['statistics-desktop-light', '/standard-deviation-confidence-interval-calculator/', 1440, 900, 'light', true],
    ['statistics-mobile-dark', '/tr/standart-sapma-guven-araligi-hesaplama/', 390, 844, 'dark', true],
    ['gpa-desktop-dark', '/de/notendurchschnitt-klausur-rechner/', 1440, 900, 'dark', true],
    ['gpa-mobile-light', '/tr/not-ortalamasi-final-notu-hesaplama/', 390, 844, 'light', true],
    ['workdays-desktop-light', '/tr/is-gunu-hesaplama/', 1440, 900, 'light', true],
    ['workdays-mobile-dark', '/fr/calcul-jours-ouvres/', 390, 844, 'dark', true],
    ['dough-desktop-light', '/es/calculadora-hidratacion-masa-pan-pizza/', 1440, 900, 'light', true],
    ['dough-mobile-light', '/dough-hydration-calculator/', 390, 844, 'light', true],
    ['recipe-desktop-dark', '/pt/calculadora-porcoes-receita/', 1440, 900, 'dark', true],
    ['recipe-mobile-light', '/tr/tarif-porsiyon-hesaplama/', 390, 844, 'light', true]
  ]
};
const shots = SETS[process.env.SET || 'step1'];
for (const [name, u, w, h, theme, full] of shots) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: DSF });
  await ctx.addInitScript((t) => localStorage.setItem('cd:theme', t), theme);
  const p = await ctx.newPage(); await p.goto(B + u, { waitUntil: 'networkidle' });
  if (full === 'compare-ev') { await p.click('#b-compare'); await p.fill('#f-homeShare', '0'); await p.waitForTimeout(400); }
  if (full === 'compare') { await p.click('#b-compare'); await p.fill('#f-rate', '3.2'); await p.waitForTimeout(400); }
  await p.screenshot({ path: `${OUT}${name}.png`, fullPage: full === true || full === 'compare-ev' });
  await ctx.close();
}
await b.close(); srv.close(); console.log('screens →', OUT);
