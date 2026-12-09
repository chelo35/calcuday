/* CalcuDay home: small scientific calculator (no eval; precedence-climbing parser). */
(function () {
  'use strict';
  var d = document, box = d.getElementById('sci'); if (!box) return;
  var X = d.getElementById('sc-x'), O = d.getElementById('sc-o'), ang = d.getElementById('sc-ang'), ui = (window.CD || {}).ui || {};
  var FN = { log: Math.log10, ln: Math.log, sqrt: Math.sqrt, cbrt: Math.cbrt, abs: Math.abs, sin: Math.sin, cos: Math.cos, tan: Math.tan };
  function evaluate(src) {
    var s = src.replace(/\s/g, '').replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-').replace(/π/g, 'pi').replace(/√/g, 'sqrt').replace(/∛/g, 'cbrt').replace(/mod/g, '%').replace(/,/g, '.');
    var tk = s.match(/\d*\.\d+|\d+\.?\d*|sin|cos|tan|log|ln|sqrt|cbrt|abs|pi|e|[()+*/^%-]/g) || [];
    if (tk.join('') !== s || !tk.length) throw Error();
    var i = 0, P = { '+': 1, '-': 1, '*': 2, '/': 2, '%': 2, '^': 3 };
    function atom() {
      var t = tk[i++];
      if (t === '-') return -atom();
      if (t === '+') return atom();
      if (t === '(') { var v = expr(1); if (tk[i++] !== ')') throw Error(); return v; }
      if (t === 'pi') return Math.PI;
      if (t === 'e') return Math.E;
      if (FN[t]) { var a = atom(); if (/^(sin|cos|tan)$/.test(t) && ang.textContent === 'DEG') a *= Math.PI / 180; return FN[t](a); }
      if (t === undefined || !/^[\d.]/.test(t)) throw Error();
      return Number(t);
    }
    function expr(min) {
      var a = atom();
      while (P[tk[i]] >= min) {
        var op = tk[i++], b = expr(P[op] + (op === '^' ? 0 : 1));
        a = op === '+' ? a + b : op === '-' ? a - b : op === '*' ? a * b : op === '/' ? a / b : op === '%' ? a % b : Math.pow(a, b);
      }
      return a;
    }
    var v = expr(1); if (i !== tk.length || !isFinite(v)) throw Error();
    return Number(v.toPrecision(12));
  }
  function equal() {
    try { O.textContent = evaluate(X.value).toLocaleString(window.CD.locale, { maximumFractionDigits: 10 }); } catch (e) { O.textContent = ui.error || 'Error'; }
  }
  var MAP = { 'x³': '^3', '∛': '∛(', 'eˣ': 'e^', '10ˣ': '10^', 'mod': ' mod ', '√': 'sqrt(', 'x²': '^2', 'xʸ': '^', 'π': 'π', 'sin': 'sin(', 'cos': 'cos(', 'tan': 'tan(', 'log': 'log(', 'ln': 'ln(', 'abs': 'abs(' };
  box.querySelector('.sci-k').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    var k = b.getAttribute('data-k');
    if (k === '=') equal();
    else if (k === 'AC') { X.value = ''; O.textContent = '0'; }
    else if (k === '⌫') X.value = X.value.slice(0, -1);
    else if (k === '1/x') X.value = '1/(' + X.value + ')';
    else if (k === '±') X.value = X.value ? '−(' + X.value + ')' : '−';
    else if (k === '%' ) X.value += '/100';
    else X.value += MAP[k] || k;
  });
  X.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); equal(); } });
  X.removeAttribute('inputmode');
  ang.addEventListener('click', function () { ang.textContent = ang.textContent === 'DEG' ? 'RAD' : 'DEG'; });
  box.querySelector('.sci-m').addEventListener('click', function (e) {
    var b = e.target.closest('[data-mode]'); if (!b) return;
    box.classList.toggle('basic', b.getAttribute('data-mode') === 'basic');
    box.querySelectorAll('[data-mode]').forEach(function (x) { x.classList.toggle('on', x === b); });
  });
  var c = d.getElementById('sc-c');
  c.addEventListener('click', function () {
    var col = box.classList.toggle('collapsed');
    c.textContent = col ? ui.expand : ui.collapse; c.setAttribute('aria-expanded', col ? 'false' : 'true');
  });
})();
