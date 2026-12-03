/* CalcuDay tool: Video / podcast bitrate → file size, upload time, storage library and delivery traffic.
 * Size (GB) = (video Mbps + audio kbps / 1000) × seconds / 8 / 1000 × 1.01 container overhead. Decimal units. */
(function (root) {
  'use strict';
  var PRE = {
    yt4k: { vbr: 45, abr: 384 }, yt1080: { vbr: 12, abr: 384 }, stream: { vbr: 6, abr: 160 }, podvideo: { vbr: 8, abr: 192 },
    podaudio: { vbr: 0, abr: 128 }, cam4k: { vbr: 100, abr: 1536 }, prores: { vbr: 707, abr: 1536 }
  };
  var gb = function (vbr, abr, min) { return (vbr + abr / 1000) * min * 60 / 8 / 1000 * 1.01; };
  var T = {
    id: 'video-bitrate',
    category: 'ai',
    presets: PRE,
    inputs: [
      { id: 'preset', type: 'select', options: Object.keys(PRE).concat('custom'), def: { _: 'yt1080' } },
      { id: 'vbr', type: 'number', unit: 'Mbps', min: 0, max: 10000, step: 0.5, def: { _: 12 } },
      { id: 'abr', type: 'number', unit: 'kbps', min: 0, max: 10000, step: 8, def: { _: 384 } },
      { id: 'minutes', type: 'number', unit: 'min', min: 0.1, max: 100000, def: { _: 20 } },
      { id: 'files', type: 'number', unit: 'mo', min: 0, max: 100000, def: { _: 8 } },
      { id: 'views', type: 'number', min: 0, max: 1e10, def: { _: 2000 } },
      { id: 'up', type: 'number', unit: 'Mbps', min: 0.1, max: 100000, def: { _: 20, tr: 16 } },
      { id: 'months', type: 'number', unit: 'mons', min: 1, max: 240, def: { _: 12 } }
    ],
    layout: [['preset'], ['vbr', 'abr'], ['minutes', 'files'], ['views', 'up'], ['months']],
    compute: function (v) {
      if (!(v.vbr + v.abr > 0) || !(v.minutes > 0)) return { error: 'eZero' };
      var size = gb(v.vbr, v.abr, v.minutes), hour = gb(v.vbr, v.abr, 60), monthly = size * v.files;
      var upMin = size * 8000 / v.up / 60, x = [], lib = [];
      for (var m = 0; m <= v.months; m++) { x.push(m); lib.push(monthly * m); }
      var vid = v.vbr * v.minutes * 60 / 8000 * 1.01, aud = v.abr / 1000 * v.minutes * 60 / 8000 * 1.01;
      return {
        kpis: [
          { k: 'kSize', up: -1, v: size, f: 'bytes', sub: 'subHour', subV: hour, subF: 'bytes' },
          { k: 'kUpload', up: -1, v: upMin, f: 'hm', sub: 'subUp', subV: v.up, subF: 'num1:Mbps' },
          { k: 'kLibrary', up: -1, v: monthly * v.months, f: 'bytes', sub: 'subMonthly', subV: monthly, subF: 'bytes' },
          { k: 'kTraffic', up: 0, v: size * v.files * v.views, f: 'bytes', sub: 'subViews', subV: v.files * v.views, subF: 'cmp' }
        ],
        charts: [
          { type: 'hbars', t: 'cPresets', f: 'bytes', data: Object.keys(PRE).map(function (k) { return { k: k, v: gb(PRE[k].vbr, PRE[k].abr, 60), c: k === v.preset ? 1 : 2 }; }).sort(function (a, b) { return a.v - b.v; }) },
          { type: 'donut', t: 'cSplit', f: 'bytes', cl: 'lFile', center: size, data: [{ k: 'lVideo', v: vid, c: 2 }, { k: 'lAudio', v: aud, c: 3 }].filter(function (d) { return d.v > 0; }) },
          { type: 'line', t: 'cGrowth', f: 'bytes', af: 'bytes', xLabel: 'lMonth', wide: true, x: x, series: [{ k: 'lLibrary', c: 1, v: lib }] }
        ],
        table: { t: 'tPresets', cols: ['lPreset', 'lMbps', 'lHourSize', 'lFileSize', 'lUpTime'], f: ['key', 'num1:Mbps', 'bytes', 'bytes', 'hm'],
          rows: Object.keys(PRE).map(function (k) { var p = PRE[k], s = gb(p.vbr, p.abr, v.minutes); return [k, p.vbr + p.abr / 1000, gb(p.vbr, p.abr, 60), s, s * 8000 / v.up / 60]; }) }
      };
    }
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = T;
  else (root.CDTools = root.CDTools || {})[T.id] = T;
})(this);
