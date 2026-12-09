/* CalcuDay site shell: theme, text + voice search, service worker, small helpers. */
(function () {
  'use strict';
  var CD = window.CD || {}, d = document, root = d.documentElement;
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };
  CD.store = store;
  CD.SR = window.SpeechRecognition || window.webkitSpeechRecognition || null;
  CD.toast = function (msg) {
    var t = d.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); t.textContent = msg;
    d.body.appendChild(t); setTimeout(function () { t.remove(); }, 2200);
  };
  CD.listen = function (btn, onText) {
    var rec = new CD.SR(); rec.lang = CD.locale; rec.interimResults = false; rec.maxAlternatives = 1;
    btn.classList.add('live');
    rec.onresult = function (e) { onText(e.results[0][0].transcript); };
    rec.onend = rec.onerror = function () { btn.classList.remove('live'); };
    try { rec.start(); } catch (e) { btn.classList.remove('live'); }
  };

  /* theme */
  var tbtn = d.getElementById('theme');
  if (tbtn) tbtn.addEventListener('click', function () {
    var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next); store.set('cd:theme', next);
    var m = d.querySelector('meta[name="theme-color"]'); if (m) m.content = next === 'dark' ? '#090E17' : '#F8FAFC';
  });

  /* search */
  var q = d.getElementById('q'), list = d.getElementById('q-res'), idx = CD.idx || [], sel = -1;
  var norm = function (s) { return s.toLocaleLowerCase(CD.locale).normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ı/g, 'i'); };
  idx.forEach(function (t) { t._n = norm(t.n + ' ' + t.c + ' ' + (t.k || '')); });
  function show(v) {
    var terms = norm(v).split(/\s+/).filter(Boolean);
    if (!terms.length) { list.hidden = true; q.setAttribute('aria-expanded', 'false'); return; }
    var hits = idx.filter(function (t) { return terms.every(function (w) { return t._n.indexOf(w) > -1; }); })
      .sort(function (a, b) { return (b.u ? 1 : 0) - (a.u ? 1 : 0); }).slice(0, 8);
    sel = -1;
    list.innerHTML = hits.length ? hits.map(function (t, i) {
      return t.u ? '<li><a role="option" id="qo' + i + '" href="' + t.u + '">' + CDCore.esc(t.n) + '<small>' + CDCore.esc(t.c) + '</small></a></li>'
        : '<li><span class="off">' + CDCore.esc(t.n) + '<small>' + CDCore.esc(CD.ui.soon) + '</small></span></li>';
    }).join('') : '<li><span class="off">' + CDCore.esc(CD.ui.noResults) + '</span></li>';
    list.hidden = false; q.setAttribute('aria-expanded', 'true');
  }
  if (q) {
    q.addEventListener('input', function () { show(q.value); });
    q.addEventListener('focus', function () { if (q.value) show(q.value); });
    q.addEventListener('keydown', function (e) {
      var opts = list.querySelectorAll('a');
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault(); if (!opts.length) return;
        sel = (sel + (e.key === 'ArrowDown' ? 1 : -1) + opts.length) % opts.length;
        opts.forEach(function (o, i) { o.setAttribute('aria-selected', i === sel ? 'true' : 'false'); });
        q.setAttribute('aria-activedescendant', opts[sel].id);
      } else if (e.key === 'Enter') {
        var o = opts[sel > -1 ? sel : 0]; if (o) { e.preventDefault(); location.href = o.href; }
      } else if (e.key === 'Escape') { list.hidden = true; }
    });
    d.addEventListener('click', function (e) { if (!e.target.closest('.search')) list.hidden = true; });
    d.addEventListener('keydown', function (e) {
      if (e.key === '/' && !/INPUT|SELECT|TEXTAREA/.test(d.activeElement.tagName)) { e.preventDefault(); q.focus(); }
    });
    var mic = d.getElementById('q-mic');
    if (CD.SR && mic) {
      mic.hidden = false;
      mic.addEventListener('click', function () {
        q.placeholder = CD.ui.listening;
        CD.listen(mic, function (txt) { q.value = txt.replace(/[.?!]$/, ''); show(q.value); q.focus(); });
      });
    }
  }

  /* close language menu on outside click */
  d.addEventListener('click', function (e) {
    d.querySelectorAll('details.lang[open],details.pop[open],details.mega[open]').forEach(function (m) { if (!m.contains(e.target)) m.open = false; });
  });

  /* PWA */
  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    window.addEventListener('load', function () { navigator.serviceWorker.register('/sw.js').catch(function () {}); });
  }
  window.addEventListener('offline', function () { CD.toast(CD.ui.offline); });

  window.CD = CD;
})();
