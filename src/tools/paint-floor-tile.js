/* CalcuDay tool: one room → wall area net of doors/windows, paint (coats, coverage, whole cans) or wallpaper
 * (strips per roll with pattern repeat), flooring boxes and tile/plank count with waste, skirting length, cost.
 * Metric: m, cm, m², L. US: ft, in, ft², gal. */
(function (root) {
  'use strict';
  var PRE = {
    metric: { L: 4, W: 3.5, H: 2.6, cover: 10, can: 10, rollW: 53, rollL: 10.05, repeat: 0, tileL: 60, tileW: 60, box: 2,
      _u: { L: 'm', W: 'm', H: 'm', cover: 'm²/L', can: 'L', paintPrice: '/ L', rollW: 'cm', rollL: 'm', repeat: 'cm', tileL: 'cm', tileW: 'cm', box: 'm²', floorPrice: '/ m²', skirtPrice: '/ m' } },
    us: { L: 14, W: 12, H: 8, cover: 350, can: 1, rollW: 20.5, rollL: 33, repeat: 0, tileL: 12, tileW: 12, box: 20,
      _u: { L: 'ft', W: 'ft', H: 'ft', cover: 'ft²/gal', can: 'gal', paintPrice: '/ gal', rollW: 'in', rollL: 'ft', repeat: 'in', tileL: 'in', tileW: 'in', box: 'ft²', floorPrice: '/ ft²', skirtPrice: '/ ft' } }
  };
  /* door 0.9 × 2.0 m / 3 × 6.67 ft, window 1.2 × 1.2 m / 3 × 4 ft, strip trim allowance 10 cm / 4 in */
  var OPEN = { metric: { dw: 0.9, da: 1.8, wa: 1.44, trim: 0.1, s: 0.01 }, us: { dw: 3, da: 20, wa: 12, trim: 1 / 3, s: 1 / 12 } };
  var m = function (u, x) { return { _: u, de: x, fr: x, es: x, pt: x, tr: x }; };
  var T = {
    id: 'paint-floor-tile',
    category: 'build',
    presets: PRE,
    inputs: [
      { id: 'sys', type: 'select', preset: true, options: ['metric', 'us'], def: m('us', 'metric') },
      { id: 'L', type: 'number', unit: 'm', min: 0.1, max: 1000, step: 0.1, def: m(14, 4) },
      { id: 'W', type: 'number', unit: 'm', min: 0.1, max: 1000, step: 0.1, def: m(12, 3.5) },
      { id: 'H', type: 'number', unit: 'm', min: 0.1, max: 100, step: 0.05, def: m(8, 2.6) },
      { id: 'doors', type: 'number', min: 0, max: 50, def: { _: 1 } },
      { id: 'windows', type: 'number', min: 0, max: 50, def: { _: 1 } },
      { id: 'mode', type: 'select', options: ['paint', 'paper'], def: { _: 'paint' } },
      { id: 'ceil', type: 'select', options: ['yes', 'no'], def: { _: 'yes' } },
      { id: 'coats', type: 'number', min: 1, max: 5, def: { _: 2 } },
      { id: 'cover', type: 'number', unit: 'm²/L', min: 1, max: 2000, step: 0.5, def: m(350, 10) },
      { id: 'can', type: 'number', unit: 'L', min: 0.1, max: 100, step: 0.5, def: m(1, 10) },
      { id: 'paintPrice', type: 'number', unit: '/ L', min: 0, max: 1e5, step: 0.1, def: { _: 35, de: 7, fr: 8, es: 5, pt: 22, tr: 200 } },
      { id: 'rollW', type: 'number', unit: 'cm', min: 1, max: 500, step: 0.5, def: m(20.5, 53) },
      { id: 'rollL', type: 'number', unit: 'm', min: 0.5, max: 1000, step: 0.05, def: m(33, 10.05) },
      { id: 'repeat', type: 'number', unit: 'cm', min: 0, max: 200, step: 0.5, def: { _: 0 } },
      { id: 'rollPrice', type: 'number', unit: 'cur', min: 0, max: 1e5, step: 0.5, def: { _: 45, de: 18, fr: 20, es: 15, pt: 90, tr: 650 } },
      { id: 'tileL', type: 'number', unit: 'cm', min: 1, max: 1000, step: 0.5, def: m(12, 60) },
      { id: 'tileW', type: 'number', unit: 'cm', min: 1, max: 1000, step: 0.5, def: m(12, 60) },
      { id: 'box', type: 'number', unit: 'm²', min: 0.01, max: 1000, step: 0.01, def: m(20, 2) },
      { id: 'waste', type: 'number', unit: '%', min: 0, max: 50, def: { _: 10 } },
      { id: 'floorPrice', type: 'number', unit: '/ m²', min: 0, max: 1e5, step: 0.1, def: { _: 3.5, de: 25, fr: 25, es: 20, pt: 70, tr: 550 } },
      { id: 'skirtPrice', type: 'number', unit: '/ m', min: 0, max: 1e5, step: 0.1, def: { _: 1.5, de: 5, fr: 5, es: 4, pt: 15, tr: 90 } },
      { id: 'cur', type: 'select', options: ['USD', 'EUR', 'GBP', 'TRY', 'BRL', 'MXN', 'CHF', 'CAD', 'AUD', 'INR'], def: { _: 'USD', de: 'EUR', fr: 'EUR', es: 'EUR', pt: 'BRL', tr: 'TRY' } }
    ],
    layout: [['sys'], ['L', 'W'], ['H', 'doors'], ['windows', 'mode'],
      { g: 'paint', rows: [['ceil', 'coats'], ['cover', 'can'], ['paintPrice']] },
      { g: 'paper', closed: true, rows: [['rollW', 'rollL'], ['repeat', 'rollPrice']] },
      { g: 'floor', rows: [['tileL', 'tileW'], ['box', 'waste'], ['floorPrice', 'skirtPrice']] }, ['cur']],
    compute: function (v) {
      var us = v.sys === 'us', o = OPEN[us ? 'us' : 'metric'], sq = us ? 'ft²' : 'm²', ln = us ? 'ft' : 'm', vol = us ? 'gal' : 'L';
      var per = 2 * (v.L + v.W), gross = per * v.H, open = v.doors * o.da + v.windows * o.wa;
      var wall = Math.max(0, gross - open), floor = v.L * v.W, ceil = v.ceil === 'yes' ? floor : 0, paper = v.mode === 'paper';
      var run = Math.max(0, per - v.doors * o.dw), k = 1 + v.waste / 100;
      var paintArea = (paper ? 0 : wall) + ceil, litres = paintArea * v.coats / v.cover;
      var cans = Math.ceil(litres / v.can - 1e-9), paintCost = cans * v.can * v.paintPrice;
      var strip = v.H + v.repeat * o.s + o.trim, perRoll = Math.floor(v.rollL / strip + 1e-9);
      if (paper && perRoll < 1) return { error: 'eRoll' };
      var strips = paper ? Math.ceil(run / (v.rollW * o.s) - 1e-9) : 0, rolls = paper ? Math.ceil(strips / perRoll - 1e-9) : 0, paperCost = rolls * v.rollPrice;
      var need = floor * k, pieces = Math.ceil(need / (v.tileL * o.s * v.tileW * o.s) - 1e-9), boxes = Math.ceil(need / v.box - 1e-9);
      var floorCost = boxes * v.box * v.floorPrice, skirt = run * k, skirtCost = skirt * v.skirtPrice;
      var total = paintCost + paperCost + floorCost + skirtCost;
      var wallKpi = paper ? { k: 'kRolls', up: -1, v: rolls, f: 'n0', sub: 'subStrips', subV: strips, subF: 'n0' }
        : { k: 'kPaint', up: -1, v: litres, f: 'num1:' + vol, sub: 'subCans', subV: cans, subF: 'n0' };
      return {
        kpis: [
          { k: 'kWall', up: 0, v: wall, f: 'num:' + sq, sub: 'subFloorA', subV: floor, subF: 'num:' + sq },
          wallKpi,
          { k: 'kBoxes', up: -1, v: boxes, f: 'n0', sub: 'subPieces', subV: pieces, subF: 'n0' },
          { k: 'kCost', up: -1, v: total, f: 'cur', sub: 'subSkirt', subV: skirt, subF: 'num1:' + ln }
        ],
        charts: [
          { type: 'donut', t: 'cCost', f: 'cur', center: total, data: [{ k: 'lPaint', v: paintCost, c: 1 }, { k: 'lPaper', v: paperCost, c: 4 }, { k: 'lFloor', v: floorCost, c: 3 }, { k: 'lSkirt', v: skirtCost, c: 2 }].filter(function (d) { return d.v > 0; }) },
          { type: 'hbars', t: 'cAreas', f: 'num:' + sq, data: [{ k: 'lWallsGross', v: gross, c: 4 }, { k: 'lOpenings', v: open, c: 3 }, { k: 'lWallNet', v: wall, c: 1 }, { k: 'lCeiling', v: ceil, c: 2 }, { k: 'lFloorA', v: floor, c: 3 }].filter(function (d) { return d.v > 0; }) }
        ],
        table: { t: 'tShop', cols: ['lItem', 'lQty', 'lUnitT', 'lCostT'], f: ['key', 'num', 'txt', 'cur'], rows: [
          paintArea > 0 ? ['rPaint', litres, vol, null] : null,
          paintArea > 0 ? ['rCans', cans, '× ' + v.can + ' ' + vol, paintCost] : null,
          paper ? ['rStrips', strips, '', null] : null,
          paper ? ['rRolls', rolls, '', paperCost] : null,
          ['rFloorNeed', need, sq, null],
          ['rPieces', pieces, v.tileL + ' × ' + v.tileW + (us ? ' in' : ' cm'), null],
          ['rBoxes', boxes, '× ' + v.box + ' ' + sq, floorCost],
          ['rSkirt', skirt, ln, skirtCost]].filter(Boolean) }
      };
    }
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = T;
  else (root.CDTools = root.CDTools || {})[T.id] = T;
})(this);
