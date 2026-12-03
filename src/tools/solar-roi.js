/* CalcuDay tool: Rooftop solar ROI — yearly production with degradation, self-use vs export value,
 * rising tariffs, upkeep → payback year, 25-year net gain, IRR and a cumulative cash-flow curve. */
(function (root) {
  'use strict';
  function irr(cf) {
    var npv = function (r) { return cf.reduce(function (a, c, i) { return a + c / Math.pow(1 + r, i); }, 0); };
    var lo = -0.99, hi = 10;
    if (npv(lo) * npv(hi) > 0) return null;
    for (var k = 0; k < 200; k++) { var mid = (lo + hi) / 2; if (npv(lo) * npv(mid) <= 0) hi = mid; else lo = mid; }
    return (lo + hi) / 2;
  }
  var T = {
    id: 'solar-roi',
    category: 'energy',
    inputs: [
      { id: 'size', type: 'number', unit: 'kWp', min: 0.1, max: 1000, step: 0.1, def: { _: 6, de: 8, es: 5, pt: 5 } },
      { id: 'cost', type: 'number', unit: 'cur', min: 0, max: 1e9, step: 100, def: { _: 16800, de: 12000, fr: 12000, es: 7800, pt: 21000, tr: 220000 } },
      { id: 'incentive', type: 'number', unit: '%', min: 0, max: 100, def: { _: 0 } },
      { id: 'yield', type: 'number', unit: 'kWh/kWp', min: 100, max: 3000, step: 10, def: { _: 1350, de: 950, fr: 1150, es: 1550, pt: 1450, tr: 1450 } },
      { id: 'selfUse', type: 'number', unit: '%', min: 0, max: 100, def: { _: 50, de: 35, fr: 40, pt: 70, tr: 60 } },
      { id: 'price', type: 'number', unit: 'cur', min: 0, max: 1e4, step: 0.01, def: { _: 0.18, de: 0.36, fr: 0.25, es: 0.25, pt: 0.85, tr: 3.2 } },
      { id: 'export', type: 'number', unit: 'cur', min: 0, max: 1e4, step: 0.01, def: { _: 0.06, de: 0.078, fr: 0.04, es: 0.06, pt: 0.55, tr: 2 } },
      { id: 'growth', type: 'number', unit: '%', min: -20, max: 200, step: 0.5, def: { _: 3, de: 2, es: 2, pt: 4, tr: 5 } },
      { id: 'degr', type: 'number', unit: '%', min: 0, max: 5, step: 0.1, def: { _: 0.5 } },
      { id: 'om', type: 'number', unit: 'cur', min: 0, max: 1e7, step: 10, def: { _: 150, es: 100, pt: 400, tr: 3000 } },
      { id: 'years', type: 'number', unit: 'yr', min: 1, max: 40, def: { _: 25 } },
      { id: 'cur', type: 'select', options: ['USD', 'EUR', 'GBP', 'TRY', 'BRL', 'MXN', 'CHF', 'CAD', 'AUD', 'INR'], def: { _: 'USD', de: 'EUR', fr: 'EUR', es: 'EUR', pt: 'BRL', tr: 'TRY' } }
    ],
    layout: [['size', 'cost'], ['yield', 'incentive'], ['price', 'export'], ['selfUse', 'growth'],
      { g: 'extra', rows: [['degr', 'om'], ['years']] }, ['cur']],
    compute: function (v) {
      var n = Math.round(v.years), net = v.cost * (1 - v.incentive / 100);
      if (!(v.size > 0) || !(n > 0)) return { error: 'invalid' };
      var cash = -net, curve = [cash], cf = [-net], rows = [], pay = null, totProd = 0, selfKwh = 0, expKwh = 0;
      for (var y = 1; y <= n; y++) {
        var prod = v.size * v.yield * Math.pow(1 - v.degr / 100, y - 1), f = Math.pow(1 + v.growth / 100, y - 1);
        var s = prod * v.selfUse / 100, e = prod - s, gain = s * v.price * f + e * v.export * f - v.om * f;
        var before = cash; cash += gain; curve.push(cash); cf.push(gain);
        totProd += prod; selfKwh += s; expKwh += e;
        if (pay === null && cash >= 0) pay = (y - 1 + (gain > 0 ? -before / gain : 0)) * 12;
        rows.push([y, prod, gain, cash]);
      }
      var r = irr(cf), first = rows[0];
      return {
        kpis: [
          pay !== null ? { k: 'kPayback', up: -1, v: pay, f: 'dur', tone: 'good', sub: 'subNet', subV: net, subF: 'cur' } : { k: 'kPayback', up: 0, v: 'never', f: 'key', sub: 'subNet', subV: net, subF: 'cur' },
          { k: 'kGain', up: 1, v: cash, f: 'cur', tone: cash > 0 ? 'good' : '', sub: 'subYears', subV: n, subF: 'int' },
          { k: 'kIrr', up: 1, v: r !== null ? r * 100 : 'na', f: r !== null ? 'pct' : 'key', sub: 'subRoi', subV: net > 0 ? cash / net * 100 : 0, subF: 'pct' },
          { k: 'kYear1', up: 1, v: first[1], f: 'n0:kWh', sub: 'subSave1', subV: first[2], subF: 'cur' }
        ],
        charts: [
          { type: 'line', t: 'cCash', f: 'cur', xLabel: 'lYear', wide: true, x: curve.map(function (_, i) { return i; }), series: [{ k: 'lCash', c: 1, v: curve }] },
          { type: 'donut', t: 'cUse', f: 'n0:kWh', cf: 'cmp', cl: 'lTotalKwh', center: totProd, data: [{ k: 'lSelf', v: selfKwh, c: 1 }, { k: 'lExport', v: expKwh, c: 2 }] },
          { type: 'hbars', t: 'cBalance', f: 'cur', data: [{ k: 'lInvest', v: net, c: 3 }, { k: 'lSavings', v: cash + net, c: 1 }] }
        ],
        table: { t: 'tYears', cols: ['lYear', 'lProd', 'lGainY', 'lCashC'], f: ['int', 'n0:kWh', 'cur', 'cur'], rows: rows }
      };
    }
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = T;
  else (root.CDTools = root.CDTools || {})[T.id] = T;
})(this);
