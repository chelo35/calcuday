/* CalcuDay tool: Debt payoff planner — avalanche (highest rate first) vs snowball (smallest balance first). */
(function (root) {
  'use strict';
  var NAMES = {
    _: ['Credit card', 'Car loan', 'Student loan', 'Personal loan', ''],
    de: ['Kreditkarte', 'Autokredit', 'Dispo', 'Ratenkredit', ''],
    fr: ['Carte de crédit', 'Crédit auto', 'Prêt étudiant', 'Crédit conso', ''],
    es: ['Tarjeta de crédito', 'Préstamo coche', 'Préstamo estudios', 'Préstamo personal', ''],
    pt: ['Cartão de crédito', 'Financiamento do carro', 'Cheque especial', 'Empréstimo pessoal', ''],
    tr: ['Kredi kartı', 'Taşıt kredisi', 'İhtiyaç kredisi', 'KMH', '']
  };
  var D = {
    b: { _: [6500, 14000, 22000, 4000, 0], de: [3500, 15000, 2500, 8000, 0], fr: [2500, 12000, 9000, 6000, 0], es: [3000, 12000, 8000, 6000, 0], pt: [8000, 35000, 3000, 15000, 0], tr: [60000, 300000, 150000, 20000, 0] },
    r: { _: [24.99, 7.5, 5.5, 12, 0], de: [16.5, 6.9, 11.5, 7.9, 0], fr: [19.5, 5.9, 2.5, 7.5, 0], es: [22, 7.5, 5, 8.5, 0], pt: [13, 1.7, 7.5, 3.9, 0], tr: [3.75, 3.2, 4, 4.25, 0] },
    m: { _: [195, 350, 240, 130, 0], de: [105, 300, 75, 250, 0], fr: [90, 260, 120, 190, 0], es: [90, 250, 150, 180, 0], pt: [800, 1100, 300, 900, 0], tr: [12000, 14000, 9500, 2000, 0] }
  };
  var inputs = [];
  for (var i = 1; i <= 5; i++) {
    (function (i) {
      var pick = function (tbl) { var o = {}; Object.keys(tbl).forEach(function (l) { o[l] = tbl[l][i - 1]; }); return o; };
      inputs.push({ id: 'n' + i, type: 'text', def: pick(NAMES) });
      inputs.push({ id: 'b' + i, type: 'number', unit: 'cur', min: 0, max: 1e10, optional: true, def: pick(D.b) });
      inputs.push({ id: 'r' + i, type: 'number', unit: '%', min: 0, max: 200, optional: true, def: pick(D.r) });
      inputs.push({ id: 'm' + i, type: 'number', unit: 'cur', min: 0, max: 1e9, optional: true, def: pick(D.m) });
    })(i);
  }
  inputs.push({ id: 'ratePeriod', type: 'select', options: ['year', 'month'], def: { _: 'year', pt: 'month', tr: 'month' } });
  inputs.push({ id: 'extra', type: 'number', unit: 'cur', min: 0, max: 1e9, def: { _: 300, de: 200, fr: 150, es: 200, pt: 1000, tr: 5000 } });
  inputs.push({ id: 'cur', type: 'select', options: ['USD', 'EUR', 'GBP', 'TRY', 'BRL', 'MXN', 'CHF', 'CAD', 'AUD', 'INR'], def: { _: 'USD', de: 'EUR', fr: 'EUR', es: 'EUR', pt: 'BRL', tr: 'TRY' } });

  function run(debts, budget, method) {
    var d = debts.map(function (x) { return { b: x.b, r: x.r, i: x.i, done: 0 }; });
    var m = 0, interest = 0, series = [d.reduce(function (a, x) { return a + x.b; }, 0)];
    while (d.some(function (x) { return x.b > 0.005; })) {
      if (++m > 600) return null;
      d.forEach(function (x) { if (x.b > 0.005) { var it = x.b * x.r; x.b += it; interest += it; } });
      var left = budget;
      d.forEach(function (x) { if (x.b > 0.005) { var p = Math.min(x.min !== undefined ? x.min : debts[x.i].m, x.b); x.b -= p; left -= p; } });
      var order = d.filter(function (x) { return x.b > 0.005; }).sort(method === 'aval'
        ? function (a, b) { return b.r - a.r || a.i - b.i; }
        : function (a, b) { return a.b - b.b || a.i - b.i; });
      for (var k = 0; k < order.length && left > 0.005; k++) { var p2 = Math.min(left, order[k].b); order[k].b -= p2; left -= p2; }
      d.forEach(function (x) { if (x.b <= 0.005 && !x.done) { x.b = 0; x.done = m; } });
      series.push(d.reduce(function (a, x) { return a + x.b; }, 0));
    }
    return { months: m, interest: interest, done: d.map(function (x) { return x.done; }), series: series };
  }

  var T = {
    id: 'debt-payoff',
    category: 'finance',
    inputs: inputs,
    layout: [1, 2, 3, 4, 5].map(function (i) { return { card: 'debt' + i, rows: [['n' + i], ['b' + i, 'r' + i, 'm' + i]] }; }).concat([['ratePeriod', 'extra'], ['cur']]),
    compute: function (v) {
      var debts = [];
      for (var i = 1; i <= 5; i++) if (v['b' + i] > 0) debts.push({ i: debts.length, name: v['n' + i] || ('#' + i), b: +v['b' + i], r: (v.ratePeriod === 'month' ? v['r' + i] : v['r' + i] / 12) / 100, apr: +v['r' + i], m: +v['m' + i] });
      if (!debts.length) return { error: 'eNoDebt' };
      var budget = debts.reduce(function (a, x) { return a + x.m; }, 0) + (+v.extra || 0);
      var A = run(debts, budget, 'aval'), S = run(debts, budget, 'snow');
      if (!A || !S) return { error: 'eNever' };
      var total = debts.reduce(function (a, x) { return a + x.b; }, 0), saved = S.interest - A.interest;
      var len = Math.max(A.series.length, S.series.length), step = Math.max(1, Math.ceil(len / 60)), xs = [], sa = [], ss = [];
      for (var t = 0; t < len; t += step) { xs.push(t); sa.push(A.series[t] || 0); ss.push(S.series[t] || 0); }
      if (xs[xs.length - 1] !== len - 1) { xs.push(len - 1); sa.push(A.series[len - 1] || 0); ss.push(S.series[len - 1] || 0); }
      return {
        kpis: [
          { k: 'kFree', v: A.months, f: 'dur', tone: 'good', sub: 'subBudget', subV: budget, subF: 'cur' },
          { k: 'kIntA', v: A.interest, f: 'cur', sub: 'subTotalDebt', subV: total, subF: 'cur' },
          { k: 'kIntS', v: S.interest, f: 'cur', sub: 'subSnowFree', subV: S.months, subF: 'dur' },
          { k: 'kSave', up: 1, v: saved, f: 'cur', tone: saved > 0.5 ? 'good' : '', sub: saved > 0.5 ? 'subAvalWins' : 'subSame' }
        ],
        charts: [
          { type: 'line', t: 'cBalance', f: 'cur', xLabel: 'lMonth', wide: true, x: xs,
            series: [{ k: 'lSnow', c: 2, v: ss }, { k: 'lAval', c: 1, v: sa }] },
          { type: 'hbars', t: 'cInterest', f: 'cur', data: [{ k: 'lAval', v: A.interest, c: 1 }, { k: 'lSnow', v: S.interest, c: 2 }] },
          { type: 'donut', t: 'cSplit', center: total + A.interest, data: [{ k: 'lPrincipal', v: total, c: 2 }, { k: 'lInterest', v: A.interest, c: 3 }] }
        ],
        table: { t: 'tOrder', cols: ['lDebt', 'lBalance', 'lRate', 'lAval', 'lSnow'], f: ['txt', 'cur', 'num1', 'dur', 'dur'],
          rows: debts.map(function (x, k) { return [x.name, x.b, x.apr, A.done[k], S.done[k]]; }) }
      };
    }
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = T;
  else (root.CDTools = root.CDTools || {})[T.id] = T;
})(this);
