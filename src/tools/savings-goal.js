/* CalcuDay tool: savings goal. Monthly deposit needed to reach a target (optionally in today's money, grown by inflation)
 * from current savings, with an annual return (effective, converted to a monthly rate) and a yearly raise of the deposit.
 * deposit₀ = (goal − savings·(1+i)ⁿ) ÷ Σ (1+g)^⌊(t−1)/12⌋ · (1+i)^(n−t) [· (1+i) if paid at the start of the month]. */
(function (root) {
  'use strict';
  var T = {
    id: 'savings-goal',
    category: 'finance',
    inputs: [
      { id: 'goal', type: 'number', unit: 'cur', min: 1, max: 1e11, def: { _: 50000, de: 30000, fr: 30000, es: 20000, pt: 100000, tr: 1000000 } },
      { id: 'now', type: 'number', unit: 'cur', min: 0, max: 1e11, def: { _: 5000, de: 3000, fr: 3000, es: 2000, pt: 10000, tr: 100000 } },
      { id: 'years', type: 'number', unit: 'yr', min: 0.25, max: 60, step: 0.25, def: { _: 5, de: 5, fr: 5, es: 4, pt: 5, tr: 3 } },
      { id: 'ret', type: 'number', unit: '%', min: -20, max: 100, step: 0.1, def: { _: 4.5, de: 3, fr: 3, es: 2.5, pt: 10.5, tr: 40 } },
      { id: 'real', type: 'select', options: ['nominal', 'today'], def: { _: 'nominal' } },
      { id: 'infl', type: 'number', unit: '%', min: -10, max: 200, step: 0.1, def: { _: 2.7, de: 2.2, fr: 1.8, es: 2.8, pt: 4.5, tr: 30 } },
      { id: 'raise', type: 'number', unit: '%', min: 0, max: 100, step: 0.5, def: { _: 0, tr: 25 } },
      { id: 'when', type: 'select', options: ['end', 'start'], def: { _: 'end' } },
      { id: 'cur', type: 'select', options: ['USD', 'EUR', 'GBP', 'TRY', 'BRL', 'MXN', 'CHF', 'CAD', 'AUD', 'INR'], def: { _: 'USD', de: 'EUR', fr: 'EUR', es: 'EUR', pt: 'BRL', tr: 'TRY' } }
    ],
    layout: [['goal'], ['now'], ['years', 'ret'], { g: 'infl', rows: [['real'], ['infl']] }, { g: 'more', closed: true, rows: [['raise', 'when']] }, ['cur']],
    compute: function (v) {
      var n = Math.max(1, Math.round(v.years * 12)), i = Math.pow(1 + v.ret / 100, 1 / 12) - 1, g = v.raise / 100, st = v.when === 'start' ? 1 + i : 1;
      var G = v.real === 'today' ? v.goal * Math.pow(1 + v.infl / 100, n / 12) : +v.goal;
      var fvNow = v.now * Math.pow(1 + i, n), need = G - fvNow, F = 0, F0 = 0;
      for (var t = 1; t <= n; t++) { var w = Math.pow(1 + g, Math.floor((t - 1) / 12)); F += w * Math.pow(1 + i, n - t) * st; F0 += w; }
      var m0 = need > 0 ? need / F : 0, plain = need > 0 ? Math.max(0, G - v.now) / F0 : 0;
      /* simulate */
      var bal = +v.now, dep = 0, x = ['0'], sB = [bal], sD = [bal], rows = [], reach = null;
      for (t = 1; t <= n; t++) {
        var d = m0 * Math.pow(1 + g, Math.floor((t - 1) / 12));
        if (st > 1) bal += d; bal *= 1 + i; if (st === 1) bal += d; dep += d;
        if (reach == null && bal >= G - 0.01) reach = t;
        if (t % 12 === 0 || t === n) { x.push(t % 12 ? (t / 12).toFixed(1) : String(t / 12)); sB.push(bal); sD.push(v.now + dep); rows.push([x[x.length - 1], d, v.now + dep, bal]); }
      }
      if (need <= 0) { /* already enough: when is the goal reached with no deposits? */
        reach = v.ret > 0 && v.now > 0 ? Math.ceil(Math.log(G / v.now) / Math.log(1 + i)) : 0;
      }
      var interest = bal - v.now - dep;
      return {
        kpis: [
          { k: 'kMonthly', up: 0, v: m0, f: 'cur', tone: 'good', sub: g > 0 ? 'subRising' : 'subWeekly', subV: g > 0 ? m0 * Math.pow(1 + g, Math.floor((n - 1) / 12)) : m0 * 12 / 52, subF: 'cur' },
          { k: 'kGoal', up: 0, v: G, f: 'cur', sub: v.real === 'today' ? 'subInfl' : 'subNominal', subV: v.goal, subF: 'cur' },
          { k: 'kInterest', up: 0, v: Math.max(0, interest), f: 'cur', sub: 'subShare', subV: bal > 0 ? Math.max(0, interest) / bal * 100 : 0, subF: 'pct' },
          { k: 'kPlain', up: 0, v: plain, f: 'cur', sub: need > 0 ? 'subPlain' : 'subReached', subV: reach, subF: 'dur' }
        ],
        charts: [
          { type: 'line', t: 'cGrowth', f: 'cur', x: x, xLabel: 'lYear', series: [{ k: 'lDeposits', v: sD, c: 2 }, { k: 'lBalance', v: sB, c: 4 }] },
          { type: 'donut', t: 'cMix', f: 'cur', cf: 'curShort', center: bal, data: [{ k: 'lStart', v: +v.now, c: 3 }, { k: 'lDeposits', v: dep, c: 2 }, { k: 'lInterest', v: Math.max(0, interest), c: 4 }] }
        ],
        table: { t: 'tYear', cols: ['lYear', 'lDeposit', 'lPaidIn', 'lBalance'], f: ['txt', 'cur', 'cur', 'cur'], rows: rows },
        note: need <= 0 ? { k: 'nDone' } : null
      };
    }
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = T;
  else (root.CDTools = root.CDTools || {})[T.id] = T;
})(this);
