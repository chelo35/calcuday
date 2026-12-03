/* CalcuDay tool: straight stair geometry. Risers = ceil(floor-to-floor height ÷ max riser), equal riser heights,
 * tread depth from the step rule 2R + G (Blondel, 63 cm / 25 in) unless given, then run, pitch angle and stringer length. */
(function (root) {
  'use strict';
  var PRE = {
    metric: { height: 280, maxRiser: 18, step: 63, _u: { height: 'cm', maxRiser: 'cm', tread: 'cm', step: 'cm' } },
    us: { height: 108, maxRiser: 7.5, step: 25.5, _u: { height: 'in', maxRiser: 'in', tread: 'in', step: 'in' } }
  };
  var m = function (u, x) { return { _: u, de: x, fr: x, es: x, pt: x, tr: x }; };
  function geo(H, n, Gin, step) {
    var R = H / n, G = Gin > 0 ? Gin : step - 2 * R, run = (n - 1) * G;
    return { n: n, R: R, G: G, run: run, ang: Math.atan2(R, G) * 180 / Math.PI, rule: 2 * R + G, str: Math.sqrt(H * H + run * run) };
  }
  var T = {
    id: 'stairs',
    category: 'build',
    presets: PRE,
    inputs: [
      { id: 'sys', type: 'select', preset: true, options: ['metric', 'us'], def: m('us', 'metric') },
      { id: 'height', type: 'number', unit: 'cm', min: 10, max: 10000, step: 0.5, def: m(108, 280) },
      { id: 'maxRiser', type: 'number', unit: 'cm', min: 1, max: 100, step: 0.25, def: m(7.5, 18) },
      { id: 'tread', type: 'number', unit: 'cm', min: 0, max: 200, step: 0.5, optional: true, def: { _: '' } },
      { id: 'step', type: 'number', unit: 'cm', min: 1, max: 200, step: 0.5, def: m(25.5, 63) }
    ],
    layout: [['sys'], ['height', 'maxRiser'], ['tread', 'step']],
    compute: function (v) {
      var us = v.sys === 'us', u = us ? 'in' : 'cm', lf = 'num:' + u, H = v.height;
      var n = Math.max(2, Math.ceil(H / v.maxRiser - 1e-9)), s = geo(H, n, +v.tread, v.step);
      if (!(s.G > 0)) return { error: 'eTread' };
      var ok = s.ang >= 30 && s.ang <= 37.5;
      /* side profile, scaled into a 460 × 260 box */
      var x0 = 60, yb = 200, sc = Math.min(340 / Math.max(s.run, 1), 175 / H), r = s.R * sc, g = s.G * sc, xe = x0 + s.run * sc, yt = yb - H * sc;
      var pts = [[x0, yb]], x = x0, y = yb;
      for (var i = 0; i < n; i++) { y -= r; pts.push([x, y]); if (i < n - 1) { x += g; pts.push([x, y]); } }
      pts.push([xe + 34, yt], [xe + 34, yb]);
      var items = [
        { p: 'line', x1: 20, y1: yb, x2: 450, y2: yb, k: 'ground' },
        { p: 'poly', pts: pts, c: 1 },
        { p: 'line', x1: x0, y1: yb, x2: x0, y2: yb - r, k: 'ln', c: 3 },
        { p: 'line', x1: x0, y1: yb - r, x2: x0 + g, y2: yb - r, k: 'ln', c: 2 },
        { p: 'line', x1: x0, y1: yb, x2: xe, y2: yt, k: 'dim' },
        { p: 'line', x1: x0 - 18, y1: yb, x2: x0 - 18, y2: yt, k: 'dim' },
        { p: 'text', x: x0 - 26, y: (yb + yt) / 2, r: -90, v: H, f: lf, b: true },
        { p: 'line', x1: x0, y1: yb + 16, x2: xe, y2: yb + 16, k: 'dim' },
        { p: 'text', x: (x0 + xe) / 2, y: yb + 42, s: 'lRunD', v: s.run, f: lf, b: true },
        { p: 'text', x: x0 + 6, y: yt + 16, a: 'start', s: 'R = {v}', v: s.R, f: lf, c: 3 },
        { p: 'text', x: x0 + 6, y: yt + 40, a: 'start', s: 'G = {v}', v: s.G, f: lf, c: 2 },
        { p: 'text', x: xe - 8, y: yb - 12, a: 'end', s: 'α = {v}', v: s.ang, f: 'num1:°', c: 1 }
      ];
      var alt = [];
      for (var k = Math.max(2, n - 2); k <= n + 2; k++) { var a = geo(H, k, +v.tread, v.step); alt.push([a.n, a.R, a.G, a.ang, a.run, a.rule]); }
      return {
        kpis: [
          { k: 'kSteps', up: 0, v: n, f: 'n0', sub: 'subTreads', subV: n - 1, subF: 'n0' },
          { k: 'kRiser', up: 0, v: s.R, f: lf, sub: 'subTread', subV: s.G, subF: lf },
          { k: 'kAngle', up: 0, v: s.ang, f: 'num1:°', tone: ok ? 'good' : '', sub: ok ? 'subComfort' : s.ang > 37.5 ? 'subSteep' : 'subShallow' },
          { k: 'kRun', up: 0, v: s.run, f: lf, sub: 'subStringer', subV: s.str, subF: lf }
        ],
        charts: [
          { type: 'diagram', t: 'cProfile', wide: true, w: 460, h: 260, items: items },
          { type: 'hbars', t: 'cRule', f: lf, data: [{ k: 'l2RG', v: s.rule, c: 1 }, { k: 'lTarget', v: v.step, c: 4 }, { k: 'lMaxR', v: v.maxRiser, c: 4 }, { k: 'lRiserH', v: s.R, c: 3 }] }
        ],
        table: { t: 'tAlt', cols: ['lRisers', 'lRiserCol', 'lTreadD', 'lAngle', 'lRunL', 'lRule'], f: ['n0', lf, lf, 'num1:°', lf, lf], rows: alt }
      };
    }
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = T;
  else (root.CDTools = root.CDTools || {})[T.id] = T;
})(this);
