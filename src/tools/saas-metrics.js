/* CalcuDay tool: SaaS churn, LTV, CAC payback, MRR projection and ARR-multiple valuation.
 * Month step: customers' = customers × (1 − churn) + new; ARPA grows by net expansion each month. */
(function (root) {
  'use strict';
  function project(v, churn, n) {
    var c = +v.customers, arpa = +v.arpa, rows = [{ m: 0, c: c, mrr: c * arpa, lost: 0 }];
    for (var m = 1; m <= n; m++) {
      var lost = c * churn;
      c = c - lost + v.newPerMonth; arpa *= 1 + v.expansion / 100;
      rows.push({ m: m, c: c, mrr: c * arpa, lost: lost });
    }
    return rows;
  }
  var T = {
    id: 'saas-metrics',
    category: 'ai',
    inputs: [
      { id: 'customers', type: 'number', min: 0, max: 1e9, def: { _: 400 } },
      { id: 'arpa', type: 'number', unit: 'cur', min: 0.01, max: 1e9, def: { _: 60, tr: 1500, pt: 150 } },
      { id: 'churn', type: 'number', unit: '%', min: 0.1, max: 100, step: 0.1, def: { _: 3 } },
      { id: 'newPerMonth', type: 'number', min: 0, max: 1e8, def: { _: 40 } },
      { id: 'expansion', type: 'number', unit: '%', min: -20, max: 50, step: 0.1, def: { _: 1 } },
      { id: 'margin', type: 'number', unit: '%', min: 1, max: 100, def: { _: 80 } },
      { id: 'cac', type: 'number', unit: 'cur', min: 0, max: 1e9, def: { _: 450, tr: 9000, pt: 1000 } },
      { id: 'multiple', type: 'number', unit: '×', min: 0, max: 100, step: 0.5, def: { _: 5 } },
      { id: 'months', type: 'number', unit: 'mons', min: 1, max: 120, def: { _: 24 } },
      { id: 'cur', type: 'select', options: ['USD', 'EUR', 'GBP', 'TRY', 'BRL', 'MXN', 'CHF', 'CAD', 'AUD', 'INR'], def: { _: 'USD', de: 'EUR', fr: 'EUR', es: 'EUR', pt: 'BRL', tr: 'TRY' } }
    ],
    layout: [['customers', 'arpa'], ['churn', 'newPerMonth'], ['expansion', 'margin'], ['cac', 'multiple'], ['months', 'cur']],
    compute: function (v) {
      var ch = v.churn / 100, n = Math.round(v.months);
      if (!(ch > 0) || !(n > 0)) return { error: 'invalid' };
      var rows = project(v, ch, n), half = project(v, ch / 2, n), end = rows[n];
      var gm = v.arpa * v.margin / 100, ltv = gm / ch, payback = gm > 0 ? v.cac / gm : Infinity;
      var nrr = (Math.pow((1 - ch) * (1 + v.expansion / 100), 12)) * 100, arr = end.mrr * 12;
      var stay = Math.pow(1 - ch, 12) * 100;
      var step = Math.max(1, Math.ceil(n / 36)), tbl = rows.filter(function (r) { return r.m > 0 && (r.m % step === 0 || r.m === n); });
      return {
        kpis: [
          { k: 'kArr', up: 1, v: rows[0].mrr * 12, f: 'cur', sub: 'subMrr', subV: rows[0].mrr, subF: 'cur' },
          { k: 'kLtv', up: 1, v: ltv, f: 'cur', tone: v.cac > 0 && ltv / v.cac >= 3 ? 'good' : '', sub: 'subRatio', subV: v.cac > 0 ? ltv / v.cac : 0, subF: 'x' },
          isFinite(payback) ? { k: 'kPayback', up: -1, v: payback, f: 'dur', sub: 'subNrr', subV: nrr, subF: 'pct' } : { k: 'kPayback', up: 0, v: 'never', f: 'key', sub: 'subNrr', subV: nrr, subF: 'pct' },
          { k: 'kValue', up: 1, v: arr * v.multiple, f: 'cur', sub: 'subArrEnd', subV: arr, subF: 'cur' }
        ],
        charts: [
          { type: 'line', t: 'cMrr', f: 'cur', xLabel: 'lMonth', wide: true, x: rows.map(function (r) { return r.m; }),
            series: [{ k: 'lHalf', c: 2, v: half.map(function (r) { return r.mrr; }) }, { k: 'lMrr', c: 1, v: rows.map(function (r) { return r.mrr; }) }] },
          { type: 'hbars', t: 'cUnit', f: 'cur', data: [{ k: 'lLtv', v: ltv, c: 1 }, { k: 'lCac', v: v.cac, c: 3 }] },
          { type: 'donut', t: 'cCohort', f: 'n0', cf: 'n0', cl: 'lCohortC', center: 100, data: [{ k: 'lStay', v: stay, c: 1 }, { k: 'lGone', v: 100 - stay, c: 3 }] }
        ],
        table: { t: 'tMonths', cols: ['lMonth', 'lCustomers', 'lLost', 'lMrrC', 'lArr'], f: ['int', 'n0', 'n0', 'cur', 'cur'],
          rows: tbl.map(function (r) { return [r.m, r.c, r.lost, r.mrr, r.mrr * 12]; }) }
      };
    }
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = T;
  else (root.CDTools = root.CDTools || {})[T.id] = T;
})(this);
