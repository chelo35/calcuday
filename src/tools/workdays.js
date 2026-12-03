/* CalcuDay tool: business days between two dates, or the date N business days after a start, with weekend choice,
 * national public holidays (US, DE, FR, ES, BR, TR; Easter-based ones computed, TR religious holidays from Diyanet
 * dates 2025–2027) and extra days off. All arithmetic in UTC days so time zones and DST never shift a day. */
(function (root) {
  'use strict';
  var DAY = 864e5, U = function (y, m, d) { return Date.UTC(y, m - 1, d); };
  function easter(y) {
    var a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3),
      h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451),
      mo = Math.floor((h + l - 7 * m + 114) / 31), da = ((h + l - 7 * m + 114) % 31) + 1;
    return U(y, mo, da);
  }
  function nth(y, m, wd, n) { /* n-th weekday (0 = Sun) of month; n = -1 → last */
    if (n > 0) { var d = U(y, m, 1), off = (wd - new Date(d).getUTCDay() + 7) % 7; return d + (off + (n - 1) * 7) * DAY; }
    var e = U(y, m + 1, 1) - DAY; return e - ((new Date(e).getUTCDay() - wd + 7) % 7) * DAY;
  }
  function obs(t) { var w = new Date(t).getUTCDay(); return w === 6 ? t - DAY : w === 0 ? t + DAY : t; }
  /* Turkish religious holidays (Diyanet calendar): first day + length */
  var TRR = { 2025: [[U(2025, 3, 30), 3], [U(2025, 6, 6), 4]], 2026: [[U(2026, 3, 20), 3], [U(2026, 5, 27), 4]], 2027: [[U(2027, 3, 9), 3], [U(2027, 5, 16), 4]] };
  var HOL = {
    us: function (y) { return [[obs(U(y, 1, 1)), "New Year's Day"], [nth(y, 1, 1, 3), 'Martin Luther King Jr. Day'], [nth(y, 2, 1, 3), "Washington's Birthday"], [nth(y, 5, 1, -1), 'Memorial Day'],
      [obs(U(y, 6, 19)), 'Juneteenth'], [obs(U(y, 7, 4)), 'Independence Day'], [nth(y, 9, 1, 1), 'Labor Day'], [nth(y, 10, 1, 2), 'Columbus Day'], [obs(U(y, 11, 11)), 'Veterans Day'],
      [nth(y, 11, 4, 4), 'Thanksgiving Day'], [obs(U(y, 12, 25)), 'Christmas Day']]; },
    de: function (y) { var e = easter(y); return [[U(y, 1, 1), 'Neujahr'], [e - 2 * DAY, 'Karfreitag'], [e + DAY, 'Ostermontag'], [U(y, 5, 1), 'Tag der Arbeit'], [e + 39 * DAY, 'Christi Himmelfahrt'],
      [e + 50 * DAY, 'Pfingstmontag'], [U(y, 10, 3), 'Tag der Deutschen Einheit'], [U(y, 12, 25), '1. Weihnachtstag'], [U(y, 12, 26), '2. Weihnachtstag']]; },
    fr: function (y) { var e = easter(y); return [[U(y, 1, 1), "Jour de l'an"], [e + DAY, 'Lundi de Pâques'], [U(y, 5, 1), 'Fête du Travail'], [U(y, 5, 8), 'Victoire 1945'], [e + 39 * DAY, 'Ascension'],
      [e + 50 * DAY, 'Lundi de Pentecôte'], [U(y, 7, 14), 'Fête nationale'], [U(y, 8, 15), 'Assomption'], [U(y, 11, 1), 'Toussaint'], [U(y, 11, 11), 'Armistice 1918'], [U(y, 12, 25), 'Noël']]; },
    es: function (y) { var e = easter(y); return [[U(y, 1, 1), 'Año Nuevo'], [U(y, 1, 6), 'Epifanía del Señor'], [e - 2 * DAY, 'Viernes Santo'], [U(y, 5, 1), 'Fiesta del Trabajo'], [U(y, 8, 15), 'Asunción de la Virgen'],
      [U(y, 10, 12), 'Fiesta Nacional de España'], [U(y, 11, 1), 'Todos los Santos'], [U(y, 12, 6), 'Día de la Constitución'], [U(y, 12, 8), 'Inmaculada Concepción'], [U(y, 12, 25), 'Navidad']]; },
    br: function (y) { var e = easter(y); return [[U(y, 1, 1), 'Confraternização Universal'], [e - 2 * DAY, 'Sexta-feira Santa'], [U(y, 4, 21), 'Tiradentes'], [U(y, 5, 1), 'Dia do Trabalho'], [U(y, 9, 7), 'Independência do Brasil'],
      [U(y, 10, 12), 'Nossa Senhora Aparecida'], [U(y, 11, 2), 'Finados'], [U(y, 11, 15), 'Proclamação da República'], [U(y, 11, 20), 'Dia da Consciência Negra'], [U(y, 12, 25), 'Natal']]; },
    tr: function (y) {
      var r = [[U(y, 1, 1), 'Yılbaşı'], [U(y, 4, 23), 'Ulusal Egemenlik ve Çocuk Bayramı'], [U(y, 5, 1), 'Emek ve Dayanışma Günü'], [U(y, 5, 19), "Atatürk'ü Anma, Gençlik ve Spor Bayramı"],
        [U(y, 7, 15), 'Demokrasi ve Milli Birlik Günü'], [U(y, 8, 30), 'Zafer Bayramı'], [U(y, 10, 29), 'Cumhuriyet Bayramı']];
      (TRR[y] || []).forEach(function (b, bi) { for (var i = 0; i < b[1]; i++) r.push([b[0] + i * DAY, (bi ? 'Kurban Bayramı ' : 'Ramazan Bayramı ') + (i + 1) + '. gün']); });
      return r;
    }
  };
  var WE = { satsun: [6, 0], frisat: [5, 6], sun: [0] };
  function parse(s) { var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(s).trim()); if (!m) return NaN; var t = U(+m[1], +m[2], +m[3]); return new Date(t).getUTCDate() === +m[3] ? t : NaN; }
  var L = function (en, de, fr, es, pt, tr) { return { _: en, de: de, fr: fr, es: es, pt: pt, tr: tr }; };

  var T = {
    id: 'workdays',
    category: 'edu',
    inputs: [
      { id: 'mode', type: 'select', options: ['between', 'add'], def: { _: 'between' } },
      { id: 'start', type: 'date', def: { _: '2027-01-04' } },
      { id: 'end', type: 'date', def: { _: '2027-03-31' } },
      { id: 'add', type: 'number', min: 1, max: 5000, step: 1, def: { _: 30 } },
      { id: 'country', type: 'select', options: ['none', 'us', 'de', 'fr', 'es', 'br', 'tr'], def: L('us', 'de', 'fr', 'es', 'br', 'tr') },
      { id: 'weekend', type: 'select', options: ['satsun', 'frisat', 'sun'], def: { _: 'satsun' } },
      { id: 'incl', type: 'select', options: ['yes', 'no'], def: { _: 'yes' } },
      { id: 'vac', type: 'number', min: 0, max: 1000, step: 1, def: { _: 0 } },
      { id: 'hpd', type: 'number', unit: 'hd', min: 0.5, max: 24, step: 0.5, def: L(8, 8, 7, 8, 8, 9) }
    ],
    layout: [['mode'], ['start'], ['end'], ['add'], ['country', 'weekend'], { g: 'opts', closed: true, rows: [['incl', 'vac'], ['hpd']] }],
    compute: function (v) {
      var s = parse(v.start), add = v.mode === 'add';
      if (isNaN(s)) return { error: 'eDate' };
      var we = WE[v.weekend] || WE.satsun, hol = {}, years = {}, vac = Math.round(v.vac);
      var isWE = function (t) { return we.indexOf(new Date(t).getUTCDay()) > -1; };
      var holOf = function (t) {
        var y = new Date(t).getUTCFullYear();
        if (!years[y]) { years[y] = 1; if (HOL[v.country]) HOL[v.country](y).forEach(function (h) { if (!hol[h[0]]) hol[h[0]] = h[1]; }); }
        return hol[t];
      };
      var e;
      if (add) {
        var need = Math.round(v.add) + vac, t = s, got = 0, guard = 0;
        while (guard++ < 40000) { if (!isWE(t) && !holOf(t)) { got++; if (got >= need) break; } t += DAY; }
        e = t;
      } else {
        e = parse(v.end);
        if (isNaN(e)) return { error: 'eDate' };
        if (e < s) return { error: 'eOrder' };
        if (v.incl === 'no') e -= DAY;
      }
      if ((e - s) / DAY > 366 * 30) return { error: 'eLong' };
      var cal = Math.round((e - s) / DAY) + 1, work = 0, wend = 0, hc = 0, list = [], months = [], mk = {}, first = null, last = null;
      for (var d = s; d <= e; d += DAY) {
        var dt = new Date(d), key = dt.getUTCFullYear() * 12 + dt.getUTCMonth();
        if (mk[key] == null) { mk[key] = months.length; months.push({ kf: 'mon', kv: U(dt.getUTCFullYear(), dt.getUTCMonth() + 1, 1), v: 0, c: 1 }); }
        var h = holOf(d);
        if (isWE(d)) { wend++; if (h) list.push([d, h, 'sWeekend']); }
        else if (h) { hc++; list.push([d, h, 'sOff']); }
        else { work++; months[mk[key]].v++; if (first == null) first = d; last = d; }
      }
      var net = Math.max(0, work - vac);
      if (months.length > 24) { /* long ranges: business days per year */
        var yrs = {}, ys = [];
        months.forEach(function (m) { var y = new Date(m.kv).getUTCFullYear(); if (!yrs[y]) { yrs[y] = { kf: 'int', kv: y, v: 0, c: 1 }; ys.push(yrs[y]); } yrs[y].v += m.v; });
        months = ys;
      }
      var futureTR = v.country === 'tr' && new Date(e).getUTCFullYear() > 2027;
      return {
        kpis: [
          add ? { k: 'kDue', up: 0, v: e, f: 'dateW', tone: 'good', sub: 'subCal', subV: cal, subF: 'n0' }
            : { k: 'kWork', up: 0, v: net, f: 'n0', tone: 'good', sub: 'subCal', subV: cal, subF: 'n0' },
          { k: 'kHours', up: 0, v: net * v.hpd, f: 'n0', sub: 'subWeeks', subV: net / (7 - we.length), subF: 'num1' },
          { k: 'kOff', up: 0, v: wend, f: 'n0', sub: 'subHol', subV: hc, subF: 'n0' },
          add ? { k: 'kWorkAdd', up: 0, v: net, f: 'n0', sub: 'subVac', subV: vac, subF: 'n0' }
            : { k: 'kLast', up: 0, v: last, f: 'dateW', sub: 'subFirst', subV: first, subF: 'date' }
        ],
        charts: [
          { type: 'donut', t: 'cSplit', f: 'n0', cf: 'n0', cl: 'lWorkC', center: net, data: [{ k: 'lWork', v: net, c: 1 }, { k: 'lWeekend', v: wend, c: 4 }, { k: 'lHol', v: hc, c: 3 }, { k: 'lVac', v: Math.min(vac, work), c: 2 }].filter(function (d) { return d.v > 0; }) },
          { type: 'hbars', t: months.length && months[0].kf === 'int' ? 'cYears' : 'cMonths', f: 'n0', data: months }
        ],
        table: { t: 'tHol', cols: ['lDate', 'lName', 'lEffect'], f: ['dateW', 'txt', 'key'], rows: list.slice(0, 200) },
        note: futureTR ? { k: 'nTR' } : v.country === 'none' ? { k: 'nNone' } : null
      };
    }
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = T;
  else (root.CDTools = root.CDTools || {})[T.id] = T;
})(this);
