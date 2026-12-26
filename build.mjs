// CalcuDay static site generator. Zero dependencies: `node build.mjs` → dist/
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const ROOT = path.dirname(new URL(import.meta.url).pathname);
const SRC = path.join(ROOT, 'src'), DIST = path.join(ROOT, 'dist');
const rd = (p) => fs.readFileSync(path.join(SRC, p), 'utf8');
const json = (p) => JSON.parse(rd(p));
const site = json('site.json');
const L = Object.fromEntries(site.langs.map((l) => [l, json(`i18n/${l}.json`)]));
const Core = require('./src/assets/core.js');
for (const f of fs.existsSync(path.join(SRC, 'i18n/tools')) ? fs.readdirSync(path.join(SRC, 'i18n/tools')) : []) {
  const id = f.replace(/\.json$/, ''), all = json(`i18n/tools/${f}`);
  for (const l of site.langs) { L[l].t[id] = all[l]; L[l].slugs[id] = all[l].slug; }
}
const CATS = json('i18n/categories.json');
for (const l of site.langs) for (const c of site.categories) L[l].slugs[`cat-${c.id}`] = CATS[l][c.id].slug;
const APPCAT = { finance: 'FinanceApplication', ai: 'DeveloperApplication', energy: 'UtilitiesApplication', build: 'UtilitiesApplication', edu: 'EducationalApplication' };
const LIVE = fs.readdirSync(path.join(SRC, 'tools')).filter((f) => f.endsWith('.js')).map((f) => f.slice(0, -3));
const TOOLS = Object.fromEntries(LIVE.map((id) => [id, require(`./src/tools/${id}.js`)]));
const LEGAL = ['about', 'contact', 'privacy', 'terms', 'disclaimer']; // trust pages, linked from every footer
const catOf = (id) => site.categories.find((c) => c.tools.includes(id));
const esc = Core.esc;

// ---------- asset hashing ----------
fs.rmSync(DIST, { recursive: true, force: true });
fs.mkdirSync(path.join(DIST, 'assets'), { recursive: true });
const assetFiles = fs.readdirSync(path.join(SRC, 'assets'));
const toolFiles = LIVE.map((id) => `tools/${id}.js`);
const hash = crypto.createHash('sha1');
for (const f of assetFiles) hash.update(rd(`assets/${f}`));
for (const f of toolFiles) hash.update(rd(f));
const V = hash.digest('hex').slice(0, 8);
for (const f of assetFiles) fs.copyFileSync(path.join(SRC, 'assets', f), path.join(DIST, 'assets', f));
fs.mkdirSync(path.join(DIST, 'assets/tools'), { recursive: true });
for (const id of LIVE) fs.copyFileSync(path.join(SRC, 'tools', `${id}.js`), path.join(DIST, 'assets/tools', `${id}.js`));
fs.cpSync(path.join(SRC, 'static'), DIST, { recursive: true });
if (fs.existsSync(path.join(SRC, 'data'))) fs.cpSync(path.join(SRC, 'data'), path.join(DIST, 'data'), { recursive: true });

// ---------- urls ----------
const base = (lang) => (lang === site.defaultLang ? '/' : `/${lang}/`);
const url = (lang, key) => (key === 'home' ? base(lang) : `${base(lang)}${L[lang].slugs[key]}/`);
const abs = (u) => site.origin + u;

// ---------- tiny markdown ----------
const inline = (s) => esc(s)
  .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
  .replace(/`([^`]+)`/g, '<code>$1</code>')
  .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, '<a href="$2">$1</a>');
const plainMd = (s) => s
  .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, '$1')
  .replace(/\*\*(.+?)\*\*/g, '$1')
  .replace(/`([^`]+)`/g, '$1')
  .replace(/\s+/g, ' ')
  .trim();
function md(text) {
  const out = []; const lines = text.trim().split('\n'); let i = 0;
  while (i < lines.length) {
    const ln = lines[i];
    if (!ln.trim()) { i++; continue; }
    if (ln.startsWith('```')) { const buf = []; i++; while (i < lines.length && !lines[i].startsWith('```')) buf.push(lines[i++]); i++; out.push(`<div class="formula">${buf.filter((l) => l.trim()).map((l) => { const k = l.indexOf('='); return k > 0 && k < l.length - 1 ? `<div class="fl"><b>${esc(l.slice(0, k).trim())}</b><span>= ${esc(l.slice(k + 1).trim())}</span></div>` : `<div class="fl"><span>${esc(l.trim())}</span></div>`; }).join('')}</div>`); continue; }
    if (ln.startsWith('### ')) { out.push(`<h3>${inline(ln.slice(4))}</h3>`); i++; continue; }
    if (ln.startsWith('## ')) { out.push(`<h2>${inline(ln.slice(3))}</h2>`); i++; continue; }
    const ol = /^\d+\.\s/, ul = /^[-*]\s/;
    if (ol.test(ln) || ul.test(ln)) {
      const re = ol.test(ln) ? ol : ul, tag = re === ol ? 'ol' : 'ul', items = [];
      while (i < lines.length && re.test(lines[i])) items.push(`<li>${inline(lines[i++].replace(re, ''))}</li>`);
      out.push(`<${tag}>${items.join('')}</${tag}>`); continue;
    }
    if (ln.startsWith('|') && i + 1 < lines.length && /^\|[\s:|-]+\|/.test(lines[i + 1].trim())) {
      const cells = (row) => row.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim());
      const head = cells(lines[i]); i += 2;
      const bodyRows = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) bodyRows.push(cells(lines[i++]));
      out.push(`<div class="scroll"><table><thead><tr>${head.map((c) => `<th scope="col">${inline(c)}</th>`).join('')}</tr></thead><tbody>${bodyRows.map((r) => `<tr>${r.map((c) => `<td>${inline(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`);
      continue;
    }
    const buf = []; while (i < lines.length && lines[i].trim() && !/^(#|```|\||\d+\.\s|[-*]\s)/.test(lines[i])) buf.push(lines[i++]);
    out.push(`<p>${inline(buf.join(' '))}</p>`);
  }
  return out.join('\n');
}
function loadDoc(lang, name) {
  const raw = rd(`content/${lang}/${name}.md`);
  const m = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  const meta = Object.fromEntries(m[1].split('\n').map((l) => { const k = l.indexOf(':'); return [l.slice(0, k).trim(), l.slice(k + 1).trim()]; }));
  const sections = {}; let order = [];
  m[2].split(/^## /m).slice(1).forEach((blk) => {
    const nl = blk.indexOf('\n'); const head = blk.slice(0, nl).trim(); const body = blk.slice(nl + 1);
    const [key, title] = head.includes('|') ? head.split('|').map((s) => s.trim()) : [head, head];
    sections[key] = { title, body }; order.push(key);
  });
  return { meta, sections, order, body: m[2] };
}
const words = (html) => html.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;

// ---------- icons ----------
const I = {
  logo: `<svg viewBox="0 0 40 44" aria-hidden="true"><path d="M20 1 39 11 20 22 1 11Z" fill="#00baff"/><path d="M1 11 20 22 20 43 1 32Z" fill="#0068ef"/><path d="M20 22 39 11 39 32 20 43Z" fill="#123acb"/><path d="M20 8 30 13 20 19 10 13Z" fill="#d9faff"/><path d="M8 20 15 24 15 34 8 30Z" fill="#8ae8ff"/><path d="M25 24 32 20 32 30 25 34Z" fill="#4caaff"/></svg>`,
  gear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>',
  home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 11 12 3l9 8"/><path d="M5 10v10h14V10"/></svg>',
  grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>',
  heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M12 20s-7-4.4-9-9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c-2 4.6-9 9-9 9z"/></svg>',
  star: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2.8 2.8 5.8 6.4.9-4.6 4.5 1.1 6.3L12 17.3l-5.7 3 1.1-6.3-4.6-4.5 6.4-.9z"/></svg>',
  copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 5 5 9-10"/></svg>',
  chev: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
  mic: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>',
  sun: '<svg class="theme-light" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
  moon: '<svg class="theme-dark" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',
  globe: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>',
  coins: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><ellipse cx="9" cy="7" rx="6" ry="3"/><path d="M3 7v5c0 1.7 2.7 3 6 3s6-1.3 6-3V7"/><path d="M9 15v2c0 1.7 2.7 3 6 3s6-1.3 6-3v-5c0-1.7-2.7-3-6-3"/></svg>',
  chip: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2"/><path d="M10 2v4M14 2v4M10 18v4M14 18v4M2 10h4M2 14h4M18 10h4M18 14h4"/></svg>',
  bolt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M13 2 4 14h7l-1 8 9-12h-7z"/></svg>',
  ruler: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="m3 17 14-14 4 4L7 21z"/><path d="m7 13 2 2M10 10l2 2M13 7l2 2"/></svg>',
  flask: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M9 3h6M10 3v6L4.5 18.5A2 2 0 0 0 6.2 21h11.6a2 2 0 0 0 1.7-2.5L14 9V3"/><path d="M7 15h10"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  share: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/></svg>',
  print: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 9V3h12v6M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="7"/></svg>',
  ab: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="3" y="4" width="7" height="16" rx="2"/><rect x="14" y="4" width="7" height="16" rx="2"/></svg>',
  chart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M3 3v18h18"/><path d="m7 15 4-4 3 3 5-6"/></svg>',
  clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  reset: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>'
};

// ---------- layout ----------
function head(lang, { title, description, path: p, alternates, jsonld = [], og = `/og/${lang}.png`, home = false }) {
  const t = L[lang];
  const alt = alternates ? site.langs.map((l) => `<link rel="alternate" hreflang="${l}" href="${abs(alternates[l])}">`).join('') + `<link rel="alternate" hreflang="x-default" href="${abs(alternates[site.defaultLang])}">` : '';
  return `<!doctype html>
<html lang="${t.locale.slice(0, 2)}" data-theme="light"${site.ads.enabled ? ' class="ads-on"' : ''}>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${abs(p)}">${alt}
<meta name="theme-color" content="#EDF4FF">
<meta property="og:type" content="website"><meta property="og:site_name" content="CalcuDay"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}"><meta property="og:url" content="${abs(p)}"><meta property="og:image" content="${abs(og)}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:locale" content="${t.locale.replace('-', '_')}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="icon" href="/icons/icon-32.png" sizes="32x32" type="image/png"><link rel="apple-touch-icon" href="/icons/apple-touch-icon.png">
<link rel="manifest" href="/manifest.webmanifest">
<script>(function(){try{var t=localStorage.getItem('cd:theme')||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');document.documentElement.setAttribute('data-theme',t);if(t==='dark')document.querySelector('meta[name=theme-color]').content='#070B20'}catch(e){}})()</script>
<link rel="stylesheet" href="/assets/styles.css?v=${V}">
${home ? '<link rel="preload" as="image" href="/img/robot.webp" fetchpriority="high">' : ''}
${jsonld.map((j) => `<script type="application/ld+json">${JSON.stringify(j)}</script>`).join('\n')}
${site.ga4 ? `<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${site.ga4}');</script>` : ''}
${site.ads.client ? `<meta name="google-adsense-account" content="${site.ads.client}">` : ''}
${(site.ga4 || site.ads.client) ? `<script>(function(){var d=0;function go(){if(d)return;d=1;${site.ga4 ? `var g=document.createElement('script');g.async=true;g.src='https://www.googletagmanager.com/gtag/js?id=${site.ga4}';document.head.appendChild(g);` : ''}${site.ads.client ? `var a=document.createElement('script');a.async=true;a.crossOrigin='anonymous';a.src='https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${site.ads.client}';document.head.appendChild(a);` : ''}}['scroll','pointerdown','keydown'].forEach(function(e){addEventListener(e,go,{once:true,passive:true})});addEventListener('load',function(){(window.requestIdleCallback||setTimeout)(go,1500)},{once:true});setTimeout(go,3000);})();</script>` : ''}
</head>`;
}

const X = {
  en: { p1: 'Inputs & keypad', p2: 'Digital display', p3: 'Charts', local: 'Calculated in your browser', calc: 'Calculate', copy: 'Copy result', line: 'Line', bar: 'Bar', pie: 'Pie', draw: 'Drawing', all: 'All calculators', allSub: 'Open any tool directly', popular: 'Popular', more: 'More' },
  de: { p1: 'Eingaben & Tastenfeld', p2: 'Digitale Anzeige', p3: 'Diagramme', local: 'Im Browser berechnet', calc: 'Berechnen', copy: 'Ergebnis kopieren', line: 'Linie', bar: 'Balken', pie: 'Kreis', draw: 'Zeichnung', all: 'Alle Rechner', allSub: 'Jedes Tool direkt öffnen', popular: 'Beliebt', more: 'Mehr' },
  fr: { p1: 'Saisies & pavé', p2: 'Écran numérique', p3: 'Graphiques', local: 'Calculé dans votre navigateur', calc: 'Calculer', copy: 'Copier le résultat', line: 'Courbe', bar: 'Barres', pie: 'Secteurs', draw: 'Schéma', all: 'Tous les calculateurs', allSub: 'Ouvrez un outil directement', popular: 'Populaires', more: 'Plus' },
  es: { p1: 'Datos y teclado', p2: 'Pantalla digital', p3: 'Gráficos', local: 'Calculado en tu navegador', calc: 'Calcular', copy: 'Copiar resultado', line: 'Línea', bar: 'Barras', pie: 'Circular', draw: 'Dibujo', all: 'Todas las calculadoras', allSub: 'Abre cualquier herramienta', popular: 'Populares', more: 'Más' },
  pt: { p1: 'Entradas e teclado', p2: 'Visor digital', p3: 'Gráficos', local: 'Calculado no seu navegador', calc: 'Calcular', copy: 'Copiar resultado', line: 'Linha', bar: 'Barras', pie: 'Pizza', draw: 'Desenho', all: 'Todas as calculadoras', allSub: 'Abra qualquer ferramenta', popular: 'Populares', more: 'Mais' },
  tr: { p1: 'Girişler & tuş takımı', p2: 'Dijital ekran', p3: 'Grafik', local: 'Tarayıcıda hesaplanır', calc: 'Hesapla', copy: 'Sonucu kopyala', line: 'Çizgi', bar: 'Bar', pie: 'Daire', draw: 'Çizim', all: 'Tüm hesaplayıcılar', allSub: 'Bir araca tıklayıp doğrudan açın', popular: 'Popüler', more: 'Diğer' },
};
const POP = ['mortgage', 'compound-interest', 'salary-net', 'llm-token-cost', 'ev-vs-gas', 'concrete'];
// 3D artwork (src/static/img) per tool and category
const ART = { mortgage: 'house', 'rent-vs-buy': 'rent', 'compound-interest': 'growth', 'debt-payoff': 'debt', 'salary-net': 'coin', inflation: 'inflation', 'overtime-pay': 'clock', 'loan-prepayment': 'loan', 'savings-goal': 'bear', 'llm-token-cost': 'ai', 'gpu-vram': 'gpu', 'video-bitrate': 'video', 'saas-metrics': 'saas', 'ev-vs-gas': 'car', 'solar-roi': 'solar', 'ac-btu': 'ac', 'appliance-energy': 'plug', concrete: 'hat', 'paint-floor-tile': 'paint', 'cable-size': 'wire', 'ohms-law': 'bolt', stairs: 'stairs', 'roof-pitch': 'roof', 'brick-wall': 'brick', 'plaster-screed': 'trowel', 'slope-converter': 'angle', statistics: 'stats', gpa: 'grade', workdays: 'calendar', 'dough-hydration': 'bread', 'recipe-scaler': 'recipe', 'yeast-converter': 'yeast', 'time-duration': 'timesheet' };
const CART = { finance: 'wallet', ai: 'brain', energy: 'leaf', build: 'crane', edu: 'math' };
const ASZ = JSON.parse(fs.readFileSync(path.join(SRC, 'static/img/sizes.json'), 'utf8'));
const img = (name, cls, lazy = true) => { const [w, h] = ASZ[name] || [200, 160]; return `<img class="${cls}" src="/img/${name}.webp?v=${V}" width="${w}" height="${h}" alt=""${lazy ? ' loading="lazy"' : ''} decoding="async">`; };
const N = {
  en: { allTools: 'All tools', favs: 'Favorites', heroA: 'Your ultimate', heroB: 'calculator hub', heroLead: 'Smart, fast and easy-to-use calculators for everyday life, finance, tech and more.', ben: ['Instant results', '100% free', 'No registration'], popular: 'Popular calculators', viewAll: 'View all', browse: 'Browse by category', sci: 'Scientific calculator', sciSub: 'Advanced math for everyday use.', basic: 'Basic', scientific: 'Scientific', expr: 'Enter expression', collapse: 'Collapse calculator', expand: 'Expand calculator', bannerT: 'Plan smarter. Calculate faster.', bannerS: 'From budgets to builds, all in one place.', bannerB: 'Explore all tools', all: 'All', allCalcs: 'All calculators', featH: 'Made for everyday decisions', faqH: 'Frequently asked questions', faq: [['How do I find a calculator?', 'Type in the search box or browse a category. Every calculator opens on its own page.'], ['Can I use CalcuDay on my phone?', 'Yes. The layout adapts to phones, tablets and desktops, and it works offline after your first visit.'], ['How do I save my favorite tools?', 'Tap the star on a calculator card or next to a calculator’s title. Favorites are stored only in your browser.'], ['Do I need to create an account?', 'No registration is required. Your inputs stay in your browser and any link you choose to share.'], ['How can I compare two calculation results?', 'Save a result as scenario A, adjust one input, and review both scenarios side by side.'], ['Can I view my results in a chart?', 'Yes. Each calculator shows headline numbers on top alongside optional charts you can switch or hide.'], ['What types of calculators does CalcuDay include?', 'CalcuDay groups 33 free tools across five areas: finance and loans, AI and tech costs, energy and EVs, construction materials, and math or kitchen conversions.'], ['Are CalcuDay results stored on a server?', 'No. Every calculation runs directly in your browser using standard formulas, and nothing you enter is sent to or saved on an external server.']], settings: 'Calculation settings', results: 'Your results', related: 'Related calculators', more: 'More', search: 'Search', favAdd: 'Add to favorites', noFav: 'No favorites yet. Tap the star on any calculator to save it here.', error: 'Error' },
  de: { allTools: 'Alle Rechner', favs: 'Favoriten', heroA: 'Dein Rechner-Hub', heroB: 'für jeden Tag', heroLead: 'Schnelle, smarte und einfache Rechner für Alltag, Finanzen, Technik und mehr.', ben: ['Sofort Ergebnisse', '100 % kostenlos', 'Ohne Anmeldung'], popular: 'Beliebte Rechner', viewAll: 'Alle ansehen', browse: 'Nach Kategorie', sci: 'Wissenschaftlicher Rechner', sciSub: 'Höhere Mathematik für den Alltag.', basic: 'Einfach', scientific: 'Wissenschaftlich', expr: 'Ausdruck eingeben', collapse: 'Rechner einklappen', expand: 'Rechner ausklappen', bannerT: 'Klüger planen. Schneller rechnen.', bannerS: 'Vom Budget bis zum Bau, alles an einem Ort.', bannerB: 'Alle Rechner entdecken', all: 'Alle', allCalcs: 'Alle Rechner', featH: 'Für Entscheidungen im Alltag', faqH: 'Häufige Fragen', faq: [['Wie finde ich einen Rechner?', 'Nutze die Suche oder stöbere in einer Kategorie. Jeder Rechner hat eine eigene Seite.'], ['Funktioniert CalcuDay auf dem Handy?', 'Ja. Das Layout passt sich Handy, Tablet und Desktop an und funktioniert nach dem ersten Besuch auch offline.'], ['Wie speichere ich Lieblingsrechner?', 'Tippe auf den Stern auf einer Rechnerkarte oder neben dem Titel. Favoriten bleiben nur in deinem Browser.'], ['Brauche ich ein Konto?', 'Nein, eine Anmeldung ist nicht nötig. Alle Eingaben bleiben in deinem Browser und in Links, die du teilst.'], ['Wie vergleiche ich zwei Rechenergebnisse?', 'Speichere ein Ergebnis als Szenario A, ändere einen Wert und vergleiche beide Varianten direkt nebeneinander.'], ['Gibt es Diagramme zu den Ergebnissen?', 'Ja. Oben siehst du die wichtigsten Kennzahlen, darunter optionale Diagramme zum Umschalten oder Ausblenden.'], ['Welche Kategorien umfasst CalcuDay?', 'CalcuDay bündelt 33 kostenlose Rechner in fünf Bereichen: Finanzen und Kredite, KI- und Technikkosten, Energie und E-Auto, Bau und Handwerk sowie Mathe und Küche.'], ['Werden meine Eingaben auf einem Server gespeichert?', 'Nein. Alle Berechnungen laufen nach Standardformeln direkt in deinem Browser ab; keine deiner Eingaben wird an einen externen Server gesendet oder dort gespeichert.']], settings: 'Eingaben', results: 'Deine Ergebnisse', related: 'Ähnliche Rechner', more: 'Mehr', search: 'Suche', favAdd: 'Zu Favoriten hinzufügen', noFav: 'Noch keine Favoriten. Tippe bei einem Rechner auf den Stern, um ihn hier zu speichern.', error: 'Fehler' },
  fr: { allTools: 'Tous les outils', favs: 'Favoris', heroA: 'Votre centrale de', heroB: 'calculateurs', heroLead: 'Des calculateurs rapides, malins et simples pour le quotidien, les finances, la tech et plus encore.', ben: ['Résultats immédiats', '100 % gratuit', 'Sans inscription'], popular: 'Calculateurs populaires', viewAll: 'Tout voir', browse: 'Par catégorie', sci: 'Calculatrice scientifique', sciSub: 'Des maths avancées au quotidien.', basic: 'Simple', scientific: 'Scientifique', expr: 'Saisir une expression', collapse: 'Réduire la calculatrice', expand: 'Ouvrir la calculatrice', bannerT: 'Planifiez mieux. Calculez plus vite.', bannerS: 'Du budget aux travaux, tout au même endroit.', bannerB: 'Voir tous les outils', all: 'Tous', allCalcs: 'Tous les calculateurs', featH: 'Pensé pour les décisions du quotidien', faqH: 'Questions fréquentes', faq: [['Comment trouver un calculateur ?', 'Utilisez la recherche ou parcourez une catégorie. Chaque calculateur a sa propre page.'], ['CalcuDay fonctionne-t-il sur mobile ?', 'Oui. La mise en page s’adapte au téléphone, à la tablette et à l’ordinateur, et fonctionne hors ligne après la première visite.'], ['Comment enregistrer mes outils favoris ?', 'Touchez l’étoile sur une carte ou à côté du titre d’un calculateur. Les favoris restent uniquement dans votre navigateur.'], ['Faut-il créer un compte ?', 'Aucune inscription n’est requise. Vos saisies restent dans votre navigateur et dans le lien que vous partagez.'], ['Comment comparer deux résultats ?', 'Enregistrez un résultat en scénario A, modifiez un paramètre puis comparez les deux scénarios côte à côte.'], ['Puis-je afficher les résultats en graphique ?', 'Oui. Les chiffres clés apparaissent en haut avec des graphiques facultatifs que vous pouvez afficher ou masquer.'], ['Quels types de calculateurs propose CalcuDay ?', 'CalcuDay réunit 33 outils gratuits dans cinq domaines : finance et crédit immobilier, coûts IA et tech, énergie et véhicules électriques, bâtiment, et maths ou cuisine.'], ['Mes données de calcul sont-elles stockées sur un serveur ?', 'Non. Tous les calculs s’exécutent directement dans votre navigateur avec des formules standard ; rien de ce que vous saisissez n’est envoyé ni enregistré sur un serveur externe.']], settings: 'Paramètres du calcul', results: 'Vos résultats', related: 'Calculateurs associés', more: 'Plus', search: 'Recherche', favAdd: 'Ajouter aux favoris', noFav: 'Aucun favori pour l’instant. Touchez l’étoile d’un calculateur pour l’enregistrer ici.', error: 'Erreur' },
  es: { allTools: 'Todas', favs: 'Favoritos', heroA: 'Tu centro de', heroB: 'calculadoras', heroLead: 'Calculadoras rápidas, inteligentes y fáciles para el día a día, las finanzas, la tecnología y más.', ben: ['Resultados al instante', '100 % gratis', 'Sin registro'], popular: 'Calculadoras populares', viewAll: 'Ver todas', browse: 'Por categoría', sci: 'Calculadora científica', sciSub: 'Matemáticas avanzadas para el día a día.', basic: 'Básica', scientific: 'Científica', expr: 'Escribe una expresión', collapse: 'Contraer calculadora', expand: 'Abrir calculadora', bannerT: 'Planifica mejor. Calcula más rápido.', bannerS: 'Del presupuesto a la obra, todo en un lugar.', bannerB: 'Ver todas las herramientas', all: 'Todas', allCalcs: 'Todas las calculadoras', featH: 'Pensado para las decisiones diarias', faqH: 'Preguntas frecuentes', faq: [['¿Cómo encuentro una calculadora?', 'Usa el buscador o explora una categoría. Cada calculadora tiene su propia página.'], ['¿Puedo usar CalcuDay en el móvil?', 'Sí. El diseño se adapta a móviles, tabletas y ordenadores, y funciona sin conexión tras la primera visita.'], ['¿Cómo guardo mis herramientas favoritas?', 'Toca la estrella en una tarjeta o junto al título de una calculadora. Los favoritos se guardan solo en tu navegador.'], ['¿Necesito crear una cuenta?', 'No hace falta registrarse. Tus datos permanecen en tu navegador y en el enlace que decidas compartir.'], ['¿Cómo comparo dos resultados?', 'Guarda un resultado como escenario A, cambia un dato y compara ambos escenarios lado a lado.'], ['¿Puedo ver los resultados en un gráfico?', 'Sí. Verás las cifras principales arriba junto con gráficos opcionales que puedes cambiar u ocultar.'], ['¿Qué tipos de calculadoras incluye CalcuDay?', 'CalcuDay reúne 33 herramientas gratuitas en cinco áreas: finanzas e hipotecas, costes de IA y tecnología, energía y vehículos eléctricos, materiales de obra y matemáticas o cocina.'], ['¿Mis datos de cálculo se guardan en algún servidor?', 'No. Todos los cálculos se ejecutan directamente en tu navegador con fórmulas estándar y ningún dato que introduces se envía ni se almacena en servidores externos.']], settings: 'Datos del cálculo', results: 'Tus resultados', related: 'Calculadoras relacionadas', more: 'Más', search: 'Buscar', favAdd: 'Añadir a favoritos', noFav: 'Aún no tienes favoritos. Toca la estrella de una calculadora para guardarla aquí.', error: 'Error' },
  pt: { allTools: 'Todas', favs: 'Favoritos', heroA: 'Sua central de', heroB: 'calculadoras', heroLead: 'Calculadoras rápidas, inteligentes e fáceis para o dia a dia, finanças, tecnologia e muito mais.', ben: ['Resultado na hora', '100% grátis', 'Sem cadastro'], popular: 'Calculadoras populares', viewAll: 'Ver todas', browse: 'Por categoria', sci: 'Calculadora científica', sciSub: 'Matemática avançada para o dia a dia.', basic: 'Básica', scientific: 'Científica', expr: 'Digite uma expressão', collapse: 'Recolher calculadora', expand: 'Abrir calculadora', bannerT: 'Planeje melhor. Calcule mais rápido.', bannerS: 'Do orçamento à obra, tudo em um só lugar.', bannerB: 'Ver todas as ferramentas', all: 'Todas', allCalcs: 'Todas as calculadoras', featH: 'Feito para as decisões do dia a dia', faqH: 'Perguntas frequentes', faq: [['Como encontro uma calculadora?', 'Use a busca ou navegue por uma categoria. Cada calculadora tem sua própria página.'], ['Posso usar o CalcuDay no celular?', 'Sim. O layout se adapta a celular, tablet e computador, e funciona offline depois da primeira visita.'], ['Como salvo minhas ferramentas favoritas?', 'Toque na estrela de um cartão ou ao lado do título de uma calculadora. Os favoritos ficam só no seu navegador.'], ['Preciso criar uma conta?', 'Não é preciso se cadastrar. Seus dados ficam no navegador e no link que você escolher compartilhar.'], ['Como comparar dois resultados diferentes?', 'Salve um resultado como cenário A, altere um valor e compare os dois cenários lado a lado.'], ['Posso ver os resultados em gráfico?', 'Sim. Os números principais aparecem no topo com gráficos opcionais que você pode alternar ou ocultar.'], ['Quais tipos de calculadoras o CalcuDay oferece?', 'O CalcuDay reúne 33 ferramentas gratuitas em cinco áreas: finanças e financiamento, custos de IA e tecnologia, energia e carros elétricos, materiais de obra e matemática ou cozinha.'], ['Meus dados de cálculo ficam salvos em algum servidor?', 'Não. Todos os cálculos rodam diretamente no seu navegador com fórmulas padrão, e nada do que você digita é enviado ou armazenado em servidores externos.']], settings: 'Dados do cálculo', results: 'Seus resultados', related: 'Calculadoras relacionadas', more: 'Mais', search: 'Buscar', favAdd: 'Adicionar aos favoritos', noFav: 'Ainda não há favoritos. Toque na estrela de uma calculadora para salvá-la aqui.', error: 'Erro' },
  tr: { allTools: 'Tüm araçlar', favs: 'Favoriler', heroA: 'Her hesap için', heroB: 'tek adres', heroLead: 'Günlük hayat, finans, teknoloji ve daha fazlası için hızlı, akıllı ve kolay hesaplayıcılar.', ben: ['Anında sonuç', '%100 ücretsiz', 'Üyelik yok'], popular: 'Popüler hesaplayıcılar', viewAll: 'Tümünü gör', browse: 'Kategoriye göre', sci: 'Bilimsel hesap makinesi', sciSub: 'Günlük işler için ileri matematik.', basic: 'Temel', scientific: 'Bilimsel', expr: 'İşlem yazın', collapse: 'Hesap makinesini kapat', expand: 'Hesap makinesini aç', bannerT: 'Akıllıca planla. Hızlı hesapla.', bannerS: 'Bütçeden inşaata, hepsi tek yerde.', bannerB: 'Tüm araçları keşfet', all: 'Tümü', allCalcs: 'Tüm hesaplayıcılar', featH: 'Günlük kararlar için tasarlandı', faqH: 'Sık sorulan sorular', faq: [['Bir hesaplayıcıyı nasıl bulurum?', 'Arama kutusuna yazın ya da bir kategoriye göz atın. Her hesaplayıcının kendi sayfası var.'], ['CalcuDay telefonda çalışır mı?', 'Evet. Tasarım telefona, tablete ve bilgisayara uyum sağlar; ilk ziyaretten sonra internet olmadan da açılır.'], ['Favori araçlarımı nasıl kaydederim?', 'Bir hesaplayıcı kartındaki ya da başlığın yanındaki yıldıza dokunun. Favoriler yalnızca tarayıcınızda saklanır.'], ['Hesap açmam gerekir mi?', 'Hayır, üyelik gerekmez. Girdiğiniz veriler tarayıcınızda ve paylaştığınız bağlantıda kalır.'], ['İki farklı sonucu nasıl karşılaştırırım?', 'İlk sonucu senaryo A olarak kaydedin, bir değeri değiştirin ve iki senaryoyu yan yana görün.'], ['Sonuçları grafik olarak görebilir miyim?', 'Evet. Üstte ana sonuç kartları, altında ise açıp kapatabileceğiniz grafikler yer alır.'], ['CalcuDay’de hangi kategorilerde hesaplayıcılar var?', 'CalcuDay beş ana alanda 33 ücretsiz araç sunar: finans ve kredi, yapay zekâ ve teknoloji maliyetleri, enerji ve elektrikli araç, inşaat metrajı ile matematik ve mutfak dönüşümleri.'], ['Hesapladığım veriler bir sunucuya kaydediliyor mu?', 'Hayır. Tüm hesaplamalar standart formüllerle doğrudan kendi tarayıcınızda çalışır; girdiğiniz hiçbir değer sunucuya gönderilmez veya saklanmaz.']], settings: 'Hesaplama ayarları', results: 'Sonuçlarınız', related: 'İlgili hesaplayıcılar', more: 'Diğer', search: 'Ara', favAdd: 'Favorilere ekle', noFav: 'Henüz favori yok. Bir hesaplayıcının yıldızına dokunarak buraya ekleyin.', error: 'Hata' },
};
const CSHORT = {
  en: { finance: 'Finance', ai: 'AI & Tech', energy: 'Energy & EV', build: 'Construction', edu: 'Math & Kitchen' },
  de: { finance: 'Finanzen', ai: 'KI & Technik', energy: 'Energie & E-Auto', build: 'Bau', edu: 'Mathe & Küche' },
  fr: { finance: 'Finances', ai: 'IA & Tech', energy: 'Énergie & VE', build: 'Construction', edu: 'Maths & Cuisine' },
  es: { finance: 'Finanzas', ai: 'IA y Tecnología', energy: 'Energía y VE', build: 'Construcción', edu: 'Mates y Cocina' },
  pt: { finance: 'Finanças', ai: 'IA e Tecnologia', energy: 'Energia e VE', build: 'Construção', edu: 'Matemática e Cozinha' },
  tr: { finance: 'Finans', ai: 'Yapay Zekâ', energy: 'Enerji & Araç', build: 'İnşaat', edu: 'Matematik & Mutfak' },
};
const liveOf = (c) => c.tools.filter((id) => LIVE.includes(id));
const starBtn = (lang, id, cls = 'star') => `<button type="button" class="${cls}" data-fav="${id}" aria-pressed="false" aria-label="${esc(N[lang].favAdd)}: ${esc(L[lang].t[id] ? L[lang].tools[id] : id)}" title="${esc(N[lang].favAdd)}">${I.star}</button>`;
const tile = (lang, id, cls = '') => `<div class="tile${cls}" data-cat="${catOf(id).id}" data-id="${id}"><a href="${url(lang, id)}">${img(ART[id] || 'coin', 'art')}<strong>${esc(L[lang].tools[id])}</strong></a>${starBtn(lang, id)}</div>`;
function megaCols(lang, active) {
  const t = L[lang];
  return site.categories.map((c) => `<div class="dcat"><h3><a href="${url(lang, `cat-${c.id}`)}">${img(CART[c.id], 'mi')}${esc(t.cats[c.id])}</a></h3>${liveOf(c).map((id) => `<a href="${url(lang, id)}"${id === active ? ' aria-current="page"' : ''}>${img(ART[id] || 'coin', 'mi')}<span>${esc(t.tools[id])}</span></a>`).join('')}</div>`).join('');
}
// "All calculators" grid with category / favorites filters (home, hubs, legal pages)
function directory(lang, headTag = 'h2') {
  const t = L[lang], n = N[lang];
  const chips = [`<button type="button" class="chip on" data-f="all">${esc(n.all)}</button>`, ...site.categories.map((c) => `<button type="button" class="chip" data-f="${c.id}">${esc(t.cats[c.id])}</button>`), `<button type="button" class="chip" data-f="fav">${I.star}${esc(n.favs)}</button>`].join('');
  return `<section class="sec dir" id="all" aria-labelledby="all-h"><div class="sec-h"><${headTag} id="all-h">${esc(n.allCalcs)}</${headTag}><span class="count">${LIVE.length}</span></div>
<div class="filters" role="group" aria-label="${esc(t.ui.categories)}">${chips}</div>
<div class="tiles dir-g">${site.categories.flatMap(liveOf).map((id) => tile(lang, id)).join('')}</div><p class="empty" hidden>${esc(n.noFav)}</p></section>`;
}
function header(lang, alternates, activeCat, activeTool) {
  const t = L[lang], u = t.ui, n = N[lang];
  const langs = site.langs.map((l) => `<li><a href="${(alternates || {})[l] || base(l)}" hreflang="${l}" lang="${l}"${l === lang ? ' aria-current="true"' : ''}>${L[l].name}</a></li>`).join('');
  return `<a class="skip" href="#main">${esc(u.skip)}</a>
<header class="hdr"><div class="wrap hdr-in">
<a class="brand" href="${base(lang)}" aria-label="CalcuDay – ${esc(u.home)}">${I.logo}<span>CalcuDay</span></a>
<nav class="nav-l" aria-label="${esc(u.categories)}">
<details class="mega"><summary>${esc(n.allTools)}${I.chev}</summary><div class="mega-p">${megaCols(lang, activeTool)}</div></details>
${site.categories.map((c) => `<a class="nc" href="${url(lang, `cat-${c.id}`)}"${c.id === activeCat ? ' aria-current="page"' : ''} title="${esc(t.cats[c.id])}">${esc(CSHORT[lang][c.id])}</a>`).join('')}
</nav>
<div class="tools-r">
<details class="lang"><summary aria-label="${esc(u.language)}">${I.globe}<span>${L[lang].name}</span>${I.chev}</summary><ul>${langs}</ul></details>
<button class="icon-btn sq" id="theme" type="button" aria-label="${esc(u.theme)}" title="${esc(u.theme)}">${I.sun}${I.moon}</button>
</div>
</div></header>`;
}

// Manual 160x600 rails only when ads.enabled; until then nothing is rendered (Auto ads places ads after approval)
const adRail = (side, lang) => !site.ads.enabled ? '' : `<aside class="ad-rail ad-${side}" aria-label="${esc(L[lang].ui.ad)}"${site.ads.enabled ? '' : ' hidden'}><div>${site.ads.enabled ? `<span class="ad-label">${esc(L[lang].ui.ad)}</span><ins class="adsbygoogle" style="display:block;width:160px;height:600px" data-ad-client="${site.ads.client}" data-ad-slot="${side === 'l' ? site.ads.slotLeft : site.ads.slotRight}"></ins><script>(adsbygoogle=window.adsbygoogle||[]).push({})</script>` : ''}</div></aside>`;

function footer(lang) {
  const t = L[lang], u = t.ui, n = N[lang];
  return `<footer class="ftr"><div class="wrap ftr-in">
<div><a class="brand" href="${base(lang)}">${I.logo}<span>CalcuDay</span></a><p>${esc(u.footerTag)}</p></div>
<nav aria-label="${esc(n.allTools)}"><h4>${esc(n.allTools)}</h4><a href="${base(lang)}#all">${esc(n.allCalcs)}</a>${POP.slice(0, 4).map((id) => `<a href="${url(lang, id)}">${esc(t.tools[id])}</a>`).join('')}<a href="${base(lang)}#favorites">${esc(n.favs)}</a></nav>
<nav aria-label="${esc(u.categories)}"><h4>${esc(u.categories)}</h4>${site.categories.map((c) => `<a href="${url(lang, `cat-${c.id}`)}">${esc(t.cats[c.id])}</a>`).join('')}</nav>
<nav aria-label="CalcuDay"><h4>CalcuDay</h4>${LEGAL.map((k) => `<a href="${url(lang, k)}">${esc(k === 'disclaimer' ? u.legalDisclaimer : u[k])}</a>`).join('')}<!--email_off--><a href="mailto:${site.email}">${site.email}</a><!--email_on--></nav>
</div><div class="wrap"><p class="disclaimer">© ${new Date().getFullYear()} CalcuDay · ${esc(u.disclaimer)}</p></div></footer>
<nav class="mbar" aria-label="${esc(n.more)}">
<a href="${base(lang)}">${I.home}<span>${esc(u.home)}</span></a>
<a href="${base(lang)}#ara" id="m-search">${I.search}<span>${esc(n.search)}</span></a>
<button type="button" id="m-tools">${I.grid}<span>${esc(n.allTools)}</span></button>
<a href="${base(lang)}#favorites">${I.heart}<span>${esc(n.favs)}</span></a>
</nav>`;
}

function searchIndex(lang) {
  const t = L[lang];
  return site.categories.flatMap((c) => c.tools.map((id) => ({ n: t.tools[id], c: t.cats[c.id], u: LIVE.includes(id) ? url(lang, id) : '', k: L.en.tools[id], d: t.t[id] ? (L[lang].slugs[id] || '').replace(/-/g, ' ') + ' ' + (t.t[id].short || '') : '' })));
}

function page(lang, opts, mainHtml, scripts = '') {
  const t = L[lang];
  const boot = { lang, locale: t.locale, ui: { soon: t.ui.soon, noResults: t.ui.noResults, listening: t.ui.listening, offline: t.ui.offline, copied: t.ui.copied, invalid: t.ui.invalid, showChart: t.ui.showChart, hideChart: t.ui.hideChart, scenarioA: t.ui.scenarioA, scenarioB: t.ui.scenarioB, diff: t.ui.diff, voiceFillHint: t.ui.voiceFillHint, error: N[lang].error, collapse: N[lang].collapse, expand: N[lang].expand }, dur: t.dur, idx: searchIndex(lang) };
  return `${head(lang, opts)}
<body${opts.bodyClass ? ` class="${opts.bodyClass}"` : ''}>
${header(lang, opts.alternates, opts.cat, opts.tool)}
<div class="shell">${adRail('l', lang)}
<div class="wrap"><main id="main">${mainHtml}</main></div>
${adRail('r', lang)}</div>
${opts.tool || opts.home ? '' : `<div class="wrap">${directory(lang)}</div>`}
${footer(lang)}
<script>window.CD=${JSON.stringify(boot).replace(/</g, '\\u003c')}</script>
<script src="/assets/core.js?v=${V}" defer></script>
<script src="/assets/app.js?v=${V}" defer></script>
${scripts}
</body></html>`;
}


const pageMap = new Map(); const pages = { push: (pg) => pageMap.set(JSON.stringify(pg.alternates), pg) }; // for sitemap
function write(p, html) {
  const file = path.join(DIST, p.endsWith('/') ? p + 'index.html' : p);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
}
const altFor = (key) => Object.fromEntries(site.langs.map((l) => [l, url(l, key)]));
const orgLd = { '@context': 'https://schema.org', '@type': 'Organization', name: 'CalcuDay', url: site.origin, logo: abs('/icons/icon-512.png'), email: site.email };

// ---------- tools ----------
const report = [];
for (const id of LIVE) {
  const T = TOOLS[id];
  const alternates = altFor(id);
  for (const lang of site.langs) {
    const t = L[lang], s = t.t[id], u = t.ui, doc = loadDoc(lang, id), cat = catOf(id);
    const pick = (def) => (def[lang] !== undefined ? def[lang] : def._);
    const inputs = T.inputs.map((i) => ({ id: i.id, type: i.type, min: i.min, max: i.max, def: pick(i.def), opt: i.optional || undefined }));
    const vals = Object.fromEntries(inputs.map((i) => [i.id, i.def]));
    const cur = vals.cur || T.cur || 'USD';
    const S = { ...(s.o || {}), ...s.k, ...s.c, ...(s.x || {}), total: u.total };
    const ctx = { locale: t.locale, lang, cur, dur: t.dur };
    const pre = Core.render(T.compute(vals), S, ctx);
    const unitOv = {}; if (T.presets) T.inputs.forEach((x) => { const p = (x.id === 'preset' || x.preset) && T.presets[vals[x.id]]; if (p && p._u) Object.assign(unitOv, p._u); });
    const lab = (id) => s.l[id] || s.l[id.replace(/\d+$/, '')] || id;
    const field = (i) => {
      const src = T.inputs.find((x) => x.id === i.id);
      const L1 = `<label for="f-${i.id}">${esc(lab(i.id))}</label>`;
      if (i.type === 'select') {
        const opts = src.options.map((o) => `<option value="${o}"${o === String(i.def) ? ' selected' : ''}>${esc(s.o[o] || (src.labels && src.labels[o]) || o)}</option>`).join('');
        return `<div class="field">${L1}<div class="ctl"><select id="f-${i.id}" name="${i.id}"${T.presets && (src.id === 'preset' || src.preset) ? ' data-preset' : ''}>${opts}</select></div></div>`;
      }
      if (i.type === 'text') return `<div class="field">${L1}<div class="ctl"><input id="f-${i.id}" name="${i.id}" type="text" autocomplete="off" maxlength="${src.maxlength || 40}" value="${esc(i.def)}"></div></div>`;
      if (i.type === 'area') return `<div class="field">${L1}<div class="ctl"><textarea id="f-${i.id}" name="${i.id}" rows="${src.rows || 4}" maxlength="${src.maxlength || 4000}" spellcheck="false">${esc(i.def)}</textarea></div></div>`;
      if (i.type === 'date') return `<div class="field">${L1}<div class="ctl"><input id="f-${i.id}" name="${i.id}" type="date" value="${esc(i.def)}"></div></div>`;
      const uo = unitOv[i.id], unit = src.unit === 'cur' ? `<span class="u" data-cur>${cur}</span>` : uo || src.unit ? `<span class="u" data-u="${i.id}">${esc(uo || t.units[src.unit] || src.unit)}</span>` : '';
      return `<div class="field">${L1}<div class="ctl"><input id="f-${i.id}" name="${i.id}" type="text" inputmode="decimal" autocomplete="off" value="${i.def}">${unit}</div></div>`;
    };
    const byId = Object.fromEntries(inputs.map((i) => [i.id, i]));
    const row = (r) => r.length === 1 ? field(byId[r[0]]) : `<div class="row${r.length}">${r.map((x) => field(byId[x])).join('')}</div>`;
    const block = (b) => Array.isArray(b) ? row(b)
      : b.card ? `<fieldset class="mini"><legend>${esc(lab(b.card))}</legend>${b.rows.map(row).join('')}</fieldset>`
      : `<details class="grp"${b.closed ? '' : ' open'}><summary>${esc((s.g && s.g[b.g]) || s.group)}</summary>${b.rows.map(block).join('')}</details>`;
    const x = X[lang], n = N[lang];
    const formHtml = `<form class="panel inputs" id="cd-form" novalidate><div class="ph"><h2>${img(ART[id] || 'coin', 'phi', false)}${esc(n.settings)}</h2></div>
<div class="fields">${T.layout.map(block).join('\n')}</div>
<div class="acts"><button class="btn pri" type="submit" id="b-calc">${esc(x.calc)}</button><button class="btn" type="button" id="b-reset">${I.reset}${esc(u.reset)}</button></div>
</form>`;
    const ib = (bid, icon, label, extra = '') => `<button class="ib" type="button" id="${bid}"${extra} aria-label="${esc(label)}" title="${esc(label)}">${icon}<span>${esc(label)}</span></button>`;
    const toolbar = `<div class="bar">
${ib('b-compare', I.ab, u.compare, ' aria-pressed="false"')}
${ib('b-voice', I.mic, u.voiceFill, ' hidden')}
<details class="pop" id="share"><summary class="ib" aria-label="${esc(u.share)}" title="${esc(u.share)}">${I.share}<span>${esc(u.share)}</span></summary><div class="menu">
<button type="button" id="b-native" hidden>${I.share}${esc(u.share)}…</button>
<a data-net="wa" href="#" target="_blank" rel="noopener">WhatsApp</a><a data-net="x" href="#" target="_blank" rel="noopener">X</a><a data-net="fb" href="#" target="_blank" rel="noopener">Facebook</a>
<button type="button" id="b-copy">${esc(u.copyLink)}</button></div></details>
${ib('b-print', I.print, u.print)}
${ib('b-copyres', I.copy, x.copy)}
<details class="pop" id="recent" hidden><summary class="ib" aria-label="${esc(u.recent)}" title="${esc(u.recent)}">${I.clock}<span>${esc(u.recent)}</span></summary><div class="menu"><ul class="recent" id="recent-list"></ul><button type="button" id="recent-clear">${esc(u.clearRecent)}</button></div></details>
</div>`;
    const outHtml = `<section class="panel out" id="out" aria-labelledby="res-h"><div class="ph"><h2 id="res-h">${img('growth', 'phi', false)}${esc(n.results)}</h2><button class="btn" type="button" id="b-charts" aria-expanded="true" aria-controls="charts" hidden>${I.chart}<span>${esc(u.hideChart)}</span></button></div>
<div class="kpis" id="kpis" aria-live="polite" style="--i1:url(/img/${ART[id] || 'coin'}.webp?v=${V})">${pre.kpis}</div>
<p class="note" id="res-note"${pre.note ? '' : ' hidden'}>${pre.note}</p>
<div class="tabs" id="ch-tabs" role="tablist" data-l='${JSON.stringify({ line: x.line, hbars: x.bar, donut: x.pie, diagram: x.draw })}'></div>
<div class="charts" id="charts">${pre.charts}</div>
<details class="tbl" id="tbl"><summary>${esc(pre.tableTitle)}</summary><div class="scroll" id="tbl-body">${pre.table}</div></details>
${toolbar}
</section>`;
    const cmpHtml = `<section class="card cmp" id="cmp" hidden aria-live="polite"><p class="note">${esc(u.compareHint)}</p><div class="tbl-wrap" id="cmp-body"></div></section>`;
    const sec = doc.sections;
    const faqItems = sec.faq.body.split(/^### /m).slice(1).map((b) => { const nl = b.indexOf('\n'); return { q: b.slice(0, nl).trim(), a: b.slice(nl + 1).trim() }; });
    const content = `<div class="content prose">
<section class="card"><h2>${esc(sec.how.title)}</h2>${md(sec.how.body)}</section>
<section class="card"><h2>${esc(sec.formula.title)}</h2>${md(sec.formula.body)}</section>
<section class="card"><h2>${esc(sec.example.title)}</h2>${md(sec.example.body)}</section>
<section class="card"><h2>${esc(sec.tips.title)}</h2>${md(sec.tips.body)}</section>
<section class="card faq"><h2>${esc(sec.faq.title)}</h2>${faqItems.map((f) => `<details><summary>${inline(f.q)}</summary>${md(f.a)}</details>`).join('')}</section>
</div>`;
    const related = liveOf(cat).filter((r) => r !== id);
    { const pool = [...LIVE.slice(LIVE.indexOf(id) + 1), ...LIVE.slice(0, LIVE.indexOf(id))].filter((r) => !related.includes(r)); const want = Math.max(6, Math.ceil(related.length / 6) * 6); if (want === related.length) { /* full rows */ } else related.push(...pool.slice(0, want - related.length)); }
    const relHtml = `<section class="sec related"><div class="sec-h"><h2>${esc(n.related)}</h2><a class="btn" href="${url(lang, `cat-${cat.id}`)}">${esc(t.cats[cat.id])} ${I.arrow}</a></div><div class="tiles sm">${related.map((r) => tile(lang, r)).join('')}</div></section>`;
    const crumbs = `<ol class="crumbs"><li><a href="${base(lang)}">${esc(u.home)}</a></li><li><a href="${url(lang, `cat-${cat.id}`)}">${esc(t.cats[cat.id])}</a></li><li aria-current="page">${esc(t.tools[id])}</li></ol>`;
    const h1w = esc(doc.meta.h1).split(' '), h1h = h1w.length > 1 ? `${h1w.slice(0, -1).join(' ')} <span class="accent">${h1w[h1w.length - 1]}</span>` : h1w[0];
    const thead = `<div class="thead"><div class="thead-t">${crumbs}<div class="thead-h">${img(ART[id] || 'coin', 'tic', false)}<div><h1 id="h1">${h1h}</h1><p class="lead">${esc(doc.meta.lead)}</p></div></div></div><div class="thead-a">${img(ART[id] || 'coin', 'art', false).replace('<img', '<img fetchpriority="high"')}${starBtn(lang, id, 'star big')}</div></div>`;
    const html = `${thead}
<div class="tool">${formHtml}${outHtml}</div>${cmpHtml}${content}${relHtml}<p class="disclaimer">${esc(u.disclaimer)}</p>`;
    const p = url(lang, id);
    const jsonld = [
      { '@context': 'https://schema.org', '@type': 'WebApplication', name: t.tools[id], url: abs(p), applicationCategory: APPCAT[cat.id], operatingSystem: 'Any', browserRequirements: 'Requires JavaScript', inLanguage: lang, offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, description: doc.meta.description },
      { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: u.home, item: abs(base(lang)) }, { '@type': 'ListItem', position: 2, name: t.cats[cat.id], item: abs(url(lang, `cat-${cat.id}`)) }, { '@type': 'ListItem', position: 3, name: t.tools[id], item: abs(p) }] },
      { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqItems.map((f) => ({ '@type': 'Question', name: plainMd(f.q), acceptedAnswer: { '@type': 'Answer', text: plainMd(f.a) } })) }
    ];
    const toolBoot = { id, name: t.tools[id], cur, inputs: inputs.map((i) => ({ id: i.id, type: i.type, min: i.min, max: i.max, def: i.def, opt: i.opt })), S, presets: T.presets || null, data: T.data || undefined };
    const scripts = `<script>window.CD.tool=${JSON.stringify(toolBoot).replace(/</g, '\\u003c')}</script>
<script src="/assets/tools/${id}.js?v=${V}" defer></script>
<script src="/assets/ux.js?v=${V}" defer></script>`;
    write(p, page(lang, { title: doc.meta.title, description: doc.meta.description, path: p, alternates, jsonld, cat: cat.id, tool: id }, html, scripts));
    pages.push({ alternates, pri: '0.9' });
    report.push({ lang, id, words: words(content) });
  }
}

// ---------- home ----------
function buildHome() {
for (const lang of site.langs) {
  const t = L[lang], h = t.home, n = N[lang], u = t.ui, alternates = altFor('home');
  const catTiles = site.categories.map((c) => `<div class="tile cat-t"><a href="${url(lang, `cat-${c.id}`)}">${img(CART[c.id], 'art')}<strong>${esc(t.cats[c.id])}</strong><span class="count">${esc(CATS[lang].count.replace('{n}', liveOf(c).length))}</span></a></div>`).join('');
  const sciF = ['sin', 'cos', 'tan', 'log', 'ln', '√', 'x²', 'xʸ', 'π', 'e', '(', ')', 'abs', '1/x', 'x³', '∛', 'eˣ', '10ˣ', '±', 'mod'], sciN = ['AC', '⌫', '%', '÷', '7', '8', '9', '×', '4', '5', '6', '−', '1', '2', '3', '+', '0', '.', '='];
  const key = (k) => `<button type="button" data-k="${esc(k)}"${'÷×−+='.includes(k) ? ' class="op"' : k === 'AC' || k === '⌫' || k === '%' ? ' class="fn"' : k === '0' ? ' class="z"' : ''}>${esc(k)}</button>`;
  const main = `<section class="hero"><div class="hero-t">
<h1>${esc(n.heroA)} <span class="accent">${esc(n.heroB)}</span></h1><p class="lead">${esc(n.heroLead)}</p>
<div class="search hero-s" id="ara" role="search"><div class="search-box">${I.search}<label class="sr" for="q2">${esc(u.searchLabel)}</label><input id="q2" type="search" placeholder="${esc(u.search)}" autocomplete="off" role="combobox" aria-expanded="false" aria-controls="q2-res" aria-autocomplete="list"><button class="icon-btn" id="q-mic" type="button" hidden aria-label="${esc(u.voiceSearch)}" title="${esc(u.voiceSearch)}">${I.mic}</button><span class="go" aria-hidden="true">${I.arrow}</span></div><ul class="results" id="q2-res" role="listbox" hidden></ul></div>
<ul class="benefits">${n.ben.map((b) => `<li>${I.check}${esc(b)}</li>`).join('')}</ul></div>
<img class="robot" src="/img/robot.webp" width="540" height="360" alt="" fetchpriority="high" decoding="async"></section>
<section class="sec" id="popular" aria-labelledby="pop-h"><div class="sec-h"><h2 id="pop-h">${esc(n.popular)}</h2><a class="btn" href="#all">${esc(n.viewAll)} ${I.arrow}</a></div><div class="tiles pop">${POP.map((id) => tile(lang, id)).join('')}</div></section>
<section class="sec" id="categories" aria-labelledby="cat-h"><div class="sec-h"><h2 id="cat-h">${esc(n.browse)}</h2><a class="btn" href="#all">${esc(n.allTools)} ${I.arrow}</a></div><div class="tiles cats">${catTiles}</div></section>
<section class="sci" id="sci" aria-labelledby="sci-h"><div class="sci-t"><h2 id="sci-h">${esc(n.sci)}</h2><p>${esc(n.sciSub)}</p><div class="sci-m"><button type="button" data-mode="basic">${esc(n.basic)}</button><button type="button" data-mode="sci" class="on">${esc(n.scientific)}</button><button type="button" id="sc-ang">DEG</button></div></div>
<div class="sci-s"><input id="sc-x" aria-label="${esc(n.expr)}" placeholder="${esc(n.expr)}" autocomplete="off" spellcheck="false" inputmode="none"><output id="sc-o" aria-live="polite">0</output></div>
<div class="sci-k"><div class="sci-f">${sciF.map(key).join('')}</div><div class="sci-n">${sciN.map(key).join('')}</div></div>
<button type="button" class="sci-c" id="sc-c" aria-expanded="true">${esc(n.collapse)}</button></section>
<section class="banner"><img class="rocket" src="/img/rocket.webp" width="469" height="111" alt="" loading="lazy" decoding="async"><div><h2>${esc(n.bannerT)}</h2><p>${esc(n.bannerS)}</p></div><a class="btn pri" href="#all">${esc(n.bannerB)} ${I.arrow}</a></section>
${directory(lang)}
<section class="sec" aria-labelledby="why-h"><div class="sec-h"><h2 id="why-h">${esc(n.featH)}</h2></div><div class="why">${h.why.map((w) => `<div class="card"><h3>${esc(w.t)}</h3><p>${esc(w.d)}</p></div>`).join('')}</div></section>
<section class="sec faq-h" aria-labelledby="faq-h"><div class="sec-h"><h2 id="faq-h">${esc(n.faqH)}</h2></div>${n.faq.map(([q, a]) => `<details class="card"><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</section>`;
  const jsonld = [
    orgLd,
    { '@context': 'https://schema.org', '@type': 'WebSite', name: 'CalcuDay', url: abs(base(lang)), inLanguage: lang, description: h.description },
    ...(n.faq?.length ? [{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: n.faq.map(([q, a]) => ({ '@type': 'Question', name: plainMd(q), acceptedAnswer: { '@type': 'Answer', text: plainMd(a) } })) }] : [])
  ];
  write(base(lang), page(lang, { title: h.title, description: h.description, path: base(lang), alternates, jsonld, home: true, bodyClass: 'home' }, main, `<script src="/assets/sci.js?v=${V}" defer></script>`));
  pages.push({ alternates, pri: '1.0' });
}
}

buildHome();

// ---------- category hubs ----------
for (const c of site.categories) {
  const key = `cat-${c.id}`, alternates = altFor(key);
  for (const lang of site.langs) {
    const t = L[lang], u = t.ui, C = CATS[lang][c.id], p = url(lang, key);
    const live = liveOf(c);
    const cards = live.map((id) => `<div class="tile feat" data-id="${id}"><a href="${url(lang, id)}">${img(ART[id] || 'coin', 'art')}<span><strong>${esc(t.tools[id])}</strong><p>${esc(t.t[id].short)}</p></span></a>${starBtn(lang, id)}</div>`).join('');
    const faqHtml = C.faq?.length ? `<section class="card faq"><h2>${esc(N[lang].faqH)}</h2>${C.faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</section>` : '';
    const html = `<ol class="crumbs"><li><a href="${base(lang)}">${esc(u.home)}</a></li><li aria-current="page">${esc(t.cats[c.id])}</li></ol>
<div class="thead"><div class="thead-t"><span class="badge">${esc(CATS[lang].count.replace('{n}', live.length))}</span><h1>${esc(C.h1)}</h1><p class="lead">${esc(C.description)}</p></div><div class="thead-a">${img(CART[c.id], 'art', false)}</div></div>
<div class="feats">${cards}</div>${faqHtml}`;
    const jsonld = [
      { '@context': 'https://schema.org', '@type': 'CollectionPage', name: C.h1, url: abs(p), inLanguage: lang, description: C.description, mainEntity: { '@type': 'ItemList', itemListElement: live.map((id, i) => ({ '@type': 'ListItem', position: i + 1, name: t.tools[id], url: abs(url(lang, id)) })) } },
      { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: u.home, item: abs(base(lang)) }, { '@type': 'ListItem', position: 2, name: t.cats[c.id], item: abs(p) }] },
      ...(C.faq?.length ? [{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: C.faq.map(([q, a]) => ({ '@type': 'Question', name: plainMd(q), acceptedAnswer: { '@type': 'Answer', text: plainMd(a) } })) }] : [])
    ];
    write(p, page(lang, { title: C.title, description: C.description, path: p, alternates, jsonld, cat: c.id }, html));
    pages.push({ alternates, pri: '0.8' });
  }
}

// ---------- legal ----------
for (const key of LEGAL) {
  const alternates = altFor(key);
  for (const lang of site.langs) {
    const doc = loadDoc(lang, key);
    const html = `<!--email_off--><article class="card prose" style="padding:24px"><h1>${esc(doc.meta.h1)}</h1>${md(doc.body.replace(/\{email\}/g, site.email))}</article><!--email_on-->`;
    write(url(lang, key), page(lang, { title: doc.meta.title, description: doc.meta.description, path: url(lang, key), alternates, jsonld: [orgLd] }, html));
    pages.push({ alternates, pri: '0.3' });
  }
}

// ---------- 404 (one per language folder; Cloudflare Pages serves the nearest) ----------
for (const lang of site.langs) {
  const u = L[lang].ui;
  const html = `<section class="nf"><p class="badge">404</p><h1>${esc(u.notFoundTitle)}</h1><p class="lead" style="margin-inline:auto">${esc(u.notFoundText)}</p><a class="btn pri" href="${base(lang)}">${esc(u.backHome)}</a></section>`;
  write(`${base(lang)}404.html`, page(lang, { title: `${u.notFoundTitle} · CalcuDay`, description: u.notFoundText, path: base(lang) }, html).replace('<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1">', '<meta name="robots" content="noindex">'));
}

// ---------- sitemap, robots, manifest, sw, headers ----------
const today = new Date().toISOString().slice(0, 10);
const sm = [...pageMap.values()].flatMap((pg) => site.langs.map((l) => `<url><loc>${abs(pg.alternates[l])}</loc><lastmod>${today}</lastmod><priority>${pg.pri}</priority>${site.langs.map((x) => `<xhtml:link rel="alternate" hreflang="${x}" href="${abs(pg.alternates[x])}"/>`).join('')}<xhtml:link rel="alternate" hreflang="x-default" href="${abs(pg.alternates[site.defaultLang])}"/></url>`));
fs.writeFileSync(path.join(DIST, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${sm.join('\n')}\n</urlset>\n`);
fs.writeFileSync(path.join(DIST, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${site.origin}/sitemap.xml\n`);
fs.writeFileSync(path.join(DIST, 'favicon.svg'), I.logo.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" '));
fs.writeFileSync(path.join(DIST, 'manifest.webmanifest'), JSON.stringify({
  name: 'CalcuDay', short_name: 'CalcuDay', description: L.en.home.description, start_url: '/', scope: '/', display: 'standalone',
  background_color: '#EDF4FF', theme_color: '#0068FF',
  icons: [{ src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' }, { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' }, { src: '/icons/maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }, { src: '/favicon.svg', sizes: 'any', type: 'image/svg+xml' }]
}, null, 2));
const precache = ['/', ...assetFiles.map((f) => `/assets/${f}?v=${V}`), ...LIVE.map((id) => `/assets/tools/${id}.js?v=${V}`), '/favicon.svg', '/manifest.webmanifest'];
fs.writeFileSync(path.join(DIST, 'sw.js'), `/* CalcuDay service worker – build ${V} */
const C='cd-${V}',PRE=${JSON.stringify(precache)};
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(PRE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
if(r.mode==='navigate'){e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(C).then(c=>c.put(r,cp));return res}).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match('/'))));return}
e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res})))});
`);
fs.writeFileSync(path.join(DIST, '_headers'), `/assets/*\n  Cache-Control: public, max-age=31536000, immutable\n/img/*\n  Cache-Control: public, max-age=2592000\n/sw.js\n  Cache-Control: no-cache\n/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n  Permissions-Policy: microphone=(self), camera=(), geolocation=()\n`);

fs.mkdirSync(path.join(ROOT, 'reports'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'reports', 'build.json'), JSON.stringify({ version: V, pages: pageMap.size * site.langs.length, tools: report }, null, 2));
console.log(`Built ${pageMap.size * site.langs.length} pages (+404s) · assets v${V}`);
report.forEach((r) => console.log(`  ${r.lang}/${r.id}: ${r.words} words`));

// Pages without their own Markdown file (home pages, categories, mortgage pages) get their published SEO text here.
import { applySeoOverrides } from './scripts/apply-seo-overrides.mjs';
applySeoOverrides(path.join(ROOT, 'dist'), path.join(ROOT, 'seo-overrides.json'));
