/* CalcuDay tool: concrete volume for a slab, round columns and a cast stair (+ waste), bags of dry ready-mix,
 * ready-mix truck cost and cement/sand/gravel/water for mixing on site (C25-type mix per m³).
 * Metric: m / cm / kg / m³. US: ft / in / lb / yd³. Dry bagged mix yields about 2,100 kg per m³ of concrete. */
(function (root) {
  'use strict';
  var PRE = {
    metric: { slabL: 5, slabW: 4, slabT: 12, colD: 30, colH: 3, stW: 1, stRise: 17.5, stRun: 28, stWaist: 15, bag: 25, cemBag: 50,
      _u: { slabL: 'm', slabW: 'm', slabT: 'cm', colD: 'cm', colH: 'm', stW: 'm', stRise: 'cm', stRun: 'cm', stWaist: 'cm', bag: 'kg', cemBag: 'kg', rmPrice: '/ m³' } },
    us: { slabL: 10, slabW: 10, slabT: 4, colD: 10, colH: 4, stW: 4, stRise: 7, stRun: 11, stWaist: 4, bag: 80, cemBag: 94,
      _u: { slabL: 'ft', slabW: 'ft', slabT: 'in', colD: 'in', colH: 'ft', stW: 'ft', stRise: 'in', stRun: 'in', stWaist: 'in', bag: 'lb', cemBag: 'lb', rmPrice: '/ yd³' } }
  };
  var DRY = 2100, YD3 = 0.764555, LB = 0.45359237;
  var MIX = { cement: 350, sand: 750, gravel: 1150, water: 175 }; /* per m³, roughly C25/30 */
  var m = function (x) { return { _: x.us, de: x.m, fr: x.m, es: x.m, pt: x.m, tr: x.m }; };
  var T = {
    id: 'concrete',
    category: 'build',
    presets: PRE,
    inputs: [
      { id: 'sys', type: 'select', preset: true, options: ['metric', 'us'], def: { _: 'us', de: 'metric', fr: 'metric', es: 'metric', pt: 'metric', tr: 'metric' } },
      { id: 'slabL', type: 'number', unit: 'm', min: 0, max: 1e4, step: 0.1, def: m({ us: 10, m: 5 }) },
      { id: 'slabW', type: 'number', unit: 'm', min: 0, max: 1e4, step: 0.1, def: m({ us: 10, m: 4 }) },
      { id: 'slabT', type: 'number', unit: 'cm', min: 0, max: 500, step: 0.5, def: m({ us: 4, m: 12 }) },
      { id: 'colN', type: 'number', min: 0, max: 1000, def: { _: 4 } },
      { id: 'colD', type: 'number', unit: 'cm', min: 0, max: 1000, step: 1, def: m({ us: 10, m: 30 }) },
      { id: 'colH', type: 'number', unit: 'm', min: 0, max: 1000, step: 0.1, def: m({ us: 4, m: 3 }) },
      { id: 'stN', type: 'number', min: 0, max: 200, def: { _: 3, de: 12, fr: 12, es: 12, pt: 12, tr: 12 } },
      { id: 'stW', type: 'number', unit: 'm', min: 0, max: 100, step: 0.1, def: m({ us: 4, m: 1 }) },
      { id: 'stRise', type: 'number', unit: 'cm', min: 0, max: 100, step: 0.5, def: m({ us: 7, m: 17.5 }) },
      { id: 'stRun', type: 'number', unit: 'cm', min: 0, max: 200, step: 0.5, def: m({ us: 11, m: 28 }) },
      { id: 'stWaist', type: 'number', unit: 'cm', min: 0, max: 100, step: 0.5, def: m({ us: 4, m: 15 }) },
      { id: 'waste', type: 'number', unit: '%', min: 0, max: 50, step: 1, def: { _: 7 } },
      { id: 'bag', type: 'number', unit: 'kg', min: 1, max: 200, def: m({ us: 80, m: 25 }) },
      { id: 'bagPrice', type: 'number', unit: 'cur', min: 0, max: 1e5, step: 0.1, def: { _: 6.5, de: 6.5, fr: 7, es: 4.5, pt: 22, tr: 180 } },
      { id: 'rmPrice', type: 'number', unit: '/ m³', min: 0, max: 1e6, step: 1, def: { _: 160, de: 165, fr: 150, es: 90, pt: 550, tr: 3650 } },
      { id: 'cemBag', type: 'number', unit: 'kg', min: 1, max: 200, def: { _: 94, de: 25, fr: 35, es: 25, pt: 50, tr: 50 } },
      { id: 'cur', type: 'select', options: ['USD', 'EUR', 'GBP', 'TRY', 'BRL', 'MXN', 'CHF', 'CAD', 'AUD', 'INR'], def: { _: 'USD', de: 'EUR', fr: 'EUR', es: 'EUR', pt: 'BRL', tr: 'TRY' } }
    ],
    layout: [['sys'],
      { g: 'slab', rows: [['slabL', 'slabW'], ['slabT']] },
      { g: 'col', rows: [['colN', 'colD'], ['colH']] },
      { g: 'stair', rows: [['stN', 'stW'], ['stRise', 'stRun'], ['stWaist']] },
      ['waste', 'bag'], ['bagPrice', 'rmPrice'], { g: 'mix', closed: true, rows: [['cemBag', 'cur']] }],
    compute: function (v) {
      var us = v.sys === 'us', L = us ? 0.3048 : 1, s = us ? 0.0254 : 0.01; /* long and short length units → metres */
      var slab = v.slabL * L * v.slabW * L * v.slabT * s;
      var col = v.colN * Math.PI * Math.pow(v.colD * s / 2, 2) * v.colH * L;
      var R = v.stRise * s, G = v.stRun * s, W = v.stW * L;
      var stair = v.stN * (R * G / 2 + Math.sqrt(R * R + G * G) * v.stWaist * s) * W;
      var net = slab + col + stair;
      if (!(net > 0)) return { error: 'eNone' };
      var gross = net * (1 + v.waste / 100), bagKg = us ? v.bag * LB : v.bag, cemKg = us ? v.cemBag * LB : v.cemBag;
      var bags = Math.ceil(gross * DRY / bagKg - 1e-9), disp = function (x) { return us ? x / YD3 : x; };
      var vf = 'num:' + (us ? 'yd³' : 'm³'), wf = 'n0:' + (us ? 'lb' : 'kg');
      var cem = gross * MIX.cement, cemBags = Math.ceil(cem / cemKg - 1e-9), w = function (kg) { return us ? kg / LB : kg; };
      var rm = disp(gross) * v.rmPrice;
      var sizes = (us ? [40, 60, 80] : [25, 30, 40]).map(function (b) {
        return { kv: b, kf: 'n0:' + (us ? 'lb' : 'kg'), v: Math.ceil(gross * DRY / (us ? b * LB : b) - 1e-9), c: b === v.bag ? 1 : 2 };
      });
      return {
        kpis: [
          { k: 'kVol', up: 0, v: disp(gross), f: vf, sub: 'subNet', subV: disp(net), subF: vf },
          { k: 'kBags', up: -1, v: bags, f: 'n0', sub: 'subWeight', subV: bags * v.bag, subF: wf },
          { k: 'kCost', up: -1, v: bags * v.bagPrice, f: 'cur', sub: 'subRm', subV: rm, subF: 'cur' },
          { k: 'kCement', up: -1, v: cemBags, f: 'n0', sub: 'subCem', subV: w(cem), subF: wf }
        ],
        charts: [
          { type: 'donut', t: 'cVol', f: vf, cf: vf, cl: 'lTotalVol', center: disp(net),
            data: [{ k: 'lSlab', v: disp(slab), c: 1 }, { k: 'lCols', v: disp(col), c: 2 }, { k: 'lStairs', v: disp(stair), c: 3 }].filter(function (d) { return d.v > 0; }) },
          { type: 'hbars', t: 'cCost', f: 'cur', data: [{ k: 'lBagCost', v: bags * v.bagPrice, c: 3 }, { k: 'lRmCost', v: rm, c: 2 }] },
          { type: 'hbars', t: 'cBagSizes', f: 'n0', data: sizes }
        ],
        table: { t: 'tMix', cols: ['lMaterial', 'lQty', 'lUnitT'], f: ['key', 'n0', 'txt'], rows: [
          ['lCement', w(cem), us ? 'lb' : 'kg'], ['lCemBags', cemBags, '× ' + v.cemBag + (us ? ' lb' : ' kg')],
          ['lSand', w(gross * MIX.sand), us ? 'lb' : 'kg'], ['lGravel', w(gross * MIX.gravel), us ? 'lb' : 'kg'],
          ['lWater', us ? gross * MIX.water * 0.264172 : gross * MIX.water, us ? 'gal' : 'L'], ['lDryBags', bags, '× ' + v.bag + (us ? ' lb' : ' kg')]] },
        note: gross > 1 ? { k: 'nTruck' } : null
      };
    }
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = T;
  else (root.CDTools = root.CDTools || {})[T.id] = T;
})(this);
