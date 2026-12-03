/* CalcuDay tool: baker's-percentage dough calculator. Total flour F = dough weight ÷ (1 + hydration + salt + yeast + oil + sugar);
 * a sourdough starter (inoculation % of total flour, own hydration) supplies part of the flour and water. Yeast % is given as
 * instant dry yeast; active dry = × 1.25, fresh = × 3. */
(function (root) {
  'use strict';
  var PRE = {
    neapolitan: { hyd: 63, salt: 2.8, yeast: 0.2, oil: 0, sugar: 0, ballW: 250 },
    ny: { hyd: 62, salt: 2.5, yeast: 0.5, oil: 2, sugar: 1.5, ballW: 300 },
    teglia: { hyd: 78, salt: 2.5, yeast: 0.4, oil: 3, sugar: 0, ballW: 600 },
    baguette: { hyd: 68, salt: 2, yeast: 0.6, oil: 0, sugar: 0, ballW: 350 },
    ciabatta: { hyd: 78, salt: 2.2, yeast: 0.6, oil: 1, sugar: 0, ballW: 450 },
    focaccia: { hyd: 80, salt: 2.5, yeast: 0.8, oil: 5, sugar: 0, ballW: 800 },
    sandwich: { hyd: 62, salt: 2, yeast: 1.2, oil: 4, sugar: 5, ballW: 900 }
  };
  var STY = [['ny', 62], ['neapolitan', 63], ['baguette', 68], ['teglia', 78], ['focaccia', 80]];
  var YF = { instant: 1, dry: 1.25, fresh: 3 };
  var L = function (en, de, fr, es, pt, tr) { return { _: en, de: de, fr: fr, es: es, pt: pt, tr: tr }; };
  var T = {
    id: 'dough-hydration',
    category: 'edu',
    presets: PRE,
    inputs: [
      { id: 'style', type: 'select', preset: true, options: ['neapolitan', 'ny', 'teglia', 'baguette', 'ciabatta', 'focaccia', 'sandwich'], def: L('ny', 'baguette', 'baguette', 'neapolitan', 'neapolitan', 'neapolitan') },
      { id: 'mode', type: 'select', options: ['balls', 'flour'], def: { _: 'balls' } },
      { id: 'count', type: 'number', min: 1, max: 500, step: 1, def: L(4, 3, 3, 4, 6, 4) },
      { id: 'ballW', type: 'number', unit: 'g', min: 20, max: 20000, step: 5, def: L(300, 350, 350, 250, 250, 250) },
      { id: 'flour', type: 'number', unit: 'g', min: 10, max: 100000, step: 10, def: { _: 1000 } },
      { id: 'hyd', type: 'number', unit: '%', min: 40, max: 120, step: 0.5, def: L(62, 68, 68, 63, 63, 63) },
      { id: 'salt', type: 'number', unit: '%', min: 0, max: 5, step: 0.1, def: L(2.5, 2, 2, 2.8, 2.8, 2.8) },
      { id: 'ytype', type: 'select', options: ['instant', 'dry', 'fresh'], def: L('instant', 'fresh', 'fresh', 'fresh', 'dry', 'instant') },
      { id: 'yeast', type: 'number', unit: '%', min: 0, max: 5, step: 0.05, def: L(0.5, 0.6, 0.6, 0.2, 0.2, 0.2) },
      { id: 'oil', type: 'number', unit: '%', min: 0, max: 30, step: 0.5, def: L(2, 0, 0, 0, 0, 0) },
      { id: 'sugar', type: 'number', unit: '%', min: 0, max: 30, step: 0.5, def: L(1.5, 0, 0, 0, 0, 0) },
      { id: 'ino', type: 'number', unit: '%', min: 0, max: 100, step: 1, def: { _: 0 } },
      { id: 'shyd', type: 'number', unit: '%', min: 40, max: 200, step: 5, def: { _: 100 } }
    ],
    layout: [['style'], ['mode'], ['count', 'ballW'], ['flour'], ['hyd', 'salt'], ['ytype', 'yeast'], { g: 'extra', closed: true, rows: [['oil', 'sugar'], ['ino', 'shyd']] }],
    compute: function (v) {
      var h = v.hyd / 100, s = v.salt / 100, y = v.yeast / 100, o = v.oil / 100, su = v.sugar / 100, i = v.ino / 100, sh = v.shyd / 100;
      var sum = 1 + h + s + y + o + su, balls = v.mode === 'balls';
      var F = balls ? v.count * v.ballW / sum : v.flour, total = F * sum;
      var sF = i * F / (1 + sh), sW = i * F * sh / (1 + sh);
      if (sW > h * F + 1e-9) return { error: 'eStarter' };
      var fl = F - sF, wa = h * F - sW, st = sF + sW, salt = s * F, yi = y * F, yg = yi * YF[v.ytype], oil = o * F, sug = su * F;
      var per = balls ? v.count : 1;
      var cls = v.hyd < 60 ? 'subStiff' : v.hyd < 70 ? 'subMid' : v.hyd <= 80 ? 'subHigh' : 'subVery';
      var mix = [{ k: 'iFlour', v: fl, c: 4 }, { k: 'iWater', v: wa, c: 2 }];
      if (st > 0) mix.push({ k: 'iStarter', v: st, c: 5 });
      mix.push({ k: 'iSalt', v: salt, c: 1 });
      if (oil > 0) mix.push({ k: 'iOil', v: oil, c: 3 });
      if (sug > 0) mix.push({ k: 'iSugar', v: sug, c: 6 });
      var bars = STY.map(function (x) { return { k: x[0], v: x[1], c: 4 }; });
      bars.push({ k: 'lYours', v: v.hyd, c: 3 }); bars.sort(function (a, b) { return a.v - b.v; });
      var rows = [['iFlour', 100 - (sF / F * 100), fl, fl / per], ['iWater', wa / F * 100, wa, wa / per]];
      if (st > 0) rows.push(['iStarter', i * 100, st, st / per]);
      rows.push(['iSalt', v.salt, salt, salt / per], ['y_' + v.ytype, y * YF[v.ytype] * 100, yg, yg / per]);
      if (oil > 0) rows.push(['iOil', v.oil, oil, oil / per]);
      if (sug > 0) rows.push(['iSugar', v.sugar, sug, sug / per]);
      rows.push(['iTotal', sum * 100, total, total / per]);
      return {
        kpis: [
          { k: 'kFlour', up: 0, v: fl, f: 'n0:g', sub: 'subDough', subV: total, subF: 'n0:g' },
          { k: 'kWater', up: 0, v: wa, f: 'n0:g', sub: st > 0 ? 'subFromStarter' : 'subMl', subV: st > 0 ? sW : wa, subF: 'n0' },
          { k: 'kHyd', up: 0, v: v.hyd, f: 'pct', tone: 'good', sub: cls },
          { k: 'kSalt', up: 0, v: salt, f: 'num1:g', sub: 'subYeast_' + v.ytype, subV: yg, subF: 'num1' }
        ],
        charts: [
          { type: 'donut', t: 'cMix', f: 'n0:g', cf: 'n0:g', center: total, data: mix },
          { type: 'hbars', t: 'cStyles', f: 'pct', data: bars }
        ],
        table: { t: 'tRecipe', cols: ['lIngr', 'lBaker', 'lGrams', balls ? 'lPerBall' : 'lPerBatch'], f: ['key', 'pct', 'num1:g', 'num1:g'], rows: rows },
        note: v.ino > 0 && v.yeast > 0 ? { k: 'nBoth' } : null
      };
    }
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = T;
  else (root.CDTools = root.CDTools || {})[T.id] = T;
})(this);
