/* CalcuDay tool: slope converter. One slope in any notation → all others: angle θ (degrees), grade = tan θ × 100 %, per mille,
 * ratio 1 : (1 ÷ tan θ), roof pitch x / 12 = 12 × tan θ, or rise over run. A horizontal distance gives the rise and the
 * length along the slope (run ÷ cos θ). Reference slopes are typical values, not code limits for every country. */
(function (root) {
  'use strict';
  var D = Math.PI / 180;
  var REF = [['refRamp', 100 / 12], ['refDrain', 1], ['refRoad', 8], ['refRoof', 46.6], ['refStair', 62.5]];
  var T = {
    id: 'slope-converter',
    category: 'build',
    inputs: [
      { id: 'mode', type: 'select', options: ['pct', 'deg', 'ratio', 'pitch', 'pm', 'rr'], def: { _: 'pct', tr: 'deg' } },
      { id: 'val', type: 'number', min: 0, max: 1e6, step: 0.1, def: { _: 8.33, de: 2, fr: 5, es: 6, pt: 30, tr: 33 } },
      { id: 'rise', type: 'number', min: 0, max: 1e7, step: 0.01, def: { _: 1 } },
      { id: 'run', type: 'number', min: 0, max: 1e7, step: 0.01, def: { _: 12, de: 4, fr: 10, es: 6, pt: 4, tr: 5 } }
    ],
    layout: [['mode'], ['val'], ['rise', 'run']],
    compute: function (v) {
      var x = +v.val, g; /* g = rise / run */
      if (v.mode === 'pct') g = x / 100;
      else if (v.mode === 'pm') g = x / 1000;
      else if (v.mode === 'deg') { if (x >= 90) return { error: 'eDeg' }; g = Math.tan(x * D); }
      else if (v.mode === 'ratio') { if (!(x > 0)) return { error: 'eRatio' }; g = 1 / x; }
      else if (v.mode === 'pitch') g = x / 12;
      else { if (!(v.run > 0)) return { error: 'eRun' }; g = v.rise / v.run; }
      var th = Math.atan(g) / D, run = v.mode === 'rr' ? +v.run : +v.run, rise = v.mode === 'rr' ? +v.rise : run * g, len = Math.sqrt(run * run + rise * rise);
      var W = 320, H = 190, pad = 30, sx = W - 2 * pad, sy = H - 2 * pad, k = g > 0 ? Math.min(sx, sy / g) : sx, w = k, h = k * g;
      var x0 = pad, y0 = H - pad, x1 = pad + w, y1 = y0 - h;
      var items = [
        { p: 'poly', pts: [[x0, y0], [x1, y0], [x1, y1]], c: 4 },
        { p: 'line', x1: x0, y1: y0, x2: x1, y2: y1, k: 'ln', c: 4 },
        { p: 'text', x: (x0 + x1) / 2, y: y0 + 18, s: 'dRun', v: run, f: 'num' },
        { p: 'text', x: x1 + 6, y: (y0 + y1) / 2 + 4, s: 'dRise', v: rise, f: 'num', a: 'start' },
        { p: 'text', x: x0 + 40, y: y0 - 8, v: th, f: 'num:°', b: true, a: 'start' }
      ];
      var bars = REF.map(function (r) { return { k: r[0], v: r[1], c: 6 }; });
      bars.push({ k: 'lYours', v: g * 100, c: 4 }); bars.sort(function (a, b) { return a.v - b.v; });
      var rows = REF.concat([['lYours', g * 100]]).map(function (r) { var gg = r[1] / 100, t = Math.atan(gg) / D; return [r[0], t, r[1], gg > 0 ? 1 / gg : null, gg * 12]; });
      return {
        kpis: [
          { k: 'kDeg', up: 0, v: th, f: 'num:°', tone: 'good', sub: 'subRad', subV: th * D, subF: 'num' },
          { k: 'kPct', up: 0, v: g * 100, f: 'pct2', sub: 'subPm', subV: g * 1000, subF: 'num1:‰' },
          { k: 'kRatio', up: 0, v: g > 0 ? 1 / g : null, f: 'num', sub: 'subPitch', subV: g * 12, subF: 'num' },
          { k: 'kLen', up: 0, v: len, f: 'num', sub: 'subRise', subV: rise, subF: 'num' }
        ],
        charts: [
          { type: 'diagram', t: 'cTri', w: W, h: H, items: items },
          { type: 'hbars', t: 'cRef', f: 'pct', data: bars }
        ],
        table: { t: 'tRef', cols: ['lSlope', 'lDeg', 'lPct', 'lRatio', 'lPitch'], f: ['key', 'num1:°', 'pct', 'num1', 'num1'], rows: rows },
        note: g > 1 ? { k: 'nSteep' } : null
      };
    }
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = T;
  else (root.CDTools = root.CDTools || {})[T.id] = T;
})(this);
