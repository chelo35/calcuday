/* CalcuDay tool: Ohm's law and electrical power. Enter any two of voltage, current, resistance and power;
 * the other two follow from V = I·R and P = V·I. Results use SI prefixes (mA, kΩ, MW). */
(function (root) {
  'use strict';
  var F = { /* formula shown under each calculated value, keyed by the given pair */
    VI: { R: '= V ÷ I', P: '= V × I' }, VR: { I: '= V ÷ R', P: '= V² ÷ R' }, VP: { I: '= P ÷ V', R: '= V² ÷ P' },
    IR: { V: '= I × R', P: '= I² × R' }, IP: { V: '= P ÷ I', R: '= P ÷ I²' }, RP: { V: '= √(P × R)', I: '= √(P ÷ R)' } };
  var T = {
    id: 'ohms-law',
    category: 'build',
    inputs: [
      { id: 'V', type: 'number', unit: 'V', min: 0, max: 1e9, step: 0.1, optional: true, def: { _: 12 } },
      { id: 'I', type: 'number', unit: 'A', min: 0, max: 1e9, step: 0.01, optional: true, def: { _: '' } },
      { id: 'R', type: 'number', unit: 'Ω', min: 0, max: 1e12, step: 0.1, optional: true, def: { _: 6 } },
      { id: 'P', type: 'number', unit: 'W', min: 0, max: 1e12, step: 0.1, optional: true, def: { _: '' } }
    ],
    layout: [['V', 'I'], ['R', 'P']],
    compute: function (v) {
      var g = ['V', 'I', 'R', 'P'].filter(function (k) { return +v[k] > 0; });
      if (g.length !== 2) return { error: 'eTwo' };
      var V = +v.V, I = +v.I, R = +v.R, P = +v.P, key = g.join('');
      if (key === 'VI') { R = V / I; P = V * I; }
      else if (key === 'VR') { I = V / R; P = V * V / R; }
      else if (key === 'VP') { I = P / V; R = V * V / P; }
      else if (key === 'IR') { V = I * R; P = I * I * R; }
      else if (key === 'IP') { V = P / I; R = P / (I * I); }
      else { V = Math.sqrt(P * R); I = Math.sqrt(P / R); }
      var kp = function (id, val, f) {
        var given = g.indexOf(id) > -1;
        return given ? { k: 'k' + id, up: 0, v: val, f: f, sub: 'subGiven' } : { k: 'k' + id, up: 0, v: val, f: f, tone: 'good', sub: 'subFx', subV: F[key][id], subF: 'txt' };
      };
      var volts = [5, 12, 24, 48, 120, 230, 400];
      var xs = [], ps = [];
      for (var q = 0; q <= 10; q++) { var u = V * q / 5; xs.push(String(V >= 10 ? Math.round(u) : Math.round(u * 10) / 10)); ps.push(u * u / R); }
      return {
        kpis: [kp('V', V, 'si:V'), kp('I', I, 'si:A'), kp('R', R, 'si:Ω'), kp('P', P, 'si:W')],
        charts: [
          { type: 'diagram', t: 'cCircuit', wide: true, w: 420, h: 230, items: [
            { p: 'path', d: 'M60 100V50H170M270 50H360V190H60V114', k: 'ln', c: 4 },
            { p: 'path', d: 'M170 50l8 -12l16 24l16 -24l16 24l16 -24l16 24l12 -12', k: 'ln', c: 3 },
            { p: 'line', x1: 36, y1: 100, x2: 84, y2: 100, k: 'ln', c: 1 }, { p: 'line', x1: 48, y1: 114, x2: 72, y2: 114, k: 'ln', c: 1 },
            { p: 'text', x: 28, y: 92, s: '+', b: true },
            { p: 'poly', pts: [[351, 112], [369, 112], [360, 128]], k: 'solid', c: 2 },
            { p: 'text', x: 92, y: 113, a: 'start', s: 'V = {v}', v: V, f: 'si:V', c: 1 },
            { p: 'text', x: 220, y: 22, s: 'R = {v}', v: R, f: 'si:Ω', c: 3 },
            { p: 'text', x: 344, y: 150, a: 'end', s: 'I = {v}', v: I, f: 'si:A', c: 2 },
            { p: 'text', x: 220, y: 150, s: 'P = {v}', v: P, f: 'si:W', b: true },
            { p: 'text', x: 210, y: 222, s: 'lHeat' }
          ] },
          { type: 'hbars', t: 'cVolt', f: 'si:A', data: volts.map(function (u) { return { kv: u, kf: 'n0:V', v: P / u, c: Math.abs(u - V) < 1e-9 ? 1 : 2 }; }) },
          { type: 'line', t: 'cPV', f: 'si:W', af: 'cmp', xLabel: 'lVolt', x: xs, series: [{ k: 'lPower', v: ps, c: 1 }] }
        ],
        table: { t: 'tWheel', cols: ['lQty', 'lF1', 'lF2', 'lF3'], f: ['key', 'txt', 'txt', 'txt'], rows: [
          ['qV', 'I × R', 'P ÷ I', '√(P × R)'], ['qI', 'V ÷ R', 'P ÷ V', '√(P ÷ R)'], ['qR', 'V ÷ I', 'V² ÷ P', 'P ÷ I²'], ['qP', 'V × I', 'I² × R', 'V² ÷ R']] }
      };
    }
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = T;
  else (root.CDTools = root.CDTools || {})[T.id] = T;
})(this);
