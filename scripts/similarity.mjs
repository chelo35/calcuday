// Same-language similarity check: word 5-gram Jaccard between every pair of pages' <main> text. Fails above the limit.
import fs from 'node:fs';
import path from 'node:path';
const DIST = path.join(path.dirname(new URL(import.meta.url).pathname), '..', 'dist');
const LIMIT = 0.20, N = 5;
const site = JSON.parse(fs.readFileSync(path.join(DIST, '..', 'src/site.json'), 'utf8'));
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(path.join(d, e.name)) : e.name === 'index.html' ? [path.join(d, e.name)] : []);
const text = (f) => {
  const h = fs.readFileSync(f, 'utf8'); const m = h.match(/<main[^>]*>([\s\S]*?)<\/main>/);
  return (m ? m[1] : '').replace(/<(script|style)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/g, ' ').toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean);
};
const shingles = (w) => { const s = new Set(); for (let i = 0; i + N <= w.length; i++) s.add(w.slice(i, i + N).join(' ')); return s; };
const jac = (a, b) => { let i = 0; for (const x of a) if (b.has(x)) i++; return i / (a.size + b.size - i || 1); };
const langOf = (f) => { const seg = path.relative(DIST, f).split(path.sep)[0]; return site.langs.includes(seg) && seg !== site.defaultLang ? seg : site.defaultLang; };
const pages = walk(DIST).map((f) => ({ f: path.relative(DIST, f), lang: langOf(f), s: shingles(text(f)) }));
let worst = 0, fail = [];
for (const lang of site.langs) {
  const ps = pages.filter((p) => p.lang === lang);
  let max = 0, pair = '';
  for (let i = 0; i < ps.length; i++) for (let j = i + 1; j < ps.length; j++) { const v = jac(ps[i].s, ps[j].s); if (v > max) { max = v; pair = `${ps[i].f} ↔ ${ps[j].f}`; } }
  console.log(`${lang}: ${ps.length} pages, max similarity ${(max * 100).toFixed(1)}%  ${pair}`);
  worst = Math.max(worst, max); if (max >= LIMIT) fail.push(lang);
}
fs.mkdirSync(path.join(DIST, '..', 'reports'), { recursive: true });
fs.writeFileSync(path.join(DIST, '..', 'reports', 'similarity.json'), JSON.stringify({ limit: LIMIT, worst }, null, 2));
if (fail.length) { console.error(`FAIL: similarity ≥ ${LIMIT * 100}% in ${fail.join(', ')}`); process.exit(1); }
console.log(`OK: worst same-language similarity ${(worst * 100).toFixed(1)}% (< ${LIMIT * 100}%)`);
