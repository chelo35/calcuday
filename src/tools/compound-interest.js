/* CalcuDay tool: Compound interest & retirement savings (growing contributions, inflation-adjusted). */
(function (root) {
  'use strict';
  var T = {
    id: 'compound-interest',
    category: 'finance',
    inputs: [
      { id: 'initial', type: 'number', unit: 'cur', min: 0, max: 1e10, step: 100, def: { _: 10000, fr: 5000, es: 5000, tr: 100000 } },
      { id: 'monthly', type: 'number', unit: 'cur', min: 0, max: 1e9, step: 50, def: { _: 500, de: 300, fr: 300, es: 250, pt: 1000, tr: 10000 } },
      { id: 'rate', type: 'number', unit: '%', min: -50, max: 200, step: 0.1, def: { _: 7, de: 6, fr: 5, es: 6, pt: 10, tr: 35 } },
      { id: 'years', type: 'number', unit: 'yr', min: 1, max: 80, step: 1, def: { _: 30, fr: 25, tr: 10 } },
      { id: 'increase', type: 'number', unit: '%', min: 0, max: 100, step: 0.5, def: { _: 2, pt: 4, tr: 30 } },
      { id: 'freq', type: 'select', options: ['month', 'year'], def: { _: 'month' } },
      { id: 'inflation', type: 'number', unit: '%', min: -10, max: 200, step: 0.1, def: { _: 2.5, de: 2, fr: 2, es: 2.5, pt: 4.5, tr: 30 } },
      { id: 'cur', type: 'select', options: ['USD', 'EUR', 'GBP', 'TRY', 'BRL', 'MXN', 'CHF', 'CAD', 'AUD', 'INR'], def: { _: 'USD', de: 'EUR', fr: 'EUR', es: 'EUR', pt: 'BRL', tr: 'TRY' } }
    ],
    layout: [['initial', 'monthly'], ['rate', 'years'], ['increase', 'freq'], ['inflation', 'cur']],
    compute: function (v) {
      var n = Math.round(v.years), r = v.rate / 100;
      if (!(n > 0)) return { error: 'invalid' };
      var bal = +v.initial, contrib = +v.initial, rows = [], rm = Math.pow(1 + r, 1 / 12) - 1;
      if (v.freq === 'month') rm = r / 12;
      for (var y = 1; y <= n; y++) {
        var c = v.monthly * Math.pow(1 + v.increase / 100, y - 1), start = bal;
        for (var m = 0; m < 12; m++) { if (v.freq === 'month') bal *= 1 + rm; bal += c; contrib += c; }
        if (v.freq === 'year') bal += start * r;
        rows.push({ y: y, c: contrib, b: bal, i: bal - contrib, real: bal / Math.pow(1 + v.inflation / 100, y) });
      }
      var last = rows[n - 1], earned = last.b - contrib;
      return {
        kpis: [
          { k: 'kFinal', up: 1, v: last.b, f: 'cur', sub: 'subAfter', subV: n * 12, subF: 'dur' },
          { k: 'kContrib', up: 0, v: contrib, f: 'cur', sub: 'subMonthlyNow', subV: v.monthly * Math.pow(1 + v.increase / 100, n - 1), subF: 'cur' },
          { k: 'kEarned', up: 1, v: earned, f: 'cur', tone: earned > 0 ? 'good' : '', sub: 'subShare', subV: last.b ? earned / last.b * 100 : 0, subF: 'pct' },
          { k: 'kReal', up: 1, v: last.real, f: 'cur', sub: 'subIncome', subV: last.real * 0.04 / 12, subF: 'cur' }
        ],
        charts: [
          { type: 'donut', t: 'cSplit', center: last.b, data: [{ k: 'lContrib', v: contrib, c: 2 }, { k: 'lEarned', v: Math.max(0, earned), c: 1 }] },
          { type: 'hbars', t: 'cReal', f: 'cur', data: [{ k: 'lNominal', v: last.b, c: 1 }, { k: 'lRealV', v: last.real, c: 3 }] },
          { type: 'line', t: 'cGrowth', f: 'cur', xLabel: 'lYear', wide: true, x: rows.map(function (r) { return r.y; }),
            series: [{ k: 'lContrib', c: 2, v: rows.map(function (r) { return r.c; }) }, { k: 'lBalance', c: 1, v: rows.map(function (r) { return r.b; }) }] }
        ],
        table: { t: 'tYears', cols: ['lYear', 'lContrib', 'lEarned', 'lBalance', 'lRealV'], f: ['int', 'cur', 'cur', 'cur', 'cur'],
          rows: rows.map(function (r) { return [r.y, r.c, r.i, r.b, r.real]; }) }
      };
    }
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = T;
  else (root.CDTools = root.CDTools || {})[T.id] = T;
})(this);
