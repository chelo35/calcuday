/* CalcuDay tool: cable cross-section from current-carrying capacity and voltage drop.
 * Metric mode picks IEC sizes (mm²) and shows the nearest AWG; US mode picks AWG/kcmil and shows mm².
 * Drop: ΔU = k · L · I · ρ · cosφ / A, k = 2 (single phase / DC) or √3 (three phase); ρ at ~70 °C.
 * Ampacity: IEC 60364-5-52 method C (clipped direct, PVC), 2 or 3 loaded conductors; NEC 310.16 75 °C column. */
(function (root) {
  'use strict';
  var PRE = { metric: { volt: 230, len: 30, _u: { len: 'm' } }, us: { volt: 120, len: 75, _u: { len: 'ft' } } };
  var RHO = { cu: 0.0209, al: 0.0339 };
  var IEC = { a: [1.5, 2.5, 4, 6, 10, 16, 25, 35, 50, 70, 95, 120, 150, 185, 240],
    cu2: [19.5, 27, 36, 46, 63, 85, 112, 138, 168, 213, 258, 299, 344, 392, 461], cu3: [17.5, 24, 32, 41, 57, 76, 96, 119, 144, 184, 223, 259, 299, 341, 403],
    al2: [0, 21, 28, 36, 49, 66, 83, 103, 125, 160, 195, 226, 261, 298, 352], al3: [0, 18.5, 25, 32, 44, 59, 73, 90, 110, 140, 170, 197, 227, 259, 305] };
  var AWG = { n: ['14 AWG', '12 AWG', '10 AWG', '8 AWG', '6 AWG', '4 AWG', '3 AWG', '2 AWG', '1 AWG', '1/0 AWG', '2/0 AWG', '3/0 AWG', '4/0 AWG', '250 kcmil', '300 kcmil', '350 kcmil', '500 kcmil'],
    a: [2.08, 3.31, 5.26, 8.37, 13.3, 21.2, 26.7, 33.6, 42.4, 53.5, 67.4, 85, 107, 127, 152, 177, 253],
    cu: [15, 20, 30, 50, 65, 85, 100, 115, 130, 150, 175, 200, 230, 255, 285, 310, 380],
    al: [0, 15, 25, 40, 50, 65, 75, 90, 100, 120, 135, 155, 180, 205, 230, 250, 310] };
  var nearestAwg = function (a) { var b = 0; AWG.a.forEach(function (x, i) { if (Math.abs(Math.log(x / a)) < Math.abs(Math.log(AWG.a[b] / a))) b = i; }); return AWG.n[b]; };
  var T = {
    id: 'cable-size',
    category: 'build',
    presets: PRE,
    inputs: [
      { id: 'sys', type: 'select', preset: true, options: ['metric', 'us'], def: { _: 'us', de: 'metric', fr: 'metric', es: 'metric', pt: 'metric', tr: 'metric' } },
      { id: 'phase', type: 'select', options: ['p1', 'p3', 'dc'], def: { _: 'p1' } },
      { id: 'volt', type: 'number', unit: 'V', min: 1, max: 100000, def: { _: 120, de: 230, fr: 230, es: 230, pt: 220, tr: 230 } },
      { id: 'load', type: 'number', min: 0.01, max: 1e7, step: 0.5, def: { _: 15, de: 16, fr: 16, es: 16, pt: 20, tr: 16 } },
      { id: 'loadU', type: 'select', options: ['A', 'W', 'kW'], labels: { A: 'A', W: 'W', kW: 'kW' }, def: { _: 'A' } },
      { id: 'pf', type: 'number', min: 0.1, max: 1, step: 0.01, def: { _: 1 } },
      { id: 'len', type: 'number', unit: 'm', min: 0.1, max: 100000, step: 1, def: { _: 75, de: 30, fr: 30, es: 30, pt: 30, tr: 30 } },
      { id: 'mat', type: 'select', options: ['cu', 'al'], def: { _: 'cu' } },
      { id: 'maxDrop', type: 'number', unit: '%', min: 0.1, max: 20, step: 0.1, def: { _: 3, pt: 4, tr: 1.5 } }
    ],
    layout: [['sys'], ['phase', 'volt'], ['load', 'loadU'], ['len', 'mat'], ['maxDrop', 'pf']],
    compute: function (v) {
      var us = v.sys === 'us', p3 = v.phase === 'p3', dc = v.phase === 'dc', cos = dc ? 1 : v.pf;
      var I = v.loadU === 'A' ? v.load : v.load * (v.loadU === 'kW' ? 1000 : 1) / (v.volt * (p3 ? Math.sqrt(3) : 1) * cos);
      if (!(I > 0) || !(v.len > 0)) return { error: 'invalid' };
      var Lm = us ? v.len * 0.3048 : v.len, k = p3 ? Math.sqrt(3) : 2, rho = RHO[v.mat];
      var dropV = function (A) { return k * Lm * I * rho * cos / A; }, pct = function (A) { return dropV(A) / v.volt * 100; };
      var Amin = k * Lm * I * rho * cos / (v.maxDrop / 100 * v.volt);
      var list = us ? AWG.a.map(function (a, i) { return { a: a, n: AWG.n[i], amp: AWG[v.mat][i] }; })
        : IEC.a.map(function (a, i) { return { a: a, amp: IEC[v.mat + (p3 ? '3' : '2')][i] }; });
      list = list.filter(function (x) { return x.amp > 0; });
      var pick = -1;
      for (var i = 0; i < list.length; i++) if (list[i].amp >= I && pct(list[i].a) <= v.maxDrop) { pick = i; break; }
      if (pick < 0) return { error: 'eTooBig' };
      var c = list[pick], loss = (p3 ? 3 : 2) * I * I * rho * Lm / c.a;
      var szF = us ? 'txt' : 'num:mm²', sz = function (x) { return us ? x.n : x.a; };
      var lo = Math.max(0, pick - 3), hi = Math.min(list.length, lo + 6);
      var bars = list.slice(lo, hi).map(function (x, j) {
        var ok = x.amp >= I && pct(x.a) <= v.maxDrop;
        return us ? { k: x.n, v: pct(x.a), c: lo + j === pick ? 1 : ok ? 2 : 3 } : { kv: x.a, kf: 'num:mm²', v: pct(x.a), c: lo + j === pick ? 1 : ok ? 2 : 3 };
      });
      var smaller = list[Math.max(0, pick - 1)], xs = [], s1 = [], s2 = [], s3 = [];
      for (var q = 0; q <= 10; q++) {
        var d = v.len * q / 5, f = d / v.len;
        xs.push(String(Math.round(d))); s1.push(pct(c.a) * f); s3.push(v.maxDrop);
        if (pick > 0) s2.push(pct(smaller.a) * f);
      }
      var series = [{ k: 'lLimit', v: s3, c: 3 }]; if (pick > 0) series.push({ k: 'lSmaller', v: s2, c: 4 }); series.push({ k: 'lPick', v: s1, c: 1 });
      return {
        kpis: [
          { k: 'kSize', up: 1, v: sz(c), f: szF, sub: 'subEq', subV: us ? c.a : nearestAwg(c.a), subF: us ? 'num:mm²' : 'txt' },
          { k: 'kDrop', up: -1, v: pct(c.a), f: 'pct2', tone: 'good', sub: 'subDropV', subV: dropV(c.a), subF: 'num:V' },
          { k: 'kAmp', up: 1, v: c.amp, f: 'n0:A', sub: 'subI', subV: I, subF: 'num:A' },
          { k: 'kLoss', up: -1, v: loss, f: 'n0:W', sub: 'subMin', subV: Amin, subF: 'num:mm²' }
        ],
        charts: [
          { type: 'hbars', t: 'cDrop', f: 'pct', data: bars },
          { type: 'line', t: 'cLen', f: 'pct', af: 'num1', xLabel: 'lLen', x: xs, series: series }
        ],
        table: { t: 'tSizes', cols: ['lSize', 'lEq', 'lAmpC', 'lDropV', 'lDropPct', 'lStatus'], f: [szF, us ? 'num:mm²' : 'txt', 'n0:A', 'num:V', 'pct', 'key'],
          rows: list.map(function (x, j) {
            var st = j === pick ? 'sPick' : x.amp < I ? 'sHot' : pct(x.a) > v.maxDrop ? 'sDrop' : 'sOk';
            return [sz(x), us ? x.a : nearestAwg(x.a), x.amp, dropV(x.a), pct(x.a), st];
          }).slice(Math.max(0, pick - 4), pick + 5) }
      };
    }
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = T;
  else (root.CDTools = root.CDTools || {})[T.id] = T;
})(this);
