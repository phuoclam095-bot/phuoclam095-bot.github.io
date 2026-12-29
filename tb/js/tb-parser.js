/* Trợ lý Nhắc việc – Bộ phân tích câu lệnh tiếng Việt (giờ, ngày, nhắc trước, công việc)
   Hoạt động không dấu (không phân biệt hoa/thường), không phụ thuộc thư viện ngoài. */
(function (global) {
  'use strict';

  function stripChar(ch) {
    var c = ch.toLowerCase();
    if (c === 'đ') return 'd';
    try {
      var n = c.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
      return n.length ? n : c;
    } catch (e) {
      return c;
    }
  }

  // Chuẩn hoá bỏ dấu nhưng GIỮ NGUYÊN độ dài để cắt đúng vị trí trên chuỗi gốc
  function normKeepLen(s) {
    var out = '';
    for (var i = 0; i < s.length; i++) {
      var ch = s.charAt(i);
      var n = stripChar(ch);
      out += (n.length === 1 ? n : (n.charAt(0) || ' '));
    }
    return out;
  }

  function normText(s) {
    return normKeepLen(String(s == null ? '' : s));
  }

  var W1 = 'khong|mot|hai|ba|bon|tu|nam|lam|sau|bay|tam|chin';
  var NUM = '(?:\\d{1,4}|muoi(?:\\s+(?:' + W1 + '))?|(?:hai|ba|bon|nam|sau|bay|tam|chin)\\s+muoi(?:\\s+(?:mot|hai|ba|bon|tu|nam|lam|sau|bay|chin))?|' + W1 + ')';
  var UNITS = { khong: 0, mot: 1, hai: 2, ba: 3, bon: 4, tu: 4, nam: 5, lam: 5, sau: 6, bay: 7, tam: 8, chin: 9 };

  function parseNum(s) {
    s = String(s == null ? '' : s).trim().replace(/\s+/g, ' ');
    if (/^\d+$/.test(s)) return parseInt(s, 10);
    var p = s.split(' ');
    if (p.length === 1) return UNITS[p[0]] != null ? UNITS[p[0]] : NaN;
    if (p[0] === 'muoi') return 10 + (p[1] && UNITS[p[1]] != null ? UNITS[p[1]] : 0);
    if (p[1] === 'muoi') {
      var tens = (UNITS[p[0]] != null ? UNITS[p[0]] : 0) * 10;
      var unit = p[2] && UNITS[p[2]] != null ? UNITS[p[2]] : 0;
      return tens + unit;
    }
    return NaN;
  }

  function pad2(n) { return n < 10 ? '0' + n : '' + n; }

  function dateKey(d) {
    return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
  }

  function addDays(d, n) {
    var x = new Date(d.getFullYear(), d.getMonth(), d.getDate(), d.getHours(), d.getMinutes(), d.getSeconds(), d.getMilliseconds());
    x.setDate(x.getDate() + n);
    return x;
  }

  function applyPeriod(hour, period) {
    if (!period) return hour;
    if (period === 'sang') return hour === 12 ? 0 : hour;
    if (period === 'trua') return (hour >= 1 && hour <= 5) ? hour + 12 : hour;
    if (period === 'chieu') return (hour >= 1 && hour <= 11) ? hour + 12 : hour;
    if (period === 'toi' || period === 'dem' || period === 'khuya') {
      return (hour >= 1 && hour <= 11) ? hour + 12 : (hour === 12 ? 0 : hour);
    }
    return hour;
  }

  function parse(text, baseNow) {
    var original = String(text == null ? '' : text).trim();
    var now = baseNow ? new Date(baseNow.getTime ? baseNow.getTime() : baseNow) : new Date();
    var low = original.toLowerCase();
    var norm = normKeepLen(original);
    var spans = [];
    var warnings = [];
    var title = '';
    var dueAt = null;
    var remindBefore = 0;
    var ok = false;

    function mark(s, e) {
      if (e > s) spans.push([s, e]);
    }

    function firstMatch(re) {
      re.lastIndex = 0;
      var m = re.exec(norm);
      return m;
    }

    function allMatches(re) {
      re.lastIndex = 0;
      var out = [], m;
      while ((m = re.exec(norm))) {
        if (m[0].length === 0) { re.lastIndex++; continue; }
        out.push(m);
      }
      return out;
    }

    /* ---------- 1) Nhắc trước bao lâu ---------- */
    var unitMin = { phut: 1, p: 1, tieng: 60, gio: 60, ngay: 1440, tuan: 10080 };
    var remindPatterns = [
      new RegExp('(?:nhac|bao)\\s+(?:toi\\s+|minh\\s+|cho\\s+toi\\s+|cho\\s+minh\\s+)?(?:truoc|som(?:\\s+hon)?)\\s+(' + NUM + ')\\s*(phut|p|tieng|gio|ngay|tuan)\\b', 'g'),
      new RegExp('(?:nhac|bao)\\s+(?:toi\\s+|minh\\s+|cho\\s+toi\\s+|cho\\s+minh\\s+)?(' + NUM + ')\\s*(phut|p|tieng|gio|ngay|tuan)\\s+truoc\\b', 'g'),
      new RegExp('(?:^|\\s)truoc\\s+(' + NUM + ')\\s*(phut|ngay|tuan)\\b', 'g')
    ];
    remindPatterns.forEach(function (re) {
      allMatches(re).forEach(function (m) {
        var num = parseNum(m[1]);
        var unit = m[2];
        if (!isFinite(num) || !unitMin[unit]) return;
        var mins = Math.round(num * unitMin[unit]);
        if (mins >= 1 && mins <= 20160 && mins > remindBefore) remindBefore = mins;
        mark(m.index, m.index + m[0].length);
      });
    });

    /* ---------- 2) Thời gian tương đối: sau 15 phút / 2 tiếng nữa / 1 tiếng rưỡi nữa ---------- */
    var relMinutes = null;
    var reRel1 = new RegExp('(?:^|\\s)sau\\s+(' + NUM + ')\\s*(phut|tieng|gio|ngay)\\b(?:\\s+(ruoi)\\b)?(?:\\s+nua\\b)?', 'g');
    var reRel2 = new RegExp('(?:^|\\s)(' + NUM + ')\\s*(phut|tieng|gio|ngay)\\b(?:\\s+(ruoi)\\b)?\\s+nua\\b', 'g');
    [reRel1, reRel2].forEach(function (re) {
      if (relMinutes != null) return;
      allMatches(re).forEach(function (m) {
        if (relMinutes != null) return;
        // "tuần sau 9 giờ", "hôm sau 8 giờ"... là mốc ngày, không phải "sau 9 giờ"
        var sauPos = m.index + m[0].indexOf('sau');
        if (sauPos >= m.index) {
          var prevWord = (norm.slice(0, sauPos).match(/([a-z0-9]+)\s*$/) || [])[1] || '';
          if (/^(tuan|hom|ngay|thu|lan|buoi)$/.test(prevWord)) return;
          // "sau" phải là từ đứng riêng (không phải đuôi của "tuần sau" đã bị chặn ở trên)
          var chkBefore = norm.charAt(sauPos - 1);
          if (chkBefore && /[a-z0-9]/.test(chkBefore)) return;
        }
        var num = parseNum(m[1]);
        var unit = m[2];
        if (!isFinite(num)) return;
        var factor = unit === 'phut' ? 1 : (unit === 'ngay' ? 1440 : 60);
        var mins = num * factor;
        if (m[3]) mins += (unit === 'ngay' ? 720 : 30);
        if (mins <= 0 || mins > 20160) return;
        relMinutes = mins;
        mark(m.index, m.index + m[0].length);
      });
    });

    var timeHour = null, timeMin = 0, timeFound = false, dateExplicit = false;
    var relDayOffset = null;
    var weekdayTarget = null;
    var nextWeek = false;
    var expDate = null; // {day, month, year|null}

    if (relMinutes != null) {
      dueAt = new Date(now.getTime() + relMinutes * 60000);
      dueAt.setSeconds(0, 0);
      ok = true;
    } else {
      /* ---------- 3) Ngày ---------- */
      // 3a) Ngày dd/mm(/yyyy)
      var reDMY = /(?:^|[^\d:])(\d{1,2})\s*\/\s*(\d{1,2})(?:\s*\/\s*(\d{2,4}))?/g;
      allMatches(reDMY).forEach(function (m) {
        if (expDate) return;
        var d = parseInt(m[1], 10), mo = parseInt(m[2], 10);
        if (d < 1 || d > 31 || mo < 1 || mo > 12) return;
        var y = m[3] ? parseInt(m[3], 10) : null;
        if (y != null && y < 100) y += 2000;
        expDate = { day: d, month: mo, year: y };
        dateExplicit = true;
        // bỏ cả ký tự đứng trước (nếu là khoảng trắng) để sạch tiêu đề
        var s = m.index;
        var e = m.index + m[0].length;
        if (s < e && !/\d/.test(norm.charAt(s))) s++;
        mark(s, e);
      });
      // 3b) ngày X [tháng Y] [năm Z]
      var reDayMonth = new RegExp('ngay\\s+(\\d{1,2})(?:\\s+thang\\s+(\\d{1,2}))?(?:\\s+nam\\s+(\\d{4}))?', 'g');
      allMatches(reDayMonth).forEach(function (m) {
        if (expDate) return;
        var d = parseInt(m[1], 10);
        var mo = m[2] ? parseInt(m[2], 10) : (now.getMonth() + 1);
        var y = m[3] ? parseInt(m[3], 10) : null;
        if (d < 1 || d > 31 || mo < 1 || mo > 12) return;
        expDate = { day: d, month: mo, year: y };
        dateExplicit = true;
        mark(m.index, m.index + m[0].length);
      });
      // 3c) ngày tương đối
      var relDayPatterns = [
        { re: /(?:^|\s)(hom nay)\b/g, val: 0 },
        { re: /(?:^|\s)(ngay mai|mai)\b/g, val: 1 },
        { re: /(?:^|\s)(ngay kia|ngay mot)\b/g, val: 2 }
      ];
      relDayPatterns.forEach(function (it) {
        allMatches(it.re).forEach(function (m) {
          if (relDayOffset != null) return;
          if (it.val === 0 && relDayOffset == null) {
            // "hôm nay" ưu tiên hơn "mai" nếu chỉ có 1; nhưng "sáng mai" không chứa "hôm nay"
          }
          relDayOffset = it.val;
          dateExplicit = true;
          var s = m.index;
          if (s < m.index + m[0].length && norm.charAt(s) === ' ') s++;
          mark(s, m.index + m[0].length);
        });
      });
      // 3d) thứ trong tuần (kèm "này" / "tuần này" nếu có)
      var reWeek = /(?:^|\s)(chu\s+nhat|thu\s*(?:hai|ba|tu|nam|sau|bay|[2-7]))(?:\s+(nay|tuan nay))?\b/g;
      allMatches(reWeek).forEach(function (m) {
        if (weekdayTarget != null) return;
        var w = m[1].replace(/\s+/g, ' ').trim();
        var map = { 'chu nhat': 0, 'thu hai': 1, 'thu 2': 1, 'thu ba': 2, 'thu 3': 2, 'thu tu': 3, 'thu 4': 3, 'thu nam': 4, 'thu 5': 4, 'thu sau': 5, 'thu 6': 5, 'thu bay': 6, 'thu 7': 6 };
        if (map[w] == null) return;
        weekdayTarget = map[w];
        var s = m.index;
        if (norm.charAt(s) === ' ') s++;
        mark(s, m.index + m[0].length);
      });
      // 3e) tuần sau / tuần tới / cuối tuần
      allMatches(/(?:^|\s)(tuan sau|tuan toi)\b/g).forEach(function (m) {
        nextWeek = true;
        dateExplicit = true;
        var s = m.index;
        if (norm.charAt(s) === ' ') s++;
        mark(s, m.index + m[0].length);
      });
      var reWeekend = /(?:^|\s)(cuoi tuan)\b/g;
      allMatches(reWeekend).forEach(function (m) {
        if (weekdayTarget == null) weekdayTarget = 6;
        dateExplicit = true;
        var s = m.index;
        if (norm.charAt(s) === ' ') s++;
        mark(s, m.index + m[0].length);
      });

      /* ---------- 4) Buổi trong ngày ---------- */
      var period = null, periodSpan = null;
      var periodWords = [
        ['sang', 'sang'], ['trua', 'trua'], ['chieu', 'chieu'], ['toi', 'toi'], ['dem', 'dem'], ['khuya', 'khuya']
      ];
      for (var pi = 0; pi < periodWords.length && !period; pi++) {
        var reP = new RegExp('(?:^|[^a-z])(' + periodWords[pi][0] + ')(?=$|[^a-z])', 'g');
        var pm;
        while ((pm = reP.exec(norm))) {
          var ps = pm.index + (pm[0].length - pm[1].length);
          var pe = pm.index + pm[0].length;
          var pKey = periodWords[pi][1];
          // "tôi" (pronoun) và "tối" (evening) đều thành "toi" khi bỏ dấu -> phân biệt bằng dấu gốc / ngữ cảnh
          if (pKey === 'toi') {
            var vowel = low.charAt(ps + 1);
            var nextWord = (norm.slice(pe).match(/^\s+([a-z0-9]+)/) || [])[1] || '';
            var accentedEvening = (vowel === 'ố');
            var ctxEvening = (nextWord === 'nay' || nextWord === 'mai' || nextWord === 'kia') || nextWord === '' || /^[,.;:!?]/.test(norm.slice(pe).replace(/^\s+/, '').charAt(0) || '');
            if (!accentedEvening && !ctxEvening) continue;
          }
          period = pKey;
          periodSpan = [ps, pe];
          break;
        }
      }

      /* ---------- 5) Giờ ---------- */
      var timeCandidates = [];
      function pushTime(h, mi, s, e) {
        if (!isFinite(h) || !isFinite(mi)) return;
        if (h < 0 || h > 24 || mi < 0 || mi > 59) return;
        timeCandidates.push({ h: h, m: mi, s: s, e: e });
      }
      // 5a) giờ:phút (24h)
      allMatches(/(?:^|[^\d])(\d{1,2})\s*:\s*(\d{1,2})(?!\d)/g).forEach(function (m) {
        var s = m.index;
        if (!/\d/.test(norm.charAt(s))) s++;
        pushTime(parseInt(m[1], 10), parseInt(m[2], 10), s, m.index + m[0].length);
      });
      // 5a2) dạng 7.30 / 7,30 / 19.00 (một số bộ nhận diện giọng nói trả về dấu chấm)
      allMatches(/(?:^|[^\d])(\d{1,2})\s*[.,]\s*(\d{2})(?!\d)/g).forEach(function (m) {
        var s = m.index;
        if (!/\d/.test(norm.charAt(s))) s++;
        pushTime(parseInt(m[1], 10), parseInt(m[2], 10), s, m.index + m[0].length);
      });
      // 5a3) dạng 7g30 / 7 g 30 / 7g (viết tắt "g" cho giờ, không nhầm với chữ "giờ")
      allMatches(/(?:^|[^\d])(\d{1,2})\s*g\s*(\d{2})(?!\d)/g).forEach(function (m) {
        var s = m.index;
        if (!/\d/.test(norm.charAt(s))) s++;
        pushTime(parseInt(m[1], 10), parseInt(m[2], 10), s, m.index + m[0].length);
      });
      allMatches(/(?:^|[^\d])(\d{1,2})\s*g(?![a-z0-9])/g).forEach(function (m) {
        var s = m.index;
        if (!/\d/.test(norm.charAt(s))) s++;
        pushTime(parseInt(m[1], 10), 0, s, m.index + m[0].length);
      });
      // 5b) 7h / 7h30
      allMatches(/(?:^|[^\d])(\d{1,2})\s*h\s*(\d{2})?(?!\d)/g).forEach(function (m) {
        var s = m.index;
        if (!/\d/.test(norm.charAt(s))) s++;
        var mi = m[2] ? parseInt(m[2], 10) : 0;
        // "7h" không dính chữ số phía trước; "7h30" lấy 30
        pushTime(parseInt(m[1], 10), mi, s, m.index + m[0].length);
      });
      // 5c) số + giờ [phút | rưỡi | kém X]
      var reGioNum = new RegExp('(?:^|[^\\d])(\\d{1,2})\\s*gio\\b\\s*(?:(\\d{1,2})\\s*(?:phut|p)?\\b|(ruoi)\\b|kem\\s+(' + NUM + ')\\b(?:\\s*(?:phut|p))?)?', 'g');
      allMatches(reGioNum).forEach(function (m) {
        var s = m.index;
        if (!/\d/.test(norm.charAt(s))) s++;
        var h = parseInt(m[1], 10), mi = 0;
        if (m[2] != null) mi = parseInt(m[2], 10);
        else if (m[3]) mi = 30;
        else if (m[4] != null) { var k = parseNum(m[4]); if (isFinite(k)) { h -= 1; mi = 60 - k; } }
        pushTime(h, mi, s, m.index + m[0].length);
      });
      // 5d) số bằng chữ + giờ [phút | rưỡi | kém X]
      var reGioWord = new RegExp('(?:^|[^a-z0-9])(' + NUM + ')\\s*gio\\b\\s*(?:(' + NUM + ')\\s*(?:phut|p)?\\b|(ruoi)\\b|kem\\s+(' + NUM + ')\\b(?:\\s*(?:phut|p))?)?', 'g');
      allMatches(reGioWord).forEach(function (m) {
        var s = m.index;
        if (!/[a-z0-9]/.test(norm.charAt(s))) s++;
        var h = parseNum(m[1]), mi = 0;
        if (m[2] != null) mi = parseNum(m[2]);
        else if (m[3]) mi = 30;
        else if (m[4] != null) { var k = parseNum(m[4]); if (isFinite(k)) { h -= 1; mi = 60 - k; } }
        pushTime(h, mi, s, m.index + m[0].length);
      });
      // 5e) "7 tiếng sáng / 7 tiếng tối" — cách nói miền Bắc: "tiếng" = "giờ" (chỉ nhận khi có buổi đi kèm)
      function overlapsMarked(s, e) {
        for (var i = 0; i < spans.length; i++) {
          if (spans[i][0] < e && spans[i][1] > s) return true;
        }
        return false;
      }
      allMatches(/(?:^|[^\d])(\d{1,2})\s*tieng\s+(sang|trua|chieu|toi|dem|khuya)(?=$|[^a-z])/g).forEach(function (m) {
        var s = m.index;
        if (!/\d/.test(norm.charAt(s))) s++;
        if (overlapsMarked(s, m.index + m[0].length)) return;
        pushTime(parseInt(m[1], 10), 0, s, m.index + m[0].length);
      });
      // 5f) "7 tiếng" đứng một mình (không có "giờ" nào khác, không phải "nhắc trước 1 tiếng")
      if (!timeCandidates.length) {
        allMatches(/(?:^|[^\d])(\d{1,2})\s*tieng(?![a-z0-9])/g).forEach(function (m) {
          var s = m.index;
          if (!/\d/.test(norm.charAt(s))) s++;
          if (overlapsMarked(s, m.index + m[0].length)) return;
          var prevWord = (norm.slice(0, s).match(/([a-z0-9]+)\s*$/) || [])[1] || '';
          if (/^(truoc|sau|moi|hon|nua|ruoi|may)$/.test(prevWord)) return;
          pushTime(parseInt(m[1], 10), 0, s, m.index + m[0].length);
        });
      }
      // chọn match xuất hiện sớm nhất (tránh trùng nhau giữa 5b/5c/5d)
      timeCandidates.sort(function (a, b) { return a.s - b.s || (b.e - b.s) - (a.e - a.s); });
      // gộp luôn từ đệm đứng ngay trước giờ ("lúc 7 giờ", "vào lúc 7 giờ", "khoảng/tầm/đúng 7 giờ",
      // "từ 7 giờ đến 8 giờ") vào vùng thời gian để không lọt vào tên công việc
      function extendTimeStart(s) {
        for (var guard = 0; guard < 5; guard++) {
          var pre = norm.slice(0, s);
          var hm = pre.match(/(^|\s)(vao\s+luc|bat\s+dau\s+tu|khoang\s+chung|khoang|tam|chung|dung|tu|den|toi|luc)\s*$/);
          if (!hm) break;
          var wordStart = hm.index + hm[1].length;
          var wordNorm = hm[2];
          var accented = low.charAt(wordStart);
          // không nhầm "tôi" (đại từ) / "dùng" với từ đệm "tới" / "đúng"
          if (wordNorm === 'toi' && /[ôồộ]/.test(low.charAt(wordStart + 1))) break;
          if (wordNorm === 'dung' && accented === 'd' && /[ùụũ]/.test(low.charAt(wordStart + 1))) break;
          if (wordNorm === 'tu' && accented === 't' && low.charAt(wordStart + 1) === 'ủ') break;
          s = wordStart;
        }
        return s;
      }
      if (timeCandidates.length) {
        var tc = timeCandidates[0];
        // 24h: nếu h==24 -> 0 ngày hôm sau? đơn giản bỏ
        if (tc.h === 24) tc.h = 0;
        timeHour = tc.h;
        timeMin = tc.m;
        timeFound = true;
        mark(extendTimeStart(tc.s), tc.e);
        // đánh dấu luôn các mốc giờ khác (vd "7 giờ 30 đến 8 giờ") để không lọt vào tên công việc
        for (var ci = 1; ci < timeCandidates.length; ci++) {
          var oc = timeCandidates[ci];
          if (oc.s >= tc.s && oc.e <= tc.e) continue;
          mark(extendTimeStart(oc.s), oc.e);
        }
      }

      if (periodSpan) {
        if (timeFound) {
          timeHour = applyPeriod(timeHour, period);
        } else {
          // không nói giờ cụ thể nhưng có buổi -> tạm đặt giờ mặc định theo buổi
          timeHour = period === 'sang' ? 8 : (period === 'trua' ? 12 : (period === 'chieu' ? 14 : 20));
          timeMin = 0;
          warnings.push('Chưa nói giờ cụ thể — tạm đặt ' + pad2(timeHour) + ':00 (' + (period === 'sang' ? 'sáng' : (period === 'trua' ? 'trưa' : (period === 'chieu' ? 'chiều' : 'tối'))) + ').');
        }
        mark(periodSpan[0], periodSpan[1]);
        // "chiều nay", "tối nay", "sáng mai", "trưa kia"... -> từ chỉ ngày đi kèm buổi
        var afterP = norm.slice(periodSpan[1]);
        var am = afterP.match(/^\s+(nay|mai|kia|mot)\b/);
        if (am) {
          var ws = periodSpan[1] + (am[0].length - am[1].length);
          var we = periodSpan[1] + am[0].length;
          mark(ws, we);
          if (relDayOffset == null && !expDate) {
            relDayOffset = am[1] === 'nay' ? 0 : (am[1] === 'mai' ? 1 : 2);
            dateExplicit = true;
          }
        }
      }
      if (!timeFound && !periodSpan) {
        timeHour = 8;
        timeMin = 0;
        warnings.push('Chưa nói giờ — tạm đặt 08:00, bạn có thể sửa lại.');
      }
      if (timeHour == null) { timeHour = 8; timeMin = 0; }
      if (timeHour > 23) { timeHour = timeHour % 24; }

      /* ---------- 6) Ghép ngày + giờ ---------- */
      var base = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      var finalY = now.getFullYear(), finalM = now.getMonth() + 1, finalD = now.getDate();
      var invalidDate = false;

      if (expDate) {
        finalD = expDate.day;
        finalM = expDate.month;
        if (expDate.year) {
          finalY = expDate.year;
        } else {
          finalY = now.getFullYear();
          if (finalM < (now.getMonth() + 1) || (finalM === (now.getMonth() + 1) && finalD < now.getDate())) {
            finalY += 1;
          }
        }
        var chk = new Date(finalY, finalM - 1, finalD);
        if (chk.getFullYear() !== finalY || chk.getMonth() !== finalM - 1 || chk.getDate() !== finalD) {
          warnings.push('Ngày không hợp lệ — hãy chọn lại ngày.');
          invalidDate = true;
        } else {
          ok = true;
        }
      } else if (relDayOffset != null) {
        var rd = addDays(base, relDayOffset);
        finalY = rd.getFullYear(); finalM = rd.getMonth() + 1; finalD = rd.getDate();
        ok = true;
      } else if (weekdayTarget != null) {
        var wd;
        if (nextWeek) {
          var mondayOffset = (now.getDay() + 6) % 7; // 0 nếu hôm nay là thứ 2
          var startNext = addDays(base, 7 - mondayOffset);
          wd = addDays(startNext, (weekdayTarget + 6) % 7);
        } else {
          var diff = (weekdayTarget - now.getDay() + 7) % 7;
          wd = addDays(base, diff);
          var cand = new Date(wd.getFullYear(), wd.getMonth(), wd.getDate(), timeHour, timeMin, 0, 0);
          if (diff === 0 && cand.getTime() <= now.getTime()) wd = addDays(wd, 7);
        }
        finalY = wd.getFullYear(); finalM = wd.getMonth() + 1; finalD = wd.getDate();
        ok = true;
      } else if (nextWeek) {
        var nw = addDays(base, 7);
        finalY = nw.getFullYear(); finalM = nw.getMonth() + 1; finalD = nw.getDate();
        ok = true;
      } else {
        finalY = now.getFullYear(); finalM = now.getMonth() + 1; finalD = now.getDate();
        if (new Date(finalY, finalM - 1, finalD, timeHour, timeMin, 0, 0).getTime() <= now.getTime()) {
          var tm = addDays(base, 1);
          finalY = tm.getFullYear(); finalM = tm.getMonth() + 1; finalD = tm.getDate();
          warnings.push('Giờ này đã qua hôm nay — tự chuyển sang ngày mai.');
        }
        ok = true;
      }
      if (invalidDate) { dueAt = null; ok = false; }
      else dueAt = new Date(finalY, finalM - 1, finalD, timeHour, timeMin, 0, 0);
    }

    /* ---------- 7) Tách tên công việc ---------- */
    var arr = low.split('');
    spans.forEach(function (sp) {
      for (var i = sp[0]; i < sp[1] && i < arr.length; i++) arr[i] = ' ';
    });
    var t = arr.join('').replace(/\s+/g, ' ').replace(/^[\s,.;:!?\-–—]+/, '').trim();
    // bỏ từ đệm ở đầu (không dấu)
    var hadBaoThuc = /\bbao\s+thuc\b/.test(norm);
    var fillerHead = /^(?:(?:lam on|vui long|giup toi|giup minh|giup|nho|nhac cho toi|nhac cho minh|nhac toi|nhac minh|nhac|bao cho toi|bao cho minh|bao toi|bao minh|bao gio|bao thuc|bao(?!\s+thuc)|cho toi|cho minh|toi can|can|hay)\b[\s,.;:!-]*)+/;
    // bỏ "lúc / vào / tại / là / và / khoảng / tầm / đúng / từ ..." ở đầu còn sót
    var head2 = /^(?:vao luc|bat dau tu|khoang chung|khoang|tam|chung|dung|tu|vao|tai|la|va|thi|de|luc)\b[\s,.;:!-]*/;
    var tn = normKeepLen(t);
    for (var hg = 0; hg < 8; hg++) {
      var tBefore = t;
      var hm = tn.match(fillerHead) || tn.match(head2);
      if (hm && hm[0].length) { t = t.slice(hm[0].length); tn = tn.slice(hm[0].length); }
      t = t.replace(/^[\s,.;:!?\-–—]+/, ''); tn = tn.replace(/^[\s,.;:!?\-–—]+/, '');
      if (t === tBefore) break;
    }
    // bỏ đuôi "nhé / nha / nhỉ / giúp tôi / với" và dấu câu
    var tailRe = /[\s,.;:!?-]*(?:(?:nhe nha|nhe|nha|nhi)(?:\s+(?:ban|a|anh|chi|em))?|voi|giup toi|giup minh|lam on|day|do|dung|luc|vao|tai|thi|den)\s*$/;
    var tm2 = tn.match(tailRe);
    while (tm2 && tm2[0].length) { t = t.slice(0, t.length - tm2[0].length); tn = tn.slice(0, tn.length - tm2[0].length); tm2 = tn.match(tailRe); }
    t = t.replace(/^[\s,.;:!?\-–—]+|[\s,.;:!?\-–—]+$/g, '').replace(/\s+/g, ' ').trim();
    if (!t) {
      if (hadBaoThuc) { t = 'Báo thức'; }
      else { t = 'Công việc'; warnings.push('Chưa nghe rõ tên công việc — bạn có thể sửa lại.'); }
    }
    title = t;
    // lưới an toàn: nếu giờ bị bỏ sót và còn dính chữ số trong tên công việc → cảnh báo rõ
    if (!timeFound && relMinutes == null && !periodSpan && /\d/.test(tn)) {
      warnings.push('Có thể bạn đã nói giờ nhưng chưa nhận diện được — hãy kiểm tra lại ô Giờ bên dưới.');
    }

    /* ---------- 8) Kết quả ---------- */
    var notifyAt = null;
    if (dueAt) {
      notifyAt = new Date(dueAt.getTime() - remindBefore * 60000);
      if (notifyAt.getTime() < now.getTime()) {
        warnings.push('Thời gian nhắc trước đã qua — sẽ nhắc ngay khi lưu.');
      }
    }
    if (!ok) warnings.push('Chưa nhận diện được thời gian — hãy chọn ngày giờ bên dưới.');

    return {
      ok: ok,
      text: original,
      title: title,
      dueAt: dueAt,
      notifyAt: notifyAt,
      remindBefore: remindBefore,
      timeFound: timeFound || relMinutes != null,
      dateExplicit: dateExplicit || relMinutes != null,
      warnings: warnings,
      dateKey: dueAt ? dateKey(dueAt) : null,
      timeText: dueAt ? pad2(dueAt.getHours()) + ':' + pad2(dueAt.getMinutes()) : null
    };
  }

  global.TBParse = {
    parse: parse,
    normText: normText,
    normKeepLen: normKeepLen,
    parseNum: parseNum,
    dateKey: dateKey
  };
})(typeof window !== 'undefined' ? window : this);
