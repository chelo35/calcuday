/* CalcuDay tool: recipe scaler. Factor = new ÷ old servings, or the ratio of pan areas (round: (d2/d1)², rectangular:
 * (L2·W2)/(L1·W1)). Every ingredient is multiplied, then rounded to a unit you can actually measure (3 tsp → 1 tbsp, ≥ 1000 g → kg,
 * eggs to the nearest half). Weight total treats volumes as water (1 ml ≈ 1 g) and leaves pieces out. */
(function (root) {
  'use strict';
  var ML = { ml: 1, l: 1000, cup: 240, glass: 200, tbsp: 15, tsp: 5 }, GR = { g: 1, kg: 1000, oz: 28.3495, lb: 453.592 };
  var UNITS = ['g', 'kg', 'ml', 'l', 'cup', 'glass', 'tbsp', 'tsp', 'oz', 'lb', 'pc'];
  var L = function (en, de, fr, es, pt, tr) { return { _: en, de: de, fr: fr, es: es, pt: pt, tr: tr }; };
  var R = [ /* name, amount, unit per language */
    L(['All-purpose flour', 1.5, 'cup'], ['Weizenmehl', 250, 'g'], ['Farine T55', 250, 'g'], ['Patatas', 1, 'kg'], ['Cenoura', 3, 'pc'], ['Kırmızı mercimek', 1.5, 'glass']),
    L(['Milk', 1.25, 'cup'], ['Milch', 500, 'ml'], ['Lait entier', 500, 'ml'], ['Huevos', 6, 'pc'], ['Ovos', 3, 'pc'], ['Kuru soğan', 1, 'pc']),
    L(['Eggs', 1, 'pc'], ['Eier', 3, 'pc'], ['Œufs', 4, 'pc'], ['Cebolla', 1, 'pc'], ['Óleo', 1, 'cup'], ['Havuç', 1, 'pc']),
    L(['Sugar', 2, 'tbsp'], ['Zucker', 1, 'tbsp'], ['Sucre', 30, 'g'], ['Aceite de oliva', 250, 'ml'], ['Açúcar', 2, 'cup'], ['Tereyağı', 2, 'tbsp']),
    L(['Baking powder', 2, 'tsp'], ['Butter', 30, 'g'], ['Beurre fondu', 50, 'g'], ['Sal', 1, 'tsp'], ['Farinha de trigo', 2, 'cup'], ['Un', 1, 'tbsp']),
    L(['Salt', 0.5, 'tsp'], ['Salz', 0.5, 'tsp'], ['Sel', 0.5, 'tsp'], ['', '', 'g'], ['Fermento em pó', 1, 'tbsp'], ['Su', 2, 'l']),
    L(['Melted butter', 3, 'tbsp'], ['', '', 'g'], ['Rhum', 1, 'tbsp'], ['', '', 'g'], ['', '', 'g'], ['Tuz', 1, 'tsp']),
    L(['', '', 'g'], ['', '', 'g'], ['', '', 'g'], ['', '', 'g'], ['', '', 'g'], ['Pul biber', 1, 'tsp'])
  ];
  var pick = function (row, j) { var o = {}; Object.keys(row).forEach(function (k) { o[k] = row[k][j]; }); return o; };
  var inputs = [
    { id: 'mode', type: 'select', options: ['serv', 'round', 'rect'], def: { _: 'serv' } },
    { id: 's1', type: 'number', min: 0.5, max: 1000, step: 1, def: L(4, 4, 4, 4, 8, 4) },
    { id: 's2', type: 'number', min: 0.5, max: 1000, step: 1, def: L(6, 6, 6, 6, 12, 6) },
    { id: 'd1', type: 'number', min: 1, max: 500, step: 1, def: L(8, 26, 24, 24, 24, 24) },
    { id: 'd2', type: 'number', min: 1, max: 500, step: 1, def: L(10, 20, 28, 28, 28, 28) },
    { id: 'l1', type: 'number', min: 1, max: 500, step: 1, def: L(9, 30, 30, 30, 30, 30) },
    { id: 'w1', type: 'number', min: 1, max: 500, step: 1, def: L(13, 20, 20, 20, 20, 20) },
    { id: 'l2', type: 'number', min: 1, max: 500, step: 1, def: L(9, 40, 35, 35, 35, 35) },
    { id: 'w2', type: 'number', min: 1, max: 500, step: 1, def: L(9, 30, 25, 25, 25, 25) }
  ];
  var lay = [['mode'], { card: 'cServ', rows: [['s1', 's2']] }], more = [];
  R.forEach(function (row, k) {
    var i = k + 1;
    inputs.push({ id: 'n' + i, type: 'text', maxlength: 40, def: pick(row, 0) }, { id: 'a' + i, type: 'number', min: 0, max: 100000, step: 0.25, optional: true, def: pick(row, 1) },
      { id: 'u' + i, type: 'select', options: UNITS, def: pick(row, 2) });
    (i <= 5 ? lay : more).push({ card: 'i' + i, rows: [['n' + i], ['a' + i, 'u' + i]] });
  });
  lay.push({ g: 'more', closed: true, rows: more }, { g: 'pans', closed: true, rows: [{ card: 'cRound', rows: [['d1', 'd2']] }, { card: 'cRect', rows: [['l1', 'w1'], ['l2', 'w2']] }] });

  function practical(x, u) { /* → [value, unit] */
    var r = function (v, st) { return Math.round(v / st) * st; };
    if (u === 'pc') return [Math.max(0.5, r(x, 0.5)), 'pc'];
    var ok = function (y, st) { return Math.abs(r(y, st) - y) <= y * 0.05; }; /* switch unit only when it stays within 5 % */
    if (u === 'tsp' && x >= 3 && ok(x / 3, 0.5)) { u = 'tbsp'; x /= 3; }
    if (u === 'tbsp' && x >= 4 && ok(x / 16, 0.25)) { u = 'cup'; x /= 16; }
    if (u === 'tsp' || u === 'tbsp') return [Math.max(0.25, r(x, x < 1 ? 0.25 : 0.5)), u];
    if (u === 'cup' || u === 'glass') { /* quarter cups, remainder in tablespoons */
      if (ok(x, 0.25)) return [r(x, 0.25) || 0.25, u];
      var q4 = Math.floor(x * 4 + 1e-9) / 4, rest = r((x - q4) * ML[u] / 15, 0.5);
      return q4 ? [q4, u, rest, 'tbsp'] : [rest, 'tbsp'];
    }
    if ((u === 'g' || u === 'ml') && x >= 1000) return [r(x / 1000, 0.05), u === 'g' ? 'kg' : 'l'];
    if (u === 'g' || u === 'ml') return [x < 10 ? r(x, 0.5) : x < 100 ? r(x, 1) : r(x, 5), u];
    if (u === 'oz' && x >= 16) return [r(x / 16, 0.05), 'lb'];
    return [r(x, x < 10 ? 0.05 : 0.5), u];
  }
  var T = {
    id: 'recipe-scaler',
    category: 'edu',
    inputs: inputs,
    layout: lay,
    compute: function (v) {
      var f, area1, area2, rect = v.mode === 'rect';
      if (v.mode === 'serv') f = v.s2 / v.s1;
      else if (v.mode === 'round') { area1 = Math.PI * v.d1 * v.d1 / 4; area2 = Math.PI * v.d2 * v.d2 / 4; f = area2 / area1; }
      else { area1 = v.l1 * v.w1; area2 = v.l2 * v.w2; f = area2 / area1; }
      var rows = [], mix = [], wt = 0, changed = 0, n = 0, cols = [1, 2, 3, 5, 6, 4, 1, 2];
      for (var i = 1; i <= 8; i++) {
        var a = +v['a' + i], u = v['u' + i], name = String(v['n' + i] || '').trim();
        if (!(a > 0)) continue;
        n++; name = name || ('#' + i);
        var x = a * f, p = practical(x, u), g = GR[u] ? x * GR[u] : ML[u] ? x * ML[u] : 0;
        if (p[1] !== u || Math.abs(p[0] - x) > 1e-9) changed++;
        wt += g; if (g > 0) mix.push({ k: name, v: g, c: cols[mix.length % 8] });
        rows.push([name, { v: a, f: 'num', u: 'u_' + u }, { v: x, f: 'num', u: 'u_' + u }, { v: p[0], f: 'num', u: 'u_' + p[1], v2: p[2], u2: p[3] ? 'u_' + p[3] : undefined }]);
      }
      if (!n) return { error: 'eNone' };
      var servNew = v.mode === 'serv' ? v.s2 : v.s1 * f;
      /* area-true comparison drawing */
      var big = Math.max(1, f), sc = 70 / Math.sqrt(big), items = [], cy = 105;
      var shape = function (cx, k, lab, c) {
        var rr = sc * Math.sqrt(k);
        if (rect) { var ar = v.mode === 'rect' ? (k === 1 ? v.w1 / v.l1 : v.w2 / v.l2) : 1, wv = rr * 1.77 / Math.sqrt(ar), hv = wv * ar;
          items.push({ p: 'poly', pts: [[cx - wv / 2, cy - hv / 2], [cx + wv / 2, cy - hv / 2], [cx + wv / 2, cy + hv / 2], [cx - wv / 2, cy + hv / 2]], c: c }); }
        else items.push({ p: 'circle', cx: cx, cy: cy, r: rr, k: 'fill', c: c });
        items.push({ p: 'text', x: cx, y: 205, s: lab, b: true });
      };
      shape(150, 1, 'lOrig', 4); shape(390, f, 'lNew', 1);
      items.push({ p: 'text', x: 270, y: 110, v: f, f: 'num:×', c: 1, b: true });
      return {
        kpis: [
          { k: 'kFactor', up: 0, v: f, f: 'num:×', tone: 'good', sub: v.mode === 'serv' ? 'subServ' : 'subArea', subV: v.mode === 'serv' ? v.s2 : area2, subV2: v.mode === 'serv' ? v.s1 : area1, subF: v.mode === 'serv' ? 'num' : 'n0' },
          { k: 'kServ', up: 0, v: servNew, f: 'num1', sub: 'subFrom', subV: v.s1, subF: 'num' },
          { k: 'kWeight', up: 0, v: wt, f: 'n0:g', sub: 'subPer', subV: servNew ? wt / servNew : NaN, subF: 'n0:g' },
          { k: 'kIng', up: 0, v: n, f: 'n0', sub: 'subRounded', subV: changed, subF: 'n0' }
        ],
        charts: [
          { type: 'diagram', t: rect ? 'cPanR' : v.mode === 'round' ? 'cPanC' : 'cBatch', wide: true, w: 540, h: 220, items: items },
          mix.length ? { type: 'donut', t: 'cMix', f: 'n0:g', cf: 'n0:g', center: wt, data: mix } : null
        ].filter(Boolean),
        table: { t: 'tScaled', cols: ['lIngr', 'lOrigQ', 'lExact', 'lPract'], f: ['txt', 'num', 'num', 'num'], rows: rows },
        note: f > 2.5 || f < 0.4 ? { k: 'nBig' } : null
      };
    }
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = T;
  else (root.CDTools = root.CDTools || {})[T.id] = T;
})(this);
