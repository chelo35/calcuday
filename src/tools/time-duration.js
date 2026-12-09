/* CalcuDay tool: hours between two clock times and a simple timesheet. One line per shift: a label (optional) and two times
 * (13:30, 1:30pm, 13.30 or 1330). An end before the start means the shift runs past midnight. Break minutes are deducted from
 * each shift longer than the "break after" hours; times can be rounded to 5/6/10/15 minutes; hours above the weekly threshold are overtime. */
(function (root) {
  'use strict';
  var RX = /(\d{1,2})(?:[:.h]\s?(\d{2})|(\d{2}))?\s*(am|pm|a\.m\.|p\.m\.)?/gi;
  function parse(line) {
    var out = [], m; RX.lastIndex = 0;
    var s = line.replace(/^\s*[^\d\s]+[\s,:-]*/, ''); /* drop a leading day label */
    while ((m = RX.exec(s)) && out.length < 2) {
      var h = +m[1], mi = +(m[2] || m[3] || 0), ap = (m[4] || '').toLowerCase().charAt(0);
      if (ap === 'p' && h < 12) h += 12; if (ap === 'a' && h === 12) h = 0;
      if (h > 24 || mi > 59) return null;
      out.push(h * 60 + mi);
    }
    if (out.length < 2) return null;
    var lab = (line.match(/^\s*([^\d\s][^\d]*?)[\s,:-]*\d/) || [])[1] || '';
    return { a: out[0], b: out[1], lab: lab.trim().slice(0, 14) };
  }
  var hhmm = function (m) { m = ((m % 1440) + 1440) % 1440; var h = Math.floor(m / 60), x = m % 60; return (h < 10 ? '0' : '') + h + ':' + (x < 10 ? '0' : '') + x; };
  var T = {
    id: 'time-duration',
    category: 'edu',
    inputs: [
      { id: 'times', type: 'area', rows: 6, def: {
        _: 'Mon 9:00am - 5:30pm\nTue 9:00am - 5:30pm\nWed 8:45am - 6:15pm\nThu 9:00am - 5:00pm\nFri 9:00am - 4:00pm',
        de: 'Mo 08:00 - 16:45\nDi 08:00 - 17:30\nMi 07:30 - 16:00\nDo 08:00 - 18:15\nFr 08:00 - 14:00',
        fr: 'Lun 08:30 - 17:30\nMar 08:30 - 18:00\nMer 09:00 - 17:00\nJeu 08:30 - 17:30\nVen 08:30 - 16:30',
        es: 'Lun 08:00 - 17:00\nMar 08:00 - 17:00\nMié 08:00 - 17:30\nJue 08:00 - 17:00\nVie 08:00 - 15:00',
        pt: 'Seg 08:00 - 17:48\nTer 08:00 - 18:30\nQua 08:00 - 17:48\nQui 08:00 - 17:48\nSex 08:00 - 17:00',
        tr: 'Pzt 08:30 - 18:00\nSal 08:30 - 18:00\nÇar 08:30 - 19:30\nPer 08:30 - 18:00\nCum 08:30 - 18:00\nCmt 09:00 - 13:00' } },
      { id: 'brk', type: 'number', unit: 'min', min: 0, max: 600, step: 5, def: { _: 30, de: 45, fr: 60, es: 60, pt: 60, tr: 60 } },
      { id: 'after', type: 'number', unit: 'hrs', min: 0, max: 24, step: 0.5, def: { _: 6 } },
      { id: 'round', type: 'select', options: ['0', '5', '6', '10', '15'], def: { _: '0' } },
      { id: 'limit', type: 'number', unit: 'hw', min: 0, max: 168, step: 0.5, def: { _: 40, de: 40, fr: 35, es: 40, pt: 44, tr: 45 } },
      { id: 'rate', type: 'number', unit: 'cur', min: 0, max: 1e6, step: 0.5, optional: true, def: { _: 25, de: 18, fr: 14, es: 12, pt: 20, tr: 200 } },
      { id: 'mult', type: 'number', unit: '×', min: 1, max: 5, step: 0.05, def: { _: 1.5, de: 1.25, fr: 1.25, es: 1.25, pt: 1.5, tr: 1.5 } },
      { id: 'cur', type: 'select', options: ['USD', 'EUR', 'GBP', 'TRY', 'BRL', 'MXN', 'CHF', 'CAD', 'AUD', 'INR'], def: { _: 'USD', de: 'EUR', fr: 'EUR', es: 'EUR', pt: 'BRL', tr: 'TRY' } }
    ],
    layout: [['times'], ['brk', 'after'], ['round'], { g: 'pay', closed: true, rows: [['limit'], ['rate', 'mult'], ['cur']] }],
    compute: function (v) {
      var R = +v.round, rnd = function (m) { return R ? Math.round(m / R) * R : m; };
      var lines = String(v.times || '').split(/\n/).filter(function (l) { return l.trim(); }), shifts = [], bad = 0;
      lines.forEach(function (l) { var p = parse(l); if (p) shifts.push(p); else bad++; });
      if (!shifts.length) return { error: 'eNone' };
      var tot = 0, brk = 0, rows = [], bars = [];
      shifts.forEach(function (s, i) {
        var a = rnd(s.a), b = rnd(s.b), span = b - a; if (span <= 0) span += 1440;
        var br = span > v.after * 60 && span > v.brk ? +v.brk : 0, w = span - br; tot += w; brk += br;
        var lab = s.lab || '#' + (i + 1);
        rows.push([lab, hhmm(a), hhmm(b) + (b <= a ? ' (+1)' : ''), br, w, w / 60]);
        bars.push({ k: lab, v: w / 60, c: w / 60 > 10 ? 1 : 4 });
      });
      var lim = v.limit * 60, ot = lim > 0 ? Math.max(0, tot - lim) : 0, reg = tot - ot, pay = (reg + ot * v.mult) / 60 * v.rate;
      return {
        kpis: [
          { k: 'kTotal', up: 0, v: tot, f: 'hm', tone: 'good', sub: 'subShifts', subV: shifts.length, subF: 'int' },
          { k: 'kDecimal', up: 0, v: tot / 60, f: 'num', sub: 'subAvg', subV: tot / shifts.length / 60, subF: 'num' },
          { k: 'kOt', up: 0, v: ot, f: 'hm', tone: ot > 0 ? 'bad' : '', sub: 'subLimit', subV: v.limit, subF: 'num' },
          v.rate > 0 ? { k: 'kPay', up: 0, v: pay, f: 'cur', sub: 'subRate', subV: v.rate, subF: 'curP' } : { k: 'kBreaks', up: 0, v: brk, f: 'hm', sub: 'subBreaks' }
        ],
        charts: [
          { type: 'hbars', t: 'cDays', f: 'num', data: bars },
          { type: 'donut', t: 'cSplit', f: 'hm', cf: 'hm', center: tot, data: [{ k: 'lRegular', v: reg, c: 4 }, { k: 'lOvertime', v: ot, c: 1 }, { k: 'lBreak', v: brk, c: 6 }] }
        ],
        table: { t: 'tSheet', cols: ['lShift', 'lStart', 'lEnd', 'lBreakMin', 'lWorked', 'lDec'], f: ['txt', 'txt', 'txt', 'n0', 'hm', 'num'], rows: rows },
        note: bad ? { k: 'nBad', v: bad } : null
      };
    }
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = T;
  else (root.CDTools = root.CDTools || {})[T.id] = T;
})(this);
