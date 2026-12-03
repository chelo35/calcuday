/* CalcuDay tool: credit-weighted grade average (GPA) on common national scales, plus the final-exam score needed
 * for a target course grade: needed = (target − current × (1 − w)) ÷ w. Works for "lower is better" scales (DE 1–5). */
(function (root) {
  'use strict';
  var SC = { gpa4: { best: 4, worst: 0 }, p100: { best: 100, worst: 0 }, n20: { best: 20, worst: 0 }, n10: { best: 10, worst: 0 }, de: { best: 1, worst: 5 } };
  var L = function (en, de, fr, es, pt, tr) { return { _: en, de: de, fr: fr, es: es, pt: pt, tr: tr }; };
  var G = [L(4, 1.3, 14.5, 7.5, 8.5, 3.5), L(3.7, 2, 12, 8.2, 7, 3), L(3.3, 2.7, 16, 6, 6.5, 2.5), L(3, 1.7, 9.5, 9, 9, 4), L(4, 3, 13, 5.5, 7.5, 2), L('', '', '', '', '', '')];
  var W = [L(3, 5, 3, 6, 4, 6), L(4, 10, 4, 6, 4, 5), L(3, 5, 2, 4.5, 2, 4), L(3, 6, 2, 6, 4, 7), L(1, 4, 1, 3, 2, 3), L('', '', '', '', '', '')];
  var inputs = [{ id: 'scale', type: 'select', options: ['gpa4', 'p100', 'n20', 'n10', 'de'], def: L('gpa4', 'de', 'n20', 'n10', 'n10', 'gpa4') }];
  for (var i = 1; i <= 6; i++) {
    inputs.push({ id: 'g' + i, type: 'number', min: 0, max: 100, step: 0.1, optional: true, def: G[i - 1] });
    inputs.push({ id: 'w' + i, type: 'number', min: 0, max: 100, step: 0.5, optional: true, def: W[i - 1] });
  }
  inputs.push(
    { id: 'fscale', type: 'select', options: ['p100', 'n20', 'n10', 'de'], def: L('p100', 'de', 'n20', 'n10', 'n10', 'p100') },
    { id: 'cur', type: 'number', min: 0, max: 100, step: 0.1, def: L(82, 2.7, 11.5, 6.2, 5.5, 45) },
    { id: 'fw', type: 'number', unit: '%', min: 1, max: 100, step: 1, def: L(25, 60, 50, 60, 40, 60) },
    { id: 'target', type: 'number', min: 0, max: 100, step: 0.1, def: L(85, 2, 12, 7, 7, 60) },
    { id: 'pass', type: 'number', min: 0, max: 100, step: 0.1, def: L(60, 4, 10, 5, 6, 50) }
  );
  function need(cur, w, t) { return (t - cur * (1 - w)) / w; }
  function status(n, s) { var dir = s.best > s.worst ? 1 : -1; return (n - s.best) * dir > 1e-9 ? 'subImpossible' : (n - s.worst) * dir <= 0 ? 'subSecured' : 'subFeasible'; }
  var T = {
    id: 'gpa',
    category: 'edu',
    inputs: inputs,
    layout: [['scale'], { card: 'c1', rows: [['g1', 'w1']] }, { card: 'c2', rows: [['g2', 'w2']] }, { card: 'c3', rows: [['g3', 'w3']] },
      { g: 'more', closed: true, rows: [{ card: 'c4', rows: [['g4', 'w4']] }, { card: 'c5', rows: [['g5', 'w5']] }, { card: 'c6', rows: [['g6', 'w6']] }] },
      { g: 'final', rows: [['fscale'], ['cur', 'fw'], ['target', 'pass']] }],
    compute: function (v) {
      var s = SC[v.scale], fs = SC[v.fscale], sum = 0, wt = 0, bars = [];
      for (var i = 1; i <= 6; i++) {
        var g = +v['g' + i], w = +v['w' + i];
        if (!(w > 0) || String(v['g' + i]) === '') continue;
        if ((g - s.best) * (s.best > s.worst ? 1 : -1) > 1e-9 || (g - s.worst) * (s.best > s.worst ? 1 : -1) < -1e-9) return { error: 'eScale' };
        sum += g * w; wt += w; bars.push({ k: 'c' + i, v: g, c: 1, w: w });
      }
      var lo = Math.min(fs.best, fs.worst), hi = Math.max(fs.best, fs.worst);
      if (v.cur < lo || v.cur > hi || v.target < lo || v.target > hi || v.pass < lo || v.pass > hi) return { error: 'eFinal' };
      var gpa = wt ? sum / wt : NaN, w = v.fw / 100;
      var nT = need(v.cur, w, v.target), nP = need(v.cur, w, v.pass);
      var bestC = v.cur * (1 - w) + fs.best * w, worstC = v.cur * (1 - w) + fs.worst * w;
      var dir = fs.best > fs.worst ? 1 : -1, xs = [], sg = [], st = [], sp = [], rows = [], steps = 10;
      for (var k = 0; k <= steps; k++) {
        var f = fs.worst + (fs.best - fs.worst) * k / steps, cg = v.cur * (1 - w) + f * w;
        xs.push(String(Math.round(f * 10) / 10).replace('.', v.fscale === 'de' ? ',' : '.'));
        sg.push(cg); st.push(v.target); sp.push(v.pass);
        rows.push([f, cg, (cg - v.target) * dir >= -1e-9 ? 'sTarget' : (cg - v.pass) * dir >= -1e-9 ? 'sPass' : 'sFail']);
      }
      bars.forEach(function (b) { b.c = s.best > s.worst ? (b.v >= (s.best - s.worst) * 0.75 + s.worst ? 1 : b.v >= (s.best - s.worst) * 0.5 + s.worst ? 2 : 3) : (b.v <= 2 ? 1 : b.v <= 3 ? 2 : 3); });
      return {
        kpis: [
          { k: 'kGpa', up: 0, v: gpa, f: 'num', tone: wt ? 'good' : '', sub: 'subCredits', subV: wt, subF: 'num' },
          { k: 'kNeed', up: 0, v: status(nT, fs) === 'subSecured' ? fs.worst : nT, f: 'num1', tone: status(nT, fs) === 'subImpossible' ? 'bad' : 'good', sub: status(nT, fs) },
          { k: 'kNeedPass', up: 0, v: status(nP, fs) === 'subSecured' ? fs.worst : nP, f: 'num1', tone: status(nP, fs) === 'subImpossible' ? 'bad' : '', sub: status(nP, fs) },
          { k: 'kBest', up: 0, v: bestC, f: 'num1', sub: 'subWorst', subV: worstC, subF: 'num1' }
        ],
        charts: [
          { type: 'line', t: 'cFinal', f: 'num', af: 'num1', xLabel: 'lFinalX', wide: true, x: xs, series: [{ k: 'lTargetL', c: 3, v: st }, { k: 'lPassL', c: 4, v: sp }, { k: 'lCourse', c: 1, v: sg }] },
          bars.length ? { type: 'hbars', t: 'cCourses', f: 'num', data: bars } : null
        ].filter(Boolean),
        table: { t: 'tSteps', cols: ['lFinalCol', 'lCourseCol', 'lResult'], f: ['num1', 'num1', 'key'], rows: rows },
        note: wt ? null : { k: 'nNoCourses' }
      };
    }
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = T;
  else (root.CDTools = root.CDTools || {})[T.id] = T;
})(this);
