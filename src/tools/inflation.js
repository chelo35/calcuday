/* CalcuDay tool: Inflation & purchasing power erosion, with real return on savings. */
(function (root) {
  'use strict';
  var T = {
    id: 'inflation',
    category: 'finance',
    inputs: [
      { id: 'amount', type: 'number', unit: 'cur', min: 0.01, max: 1e12, def: { _: 1000, tr: 10000 } },
      { id: 'rate', type: 'number', unit: '%', min: -20, max: 500, step: 0.1, def: { _: 3, de: 2.5, fr: 2, es: 2.8, pt: 4.5, tr: 30 } },
      { id: 'years', type: 'number', unit: 'yr', min: 1, max: 100, def: { _: 10 } },
      { id: 'savings', type: 'number', unit: '%', min: -50, max: 500, step: 0.1, def: { _: 4, de: 2.5, fr: 2, es: 2, pt: 11, tr: 40 } },
      { id: 'cur', type: 'select', options: ['USD', 'EUR', 'GBP', 'TRY', 'BRL', 'MXN', 'CHF', 'CAD', 'AUD', 'INR'], def: { _: 'USD', de: 'EUR', fr: 'EUR', es: 'EUR', pt: 'BRL', tr: 'TRY' } }
    ],
    layout: [['amount'], ['rate', 'years'], ['savings', 'cur']],
    compute: function (v) {
      var A = +v.amount, i = v.rate / 100, s = v.savings / 100, n = Math.round(v.years);
      if (!(A > 0) || !(n > 0) || i <= -1 || s <= -1) return { error: 'invalid' };
      var rows = [];
      for (var y = 0; y <= n; y++) {
        var f = Math.pow(1 + i, y), sv = A * Math.pow(1 + s, y);
        rows.push({ y: y, price: A * f, power: A / f, sav: sv, real: sv / f });
      }
      var last = rows[n], lost = (1 - last.power / A) * 100, realR = ((1 + s) / (1 + i) - 1) * 100;
      var half = i > 0 ? Math.log(2) / Math.log(1 + i) * 12 : null;
      return {
        kpis: [
          { k: 'kFuture', up: -1, v: last.price, f: 'cur', sub: 'subFuture', subV: n * 12, subF: 'dur' },
          { k: 'kPower', up: 1, v: last.power, f: 'cur', tone: lost > 0 ? '' : 'good', sub: 'subLost', subV: lost, subF: 'pct' },
          { k: 'kReal', up: 1, v: realR, f: 'pct', tone: realR >= 0 ? 'good' : '', sub: 'subRealVal', subV: last.real, subF: 'cur' },
          half ? { k: 'kHalf', up: 1, v: half, f: 'dur', sub: 'subHalf' } : { k: 'kHalf', up: 1, v: 'never', f: 'key', sub: 'subNoInfl' }
        ],
        charts: [
          { type: 'line', t: 'cPower', f: 'cur', xLabel: 'lYear', wide: true, x: rows.map(function (r) { return r.y; }),
            series: [{ k: 'lCash', c: 3, v: rows.map(function (r) { return r.power; }) }, { k: 'lSaved', c: 1, v: rows.map(function (r) { return r.real; }) }] },
          { type: 'donut', t: 'cLost', center: A, data: [{ k: 'lLeft', v: Math.min(A, last.power), c: 1 }, { k: 'lGone', v: Math.max(0, A - last.power), c: 3 }] },
          { type: 'hbars', t: 'cPrice', f: 'cur', data: [{ k: 'lToday', v: A, c: 2 }, { k: 'lLater', v: last.price, c: 3 }] }
        ],
        table: { t: 'tYears', cols: ['lYear', 'lPrice', 'lCash', 'lSavNom', 'lSaved'], f: ['int', 'cur', 'cur', 'cur', 'cur'],
          rows: rows.slice(1).map(function (r) { return [r.y, r.price, r.power, r.sav, r.real]; }) }
      };
    }
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = T;
  else (root.CDTools = root.CDTools || {})[T.id] = T;
})(this);
