/* CalcuDay tool: roof pitch (degrees, percent, x/12), true roof area from the footprint plus overhang,
 * ridge height, rafter, ridge/hip/eave lengths and materials (tiles or shingle bundles, underlay rolls, ridge caps).
 * Roof area = plan area ÷ cos(pitch) for gable, hip and shed roofs of one pitch. */
(function (root) {
  'use strict';
  var PRE = {
    metric: { len: 10, wid: 8, over: 50, pitch: 35, pUnit: 'deg', cov: 12, roll: 75, ridgePer: 3,
      _u: { len: 'm', wid: 'm', over: 'cm', cov: '/ m²', roll: 'm²', ridgePer: '/ m' } },
    us: { len: 40, wid: 30, over: 12, pitch: 6, pUnit: 'x12', cov: 3, roll: 1000, ridgePer: 0.03,
      _u: { len: 'ft', wid: 'ft', over: 'in', cov: '/ 100 ft²', roll: 'ft²', ridgePer: '/ ft' } }
  };
  var m = function (u, x) { return { _: u, de: x, fr: x, es: x, pt: x, tr: x }; };
  var T = {
    id: 'roof-pitch',
    category: 'build',
    presets: PRE,
    inputs: [
      { id: 'sys', type: 'select', preset: true, options: ['metric', 'us'], def: m('us', 'metric') },
      { id: 'type', type: 'select', options: ['gable', 'hip', 'shed'], def: { _: 'gable', tr: 'hip', pt: 'hip' } },
      { id: 'len', type: 'number', unit: 'm', min: 0.5, max: 10000, step: 0.1, def: m(40, 10) },
      { id: 'wid', type: 'number', unit: 'm', min: 0.5, max: 10000, step: 0.1, def: m(30, 8) },
      { id: 'over', type: 'number', unit: 'cm', min: 0, max: 1000, step: 1, def: m(12, 50) },
      { id: 'pitch', type: 'number', min: 0.1, max: 400, step: 0.5, def: { _: 6, de: 35, fr: 35, es: 30, pt: 30, tr: 30 } },
      { id: 'pUnit', type: 'select', options: ['deg', 'pct', 'x12'], labels: { deg: '°', pct: '%', x12: 'x / 12' }, def: m('x12', 'deg') },
      { id: 'waste', type: 'number', unit: '%', min: 0, max: 50, def: { _: 10 } },
      { id: 'cov', type: 'number', unit: '/ m²', min: 0.01, max: 1000, step: 0.5, def: m(3, 12) },
      { id: 'roll', type: 'number', unit: 'm²', min: 1, max: 100000, step: 1, def: m(1000, 75) },
      { id: 'ridgePer', type: 'number', unit: '/ m', min: 0, max: 100, step: 0.01, def: m(0.03, 3) },
      { id: 'covPrice', type: 'number', unit: 'cur', min: 0, max: 1e5, step: 0.05, def: { _: 45, de: 1.6, fr: 1.5, es: 0.9, pt: 3.5, tr: 28 } },
      { id: 'rollPrice', type: 'number', unit: 'cur', min: 0, max: 1e6, step: 1, def: { _: 120, de: 90, fr: 85, es: 60, pt: 450, tr: 1800 } },
      { id: 'cur', type: 'select', options: ['USD', 'EUR', 'GBP', 'TRY', 'BRL', 'MXN', 'CHF', 'CAD', 'AUD', 'INR'], def: { _: 'USD', de: 'EUR', fr: 'EUR', es: 'EUR', pt: 'BRL', tr: 'TRY' } }
    ],
    layout: [['sys'], ['type'], ['len', 'wid'], ['pitch', 'pUnit'], ['over', 'waste'],
      { g: 'mat', rows: [['cov', 'covPrice'], ['roll', 'rollPrice'], ['ridgePer', 'cur']] }],
    compute: function (v) {
      var us = v.sys === 'us', lu = us ? 'ft' : 'm', sq = us ? 'ft²' : 'm²', lf = 'num:' + lu;
      var th = v.pUnit === 'deg' ? v.pitch * Math.PI / 180 : Math.atan(v.pitch / (v.pUnit === 'pct' ? 100 : 12));
      if (!(th > 0) || th >= Math.PI / 2 * 0.99) return { error: 'invalid' };
      var o = v.over * (us ? 1 / 12 : 0.01), Lp = v.len + 2 * o, Wp = v.wid + 2 * o;
      if (v.type === 'hip' && Wp > Lp) { var t = Lp; Lp = Wp; Wp = t; }
      var shed = v.type === 'shed', hip = v.type === 'hip', run = shed ? Wp : Wp / 2;
      var rise = run * Math.tan(th), rafter = run / Math.cos(th), plan = Lp * Wp, area = plan / Math.cos(th);
      var ridge = shed ? 0 : hip ? Lp - Wp : Lp, hipL = hip ? Math.sqrt(2 * run * run + rise * rise) : 0;
      var eaves = shed ? Lp : hip ? 2 * (Lp + Wp) : 2 * Lp, rakes = hip ? 0 : shed ? 2 * rafter : 4 * rafter;
      var k = 1 + v.waste / 100, units = Math.ceil(area * k * v.cov / (us ? 100 : 1) - 1e-9);
      var rolls = Math.ceil(area * 1.1 / v.roll - 1e-9), caps = Math.ceil((ridge + 4 * hipL) * v.ridgePer - 1e-9);
      var cost = units * v.covPrice + rolls * v.rollPrice, deg = th * 180 / Math.PI;
      /* cross-section across the width, scaled into 460 × 250 */
      var sc = Math.min(380 / Wp, 125 / Math.max(rise, Wp * 0.05)), x0 = 230 - Wp * sc / 2, xr = 230 + Wp * sc / 2, yb = 180, ry = yb - rise * sc;
      var ax = shed ? xr : 230, wo = o * sc;
      var items = [
        { p: 'line', x1: 20, y1: 236, x2: 440, y2: 236, k: 'ground' },
        { p: 'poly', pts: [[x0 + wo, yb], [xr - wo, yb], [xr - wo, 236], [x0 + wo, 236]], c: 4 },
        { p: 'poly', pts: shed ? [[x0, yb], [xr, ry], [xr, yb]] : [[x0, yb], [ax, ry], [xr, yb]], c: 3 },
        { p: 'line', x1: x0, y1: yb, x2: ax, y2: ry, k: 'ln', c: 2 },
        { p: 'line', x1: ax, y1: yb, x2: ax, y2: ry, k: 'dim' },
        { p: 'text', x: 16, y: 24, a: 'start', s: 'lRafterD', v: rafter, f: lf, c: 2 },
        { p: 'text', x: 16, y: 48, a: 'start', s: 'lRiseD', v: rise, f: lf, c: 4 },
        { p: 'text', x: x0 + 30, y: yb - 8, a: 'start', s: 'α = {v}', v: deg, f: 'num1:°', c: 1 },
        { p: 'line', x1: x0, y1: yb + 14, x2: xr, y2: yb + 14, k: 'dim' },
        { p: 'text', x: 230, y: 226, s: 'lSpanD', v: Wp, f: lf, b: true }
      ];
      return {
        kpis: [
          { k: 'kPitch', up: 0, v: deg, f: 'num1:°', sub: us ? 'subX12' : 'subPct', subV: us ? Math.tan(th) * 12 : Math.tan(th) * 100, subF: us ? 'num1' : 'pct' },
          { k: 'kArea', up: 0, v: area, f: (us ? 'n0:' : 'num:') + sq, sub: 'subPlan', subV: plan, subF: (us ? 'n0:' : 'num:') + sq },
          { k: us ? 'kBundles' : 'kTiles', up: -1, v: units, f: 'n0', sub: 'subCost', subV: cost, subF: 'cur' },
          { k: 'kRise', up: 0, v: rise, f: lf, sub: 'subRafter', subV: rafter, subF: lf }
        ],
        charts: [
          { type: 'diagram', t: 'cSection', wide: true, w: 460, h: 250, items: items },
          { type: 'hbars', t: 'cLen', f: lf, data: [{ k: 'lRidge', v: ridge, c: 1 }, { k: 'lHips', v: 4 * hipL, c: 3 }, { k: 'lEaves', v: eaves, c: 2 }, { k: 'lRakes', v: rakes, c: 4 }].filter(function (d) { return d.v > 0; }) }
        ],
        table: { t: 'tMat', cols: ['lItem', 'lQty', 'lUnitT', 'lCostT'], f: ['key', 'num', 'txt', 'cur'], rows: [
          ['rArea', area, sq, null], ['rArea2', area * k, sq, null],
          [us ? 'rBundles' : 'rTiles', units, '', units * v.covPrice], ['rRolls', rolls, '× ' + v.roll + ' ' + sq, rolls * v.rollPrice],
          ['rCaps', caps, '', null], ['rGutter', eaves, lu, null], ['rRidgeHip', ridge + 4 * hipL, lu, null]] }
      };
    }
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = T;
  else (root.CDTools = root.CDTools || {})[T.id] = T;
})(this);
