/* CalcuDay tool: LLM token & API cost. All model rates live in src/data/prices.json (one file, dated);
 * the build passes it to the page as CD.tool.data, Node reads it directly for prerendering. */
(function (root) {
  'use strict';
  var P = typeof module !== 'undefined' && module.exports ? require('../data/prices.json') : root.CD.tool.data;
  var labels = {}; P.models.forEach(function (m) { labels[m.id] = m.name + ' · ' + m.vendor; });

  function rates(m, inTok) { return m.long && inTok > m.long.over ? m.long : m; }
  function cost(m, v) {
    var r = rates(m, v.inTok), c = v.cached / 100, k = v.mode === 'batch' ? m.batch : 1;
    var parts = { fresh: v.inTok * (1 - c) * r.in / 1e6 * k, cache: v.inTok * c * r.cache / 1e6 * k, out: v.outTok * r.out / 1e6 * k };
    parts.req = parts.fresh + parts.cache + parts.out;
    return parts;
  }

  var T = {
    id: 'llm-token-cost',
    category: 'ai',
    cur: 'USD',
    data: P,
    inputs: [
      { id: 'model', type: 'select', options: P.models.map(function (m) { return m.id; }), labels: labels, def: { _: 'claude-sonnet-5-5' } },
      { id: 'inTok', type: 'number', unit: 'tok', min: 1, max: 2e6, step: 100, def: { _: 3000 } },
      { id: 'outTok', type: 'number', unit: 'tok', min: 0, max: 400000, step: 100, def: { _: 800 } },
      { id: 'reqDay', type: 'number', unit: 'day', min: 1, max: 1e9, def: { _: 2000, tr: 1000 } },
      { id: 'days', type: 'number', unit: 'dmo', min: 1, max: 31, def: { _: 30 } },
      { id: 'cached', type: 'number', unit: '%', min: 0, max: 100, def: { _: 0 } },
      { id: 'mode', type: 'select', options: ['std', 'batch'], def: { _: 'std' } }
    ],
    layout: [['model'], ['inTok', 'outTok'], ['reqDay', 'days'], ['cached', 'mode']],
    compute: function (v) {
      var sel = P.models.filter(function (m) { return m.id === v.model; })[0];
      if (!sel || !(v.inTok > 0)) return { error: 'invalid' };
      var perMonth = v.reqDay * v.days;
      var all = P.models.map(function (m) {
        var c = cost(m, v);
        return { m: m, c: c, month: c.req * perMonth, fits: v.inTok + v.outTok <= m.ctx };
      });
      var me = all.filter(function (x) { return x.m === sel; })[0];
      if (!me.fits) return { error: 'eCtx' };
      var ok = all.filter(function (x) { return x.fits; }).sort(function (a, b) { return a.month - b.month; });
      var cheap = ok[0], tokMonth = (v.inTok + v.outTok) * perMonth;
      return {
        kpis: [
          { k: 'kMonth', up: -1, v: me.month, f: 'cur', sub: 'subYear', subV: me.month * 12, subF: 'cur' },
          { k: 'kPer1k', up: -1, v: me.c.req * 1000, f: 'curP', sub: 'subTok', subV: tokMonth, subF: 'cmp' },
          { k: 'kCheap', up: 0, v: cheap.m.name, f: 'txt', tone: cheap === me ? 'good' : '', sub: 'subCheap', subV: cheap.month, subF: 'cur' },
          { k: 'kOutShare', up: 0, v: me.c.req ? me.c.out / me.c.req * 100 : 0, f: 'pct', sub: 'subRank', subV: ok.indexOf(me) + 1 + ' / ' + ok.length, subF: 'txt' }
        ],
        charts: [
          { type: 'hbars', t: 'cModels', f: 'cur', wide: true, data: ok.map(function (x) { return { k: x.m.name, v: x.month, c: x === me ? 1 : x === cheap ? 2 : 4 }; }) },
          { type: 'donut', t: 'cSplit', center: me.month, data: [{ k: 'lFresh', v: me.c.fresh * perMonth, c: 2 }, { k: 'lCache', v: me.c.cache * perMonth, c: 1 }, { k: 'lOut', v: me.c.out * perMonth, c: 3 }].filter(function (d) { return d.v > 0; }) }
        ],
        note: { k: 'nPrices', v: P.updated },
        table: { t: 'tModels', cols: ['lModel', 'lVendor', 'lInP', 'lOutP', 'lCtx', 'lMonth'], f: ['txt', 'txt', 'curP', 'curP', 'cmp', 'cur'],
          rows: ok.map(function (x) { var r = rates(x.m, v.inTok); return [x.m.name, x.m.vendor, r.in, r.out, x.m.ctx, x.month]; }) }
      };
    }
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = T;
  else (root.CDTools = root.CDTools || {})[T.id] = T;
})(this);
