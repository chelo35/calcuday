/* CalcuDay tool: Appliance electricity use and monthly bill. kWh/month = W × hours/day × quantity × days ÷ 1000. */
(function (root) {
  'use strict';
  var NAMES = {
    _: ['Refrigerator', 'TV', 'Washing machine', 'Air conditioner', 'Laptop', 'LED bulbs'],
    de: ['Kühlschrank', 'Fernseher', 'Waschmaschine', 'Klimagerät', 'Laptop', 'LED-Lampen'],
    fr: ['Réfrigérateur', 'Téléviseur', 'Lave-linge', 'Climatiseur', 'Ordinateur portable', 'Ampoules LED'],
    es: ['Frigorífico', 'Televisor', 'Lavadora', 'Aire acondicionado', 'Portátil', 'Bombillas LED'],
    pt: ['Geladeira', 'TV', 'Máquina de lavar', 'Ar-condicionado', 'Notebook', 'Lâmpadas LED'],
    tr: ['Buzdolabı', 'Televizyon', 'Çamaşır makinesi', 'Klima', 'Dizüstü bilgisayar', 'LED ampuller']
  };
  // average draw (W), hours per day, quantity
  var D = { w: [45, 100, 500, 1000, 60, 9], h: [24, 4, 1, 4, 6, 5], q: [1, 1, 1, 1, 1, 8] };
  var inputs = [];
  for (var i = 1; i <= 6; i++) {
    (function (i) {
      var nm = {}; Object.keys(NAMES).forEach(function (l) { nm[l] = NAMES[l][i - 1]; });
      inputs.push({ id: 'n' + i, type: 'text', def: nm });
      inputs.push({ id: 'w' + i, type: 'number', unit: 'W', min: 0, max: 1e6, optional: true, def: { _: D.w[i - 1] } });
      inputs.push({ id: 'h' + i, type: 'number', unit: 'day', min: 0, max: 24, step: 0.25, optional: true, def: { _: D.h[i - 1] } });
      inputs.push({ id: 'q' + i, type: 'number', min: 0, max: 10000, optional: true, def: { _: D.q[i - 1] } });
    })(i);
  }
  inputs.push({ id: 'price', type: 'number', unit: 'cur', min: 0, max: 1e4, step: 0.01, def: { _: 0.18, de: 0.36, fr: 0.25, es: 0.25, pt: 0.85, tr: 3.2 } });
  inputs.push({ id: 'days', type: 'number', unit: 'dmo', min: 1, max: 31, def: { _: 30 } });
  inputs.push({ id: 'cur', type: 'select', options: ['USD', 'EUR', 'GBP', 'TRY', 'BRL', 'MXN', 'CHF', 'CAD', 'AUD', 'INR'], def: { _: 'USD', de: 'EUR', fr: 'EUR', es: 'EUR', pt: 'BRL', tr: 'TRY' } });

  var T = {
    id: 'appliance-energy',
    category: 'energy',
    inputs: inputs,
    layout: [1, 2, 3, 4, 5, 6].map(function (i) { return { card: 'dev' + i, rows: [['n' + i], ['w' + i, 'h' + i, 'q' + i]] }; }).concat([['price', 'days'], ['cur']]),
    compute: function (v) {
      var list = [];
      for (var i = 1; i <= 6; i++) {
        var kwh = (+v['w' + i] || 0) * (+v['h' + i] || 0) * (+v['q' + i] || 0) * v.days / 1000;
        if (kwh > 0) list.push({ name: v['n' + i] || ('#' + i), w: +v['w' + i], h: +v['h' + i], q: +v['q' + i], kwh: kwh, cost: kwh * v.price });
      }
      if (!list.length) return { error: 'eNone' };
      var tot = list.reduce(function (a, x) { return a + x.kwh; }, 0), sorted = list.slice().sort(function (a, b) { return b.kwh - a.kwh; }), top = sorted[0];
      var peak = list.reduce(function (a, x) { return a + x.w * x.q; }, 0);
      return {
        kpis: [
          { k: 'kMonth', up: -1, v: tot * v.price, f: 'cur', sub: 'subYear', subV: tot * v.price * 12, subF: 'cur' },
          { k: 'kKwh', up: -1, v: tot, f: 'n0:kWh', sub: 'subDay', subV: tot / v.days, subF: 'num1:kWh' },
          { k: 'kTop', up: 0, v: top.name, f: 'txt', sub: 'subTopShare', subV: top.kwh / tot * 100, subF: 'pct' },
          { k: 'kPeak', up: -1, v: peak, f: 'n0:W', sub: 'subPeak' }
        ],
        charts: [
          { type: 'hbars', t: 'cCost', f: 'cur', data: sorted.map(function (x, k) { return { k: x.name, v: x.cost, c: k === 0 ? 3 : 1 }; }) },
          { type: 'donut', t: 'cShare', f: 'n0:kWh', cf: 'n0:kWh', cl: 'lPerMonth', center: tot, data: sorted.map(function (x, k) { return { k: x.name, v: x.kwh, c: (k % 4) + 1 }; }) }
        ],
        table: { t: 'tDevices', cols: ['lDevice', 'lWatt', 'lHours', 'lKwhM', 'lCostM', 'lCostY'], f: ['txt', 'n0:W', 'num1', 'num1:kWh', 'cur', 'cur'],
          rows: sorted.map(function (x) { return [x.name, x.w * x.q, x.h, x.kwh, x.cost, x.cost * 12]; }) }
      };
    }
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = T;
  else (root.CDTools = root.CDTools || {})[T.id] = T;
})(this);
