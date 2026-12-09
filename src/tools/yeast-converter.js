/* CalcuDay tool: yeast converter. Everything is converted through instant dry yeast (IDY) by weight:
 * fresh (compressed) = IDY × 3, active dry = IDY × 1.25, 100 %-hydration sourdough starter ≈ IDY × 15 (rough; the starter
 * also brings half its weight as flour and half as water). Teaspoon ≈ 3.1 g for dry yeast; packet and cube sizes are editable. */
(function (root) {
  'use strict';
  var F = { fresh: 3, dry: 1.25, instant: 1, starter: 15 };
  var TSP = { fresh: 3.5, dry: 3.1, instant: 3.1, starter: 5 };
  var T = {
    id: 'yeast-converter',
    category: 'edu',
    inputs: [
      { id: 'from', type: 'select', options: ['fresh', 'dry', 'instant', 'starter'], def: { _: 'dry', de: 'fresh', fr: 'fresh', es: 'fresh', pt: 'fresh', tr: 'fresh' } },
      { id: 'amt', type: 'number', min: 0.01, max: 1e5, step: 0.5, def: { _: 1, de: 21, fr: 20, es: 25, pt: 15, tr: 21 } },
      { id: 'unit', type: 'select', options: ['g', 'tsp', 'tbsp', 'pack', 'cube'], def: { _: 'pack', de: 'g', fr: 'g', es: 'g', pt: 'g', tr: 'g' } },
      { id: 'flour', type: 'number', unit: 'g', min: 0, max: 1e6, step: 50, optional: true, def: { _: 500, de: 500, fr: 500, es: 500, pt: 500, tr: 500 } },
      { id: 'pack', type: 'number', unit: 'g', min: 1, max: 100, step: 0.5, def: { _: 7, pt: 10, tr: 10 } },
      { id: 'cube', type: 'number', unit: 'g', min: 1, max: 1000, step: 1, def: { _: 42, es: 25, pt: 15 } }
    ],
    layout: [['from'], ['amt', 'unit'], ['flour'], { g: 'sizes', closed: true, rows: [['pack', 'cube']] }],
    compute: function (v) {
      var u = v.unit, g = u === 'g' ? +v.amt : u === 'tsp' ? v.amt * TSP[v.from] : u === 'tbsp' ? v.amt * TSP[v.from] * 3 : u === 'cube' ? v.amt * v.cube : v.amt * v.pack;
      if (!(g > 0)) return { error: 'invalid' };
      var idy = g / F[v.from], out = {};
      Object.keys(F).forEach(function (k) { out[k] = idy * F[k]; });
      var pct = v.flour > 0 ? idy / v.flour * 100 : null;
      var level = pct == null ? 'subNoFlour' : pct < 0.3 ? 'subSlow' : pct <= 1.5 ? 'subNormal' : pct <= 3 ? 'subRich' : 'subHighY';
      var rows = ['fresh', 'dry', 'instant', 'starter'].map(function (k) {
        return ['o_' + k, out[k], out[k] / TSP[k], k === 'fresh' ? { v: out[k] / v.cube, f: 'num', u: 'uCube' } : k === 'starter' ? { v: 0, f: 'txt' } : { v: out[k] / v.pack, f: 'num', u: 'uPack' }];
      });
      rows[3][3] = '–';
      var charts = [{ type: 'hbars', t: 'cEq', f: 'num1:g', data: [{ k: 'o_fresh', v: out.fresh, c: 3 }, { k: 'o_dry', v: out.dry, c: 2 }, { k: 'o_instant', v: out.instant, c: 4 }] }];
      if (pct != null) charts.push({ type: 'hbars', t: 'cPct', f: 'pct2', data: [{ k: 'bCold', v: 0.2, c: 2 }, { k: 'bLean', v: 0.8, c: 4 }, { k: 'bSweet', v: 2, c: 3 }, { k: 'lYours', v: pct, c: 1 }].sort(function (a, b) { return a.v - b.v; }) });
      return {
        kpis: [
          { k: 'kFresh', up: 0, v: out.fresh, f: 'num1:g', tone: v.from === 'fresh' ? '' : 'good', sub: 'subCube', subV: out.fresh / v.cube, subF: 'num' },
          { k: 'kDry', up: 0, v: out.dry, f: 'num1:g', tone: v.from === 'dry' ? '' : 'good', sub: 'subTsp', subV: out.dry / TSP.dry, subF: 'num' },
          { k: 'kInstant', up: 0, v: out.instant, f: 'num1:g', tone: v.from === 'instant' ? '' : 'good', sub: 'subPack', subV: out.instant / v.pack, subF: 'num' },
          { k: 'kStarter', up: 0, v: out.starter, f: 'n0:g', sub: level, subV: pct, subF: 'pct2' }
        ],
        charts: charts,
        table: { t: 'tEq', cols: ['lType', 'lGrams', 'lTsp', 'lPacks'], f: ['key', 'num1:g', 'num', 'num'], rows: rows },
        note: { k: 'nStarter' }
      };
    }
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = T;
  else (root.CDTools = root.CDTools || {})[T.id] = T;
})(this);
