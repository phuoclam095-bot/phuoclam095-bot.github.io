/*!
 * Âm Dương Lịch – thư viện tính lịch âm Việt Nam
 * Thuật toán chuyển đổi Âm lịch – Dương lịch của Hồ Ngọc Đức (múi giờ UTC+7).
 * Không phụ thuộc thư viện ngoài, dùng được cả trên trình duyệt và Node.js.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.LunarCalendar = factory();
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var TZ = 7; // Giờ Việt Nam (UTC+7)
  var PI = Math.PI;
  var INT = Math.floor;

  var CAN = ['Giáp', 'Ất', 'Bính', 'Đinh', 'Mậu', 'Kỷ', 'Canh', 'Tân', 'Nhâm', 'Quý'];
  var CHI = ['Tý', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ', 'Ngọ', 'Mùi', 'Thân', 'Dậu', 'Tuất', 'Hợi'];
  var WEEKDAYS = ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
  var MONTHS = ['', 'Tháng 1', 'Tháng 2', 'Tháng 3', 'Tháng 4', 'Tháng 5', 'Tháng 6',
    'Tháng 7', 'Tháng 8', 'Tháng 9', 'Tháng 10', 'Tháng 11', 'Tháng 12'];

  // 24 tiết khí, bắt đầu từ Xuân phân (Mặt Trời ở kinh độ 0°)
  var TIET_KHI = [
    'Xuân phân', 'Thanh minh', 'Cốc vũ', 'Lập hạ', 'Tiểu mãn', 'Mang chủng',
    'Hạ chí', 'Tiểu thử', 'Đại thử', 'Lập thu', 'Xử thử', 'Bạch lộ',
    'Thu phân', 'Hàn lộ', 'Sương giáng', 'Lập đông', 'Tiểu tuyết', 'Đại tuyết',
    'Đông chí', 'Tiểu hàn', 'Đại hàn', 'Lập xuân', 'Vũ thủy', 'Kinh trập'
  ];

  // Khung giờ của 12 con giờ (chỉ số chi: 0 = Tý ... 11 = Hợi)
  var HOUR_RANGES = [
    '23:00–00:59', '01:00–02:59', '03:00–04:59', '05:00–06:59',
    '07:00–08:59', '09:00–10:59', '11:00–12:59', '13:00–14:59',
    '15:00–16:59', '17:00–18:59', '19:00–20:59', '21:00–22:59'
  ];

  // Giờ hoàng đạo theo chi của ngày (Tý, Sửu, Dần ... Hợi)
  var AUSPICIOUS_BY_DAY_CHI = [
    [0, 1, 3, 6, 8, 9],    // Ngày Tý, Ngọ
    [2, 3, 5, 8, 10, 11],  // Ngày Sửu, Mùi
    [0, 1, 4, 5, 7, 10],   // Ngày Dần, Thân
    [0, 2, 3, 6, 7, 9],    // Ngày Mão, Dậu
    [2, 4, 5, 8, 9, 11],   // Ngày Thìn, Tuất
    [1, 4, 6, 7, 10, 11]   // Ngày Tỵ, Hợi
  ];

  /* ----------------------- Chuyển đổi ngày tháng ----------------------- */

  function jdFromDate(dd, mm, yy) {
    var a = INT((14 - mm) / 12);
    var y = yy + 4800 - a;
    var m = mm + 12 * a - 3;
    var jd = dd + INT((153 * m + 2) / 5) + 365 * y + INT(y / 4) - INT(y / 100) + INT(y / 400) - 32045;
    if (jd < 2299161) {
      jd = dd + INT((153 * m + 2) / 5) + 365 * y + INT(y / 4) - 32083;
    }
    return jd;
  }

  function jdToDate(jd) {
    var a, b, c;
    if (jd > 2299160) {
      a = jd + 32044;
      b = INT((4 * a + 3) / 146097);
      c = a - INT((b * 146097) / 4);
    } else {
      b = 0;
      c = jd + 32082;
    }
    var d = INT((4 * c + 3) / 1461);
    var e = c - INT((1461 * d) / 4);
    var m = INT((5 * e + 2) / 153);
    var day = e - INT((153 * m + 2) / 5) + 1;
    var month = m + 3 - 12 * INT(m / 10);
    var year = b * 100 + d - 4800 + INT(m / 10);
    return [day, month, year];
  }

  /* ----------------------- Thiên văn (Mặt Trăng, Mặt Trời) ----------------------- */

  // Thời điểm (Julian day) của kỳ Sóc (New Moon) thứ k
  function NewMoon(k) {
    var T = k / 1236.85;
    var T2 = T * T;
    var T3 = T2 * T;
    var dr = PI / 180;
    var Jd1 = 2415020.75933 + 29.53058868 * k + 0.0001178 * T2 - 0.000000155 * T3;
    Jd1 += 0.00033 * Math.sin((166.56 + 132.87 * T - 0.009173 * T2) * dr);

    var M = 359.2242 + 29.10535608 * k - 0.0000333 * T2 - 0.00000347 * T3;
    var Mpr = 306.0253 + 385.81691806 * k + 0.0107306 * T2 + 0.00001236 * T3;
    var F = 21.2964 + 390.67050646 * k - 0.0016528 * T2 - 0.00000239 * T3;

    var C1 = (0.1734 - 0.000393 * T) * Math.sin(M * dr) + 0.0021 * Math.sin(2 * dr * M);
    C1 = C1 - 0.4068 * Math.sin(Mpr * dr) + 0.0161 * Math.sin(dr * 2 * Mpr);
    C1 = C1 - 0.0004 * Math.sin(dr * 3 * Mpr);
    C1 = C1 + 0.0104 * Math.sin(dr * 2 * F) - 0.0051 * Math.sin(dr * (M + Mpr));
    C1 = C1 - 0.0074 * Math.sin(dr * (M - Mpr)) + 0.0004 * Math.sin(dr * (2 * F + M));
    C1 = C1 - 0.0004 * Math.sin(dr * (2 * F - M)) - 0.0006 * Math.sin(dr * (2 * F + Mpr));
    C1 = C1 + 0.0010 * Math.sin(dr * (2 * F - Mpr)) + 0.0005 * Math.sin(dr * (2 * Mpr + M));

    var deltat;
    if (T < -11) {
      deltat = 0.001 + 0.000839 * T + 0.0002261 * T2 - 0.00000845 * T3 - 0.000000081 * T * T3;
    } else {
      deltat = -0.000278 + 0.000265 * T + 0.000262 * T2;
    }
    return Jd1 + C1 - deltat;
  }

  // Kinh độ Mặt Trời (radian, trong khoảng [0, 2π)) tại thời điểm jdn
  function SunLongitude(jdn) {
    var T = (jdn - 2451545.0) / 36525;
    var T2 = T * T;
    var dr = PI / 180;
    var M = 357.52910 + 35999.05030 * T - 0.0001559 * T2 - 0.00000048 * T * T2;
    var L0 = 280.46645 + 36000.76983 * T + 0.0003032 * T2;
    var DL = (1.914600 - 0.004817 * T - 0.000014 * T2) * Math.sin(dr * M);
    DL += (0.019993 - 0.000101 * T) * Math.sin(dr * 2 * M) + 0.000290 * Math.sin(dr * 3 * M);
    var L = (L0 + DL) * dr;
    L = L - PI * 2 * INT(L / (PI * 2));
    return L;
  }

  function getNewMoonDay(k, timeZone) {
    return INT(NewMoon(k) + 0.5 + timeZone / 24);
  }

  // Ngày bắt đầu tháng 11 âm lịch của năm yy (tháng chứa Đông chí)
  function getLunarMonth11(yy, timeZone) {
    var off = jdFromDate(31, 12, yy) - 2415021;
    var k = INT(off / 29.530588853);
    var nm = getNewMoonDay(k, timeZone);
    var sunLong = INT(SunLongitude(nm - 0.5 - timeZone / 24) * 180 / PI / 30); // 0..11
    if (sunLong >= 9) {
      nm = getNewMoonDay(k - 1, timeZone);
    }
    return nm;
  }

  // Vị trí tháng nhuận tính từ tháng 11 (trả về 1..13)
  function getLeapMonthOffset(a11, timeZone) {
    var k = INT((a11 - 2415021.076998695) / 29.530588853 + 0.5);
    var last = 0;
    var i = 1;
    var arc = INT(SunLongitude(getNewMoonDay(k + i, timeZone) - 0.5 - timeZone / 24) * 180 / PI / 30);
    do {
      last = arc;
      i++;
      arc = INT(SunLongitude(getNewMoonDay(k + i, timeZone) - 0.5 - timeZone / 24) * 180 / PI / 30);
    } while (arc !== last && i < 14);
    return i - 1;
  }

  /* ----------------------- Âm lịch <-> Dương lịch ----------------------- */

  // Trả về [ngày, tháng, năm, nhuận(0/1)] âm lịch
  function convertSolar2Lunar(dd, mm, yy, timeZone) {
    var tz = (timeZone === undefined) ? TZ : timeZone;
    var dayNumber = jdFromDate(dd, mm, yy);
    var k = INT((dayNumber - 2415021.076998695) / 29.530588853);
    var monthStart = getNewMoonDay(k + 1, tz);
    if (monthStart > dayNumber) {
      monthStart = getNewMoonDay(k, tz);
    }
    var a11 = getLunarMonth11(yy, tz);
    var b11 = a11;
    var lunarYear;
    if (a11 >= monthStart) {
      lunarYear = yy;
      a11 = getLunarMonth11(yy - 1, tz);
    } else {
      lunarYear = yy + 1;
      b11 = getLunarMonth11(yy + 1, tz);
    }
    var lunarDay = dayNumber - monthStart + 1;
    var diff = INT((monthStart - a11) / 29);
    var lunarLeap = 0;
    var lunarMonth = diff + 11;
    if (b11 - a11 > 365) {
      var leapMonthDiff = getLeapMonthOffset(a11, tz);
      if (diff >= leapMonthDiff) {
        lunarMonth = diff + 10;
        if (diff === leapMonthDiff) {
          lunarLeap = 1;
        }
      }
    }
    if (lunarMonth > 12) {
      lunarMonth -= 12;
    }
    if (lunarMonth >= 11 && diff < 4) {
      lunarYear -= 1;
    }
    return [lunarDay, lunarMonth, lunarYear, lunarLeap];
  }

  // Trả về [ngày, tháng, năm] dương lịch (lunarLeap: 1 nếu là tháng nhuận)
  function convertLunar2Solar(lunarDay, lunarMonth, lunarYear, lunarLeap, timeZone) {
    var tz = (timeZone === undefined) ? TZ : timeZone;
    var a11, b11;
    if (lunarMonth < 11) {
      a11 = getLunarMonth11(lunarYear - 1, tz);
      b11 = getLunarMonth11(lunarYear, tz);
    } else {
      a11 = getLunarMonth11(lunarYear, tz);
      b11 = getLunarMonth11(lunarYear + 1, tz);
    }
    var k = INT(0.5 + (a11 - 2415021.076998695) / 29.530588853);
    var off = lunarMonth - 11;
    if (off < 0) {
      off += 12;
    }
    if (b11 - a11 > 365) {
      var leapOff = getLeapMonthOffset(a11, tz);
      var leapMonth = leapOff - 2;
      if (leapMonth < 0) {
        leapMonth += 12;
      }
      if (lunarLeap !== 0 && lunarMonth !== leapMonth) {
        return [0, 0, 0];
      } else if (lunarLeap !== 0 || off >= leapOff) {
        off += 1;
      }
    }
    var monthStart = getNewMoonDay(k + off, tz);
    return jdToDate(monthStart + lunarDay - 1);
  }

  /* ----------------------- Can chi, tiết khí, giờ hoàng đạo ----------------------- */

  function canChi(canIdx, chiIdx) {
    return CAN[((canIdx % 10) + 10) % 10] + ' ' + CHI[((chiIdx % 12) + 12) % 12];
  }

  // Can chi của năm âm lịch
  function getYearCanChi(lunarYear) {
    return canChi(lunarYear + 6, lunarYear + 8);
  }

  // Can chi của tháng âm lịch (tháng nhuận dùng chung can chi với tháng chính)
  function getMonthCanChi(lunarMonth, lunarYear) {
    var yearCanIdx = (lunarYear + 6) % 10;
    var monthCanIdx = ((yearCanIdx % 5) * 2 + 2 + (lunarMonth - 1)) % 10;
    var monthChiIdx = (lunarMonth + 1) % 12;
    return canChi(monthCanIdx, monthChiIdx);
  }

  // Can chi của ngày theo số ngày Julian
  function getDayCanChi(jd) {
    return canChi(jd + 9, jd + 1);
  }

  // Chỉ số chi của giờ (0 = Tý ... 11 = Hợi), hour: 0..23
  function getHourChiIndex(hour) {
    return INT((hour + 1) / 2) % 12;
  }

  // Can chi của giờ, dựa trên can của ngày và giờ (0..23)
  function getHourCanChi(hour, dayCanIdx) {
    var chiIdx = getHourChiIndex(hour);
    var canIdx = ((dayCanIdx % 5) * 2 + chiIdx) % 10;
    return canChi(canIdx, chiIdx);
  }

  // Tên tiết khí của một ngày dương lịch.
  // Tính tại 24:00 giờ Việt Nam để tiết khí bắt đầu trong ngày được gán đúng ngày đó.
  function getTietKhi(dd, mm, yy) {
    var jd = jdFromDate(dd, mm, yy);
    var lon = SunLongitude(jd + 0.5 - TZ / 24) * 180 / PI;
    return TIET_KHI[INT(lon / 15) % 24];
  }

  // Danh sách giờ hoàng đạo của ngày có chỉ số chi là dayChiIdx (0..11)
  // Bảng gộp 6 cặp chi đối xứng: Tý–Ngọ, Sửu–Mùi, Dần–Thân, Mão–Dậu, Thìn–Tuất, Tỵ–Hợi
  function getAuspiciousHours(dayChiIdx) {
    return AUSPICIOUS_BY_DAY_CHI[dayChiIdx % 6].map(function (idx) {
      return { chiIndex: idx, chi: CHI[idx], range: HOUR_RANGES[idx] };
    });
  }

  // Thứ trong tuần (0 = Chủ Nhật ... 6 = Thứ Bảy) từ JD
  function weekdayFromJd(jd) {
    return (jd + 1) % 7;
  }

  /* ----------------------- Thông tin tổng hợp một ngày ----------------------- */

  function getDayInfo(dd, mm, yy) {
    var jd = jdFromDate(dd, mm, yy);
    var lunar = convertSolar2Lunar(dd, mm, yy, TZ);
    var ld = lunar[0], lm = lunar[1], ly = lunar[2], leap = lunar[3];
    var weekday = weekdayFromJd(jd);
    var dayCanIdx = (jd + 9) % 10;
    var dayChiIdx = (jd + 1) % 12;
    return {
      solar: {
        day: dd,
        month: mm,
        year: yy,
        jd: jd,
        weekday: weekday,
        weekdayName: WEEKDAYS[weekday]
      },
      lunar: {
        day: ld,
        month: lm,
        year: ly,
        leap: leap === 1,
        monthName: MONTHS[lm],
        yearName: 'Năm ' + getYearCanChi(ly),
        yearCanChi: getYearCanChi(ly),
        monthCanChi: getMonthCanChi(lm, ly),
        dayCanChi: getDayCanChi(jd),
        dayCanIdx: dayCanIdx,
        dayChiIdx: dayChiIdx
      },
      tietKhi: getTietKhi(dd, mm, yy),
      auspiciousHours: getAuspiciousHours(dayChiIdx)
    };
  }

  return {
    TZ: TZ,
    CAN: CAN,
    CHI: CHI,
    WEEKDAYS: WEEKDAYS,
    MONTHS: MONTHS,
    TIET_KHI: TIET_KHI,
    HOUR_RANGES: HOUR_RANGES,
    jdFromDate: jdFromDate,
    jdToDate: jdToDate,
    NewMoon: NewMoon,
    SunLongitude: SunLongitude,
    convertSolar2Lunar: convertSolar2Lunar,
    convertLunar2Solar: convertLunar2Solar,
    getYearCanChi: getYearCanChi,
    getMonthCanChi: getMonthCanChi,
    getDayCanChi: getDayCanChi,
    getHourChiIndex: getHourChiIndex,
    getHourCanChi: getHourCanChi,
    getTietKhi: getTietKhi,
    getAuspiciousHours: getAuspiciousHours,
    weekdayFromJd: weekdayFromJd,
    getDayInfo: getDayInfo,
    weekdayName: function (weekday) { return WEEKDAYS[weekday]; },
    monthName: function (month) { return MONTHS[month]; }
  };
});
