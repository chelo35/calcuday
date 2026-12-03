/* CalcuDay tool: Mortgage & early-payment simulator.
 * UMD: loaded by the build (Node) for input definitions and by the browser for compute().
 * compute() returns language-neutral keys; the runner in ux.js translates them. */
(function (root) {
  'use strict';

  function simulate(L, r, n, method, extra, lump, lumpMonth, mode) {
    var bal = L, m = 0, totalInterest = 0, totalPaid = 0;
    var pay = r === 0 ? L / n : L * r / (1 - Math.pow(1 + r, -n));
    var princPart = L / n;
    var firstPayment = method === 'linear' ? princPart + L * r : pay;
    var lastPayment = firstPayment;
    var years = [], yI = 0, yP = 0;
    while (bal > 0.005 && m < 1200) {
      m++;
      var interest = bal * r;
      var principal = method === 'linear' ? Math.min(princPart, bal) : Math.min(pay - interest, bal);
      var x = extra + (m === lumpMonth ? lump : 0);
      x = Math.min(x, bal - principal);
      var scheduled = principal + interest;
      bal -= principal + x;
      totalInterest += interest; totalPaid += scheduled + x;
      yI += interest; yP += principal + x;
      lastPayment = scheduled;
      if (x > 0 && mode === 'payment' && bal > 0.005) {
        var left = Math.max(1, n - m);
        if (method === 'linear') princPart = bal / left;
        else pay = r === 0 ? bal / left : bal * r / (1 - Math.pow(1 + r, -left));
      }
      if (m % 12 === 0 || bal <= 0.005) { years.push({ y: Math.ceil(m / 12), i: yI, p: yP, b: Math.max(0, bal) }); yI = 0; yP = 0; }
    }
    return { months: m, interest: totalInterest, paid: totalPaid, first: firstPayment, last: lastPayment, years: years };
  }

  var T = {
    id: 'mortgage',
    category: 'finance',
    voice: true,
    inputs: [
      { id: 'amount', type: 'number', unit: 'cur', min: 1000, max: 1e9, step: 1000, def: { _: 300000, tr: 3000000, pt: 500000 } },
      { id: 'rate', type: 'number', unit: '%', min: 0, max: 60, step: 0.01, def: { _: 6.5, de: 3.6, fr: 3.3, es: 2.9, pt: 11, tr: 2.6 } },
      { id: 'ratePeriod', type: 'select', options: ['year', 'month'], def: { _: 'year', tr: 'month' } },
      { id: 'years', type: 'number', unit: 'yr', min: 1, max: 50, step: 1, def: { _: 30, de: 25, fr: 25, tr: 10 } },
      { id: 'method', type: 'select', options: ['annuity', 'linear'], def: { _: 'annuity' } },
      { id: 'extra', type: 'number', unit: 'cur', min: 0, max: 1e8, step: 50, def: { _: 200, tr: 5000, pt: 1000 }, group: 'early' },
      { id: 'lump', type: 'number', unit: 'cur', min: 0, max: 1e9, step: 1000, def: { _: 0 }, group: 'early' },
      { id: 'lumpMonth', type: 'number', unit: 'mo', min: 1, max: 600, step: 1, def: { _: 12 }, group: 'early' },
      { id: 'mode', type: 'select', options: ['term', 'payment'], def: { _: 'term' }, group: 'early' },
      { id: 'cur', type: 'select', options: ['USD', 'EUR', 'GBP', 'TRY', 'BRL', 'MXN', 'CHF', 'CAD', 'AUD', 'INR'], def: { _: 'USD', de: 'EUR', fr: 'EUR', es: 'EUR', pt: 'BRL', tr: 'TRY' } }
    ],
    layout: [['amount'], ['rate', 'ratePeriod'], ['years', 'method'], { g: 'early', rows: [['extra'], ['lump', 'lumpMonth'], ['mode']] }, ['cur']],
    simulate: simulate,
    compute: function (v) {
      var L = +v.amount, n = Math.round(+v.years * 12);
      if (!(L > 0) || !(n > 0) || !(+v.rate >= 0)) return { error: 'invalid' };
      var r = v.ratePeriod === 'month' ? v.rate / 100 : v.rate / 100 / 12;
      var base = simulate(L, r, n, v.method, 0, 0, 0, 'term');
      var ext = simulate(L, r, n, v.method, +v.extra || 0, +v.lump || 0, +v.lumpMonth || 0, v.mode);
      var saved = base.interest - ext.interest;
      var earlier = base.months - ext.months;
      var lastYear = base.years.length;
      return {
        kpis: [
          { k: 'kPayment', v: ext.first, f: 'cur', sub: v.method === 'linear' ? 'subFirst' : 'subMonthly' },
          { k: 'kInterest', v: ext.interest, f: 'cur', sub: 'subTotalPaid', subV: ext.paid, subF: 'cur' },
          { k: 'kSaved', v: saved, f: 'cur', tone: saved > 0 ? 'good' : '', sub: 'subPct', subV: base.interest ? saved / base.interest * 100 : 0, subF: 'pct' },
          v.mode === 'payment'
            ? { k: 'kLastPayment', v: ext.last, f: 'cur', sub: 'subWas', subV: base.first, subF: 'cur' }
            : { k: 'kPayoff', v: ext.months, f: 'dur', tone: earlier > 0 ? 'good' : '', sub: 'subEarlier', subV: earlier, subF: 'dur' }
        ],
        charts: [
          { type: 'donut', t: 'cSplit', center: ext.paid, centerF: 'cur', data: [{ k: 'lPrincipal', v: L, c: 1 }, { k: 'lInterest', v: ext.interest, c: 3 }] },
          { type: 'hbars', t: 'cCompare', f: 'cur', data: [{ k: 'lWithout', v: base.interest, c: 3 }, { k: 'lWith', v: ext.interest, c: 1 }] },
          { type: 'line', t: 'cBalance', f: 'cur', xLabel: 'lYear', wide: true,
            x: base.years.map(function (y) { return y.y; }),
            series: [
              { k: 'lWithout', c: 3, v: base.years.map(function (y) { return y.b; }) },
              { k: 'lWith', c: 1, v: base.years.map(function (y, i) { return ext.years[i] ? ext.years[i].b : 0; }) }
            ] }
        ],
        table: {
          t: 'tSchedule', cols: ['lYear', 'lInterest', 'lPrincipal', 'lBalance'], f: ['int', 'cur', 'cur', 'cur'],
          rows: ext.years.map(function (y) { return [y.y, y.i, y.p, y.b]; })
        },
        _check: { lastYear: lastYear }
      };
    }
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = T;
  else (root.CDTools = root.CDTools || {})[T.id] = T;
})(this);
