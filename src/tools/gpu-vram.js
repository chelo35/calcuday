/* CalcuDay tool: GPU VRAM for running or fine-tuning an LLM, GPU count and cloud cost.
 * VRAM = (weights + KV cache + training state) × (1 + overhead). Card prices are median on-demand
 * USD per GPU-hour (Dec 2026) and stay editable. */
(function (root) {
  'use strict';
  var GPU = {
    'a100-40': { name: 'A100 40GB', gpuMem: 40, gpuPrice: 1.76, bw: 1.555 },
    'a100-80': { name: 'A100 80GB', gpuMem: 80, gpuPrice: 1.79, bw: 2.0 },
    h100: { name: 'H100 80GB', gpuMem: 80, gpuPrice: 3.49, bw: 3.35 },
    h200: { name: 'H200 141GB', gpuMem: 141, gpuPrice: 4.44, bw: 4.8 },
    b200: { name: 'B200 180GB', gpuMem: 180, gpuPrice: 6.82, bw: 8.0 },
    l40s: { name: 'L40S 48GB', gpuMem: 48, gpuPrice: 1.5, bw: 0.864 },
    rtx4090: { name: 'RTX 4090 24GB', gpuMem: 24, gpuPrice: 0.48, bw: 1.008 },
    rtx5090: { name: 'RTX 5090 32GB', gpuMem: 32, gpuPrice: 0.72, bw: 1.792 }
  };
  var MODEL = {
    m7: { params: 7, layers: 32, kvdim: 1024 }, m14: { params: 14, layers: 48, kvdim: 1024 }, m32: { params: 32, layers: 64, kvdim: 1024 },
    m70: { params: 70, layers: 80, kvdim: 1024 }, m405: { params: 405, layers: 126, kvdim: 1024 }
  };
  var BYTES = { fp32: 4, fp16: 2, fp8: 1, int4: 0.5625 };
  var presets = {}, glabels = {};
  Object.keys(MODEL).forEach(function (k) { presets[k] = MODEL[k]; });
  Object.keys(GPU).forEach(function (k) { presets[k] = { gpuMem: GPU[k].gpuMem, gpuPrice: GPU[k].gpuPrice }; glabels[k] = GPU[k].name; });

  function need(v, bytes) {
    var w = v.params * bytes, kv = 2 * v.layers * v.kvdim * (v.kvq === 'fp8' ? 1 : 2) * v.ctx * v.users / 1e9;
    var tr = v.task === 'full' ? v.params * Math.max(0, 16 - bytes) : v.task === 'lora' ? v.params * 0.01 * 16 : 0;
    var ov = (w + kv + tr) * v.overhead / 100;
    return { w: w, kv: kv, tr: tr, ov: ov, total: w + kv + tr + ov };
  }
  function plan(v, n, mem, price, bw) {
    var gpus = Math.max(1, Math.ceil(n.total / mem - 1e-9));
    return { gpus: gpus, hour: gpus * price, month: gpus * price * v.hours, tps: v.task === 'infer' ? bw * 1000 * gpus * 0.7 / (n.w + n.kv / v.users) : null };
  }

  var T = {
    id: 'gpu-vram',
    category: 'ai',
    cur: 'USD',
    presets: presets,
    inputs: [
      { id: 'preset', type: 'select', options: ['m7', 'm14', 'm32', 'm70', 'm405', 'custom'], def: { _: 'm70' } },
      { id: 'params', type: 'number', min: 0.1, max: 5000, def: { _: 70 } },
      { id: 'prec', type: 'select', options: ['fp32', 'fp16', 'fp8', 'int4'], def: { _: 'fp16' } },
      { id: 'task', type: 'select', options: ['infer', 'lora', 'full'], def: { _: 'infer' } },
      { id: 'ctx', type: 'number', unit: 'tok', min: 1, max: 1e7, def: { _: 8192 } },
      { id: 'users', type: 'number', min: 1, max: 10000, def: { _: 1 } },
      { id: 'layers', type: 'number', min: 1, max: 1000, def: { _: 80 } },
      { id: 'kvdim', type: 'number', min: 1, max: 100000, def: { _: 1024 } },
      { id: 'kvq', type: 'select', options: ['fp16', 'fp8'], def: { _: 'fp16' } },
      { id: 'overhead', type: 'number', unit: '%', min: 0, max: 200, def: { _: 10 } },
      { id: 'gpu', type: 'select', preset: true, options: Object.keys(GPU), labels: glabels, def: { _: 'h100' } },
      { id: 'gpuMem', type: 'number', unit: 'GB', min: 1, max: 10000, def: { _: 80 } },
      { id: 'gpuPrice', type: 'number', unit: 'cur', min: 0, max: 1000, step: 0.01, def: { _: 3.49 } },
      { id: 'hours', type: 'number', unit: 'hmo', min: 1, max: 744, def: { _: 730 } }
    ],
    layout: [['preset'], ['params', 'prec'], ['task', 'ctx'], ['users', 'overhead'],
      { g: 'arch', closed: true, rows: [['layers', 'kvdim'], ['kvq']] },
      ['gpu'], ['gpuMem', 'gpuPrice'], ['hours']],
    compute: function (v) {
      var g = GPU[v.gpu] || GPU.h100, bytes = BYTES[v.prec];
      if (!(v.params > 0) || !(v.gpuMem > 0) || !bytes) return { error: 'invalid' };
      var n = need(v, bytes), p = plan(v, n, v.gpuMem, v.gpuPrice, g.bw);
      var cards = Object.keys(GPU).map(function (k) {
        var c = GPU[k], mem = k === v.gpu ? v.gpuMem : c.gpuMem, price = k === v.gpu ? v.gpuPrice : c.gpuPrice, q = plan(v, n, mem, price, c.bw);
        return { k: q.gpus + '× ' + c.name, v: q.month, c: k === v.gpu ? 1 : 2 };
      }).sort(function (a, b) { return a.v - b.v; });
      return {
        kpis: [
          { k: 'kVram', up: -1, v: n.total, f: 'num1:GB', sub: 'subWeights', subV: n.w, subF: 'num1:GB' },
          { k: 'kGpus', up: -1, v: p.gpus, f: 'int', sub: 'subFill', subV: n.total / (p.gpus * v.gpuMem) * 100, subF: 'pct' },
          { k: 'kCost', up: -1, v: p.month, f: 'cur', sub: 'subHour', subV: p.hour, subF: 'curP' },
          p.tps != null ? { k: 'kSpeed', up: 1, v: p.tps, f: 'n0:tok/s', sub: 'subSpeed' } : { k: 'kSpeed', up: 0, v: 'na', f: 'key', sub: 'subTrain' }
        ],
        charts: [
          { type: 'donut', t: 'cSplit', f: 'num1:GB', cf: 'n0:GB', cl: 'lTotal', center: n.total, data: [{ k: 'lWeights', v: n.w, c: 2 }, { k: v.task === 'infer' ? 'lKv' : 'lAct', v: n.kv, c: 1 }, { k: 'lTrain', v: n.tr, c: 3 }, { k: 'lOver', v: n.ov, c: 4 }].filter(function (d) { return d.v > 0; }) },
          { type: 'hbars', t: 'cCards', f: 'cur', data: cards }
        ],
        table: { t: 'tPrec', cols: ['lPrec', 'lWeights', 'lTotal', 'lGpus', 'lMonth'], f: ['key', 'num1:GB', 'num1:GB', 'int', 'cur'],
          rows: ['fp32', 'fp16', 'fp8', 'int4'].map(function (k) { var m = need(v, BYTES[k]), q = plan(v, m, v.gpuMem, v.gpuPrice, g.bw); return [k, m.w, m.total, q.gpus, q.month]; }) }
      };
    }
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = T;
  else (root.CDTools = root.CDTools || {})[T.id] = T;
})(this);
