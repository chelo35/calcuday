/* CalcuDay core: formatting + result rendering + SVG charts.
 * Pure string output, shared by the Node build (prerender) and the browser (live updates). */
(function (root) {
  'use strict';
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var tpl = function (s, v) { return String(s || '').replace('{v}', v); };

  function fmt(v, f, ctx) {
    if (f === 'txt' && v != null) return String(v);
    if (v == null || isNaN(v)) return '–';
    var loc = ctx.locale, k = String(f).indexOf(':');
    if (k > 0 && f.slice(0, k) === 'si') { /* SI prefix: 0.0021 A -> 2.1 mA */
      var u0 = f.slice(k + 1), av = Math.abs(v), P = [[1e9, 'G'], [1e6, 'M'], [1e3, 'k'], [1, ''], [1e-3, 'm'], [1e-6, '\u00b5'], [1e-9, 'n']], e = P[3];
      if (av) { e = P[P.length - 1]; for (var pi = 0; pi < P.length; pi++) if (av >= P[pi][0] * 0.9995) { e = P[pi]; break; } }
      return new Intl.NumberFormat(loc, { maximumSignificantDigits: 4 }).format(v / e[0]) + '\u00a0' + e[1] + u0;
    }
    if (k > 0) return fmt(v, f.slice(0, k), ctx) + (f.charAt(k + 1) === '°' ? '' : '\u00a0') + f.slice(k + 1);
    if (f === 'cur' || f === 'curP') {
      if (f === 'curP') try { return new Intl.NumberFormat(loc, { style: 'currency', currency: ctx.cur, minimumFractionDigits: 2, maximumFractionDigits: Math.abs(v) < 1 ? 3 : 2 }).format(v); } catch (e) { return v.toFixed(3); }
      var big = Math.abs(v) >= 1000;
      try { return new Intl.NumberFormat(loc, { style: 'currency', currency: ctx.cur, maximumFractionDigits: big ? 0 : 2, minimumFractionDigits: big ? 0 : 2 }).format(v); }
      catch (e) { return v.toFixed(2) + ' ' + ctx.cur; }
    }
    if (f === 'curShort') {
      try { return new Intl.NumberFormat(loc, { style: 'currency', currency: ctx.cur, notation: 'compact', maximumFractionDigits: 1 }).format(v); }
      catch (e) { return String(Math.round(v)); }
    }
    if (f === 'pm') return '\u00b1\u00a0' + fmt(v, 'num', ctx);
    if (f === 'pct2') return new Intl.NumberFormat(loc, { style: 'percent', minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(v / 100);
    if (f === 'pct') return new Intl.NumberFormat(loc, { style: 'percent', maximumFractionDigits: 1 }).format(v / 100);
    if (f === 'dur') {
      var m = Math.round(v), y = Math.floor(m / 12), r = m % 12, out = [];
      if (y) out.push(y === 1 && ctx.dur.y1 ? ctx.dur.y1 : ctx.dur.y.replace('{n}', y));
      if (r || !y) out.push(r === 1 && ctx.dur.m1 ? ctx.dur.m1 : ctx.dur.m.replace('{n}', r));
      return out.join(' ');
    }
    if (f === 'bytes') { /* v in GB (decimal units) */
      var a = Math.abs(v), u = a >= 1000 ? ['TB', v / 1000] : a >= 1 || !a ? ['GB', v] : ['MB', v * 1000];
      return new Intl.NumberFormat(loc, { maximumFractionDigits: Math.abs(u[1]) >= 100 ? 0 : Math.abs(u[1]) >= 10 ? 1 : 2 }).format(u[1]) + '\u00a0' + u[0];
    }
    if (f === 'hm') { /* v in minutes */
      if (v < 1) return ctx.dur.min.replace('{n}', '<1');
      var mm = Math.round(v), h = Math.floor(mm / 60), r2 = mm % 60, o2 = [];
      if (h) o2.push(ctx.dur.h.replace('{n}', new Intl.NumberFormat(loc).format(h)));
      if (r2 || !h) o2.push(ctx.dur.min.replace('{n}', r2));
      return o2.join(' ');
    }
    if (f === 'date' || f === 'dateW' || f === 'mon') { /* v = UTC epoch ms */
      var o = f === 'mon' ? { month: 'short', year: 'numeric' } : { day: 'numeric', month: 'short', year: 'numeric' };
      if (f === 'dateW') o.weekday = 'short'; o.timeZone = 'UTC';
      return new Intl.DateTimeFormat(loc, o).format(new Date(v));
    }
    if (f === 'n0') return new Intl.NumberFormat(loc, { maximumFractionDigits: 0 }).format(v);
    if (f === 'cmp') return new Intl.NumberFormat(loc, { notation: 'compact', maximumFractionDigits: 1 }).format(v);
    if (f === 'x') return new Intl.NumberFormat(loc, { maximumFractionDigits: 1 }).format(v) + '×';
    if (f === 'txt') return String(v);
    if (f === 'int') return String(Math.round(v));
    if (f === 'num1') return new Intl.NumberFormat(loc, { maximumFractionDigits: 1 }).format(v);
    return new Intl.NumberFormat(loc, { maximumFractionDigits: 2 }).format(v);
  }

  /* ---------- charts (SVG / HTML strings) ---------- */
  function donut(ch, S, ctx) {
    var total = ch.data.reduce(function (a, d) { return a + Math.max(0, d.v); }, 0) || 1;
    var R = 46, C = 2 * Math.PI * R, off = 0, segs = '';
    ch.data.forEach(function (d) {
      var len = Math.max(0, d.v) / total * C;
      segs += '<circle class="s c' + d.c + '" r="' + R + '" cx="60" cy="60" stroke-dasharray="' + len.toFixed(2) + ' ' + (C - len).toFixed(2) + '" stroke-dashoffset="' + (-off).toFixed(2) + '"/>';
      off += len;
    });
    var legend = ch.data.map(function (d) {
      return '<li><i class="dot c' + d.c + '"></i>' + esc(S[d.k] || d.k) + '<b>' + fmt(d.v, ch.f || 'cur', ctx) + '</b><span>' + fmt(d.v / total * 100, 'pct', ctx) + '</span></li>';
    }).join('');
    return '<div class="donut"><svg viewBox="0 0 120 120" role="img" aria-label="' + esc(S[ch.t]) + '"><g transform="rotate(-90 60 60)"><circle class="track" r="' + R + '" cx="60" cy="60"/>' + segs + '</g>' +
      '<text x="60" y="57" class="dl">' + esc(S[ch.cl] || S.total || '') + '</text><text x="60" y="70" class="dv">' + esc(fmt(ch.center, ch.cf || ch.f || 'curShort', ctx)) + '</text></svg><ul class="legend">' + legend + '</ul></div>';
  }

  function hbars(ch, S, ctx) {
    var max = Math.max.apply(null, ch.data.map(function (d) { return d.v; })) || 1;
    return '<div class="hbars" role="img" aria-label="' + esc(S[ch.t]) + '">' + ch.data.map(function (d) {
      return '<div class="hb"><div class="hl"><span>' + esc(d.kf ? fmt(d.kv, d.kf, ctx) + (d.kv2 != null ? '\u2013' + fmt(d.kv2, d.kf, ctx) : '') : S[d.k] || d.k) + '</span><b>' + fmt(d.v, ch.f, ctx) + '</b></div><div class="ht"><i class="c' + d.c + '" style="width:' + Math.max(1, d.v / max * 100).toFixed(1) + '%"></i></div></div>';
    }).join('') + '</div>';
  }

  function line(ch, S, ctx) {
    var W = 480, H = 330, pl = 56, pr = 12, pt = 12, pb = 28;
    var all = []; ch.series.forEach(function (s) { all = all.concat(s.v); });
    var max = Math.max(0, Math.max.apply(null, all)), min = Math.min(0, Math.min.apply(null, all)), n = ch.x.length;
    if (max - min <= 0) max = 1;
    var step = Math.pow(10, Math.floor(Math.log10(max - min))), top, bot;
    var fit = function () { top = Math.ceil(max / step - 1e-9) * step; bot = Math.floor(min / step + 1e-9) * step; };
    fit(); if ((top - bot) / step > 6) { step *= 2; fit(); }
    var X = function (i) { return pl + (n > 1 ? i / (n - 1) : 0.5) * (W - pl - pr); };
    var Y = function (v) { return pt + (top - v) / (top - bot) * (H - pt - pb); };
    var g = '';
    for (var ti = 0, t = bot; t <= top + 1e-9; t = Math.round((bot + ++ti * step) * 1e6) / 1e6) g += '<line class="grid" x1="' + pl + '" x2="' + (W - pr) + '" y1="' + Y(t).toFixed(1) + '" y2="' + Y(t).toFixed(1) + '"/><text class="ax" x="' + (pl - 6) + '" y="' + (Y(t) + 4).toFixed(1) + '" text-anchor="end">' + esc(fmt(t, ch.f === 'cur' ? 'curShort' : ch.af || 'cmp', ctx)) + '</text>';
    var every = Math.max(1, Math.ceil(n / 8));
    ch.x.forEach(function (x, i) { if ((i % every === 0 && n - 1 - i >= every / 2 + 0.5) || i === n - 1) g += '<text class="ax" x="' + X(i).toFixed(1) + '" y="' + (H - 8) + '" text-anchor="middle">' + x + '</text>'; });
    var paths = ch.series.map(function (s, si) {
      var d = s.v.map(function (v, i) { return (i ? 'L' : 'M') + X(i).toFixed(1) + ' ' + Y(v).toFixed(1); }).join('');
      var area = si === ch.series.length - 1 ? '<path class="area c' + s.c + '" d="' + d + 'L' + X(n - 1).toFixed(1) + ' ' + Y(0).toFixed(1) + 'L' + X(0) + ' ' + Y(0).toFixed(1) + 'Z"/>' : '';
      return area + '<path class="ln c' + s.c + '" d="' + d + '"/>';
    }).join('');
    var legend = ch.series.map(function (s) { return '<li><i class="dot c' + s.c + '"></i>' + esc(S[s.k] || s.k) + '</li>'; }).join('');
    var data = esc(JSON.stringify({ x: ch.x, s: ch.series.map(function (s) { return { k: S[s.k] || s.k, c: s.c, v: s.v.map(function (v) { return Math.abs(v) >= 100 ? Math.round(v) : Math.round(v * 100) / 100; }) }; }), xl: S[ch.xLabel] || '', f: ch.f }));
    return '<div class="linec" data-chart="' + data + '"><svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(S[ch.t]) + '">' + g + paths + '<line class="cursor" y1="' + pt + '" y2="' + (H - pb) + '" x1="-9" x2="-9"/></svg><div class="tip" hidden></div><ul class="legend inline">' + legend + '</ul></div>';
  }

  /* schematic drawings (stairs profile, roof section, circuit): tools return primitives, text is localized here */
  function diagram(ch, S, ctx) {
    var out = '', n = function (x) { return (+x).toFixed(1); };
    ch.items.forEach(function (it) {
      var c = it.c ? ' c' + it.c : '', cls = ' class="dg-' + (it.k || (it.p === 'poly' ? 'fill' : 'ln')) + c + '"';
      if (it.p === 'poly') out += '<polygon' + cls + ' points="' + it.pts.map(function (q) { return n(q[0]) + ',' + n(q[1]); }).join(' ') + '"/>';
      else if (it.p === 'line') out += '<line' + cls + ' x1="' + n(it.x1) + '" y1="' + n(it.y1) + '" x2="' + n(it.x2) + '" y2="' + n(it.y2) + '"/>';
      else if (it.p === 'path') out += '<path' + cls + ' d="' + it.d + '"/>';
      else if (it.p === 'circle') out += '<circle' + cls + ' cx="' + n(it.cx) + '" cy="' + n(it.cy) + '" r="' + n(it.r) + '"/>';
      else if (it.p === 'text') {
        var lb = it.s != null ? (S[it.s] != null ? S[it.s] : it.s) : '', val = it.v != null ? fmt(it.v, it.f, ctx) : null;
        var txt = val == null ? lb : lb.indexOf('{v}') > -1 ? tpl(lb, val) : lb ? lb + ' ' + val : val;
        out += '<text class="dg-t' + (it.b ? ' b' : '') + c + '" x="' + n(it.x) + '" y="' + n(it.y) + '" text-anchor="' + (it.a || 'middle') + '"' + (it.r ? ' transform="rotate(' + it.r + ' ' + n(it.x) + ' ' + n(it.y) + ')"' : '') + '>' + esc(txt) + '</text>';
      }
    });
    return '<div class="diag"><svg viewBox="0 0 ' + ch.w + ' ' + ch.h + '" role="img" aria-label="' + esc(S[ch.t]) + '">' + out + '</svg></div>';
  }

  var CH = { donut: donut, hbars: hbars, line: line, diagram: diagram };

  function render(res, S, ctx) {
    if (res.error) return { error: true, key: res.error };
    var kpis = res.kpis.map(function (k) {
      var sub = k.sub ? tpl(S[k.sub], k.subV != null ? (k.subF === 'key' ? S[k.subV] : fmt(k.subV, k.subF, ctx)) : '') : '';
      if (k.subV2 != null) sub = sub.replace('{w}', fmt(k.subV2, k.subF, ctx));
      return '<div class="kpi' + (k.tone ? ' ' + k.tone : '') + '"><span class="kl">' + esc(S[k.k]) + '</span><b class="kv">' + esc(k.f === 'key' ? (S[k.v] || k.v) : fmt(k.v, k.f, ctx)) + '</b><span class="ks">' + esc(sub) + '</span></div>';
    }).join('');
    var charts = res.charts.map(function (c) {
      return '<figure class="chart' + (c.wide ? ' wide' : '') + '" data-type="' + c.type + '"><figcaption>' + esc(S[c.t]) + '</figcaption>' + CH[c.type](c, S, ctx) + '</figure>';
    }).join('');
    var table = '';
    if (res.table) {
      var t = res.table;
      table = '<table><thead><tr>' + t.cols.map(function (c) { return '<th scope="col">' + esc(S[c]) + '</th>'; }).join('') + '</tr></thead><tbody>' +
        t.rows.map(function (r) { return '<tr>' + r.map(function (v, i) { return (i ? '<td>' : '<th scope="row">') + esc(v && typeof v === 'object' ? fmt(v.v, v.f || t.f[i], ctx) + (v.u ? '\u00a0' + (S[v.u] || v.u) : '') + (v.v2 ? ' + ' + fmt(v.v2, v.f || t.f[i], ctx) + '\u00a0' + (S[v.u2] || v.u2) : '') : t.f[i] === 'key' ? (S[v] || v) : t.f[i] === 'txt' ? v : fmt(v, t.f[i], ctx)) + (i ? '</td>' : '</th>'); }).join('') + '</tr>'; }).join('') + '</tbody></table>';
    }
    var note = res.note ? esc(tpl(S[res.note.k], res.note.v != null ? res.note.v : '')) : '';
    return { kpis: kpis, charts: charts, table: table, tableTitle: res.table ? S[res.table.t] : '', note: note };
  }

  var Core = { fmt: fmt, render: render, esc: esc, tpl: tpl };
  if (typeof module !== 'undefined' && module.exports) module.exports = Core;
  else root.CDCore = Core;
})(this);
