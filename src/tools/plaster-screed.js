/* CalcuDay tool: cement–sand plaster (render) and floor screed. Wet volume = area × thickness (+ waste); dry volume = wet × 1.33
 * (voids and shrinkage); cement = dry ÷ (1 + ratio) at 1,440 kg/m³, sand = dry × ratio ÷ (1 + ratio) at about 1.6 t/m³; water ≈ 0.5 × cement.
 * Drying rule of thumb (cement screed, good ventilation): 1 day per mm up to 40 mm, 2 days per extra mm; render about 1 day per mm. */
(function (root) {
  'use strict';
  var PRE = {
    plaster: { thick: 15, ratio: '5', waste: 10 },
    render: { thick: 20, ratio: '4', waste: 10 },
    screed: { thick: 50, ratio: '4', waste: 5 },
    mortar: { thick: 10, ratio: '3', waste: 10 }
  };
  var CEM = 1440, SAND = 1600, DRY = 1.33;
  var T = {
    id: 'plaster-screed',
    category: 'build',
    presets: PRE,
    inputs: [
      { id: 'job', type: 'select', preset: true, options: ['plaster', 'render', 'screed', 'mortar'], def: { _: 'screed', fr: 'plaster', es: 'plaster', pt: 'plaster', tr: 'plaster' } },
      { id: 'area', type: 'number', unit: 'm²', min: 0.1, max: 1e6, step: 0.5, def: { _: 25, fr: 40, es: 40, pt: 40, tr: 60 } },
      { id: 'thick', type: 'number', unit: 'mm', min: 1, max: 300, step: 1, def: { _: 50, fr: 15, es: 15, pt: 15, tr: 15 } },
      { id: 'ratio', type: 'select', options: ['3', '4', '5', '6'], def: { _: '4', fr: '5', es: '5', pt: '5', tr: '5' } },
      { id: 'waste', type: 'number', unit: '%', min: 0, max: 50, step: 1, def: { _: 5, fr: 10, es: 10, pt: 10, tr: 10 } },
      { id: 'cemBag', type: 'number', unit: 'kg', min: 1, max: 200, def: { _: 25, fr: 35, pt: 50, tr: 50 } },
      { id: 'bagPrice', type: 'number', unit: 'cur', min: 0, max: 1e5, step: 0.1, def: { _: 7, de: 8, fr: 10, es: 5, pt: 40, tr: 230 } },
      { id: 'sandPrice', type: 'number', unit: '/ m³', min: 0, max: 1e6, step: 1, def: { _: 50, de: 45, fr: 50, es: 30, pt: 150, tr: 1100 } },
      { id: 'cur', type: 'select', options: ['USD', 'EUR', 'GBP', 'TRY', 'BRL', 'MXN', 'CHF', 'CAD', 'AUD', 'INR'], def: { _: 'GBP', de: 'EUR', fr: 'EUR', es: 'EUR', pt: 'BRL', tr: 'TRY' } }
    ],
    layout: [['job'], ['area', 'thick'], ['ratio', 'waste'], ['cemBag'], { g: 'cost', closed: true, rows: [['bagPrice', 'sandPrice'], ['cur']] }],
    compute: function (v) {
      var wet = v.area * v.thick / 1000 * (1 + v.waste / 100), r = +v.ratio, dry = wet * DRY;
      if (!(wet > 0)) return { error: 'invalid' };
      var cem = dry / (1 + r) * CEM, sand = dry * r / (1 + r), bags = Math.ceil(cem / v.cemBag - 1e-9), water = cem * 0.5;
      var t = +v.thick, days = v.job === 'screed' ? (t <= 40 ? t : 40 + (t - 40) * 2) : t;
      var cC = bags * v.bagPrice, cS = sand * v.sandPrice, tot = cC + cS;
      return {
        kpis: [
          { k: 'kBags', up: 0, v: bags, f: 'n0', tone: 'good', sub: 'subKg', subV: cem, subF: 'n0:kg' },
          { k: 'kSand', up: 0, v: sand, f: 'num:m³', sub: 'subTonnes', subV: sand * SAND / 1000, subF: 'num1:t' },
          { k: 'kWet', up: 0, v: wet, f: 'num:m³', sub: 'subWater', subV: water, subF: 'n0:L' },
          { k: 'kDays', up: 0, v: days, f: 'n0', sub: 'subCost', subV: tot, subF: 'cur' }
        ],
        charts: [
          { type: 'hbars', t: 'cRatio', f: 'n0', data: ['3', '4', '5', '6'].map(function (x) { var q = +x; return { k: 'r' + x, v: Math.ceil(dry / (1 + q) * CEM / v.cemBag - 1e-9), c: x === v.ratio ? 4 : 6 }; }) },
          { type: 'donut', t: 'cCost', f: 'cur', cf: 'curShort', center: tot, data: [{ k: 'lCement', v: cC, c: 2 }, { k: 'lSand', v: cS, c: 3 }] }
        ],
        table: { t: 'tMat', cols: ['lItem', 'lQty', 'lPerM2', 'lCost'], f: ['key', 'txt', 'txt', 'cur'], rows: [
          ['lCement', { v: bags, f: 'n0', u: 'uBags', v2: cem, u2: 'kg' }, { v: cem / v.area, f: 'num1', u: 'kg' }, cC],
          ['lSand', { v: sand, f: 'num', u: 'm³' }, { v: sand * SAND / v.area, f: 'num1', u: 'kg' }, cS],
          ['lWater', { v: water, f: 'n0', u: 'L' }, { v: water / v.area, f: 'num1', u: 'L' }, null],
          ['lTotal', '', '', tot]
        ] },
        note: v.job === 'screed' && t < 35 ? { k: 'nThin' } : v.job !== 'screed' && t > 25 ? { k: 'nLayers' } : null
      };
    }
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = T;
  else (root.CDTools = root.CDTools || {})[T.id] = T;
})(this);
