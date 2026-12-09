/* CalcuDay tool: early loan repayment. Annuity loan, a lump sum paid now either shortens the term (same payment) or lowers
 * the payment (same end date). Penalty = % of the prepaid amount, N months of interest on it, or the lower of the two
 * (French IRA rule). The invest-instead comparison spends the same cash today: prepay → monthly savings are invested;
 * invest → lump sum + fee invested. Both valued at the original end date at the investment return. */
(function (root) {
  'use strict';
  var P = {
    us: { rule: 'none', feePct: 0, feeMon: 0 },
    de: { rule: 'pct', feePct: 1, feeMon: 0 },
    fr: { rule: 'min', feePct: 3, feeMon: 6 },
    es: { rule: 'pct', feePct: 0.25, feeMon: 0 },
    br: { rule: 'none', feePct: 0, feeMon: 0 },
    tr: { rule: 'pct', feePct: 2, feeMon: 0 }
  };
  var by = function (k) { return { _: P.us[k], de: P.de[k], fr: P.fr[k], es: P.es[k], pt: P.br[k], tr: P.tr[k] }; };
  function pmt(B, r, n) { return r ? B * r / (1 - Math.pow(1 + r, -n)) : B / n; }
  function run(B, r, pay, n) { /* monthly schedule until paid or n months */
    var bal = [], int = [], b = B;
    for (var t = 0; t < n && b > 0.005; t++) { var i = b * r, p = Math.min(pay, b + i); int.push(i); b = b + i - p; bal.push(b); }
    return { bal: bal, int: int };
  }
  var sum = function (a) { return a.reduce(function (s, x) { return s + x; }, 0); };
  var T = {
    id: 'loan-prepayment',
    category: 'finance',
    presets: P,
    inputs: [
      { id: 'bal', type: 'number', unit: 'cur', min: 1, max: 1e10, def: { _: 200000, de: 150000, fr: 180000, es: 120000, pt: 250000, tr: 1500000 } },
      { id: 'rate', type: 'number', unit: '%', min: 0, max: 100, step: 0.05, def: { _: 6.5, de: 3.8, fr: 3.6, es: 3.2, pt: 11.5, tr: 33 } },
      { id: 'months', type: 'number', unit: 'mons', min: 1, max: 600, step: 1, def: { _: 240, de: 180, fr: 200, es: 240, pt: 300, tr: 96 } },
      { id: 'extra', type: 'number', unit: 'cur', min: 0, max: 1e10, def: { _: 20000, de: 15000, fr: 20000, es: 15000, pt: 30000, tr: 300000 } },
      { id: 'mode', type: 'select', options: ['term', 'payment'], def: { _: 'term' } },
      { id: 'preset', type: 'select', options: ['us', 'de', 'fr', 'es', 'br', 'tr', 'custom'], def: { _: 'us', de: 'de', fr: 'fr', es: 'es', pt: 'br', tr: 'tr' } },
      { id: 'rule', type: 'select', options: ['none', 'pct', 'months', 'min'], def: by('rule') },
      { id: 'feePct', type: 'number', unit: '%', min: 0, max: 20, step: 0.1, def: by('feePct') },
      { id: 'feeMon', type: 'number', unit: 'mons', min: 0, max: 36, step: 1, def: by('feeMon') },
      { id: 'feeFix', type: 'number', unit: 'cur', min: 0, max: 1e8, def: { _: 0 } },
      { id: 'alt', type: 'number', unit: '%', min: 0, max: 100, step: 0.1, def: { _: 5, de: 4, fr: 3, es: 3, pt: 10, tr: 35 } },
      { id: 'cur', type: 'select', options: ['USD', 'EUR', 'GBP', 'TRY', 'BRL', 'MXN', 'CHF', 'CAD', 'AUD', 'INR'], def: { _: 'USD', de: 'EUR', fr: 'EUR', es: 'EUR', pt: 'BRL', tr: 'TRY' } }
    ],
    layout: [['bal'], ['rate', 'months'], ['extra', 'mode'], { g: 'fee', rows: [['preset'], ['rule'], ['feePct', 'feeMon'], ['feeFix']] }, { g: 'alt', closed: true, rows: [['alt']] }, ['cur']],
    compute: function (v) {
      var r = v.rate / 1200, n = Math.round(v.months), B = +v.bal, X = Math.min(+v.extra, B);
      if (!(B > 0) || !(n > 0)) return { error: 'invalid' };
      var P0 = pmt(B, r, n), a = run(B, r, P0, n), I0 = sum(a.int);
      var B1 = B - X, P1 = v.mode === 'payment' && B1 > 0 ? pmt(B1, r, n) : P0, b = B1 > 0 ? run(B1, r, P1, n) : { bal: [], int: [] }, I1 = sum(b.int);
      var fPct = X * v.feePct / 100, fMon = X * r * v.feeMon;
      var fee = (v.rule === 'pct' ? fPct : v.rule === 'months' ? fMon : v.rule === 'min' ? Math.min(fPct, fMon) : 0) + v.feeFix;
      var saved = I0 - I1, netS = saved - fee, n1 = b.bal.length;
      /* break-even: first month where cumulative interest saved ≥ fee */
      var be = null, cA = 0, cB = 0;
      for (var t = 0; t < n; t++) { cA += a.int[t] || 0; cB += b.int[t] || 0; if (cA - cB >= fee) { be = t + 1; break; } }
      /* prepay vs invest, valued at month n */
      var q = Math.pow(1 + v.alt / 100, 1 / 12) - 1, fvA = 0;
      for (t = 0; t < n; t++) { var payA = t < a.bal.length ? Math.min(P0, (t ? a.bal[t - 1] : B) * (1 + r)) : 0, payB = t < n1 ? Math.min(P1, (t ? b.bal[t - 1] : B1) * (1 + r)) : 0; fvA += (payA - payB) * Math.pow(1 + q, n - t - 1); }
      var fvB = (X + fee) * Math.pow(1 + q, n), better = fvA >= fvB ? 'oPrepay' : 'oInvest';
      var yrs = Math.ceil(n / 12), x = [], s0 = [], s1 = [], rows = [], cumS = 0;
      x.push('0'); s0.push(B); s1.push(B1);
      for (var y = 1; y <= yrs; y++) {
        var e = Math.min(y * 12, n) - 1, ia = 0, ib = 0;
        for (t = (y - 1) * 12; t <= e; t++) { ia += a.int[t] || 0; ib += b.int[t] || 0; }
        cumS += ia - ib;
        var ba = a.bal[e] != null ? a.bal[e] : 0, bb = b.bal[e] != null ? b.bal[e] : 0;
        x.push(String(y)); s0.push(Math.max(0, ba)); s1.push(Math.max(0, bb));
        rows.push([String(y), Math.max(0, ba), Math.max(0, bb), cumS]);
      }
      return {
        kpis: [
          { k: 'kSaved', up: 0, v: saved, f: 'cur', tone: netS > 0 ? 'good' : 'bad', sub: 'subNet', subV: netS, subF: 'cur' },
          { k: 'kFee', up: 0, v: fee, f: 'cur', sub: fee <= 0 ? 'subNoFee' : be ? 'subBreak' : 'subNever', subV: be, subF: 'dur' },
          v.mode === 'payment'
            ? { k: 'kNewPay', up: 0, v: P1, f: 'cur', sub: 'subWas', subV: P0, subF: 'cur' }
            : { k: 'kNewTerm', up: 0, v: n1, f: 'dur', sub: 'subSooner', subV: n - n1, subF: 'dur' },
          { k: 'kBetter', up: 0, v: better, f: 'key', tone: better === 'oPrepay' ? 'good' : '', sub: 'subBy', subV: Math.abs(fvA - fvB), subF: 'cur' }
        ],
        charts: [
          { type: 'line', t: 'cBal', f: 'cur', x: x, xLabel: 'lYear', series: [{ k: 'lWithout', v: s0, c: 1 }, { k: 'lWith', v: s1, c: 4 }] },
          { type: 'hbars', t: 'cCost', f: 'cur', data: [{ k: 'lIntWithout', v: I0, c: 1 }, { k: 'lIntWith', v: I1, c: 4 }, { k: 'lFee', v: fee, c: 3 }] },
          { type: 'hbars', t: 'cFv', f: 'cur', data: [{ k: 'oPrepay', v: fvA, c: 4 }, { k: 'oInvest', v: fvB, c: 2 }] }
        ],
        table: { t: 'tYear', cols: ['lYear', 'lWithout', 'lWith', 'lCumSaved'], f: ['txt', 'cur', 'cur', 'cur'], rows: rows },
        note: X >= B ? { k: 'nFull' } : null
      };
    }
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = T;
  else (root.CDTools = root.CDTools || {})[T.id] = T;
})(this);
