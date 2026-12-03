/* CalcuDay tool: descriptive statistics for a pasted list of numbers. Mean, median, quartiles, sample or population
 * standard deviation, standard error and a Student-t confidence interval for the mean (df = n − 1). */
(function (root) {
  'use strict';
  /* "12, 15; 18\n1,5" → numbers. A single comma inside a token is a decimal comma; several commas separate values. */
  function parse(str) {
    var out = [], bad = 0;
    String(str).replace(/[;\t\r\n|]+/g, ' ').split(/\s+/).forEach(function (tok) {
      tok = tok.replace(/^,+|,+$/g, ''); if (!tok) return;
      var parts = (tok.match(/,/g) || []).length > 1 && tok.indexOf('.') < 0 ? tok.split(',') : [tok];
      parts.forEach(function (p) {
        if (!p) return;
        var c = p.lastIndexOf(','), d = p.lastIndexOf('.');
        if (c > -1 && d > -1) p = c > d ? p.replace(/\./g, '').replace(',', '.') : p.replace(/,/g, '');
        else if (c > -1) p = p.replace(',', '.');
        var n = Number(p.replace(/^\+/, '').replace('−', '-'));
        if (isFinite(n) && p !== '') out.push(n); else bad++;
      });
    });
    return { x: out, bad: bad };
  }
  /* regularized incomplete beta (continued fraction, Numerical Recipes) for the Student-t CDF */
  function lgam(x) {
    var c = [76.18009172947146, -86.50532032941677, 24.01409824083091, -1.231739572450155, 0.1208650973866179e-2, -0.5395239384953e-5];
    var y = x, t = x + 5.5, s = 1.000000000190015; t -= (x + 0.5) * Math.log(t);
    for (var j = 0; j < 6; j++) s += c[j] / ++y;
    return -t + Math.log(2.5066282746310005 * s / x);
  }
  function cf(a, b, x) {
    var qab = a + b, qap = a + 1, qam = a - 1, c = 1, d = 1 - qab * x / qap; if (Math.abs(d) < 1e-30) d = 1e-30; d = 1 / d; var h = d;
    for (var m = 1; m <= 200; m++) {
      var m2 = 2 * m, aa = m * (b - m) * x / ((qam + m2) * (a + m2));
      d = 1 + aa * d; if (Math.abs(d) < 1e-30) d = 1e-30; c = 1 + aa / c; if (Math.abs(c) < 1e-30) c = 1e-30; d = 1 / d; h *= d * c;
      aa = -(a + m) * (qab + m) * x / ((a + m2) * (qap + m2));
      d = 1 + aa * d; if (Math.abs(d) < 1e-30) d = 1e-30; c = 1 + aa / c; if (Math.abs(c) < 1e-30) c = 1e-30; d = 1 / d;
      var del = d * c; h *= del; if (Math.abs(del - 1) < 3e-12) break;
    }
    return h;
  }
  function ibeta(a, b, x) {
    if (x <= 0) return 0; if (x >= 1) return 1;
    var bt = Math.exp(lgam(a + b) - lgam(a) - lgam(b) + a * Math.log(x) + b * Math.log(1 - x));
    return x < (a + 1) / (a + b + 2) ? bt * cf(a, b, x) / a : 1 - bt * cf(b, a, 1 - x) / b;
  }
  function tcdf(t, df) { var p = 0.5 * ibeta(df / 2, 0.5, df / (df + t * t)); return t > 0 ? 1 - p : p; }
  function tinv(p, df) { var lo = 0, hi = 1000; for (var i = 0; i < 80; i++) { var m = (lo + hi) / 2; if (tcdf(m, df) < p) lo = m; else hi = m; } return (lo + hi) / 2; }
  function q(s, p) { var h = (s.length - 1) * p, i = Math.floor(h); return s[i] + (h - i) * ((s[i + 1] !== undefined ? s[i + 1] : s[i]) - s[i]); }
  function nice(r) { var e = Math.pow(10, Math.floor(Math.log10(r))), f = r / e; return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10) * e; }

  var T = {
    id: 'statistics',
    category: 'edu',
    inputs: [
      { id: 'data', type: 'area', rows: 4, maxlength: 20000, def: { _: '72 85 90 66 78 88 95 70 81 84 77 92' } },
      { id: 'kind', type: 'select', options: ['sample', 'pop'], def: { _: 'sample' } },
      { id: 'conf', type: 'select', options: ['90', '95', '99'], def: { _: '95' } }
    ],
    layout: [['data'], ['kind', 'conf']],
    compute: function (v) {
      var P = parse(v.data), x = P.x, n = x.length;
      if (P.bad) return { error: 'eData' };
      if (n < 2) return { error: 'eFew' };
      var s = x.slice().sort(function (a, b) { return a - b; }), sum = 0, i;
      for (i = 0; i < n; i++) sum += x[i];
      var mean = sum / n, ss = 0;
      for (i = 0; i < n; i++) ss += (x[i] - mean) * (x[i] - mean);
      var varS = ss / (n - 1), varP = ss / n, sdS = Math.sqrt(varS), pop = v.kind === 'pop';
      var sd = pop ? Math.sqrt(varP) : sdS, vr = pop ? varP : varS;
      var se = sdS / Math.sqrt(n), cl = +v.conf / 100, tc = tinv(1 - (1 - cl) / 2, n - 1), me = tc * se;
      var med = q(s, 0.5), q1 = q(s, 0.25), q3 = q(s, 0.75), min = s[0], max = s[n - 1];
      /* dot plot with mean, CI band and ±1 SD */
      var W = 560, x0 = 30, x1 = W - 30, span = max - min || 1, X = function (val) { return x0 + (val - min) / span * (x1 - x0); };
      var yb = 150, items = [{ p: 'line', x1: x0 - 10, y1: yb, x2: x1 + 10, y2: yb, k: 'ground' }];
      items.push({ p: 'poly', pts: [[X(Math.max(min, mean - me)), 40], [X(Math.min(max, mean + me)), 40], [X(Math.min(max, mean + me)), yb], [X(Math.max(min, mean - me)), yb]], c: 2 });
      [mean - sd, mean + sd].forEach(function (z) { if (z >= min && z <= max) items.push({ p: 'line', x1: X(z), y1: 52, x2: X(z), y2: yb, k: 'dim' }); });
      var stack = {};
      s.forEach(function (val) { var key = Math.round(X(val) / 9); stack[key] = (stack[key] || 0) + 1; items.push({ p: 'circle', cx: X(val), cy: yb - 8 - (stack[key] - 1) * 13, r: 5.5, k: 'solid', c: 1 }); });
      items.push({ p: 'line', x1: X(mean), y1: 28, x2: X(mean), y2: yb, k: 'ln', c: 3 });
      items.push({ p: 'text', x: X(mean), y: 20, s: 'lMeanD', v: mean, f: 'num', c: 3, b: true });
      items.push({ p: 'text', x: x0, y: yb + 26, a: 'start', v: min, f: 'num' });
      items.push({ p: 'text', x: x1, y: yb + 26, a: 'end', v: max, f: 'num' });
      items.push({ p: 'text', x: W / 2, y: yb + 50, s: 'lBand', v: +v.conf, f: 'num', c: 2 });
      /* histogram with round bin edges */
      var k = Math.min(10, Math.max(3, Math.ceil(Math.sqrt(n)))), w = nice(span / k), b0 = Math.floor(min / w) * w, bins = [];
      for (var e = b0; e <= max + 1e-9; e += w) bins.push({ kf: 'num', kv: Math.round(e * 1e6) / 1e6, kv2: Math.round((e + w) * 1e6) / 1e6, v: 0, c: 1 });
      x.forEach(function (val) { var bi = Math.min(bins.length - 1, Math.floor((val - b0) / w + 1e-9)); bins[bi].v++; });
      bins.forEach(function (b) { if (b.kv <= mean && mean < b.kv2) b.c = 3; });
      var rows = [['rN', n], ['rSum', sum], ['rMean', mean], ['rMedian', med], ['rMin', min], ['rMax', max], ['rRange', max - min], ['rQ1', q1], ['rQ3', q3], ['rIQR', q3 - q1],
        ['rVarS', varS], ['rSdS', sdS], ['rVarP', varP], ['rSdP', Math.sqrt(varP)], ['rSE', se], ['rT', tc], ['rLo', mean - me], ['rHi', mean + me], ['rCV', mean ? sd / Math.abs(mean) * 100 : NaN]];
      return {
        kpis: [
          { k: 'kMean', up: 0, v: mean, f: 'num', sub: 'subN', subV: n, subF: 'n0' },
          { k: pop ? 'kSdP' : 'kSdS', up: 0, v: sd, f: 'num', sub: 'subVar', subV: vr, subF: 'num' },
          { k: 'kCI', up: 0, v: me, f: 'pm', tone: 'good', sub: 'subCI', subV: mean - me, subV2: mean + me, subF: 'num' },
          { k: 'kMedian', up: 0, v: med, f: 'num', sub: 'subRange', subV: min, subV2: max, subF: 'num' }
        ],
        charts: [
          { type: 'diagram', t: 'cDots', wide: true, w: W, h: 210, items: items },
          { type: 'hbars', t: 'cHist', f: 'n0', data: bins }
        ],
        table: { t: 'tStats', cols: ['lStat', 'lValue'], f: ['key', 'num'], rows: rows },
        note: pop ? { k: 'nPop' } : null
      };
    }
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = T;
  else (root.CDTools = root.CDTools || {})[T.id] = T;
})(this);
