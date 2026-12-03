/* CalcuDay tool: EV charging cost (home vs DC fast) vs a gasoline car over N years, with purchase premium
 * and maintenance difference → break-even. Metric (km, kWh/100 km, L/100 km, per L) or US (mi, kWh/100 mi, mpg, per gal). */
(function (root) {
  'use strict';
  var PRE = {
    metric: { dist: 15000, evCons: 17, gasCons: 7, _u: { dist: 'km', evCons: 'kWh/100 km', gasCons: 'L/100 km', gasPrice: '/ L' } },
    us: { dist: 12000, evCons: 28, gasCons: 30, _u: { dist: 'mi', evCons: 'kWh/100 mi', gasCons: 'mpg', gasPrice: '/ gal' } }
  };
  var CUR = { _: 'USD', de: 'EUR', fr: 'EUR', es: 'EUR', pt: 'BRL', tr: 'TRY' };
  var T = {
    id: 'ev-vs-gas',
    category: 'energy',
    presets: PRE,
    inputs: [
      { id: 'sys', type: 'select', preset: true, options: ['metric', 'us'], def: { _: 'us', de: 'metric', fr: 'metric', es: 'metric', pt: 'metric', tr: 'metric' } },
      { id: 'dist', type: 'number', unit: 'km', min: 1, max: 1e6, step: 500, def: { _: 12000, de: 15000, fr: 13000, es: 13000, pt: 14000, tr: 15000 } },
      { id: 'years', type: 'number', unit: 'yr', min: 1, max: 30, def: { _: 5 } },
      { id: 'evCons', type: 'number', unit: 'kWh/100 km', min: 1, max: 200, step: 0.5, def: { _: 28, de: 17, fr: 17, es: 17, pt: 17, tr: 17 } },
      { id: 'gasCons', type: 'number', unit: 'L/100 km', min: 0.5, max: 200, step: 0.1, def: { _: 30, de: 7, fr: 6.5, es: 6.5, pt: 9, tr: 7 } },
      { id: 'homeShare', type: 'number', unit: '%', min: 0, max: 100, def: { _: 80, tr: 70 } },
      { id: 'homePrice', type: 'number', unit: 'cur', min: 0, max: 1e4, step: 0.01, def: { _: 0.18, de: 0.36, fr: 0.25, es: 0.25, pt: 0.85, tr: 3.2 } },
      { id: 'dcPrice', type: 'number', unit: 'cur', min: 0, max: 1e4, step: 0.01, def: { _: 0.48, de: 0.59, fr: 0.5, es: 0.45, pt: 2.2, tr: 14 } },
      { id: 'gasPrice', type: 'number', unit: '/ L', min: 0, max: 1e5, step: 0.01, def: { _: 3.5, de: 1.75, fr: 1.8, es: 1.55, pt: 6.3, tr: 58 } },
      { id: 'loss', type: 'number', unit: '%', min: 0, max: 50, def: { _: 10 } },
      { id: 'premium', type: 'number', unit: 'cur', min: -1e7, max: 1e7, step: 100, def: { _: 4000, de: 3000, fr: 3000, es: 4000, pt: 25000, tr: 200000 } },
      { id: 'maint', type: 'number', unit: 'cur', min: -1e6, max: 1e6, step: 10, def: { _: 400, de: 300, fr: 300, es: 300, pt: 1500, tr: 15000 } },
      { id: 'growth', type: 'number', unit: '%', min: -20, max: 200, step: 0.5, def: { _: 3, pt: 4, tr: 30 } },
      { id: 'cur', type: 'select', options: ['USD', 'EUR', 'GBP', 'TRY', 'BRL', 'MXN', 'CHF', 'CAD', 'AUD', 'INR'], def: CUR }
    ],
    layout: [['sys'], ['dist', 'years'], ['evCons', 'gasCons'], ['homePrice', 'dcPrice'], ['homeShare', 'gasPrice'],
      { g: 'extra', rows: [['premium', 'maint'], ['loss', 'growth']] }, ['cur']],
    compute: function (v) {
      var n = Math.round(v.years), us = v.sys === 'us';
      if (!(v.dist > 0) || !(n > 0) || !(v.evCons > 0) || !(v.gasCons > 0)) return { error: 'invalid' };
      var kwh = v.dist / 100 * v.evCons * (1 + v.loss / 100);
      var fuel = us ? v.dist / v.gasCons : v.dist / 100 * v.gasCons;
      var sh = v.homeShare / 100, mixP = sh * v.homePrice + (1 - sh) * v.dcPrice;
      var g = 1 + v.growth / 100, cum = { home: 0, dc: 0, mix: 0, gas: 0 }, ev = [+v.premium], gas = [0], rows = [], be = null;
      for (var y = 1; y <= n; y++) {
        var f = Math.pow(g, y - 1);
        cum.home += kwh * v.homePrice * f; cum.dc += kwh * v.dcPrice * f; cum.mix += kwh * mixP * f; cum.gas += fuel * v.gasPrice * f;
        var e = v.premium + cum.mix - v.maint * y;
        ev.push(e); gas.push(cum.gas);
        if (be === null && e <= cum.gas) {
          var prev = ev[y - 1] - gas[y - 1], now = e - cum.gas;
          be = (y - 1 + (prev > 0 ? prev / (prev - now) : 0)) * 12;
        }
        rows.push([y, kwh * mixP * f, fuel * v.gasPrice * f, e, cum.gas, cum.gas - e]);
      }
      var save = cum.gas - ev[n];
      return {
        kpis: [
          { k: 'kSave', up: 1, v: save, f: 'cur', tone: save > 0 ? 'good' : '', sub: 'subSaveYear', subV: save / n, subF: 'cur' },
          { k: us ? 'kPer100mi' : 'kPer100km', up: -1, v: kwh / v.dist * 100 * mixP, f: 'curP', sub: 'subGas100', subV: fuel / v.dist * 100 * v.gasPrice, subF: 'curP' },
          be !== null ? { k: 'kBreak', up: -1, v: be, f: 'dur', tone: 'good', sub: 'subPremium', subV: v.premium, subF: 'cur' } : { k: 'kBreak', up: 0, v: 'notYet', f: 'key', sub: 'subPremium', subV: v.premium, subF: 'cur' },
          { k: 'kYear1', up: -1, v: kwh * mixP, f: 'cur', sub: 'subGasYear', subV: fuel * v.gasPrice, subF: 'cur' }
        ],
        charts: [
          { type: 'hbars', t: 'cEnergy', f: 'cur', data: [{ k: 'lHome', v: cum.home, c: 1 }, { k: 'lDc', v: cum.dc, c: 2 }, { k: 'lGas', v: cum.gas, c: 3 }] },
          { type: 'line', t: 'cTotal', f: 'cur', xLabel: 'lYear', wide: true, x: ev.map(function (_, i) { return i; }),
            series: [{ k: 'lGasCar', c: 3, v: gas }, { k: 'lEvCar', c: 1, v: ev }] }
        ],
        table: { t: 'tYears', cols: ['lYear', 'lEvEnergy', 'lGasEnergy', 'lEvCum', 'lGasCum', 'lDiff'], f: ['int', 'cur', 'cur', 'cur', 'cur', 'cur'], rows: rows },
        note: { k: 'nPrices' }
      };
    }
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = T;
  else (root.CDTools = root.CDTools || {})[T.id] = T;
})(this);
