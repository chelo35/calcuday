/* CalcuDay tool: bricks or blocks for a wall plus mortar, cement and sand. Units per m² = 1 ÷ ((length + joint) × (height + joint));
 * wall volume minus brick volume gives wet mortar; dry volume = wet × 1.27; cement : sand split by the mix ratio, cement at
 * 1,440 kg/m³. Metric: m, cm, mm, kg, m³. US: ft, in, lb, yd³. "Wythes" multiplies the bricks (a two-wythe wall). */
(function (root) {
  'use strict';
  var PRE = {
    metric: { L: 6, H: 2.7, open: 2.5, bl: 24, bh: 7.1, bd: 11.5, joint: 10, cemBag: 25,
      _u: { L: 'm', H: 'm', open: 'm²', bl: 'cm', bh: 'cm', bd: 'cm', joint: 'mm', cemBag: 'kg', sandPrice: '/ m³' } },
    us: { L: 20, H: 8, open: 21, bl: 7.625, bh: 2.25, bd: 3.625, joint: 0.375, cemBag: 70,
      _u: { L: 'ft', H: 'ft', open: 'ft²', bl: 'in', bh: 'in', bd: 'in', joint: 'in', cemBag: 'lb', sandPrice: '/ yd³' } }
  };
  var FT = 0.3048, IN = 0.0254, LB = 0.45359237, YD3 = 0.764555, CEM = 1440, DRY = 1.27;
  var m = function (us, me, o) { var r = { _: us, de: me, fr: me, es: me, pt: me, tr: me }; if (o) for (var k in o) r[k] = o[k]; return r; };
  var T = {
    id: 'brick-wall',
    category: 'build',
    presets: PRE,
    inputs: [
      { id: 'sys', type: 'select', preset: true, options: ['metric', 'us'], def: m('us', 'metric') },
      { id: 'L', type: 'number', unit: 'm', min: 0.1, max: 1e4, step: 0.1, def: m(20, 6) },
      { id: 'H', type: 'number', unit: 'm', min: 0.1, max: 100, step: 0.1, def: m(8, 2.7) },
      { id: 'open', type: 'number', unit: 'm²', min: 0, max: 1e5, step: 0.1, optional: true, def: m(21, 2.5) },
      { id: 'bl', type: 'number', unit: 'cm', min: 1, max: 200, step: 0.1, def: m(7.625, 24, { fr: 50, es: 24, pt: 19, tr: 19 }) },
      { id: 'bh', type: 'number', unit: 'cm', min: 1, max: 100, step: 0.1, def: m(2.25, 7.1, { fr: 20, es: 7, pt: 19, tr: 19 }) },
      { id: 'bd', type: 'number', unit: 'cm', min: 1, max: 100, step: 0.1, def: m(3.625, 11.5, { fr: 20, es: 11.5, pt: 9, tr: 13.5 }) },
      { id: 'joint', type: 'number', unit: 'mm', min: 0, max: 50, step: 0.5, def: m(0.375, 10) },
      { id: 'leaves', type: 'select', options: ['1', '2'], def: { _: '1' } },
      { id: 'waste', type: 'number', unit: '%', min: 0, max: 50, step: 1, def: { _: 5 } },
      { id: 'ratio', type: 'select', options: ['3', '4', '5', '6'], def: { _: '3', de: '4', fr: '4', es: '4', pt: '4', tr: '4' } },
      { id: 'cemBag', type: 'number', unit: 'kg', min: 1, max: 200, def: m(70, 25, { fr: 35, pt: 50, tr: 50 }) },
      { id: 'brickPrice', type: 'number', unit: 'cur', min: 0, max: 1e5, step: 0.01, def: { _: 0.75, de: 0.9, fr: 1.6, es: 0.3, pt: 1.6, tr: 14 } },
      { id: 'bagPrice', type: 'number', unit: 'cur', min: 0, max: 1e5, step: 0.1, def: { _: 15, de: 8, fr: 10, es: 5, pt: 40, tr: 230 } },
      { id: 'sandPrice', type: 'number', unit: '/ m³', min: 0, max: 1e6, step: 1, def: { _: 55, de: 45, fr: 50, es: 30, pt: 150, tr: 1100 } },
      { id: 'cur', type: 'select', options: ['USD', 'EUR', 'GBP', 'TRY', 'BRL', 'MXN', 'CHF', 'CAD', 'AUD', 'INR'], def: { _: 'USD', de: 'EUR', fr: 'EUR', es: 'EUR', pt: 'BRL', tr: 'TRY' } }
    ],
    layout: [['sys'], ['L', 'H'], ['open'], { g: 'brick', rows: [['bl', 'bh'], ['bd', 'joint'], ['leaves', 'waste']] }, { g: 'mortar', closed: true, rows: [['ratio', 'cemBag']] }, { g: 'cost', closed: true, rows: [['brickPrice', 'bagPrice'], ['sandPrice'], ['cur']] }],
    compute: function (v) {
      var us = v.sys === 'us', len = us ? FT : 1, sm = us ? IN : 0.01, jm = us ? IN : 0.001;
      var A = v.L * v.H * len * len - v.open * len * len, lv = +v.leaves;
      if (!(A > 0)) return { error: 'eArea' };
      var bl = v.bl * sm, bh = v.bh * sm, bd = v.bd * sm, j = v.joint * jm;
      var perM2 = 1 / ((bl + j) * (bh + j)), net = A * perM2 * lv, n = Math.ceil(net * (1 + v.waste / 100));
      var wallV = A * bd * lv + (lv > 1 ? A * j : 0), brickV = net * bl * bh * bd, wet = Math.max(0, wallV - brickV) * (1 + v.waste / 100);
      var r = +v.ratio, dry = wet * DRY, cemKg = dry / (1 + r) * CEM, sand = dry * r / (1 + r);
      var bagKg = us ? v.cemBag * LB : +v.cemBag, bags = Math.ceil(cemKg / bagKg - 1e-9), sandU = us ? sand / YD3 : sand;
      var cB = n * v.brickPrice, cC = bags * v.bagPrice, cS = sandU * v.sandPrice, tot = cB + cC + cS;
      var aU = us ? A / (FT * FT) : A, wetU = us ? wet / YD3 : wet;
      return {
        kpis: [
          { k: 'kBricks', up: 0, v: n, f: 'n0', tone: 'good', sub: us ? 'subPerFt2' : 'subPerM2', subV: us ? perM2 * FT * FT * lv : perM2 * lv, subF: 'num1' },
          { k: 'kArea', up: 0, v: aU, f: us ? 'num1:ft²' : 'num1:m²', sub: 'subMortar', subV: wetU, subF: us ? 'num:yd³' : 'num:m³' },
          { k: 'kCement', up: 0, v: bags, f: 'n0', sub: 'subSand', subV: sandU, subF: us ? 'num:yd³' : 'num:m³' },
          { k: 'kCost', up: 0, v: tot, f: 'cur', sub: us ? 'subCostFt2' : 'subCostM2', subV: aU > 0 ? tot / aU : 0, subF: 'cur' }
        ],
        charts: [
          { type: 'donut', t: 'cCost', f: 'cur', cf: 'curShort', center: tot, data: [{ k: 'lBricks', v: cB, c: 4 }, { k: 'lCement', v: cC, c: 2 }, { k: 'lSand', v: cS, c: 3 }] },
          { type: 'hbars', t: 'cRatio', f: 'n0', data: ['3', '4', '5', '6'].map(function (x) { var q = +x; return { k: 'r' + x, v: Math.ceil(dry / (1 + q) * CEM / bagKg - 1e-9), c: x === v.ratio ? 4 : 6 }; }) }
        ],
        table: { t: 'tMat', cols: ['lItem', 'lQty', 'lCost'], f: ['key', 'txt', 'cur'], rows: [
          ['lBricks', { v: n, f: 'n0', u: 'uPcs' }, cB],
          ['lCement', { v: bags, f: 'n0', u: 'uBags', v2: cemKg / (us ? LB : 1), u2: us ? 'lb' : 'kg' }, cC],
          ['lSand', { v: sandU, f: 'num', u: us ? 'yd³' : 'm³' }, cS],
          ['lMortarWet', { v: wetU, f: 'num', u: us ? 'yd³' : 'm³' }, null],
          ['lTotal', '', tot]
        ] },
        note: v.joint === 0 ? { k: 'nGlue' } : null
      };
    }
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = T;
  else (root.CDTools = root.CDTools || {})[T.id] = T;
})(this);
