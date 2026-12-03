/* CalcuDay tool: Room air-conditioner size (BTU/h) and heating load (W).
 * Cooling: 20 BTU/h per ft² at 8 ft ceiling, scaled by height, sun, insulation, climate; +600 per extra person, +4,000 kitchen.
 * Heating: volume (m³) × loss factor (W/m³K by insulation) × (20 °C − outdoor design temperature). */
(function (root) {
  'use strict';
  var PRE = {
    metric: { area: 20, height: 2.6, outT: -5, _u: { area: 'm²', height: 'm', outT: '°C' } },
    us: { area: 220, height: 8, outT: 20, _u: { area: 'ft²', height: 'ft', outT: '°F' } }
  };
  var SUN = { shade: -0.1, normal: 0, sunny: 0.1 }, INS = { good: -0.1, avg: 0, poor: 0.15 }, CLIM = { mild: -0.1, warm: 0, hot: 0.15 };
  var LOSS = { good: 0.6, avg: 0.9, poor: 1.3 };
  // split units sold in metric markets vs US window/mini-split sizes
  var SIZES = { metric: [7000, 9000, 12000, 18000, 24000, 30000, 36000, 48000], us: [5000, 6000, 8000, 10000, 12000, 14000, 18000, 24000, 30000, 36000] };
  var unitFor = function (b, sys) { var L = SIZES[sys] || SIZES.metric; for (var i = 0; i < L.length; i++) if (L[i] >= b) return L[i]; return Math.ceil(b / 12000) * 12000; };
  function load(v, area) {
    var us = v.sys === 'us', ft2 = us ? area : area * 10.7639, ft = us ? v.height : v.height * 3.28084;
    var room = ft2 * 20 * (ft / 8) * (1 + SUN[v.sun] + INS[v.insul] + CLIM[v.climate]);
    var people = Math.max(0, v.people - 2) * 600, kitchen = v.kitchen === 'yes' ? 4000 : 0;
    var m2 = us ? area / 10.7639 : area, hm = us ? v.height / 3.28084 : v.height, outC = us ? (v.outT - 32) * 5 / 9 : v.outT;
    var heat = Math.max(0, m2 * hm * LOSS[v.insul] * (20 - outC));
    return { room: room, people: people, kitchen: kitchen, btu: room + people + kitchen, heat: heat };
  }
  var T = {
    id: 'ac-btu',
    category: 'energy',
    presets: PRE,
    inputs: [
      { id: 'sys', type: 'select', preset: true, options: ['metric', 'us'], def: { _: 'us', de: 'metric', fr: 'metric', es: 'metric', pt: 'metric', tr: 'metric' } },
      { id: 'area', type: 'number', unit: 'm²', min: 1, max: 100000, def: { _: 220, de: 20, fr: 20, es: 20, pt: 20, tr: 20 } },
      { id: 'height', type: 'number', unit: 'm', min: 1, max: 30, step: 0.1, def: { _: 8, de: 2.6, fr: 2.5, es: 2.6, pt: 2.7, tr: 2.7 } },
      { id: 'sun', type: 'select', options: ['shade', 'normal', 'sunny'], def: { _: 'normal', es: 'sunny', pt: 'sunny', tr: 'sunny' } },
      { id: 'insul', type: 'select', options: ['good', 'avg', 'poor'], def: { _: 'avg' } },
      { id: 'climate', type: 'select', options: ['mild', 'warm', 'hot'], def: { _: 'warm', de: 'mild', fr: 'mild', pt: 'hot' } },
      { id: 'people', type: 'number', min: 0, max: 500, def: { _: 2 } },
      { id: 'kitchen', type: 'select', options: ['no', 'yes'], def: { _: 'no' } },
      { id: 'outT', type: 'number', unit: '°C', min: -60, max: 60, def: { _: 20, de: -12, fr: -7, es: -2, pt: 8, tr: -3 } },
      { id: 'hours', type: 'number', unit: 'day', min: 0, max: 24, step: 0.5, def: { _: 8, de: 4, fr: 5, es: 6, pt: 8, tr: 7 } },
      { id: 'days', type: 'number', unit: 'dmo', min: 0, max: 366, def: { _: 120, de: 45, fr: 60, es: 100, pt: 180, tr: 100 } },
      { id: 'cop', type: 'number', min: 1, max: 12, step: 0.1, def: { _: 4 } },
      { id: 'price', type: 'number', unit: 'cur', min: 0, max: 1e4, step: 0.01, def: { _: 0.18, de: 0.36, fr: 0.25, es: 0.25, pt: 0.85, tr: 3.2 } },
      { id: 'cur', type: 'select', options: ['USD', 'EUR', 'GBP', 'TRY', 'BRL', 'MXN', 'CHF', 'CAD', 'AUD', 'INR'], def: { _: 'USD', de: 'EUR', fr: 'EUR', es: 'EUR', pt: 'BRL', tr: 'TRY' } }
    ],
    layout: [['sys'], ['area', 'height'], ['sun', 'insul'], ['climate', 'people'], ['kitchen', 'outT'],
      { g: 'run', rows: [['hours', 'days'], ['cop', 'price'], ['cur']] }],
    compute: function (v) {
      if (!(v.area > 0) || !(v.height > 0) || !SUN.hasOwnProperty(v.sun)) return { error: 'invalid' };
      var L = load(v, v.area), kw = L.btu / 3412.14, unit = unitFor(L.btu, v.sys);
      var kwh = kw * v.hours * v.days * 0.7 / v.cop;
      var ref = v.sys === 'us' ? [100, 150, 200, 250, 300, 400, 500, 700, 1000] : [10, 15, 20, 25, 30, 40, 50, 70, 100];
      return {
        kpis: [
          { k: 'kCool', up: 0, v: L.btu, f: 'n0:BTU/h', sub: 'subKw', subV: kw, subF: 'num1:kW' },
          { k: 'kUnit', up: 0, v: unit, f: 'n0:BTU/h', tone: 'good', sub: 'subUnitKw', subV: unit / 3412.14, subF: 'num1:kW' },
          { k: 'kHeat', up: 0, v: L.heat, f: 'n0:W', sub: 'subHeatBtu', subV: L.heat * 3.41214, subF: 'n0:BTU/h' },
          { k: 'kCost', up: -1, v: kwh * v.price, f: 'cur', sub: 'subKwh', subV: kwh, subF: 'n0:kWh' }
        ],
        charts: [
          { type: 'donut', t: 'cLoad', f: 'n0:BTU/h', cf: 'cmp', cl: 'lBtu', center: L.btu, data: [{ k: 'lRoom', v: L.room, c: 1 }, { k: 'lPeople', v: L.people, c: 2 }, { k: 'lKitchen', v: L.kitchen, c: 3 }].filter(function (d) { return d.v > 0; }) },
          { type: 'hbars', t: 'cPower', f: 'n0:W', data: [{ k: 'lCoolW', v: kw * 1000, c: 2 }, { k: 'lHeatW', v: L.heat, c: 3 }, { k: 'lElecW', v: kw * 1000 / v.cop, c: 1 }] }
        ],
        table: { t: 'tRef', cols: ['lArea', 'lCoolNeed', 'lUnitSize', 'lHeatNeed'], f: [v.sys === 'us' ? 'n0:ft²' : 'n0:m²', 'n0:BTU/h', 'n0:BTU/h', 'n0:W'],
          rows: ref.map(function (a) { var x = load(v, a); return [a, x.btu, unitFor(x.btu, v.sys), x.heat]; }) }
      };
    }
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = T;
  else (root.CDTools = root.CDTools || {})[T.id] = T;
})(this);
