/* CalcuDay tool: Gross to net salary, hourly wage & raise. Simplified flat-rate model with editable
 * country templates (approximate averages for a single employee, no children; always check local rules). */
(function (root) {
  'use strict';
  var P = {
    us: { social: 7.65, tax: 14, allowance: 16100, other: 0, hours: 40, cur: 'USD' },
    uk: { social: 8, tax: 20, allowance: 12570, other: 0, hours: 37.5, cur: 'GBP' },
    de: { social: 21, tax: 18, allowance: 12348, other: 0, hours: 40, cur: 'EUR' },
    fr: { social: 22, tax: 6, allowance: 0, other: 0, hours: 35, cur: 'EUR' },
    es: { social: 6.5, tax: 14, allowance: 5550, other: 0, hours: 40, cur: 'EUR' },
    br: { social: 9, tax: 7.5, allowance: 60000, other: 0, hours: 44, cur: 'BRL' },
    tr: { social: 15, tax: 15, allowance: 0, other: 0.759, hours: 45, cur: 'TRY' }
  };
  var by = function (k) { return { _: P.us[k], de: P.de[k], fr: P.fr[k], es: P.es[k], pt: P.br[k], tr: P.tr[k] }; };
  var T = {
    id: 'salary-net',
    category: 'finance',
    presets: P,
    inputs: [
      { id: 'preset', type: 'select', options: ['us', 'uk', 'de', 'fr', 'es', 'br', 'tr', 'custom'], def: { _: 'us', de: 'de', fr: 'fr', es: 'es', pt: 'br', tr: 'tr' } },
      { id: 'gross', type: 'number', unit: 'cur', min: 1, max: 1e10, def: { _: 75000, de: 55000, fr: 42000, es: 30000, pt: 8000, tr: 60000 } },
      { id: 'period', type: 'select', options: ['year', 'month', 'hour'], def: { _: 'year', pt: 'month', tr: 'month' } },
      { id: 'hours', type: 'number', unit: 'hw', min: 1, max: 100, def: by('hours') },
      { id: 'social', type: 'number', unit: '%', min: 0, max: 80, def: by('social') },
      { id: 'tax', type: 'number', unit: '%', min: 0, max: 90, def: by('tax') },
      { id: 'allowance', type: 'number', unit: 'cur', min: 0, max: 1e9, def: by('allowance') },
      { id: 'other', type: 'number', unit: '%', min: 0, max: 50, def: by('other') },
      { id: 'raise', type: 'number', unit: '%', min: -50, max: 500, def: { _: 5, tr: 30, pt: 6 } },
      { id: 'cur', type: 'select', options: ['USD', 'EUR', 'GBP', 'TRY', 'BRL', 'MXN', 'CHF', 'CAD', 'AUD', 'INR'], def: by('cur') }
    ],
    layout: [['preset'], ['gross', 'period'], ['hours', 'raise'], { g: 'rates', rows: [['social', 'tax'], ['allowance', 'other']] }, ['cur']],
    calc: function (G, v) {
      var social = G * v.social / 100, taxable = Math.max(0, G - social - v.allowance), tax = taxable * v.tax / 100, other = G * v.other / 100;
      return { g: G, social: social, tax: tax, other: other, net: G - social - tax - other };
    },
    compute: function (v) {
      var hy = v.hours * 52, G = v.period === 'year' ? +v.gross : v.period === 'month' ? v.gross * 12 : v.gross * hy;
      if (!(G > 0) || !(hy > 0)) return { error: 'invalid' };
      var a = T.calc(G, v), b = T.calc(G * (1 + v.raise / 100), v);
      var rows = [['lYear', 1], ['lMonthP', 12], ['lWeek', 52], ['lDay', 260], ['lHour', hy]].map(function (p) { return [p[0], a.g / p[1], a.net / p[1], b.net / p[1]]; });
      return {
        kpis: [
          { k: 'kNetMonth', up: 1, v: a.net / 12, f: 'cur', sub: 'subNetYear', subV: a.net, subF: 'cur' },
          { k: 'kRate', up: -1, v: (1 - a.net / G) * 100, f: 'pct', sub: 'subGrossMonth', subV: G / 12, subF: 'cur' },
          { k: 'kHour', up: 1, v: a.net / hy, f: 'cur', sub: 'subGrossHour', subV: G / hy, subF: 'cur' },
          { k: 'kRaise', up: 1, v: (b.net - a.net) / 12, f: 'cur', tone: b.net > a.net ? 'good' : '', sub: 'subRaiseGross', subV: (b.g - a.g) / 12, subF: 'cur' }
        ],
        charts: [
          { type: 'donut', t: 'cSplit', center: G, data: [{ k: 'lNet', v: a.net, c: 1 }, { k: 'lTax', v: a.tax, c: 3 }, { k: 'lSocial', v: a.social, c: 2 }, { k: 'lOther', v: a.other, c: 4 }].filter(function (d) { return d.v > 0; }) },
          { type: 'hbars', t: 'cRaise', f: 'cur', data: [{ k: 'lNetNow', v: a.net / 12, c: 2 }, { k: 'lNetRaise', v: b.net / 12, c: 1 }] }
        ],
        table: { t: 'tPeriods', cols: ['lPeriod', 'lGross', 'lNet', 'lNetRaise'], f: ['key', 'cur', 'cur', 'cur'], rows: rows }
      };
    }
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = T;
  else (root.CDTools = root.CDTools || {})[T.id] = T;
})(this);
