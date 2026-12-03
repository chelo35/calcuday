/* CalcuDay tool: Rent vs buy over N years (net worth comparison, invested difference). */
(function (root) {
  'use strict';
  var T = {
    id: 'rent-vs-buy',
    category: 'finance',
    inputs: [
      { id: 'price', type: 'number', unit: 'cur', min: 1000, max: 1e10, step: 1000, def: { _: 400000, fr: 300000, es: 250000, pt: 600000, tr: 5000000 } },
      { id: 'down', type: 'number', unit: '%', min: 0, max: 100, step: 1, def: { _: 20, fr: 15, tr: 30 } },
      { id: 'rate', type: 'number', unit: '%', min: 0, max: 100, step: 0.01, def: { _: 6.5, de: 3.6, fr: 3.3, es: 2.9, pt: 11, tr: 36 } },
      { id: 'years', type: 'number', unit: 'yr', min: 1, max: 40, step: 1, def: { _: 30, fr: 25, tr: 10 } },
      { id: 'closing', type: 'number', unit: '%', min: 0, max: 30, step: 0.1, def: { _: 3, de: 10, fr: 8, es: 11, pt: 5, tr: 3 } },
      { id: 'ownCost', type: 'number', unit: '%', min: 0, max: 10, step: 0.1, def: { _: 2, de: 1, fr: 1.2, es: 1, pt: 1, tr: 0.5 } },
      { id: 'growth', type: 'number', unit: '%', min: -20, max: 100, step: 0.1, def: { _: 3.5, de: 2.5, fr: 2, es: 3, pt: 5, tr: 32 } },
      { id: 'sellCost', type: 'number', unit: '%', min: 0, max: 20, step: 0.1, def: { _: 6, de: 3, fr: 4, es: 4, pt: 5, tr: 2 } },
      { id: 'rent', type: 'number', unit: 'cur', min: 0, max: 1e9, step: 50, def: { _: 2200, de: 1300, fr: 1000, es: 1000, pt: 3000, tr: 25000 } },
      { id: 'rentGrowth', type: 'number', unit: '%', min: -20, max: 100, step: 0.1, def: { _: 3, de: 2.5, fr: 2, es: 3, pt: 5, tr: 35 } },
      { id: 'invest', type: 'number', unit: '%', min: -20, max: 100, step: 0.1, def: { _: 7, de: 6, fr: 5, es: 6, pt: 11, tr: 35 } },
      { id: 'horizon', type: 'number', unit: 'yr', min: 1, max: 50, step: 1, def: { _: 30, tr: 10 } },
      { id: 'cur', type: 'select', options: ['USD', 'EUR', 'GBP', 'TRY', 'BRL', 'MXN', 'CHF', 'CAD', 'AUD', 'INR'], def: { _: 'USD', de: 'EUR', fr: 'EUR', es: 'EUR', pt: 'BRL', tr: 'TRY' } }
    ],
    layout: [['price', 'down'], ['rate', 'years'], { g: 'own', rows: [['closing', 'ownCost'], ['growth', 'sellCost']] }, { g: 'rent', rows: [['rent', 'rentGrowth'], ['invest']] }, ['horizon', 'cur']],
    compute: function (v) {
      var P = +v.price, H = Math.round(v.horizon * 12), n = Math.round(v.years * 12);
      if (!(P > 0) || !(H > 0) || !(n > 0) || v.down > 100) return { error: 'invalid' };
      var rm = v.rate / 100 / 12, L = P * (1 - v.down / 100), bal = L;
      var pay = L <= 0 ? 0 : rm === 0 ? L / n : L * rm / (1 - Math.pow(1 + rm, -n));
      var ri = Math.pow(1 + v.invest / 100, 1 / 12) - 1, gm = Math.pow(1 + v.growth / 100, 1 / 12);
      var upfront = P * v.down / 100 + P * v.closing / 100;
      var rentP = upfront, buyP = 0, value = P, interest = 0, own = 0, rentPaid = 0, firstBuy = 0;
      var years = [], breakEven = null;
      for (var m = 1; m <= H; m++) {
        value *= gm;
        var mpay = 0;
        if (bal > 0.005) { var it = bal * rm, pr = Math.min(pay - it, bal); bal -= pr; mpay = it + pr; interest += it; }
        var oc = value * v.ownCost / 100 / 12; own += oc;
        var rentNow = v.rent * Math.pow(1 + v.rentGrowth / 100, Math.floor((m - 1) / 12)); rentPaid += rentNow;
        var buyCost = mpay + oc; if (m === 1) firstBuy = buyCost;
        var diff = buyCost - rentNow;
        rentP = rentP * (1 + ri) + Math.max(0, diff);
        buyP = buyP * (1 + ri) + Math.max(0, -diff);
        if (m % 12 === 0 || m === H) {
          var bNW = value * (1 - v.sellCost / 100) - bal + buyP;
          if (breakEven === null && bNW >= rentP) breakEven = Math.ceil(m / 12);
          years.push({ y: Math.ceil(m / 12), b: bNW, r: rentP, v: value, l: bal, rent: rentNow });
        }
      }
      var last = years[years.length - 1], diffNW = last.b - last.r;
      var sunkBuy = interest + own + P * v.closing / 100 + value * v.sellCost / 100;
      return {
        kpis: [
          { k: 'kBuy', up: 1, v: last.b, f: 'cur', tone: diffNW >= 0 ? 'good' : '', sub: 'subBuyMonth', subV: firstBuy, subF: 'cur' },
          { k: 'kRent', up: 1, v: last.r, f: 'cur', tone: diffNW < 0 ? 'good' : '', sub: 'subRentMonth', subV: +v.rent, subF: 'cur' },
          { k: 'kDiff', up: 0, v: Math.abs(diffNW), f: 'cur', sub: diffNW >= 0 ? 'subBuyWins' : 'subRentWins' },
          breakEven ? { k: 'kBreak', up: -1, v: breakEven * 12, f: 'dur', sub: 'subBreak' } : { k: 'kBreak', up: -1, v: 'never', f: 'key', sub: 'subNever' }
        ],
        charts: [
          { type: 'line', t: 'cNetWorth', f: 'cur', xLabel: 'lYear', wide: true, x: years.map(function (y) { return y.y; }),
            series: [{ k: 'lRent', c: 2, v: years.map(function (y) { return y.r; }) }, { k: 'lBuy', c: 1, v: years.map(function (y) { return y.b; }) }] },
          { type: 'hbars', t: 'cSunk', f: 'cur', data: [{ k: 'lBuy', v: sunkBuy, c: 1 }, { k: 'lRent', v: rentPaid, c: 2 }] },
          { type: 'donut', t: 'cBuySunk', center: sunkBuy, data: [{ k: 'lInterest', v: interest, c: 3 }, { k: 'lOwn', v: own, c: 2 }, { k: 'lFees', v: P * v.closing / 100 + value * v.sellCost / 100, c: 4 }] }
        ],
        table: { t: 'tYears', cols: ['lYear', 'lValue', 'lLoan', 'lBuy', 'lRent', 'lRentMonth'], f: ['int', 'cur', 'cur', 'cur', 'cur', 'cur'],
          rows: years.map(function (y) { return [y.y, y.v, y.l, y.b, y.r, y.rent]; }) }
      };
    }
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = T;
  else (root.CDTools = root.CDTools || {})[T.id] = T;
})(this);
