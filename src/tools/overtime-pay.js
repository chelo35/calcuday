/* CalcuDay tool: overtime pay. Hourly rate = monthly salary ÷ monthly hour basis (TR 225, BR 220, otherwise weekly hours × 52 ÷ 12);
 * overtime pay = hours × hourly rate × multiplier, night work adds a premium %. Country templates hold common statutory
 * or customary multipliers only; collective agreements and contracts often differ. Optional flat deduction % estimates net. */
(function (root) {
  'use strict';
  var P = {
    us: { basis: 173.33, m1: 1.5, m2: 2, night: 0, ded: 22, cur: 'USD' },
    uk: { basis: 162.5, m1: 1.5, m2: 2, night: 0, ded: 28, cur: 'GBP' },
    de: { basis: 173.33, m1: 1.25, m2: 1.5, night: 25, ded: 40, cur: 'EUR' },
    fr: { basis: 151.67, m1: 1.25, m2: 1.5, night: 0, ded: 23, cur: 'EUR' },
    es: { basis: 173.33, m1: 1.25, m2: 1.75, night: 25, ded: 20, cur: 'EUR' },
    br: { basis: 220, m1: 1.5, m2: 2, night: 20, ded: 25, cur: 'BRL' },
    tr: { basis: 225, m1: 1.5, m2: 2, night: 0, ded: 30, cur: 'TRY' }
  };
  var by = function (k) { return { _: P.us[k], de: P.de[k], fr: P.fr[k], es: P.es[k], pt: P.br[k], tr: P.tr[k] }; };
  var T = {
    id: 'overtime-pay',
    category: 'finance',
    presets: P,
    inputs: [
      { id: 'preset', type: 'select', options: ['us', 'uk', 'de', 'fr', 'es', 'br', 'tr', 'custom'], def: { _: 'us', de: 'de', fr: 'fr', es: 'es', pt: 'br', tr: 'tr' } },
      { id: 'pay', type: 'number', unit: 'cur', min: 0.01, max: 1e9, def: { _: 4500, de: 3800, fr: 2600, es: 2100, pt: 3500, tr: 45000 } },
      { id: 'period', type: 'select', options: ['month', 'year', 'hour'], def: { _: 'month' } },
      { id: 'basis', type: 'number', unit: 'hmo', min: 1, max: 744, step: 0.01, def: by('basis') },
      { id: 'h1', type: 'number', unit: 'hrs', min: 0, max: 400, step: 0.5, def: { _: 10, de: 8, fr: 8, es: 6, pt: 12, tr: 20 } },
      { id: 'm1', type: 'number', unit: '×', min: 1, max: 5, step: 0.05, def: by('m1') },
      { id: 'h2', type: 'number', unit: 'hrs', min: 0, max: 400, step: 0.5, def: { _: 4, de: 0, fr: 4, es: 0, pt: 4, tr: 8 } },
      { id: 'm2', type: 'number', unit: '×', min: 1, max: 5, step: 0.05, def: by('m2') },
      { id: 'hn', type: 'number', unit: 'hrs', min: 0, max: 400, step: 0.5, def: { _: 0, de: 6, es: 0, pt: 8 } },
      { id: 'night', type: 'number', unit: '%', min: 0, max: 200, step: 1, def: by('night') },
      { id: 'ded', type: 'number', unit: '%', min: 0, max: 80, step: 0.5, def: by('ded') },
      { id: 'cur', type: 'select', options: ['USD', 'EUR', 'GBP', 'TRY', 'BRL', 'MXN', 'CHF', 'CAD', 'AUD', 'INR'], def: by('cur') }
    ],
    layout: [['preset'], ['pay', 'period'], ['basis'], ['h1', 'm1'], ['h2', 'm2'], { g: 'more', closed: true, rows: [['hn', 'night'], ['ded']] }, ['cur']],
    compute: function (v) {
      var hr = v.period === 'hour' ? +v.pay : v.period === 'year' ? v.pay / 12 / v.basis : v.pay / v.basis;
      if (!(hr > 0)) return { error: 'invalid' };
      var base = hr * v.basis, p1 = v.h1 * hr * v.m1, p2 = v.h2 * hr * v.m2, pn = v.hn * hr * v.night / 100;
      var ot = p1 + p2 + pn, gross = base + ot, net = ot * (1 - v.ded / 100), oh = v.h1 + v.h2;
      var mix = [{ k: 'lBase', v: base, c: 4 }];
      if (p1 > 0) mix.push({ k: 'lOt1', v: p1, c: 2 });
      if (p2 > 0) mix.push({ k: 'lOt2', v: p2, c: 3 });
      if (pn > 0) mix.push({ k: 'lNight', v: pn, c: 5 });
      var rows = [['lBase', { v: v.basis, f: 'num' }, hr, base]];
      rows.push(['lOt1', { v: v.h1, f: 'num' }, hr * v.m1, p1], ['lOt2', { v: v.h2, f: 'num' }, hr * v.m2, p2]);
      if (v.hn > 0) rows.push(['lNight', { v: v.hn, f: 'num' }, hr * v.night / 100, pn]);
      rows.push(['lGross', { v: v.basis + oh, f: 'num' }, gross / (v.basis + oh), gross]);
      return {
        kpis: [
          { k: 'kHourly', up: 0, v: hr, f: 'cur', sub: 'subOtRate', subV: hr * v.m1, subF: 'cur' },
          { k: 'kOt', up: 0, v: ot, f: 'cur', tone: 'good', sub: 'subOtHours', subV: oh, subF: 'num' },
          { k: 'kGross', up: 0, v: gross, f: 'cur', sub: 'subPlus', subV: base > 0 ? ot / base * 100 : 0, subF: 'pct' },
          { k: 'kNet', up: 0, v: net, f: 'cur', sub: 'subDed', subV: v.ded, subF: 'pct' }
        ],
        charts: [
          { type: 'donut', t: 'cMix', f: 'cur', cf: 'curShort', center: gross, data: mix },
          { type: 'hbars', t: 'cHour', f: 'curP', data: [{ k: 'lNormal', v: hr, c: 4 }, { k: 'lOt1', v: hr * v.m1, c: 2 }, { k: 'lOt2', v: hr * v.m2, c: 3 }] }
        ],
        table: { t: 'tPay', cols: ['lItem', 'lHours', 'lRate', 'lAmount'], f: ['key', 'num', 'curP', 'cur'], rows: rows },
        note: oh > v.basis * 0.35 ? { k: 'nHigh' } : null
      };
    }
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = T;
  else (root.CDTools = root.CDTools || {})[T.id] = T;
})(this);
