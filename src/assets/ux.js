/* CalcuDay tool runner + shared UX: URL state, recent calcs (localStorage), A/B compare,
 * print/PDF, share (Web Share + WhatsApp/X/Facebook/copy), voice fill, chart toggle + tooltips. */
(function () {
  'use strict';
  var CD = window.CD, d = document, cfg = CD.tool, T = window.CDTools[cfg.id], S = cfg.S, ui = CD.ui;
  var form = d.getElementById('cd-form'), $ = function (id) { return d.getElementById(id); };
  var defs = {}; cfg.inputs.forEach(function (i) { defs[i.id] = String(i.def); });
  var A = null, last = null, saveTimer = null;

  function parseNum(s) {
    s = String(s).replace(/[\s\u00a0\u202f']/g, '');
    var c = s.lastIndexOf(','), p = s.lastIndexOf('.');
    if (c > -1 && p > -1) s = c > p ? s.replace(/\./g, '').replace(',', '.') : s.replace(/,/g, '');
    else if (c > -1) s = /^\d{1,3}(,\d{3})+$/.test(s) && CD.lang === 'en' ? s.replace(/,/g, '') : s.replace(',', '.');
    else if (/^\d{1,3}(\.\d{3}){2,}$/.test(s)) s = s.replace(/\./g, '');
    return s === '' ? NaN : Number(s);
  }
  function read() {
    var v = {}, ok = true;
    cfg.inputs.forEach(function (i) {
      var el = form.elements[i.id], f = el.closest('.field');
      if (i.type === 'number') {
        var n = i.opt && String(el.value).trim() === '' ? 0 : parseNum(el.value);
        var bad = isNaN(n) || n < i.min || n > i.max;
        f.classList.toggle('bad', bad); el.setAttribute('aria-invalid', bad ? 'true' : 'false');
        if (bad) ok = false; v[i.id] = n;
      } else v[i.id] = el.value;
    });
    return ok ? v : null;
  }
  function ctx(v) { return { locale: CD.locale, lang: CD.lang, cur: v.cur || cfg.cur, dur: CD.dur }; }

  function run() {
    var v = read();
    if (!v) { $('kpis').innerHTML = '<p class="msg" role="alert">' + ui.invalid + '</p>'; return; }
    d.querySelectorAll('[data-cur]').forEach(function (u) { u.textContent = v.cur || cfg.cur; });
    form.querySelectorAll('select[data-preset]').forEach(function (sel) {
      var p = cfg.presets && cfg.presets[sel.value];
      if (p && p._u) Object.keys(p._u).forEach(function (k) { var e = form.querySelector('[data-u="' + k + '"]'); if (e) e.textContent = p._u[k]; });
    });
    var res = T.compute(v), c = ctx(v), out = CDCore.render(res, S, c);
    if (out.error) { $('kpis').innerHTML = '<p class="msg" role="alert">' + CDCore.esc(S[res.error] || ui.invalid) + '</p>'; return; }
    $('kpis').innerHTML = out.kpis; $('charts').innerHTML = out.charts;
    if ($('tbl-body')) $('tbl-body').innerHTML = out.table;
    var nt = $('res-note'); if (nt) { nt.innerHTML = out.note; nt.hidden = !out.note; }
    last = { v: v, res: res, c: c };
    writeURL(v); renderCompare(); bindTips(); queueSave(v, res, c);
  }

  /* URL state: only non-default values, so shared links stay short */
  function writeURL(v) {
    var p = new URLSearchParams();
    Object.keys(v).forEach(function (k) { if (String(v[k]) !== defs[k]) p.set(k, v[k]); });
    var s = p.toString();
    history.replaceState(null, '', location.pathname + (s ? '?' + s : ''));
  }
  function readURL() {
    var p = new URLSearchParams(location.search);
    cfg.inputs.forEach(function (i) { if (p.has(i.id)) form.elements[i.id].value = p.get(i.id); });
  }

  /* recent calculations */
  var RK = 'cd:recent';
  function getRecent() { try { return JSON.parse(CD.store.get(RK)) || []; } catch (e) { return []; } }
  function queueSave(v, res, c) {
    clearTimeout(saveTimer);
    if (!location.search) return;
    saveTimer = setTimeout(function () {
      var list = getRecent().filter(function (r) { return r.u !== location.pathname + location.search; });
      var k = res.kpis[0];
      list.unshift({ u: location.pathname + location.search, n: cfg.name, s: S[k.k] + ': ' + CDCore.fmt(k.v, k.f, c), t: Date.now() });
      CD.store.set(RK, JSON.stringify(list.slice(0, 8))); drawRecent();
    }, 1500);
  }
  function drawRecent() {
    var box = $('recent'), ul = $('recent-list'); if (!box) return;
    var list = getRecent(); box.hidden = !list.length;
    ul.innerHTML = list.map(function (r) {
      return '<li><a href="' + CDCore.esc(r.u) + '">' + CDCore.esc(r.n) + '<br><small>' + CDCore.esc(r.s) + ' · ' + new Date(r.t).toLocaleDateString(CD.locale) + '</small></a></li>';
    }).join('');
  }

  /* A vs B */
  function renderCompare() {
    var box = $('cmp'); if (!A || !last) { box.hidden = true; return; }
    box.hidden = false;
    var rows = last.res.kpis.map(function (k, i) {
      var a = A.res.kpis[i]; if (!a || a.k !== k.k) return '';
      if (typeof k.v !== 'number' || typeof a.v !== 'number') {
        var tx = function (x) { return typeof x.v === 'number' ? CDCore.fmt(x.v, x.f, last.c) : CDCore.esc(S[x.v] || x.v); };
        return '<tr><th scope="row">' + CDCore.esc(S[k.k]) + '</th><td>' + tx(a) + '</td><td>' + tx(k) + '</td><td>–</td></tr>';
      }
      var diff = k.v - a.v, dir = k.up !== undefined ? k.up : (k.k === 'kSaved' ? 1 : -1), cls = Math.abs(diff) < 1e-9 || !dir ? '' : ((diff > 0) === (dir > 0) ? 'up' : 'down');
      return '<tr><th scope="row">' + CDCore.esc(S[k.k]) + '</th><td>' + CDCore.fmt(a.v, a.f, A.c) + '</td><td>' + CDCore.fmt(k.v, k.f, last.c) + '</td><td class="' + cls + '">' + (diff > 0 ? '+' : diff < 0 ? '−' : '') + CDCore.fmt(Math.abs(diff), k.f, last.c) + '</td></tr>';
    }).join('');
    $('cmp-body').innerHTML = '<table><thead><tr><th></th><th>' + ui.scenarioA + '</th><th>' + ui.scenarioB + '</th><th>' + ui.diff + '</th></tr></thead><tbody>' + rows + '</tbody></table>';
  }
  $('b-compare').addEventListener('click', function () {
    var on = this.getAttribute('aria-pressed') !== 'true';
    this.setAttribute('aria-pressed', on ? 'true' : 'false');
    A = on && last ? JSON.parse(JSON.stringify(last)) : null;
    renderCompare(); if (on) $('cmp').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  });

  /* charts toggle (remembered per browser) */
  var cbtn = $('b-charts'), charts = $('charts');
  function setCharts(show) {
    charts.hidden = !show; cbtn.setAttribute('aria-expanded', show ? 'true' : 'false');
    cbtn.querySelector('span').textContent = show ? ui.hideChart : ui.showChart; CD.store.set('cd:charts', show ? '1' : '0');
  }
  cbtn.addEventListener('click', function () { setCharts(charts.hidden); });

  /* line chart tooltip */
  function bindTips() {
    d.querySelectorAll('.linec').forEach(function (box) {
      var data = JSON.parse(box.getAttribute('data-chart')), svg = box.querySelector('svg'), tip = box.querySelector('.tip'), cur = svg.querySelector('.cursor');
      function move(e) {
        var r = svg.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * 600;
        var n = data.x.length, i = Math.round((x - 58) / (600 - 70) * (n - 1)); i = Math.max(0, Math.min(n - 1, i));
        var px = 58 + (n > 1 ? i / (n - 1) : .5) * (600 - 70);
        cur.setAttribute('x1', px); cur.setAttribute('x2', px);
        tip.hidden = false; tip.style.left = Math.min(Math.max(px / 600 * r.width, 80), r.width - 80) + 'px';
        tip.innerHTML = data.xl + ' ' + data.x[i] + '<br>' + data.s.map(function (s) { return s.k + ': <b>' + CDCore.fmt(s.v[i], data.f, last.c) + '</b>'; }).join('<br>');
      }
      svg.addEventListener('pointermove', move);
      svg.addEventListener('pointerleave', function () { tip.hidden = true; cur.setAttribute('x1', -9); cur.setAttribute('x2', -9); });
    });
  }

  /* share */
  function shareURL() { return location.href; }
  var shareBox = $('share');
  shareBox.querySelectorAll('a[data-net]').forEach(function (a) {
    a.addEventListener('click', function () {
      var u = encodeURIComponent(shareURL()), t = encodeURIComponent(d.title);
      a.href = { wa: 'https://wa.me/?text=' + t + '%20' + u, x: 'https://x.com/intent/post?url=' + u + '&text=' + t, fb: 'https://www.facebook.com/sharer/sharer.php?u=' + u }[a.dataset.net];
    });
  });
  $('b-copy').addEventListener('click', function () {
    var done = function () { CD.toast(ui.copied); shareBox.open = false; };
    if (navigator.clipboard) navigator.clipboard.writeText(shareURL()).then(done, done); else done();
  });
  var native = $('b-native');
  if (navigator.share) {
    native.hidden = false;
    native.addEventListener('click', function () { navigator.share({ title: d.title, url: shareURL() }).catch(function () {}); shareBox.open = false; });
  }

  /* print / PDF */
  $('b-print').addEventListener('click', function () { window.print(); });
  window.addEventListener('beforeprint', function () { var t = $('tbl'); if (t) t.open = true; });

  /* voice fill: numbers fill number fields in order, starting at the focused one */
  var vbtn = $('b-voice'), lastFocus = null;
  form.addEventListener('focusin', function (e) { if (e.target.inputMode === 'decimal') lastFocus = e.target; });
  if (CD.SR && vbtn) {
    vbtn.hidden = false;
    vbtn.addEventListener('click', function () {
      CD.toast(ui.voiceFillHint);
      CD.listen(vbtn, function (txt) {
        var group = new Intl.NumberFormat(CD.locale).format(1111).charAt(1), dec = new Intl.NumberFormat(CD.locale).format(1.5).charAt(1);
        var nums = (txt.match(/\d[\d.,\s  ]*/g) || []).map(function (s) {
          s = s.trim().replace(/[\s  ]/g, '');
          if (group) s = s.split(group).join(group === dec ? group : '');
          return parseFloat(s.replace(dec, '.'));
        }).filter(function (n) { return !isNaN(n); });
        var fields = Array.prototype.slice.call(form.querySelectorAll('input[inputmode="decimal"]'));
        var start = Math.max(0, fields.indexOf(lastFocus));
        nums.forEach(function (n, i) { if (fields[start + i]) fields[start + i].value = n; });
        if (nums.length) run();
      });
    });
  }

  /* reset */
  $('b-reset').addEventListener('click', function () {
    cfg.inputs.forEach(function (i) { form.elements[i.id].value = defs[i.id]; }); run();
  });
  $('recent-clear') && $('recent-clear').addEventListener('click', function () { CD.store.set(RK, '[]'); drawRecent(); });

  /* country / scenario templates: a select[data-preset] fills the fields it lists */
  form.querySelectorAll('select[data-preset]').forEach(function (sel) {
    sel.addEventListener('change', function () {
      var p = cfg.presets && cfg.presets[sel.value]; if (!p) return;
      Object.keys(p).forEach(function (k) { if (k.charAt(0) !== '_' && form.elements[k]) form.elements[k].value = p[k]; });
    });
  });

  var deb; form.addEventListener('input', function () { clearTimeout(deb); deb = setTimeout(run, 120); });
  form.addEventListener('change', run);
  form.addEventListener('submit', function (e) { e.preventDefault(); run(); });

  /* console: chart tabs, steppers, keypad, copy */
  var tabs = $('ch-tabs'), tabL = tabs ? JSON.parse(tabs.getAttribute('data-l')) : {}, tabI = 0;
  function drawTabs() {
    if (!tabs) return;
    var figs = charts.querySelectorAll('figure.chart'), seen = {};
    if (tabI >= figs.length) tabI = 0;
    tabs.hidden = figs.length < 2;
    var html = Array.prototype.map.call(figs, function (f, i) {
      var ty = f.getAttribute('data-type'); seen[ty] = (seen[ty] || 0) + 1;
      var n = Array.prototype.filter.call(figs, function (g) { return g.getAttribute('data-type') === ty; }).length;
      return '<button type="button" role="tab" class="tab' + (i === tabI ? ' on' : '') + '" aria-selected="' + (i === tabI) + '" data-i="' + i + '" title="' + CDCore.esc(f.querySelector('figcaption').textContent) + '">' + CDCore.esc(tabL[ty] || ty) + (n > 1 ? ' ' + seen[ty] : '') + '</button>';
    }).join('');
    if (tabs._h !== html) { tabs.innerHTML = html; tabs._h = html; }
    Array.prototype.forEach.call(figs, function (f, i) { f.hidden = i !== tabI; });
  }
  if (tabs) {
    var figs0 = Array.prototype.slice.call(charts.querySelectorAll('figure.chart')), pick = function (ty) { return figs0.findIndex(function (f) { return f.getAttribute('data-type') === ty; }); };
    tabI = Math.max(0, pick('diagram') > -1 ? pick('diagram') : pick('line'));
    tabs.addEventListener('click', function (e) { var b = e.target.closest('.tab'); if (!b) return; tabI = +b.getAttribute('data-i'); drawTabs(); });
    new MutationObserver(drawTabs).observe(charts, { childList: true }); drawTabs();
  }
  var lastF = null;
  form.querySelectorAll('input[inputmode="decimal"]').forEach(function (inp) {
    var ctl = inp.parentNode, mk = function (sign) {
      var b = d.createElement('button'); b.type = 'button'; b.className = 'step'; b.textContent = sign > 0 ? '+' : '−';
      b.setAttribute('aria-label', (sign > 0 ? '+ ' : '− ') + (form.querySelector('label[for="' + inp.id + '"]') || {}).textContent);
      b.addEventListener('click', function () {
        var v = parseFloat(String(inp.value).replace(/\s/g, '').replace(',', '.')) || 0, a = Math.abs(v);
        var st = a >= 100000 ? 10000 : a >= 10000 ? 1000 : a >= 1000 ? 100 : a >= 100 ? 10 : a >= 10 ? 1 : a >= 1 ? 0.5 : 0.1;
        var nv = Math.round((v + sign * st) * 100) / 100; if (nv < 0 && v >= 0) nv = 0;
        inp.value = String(nv); lastF = inp; inp.dispatchEvent(new Event('input', { bubbles: true }));
      });
      return b;
    };
    ctl.classList.add('stepper'); ctl.insertBefore(mk(-1), inp); ctl.appendChild(mk(1));
    var u = ctl.querySelector('.u'), lb = form.querySelector('label[for="' + inp.id + '"]');
    if (u && lb) { var lu = d.createElement('span'); lu.className = 'lu'; lb.appendChild(lu); var sync = function () { lu.textContent = u.textContent ? ' (' + u.textContent + ')' : ''; }; sync(); new MutationObserver(sync).observe(u, { childList: true, characterData: true, subtree: true }); }
    inp.addEventListener('focus', function () { lastF = inp; });
  });
  var keys = $('keys');
  if (keys) keys.addEventListener('click', function (e) {
    var b = e.target.closest('.k'); if (!b) return;
    var k = b.getAttribute('data-k'), inp = lastF || form.querySelector('input[inputmode="decimal"]');
    if (k === '=') { run(); return; }
    if (!inp) return;
    if (k === 'C') inp.value = '';
    else if (k === '←') inp.value = String(inp.value).slice(0, -1);
    else inp.value = (String(inp.value) === '0' && k !== '.' ? '' : inp.value) + k;
    inp.dispatchEvent(new Event('input', { bubbles: true }));
  });
  var cpb = $('b-copy');
  if (cpb) cpb.addEventListener('click', function () {
    var txt = d.getElementById('h1').textContent + ': ' + Array.prototype.map.call($('kpis').querySelectorAll('.kpi'), function (k) { return k.querySelector('.kl').textContent + ' ' + k.querySelector('.kv').textContent; }).join(' · ');
    var ok = function () { CD.toast(ui.copied); };
    if (navigator.clipboard) navigator.clipboard.writeText(txt).then(ok, function () {}); 
  });

  readURL(); drawRecent(); run();
})();
