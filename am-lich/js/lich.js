/* Âm Dương Lịch – logic giao diện, PWA */
(function () {
  'use strict';

  var L = window.LunarCalendar;
  if (!L) return;

  var TZ = L.TZ;

  function $(id) {
    return document.getElementById(id);
  }

  var els = {
    clock: $('clock'),
    clockDate: $('clockDate'),
    clockTags: $('clockTags'),
    viewingBar: $('viewingBar'),
    viewingText: $('viewingText'),
    backTodayBtn: $('backTodayBtn'),
    solarDay: $('solarDay'),
    solarWeekday: $('solarWeekday'),
    solarMonthYear: $('solarMonthYear'),
    lunarDay: $('lunarDay'),
    lunarMonth: $('lunarMonth'),
    lunarYear: $('lunarYear'),
    lunarLeap: $('lunarLeap'),
    detailYear: $('detailYear'),
    detailMonth: $('detailMonth'),
    detailDay: $('detailDay'),
    detailTietKhi: $('detailTietKhi'),
    auspiciousSub: $('auspiciousSub'),
    auspiciousList: $('auspiciousList'),
    calTitle: $('calTitle'),
    calendarGrid: $('calendarGrid'),
    prevMonth: $('prevMonth'),
    nextMonth: $('nextMonth'),
    todayBtn: $('todayBtn'),
    themeToggle: $('themeToggle'),
    themeColorMeta: $('themeColorMeta'),
    installBtn: $('installBtn'),
    installDialog: $('installDialog'),
    installClose: $('installClose'),
    installState: $('installState'),
    toast: $('toast'),
    schedulePanel: $('schedulePanel'),
    scheduleStatus: $('scheduleStatus'),
    scheduleRefresh: $('scheduleRefresh'),
    scheduleAlert: $('scheduleAlert'),
    scheduleDayLabel: $('scheduleDayLabel'),
    scheduleList: $('scheduleList'),

    // Điều hướng & cài đặt iOS
    viewCalendar: $('viewCalendar'),
    viewAlbums: $('viewAlbums'),
    tabCalendar: $('tabCalendar'),
    tabAlbums: $('tabAlbums'),
    tabBadgeCalendar: $('tabBadgeCalendar'),
    tabBadgeAlbums: $('tabBadgeAlbums'),
    iosInstallHint: $('iosInstallHint'),
    iosHintHow: $('iosHintHow'),
    iosHintClose: $('iosHintClose'),
    installLead: $('installLead'),

    // Album khách hàng
    albumsStatus: $('albumsStatus'),
    albumsRefresh: $('albumsRefresh'),
    albumsAlert: $('albumsAlert'),
    albumsCount: $('albumsCount'),
    albumSearch: $('albumSearch'),
    albumGrid: $('albumGrid'),
    albumDialog: $('albumDialog'),
    albumDialogTitle: $('albumDialogTitle'),
    albumDialogCover: $('albumDialogCover'),
    albumDialogInitial: $('albumDialogInitial'),
    albumDialogStatus: $('albumDialogStatus'),
    albumDialogClose: $('albumDialogClose'),
    albumDialogStats: $('albumDialogStats'),
    albumDialogBar: $('albumDialogBar'),
    albumClientLink: $('albumClientLink'),
    albumCopyLink: $('albumCopyLink'),
    albumOpenClient: $('albumOpenClient'),
    albumOpenDrive: $('albumOpenDrive'),
    albumTabPhotos: $('albumTabPhotos'),
    albumTabNotes: $('albumTabNotes'),
    albumPhotos: $('albumPhotos'),
    albumNotes: $('albumNotes'),
    albumCopyNames: $('albumCopyNames'),
    albumDelete: $('albumDelete'),
    photoDialog: $('photoDialog'),
    photoDialogImg: $('photoDialogImg'),
    photoDialogName: $('photoDialogName'),
    photoDialogCount: $('photoDialogCount'),
    photoPrev: $('photoPrev'),
    photoNext: $('photoNext'),
    photoClose: $('photoClose'),

    // Nút thêm mới
    scheduleAdd: $('scheduleAdd'),
    albumsAdd: $('albumsAdd'),

    // Hộp thoại thêm lịch hẹn
    eventDialog: $('eventDialog'),
    eventDialogClose: $('eventDialogClose'),
    eventForm: $('eventForm'),
    evName: $('evName'),
    evPhone: $('evPhone'),
    evDate: $('evDate'),
    evLunarHint: $('evLunarHint'),
    evPkg: $('evPkg'),
    evPkgList: $('evPkgList'),
    evLocation: $('evLocation'),
    evLocList: $('evLocList'),
    evTotal: $('evTotal'),
    evDeposit: $('evDeposit'),
    evExtra: $('evExtra'),
    evMoneyPreview: $('evMoneyPreview'),
    evNote: $('evNote'),
    eventFormError: $('eventFormError'),
    eventCancel: $('eventCancel'),
    eventSubmit: $('eventSubmit'),

    // Hộp thoại tạo album
    albumCreateDialog: $('albumCreateDialog'),
    albumCreateClose: $('albumCreateClose'),
    albumCreateForm: $('albumCreateForm'),
    albumCreateFields: $('albumCreateFields'),
    alName: $('alName'),
    alDrive: $('alDrive'),
    alPass: $('alPass'),
    alLimit: $('alLimit'),
    alDownload: $('alDownload'),
    alComment: $('alComment'),
    albumCreateError: $('albumCreateError'),
    albumCreateResult: $('albumCreateResult'),
    albumResultName: $('albumResultName'),
    albumResultLink: $('albumResultLink'),
    albumResultPass: $('albumResultPass'),
    albumResultPassVal: $('albumResultPassVal'),
    albumResultCopy: $('albumResultCopy'),
    albumResultOpen: $('albumResultOpen'),
    albumCreateFoot: $('albumCreateFoot'),
    albumCreateCancel: $('albumCreateCancel'),
    albumCreateSubmit: $('albumCreateSubmit'),
    albumCreateDoneFoot: $('albumCreateDoneFoot'),
    albumCreateDone: $('albumCreateDone'),

    // Nhắc hẹn, tìm kiếm, báo cáo
    reminderBar: $('reminderBar'),
    reminderText: $('reminderText'),
    scheduleSearch: $('scheduleSearch'),
    reportBtn: $('reportBtn'),
    eventDialogTitle: $('eventDialogTitle'),
    agendaDialog: $('agendaDialog'),
    agendaClose: $('agendaClose'),
    agendaSearch: $('agendaSearch'),
    agendaCount: $('agendaCount'),
    agendaResults: $('agendaResults'),
    reportDialog: $('reportDialog'),
    reportClose: $('reportClose'),
    reportPrev: $('reportPrev'),
    reportNext: $('reportNext'),
    reportMonthLabel: $('reportMonthLabel'),
    reportBody: $('reportBody'),

    // Album: chia sẻ, tin nhắn, ZIP
    albumShare: $('albumShare'),
    albumZip: $('albumZip'),
    albumMessage: $('albumMessage'),

    // Cài đặt & khoá ứng dụng
    settingsBtn: $('settingsBtn'),
    settingsDialog: $('settingsDialog'),
    settingsClose: $('settingsClose'),
    settingsDone: $('settingsDone'),
    lockStatus: $('lockStatus'),
    lockOldWrap: $('lockOldWrap'),
    lockOldPin: $('lockOldPin'),
    lockPin1: $('lockPin1'),
    lockPin2: $('lockPin2'),
    lockPin1Label: $('lockPin1Label'),
    lockSettingsError: $('lockSettingsError'),
    lockSaveBtn: $('lockSaveBtn'),
    lockDisableBtn: $('lockDisableBtn'),
    lockBioBox: $('lockBioBox'),
    lockBioBtn: $('lockBioBtn'),
    lockBioStatus: $('lockBioStatus'),
    lockScreen: $('lockScreen'),
    lockPinInput: $('lockPinInput'),
    lockScreenError: $('lockScreenError'),
    lockUnlockBtn: $('lockUnlockBtn'),
    lockBioUnlock: $('lockBioUnlock'),

    // Thông báo nhắc hẹn (OneSignal) & xuất lịch .ics
    agendaExportIcs: $('agendaExportIcs'),
    notifyStatus: $('notifyStatus'),
    notifyEnableBtn: $('notifyEnableBtn'),
    notifyDisableBtn: $('notifyDisableBtn'),
    notifyError: $('notifyError'),
    notifyHint: $('notifyHint'),

    // Giờ gửi thông báo nhắc hẹn (lưu máy chủ qua webhook n8n)
    remindCfgStatus: $('remindCfgStatus'),
    remind1Row: $('remind1Row'),
    remind1On: $('remind1On'),
    remind1Num: $('remind1Num'),
    remind1Unit: $('remind1Unit'),
    remind2Row: $('remind2Row'),
    remind2On: $('remind2On'),
    remind2Num: $('remind2Num'),
    remind2Unit: $('remind2Unit'),
    remindSaveBtn: $('remindSaveBtn'),
    remindError: $('remindError')
  };

  var state = {
    todayKey: '',
    selectedKey: '',
    viewYear: 0,
    viewMonth: 0,
    lastTimeStr: '',
    lastHeroDate: '',
    lastHeroKey: '',
    lastMinuteKey: '',
    currentHourChi: -1,
    currentHourCanChi: '',
    currentAuspicious: false,
    deferredPrompt: null,
    standalone: false,
    toastTimer: 0
  };

  /* ------------------------------ Tiện ích ------------------------------ */

  function pad2(n) {
    return n < 10 ? '0' + n : '' + n;
  }

  function dateKey(y, m, d) {
    return y + '-' + pad2(m) + '-' + pad2(d);
  }

  function shortDate(d, m, y) {
    return pad2(d) + '/' + pad2(m) + '/' + y;
  }

  // Đồng hồ máy -> giờ Việt Nam (UTC+7), không phụ thuộc múi giờ thiết bị
  function nowVN() {
    var d = new Date(Date.now() + TZ * 3600000);
    return {
      hour: d.getUTCHours(),
      minute: d.getUTCMinutes(),
      second: d.getUTCSeconds(),
      day: d.getUTCDate(),
      month: d.getUTCMonth() + 1,
      year: d.getUTCFullYear()
    };
  }

  function daysInMonth(y, m) {
    var ny = m === 12 ? y + 1 : y;
    var nm = m === 12 ? 1 : m + 1;
    return L.jdFromDate(1, nm, ny) - L.jdFromDate(1, m, y);
  }

  /* ------------------------------ Lịch tháng ------------------------------ */

  function buildCalendar() {
    var y = state.viewYear;
    var m = state.viewMonth;
    els.calTitle.textContent = 'Tháng ' + m + ', ' + y;

    var firstJd = L.jdFromDate(1, m, y);
    var firstDow = (L.weekdayFromJd(firstJd) + 6) % 7; // 0 = Thứ Hai ... 6 = Chủ Nhật
    var total = daysInMonth(y, m);
    var cells = Math.ceil((firstDow + total) / 7) * 7;
    var startJd = firstJd - firstDow;

    var html = '';
    for (var i = 0; i < cells; i++) {
      var jd = startJd + i;
      var dt = L.jdToDate(jd);
      var d = dt[0], mm = dt[1], yy = dt[2];
      var lu = L.convertSolar2Lunar(d, mm, yy);
      var key = dateKey(yy, mm, d);
      var wd = L.weekdayFromJd(jd);

      var classes = ['day'];
      if (mm !== m) classes.push('is-other-month');
      if (key === state.todayKey) classes.push('is-today');
      if (key === state.selectedKey) classes.push('is-selected');
      if (wd === 0) classes.push('is-sunday');

      var lunarLabel;
      if (lu[0] === 1) {
        lunarLabel = '1/' + lu[1] + (lu[3] ? 'N' : '');
      } else {
        lunarLabel = String(lu[0]);
      }

      var lunarCls = 'day__lunar';
      if (lu[0] === 1) lunarCls += ' is-first';
      else if (lu[0] === 15) lunarCls += ' is-full';
      if (lu[3]) lunarCls += ' is-leap';

      // Dấu chấm lịch làm việc (tối đa 3 chấm) cho ngày có lịch hẹn CRM
      var dayEvents = crm.byDay[key];
      var dots = '';
      if (dayEvents && dayEvents.length) {
        var dotCount = Math.min(dayEvents.length, 3);
        var dotHtml = '';
        for (var j = 0; j < dotCount; j++) dotHtml += '<i class="day__dot"></i>';
        dots = '<span class="day__events" aria-hidden="true">' + dotHtml + '</span>';
      }

      var aria = L.weekdayName(wd) + ', ngày ' + d + ' tháng ' + mm + ' năm ' + yy +
        ', âm lịch ' + lu[0] + '/' + lu[1] + (lu[3] ? ' nhuận' : '');
      if (key === state.todayKey) aria += ', hôm nay';
      if (dayEvents && dayEvents.length) aria += ', ' + dayEvents.length + ' lịch làm việc';

      html += '<button type="button" class="' + classes.join(' ') + '"' +
        ' data-key="' + key + '"' +
        ' aria-label="' + aria + '"' +
        ' aria-pressed="' + (key === state.selectedKey ? 'true' : 'false') + '"' +
        (key === state.todayKey ? ' aria-current="date"' : '') + '>' +
        '<span class="day__solar">' + d + '</span>' +
        '<span class="' + lunarCls + '">' + lunarLabel + '</span>' +
        dots +
        '</button>';
    }

    els.calendarGrid.innerHTML = html;
    els.calendarGrid.setAttribute('aria-label', 'Lịch tháng ' + m + ' năm ' + y);
  }

  function updateSelectionUI() {
    var buttons = els.calendarGrid.querySelectorAll('button.day');
    for (var i = 0; i < buttons.length; i++) {
      var btn = buttons[i];
      var key = btn.getAttribute('data-key');
      var isSel = key === state.selectedKey;
      var isToday = key === state.todayKey;
      btn.classList.toggle('is-selected', isSel);
      btn.classList.toggle('is-today', isToday);
      btn.setAttribute('aria-pressed', isSel ? 'true' : 'false');
      if (isToday) btn.setAttribute('aria-current', 'date');
      else btn.removeAttribute('aria-current');
    }
  }

  /* ------------------------------ Hiển thị ngày đang chọn ------------------------------ */

  function renderHeroTags() {
    var html = '<span class="tag tag--hour">Giờ ' + escHtml(state.currentHourCanChi) + '</span>';
    if (state.currentAuspicious) {
      html += '<span class="tag tag--good">Giờ hoàng đạo</span>';
    }
    els.clockTags.innerHTML = html;
  }

  function renderAuspicious(info) {
    var s = info.solar;
    els.auspiciousSub.textContent = 'Ngày ' + info.lunar.dayCanChi + ' · ' +
      s.weekdayName + ', ' + shortDate(s.day, s.month, s.year);

    var html = '';
    for (var i = 0; i < info.auspiciousHours.length; i++) {
      var h = info.auspiciousHours[i];
      html += '<li class="hour-chip" data-chi-index="' + h.chiIndex + '">' +
        '<span class="hour-chip__chi">' + h.chi + '</span>' +
        '<span class="hour-chip__range">' + h.range + '</span>' +
        '</li>';
    }
    els.auspiciousList.innerHTML = html;
  }

  function updateHourHighlight() {
    var isToday = state.selectedKey === state.todayKey;
    var activeIdx = isToday ? state.currentHourChi : -1;
    var chips = els.auspiciousList.querySelectorAll('.hour-chip');
    for (var i = 0; i < chips.length; i++) {
      var on = Number(chips[i].getAttribute('data-chi-index')) === activeIdx;
      chips[i].classList.toggle('is-active', on);
      if (on) chips[i].setAttribute('aria-current', 'time');
      else chips[i].removeAttribute('aria-current');
    }
  }

  function renderSelected() {
    var p = state.selectedKey.split('-');
    var y = Number(p[0]), m = Number(p[1]), d = Number(p[2]);
    var info = L.getDayInfo(d, m, y);
    var isToday = state.selectedKey === state.todayKey;

    // Dương lịch
    els.solarDay.textContent = d;
    els.solarWeekday.textContent = info.solar.weekdayName;
    els.solarMonthYear.textContent = 'Tháng ' + m + ', ' + y;

    // Âm lịch
    els.lunarDay.textContent = info.lunar.day;
    els.lunarMonth.textContent = info.lunar.monthName + (info.lunar.leap ? ' (nhuận)' : '');
    els.lunarLeap.hidden = !info.lunar.leap;
    els.lunarYear.textContent = info.lunar.yearName;

    // Can chi & tiết khí
    els.detailYear.textContent = info.lunar.yearCanChi;
    els.detailMonth.textContent = info.lunar.monthCanChi;
    els.detailDay.textContent = info.lunar.dayCanChi;
    els.detailTietKhi.textContent = info.tietKhi;

    // Thanh "đang xem ngày khác"
    els.viewingBar.hidden = isToday;
    if (!isToday) {
      els.viewingText.textContent = 'Đang xem ' + shortDate(d, m, y) +
        ' · âm lịch ' + info.lunar.day + '/' + info.lunar.month + (info.lunar.leap ? ' nhuận' : '');
    }

    renderAuspicious(info);
    updateHourHighlight();
    renderSchedule();
  }

  /* ------------------------------ Điều hướng & chọn ngày ------------------------------ */

  function selectDate(key) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(key)) return;
    state.selectedKey = key;
    var p = key.split('-');
    var y = Number(p[0]), m = Number(p[1]);
    if (y !== state.viewYear || m !== state.viewMonth) {
      state.viewYear = y;
      state.viewMonth = m;
      buildCalendar();
    } else {
      updateSelectionUI();
    }
    renderSelected();
    updateReminder();
  }

  function changeMonth(delta) {
    var m = state.viewMonth + delta;
    var y = state.viewYear;
    if (m < 1) { m = 12; y -= 1; }
    else if (m > 12) { m = 1; y += 1; }
    state.viewMonth = m;
    state.viewYear = y;
    buildCalendar();
  }

  function goToday() {
    refreshNow();
    state.selectedKey = state.todayKey;
    var p = state.todayKey.split('-');
    state.viewYear = Number(p[0]);
    state.viewMonth = Number(p[1]);
    buildCalendar();
    renderSelected();
  }

  /* ------------------------------ Đồng hồ ------------------------------ */

  function refreshNow() {
    var t = nowVN();
    var k = dateKey(t.year, t.month, t.day);

    if (!state.todayKey) {
      // Khởi tạo lần đầu
      state.todayKey = k;
      state.selectedKey = k;
      state.viewYear = t.year;
      state.viewMonth = t.month;
      buildCalendar();
      renderSelected();
    } else if (k !== state.todayKey) {
      // Sang ngày mới
      var wasViewingToday = state.selectedKey === state.todayKey;
      state.todayKey = k;
      if (wasViewingToday) {
        state.selectedKey = k;
        state.viewYear = t.year;
        state.viewMonth = t.month;
        renderSelected();
      }
      buildCalendar();
    }

    // Thông tin ngày hôm nay (cho đồng hồ & giờ hiện tại)
    var todays = L.getDayInfo(t.day, t.month, t.year);
    state.currentHourChi = L.getHourChiIndex(t.hour);
    state.currentHourCanChi = L.getHourCanChi(t.hour, todays.lunar.dayCanIdx);
    state.currentAuspicious = false;
    for (var i = 0; i < todays.auspiciousHours.length; i++) {
      if (todays.auspiciousHours[i].chiIndex === state.currentHourChi) {
        state.currentAuspicious = true;
        break;
      }
    }

    var timeStr = pad2(t.hour) + ':' + pad2(t.minute) + ':' + pad2(t.second);
    if (timeStr !== state.lastTimeStr) {
      state.lastTimeStr = timeStr;
      els.clock.textContent = timeStr;
    }

    var dateStr = todays.solar.weekdayName + ', ' + shortDate(t.day, t.month, t.year);
    if (dateStr !== state.lastHeroDate) {
      state.lastHeroDate = dateStr;
      els.clockDate.textContent = dateStr;
    }

    var heroKey = state.currentHourCanChi + '|' + (state.currentAuspicious ? '1' : '0');
    if (heroKey !== state.lastHeroKey) {
      state.lastHeroKey = heroKey;
      renderHeroTags();
    }

    var minuteKey = k + ' ' + t.hour + ':' + t.minute;
    if (minuteKey !== state.lastMinuteKey) {
      state.lastMinuteKey = minuteKey;
      updateHourHighlight();
      updateReminder();
    }
  }

  /* ------------------------------ Giao diện sáng / tối ------------------------------ */

  function syncThemeUI(theme) {
    var dark = theme === 'dark';
    var label = dark ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối';
    els.themeToggle.setAttribute('aria-label', label);
    els.themeToggle.setAttribute('title', label);
    if (els.themeColorMeta) {
      els.themeColorMeta.setAttribute('content', dark ? '#17131f' : '#fbf6ec');
    }
  }

  function setTheme(theme, persist) {
    document.documentElement.setAttribute('data-theme', theme);
    if (persist) {
      try { localStorage.setItem('adtl-theme', theme); } catch (e) { /* bỏ qua */ }
    }
    syncThemeUI(theme);
  }

  function initTheme() {
    var t = document.documentElement.getAttribute('data-theme');
    if (t !== 'dark' && t !== 'light') {
      t = (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) ? 'dark' : 'light';
      document.documentElement.setAttribute('data-theme', t);
    }
    syncThemeUI(t);
  }

  /* ------------------------------ Toast ------------------------------ */

  function showToast(msg) {
    els.toast.textContent = msg;
    els.toast.classList.add('is-show');
    window.clearTimeout(state.toastTimer);
    state.toastTimer = window.setTimeout(function () {
      els.toast.classList.remove('is-show');
    }, 3400);
  }

  /* ------------------------------ Cài đặt PWA ------------------------------ */

  var IOS_HINT_KEY = 'adtl-ios-hint-dismissed';

  function isIOS() {
    var ua = window.navigator.userAgent || '';
    if (/iPad|iPhone|iPod/.test(ua)) return true;
    // iPadOS 13+ báo UA giống macOS
    return window.navigator.platform === 'MacIntel' && window.navigator.maxTouchPoints > 1;
  }

  function isStandalone() {
    return (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) ||
      window.navigator.standalone === true;
  }

  function openDialog(dlg) {
    if (!dlg) return;
    if (typeof dlg.showModal === 'function') {
      if (!dlg.open) dlg.showModal();
    } else {
      dlg.setAttribute('open', '');
    }
  }

  function closeDialog(dlg) {
    if (!dlg) return;
    if (typeof dlg.close === 'function') {
      if (dlg.open) dlg.close();
    } else {
      dlg.removeAttribute('open');
    }
  }

  function updateIosHint() {
    if (!els.iosInstallHint) return;
    var show = isIOS() && !state.standalone && storeGet(IOS_HINT_KEY) !== '1';
    els.iosInstallHint.hidden = !show;
  }

  function updateInstallUI() {
    if (els.installBtn) els.installBtn.hidden = state.standalone;
    if (els.installState) {
      els.installState.textContent = state.standalone
        ? 'Đang chạy như ứng dụng đã cài đặt'
        : 'Phiên bản 4.1';
    }
    updateIosHint();
  }

  function openInstallDialog() {
    if (!els.installDialog) return;
    var ios = isIOS();
    els.installDialog.classList.toggle('is-ios', ios);
    if (els.installLead) {
      els.installLead.textContent = ios
        ? 'Trên iPhone/iPad: bấm nút Chia sẻ của Safari rồi chọn “Thêm vào MH chính” để cài ứng dụng vào màn hình chính.'
        : 'Cài như một ứng dụng để mở nhanh từ màn hình chính và dùng cả khi không có mạng.';
    }
    openDialog(els.installDialog);
  }

  function closeInstallDialog() {
    closeDialog(els.installDialog);
  }

  // Sao chép văn bản (ưu tiên Clipboard API, có phương án dự phòng cho trình duyệt cũ)
  function copyText(text, okMsg) {
    var value = String(text == null ? '' : text);
    if (!value) return;
    function fallback() {
      try {
        var ta = document.createElement('textarea');
        ta.value = value;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.top = '-1000px';
        ta.style.left = '0';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.focus();
        ta.select();
        try { ta.setSelectionRange(0, value.length); } catch (e) { /* bỏ qua */ }
        var ok = document.execCommand('copy');
        document.body.removeChild(ta);
        showToast(ok ? okMsg : 'Không sao chép được. Hãy chọn và sao chép thủ công.');
      } catch (err) {
        showToast('Không sao chép được. Hãy chọn và sao chép thủ công.');
      }
    }
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      try {
        navigator.clipboard.writeText(value).then(function () { showToast(okMsg); }, fallback);
      } catch (err) {
        fallback();
      }
    } else {
      fallback();
    }
  }

  function handleInstallClick() {
    var promptEvent = state.deferredPrompt;
    if (promptEvent) {
      state.deferredPrompt = null;
      try {
        var result = promptEvent.prompt();
        if (result && typeof result.catch === 'function') {
          result.catch(function () { openInstallDialog(); });
        }
        if (promptEvent.userChoice && typeof promptEvent.userChoice.then === 'function') {
          promptEvent.userChoice.then(function () { /* trình duyệt tự xử lý */ })
            .catch(function () { /* bỏ qua */ });
        }
        return;
      } catch (err) {
        openInstallDialog();
        return;
      }
    }
    openInstallDialog();
  }

  /* ------------------------------ Service Worker ------------------------------ */

  function registerServiceWorker() {
    if (!('serviceWorker' in navigator)) return;

    navigator.serviceWorker.register('./lich-sw.js').then(function (reg) {
      if (reg.waiting) {
        showToast('Có bản cập nhật mới. Tải lại trang để dùng bản mới nhất.');
      }
      reg.addEventListener('updatefound', function () {
        var nw = reg.installing;
        if (!nw) return;
        nw.addEventListener('statechange', function () {
          if (nw.state === 'installed' && navigator.serviceWorker.controller) {
            showToast('Có bản cập nhật mới. Tải lại trang để dùng bản mới nhất.');
          }
        });
      });
    }).catch(function (err) {
      // Không chặn ứng dụng nếu đăng ký thất bại (ví dụ mở bằng file://)
      if (window.console && console.warn) console.warn('Service worker chưa đăng ký được:', err);
    });
  }

  /* ------------------------------ Lịch làm việc từ CRM ------------------------------ */

  // CRM chạy tại chonanhnhanh.vn. Khi đăng nhập, CRM lưu admin_email, admin_studio_slug,
  // admin_session_token... vào localStorage. Nếu ứng dụng được phục vụ cùng origin đó thì
  // dữ liệu đăng nhập dùng chung và máy chủ CRM cho phép CORS.
  var CRM_ORIGIN = 'https://chonanhnhanh.vn';
  var CRM_LOGIN_URL = CRM_ORIGIN + '/';
  var CRM_API = '/api/get-contracts';
  var CRM_WEBHOOK = 'https://wsm.congtubaclieu.com.vn/webhook/get-contracts';
  var CRM_CACHE_KEY = 'adtl-crm-cache-v1';
  var CRM_AUTO_MS = 5 * 60 * 1000;
  var CRM_TIMEOUT_MS = 10000;
  var VN_OFFSET_MS = (TZ || 7) * 3600000;

  var crm = {
    items: [],
    byDay: {},
    loadedAt: 0,
    source: '',
    status: 'idle', // idle | loading | ready | error | nocreds
    error: '',      // auth | network | server
    errorDetail: '',
    loading: false,
    lastAttemptAt: 0
  };

  function storeGet(key) {
    try { return window.localStorage.getItem(key) || ''; } catch (e) { return ''; }
  }

  function cleanStr(value) {
    return value == null ? '' : String(value).trim();
  }

  function escHtml(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
  }

  function isOffline() {
    return typeof navigator !== 'undefined' && navigator.onLine === false;
  }

  function isCrmOrigin() {
    try { return window.location.origin === CRM_ORIGIN; } catch (e) { return false; }
  }

  function getCrmCreds() {
    var email = cleanStr(storeGet('admin_email'));
    var slug = cleanStr(storeGet('admin_studio_slug')) || 'studio';
    var token = cleanStr(storeGet('admin_session_token'));
    if (token.toLowerCase() === 'null') token = '';
    return { email: email, slug: slug, token: token, ok: !!email };
  }

  function crmEndpoints(creds) {
    var query = 'studio_slug=' + encodeURIComponent(creds.slug) +
      '&admin_email=' + encodeURIComponent(creds.email);
    var list = [];
    var proto = '';
    try { proto = window.location.protocol; } catch (e) { /* bỏ qua */ }
    if (proto === 'http:' || proto === 'https:') {
      list.push({
        kind: 'api',
        url: CRM_API + '?' + query + (creds.token ? '&session_token=' + encodeURIComponent(creds.token) : '')
      });
    }
    // Trên chonanhnhanh.vn, CSP (connect-src 'self') chặn gọi thẳng webhook khác origin,
    // nên chỉ dùng API cùng origin. Ngoài tên miền đó mới thử thêm webhook.
    if (!isCrmOrigin()) {
      list.push({ kind: 'webhook', url: CRM_WEBHOOK + '?' + query });
    }
    return list;
  }

  // Gọi API, trả về Promise<Array hợp đồng>. Lỗi có gắn .type ('http' | 'parse' | 'network')
  function fetchCrmContracts(url, timeoutMs) {
    return new Promise(function (resolve, reject) {
      if (typeof window.fetch !== 'function') {
        var noFetch = new Error('Trình duyệt không hỗ trợ fetch');
        noFetch.type = 'network';
        reject(noFetch);
        return;
      }
      var opts = { method: 'GET', cache: 'no-store', credentials: 'same-origin' };
      var ctl = null;
      var timer = 0;
      if (typeof AbortController === 'function') {
        ctl = new AbortController();
        opts.signal = ctl.signal;
        timer = window.setTimeout(function () { ctl.abort(); }, timeoutMs || CRM_TIMEOUT_MS);
      }
      window.fetch(url, opts).then(function (res) {
        if (!res.ok) {
          var httpErr = new Error('HTTP ' + res.status);
          httpErr.type = 'http';
          httpErr.status = res.status;
          throw httpErr;
        }
        return res.text();
      }).then(function (text) {
        if (!text || !text.trim()) return [];
        var data;
        try {
          data = JSON.parse(text);
        } catch (parseErr) {
          var badData = new Error('Dữ liệu CRM không đúng định dạng');
          badData.type = 'parse';
          throw badData;
        }
        return Array.isArray(data) ? data : ((data && Array.isArray(data.contracts)) ? data.contracts : []);
      }).then(function (list) {
        if (timer) window.clearTimeout(timer);
        resolve(list);
      }, function (err) {
        if (timer) window.clearTimeout(timer);
        if (err && (err.type === 'http' || err.type === 'parse')) {
          reject(err);
          return;
        }
        var netErr = new Error(err && err.name === 'AbortError' ? 'Hết thời gian kết nối' : 'Không kết nối được máy chủ');
        netErr.type = 'network';
        reject(netErr);
      });
    });
  }

  function attemptCrmEndpoints(attempts, index, errors) {
    if (index >= attempts.length) {
      var fail = new Error('Không gọi được máy chủ CRM');
      fail.attempts = errors;
      return Promise.reject(fail);
    }
    var attempt = attempts[index];
    return fetchCrmContracts(attempt.url, CRM_TIMEOUT_MS).then(function (list) {
      return { list: list, source: attempt.kind };
    }, function (err) {
      errors.push({ type: (err && err.type) || 'network', status: (err && err.status) || 0 });
      return attemptCrmEndpoints(attempts, index + 1, errors);
    });
  }

  function classifyCrmErrors(errors) {
    var auth = false;
    var server = false;
    var last = errors[errors.length - 1] || {};
    for (var i = 0; i < errors.length; i++) {
      var st = errors[i].status;
      if (st === 401 || st === 403) auth = true;
      else if (errors[i].type === 'http' || errors[i].type === 'parse') server = true;
    }
    if (auth) return 'auth';
    if (last.type === 'network') return 'network';
    if (server || last.type === 'parse') return 'server';
    return 'network';
  }

  /* --- Đọc ngày giờ lịch hẹn --- */

  function eventFromDate(dateObj) {
    var v = new Date(dateObj.getTime() + VN_OFFSET_MS);
    var hh = v.getUTCHours();
    var mi = v.getUTCMinutes();
    return {
      key: dateKey(v.getUTCFullYear(), v.getUTCMonth() + 1, v.getUTCDate()),
      time: pad2(hh) + ':' + pad2(mi),
      mins: hh * 60 + mi
    };
  }

  // event_date của CRM thường là giờ địa phương dạng "YYYY-MM-DDTHH:mm" (không có múi giờ).
  function parseEventDate(raw) {
    var s = cleanStr(raw);
    if (!s) return null;
    var m = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})(?:[T\s](\d{1,2}):(\d{2})(?::\d{2}(?:\.\d+)?)?)?/);
    if (m) {
      var y = Number(m[1]), mo = Number(m[2]), da = Number(m[3]);
      if (mo < 1 || mo > 12 || da < 1 || da > 31) return null;
      if (/(?:Z|[+-]\d{2}:?\d{2})\s*$/i.test(s)) {
        var zoned = new Date(s);
        if (isNaN(zoned.getTime())) return null;
        return eventFromDate(zoned);
      }
      var hh = m[4] != null ? Number(m[4]) : 0;
      var mi = m[5] != null ? Number(m[5]) : 0;
      if (hh > 23 || mi > 59) return null;
      return {
        key: dateKey(y, mo, da),
        time: pad2(hh) + ':' + pad2(mi),
        mins: hh * 60 + mi
      };
    }
    var d = new Date(s);
    if (isNaN(d.getTime())) return null;
    return eventFromDate(d);
  }

  function compareScheduleItems(a, b) {
    if (a.dateKey !== b.dateKey) return a.dateKey < b.dateKey ? -1 : 1;
    if (a.mins !== b.mins) return a.mins - b.mins;
    return a.name.localeCompare(b.name, 'vi');
  }

  function displayPayment(status) {
    var s = cleanStr(status);
    var l = s.toLowerCase();
    if (l === 'unpaid') return 'Chưa cọc';
    if (l === 'deposited') return 'Đã cọc';
    if (l === 'settled') return 'Đã tất toán';
    return s;
  }

  function normalizeContract(raw) {
    if (!raw || typeof raw !== 'object') return null;
    var hidden = raw.is_hidden;
    if (hidden === true || hidden === 1 || /^(true|1)$/i.test(cleanStr(hidden))) return null;
    var ev = parseEventDate(raw.event_date || raw.eventDate || raw.date || raw.start);
    if (!ev) return null;
    return {
      id: raw.id == null ? '' : String(raw.id),
      name: cleanStr(raw.customer_name || raw.customerName || raw.name),
      phone: cleanStr(raw.customer_phone || raw.customerPhone || raw.phone),
      pkg: cleanStr(raw.service_package || raw.servicePackage || raw.package),
      location: cleanStr(raw.event_location || raw.eventLocation || raw.location),
      payment: displayPayment(raw.payment_status || raw.paymentStatus),
      note: cleanStr(raw.event_note || raw.eventNote || raw.note),
      total: toAmount(raw.total_amount != null ? raw.total_amount : raw.totalAmount),
      deposit: toAmount(raw.deposit_amount != null ? raw.deposit_amount : raw.depositAmount),
      extra: toAmount(raw.extra_fee != null ? raw.extra_fee : raw.extraFee),
      dateKey: ev.key,
      time: ev.time,
      mins: ev.mins
    };
  }

  function normalizeContracts(list) {
    var out = [];
    for (var i = 0; i < list.length; i++) {
      var item = normalizeContract(list[i]);
      if (item) out.push(item);
    }
    out.sort(compareScheduleItems);
    return out;
  }

  function indexByDay(items) {
    var map = {};
    for (var i = 0; i < items.length; i++) {
      var k = items[i].dateKey;
      if (!map[k]) map[k] = [];
      map[k].push(items[i]);
    }
    return map;
  }

  /* --- Lưu tạm để xem khi ngoại tuyến --- */

  function saveCrmCache() {
    try {
      var rows = [];
      for (var i = 0; i < crm.items.length; i++) {
        var it = crm.items[i];
        rows.push({
          id: it.id, name: it.name, phone: it.phone, pkg: it.pkg,
          location: it.location, payment: it.payment, note: it.note,
          total: it.total, deposit: it.deposit, extra: it.extra,
          dateKey: it.dateKey, time: it.time
        });
      }
      window.localStorage.setItem(CRM_CACHE_KEY, JSON.stringify({ at: crm.loadedAt, items: rows }));
    } catch (e) { /* bộ nhớ đầy hoặc bị chặn: bỏ qua */ }
  }

  function loadCrmCache() {
    var raw = storeGet(CRM_CACHE_KEY);
    if (!raw) return;
    try {
      var data = JSON.parse(raw);
      if (!data || !Array.isArray(data.items)) return;
      var items = [];
      for (var i = 0; i < data.items.length; i++) {
        var it = data.items[i];
        if (!it || typeof it !== 'object') continue;
        var ev = parseEventDate(cleanStr(it.dateKey) + 'T' + (cleanStr(it.time) || '00:00'));
        if (!ev) continue;
        items.push({
          id: cleanStr(it.id), name: cleanStr(it.name), phone: cleanStr(it.phone),
          pkg: cleanStr(it.pkg), location: cleanStr(it.location),
          payment: cleanStr(it.payment), note: cleanStr(it.note),
          total: toAmount(it.total), deposit: toAmount(it.deposit), extra: toAmount(it.extra),
          dateKey: ev.key, time: ev.time, mins: ev.mins
        });
      }
      items.sort(compareScheduleItems);
      crm.items = items;
      crm.byDay = indexByDay(items);
      crm.loadedAt = Number(data.at) || 0;
      crm.source = 'cache';
    } catch (e) { /* dữ liệu lưu bị hỏng: bỏ qua */ }
  }

  /* --- Đồng bộ --- */

  function maybeSyncSchedule() {
    if (crm.loading) return;
    var due = !crm.lastAttemptAt || (Date.now() - crm.lastAttemptAt) > CRM_AUTO_MS;
    if (!due) return;
    var creds = getCrmCreds();
    // Chưa đăng nhập thì không tự gọi lại liên tục; người dùng có thể bấm làm mới.
    if (!creds.ok && crm.status === 'nocreds') return;
    syncSchedule(false);
  }

  function syncSchedule(manual) {
    if (crm.loading) return;
    var creds = getCrmCreds();
    if (!creds.ok) {
      crm.status = 'nocreds';
      crm.error = '';
      crm.errorDetail = '';
      updateScheduleUI();
      linkOneSignalEmail();
      if (manual) showToast('Chưa có tài khoản CRM. Hãy đăng nhập tại chonanhnhanh.vn.');
      return;
    }

    crm.loading = true;
    crm.lastAttemptAt = Date.now();
    crm.status = 'loading';
    crm.error = '';
    crm.errorDetail = '';
    updateScheduleUI();

    var errors = [];
    attemptCrmEndpoints(crmEndpoints(creds), 0, errors).then(function (res) {
      var items = normalizeContracts(res.list);
      crm.items = items;
      crm.byDay = indexByDay(items);
      crm.loadedAt = Date.now();
      crm.source = res.source;
      crm.loading = false;
      crm.status = 'ready';
      crm.error = '';
      crm.errorDetail = '';
      saveCrmCache();
      buildCalendar();
      updateScheduleUI();
      updateReminder();
      linkOneSignalEmail();
      if (manual) {
        showToast(items.length
          ? 'Đã đồng bộ ' + items.length + ' lịch hẹn từ CRM.'
          : 'Đã đồng bộ — CRM chưa có lịch hẹn nào.');
      }
    }, function (fail) {
      var errs = (fail && fail.attempts) || errors;
      var last = errs[errs.length - 1] || {};
      crm.loading = false;
      crm.status = 'error';
      crm.error = classifyCrmErrors(errs);
      crm.errorDetail = last.type === 'http' && last.status ? 'HTTP ' + last.status : '';
      updateScheduleUI();
      if (manual) {
        if (isOffline()) showToast('Bạn đang ngoại tuyến. Kiểm tra mạng rồi thử lại.');
        else if (crm.error === 'auth') showToast('Phiên đăng nhập CRM không hợp lệ. Hãy đăng nhập lại tại chonanhnhanh.vn.');
        else if (crm.error === 'network' && !isCrmOrigin()) showToast('Trình duyệt chặn kết nối CRM (CORS) khi mở ngoài chonanhnhanh.vn.');
        else showToast('Không đồng bộ được lịch làm việc. Vui lòng thử lại.');
      }
    });
  }

  /* --- Hiển thị --- */

  function fmtStamp(ts) {
    var v = new Date(ts + VN_OFFSET_MS);
    return pad2(v.getUTCHours()) + ':' + pad2(v.getUTCMinutes()) + ' ' +
      pad2(v.getUTCDate()) + '/' + pad2(v.getUTCMonth() + 1) + '/' + v.getUTCFullYear();
  }

  function dayHeading(key) {
    var p = key.split('-');
    var y = Number(p[0]), m = Number(p[1]), d = Number(p[2]);
    var wd = L.weekdayFromJd(L.jdFromDate(d, m, y));
    return L.weekdayName(wd) + ', ' + pad2(d) + '/' + pad2(m) + '/' + y;
  }

  function keyToShort(key) {
    var p = key.split('-');
    return p[2] + '/' + p[1] + '/' + p[0];
  }

  function crmErrorText(offline, hasData) {
    var tail = hasData ? ' Đang hiển thị dữ liệu đã lưu.' : '';
    if (offline) return 'Bạn đang ngoại tuyến.' + tail;
    if (crm.error === 'auth') {
      return 'Không xác thực được tài khoản CRM (phiên đăng nhập có thể đã hết hạn). ' +
        'Hãy đăng nhập lại tại chonanhnhanh.vn rồi bấm đồng bộ lại.' + tail;
    }
    if (crm.error === 'network') {
      if (!isCrmOrigin()) {
        return 'Trình duyệt chặn kết nối tới CRM vì ứng dụng không được mở từ chonanhnhanh.vn (CORS). ' +
          'Hãy mở ứng dụng tại chonanhnhanh.vn để đồng bộ.' + tail;
      }
      return 'Không kết nối được máy chủ CRM. Kiểm tra mạng rồi thử lại.' + tail;
    }
    return 'Máy chủ CRM đang gặp sự cố' + (crm.errorDetail ? ' (' + crm.errorDetail + ')' : '') +
      '. Thử lại sau ít phút.' + tail;
  }

  function crmStatusInfo() {
    var hasData = crm.loadedAt > 0;
    if (crm.loading) {
      return {
        text: hasData ? 'Đang đồng bộ lại · dữ liệu lúc ' + fmtStamp(crm.loadedAt) : 'Đang đồng bộ lịch làm việc…',
        alert: ''
      };
    }
    if (crm.status === 'nocreds') return { text: 'Chưa kết nối tài khoản CRM', alert: '' };
    if (crm.status === 'ready') {
      return {
        text: (crm.source === 'cache' ? 'Dữ liệu đã lưu · ' : 'Đã đồng bộ · ') + fmtStamp(crm.loadedAt),
        alert: ''
      };
    }
    if (crm.status === 'error') {
      return {
        text: hasData ? 'Chưa đồng bộ được · Dữ liệu lúc ' + fmtStamp(crm.loadedAt) : 'Không đồng bộ được lịch làm việc',
        alert: hasData ? crmErrorText(isOffline(), true) : ''
      };
    }
    return { text: 'Đang tải lịch làm việc…', alert: '' };
  }

  function payClass(status) {
    var s = status.toLowerCase();
    if (s.indexOf('tất toán') >= 0 || s.indexOf('settled') >= 0) return ' schedule-status--paid';
    if (s.indexOf('cọc') >= 0 && s.indexOf('chưa') < 0) return ' schedule-status--deposit';
    if (s.indexOf('deposit') >= 0) return ' schedule-status--deposit';
    return '';
  }

  function findScheduleItem(id) {
    for (var i = 0; i < crm.items.length; i++) {
      if (crm.items[i].id === id) return crm.items[i];
    }
    return null;
  }

  function icsEscape(text) {
    return String(text == null ? '' : text)
      .replace(/\\/g, '\\\\')
      .replace(/\r?\n/g, '\\n')
      .replace(/;/g, '\\;')
      .replace(/,/g, '\\,');
  }

  // Giờ bắt đầu sự kiện (giờ VN) -> Date UTC tuyệt đối
  function eventStartDate(it) {
    var p = (it.dateKey || '').split('-');
    var t = (it.time || '00:00').split(':');
    var y = Number(p[0]), m = Number(p[1]), d = Number(p[2]);
    var hh = Number(t[0]) || 0, mm = Number(t[1]) || 0;
    return new Date(Date.UTC(y, m - 1, d, hh, mm) - (TZ || 7) * 3600000);
  }

  function icsStamp(dt) {
    function p2(n) { return n < 10 ? '0' + n : '' + n; }
    return dt.getUTCFullYear() + p2(dt.getUTCMonth() + 1) + p2(dt.getUTCDate()) + 'T' +
      p2(dt.getUTCHours()) + p2(dt.getUTCMinutes()) + p2(dt.getUTCSeconds()) + 'Z';
  }

  function eventCalendarLinks(it) {
    var start = eventStartDate(it);
    var end = new Date(start.getTime() + 2 * 3600000);
    var title = (it.name || 'Lịch hẹn') + (it.pkg ? ' – ' + it.pkg : '');
    var details = [];
    if (it.pkg) details.push('Gói: ' + it.pkg);
    if (it.phone) details.push('SĐT: ' + it.phone);
    if (it.payment) details.push('Thanh toán: ' + it.payment);
    if (it.note) details.push('Ghi chú: ' + it.note);
    var gcal = 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent(title) +
      '&dates=' + icsStamp(start) + '/' + icsStamp(end) +
      (it.location ? '&location=' + encodeURIComponent(it.location) : '') +
      (details.length ? '&details=' + encodeURIComponent(details.join('\n')) : '');
    return { gcal: gcal, start: start, end: end, title: title, details: details };
  }

  // Một VEVENT kèm 2 nhắc: trước 1 ngày (-P1D) và trước 2 giờ (-PT2H)
  function icsEventLines(it, nowStamp) {
    var cal = eventCalendarLinks(it);
    var uid = (it.id || 'evt') + '-' + it.dateKey + '-' + (it.time || '').replace(':', '') + '@chonanhnhanh.vn';
    var lines = [
      'BEGIN:VEVENT',
      'UID:' + icsEscape(uid),
      'DTSTAMP:' + nowStamp,
      'DTSTART:' + icsStamp(cal.start),
      'DTEND:' + icsStamp(cal.end),
      'SUMMARY:' + icsEscape(cal.title)
    ];
    if (it.location) lines.push('LOCATION:' + icsEscape(it.location));
    if (cal.details.length) lines.push('DESCRIPTION:' + icsEscape(cal.details.join('\n')));
    lines.push(
      'BEGIN:VALARM', 'TRIGGER:-P1D', 'ACTION:DISPLAY', 'DESCRIPTION:' + icsEscape('Nhắc trước 1 ngày: ' + cal.title), 'END:VALARM',
      'BEGIN:VALARM', 'TRIGGER:-PT2H', 'ACTION:DISPLAY', 'DESCRIPTION:' + icsEscape('Nhắc trước 2 giờ: ' + cal.title), 'END:VALARM'
    );
    lines.push('END:VEVENT');
    return lines;
  }

  function icsText(it) {
    var lines = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Am Duong Lich//Studio//VI',
      'CALSCALE:GREGORIAN',
      'METHOD:PUBLISH'
    ];
    lines = lines.concat(icsEventLines(it, icsStamp(new Date())));
    lines.push('END:VCALENDAR');
    return lines.join('\r\n') + '\r\n';
  }

  // Lịch .ics gộp tất cả lịch hẹn từ hôm nay trở đi (tối đa 300 lịch, mỗi lịch có 2 nhắc)
  function upcomingEventsForIcs() {
    var out = [];
    var today = state.todayKey || '';
    for (var i = 0; i < crm.items.length; i++) {
      if (!today || crm.items[i].dateKey >= today) out.push(crm.items[i]);
      if (out.length >= 300) break;
    }
    return out;
  }

  function upcomingIcsText() {
    var items = upcomingEventsForIcs();
    var nowStamp = icsStamp(new Date());
    var lines = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Am Duong Lich//Studio//VI',
      'CALSCALE:GREGORIAN',
      'METHOD:PUBLISH',
      'X-WR-CALNAME:Am Duong Lich - Lich lam viec'
    ];
    for (var i = 0; i < items.length; i++) lines = lines.concat(icsEventLines(items[i], nowStamp));
    lines.push('END:VCALENDAR');
    return { text: lines.join('\r\n') + '\r\n', count: items.length };
  }

  function downloadUpcomingIcs() {
    var up = upcomingIcsText();
    if (!up.count) {
      showToast('Chưa có lịch hẹn nào từ hôm nay trở đi để xuất .ics.');
      return;
    }
    var ok = downloadBlob(new Blob([up.text], { type: 'text/calendar;charset=utf-8' }), 'lich-sap-toi.ics');
    showToast(ok
      ? ('Đã tạo file .ics cho ' + up.count + ' lịch hẹn (nhắc trước 1 ngày & 2 giờ). Mở file để thêm vào lịch điện thoại.')
      : 'Trình duyệt không cho tải file .ics.');
  }

  function safeFileSlug(text) {
    var s = cleanStr(text).toLowerCase();
    if (typeof s.normalize === 'function') s = s.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    return s.replace(/[đĐ]/g, 'd').replace(/[^0-9a-z]+/g, '-').replace(/^-+|-+$/g, '') || 'lich';
  }

  function downloadBlob(blob, filename) {
    try {
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = filename;
      a.rel = 'noopener';
      a.style.display = 'none';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.setTimeout(function () {
        try { URL.revokeObjectURL(url); } catch (e) { /* bỏ qua */ }
      }, 4000);
      return true;
    } catch (e) {
      return false;
    }
  }

  function downloadIcs(it) {
    if (!it) return;
    var ok = downloadBlob(new Blob([icsText(it)], { type: 'text/calendar;charset=utf-8' }),
      'lich-' + it.dateKey + '-' + safeFileSlug(it.name) + '.ics');
    showToast(ok ? 'Đã tạo file .ics — mở file để thêm vào lịch điện thoại.' : 'Trình duyệt không cho tải file .ics.');
  }

  function scheduleItemHtml(it) {
    var html = '<li class="schedule-item" data-id="' + escHtml(it.id) + '">' +
      '<span class="schedule-item__time">' + escHtml(it.time) + '</span>' +
      '<span class="schedule-item__body">' +
      '<span class="schedule-item__name">' + escHtml(it.name || 'Khách hàng') + '</span>';
    if (it.pkg) html += '<span class="schedule-item__meta">' + escHtml(it.pkg) + '</span>';
    if (it.location) {
      var mapUrl = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(it.location);
      html += '<span class="schedule-item__meta">Địa điểm: <a class="schedule-item__link schedule-item__link--soft" href="' +
        escHtml(mapUrl) + '" target="_blank" rel="noopener noreferrer" title="Mở bản đồ">' + escHtml(it.location) + '</a></span>';
    }
    if (it.phone) {
      var digits = it.phone.replace(/[^\d+]/g, '');
      var zalo = it.phone.replace(/\D/g, '');
      if (digits.length >= 6) {
        html += '<span class="schedule-item__meta">SĐT: <a class="schedule-item__link" href="tel:' + escHtml(digits) + '">' + escHtml(it.phone) + '</a>';
        if (zalo.length >= 6) {
          html += ' · <a class="schedule-item__link" href="https://zalo.me/' + escHtml(zalo) +
            '" target="_blank" rel="noopener noreferrer" title="Nhắn Zalo">Zalo</a>';
        }
        html += '</span>';
      } else {
        html += '<span class="schedule-item__meta">SĐT: ' + escHtml(it.phone) + '</span>';
      }
    }
    if (it.payment) {
      html += '<span class="schedule-status' + payClass(it.payment) + '">' + escHtml(it.payment) + '</span>';
    }
    if (it.note) html += '<span class="schedule-item__note">Ghi chú: ' + escHtml(it.note) + '</span>';

    var cal = eventCalendarLinks(it);
    var settled = (it.payment || '').toLowerCase().indexOf('tất toán') >= 0;
    html += '<span class="schedule-item__tools">';
    html += '<button class="tool-btn" type="button" data-action="edit-event" data-id="' + escHtml(it.id) + '">Sửa</button>';
    if (!settled) html += '<button class="tool-btn tool-btn--jade" type="button" data-action="settle-event" data-id="' + escHtml(it.id) + '">Tất toán</button>';
    html += '<a class="tool-btn" href="' + escHtml(cal.gcal) + '" target="_blank" rel="noopener noreferrer">Google Calendar ↗</a>';
    html += '<button class="tool-btn" type="button" data-action="ics-event" data-id="' + escHtml(it.id) + '">Tải .ics</button>';
    html += '<button class="tool-btn tool-btn--danger" type="button" data-action="delete-event" data-id="' + escHtml(it.id) + '">Xoá</button>';
    html += '</span>';
    html += '</span></li>';
    return html;
  }

  function emptyStateHtml(title, hint, actions) {
    return '<li class="schedule-empty">' +
      '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4M16 3v4M3 10h18"/>' +
      '</svg>' +
      '<strong>' + title + '</strong>' +
      (hint ? '<span class="schedule-empty__hint">' + hint + '</span>' : '') +
      (actions ? '<span class="schedule-empty__actions">' + actions + '</span>' : '') +
      '</li>';
  }

  function nextEventAfter(key) {
    if (!key) return null;
    for (var i = 0; i < crm.items.length; i++) {
      if (crm.items[i].dateKey > key) return crm.items[i];
    }
    return null;
  }

  function renderSchedule() {
    if (!els.scheduleList) return;
    var key = state.selectedKey || '';
    var events = (key && crm.byDay[key]) ? crm.byDay[key] : [];
    var labelEl = els.scheduleDayLabel;

    if (events.length) {
      if (labelEl) {
        labelEl.textContent = dayHeading(key) + ' · ' + events.length + ' lịch';
        labelEl.hidden = false;
      }
      var html = '';
      for (var i = 0; i < events.length; i++) html += scheduleItemHtml(events[i]);
      els.scheduleList.innerHTML = html;
      return;
    }

    if (labelEl) {
      labelEl.hidden = true;
      labelEl.textContent = '';
    }

    var body;
    if (crm.status === 'nocreds') {
      body = emptyStateHtml('Chưa kết nối tài khoản CRM',
        'Đăng nhập tại chonanhnhanh.vn trên cùng trình duyệt để ứng dụng tự đồng bộ lịch làm việc.',
        '<a class="btn btn--primary btn--sm" href="' + CRM_LOGIN_URL + '" target="_blank" rel="noopener noreferrer">Mở trang đăng nhập ↗</a>' +
        '<button class="btn btn--soft btn--sm" type="button" data-action="retry-schedule">Kiểm tra lại</button>');
    } else if (crm.status === 'error' && !crm.loadedAt) {
      body = emptyStateHtml('Không đồng bộ được lịch làm việc',
        escHtml(crmErrorText(isOffline(), false)),
        '<button class="btn btn--primary btn--sm" type="button" data-action="retry-schedule">Thử lại</button>' +
        '<a class="btn btn--soft btn--sm" href="' + CRM_LOGIN_URL + '" target="_blank" rel="noopener noreferrer">Mở CRM ↗</a>');
    } else if (crm.loadedAt) {
      var next = nextEventAfter(key);
      var hint = '';
      if (next) {
        hint = 'Lịch kế tiếp: ' + escHtml(next.time) + ' · ' + escHtml(keyToShort(next.dateKey)) +
          (next.name ? ' – ' + escHtml(next.name) : '');
      }
      body = emptyStateHtml('Ngày này chưa có lịch làm việc', hint, '');
    } else {
      body = '<li class="schedule-empty schedule-empty--loading">Đang tải lịch làm việc…</li>';
    }
    els.scheduleList.innerHTML = body;
  }

  function updateScheduleUI() {
    if (!els.schedulePanel) return;
    var info = crmStatusInfo();
    if (els.scheduleStatus) els.scheduleStatus.textContent = info.text;
    if (els.scheduleAlert) {
      if (info.alert) {
        els.scheduleAlert.textContent = info.alert;
        els.scheduleAlert.hidden = false;
      } else {
        els.scheduleAlert.textContent = '';
        els.scheduleAlert.hidden = true;
      }
    }
    if (els.scheduleRefresh) {
      els.scheduleRefresh.classList.toggle('is-loading', !!crm.loading);
      if (crm.loading) els.scheduleRefresh.setAttribute('aria-busy', 'true');
      else els.scheduleRefresh.removeAttribute('aria-busy');
    }
    renderSchedule();
    updateTabBadges();
  }

  /* ------------------------------ Album khách hàng (CRM) ------------------------------ */

  // Album cũng nằm trên CRM chonanhnhanh.vn: dùng chung phiên đăng nhập (admin_email,
  // admin_session_token) và gọi các API cùng origin như trang managa.
  var ALBUM_LIST_API = '/api/get-album-list';
  var ALBUM_SELECTED_API = '/api/get-selected-photos';
  var ALBUM_NOTES_API = '/api/get-album-notes';
  var ALBUM_DELETE_API = '/api/delete-album';
  var ALBUM_EXPORT_API = '/api/export_filenames';
  var ALBUM_THUMB_API = '/api/thumb';
  var ALBUM_CACHE_KEY = 'adtl-album-cache-v1';
  var ALBUM_AUTO_MS = 5 * 60 * 1000;
  var ALBUM_DELETE_TIMEOUT_MS = 15000;
  var ALBUM_THUMB_HOST = 'https://lh3.googleusercontent.com/d/';

  var albums = {
    items: [],
    owner: '',
    loadedAt: 0,
    source: '',
    status: 'idle', // idle | loading | ready | error | nocreds
    error: '',      // auth | network | server
    errorDetail: '',
    loading: false,
    lastAttemptAt: 0
  };

  var albumDetail = {
    id: '',
    token: 0,
    tab: 'photos', // photos | notes
    photos: [],
    notes: [],
    photosLoaded: false,
    notesLoaded: false,
    photosLoading: false,
    notesLoading: false,
    photosError: '',
    notesError: '',
    lightbox: [],
    lightboxIndex: 0
  };

  /* --- Tiện ích album --- */

  function toCount(value) {
    var n = Number(value);
    return (isFinite(n) && n > 0) ? Math.floor(n) : 0;
  }

  function toAmount(value) {
    var n = Number(value);
    return (isFinite(n) && n > 0) ? Math.round(n * 100) / 100 : 0;
  }

  function albumSlugify(value) {
    var s = cleanStr(value).toLowerCase();
    if (typeof s.normalize === 'function') s = s.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    return s.replace(/[đĐ]/g, 'd').replace(/[^0-9a-z]/g, '');
  }

  // Chỉ cho phép URL ảnh an toàn (https hoặc API thumb cùng origin)
  function albumSafeUrl(url) {
    var u = cleanStr(url);
    if (/^https:\/\//i.test(u)) return u;
    if (u.indexOf(ALBUM_THUMB_API + '?') === 0) return u;
    return '';
  }

  function photoUrl(id, size) {
    var clean = cleanStr(id);
    if (!clean) return '';
    return ALBUM_THUMB_HOST + encodeURIComponent(clean) + (size === 'thumb' ? '=w400-l78-rw' : '=w1600');
  }

  function photoFallbackUrl(id, size) {
    var clean = cleanStr(id);
    if (!clean) return '';
    return ALBUM_THUMB_API + '?id=' + encodeURIComponent(clean) + '&sz=' + (size === 'thumb' ? 'w400' : 'w1600');
  }

  function getAlbumCreds() {
    var email = cleanStr(storeGet('admin_email'));
    var token = cleanStr(storeGet('admin_session_token'));
    if (token.toLowerCase() === 'null') token = '';
    var slug = cleanStr(storeGet('admin_studio_slug')) || 'studio';
    return { email: email, token: token, slug: slug, ok: !!email };
  }

  function albumProgressText(a) {
    if (a.completed) return 'Hoàn thành';
    if (a.selected <= 0) return 'Khách đang xem';
    return 'Khách đang chọn ảnh';
  }

  function albumProgressClass(a) {
    if (a.completed) return ' is-completed';
    if (a.selected <= 0) return ' is-empty';
    return ' is-selecting';
  }

  function normalizeAlbum(raw, creds) {
    if (!raw || typeof raw !== 'object') return null;
    var id = cleanStr(raw.folder_id || raw.folderId || raw.id);
    if (!id) return null;
    var name = cleanStr(raw.folderName || raw.folder_name || raw.name) || 'Album';
    var coverId = cleanStr(raw.cover_image_id || raw.coverImageId || raw.thumbnailFileId || raw.thumbnail_file_id);
    var preview = cleanStr(raw.previewImageURL || raw.previewImageUrl || raw.preview_image_url || raw.cover_url);
    var cover = albumSafeUrl(preview) || (coverId ? ALBUM_THUMB_HOST + encodeURIComponent(coverId) + '=w600-rw' : '');
    var thumbApi = coverId ? ALBUM_THUMB_API + '?id=' + encodeURIComponent(coverId) + '&sz=w600' : '';
    var selectedRaw = raw.selected_photos != null ? raw.selected_photos : (raw.selectedPhotos != null ? raw.selectedPhotos : raw.selected_count);
    var totalRaw = raw.total_photos != null ? raw.total_photos : (raw.totalPhotos != null ? raw.totalPhotos : raw.total_count);
    var commentsRaw = raw.comments != null ? raw.comments : (raw.comment_count != null ? raw.comment_count : raw.notes_count);
    var selected = toCount(selectedRaw);
    var total = toCount(totalRaw);
    var comments = toCount(commentsRaw);
    var label = cleanStr(raw.progress_label || raw.progressLabel);
    var selStatus = cleanStr(raw.selection_status || raw.selectionStatus).toLowerCase();
    var completed = selStatus === 'completed' || raw.is_completed === true || raw.isCompleted === true ||
      (!!label && (label.toLowerCase().indexOf('hoàn thành') >= 0 || label.indexOf('Khách đã chọn xong') === 0));
    var studioSlug = albumSlugify(cleanStr(raw.studio_slug || raw.studioSlug) || (creds && creds.slug) || 'studio') || 'studio';
    var albumSlug = cleanStr(raw.album_slug || raw.albumSlug) || albumSlugify(name) || 'album';
    return {
      id: id,
      name: name,
      cover: cover,
      thumbApi: thumbApi,
      selected: selected,
      total: total,
      comments: comments,
      completed: !!completed,
      pct: total > 0 ? Math.min(100, Math.round((selected / total) * 100)) : 0,
      clientUrl: CRM_ORIGIN + '/' + studioSlug + '/' + albumSlug,
      driveUrl: 'https://drive.google.com/drive/folders/' + encodeURIComponent(id),
      hasPassword: raw.has_password === true || raw.hasPassword === true
    };
  }

  function normalizeAlbumList(data, creds) {
    var list = [];
    if (Array.isArray(data)) list = data;
    else if (data && Array.isArray(data.albums)) list = data.albums;
    else if (data && Array.isArray(data.data)) list = data.data;
    else if (data && (data.folder_id || data.folderId || data.id)) list = [data];
    var out = [];
    for (var i = 0; i < list.length; i++) {
      var a = normalizeAlbum(list[i], creds);
      if (a) out.push(a);
    }
    return out;
  }

  function extractAlbumPhotos(data) {
    var list = [];
    if (Array.isArray(data)) list = data;
    else if (data && Array.isArray(data.photos)) list = data.photos;
    else if (data && Array.isArray(data.data)) list = data.data;
    else if (data && Array.isArray(data.items)) list = data.items;
    var out = [];
    for (var i = 0; i < list.length; i++) {
      var p = list[i];
      if (!p || typeof p !== 'object') continue;
      var id = cleanStr(p.id || p.fileId || p.file_id);
      if (!id) continue;
      out.push({
        id: id,
        name: cleanStr(p.name || p.fileName || p.file_name) || ('Ảnh ' + (out.length + 1)),
        note: cleanStr(p.note || p.comment || '')
      });
    }
    return out;
  }

  // Gọi API CRM, trả về Promise<dữ liệu JSON | null>. Lỗi có .type ('http' | 'parse' | 'network')
  function albumFetchJson(url, options, timeoutMs) {
    return new Promise(function (resolve, reject) {
      if (typeof window.fetch !== 'function') {
        var noFetch = new Error('Trình duyệt không hỗ trợ fetch');
        noFetch.type = 'network';
        reject(noFetch);
        return;
      }
      var opts = {
        method: (options && options.method) || 'GET',
        cache: 'no-store',
        credentials: 'same-origin'
      };
      if (options && options.body) {
        opts.headers = { 'Content-Type': 'application/json' };
        opts.body = JSON.stringify(options.body);
      }
      var ctl = null;
      var timer = 0;
      if (typeof AbortController === 'function') {
        ctl = new AbortController();
        opts.signal = ctl.signal;
        timer = window.setTimeout(function () { ctl.abort(); }, timeoutMs || CRM_TIMEOUT_MS);
      }
      window.fetch(url, opts).then(function (res) {
        if (!res.ok) {
          var httpErr = new Error('HTTP ' + res.status);
          httpErr.type = 'http';
          httpErr.status = res.status;
          throw httpErr;
        }
        return res.text();
      }).then(function (text) {
        var t = cleanStr(text);
        if (!t) { resolve(null); return; }
        try {
          resolve(JSON.parse(t));
        } catch (parseErr) {
          var badData = new Error('Dữ liệu CRM không đúng định dạng');
          badData.type = 'parse';
          throw badData;
        }
      }).then(function (value) {
        if (timer) window.clearTimeout(timer);
        if (typeof value !== 'undefined') resolve(value);
      }, function (err) {
        if (timer) window.clearTimeout(timer);
        if (err && (err.type === 'http' || err.type === 'parse')) {
          reject(err);
          return;
        }
        var netErr = new Error(err && err.name === 'AbortError' ? 'Hết thời gian kết nối' : 'Không kết nối được máy chủ');
        netErr.type = 'network';
        reject(netErr);
      });
    });
  }

  function albumErrKey(err) {
    return classifyCrmErrors([{ type: (err && err.type) || 'network', status: (err && err.status) || 0 }]);
  }

  /* --- Lưu tạm & đồng bộ album --- */

  function saveAlbumCache() {
    try {
      var rows = [];
      for (var i = 0; i < albums.items.length; i++) {
        var a = albums.items[i];
        rows.push({
          id: a.id, name: a.name, cover: a.cover, thumbApi: a.thumbApi,
          selected: a.selected, total: a.total, comments: a.comments,
          completed: a.completed, pct: a.pct, clientUrl: a.clientUrl,
          driveUrl: a.driveUrl, hasPassword: a.hasPassword
        });
      }
      window.localStorage.setItem(ALBUM_CACHE_KEY, JSON.stringify({
        at: albums.loadedAt, owner: albums.owner, items: rows
      }));
    } catch (e) { /* bộ nhớ đầy hoặc bị chặn: bỏ qua */ }
  }

  function loadAlbumCache() {
    var raw = storeGet(ALBUM_CACHE_KEY);
    if (!raw) return;
    var creds = getAlbumCreds();
    try {
      var data = JSON.parse(raw);
      if (!data || !Array.isArray(data.items)) return;
      var owner = cleanStr(data.owner);
      // Bản lưu tạm của tài khoản khác thì bỏ qua
      if (creds.ok && owner && owner !== creds.email) return;
      var items = [];
      for (var i = 0; i < data.items.length; i++) {
        var it = data.items[i];
        if (!it || typeof it !== 'object') continue;
        var id = cleanStr(it.id);
        if (!id) continue;
        items.push({
          id: id,
          name: cleanStr(it.name) || 'Album',
          cover: albumSafeUrl(it.cover),
          thumbApi: albumSafeUrl(it.thumbApi),
          selected: toCount(it.selected),
          total: toCount(it.total),
          comments: toCount(it.comments),
          completed: it.completed === true,
          pct: Math.max(0, Math.min(100, toCount(it.pct))),
          clientUrl: albumSafeUrl(it.clientUrl),
          driveUrl: albumSafeUrl(it.driveUrl),
          hasPassword: it.hasPassword === true
        });
      }
      albums.items = items;
      albums.owner = owner;
      albums.loadedAt = Number(data.at) || 0;
      albums.source = 'cache';
      if (items.length) albums.status = 'ready';
    } catch (e) { /* dữ liệu lưu bị hỏng: bỏ qua */ }
  }

  function maybeSyncAlbums() {
    if (albums.loading) return;
    var due = !albums.lastAttemptAt || (Date.now() - albums.lastAttemptAt) > ALBUM_AUTO_MS;
    if (!due) return;
    var creds = getAlbumCreds();
    // Chưa đăng nhập thì không tự gọi lại liên tục; người dùng có thể bấm làm mới.
    if (!creds.ok && albums.status === 'nocreds') return;
    syncAlbums(false);
  }

  function syncAlbums(manual) {
    if (albums.loading) return;
    var creds = getAlbumCreds();
    if (!creds.ok) {
      albums.status = 'nocreds';
      albums.error = '';
      albums.errorDetail = '';
      updateAlbumsUI();
      if (manual) showToast('Chưa có tài khoản CRM. Hãy đăng nhập tại chonanhnhanh.vn.');
      return;
    }

    albums.loading = true;
    albums.lastAttemptAt = Date.now();
    albums.status = 'loading';
    albums.error = '';
    albums.errorDetail = '';
    updateAlbumsUI();

    var url = ALBUM_LIST_API + '?adminEmail=' + encodeURIComponent(creds.email) +
      '&sessionToken=' + encodeURIComponent(creds.token || '');
    albumFetchJson(url, null, CRM_TIMEOUT_MS).then(function (data) {
      var items = normalizeAlbumList(data, creds);
      albums.items = items;
      albums.owner = creds.email;
      albums.loadedAt = Date.now();
      albums.source = 'api';
      albums.loading = false;
      albums.status = 'ready';
      albums.error = '';
      albums.errorDetail = '';
      saveAlbumCache();
      updateAlbumsUI();
      if (manual) {
        showToast(items.length
          ? 'Đã đồng bộ ' + items.length + ' album từ CRM.'
          : 'Đã đồng bộ — CRM chưa có album nào.');
      }
    }, function (err) {
      albums.loading = false;
      albums.status = 'error';
      albums.error = albumErrKey(err);
      albums.errorDetail = err && err.type === 'http' && err.status ? 'HTTP ' + err.status : '';
      updateAlbumsUI();
      if (manual) {
        if (isOffline()) showToast('Bạn đang ngoại tuyến. Kiểm tra mạng rồi thử lại.');
        else if (albums.error === 'auth') showToast('Phiên đăng nhập CRM không hợp lệ. Hãy đăng nhập lại tại chonanhnhanh.vn.');
        else if (albums.error === 'network' && !isCrmOrigin()) showToast('Trình duyệt chặn kết nối CRM (CORS) khi mở ngoài chonanhnhanh.vn.');
        else showToast('Không đồng bộ được album. Vui lòng thử lại.');
      }
    });
  }

  /* --- Hiển thị album --- */

  function albumErrorText(offline, hasData) {
    var tail = hasData ? ' Đang hiển thị dữ liệu đã lưu.' : '';
    if (offline) return 'Bạn đang ngoại tuyến.' + tail;
    if (albums.error === 'auth') {
      return 'Không xác thực được tài khoản CRM (phiên đăng nhập có thể đã hết hạn). ' +
        'Hãy đăng nhập lại tại chonanhnhanh.vn rồi bấm đồng bộ lại.' + tail;
    }
    if (albums.error === 'network') {
      if (!isCrmOrigin()) {
        return 'Trình duyệt chặn kết nối tới CRM vì ứng dụng không được mở từ chonanhnhanh.vn (CORS). ' +
          'Hãy mở ứng dụng tại chonanhnhanh.vn để đồng bộ.' + tail;
      }
      return 'Không kết nối được máy chủ CRM. Kiểm tra mạng rồi thử lại.' + tail;
    }
    return 'Máy chủ CRM đang gặp sự cố' + (albums.errorDetail ? ' (' + albums.errorDetail + ')' : '') +
      '. Thử lại sau ít phút.' + tail;
  }

  function albumsStatusInfo() {
    var hasData = albums.loadedAt > 0;
    if (albums.loading) {
      return {
        text: hasData ? 'Đang đồng bộ lại · dữ liệu lúc ' + fmtStamp(albums.loadedAt) : 'Đang đồng bộ album…',
        alert: ''
      };
    }
    if (albums.status === 'nocreds') return { text: 'Chưa kết nối tài khoản CRM', alert: '' };
    if (albums.status === 'ready') {
      return {
        text: (albums.source === 'cache' ? 'Dữ liệu đã lưu · ' : 'Đã đồng bộ · ') + fmtStamp(albums.loadedAt),
        alert: ''
      };
    }
    if (albums.status === 'error') {
      return {
        text: hasData ? 'Chưa đồng bộ được · Dữ liệu lúc ' + fmtStamp(albums.loadedAt) : 'Không đồng bộ được album',
        alert: hasData ? albumErrorText(isOffline(), true) : ''
      };
    }
    return { text: 'Đang tải album…', alert: '' };
  }

  function findAlbum(id) {
    for (var i = 0; i < albums.items.length; i++) {
      if (albums.items[i].id === id) return albums.items[i];
    }
    return null;
  }

  function albumMatches(a, query) {
    var needle = cleanStr(query).toLowerCase();
    if (!needle) return true;
    if ((a.name || '').toLowerCase().indexOf(needle) >= 0) return true;
    var slugQuery = albumSlugify(needle);
    return !!slugQuery && albumSlugify(a.name).indexOf(slugQuery) >= 0;
  }

  function albumEmptyHtml(title, hint, actions) {
    return '<li class="schedule-empty">' +
      '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        '<rect x="3" y="5" width="18" height="14" rx="3"/><circle cx="8.5" cy="10" r="1.6"/>' +
        '<path d="m4 17 4.6-4.4a1.6 1.6 0 0 1 2.2 0L15 17"/><path d="m13.2 13.6 2-1.9a1.6 1.6 0 0 1 2.2 0L21 15"/>' +
      '</svg>' +
      '<strong>' + title + '</strong>' +
      (hint ? '<span class="schedule-empty__hint">' + hint + '</span>' : '') +
      (actions ? '<span class="schedule-empty__actions">' + actions + '</span>' : '') +
      '</li>';
  }

  function albumCardHtml(a, isNew) {
    var cover = albumSafeUrl(a.cover);
    var fallback = albumSafeUrl(a.thumbApi);
    var initial = escHtml((a.name || 'A').charAt(0).toUpperCase());
    var coverInner = '<span class="album-card__initial" aria-hidden="true">' + initial + '</span>';
    if (cover) {
      coverInner += '<img class="album-card__img" src="' + escHtml(cover) + '" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer"' +
        (fallback ? ' data-fallback="' + escHtml(fallback) + '"' : '') + '>';
    }
    var lockHtml = a.hasPassword
      ? '<span class="album-lock" title="Album có mật khẩu" aria-label="Album có mật khẩu">' +
          '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
            '<rect x="5.5" y="10.5" width="13" height="9.5" rx="2.4"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/>' +
          '</svg></span>'
      : '';
    return '<li class="album-card" data-album-id="' + escHtml(a.id) + '">' +
      '<button class="album-card__main" type="button" data-action="open-album" aria-label="Xem chi tiết album ' + escHtml(a.name) + '">' +
        '<span class="album-card__cover">' + coverInner +
          '<span class="album-status' + albumProgressClass(a) + '">' + escHtml(albumProgressText(a)) + '</span>' + lockHtml +
        '</span>' +
        '<span class="album-card__body">' +
          '<span class="album-card__name">' + escHtml(a.name) + '</span>' +
          (isNew ? '<span class="album-card__flag">Mới</span>' : '') +
          '<span class="album-card__progress">' +
            '<span class="album-bar" aria-hidden="true"><span class="album-bar__fill" style="width:' + a.pct + '%"></span></span>' +
            '<span class="album-card__pct">' + a.pct + '%</span>' +
          '</span>' +
          '<span class="album-card__stats">' +
            '<span class="album-stat"><b>' + a.selected + '</b><small>đã chọn</small></span>' +
            '<span class="album-stat"><b>' + a.total + '</b><small>tổng ảnh</small></span>' +
            '<span class="album-stat' + (a.comments ? ' has-notes' : '') + '"><b>' + a.comments + '</b><small>ghi chú</small></span>' +
          '</span>' +
        '</span>' +
      '</button>' +
      '<div class="album-card__actions">' +
        '<button class="btn btn--soft btn--sm" type="button" data-action="copy-album-link">Sao chép link</button>' +
        '<a class="btn btn--soft btn--sm" href="' + escHtml(a.clientUrl) + '" target="_blank" rel="noopener noreferrer">Trang khách ↗</a>' +
        '<button class="btn btn--accent btn--sm" type="button" data-action="open-album">Chi tiết</button>' +
      '</div>' +
    '</li>';
  }

  function renderAlbums() {
    if (!els.albumGrid) return;
    var query = els.albumSearch ? cleanStr(els.albumSearch.value) : '';
    var hasData = albums.loadedAt > 0;
    var visible = [];
    for (var i = 0; i < albums.items.length; i++) {
      if (albumMatches(albums.items[i], query)) visible.push(albums.items[i]);
    }
    if (els.albumsCount) {
      els.albumsCount.textContent = query
        ? visible.length + ' / ' + albums.items.length + ' album'
        : albums.items.length + ' album';
    }

    var html = '';
    if (albums.status === 'nocreds' && !hasData) {
      html = albumEmptyHtml('Chưa kết nối tài khoản CRM',
        'Đăng nhập tại chonanhnhanh.vn trên cùng trình duyệt để ứng dụng tự đồng bộ album khách hàng.',
        '<a class="btn btn--primary btn--sm" href="' + CRM_LOGIN_URL + '" target="_blank" rel="noopener noreferrer">Mở trang đăng nhập ↗</a>' +
        '<button class="btn btn--soft btn--sm" type="button" data-action="retry-albums">Kiểm tra lại</button>');
    } else if (albums.status === 'error' && !hasData) {
      html = albumEmptyHtml('Không đồng bộ được album',
        escHtml(albumErrorText(isOffline(), false)),
        '<button class="btn btn--primary btn--sm" type="button" data-action="retry-albums">Thử lại</button>' +
        '<a class="btn btn--soft btn--sm" href="' + CRM_LOGIN_URL + '" target="_blank" rel="noopener noreferrer">Mở CRM ↗</a>');
    } else if (!hasData) {
      html = '<li class="schedule-empty schedule-empty--loading">Đang tải album…</li>';
    } else if (!albums.items.length) {
      html = albumEmptyHtml('Chưa có album nào',
        'Tạo album trên chonanhnhanh.vn để album khách hàng hiện ở đây.',
        '<a class="btn btn--primary btn--sm" href="' + CRM_LOGIN_URL + '" target="_blank" rel="noopener noreferrer">Tạo album trên web ↗</a>' +
        '<button class="btn btn--soft btn--sm" type="button" data-action="retry-albums">Kiểm tra lại</button>');
    } else if (!visible.length) {
      html = albumEmptyHtml('Không tìm thấy album',
        'Không có album nào khớp với “' + escHtml(query) + '”.',
        '<button class="btn btn--soft btn--sm" type="button" data-action="clear-album-search">Xóa tìm kiếm</button>');
    } else {
      var seenMap = albumSeenBaseline(albums.items);
      for (var j = 0; j < visible.length; j++) html += albumCardHtml(visible[j], isAlbumNew(visible[j], seenMap));
    }
    els.albumGrid.innerHTML = html;
  }

  function updateTabBadges() {
    if (els.tabBadgeCalendar) {
      var n = (crm.byDay && state.todayKey && crm.byDay[state.todayKey]) ? crm.byDay[state.todayKey].length : 0;
      els.tabBadgeCalendar.textContent = n > 99 ? '99+' : String(n);
      els.tabBadgeCalendar.hidden = !n;
    }
    if (els.tabBadgeAlbums) {
      var m = albums.items.length;
      els.tabBadgeAlbums.textContent = m > 99 ? '99+' : String(m);
      els.tabBadgeAlbums.hidden = !m;
    }
  }

  function updateAlbumsUI() {
    var info = albumsStatusInfo();
    if (els.albumsStatus) els.albumsStatus.textContent = info.text;
    if (els.albumsAlert) {
      if (info.alert) {
        els.albumsAlert.textContent = info.alert;
        els.albumsAlert.hidden = false;
      } else {
        els.albumsAlert.textContent = '';
        els.albumsAlert.hidden = true;
      }
    }
    if (els.albumsRefresh) {
      els.albumsRefresh.classList.toggle('is-loading', !!albums.loading);
      if (albums.loading) els.albumsRefresh.setAttribute('aria-busy', 'true');
      else els.albumsRefresh.removeAttribute('aria-busy');
    }
    renderAlbums();
    updateTabBadges();
    // Nếu hộp thoại chi tiết đang mở, cập nhật phần đầu theo dữ liệu mới
    if (els.albumDialog && els.albumDialog.open && albumDetail.id) {
      var cur = findAlbum(albumDetail.id);
      if (cur) renderAlbumDialogHeader(cur);
      else closeAlbumDetail();
    }
  }

  /* --- Hộp thoại chi tiết album --- */

  function setImgWithFallback(img, primary, fallback) {
    if (!img) return;
    var wrap = img.parentNode;
    var src = albumSafeUrl(primary);
    var fb = albumSafeUrl(fallback);
    if (!src && fb) { src = fb; fb = ''; }
    if (wrap) wrap.classList.remove('is-placeholder');
    img.onerror = function () {
      if (fb && img.getAttribute('data-fb') !== '1') {
        img.setAttribute('data-fb', '1');
        img.src = fb;
        return;
      }
      img.onerror = null;
      img.hidden = true;
      if (wrap) wrap.classList.add('is-placeholder');
    };
    img.onload = function () { img.hidden = false; };
    img.removeAttribute('data-fb');
    if (src) {
      if (src === fb) { fb = ''; img.setAttribute('data-fb', '1'); }
      img.hidden = false;
      img.src = src;
    } else {
      img.removeAttribute('src');
      img.hidden = true;
      if (wrap) wrap.classList.add('is-placeholder');
    }
  }

  function albumDialogStatsHtml(a) {
    return '<div class="album-sheet__stat"><b>' + a.selected + '</b><small>ảnh khách chọn</small></div>' +
      '<div class="album-sheet__stat"><b>' + a.total + '</b><small>tổng số ảnh</small></div>' +
      '<div class="album-sheet__stat"><b>' + a.comments + '</b><small>ghi chú</small></div>';
  }

  function renderAlbumDialogHeader(a) {
    if (!a) return;
    if (els.albumDialogTitle) els.albumDialogTitle.textContent = a.name;
    if (els.albumDialogStatus) {
      els.albumDialogStatus.textContent = albumProgressText(a);
      els.albumDialogStatus.className = 'album-status' + albumProgressClass(a);
    }
    if (els.albumDialogStats) els.albumDialogStats.innerHTML = albumDialogStatsHtml(a);
    if (els.albumDialogBar) els.albumDialogBar.style.width = a.pct + '%';
    if (els.albumClientLink) els.albumClientLink.value = a.clientUrl;
    if (els.albumOpenClient) els.albumOpenClient.href = a.clientUrl;
    if (els.albumOpenDrive) els.albumOpenDrive.href = a.driveUrl;
    if (els.albumDialogInitial) els.albumDialogInitial.textContent = (a.name || 'A').charAt(0).toUpperCase();
    setImgWithFallback(els.albumDialogCover, a.cover, a.thumbApi);
  }

  function albumDetailErrorText(key) {
    if (key === 'nocreds') return 'Chưa kết nối tài khoản CRM.';
    if (key === 'auth') return 'Phiên đăng nhập CRM không hợp lệ hoặc đã hết hạn. Hãy đăng nhập lại tại chonanhnhanh.vn rồi thử lại.';
    if (key === 'network') {
      return isOffline() ? 'Bạn đang ngoại tuyến. Kiểm tra mạng rồi thử lại.' : 'Không kết nối được máy chủ CRM. Kiểm tra mạng rồi thử lại.';
    }
    return 'Máy chủ CRM đang gặp sự cố. Thử lại sau ít phút.';
  }

  function albumPhotosHtml() {
    if (albumDetail.photosLoading) {
      return '<div class="album-state">Đang tải ảnh khách đã chọn…</div>';
    }
    if (albumDetail.photosError) {
      return '<div class="album-state"><strong>Không tải được ảnh đã chọn</strong>' +
        '<span>' + escHtml(albumDetailErrorText(albumDetail.photosError)) + '</span>' +
        '<button class="btn btn--soft btn--sm" type="button" data-action="retry-album-photos">Thử lại</button></div>';
    }
    if (!albumDetail.photos.length) {
      return '<div class="album-state"><strong>Khách chưa chọn ảnh nào</strong>' +
        '<span>Khi khách chọn ảnh trên trang album, ảnh sẽ hiện ở đây.</span></div>';
    }
    var html = '';
    for (var i = 0; i < albumDetail.photos.length; i++) {
      var p = albumDetail.photos[i];
      html += '<button class="photo-thumb" type="button" data-action="open-photo" data-index="' + i + '" aria-label="Xem ảnh ' + escHtml(p.name) + '">' +
        '<span class="photo-thumb__ph">' + escHtml(p.name) + '</span>' +
        '<img src="' + escHtml(photoUrl(p.id, 'thumb')) + '" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" data-fallback="' + escHtml(photoFallbackUrl(p.id, 'thumb')) + '">' +
        '</button>';
    }
    return html;
  }

  function albumNotesHtml() {
    if (albumDetail.notesLoading) {
      return '<li class="album-state">Đang tải ghi chú…</li>';
    }
    if (albumDetail.notesError) {
      return '<li class="album-state"><strong>Không tải được ghi chú</strong>' +
        '<span>' + escHtml(albumDetailErrorText(albumDetail.notesError)) + '</span>' +
        '<button class="btn btn--soft btn--sm" type="button" data-action="retry-album-notes">Thử lại</button></li>';
    }
    if (!albumDetail.notes.length) {
      return '<li class="album-state"><strong>Chưa có ghi chú</strong>' +
        '<span>Khách chưa ghi chú chỉnh sửa nào cho album này.</span></li>';
    }
    var html = '';
    for (var i = 0; i < albumDetail.notes.length; i++) {
      var p = albumDetail.notes[i];
      html += '<li class="note-item">' +
        '<button class="note-item__thumb" type="button" data-action="open-note-photo" data-index="' + i + '" aria-label="Xem ảnh ' + escHtml(p.name) + '">' +
          '<img src="' + escHtml(photoUrl(p.id, 'thumb')) + '" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" data-fallback="' + escHtml(photoFallbackUrl(p.id, 'thumb')) + '">' +
        '</button>' +
        '<div class="note-item__body">' +
          '<span class="note-item__name">' + escHtml(p.name) + '</span>' +
          '<p class="note-item__text">' + escHtml(p.note) + '</p>' +
        '</div>' +
      '</li>';
    }
    return html;
  }

  function renderAlbumDetailBody() {
    var a = findAlbum(albumDetail.id);
    if (!a) return;
    var photosTab = albumDetail.tab !== 'notes';
    if (els.albumTabPhotos) {
      var pc = albumDetail.photosLoaded ? albumDetail.photos.length : a.selected;
      els.albumTabPhotos.innerHTML = 'Ảnh đã chọn<span class="album-tab__count">' + pc + '</span>';
      els.albumTabPhotos.classList.toggle('is-active', photosTab);
      els.albumTabPhotos.setAttribute('aria-selected', photosTab ? 'true' : 'false');
    }
    if (els.albumTabNotes) {
      var nc = albumDetail.notesLoaded ? albumDetail.notes.length : a.comments;
      els.albumTabNotes.innerHTML = 'Ghi chú<span class="album-tab__count">' + nc + '</span>';
      els.albumTabNotes.classList.toggle('is-active', !photosTab);
      els.albumTabNotes.setAttribute('aria-selected', photosTab ? 'false' : 'true');
    }
    if (els.albumPhotos) {
      els.albumPhotos.hidden = !photosTab;
      els.albumPhotos.innerHTML = photosTab ? albumPhotosHtml() : '';
    }
    if (els.albumNotes) {
      els.albumNotes.hidden = photosTab;
      els.albumNotes.innerHTML = photosTab ? '' : albumNotesHtml();
    }
  }

  function loadAlbumPhotos(a, token) {
    albumDetail.photosLoading = true;
    albumDetail.photosError = '';
    renderAlbumDetailBody();
    var creds = getAlbumCreds();
    if (!creds.ok) {
      albumDetail.photosLoading = false;
      albumDetail.photosLoaded = true;
      albumDetail.photosError = 'nocreds';
      if (token === albumDetail.token) renderAlbumDetailBody();
      return;
    }
    var url = ALBUM_SELECTED_API + '?folderId=' + encodeURIComponent(a.id) +
      '&adminEmail=' + encodeURIComponent(creds.email) + '&sessionToken=' + encodeURIComponent(creds.token || '');
    albumFetchJson(url, null, CRM_TIMEOUT_MS).then(function (data) {
      if (token !== albumDetail.token) return;
      albumDetail.photos = extractAlbumPhotos(data);
      albumDetail.photosLoaded = true;
      albumDetail.photosLoading = false;
      albumDetail.photosError = '';
      renderAlbumDetailBody();
    }, function (err) {
      if (token !== albumDetail.token) return;
      albumDetail.photosLoaded = true;
      albumDetail.photosLoading = false;
      albumDetail.photosError = albumErrKey(err);
      renderAlbumDetailBody();
    });
  }

  function loadAlbumNotes(a, token) {
    albumDetail.notesLoading = true;
    albumDetail.notesError = '';
    renderAlbumDetailBody();
    var creds = getAlbumCreds();
    if (!creds.ok) {
      albumDetail.notesLoading = false;
      albumDetail.notesLoaded = true;
      albumDetail.notesError = 'nocreds';
      if (token === albumDetail.token) renderAlbumDetailBody();
      return;
    }
    var url = ALBUM_NOTES_API + '?folderId=' + encodeURIComponent(a.id) +
      '&adminEmail=' + encodeURIComponent(creds.email) + '&sessionToken=' + encodeURIComponent(creds.token || '');
    albumFetchJson(url, null, CRM_TIMEOUT_MS).then(function (data) {
      if (token !== albumDetail.token) return;
      var list = extractAlbumPhotos(data);
      var notes = [];
      for (var i = 0; i < list.length; i++) {
        if (list[i].note) notes.push(list[i]);
      }
      albumDetail.notes = notes;
      albumDetail.notesLoaded = true;
      albumDetail.notesLoading = false;
      albumDetail.notesError = '';
      renderAlbumDetailBody();
    }, function (err) {
      if (token !== albumDetail.token) return;
      albumDetail.notesLoaded = true;
      albumDetail.notesLoading = false;
      albumDetail.notesError = albumErrKey(err);
      renderAlbumDetailBody();
    });
  }

  function openAlbumDetail(id) {
    var a = findAlbum(id);
    if (!a || !els.albumDialog) return;
    markAlbumSeen(a);
    albumDetail.id = id;
    albumDetail.token++;
    albumDetail.tab = 'photos';
    albumDetail.photos = [];
    albumDetail.notes = [];
    albumDetail.photosLoaded = false;
    albumDetail.notesLoaded = false;
    albumDetail.photosLoading = false;
    albumDetail.notesLoading = false;
    albumDetail.photosError = '';
    albumDetail.notesError = '';
    albumDetail.lightbox = [];
    albumDetail.lightboxIndex = 0;
    renderAlbumDialogHeader(a);
    renderAlbumDetailBody();
    openDialog(els.albumDialog);
    var token = albumDetail.token;
    loadAlbumPhotos(a, token);
    loadAlbumNotes(a, token);
  }

  function resetAlbumDialog() {
    albumDetail.token++;
    albumDetail.id = '';
    albumDetail.photos = [];
    albumDetail.notes = [];
    albumDetail.photosLoaded = false;
    albumDetail.notesLoaded = false;
    albumDetail.photosLoading = false;
    albumDetail.notesLoading = false;
    albumDetail.lightbox = [];
    closeDialog(els.photoDialog);
    renderAlbums();
  }

  function closeAlbumDetail() {
    closeDialog(els.albumDialog);
    resetAlbumDialog();
  }

  function setAlbumDetailTab(tab) {
    albumDetail.tab = tab === 'notes' ? 'notes' : 'photos';
    renderAlbumDetailBody();
  }

  function copyAlbumClientLink(a) {
    if (!a) return;
    if (!a.clientUrl) {
      showToast('Album này chưa có link khách.');
      return;
    }
    copyText(a.clientUrl, 'Đã sao chép link album gửi khách.');
  }

  function copyAlbumFileNames() {
    var a = findAlbum(albumDetail.id);
    if (!a) return;
    var creds = getAlbumCreds();
    if (!creds.ok) {
      showToast('Chưa kết nối tài khoản CRM.');
      return;
    }
    var btn = els.albumCopyNames;
    var oldLabel = btn ? btn.textContent : '';
    if (btn) { btn.disabled = true; btn.textContent = 'Đang lấy tên file…'; }
    albumFetchJson(ALBUM_EXPORT_API, {
      method: 'POST',
      body: { folderId: a.id, adminEmail: creds.email, sessionToken: creds.token || '' }
    }, CRM_TIMEOUT_MS).then(function (data) {
      if (btn) { btn.disabled = false; btn.textContent = oldLabel; }
      var result = Array.isArray(data) ? data[0] : data;
      var names = result && typeof result.fileNamesForCopy === 'string' ? result.fileNamesForCopy : '';
      if (!names) {
        showToast('Khách chưa chọn ảnh nào để xuất tên file.');
        return;
      }
      var text = names.split(',').map(function (n) { return n.trim(); }).filter(Boolean).join('\n');
      copyText(text, 'Đã sao chép ' + text.split('\n').length + ' tên file đã chọn.');
    }, function (err) {
      if (btn) { btn.disabled = false; btn.textContent = oldLabel; }
      showToast(albumDetailErrorText(albumErrKey(err)));
    });
  }

  function deleteCurrentAlbum() {
    var a = findAlbum(albumDetail.id);
    if (!a) return;
    var creds = getAlbumCreds();
    if (!creds.ok) {
      showToast('Chưa kết nối tài khoản CRM.');
      return;
    }
    var ok = window.confirm('Xóa album "' + a.name + '"?\n\nAlbum sẽ bị xóa khỏi CRM và không thể khôi phục.');
    if (!ok) return;
    var btn = els.albumDelete;
    var oldLabel = btn ? btn.textContent : '';
    if (btn) { btn.disabled = true; btn.textContent = 'Đang xóa…'; }
    albumFetchJson(ALBUM_DELETE_API, {
      method: 'POST',
      body: { folderId: a.id, adminEmail: creds.email, sessionToken: creds.token || '' }
    }, ALBUM_DELETE_TIMEOUT_MS).then(function (data) {
      if (btn) { btn.disabled = false; btn.textContent = oldLabel; }
      if (!data || data.success !== true) {
        showToast('Xóa album thất bại' + (data && data.message ? ': ' + data.message : '.'));
        return;
      }
      albums.items = albums.items.filter(function (x) { return x.id !== a.id; });
      albums.loadedAt = Date.now();
      saveAlbumCache();
      closeAlbumDetail();
      updateAlbumsUI();
      showToast('Đã xóa album "' + a.name + '".');
    }, function (err) {
      if (btn) { btn.disabled = false; btn.textContent = oldLabel; }
      showToast(albumDetailErrorText(albumErrKey(err)));
    });
  }

  /* --- Xem ảnh lớn --- */

  function renderLightbox() {
    var list = albumDetail.lightbox;
    var i = albumDetail.lightboxIndex;
    var p = list[i];
    if (!p) return;
    if (els.photoDialogName) els.photoDialogName.textContent = p.name || ('Ảnh ' + (i + 1));
    if (els.photoDialogCount) els.photoDialogCount.textContent = (i + 1) + ' / ' + list.length;
    if (els.photoPrev) els.photoPrev.disabled = list.length < 2;
    if (els.photoNext) els.photoNext.disabled = list.length < 2;
    if (els.photoDialogImg) els.photoDialogImg.alt = p.name || ('Ảnh ' + (i + 1));
    setImgWithFallback(els.photoDialogImg, photoUrl(p.id, 'large'), photoFallbackUrl(p.id, 'large'));
  }

  function openLightbox(list, index) {
    if (!list || !list.length) return;
    albumDetail.lightbox = list;
    albumDetail.lightboxIndex = Math.max(0, Math.min(list.length - 1, Number(index) || 0));
    renderLightbox();
    openDialog(els.photoDialog);
  }

  function lightboxStep(delta) {
    var list = albumDetail.lightbox;
    if (!list || list.length < 2) return;
    albumDetail.lightboxIndex = (albumDetail.lightboxIndex + delta + list.length) % list.length;
    renderLightbox();
  }

  /* ------------------------------ Thêm lịch hẹn (POST /api/save-contract) ------------------------------ */

  var EVENT_SAVE_API = '/api/save-contract';
  var EVENT_UPDATE_API = '/api/update-contract';
  var EVENT_DELETE_API = '/api/delete-contract';
  var EVENT_SETTLE_API = '/api/settle-contract';
  var submittingEvent = false;
  var editingEventId = '';

  function formatMoneyVn(n) {
    var v = Math.round(Number(n) || 0);
    try { return v.toLocaleString('vi-VN'); } catch (e) { return String(v); }
  }

  // Giống autoCalculate của CRM: Chưa cọc / Đã cọc / Đã tất toán
  function eventPaymentInfo(total, deposit, extra) {
    var grand = (Number(total) || 0) + (Number(extra) || 0);
    var dep = Number(deposit) || 0;
    var remaining = grand - dep;
    if (dep <= 0) return { status: 'Chưa cọc', remaining: remaining, grand: grand, cls: '' };
    if (remaining <= 0) return { status: 'Đã tất toán', remaining: 0, grand: grand, cls: 'is-paid' };
    return { status: 'Đã cọc', remaining: remaining, grand: grand, cls: 'is-deposit' };
  }

  function updateEventMoneyPreview() {
    if (!els.evMoneyPreview) return;
    var info = eventPaymentInfo(els.evTotal ? els.evTotal.value : 0, els.evDeposit ? els.evDeposit.value : 0, els.evExtra ? els.evExtra.value : 0);
    var html = 'Trạng thái: <b class="' + info.cls + '">' + escHtml(info.status) + '</b>';
    if (info.grand > 0) html += ' · Còn lại ' + escHtml(formatMoneyVn(Math.max(0, info.remaining))) + ' ₫';
    els.evMoneyPreview.innerHTML = html;
  }

  function updateEventLunarHint() {
    if (!els.evDate || !els.evLunarHint) return;
    var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(cleanStr(els.evDate.value));
    if (!m) {
      els.evLunarHint.textContent = 'Chọn ngày dương lịch — âm lịch tương ứng sẽ hiện ở đây.';
      return;
    }
    var y = Number(m[1]), mo = Number(m[2]), d = Number(m[3]);
    try {
      var lu = L.convertSolar2Lunar(d, mo, y);
      var info = L.getDayInfo(d, mo, y);
      els.evLunarHint.textContent = 'Âm lịch: ngày ' + lu[0] + ' tháng ' + lu[1] + (lu[3] ? ' (nhuận)' : '') +
        ' · ' + info.lunar.dayCanChi + ', tháng ' + info.lunar.monthCanChi + ', ' + info.lunar.yearName + '.';
    } catch (e) {
      els.evLunarHint.textContent = '';
    }
  }

  function buildEventDatalists() {
    if (els.evPkgList) {
      var pkgs = [], seen = {};
      for (var i = 0; i < crm.items.length; i++) {
        var p = cleanStr(crm.items[i].pkg);
        if (p && !seen[p.toLowerCase()]) { seen[p.toLowerCase()] = 1; pkgs.push(p); }
      }
      pkgs.sort();
      var html = '';
      for (var j = 0; j < pkgs.length; j++) html += '<option value="' + escHtml(pkgs[j]) + '"></option>';
      els.evPkgList.innerHTML = html;
    }
    if (els.evLocList) {
      var locs = [], seenL = {};
      for (var k = 0; k < crm.items.length; k++) {
        var loc = cleanStr(crm.items[k].location);
        if (loc && !seenL[loc.toLowerCase()]) { seenL[loc.toLowerCase()] = 1; locs.push(loc); }
      }
      locs.sort();
      var html2 = '';
      for (var n = 0; n < locs.length; n++) html2 += '<option value="' + escHtml(locs[n]) + '"></option>';
      els.evLocList.innerHTML = html2;
    }
  }

  function setEventFormError(msg) {
    if (!els.eventFormError) return;
    if (msg) {
      els.eventFormError.textContent = msg;
      els.eventFormError.hidden = false;
    } else {
      els.eventFormError.textContent = '';
      els.eventFormError.hidden = true;
    }
  }

  function eventSubmitLabel() {
    return editingEventId ? 'Lưu thay đổi' : 'Lưu lịch hẹn';
  }

  function setEventDialogMode(id) {
    editingEventId = id || '';
    if (els.eventDialogTitle) els.eventDialogTitle.textContent = editingEventId ? 'Sửa lịch hẹn' : 'Thêm lịch hẹn';
    if (els.eventSubmit && !submittingEvent) els.eventSubmit.textContent = eventSubmitLabel();
  }

  function setEventSubmitting(on) {
    submittingEvent = !!on;
    if (els.eventSubmit) {
      els.eventSubmit.disabled = !!on;
      els.eventSubmit.textContent = on ? 'Đang lưu…' : eventSubmitLabel();
    }
    if (els.eventCancel) els.eventCancel.disabled = !!on;
  }

  function resetEventForm() {
    if (els.eventForm) {
      try { els.eventForm.reset(); } catch (e) { /* bỏ qua */ }
    }
    if (els.evDate) {
      var key = /^\d{4}-\d{2}-\d{2}$/.test(state.selectedKey) ? state.selectedKey : state.todayKey;
      var defTime = '08:00';
      if (key && key === state.todayKey) {
        var t = nowVN();
        defTime = pad2(Math.min(21, t.hour + 1)) + ':00';
      }
      els.evDate.value = key ? key + 'T' + defTime : '';
    }
    setEventFormError('');
    setEventSubmitting(false);
    updateEventLunarHint();
    updateEventMoneyPreview();
  }

  function openEventDialog(id) {
    if (!els.eventDialog) return;
    buildEventDatalists();
    resetEventForm();
    var item = (typeof id === 'string' && id) ? findScheduleItem(id) : null;
    setEventDialogMode(item ? item.id : '');
    if (item) {
      if (els.evName) els.evName.value = item.name || '';
      if (els.evPhone) els.evPhone.value = item.phone || '';
      if (els.evPkg) els.evPkg.value = item.pkg || '';
      if (els.evLocation) els.evLocation.value = item.location || '';
      if (els.evDate) els.evDate.value = item.dateKey + 'T' + item.time;
      if (els.evTotal) els.evTotal.value = item.total > 0 ? String(item.total) : '';
      if (els.evDeposit) els.evDeposit.value = item.deposit > 0 ? String(item.deposit) : '';
      if (els.evExtra) els.evExtra.value = item.extra > 0 ? String(item.extra) : '';
      if (els.evNote) els.evNote.value = item.note || '';
      setEventFormError('');
      setEventSubmitting(false);
      updateEventLunarHint();
      updateEventMoneyPreview();
    }
    openDialog(els.eventDialog);
    window.setTimeout(function () {
      if (els.evName) { try { els.evName.focus(); } catch (e) { /* bỏ qua */ } }
    }, 60);
  }

  function closeEventDialog() {
    closeDialog(els.eventDialog);
    setEventSubmitting(false);
  }

  function deleteScheduleItem(id) {
    var it = findScheduleItem(id);
    if (!it) return;
    var creds = getCrmCreds();
    if (!creds.ok) { showToast('Chưa kết nối tài khoản CRM.'); return; }
    if (!window.confirm('Xoá lịch hẹn của "' + (it.name || 'khách') + '" lúc ' + it.time + ' ngày ' + keyToShort(it.dateKey) + '?\n\nLịch hẹn sẽ bị xoá khỏi CRM và không thể hoàn tác.')) return;
    albumFetchJson(EVENT_DELETE_API, {
      method: 'POST',
      body: { id: it.id, studio_slug: creds.slug || 'studio', admin_email: creds.email, sessionToken: creds.token || '' }
    }, CRM_TIMEOUT_MS).then(function (data) {
      if (data && typeof data === 'object' && !Array.isArray(data) && (data.success === false || (typeof data.error === 'string' && data.error))) {
        showToast('Xoá lịch hẹn thất bại' + (data.error ? ': ' + data.error : '.'));
        return;
      }
      crm.items = crm.items.filter(function (x) { return x.id !== it.id; });
      crm.byDay = indexByDay(crm.items);
      buildCalendar();
      updateScheduleUI();
      updateReminder();
      showToast('Đã xoá lịch hẹn của "' + (it.name || 'khách') + '".');
      syncSchedule(false);
    }, function (err) {
      showToast(albumCreateFailureText(err));
    });
  }

  function settleScheduleItem(id) {
    var it = findScheduleItem(id);
    if (!it) return;
    var creds = getCrmCreds();
    if (!creds.ok) { showToast('Chưa kết nối tài khoản CRM.'); return; }
    if (!window.confirm('Xác nhận tất toán lịch hẹn của "' + (it.name || 'khách') + '" (' + keyToShort(it.dateKey) + ' ' + it.time + ')?\n\nKhách đã thanh toán toàn bộ phần còn lại (tổng tiền + phụ phí).')) return;
    albumFetchJson(EVENT_SETTLE_API, {
      method: 'POST',
      body: { id: it.id, studio_slug: creds.slug || 'studio', admin_email: creds.email, sessionToken: creds.token || '' }
    }, CRM_TIMEOUT_MS).then(function (data) {
      if (data && typeof data === 'object' && !Array.isArray(data) && (data.success === false || (typeof data.error === 'string' && data.error))) {
        showToast('Tất toán thất bại' + (data.error ? ': ' + data.error : '.'));
        return;
      }
      var updated = normalizeContract({
        id: it.id, customer_name: it.name, customer_phone: it.phone, service_package: it.pkg,
        event_date: it.dateKey + 'T' + it.time, event_location: it.location,
        payment_status: 'Đã tất toán', note: it.note,
        total_amount: it.total, deposit_amount: (it.total || 0) + (it.extra || 0), extra_fee: it.extra
      });
      if (updated) {
        for (var k = 0; k < crm.items.length; k++) {
          if (crm.items[k].id === it.id) { crm.items[k] = updated; break; }
        }
        crm.byDay = indexByDay(crm.items);
      }
      buildCalendar();
      updateScheduleUI();
      updateReminder();
      showToast('Đã tất toán lịch hẹn của "' + (it.name || 'khách') + '".');
      syncSchedule(false);
    }, function (err) {
      showToast(albumCreateFailureText(err));
    });
  }

  function submitEvent(e) {
    if (e && e.preventDefault) e.preventDefault();
    if (submittingEvent) return;
    var creds = getCrmCreds();
    if (!creds.ok) {
      setEventFormError('Chưa kết nối tài khoản CRM. Hãy đăng nhập tại chonanhnhanh.vn trên cùng trình duyệt.');
      return;
    }
    var name = cleanStr(els.evName ? els.evName.value : '');
    var dateVal = cleanStr(els.evDate ? els.evDate.value : '');
    var dm = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/.exec(dateVal);
    if (!name) {
      setEventFormError('Vui lòng nhập tên khách hàng.');
      if (els.evName) { try { els.evName.focus(); } catch (err1) { /* bỏ qua */ } }
      return;
    }
    if (!dm) {
      setEventFormError('Vui lòng chọn ngày và giờ sự kiện.');
      if (els.evDate) { try { els.evDate.focus(); } catch (err2) { /* bỏ qua */ } }
      return;
    }
    var y = Number(dm[1]), mo = Number(dm[2]), d = Number(dm[3]);
    var eventDate = dm[1] + '-' + dm[2] + '-' + dm[3] + 'T' + dm[4] + ':' + dm[5];
    var lunarStr = '';
    try {
      var lu = L.convertSolar2Lunar(d, mo, y);
      lunarStr = lu[0] + '/' + lu[1] + (lu[3] ? 'n' : '') + '/' + lu[2];
    } catch (err3) { lunarStr = ''; }
    var total = Number(els.evTotal ? els.evTotal.value : 0) || 0;
    var deposit = Number(els.evDeposit ? els.evDeposit.value : 0) || 0;
    var extra = Number(els.evExtra ? els.evExtra.value : 0) || 0;
    if (total < 0 || deposit < 0 || extra < 0) {
      setEventFormError('Số tiền không được âm.');
      return;
    }
    var pay = eventPaymentInfo(total, deposit, extra);
    var editing = editingEventId ? findScheduleItem(editingEventId) : null;
    if (editingEventId && !editing) {
      setEventFormError('Không tìm thấy lịch hẹn cần sửa (có thể đã bị xoá). Hãy đóng rồi đồng bộ lại.');
      return;
    }
    var phone = cleanStr(els.evPhone ? els.evPhone.value : '');
    var pkg = cleanStr(els.evPkg ? els.evPkg.value : '');
    var location = cleanStr(els.evLocation ? els.evLocation.value : '');
    var note = cleanStr(els.evNote ? els.evNote.value : '');
    var body;
    var apiUrl;
    if (editing) {
      apiUrl = EVENT_UPDATE_API;
      body = {
        id: editing.id,
        studio_slug: creds.slug || 'studio',
        admin_email: creds.email,
        sessionToken: creds.token || '',
        customer_name: name,
        customer_phone: phone,
        customer_email: '',
        service_package: pkg,
        event_date: eventDate,
        lunar_date: lunarStr,
        event_location: location,
        total_amount: String(total),
        deposit_amount: String(deposit),
        extra_fee: String(extra),
        payment_status: pay.status,
        note: note
      };
    } else {
      apiUrl = EVENT_SAVE_API;
      body = {
        studio_email: creds.email,
        studio_slug: creds.slug || 'studio',
        sessionToken: creds.token || '',
        customer_name: name,
        customer_phone: phone,
        customer_email: '',
        service_package: pkg,
        event_date: eventDate,
        lunar_date: lunarStr,
        event_location: location,
        total_amount: String(total),
        deposit_amount: String(deposit),
        extra_fee: String(extra),
        payment_status: pay.status,
        note: note,
        sync_calendar: false
      };
    }

    setEventFormError('');
    setEventSubmitting(true);
    albumFetchJson(apiUrl, { method: 'POST', body: body }, CRM_TIMEOUT_MS).then(function (data) {
      setEventSubmitting(false);
      if (data && typeof data === 'object' && !Array.isArray(data)) {
        if (data.success === false || (typeof data.error === 'string' && data.error)) {
          setEventFormError(data.error || data.message || 'Máy chủ CRM từ chối lưu lịch hẹn.');
          return;
        }
        if (data.status === 'token_expired' || data.error === 'invalid_grant') {
          setEventFormError('Chưa đồng bộ được Google Calendar. Kiểm tra kết nối Google trong CRM rồi thử lại.');
          return;
        }
      }
      // Hiển thị ngay thay đổi (đồng bộ lại từ máy chủ sẽ thay thế bằng dữ liệu chính thức)
      var optimistic = normalizeContract({
        id: editing ? editing.id : ('local-' + Date.now()), customer_name: name, customer_phone: phone,
        service_package: pkg, event_date: eventDate, event_location: location,
        payment_status: pay.status, note: note,
        total_amount: total, deposit_amount: deposit, extra_fee: extra
      });
      if (optimistic) {
        if (editing) {
          for (var k = 0; k < crm.items.length; k++) {
            if (crm.items[k].id === editing.id) { crm.items[k] = optimistic; break; }
          }
        } else {
          crm.items.push(optimistic);
        }
        crm.items.sort(compareScheduleItems);
        crm.byDay = indexByDay(crm.items);
        crm.loadedAt = crm.loadedAt || Date.now();
        if (crm.status === 'nocreds') crm.status = 'ready';
        buildCalendar();
      }
      closeEventDialog();
      var when = shortDate(d, mo, y) + ' ' + dm[4] + ':' + dm[5];
      showToast((editing ? 'Đã cập nhật lịch hẹn cho ' : 'Đã thêm lịch hẹn cho ') + name + ' · ' + when + '.');
      syncSchedule(false);
      selectDate(dateKey(y, mo, d));
      updateReminder();
    }, function (err) {
      setEventSubmitting(false);
      setEventFormError(albumCreateFailureText(err));
    });
  }

  /* ------------------------------ Tạo album mới (POST /api/create-album-auto) ------------------------------ */

  var ALBUM_CREATE_API = '/api/create-album-auto';
  var ALBUM_CREATE_TIMEOUT_MS = 20000;
  var submittingAlbum = false;
  var lastCreatedAlbum = null;

  function parseDriveFolderId(link) {
    var s = cleanStr(link);
    if (!s) return '';
    var m = s.match(/folders\/([^/?#\s]+)/) || s.match(/[?&]id=([^&#\s]+)/);
    if (m) return m[1];
    if (/^[A-Za-z0-9_-]{15,}$/.test(s)) return s;
    return '';
  }

  function albumCreateFailureText(err) {
    var key = albumErrKey(err);
    if (key === 'auth') return 'Phiên đăng nhập CRM không hợp lệ hoặc đã hết hạn. Hãy đăng nhập lại tại chonanhnhanh.vn rồi thử lại.';
    if (key === 'network') {
      return isOffline() ? 'Bạn đang ngoại tuyến. Kiểm tra mạng rồi thử lại.' : 'Không kết nối được máy chủ CRM. Kiểm tra mạng rồi thử lại.';
    }
    return 'Máy chủ CRM đang gặp sự cố' + (err && err.type === 'http' && err.status ? ' (HTTP ' + err.status + ')' : '') + '. Thử lại sau ít phút.';
  }

  function setAlbumCreateError(msg) {
    if (!els.albumCreateError) return;
    if (msg) {
      els.albumCreateError.textContent = msg;
      els.albumCreateError.hidden = false;
    } else {
      els.albumCreateError.textContent = '';
      els.albumCreateError.hidden = true;
    }
  }

  function setAlbumCreating(on) {
    submittingAlbum = !!on;
    if (els.albumCreateSubmit) {
      els.albumCreateSubmit.disabled = !!on;
      els.albumCreateSubmit.textContent = on ? 'Đang tạo…' : 'Tạo album';
    }
    if (els.albumCreateCancel) els.albumCreateCancel.disabled = !!on;
    if (els.albumCreateClose) els.albumCreateClose.disabled = !!on;
  }

  function showAlbumCreateFields() {
    if (els.albumCreateFields) els.albumCreateFields.hidden = false;
    if (els.albumCreateFoot) els.albumCreateFoot.hidden = false;
    if (els.albumCreateDoneFoot) els.albumCreateDoneFoot.hidden = true;
    if (els.albumCreateResult) els.albumCreateResult.hidden = true;
  }

  function resetAlbumCreateForm() {
    if (els.albumCreateForm) {
      try { els.albumCreateForm.reset(); } catch (e) { /* bỏ qua */ }
    }
    if (els.alDownload) els.alDownload.checked = true;
    if (els.alComment) els.alComment.checked = false;
    lastCreatedAlbum = null;
    setAlbumCreateError('');
    setAlbumCreating(false);
    showAlbumCreateFields();
  }

  function openAlbumCreateDialog() {
    if (!els.albumCreateDialog) return;
    resetAlbumCreateForm();
    openDialog(els.albumCreateDialog);
    window.setTimeout(function () {
      if (els.alName) { try { els.alName.focus(); } catch (e) { /* bỏ qua */ } }
    }, 60);
  }

  function closeAlbumCreateDialog() {
    closeDialog(els.albumCreateDialog);
    setAlbumCreating(false);
  }

  function showAlbumCreateResult(name, link, password) {
    lastCreatedAlbum = { name: name, link: link, password: password || '' };
    if (els.albumCreateFields) els.albumCreateFields.hidden = true;
    if (els.albumCreateFoot) els.albumCreateFoot.hidden = true;
    if (els.albumCreateResult) els.albumCreateResult.hidden = false;
    if (els.albumCreateDoneFoot) els.albumCreateDoneFoot.hidden = false;
    if (els.albumResultName) els.albumResultName.textContent = name || 'Album';
    if (els.albumResultLink) els.albumResultLink.textContent = link || '';
    if (els.albumResultPass) {
      els.albumResultPass.hidden = !password;
      if (els.albumResultPassVal) els.albumResultPassVal.textContent = password || '';
    }
    if (els.albumResultOpen) {
      if (link) els.albumResultOpen.href = link;
      else els.albumResultOpen.setAttribute('href', '#');
    }
  }

  // Tải lại danh sách album từ máy chủ (dùng sau khi tạo album để xác nhận)
  function refreshAlbumsFromServer() {
    var creds = getAlbumCreds();
    if (!creds.ok) return Promise.reject({ type: 'http', status: 401 });
    var url = ALBUM_LIST_API + '?adminEmail=' + encodeURIComponent(creds.email) +
      '&sessionToken=' + encodeURIComponent(creds.token || '');
    return albumFetchJson(url, null, CRM_TIMEOUT_MS).then(function (data) {
      var items = normalizeAlbumList(data, creds);
      albums.items = items;
      albums.owner = creds.email;
      albums.loadedAt = Date.now();
      albums.source = 'api';
      albums.status = 'ready';
      albums.error = '';
      albums.errorDetail = '';
      albums.loading = false;
      albums.lastAttemptAt = Date.now();
      saveAlbumCache();
      updateAlbumsUI();
      return items;
    });
  }

  function warmupAlbumCache(studioSlug, albumSlug) {
    try {
      albumFetchJson('/api/warmup-cache', { method: 'POST', body: { studioSlug: studioSlug, albumSlug: albumSlug } }, 8000)
        .then(function () { /* bỏ qua */ }, function () { /* bỏ qua */ });
    } catch (e) { /* bỏ qua */ }
  }

  function submitAlbumCreate(e) {
    if (e && e.preventDefault) e.preventDefault();
    if (submittingAlbum) return;
    var creds = getAlbumCreds();
    if (!creds.ok) {
      setAlbumCreateError('Chưa kết nối tài khoản CRM. Hãy đăng nhập tại chonanhnhanh.vn trên cùng trình duyệt.');
      return;
    }
    var name = cleanStr(els.alName ? els.alName.value : '');
    var drive = cleanStr(els.alDrive ? els.alDrive.value : '');
    if (!name) {
      setAlbumCreateError('Vui lòng nhập tên album.');
      if (els.alName) { try { els.alName.focus(); } catch (err1) { /* bỏ qua */ } }
      return;
    }
    var folderId = parseDriveFolderId(drive);
    if (!folderId || (/drive\.google\.com/i.test(drive) && !/folders\/|[?&]id=/i.test(drive))) {
      setAlbumCreateError('Link thư mục Google Drive không hợp lệ. Dán link dạng https://drive.google.com/drive/folders/… (thư mục để chế độ Công khai).');
      if (els.alDrive) { try { els.alDrive.focus(); } catch (err2) { /* bỏ qua */ } }
      return;
    }
    var password = cleanStr(els.alPass ? els.alPass.value : '');
    var limitRaw = parseInt(cleanStr(els.alLimit ? els.alLimit.value : ''), 10);
    var limitVal = isFinite(limitRaw) && limitRaw > 0 ? Math.floor(limitRaw) : 0;
    var studioSlug = albumSlugify(creds.slug) || 'studio';
    var albumSlug = albumSlugify(name) || 'album';
    var settings = {
      download: !!(els.alDownload && els.alDownload.checked),
      comment: !!(els.alComment && els.alComment.checked),
      limitPhotos: limitVal > 0,
      limitPhotosValue: limitVal,
      password: password,
      album_password: password,
      watermarkEnabled: false,
      watermarkLogo: ''
    };
    var body = {
      adminEmail: creds.email,
      sessionToken: creds.token || '',
      studioSlug: studioSlug,
      albumSlug: albumSlug,
      folderName: name,
      password: password,
      album_password: password,
      settings: settings
    };
    var clientLink = CRM_ORIGIN + '/' + studioSlug + '/' + albumSlug;
    var beforeIds = {};
    for (var i = 0; i < albums.items.length; i++) beforeIds[albums.items[i].id] = true;

    setAlbumCreateError('');
    setAlbumCreating(true);
    var url = ALBUM_CREATE_API + '?folderId=' + encodeURIComponent(folderId);
    albumFetchJson(url, { method: 'POST', body: body }, ALBUM_CREATE_TIMEOUT_MS).then(function (data) {
      // Máy chủ có thể trả JSON (kèm thành công/lỗi) hoặc để trống — luôn tải lại danh sách để xác nhận
      if (data && typeof data === 'object' && !Array.isArray(data)) {
        if (data.success === false || (typeof data.error === 'string' && data.error)) {
          setAlbumCreating(false);
          setAlbumCreateError(data.error || data.message || 'Máy chủ CRM từ chối tạo album.');
          return null;
        }
      }
      var d = (data && typeof data === 'object' && !Array.isArray(data)) ? data : {};
      var explicitOk = d.success === true || d.status === 'success' ||
        !!(d.album && typeof d.album === 'object') ||
        typeof d.clientLink === 'string' || typeof d.link === 'string';
      var link = cleanStr(d.clientLink || d.link || (d.album && (d.album.clientLink || d.album.link))) || clientLink;
      var resName = cleanStr(d.folderName || (d.album && (d.album.folderName || d.album.name))) || name;

      function finishOk(finalName, finalLink) {
        setAlbumCreating(false);
        showAlbumCreateResult(finalName, finalLink, password);
        showToast('Đã tạo album "' + finalName + '".');
        warmupAlbumCache(studioSlug, albumSlug);
        return true;
      }

      return refreshAlbumsFromServer().then(function (items) {
        var found = null;
        for (var j = 0; j < items.length; j++) {
          var it = items[j];
          if (beforeIds[it.id]) continue;
          if (it.id === folderId || it.name === resName || it.name === name) { found = it; break; }
        }
        if (found) {
          return finishOk(found.name, found.clientUrl || link);
        }
        if (explicitOk) {
          return finishOk(resName, link);
        }
        setAlbumCreating(false);
        setAlbumCreateError('Máy chủ chưa xác nhận tạo album (có thể do thiếu quyền, thư mục Drive chưa công khai hoặc trùng tên). Kiểm tra lại danh sách album hoặc thử lại.');
        return null;
      }, function () {
        setAlbumCreating(false);
        if (explicitOk) {
          return finishOk(resName, link);
        }
        setAlbumCreateError('Chưa xác nhận được kết quả tạo album. Kiểm tra lại danh sách album trước khi thử lại.');
        return null;
      });
    }, function (err) {
      if (err && err.type === 'parse') {
        // Máy chủ trả 200 nhưng nội dung không phải JSON: thử xác nhận lại qua danh sách album
        refreshAlbumsFromServer().then(function (items) {
          var found = null;
          for (var j = 0; j < items.length; j++) {
            if (beforeIds[items[j].id]) continue;
            if (items[j].id === folderId || items[j].name === name) { found = items[j]; break; }
          }
          setAlbumCreating(false);
          if (found) {
            showAlbumCreateResult(found.name, found.clientUrl || clientLink, password);
            showToast('Đã tạo album "' + found.name + '".');
            warmupAlbumCache(studioSlug, albumSlug);
          } else {
            setAlbumCreateError('Máy chủ chưa xác nhận tạo album (phản hồi không đúng định dạng). Kiểm tra lại danh sách album hoặc thử lại.');
          }
        }, function () {
          setAlbumCreating(false);
          setAlbumCreateError('Chưa xác nhận được kết quả tạo album. Kiểm tra lại danh sách album trước khi thử lại.');
        });
        return;
      }
      setAlbumCreating(false);
      setAlbumCreateError(albumCreateFailureText(err));
    });
  }

  /* ------------------------------ Nhắc hẹn sắp tới ------------------------------ */

  var REMIND_KEY = 'adtl-remind-v1';
  var lastReminderText = '';

  function relativeDayLabel(key) {
    if (!key) return '';
    if (key === state.todayKey) return 'hôm nay';
    if (state.todayKey) {
      var t = state.todayKey.split('-'), p = key.split('-');
      var tMs = Date.UTC(Number(t[0]), Number(t[1]) - 1, Number(t[2]));
      var pMs = Date.UTC(Number(p[0]), Number(p[1]) - 1, Number(p[2]));
      var diff = Math.round((pMs - tMs) / 86400000);
      if (diff === 0) return 'hôm nay';
      if (diff === 1) return 'ngày mai';
    }
    return keyToShort(key);
  }

  function minutesText(mins) {
    if (mins < 1) return 'sắp diễn ra';
    if (mins < 60) return 'còn ' + mins + ' phút';
    var h = Math.floor(mins / 60), m = mins % 60;
    return 'còn ' + h + ' giờ' + (m ? ' ' + m + ' phút' : '');
  }

  function nextUpcomingEvent() {
    var now = Date.now();
    var best = null;
    for (var i = 0; i < crm.items.length; i++) {
      var it = crm.items[i];
      var ms = eventStartDate(it).getTime();
      if (!isFinite(ms) || ms < now) continue;
      if (!best || ms < best.ms) best = { item: it, ms: ms };
    }
    return best;
  }

  function updateReminder() {
    if (!els.reminderBar || !els.reminderText) return;
    var nxt = nextUpcomingEvent();
    var text = '';
    var now = Date.now();
    if (nxt) {
      var mins = Math.round((nxt.ms - now) / 60000);
      if (nxt.ms - now <= 24 * 3600000) {
        text = 'Sắp tới · ' + nxt.item.time + ' ' + relativeDayLabel(nxt.item.dateKey) + ' – ' +
          (nxt.item.name || 'Khách hàng') + (nxt.item.pkg ? ' (' + nxt.item.pkg + ')' : '') + ' · ' + minutesText(mins);
      }
      if (mins <= 90) {
        var rk = nxt.item.id + '|' + nxt.item.dateKey + '|' + nxt.item.time;
        if (storeGet(REMIND_KEY) !== rk) {
          try { window.localStorage.setItem(REMIND_KEY, rk); } catch (e) { /* bỏ qua */ }
          showToast('Nhắc hẹn: ' + nxt.item.time + ' ' + relativeDayLabel(nxt.item.dateKey) + ' – ' +
            (nxt.item.name || 'Khách hàng') + ' (' + minutesText(mins) + ').');
        }
      }
    }
    if (text !== lastReminderText) {
      lastReminderText = text;
      if (text) els.reminderText.textContent = text;
    }
    els.reminderBar.hidden = !text;
  }

  function goToNextEvent() {
    var nxt = nextUpcomingEvent();
    if (!nxt) return;
    selectDate(nxt.item.dateKey);
    if (els.schedulePanel && els.schedulePanel.scrollIntoView) {
      try { els.schedulePanel.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) { /* bỏ qua */ }
    }
  }

  /* ------------------------------ Tìm lịch hẹn & sắp tới ------------------------------ */

  var agendaRange = 'upcoming';

  function addDaysKey(key, delta) {
    var p = key.split('-');
    var d = new Date(Date.UTC(Number(p[0]), Number(p[1]) - 1, Number(p[2]) + delta));
    return d.getUTCFullYear() + '-' + pad2(d.getUTCMonth() + 1) + '-' + pad2(d.getUTCDate());
  }

  function weekRangeKeys() {
    var p = state.todayKey.split('-');
    var jd = L.jdFromDate(Number(p[2]), Number(p[1]), Number(p[0]));
    var dow = L.weekdayFromJd(jd); // 0 = CN
    var offsetMon = (dow + 6) % 7;
    var start = addDaysKey(state.todayKey, -offsetMon);
    return { start: start, end: addDaysKey(start, 6) };
  }

  function normText(s) {
    var t = cleanStr(s).toLowerCase();
    if (typeof t.normalize === 'function') t = t.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    return t.replace(/[đĐ]/g, 'd');
  }

  function agendaItemMatches(it, rawQuery) {
    var q = normText(rawQuery).trim();
    if (!q) return true;
    var hay = normText([it.name, it.pkg, it.location, it.note, it.phone].join(' '));
    if (hay.indexOf(q) >= 0) return true;
    var qCompact = q.replace(/\s+/g, '');
    if (qCompact.length >= 2 && hay.replace(/\s+/g, '').indexOf(qCompact) >= 0) return true;
    if (/^\d{1,2}\/\d{1,2}(\/\d{2,4})?$/.test(q)) {
      var p = (it.dateKey || '').split('-');
      var dd = p[2], mm = p[1], yy = p[0];
      if (q === dd + '/' + mm || q === dd + '/' + mm + '/' + yy || q === dd + '/' + mm + '/' + yy.slice(2)) return true;
    }
    if (/^\d{4}-\d{2}-\d{2}$/.test(q) && it.dateKey === q) return true;
    return false;
  }

  function agendaFilterItems() {
    var q = els.agendaSearch ? els.agendaSearch.value : '';
    var today = state.todayKey || '';
    var start = '', end = '';
    if (agendaRange === 'today') { start = today; end = today; }
    else if (agendaRange === 'upcoming') { start = today; end = addDaysKey(today, 30); }
    else if (agendaRange === 'week') { var w = weekRangeKeys(); start = w.start; end = w.end; }
    var out = [];
    for (var i = 0; i < crm.items.length; i++) {
      var it = crm.items[i];
      if (start && (it.dateKey < start || it.dateKey > end)) continue;
      if (!agendaItemMatches(it, q)) continue;
      out.push(it);
    }
    return out;
  }

  function agendaItemHtml(it) {
    var meta = [];
    if (it.pkg) meta.push(escHtml(it.pkg));
    if (it.payment) meta.push(escHtml(it.payment));
    return '<li><button class="agenda-item" type="button" data-key="' + escHtml(it.dateKey) + '">' +
      '<span class="agenda-item__time">' + escHtml(it.time) + '</span>' +
      '<span class="agenda-item__body"><span class="agenda-item__name">' + escHtml(it.name || 'Khách hàng') + '</span>' +
      (meta.length ? '<span class="agenda-item__meta">' + meta.join(' · ') + '</span>' : '') + '</span>' +
      '<span class="agenda-item__chev" aria-hidden="true">›</span></button></li>';
  }

  function renderAgenda() {
    if (!els.agendaResults) return;
    var list = agendaFilterItems();
    var html = '';
    var lastKey = '';
    for (var i = 0; i < list.length; i++) {
      var it = list[i];
      if (it.dateKey !== lastKey) {
        if (lastKey) html += '</ul></div>';
        var rel = relativeDayLabel(it.dateKey);
        var prefix = rel === 'hôm nay' ? 'Hôm nay · ' : (rel === 'ngày mai' ? 'Ngày mai · ' : '');
        html += '<div class="agenda-group"><p class="agenda-group__day">' + escHtml(prefix + dayHeading(it.dateKey)) +
          '</p><ul class="agenda-list">';
        lastKey = it.dateKey;
      }
      html += agendaItemHtml(it);
    }
    if (lastKey) html += '</ul></div>';
    if (!list.length) {
      html = '<div class="album-state"><strong>Không tìm thấy lịch hẹn</strong><span>Thử đổi từ khoá hoặc chọn khoảng thời gian khác.</span></div>';
    }
    els.agendaResults.innerHTML = html;
    if (els.agendaCount) els.agendaCount.textContent = list.length + ' lịch hẹn';
  }

  function setAgendaRange(range) {
    agendaRange = (range === 'today' || range === 'week' || range === 'all') ? range : 'upcoming';
    if (els.agendaDialog) {
      var chips = els.agendaDialog.querySelectorAll('.agenda-chip');
      for (var i = 0; i < chips.length; i++) {
        var on = chips[i].getAttribute('data-range') === agendaRange;
        chips[i].classList.toggle('is-active', on);
        chips[i].setAttribute('aria-pressed', on ? 'true' : 'false');
      }
    }
    renderAgenda();
  }

  function openAgenda() {
    if (!els.agendaDialog) return;
    if (els.agendaSearch) els.agendaSearch.value = '';
    setAgendaRange('upcoming');
    openDialog(els.agendaDialog);
  }

  function agendaGoTo(key) {
    closeDialog(els.agendaDialog);
    selectDate(key);
    if (els.schedulePanel && els.schedulePanel.scrollIntoView) {
      try { els.schedulePanel.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) { /* bỏ qua */ }
    }
  }

  /* ------------------------------ Báo cáo tháng ------------------------------ */

  var reportYear = 0;
  var reportMonth = 0;

  function openReport() {
    if (!els.reportDialog) return;
    var baseKey = state.selectedKey || state.todayKey || '';
    var p = baseKey.split('-');
    reportYear = state.viewYear || Number(p[0]) || 2026;
    reportMonth = state.viewMonth || Number(p[1]) || 1;
    renderReport();
    openDialog(els.reportDialog);
  }

  function reportStatusKey(payment) {
    var s = (payment || '').toLowerCase();
    if (s.indexOf('tất toán') >= 0 || s.indexOf('settled') >= 0) return 'Đã tất toán';
    if ((s.indexOf('cọc') >= 0 && s.indexOf('chưa') < 0) || s.indexOf('deposit') >= 0) return 'Đã cọc';
    return 'Chưa cọc';
  }

  function reportTotals(items) {
    var t = { count: items.length, value: 0, collected: 0, remaining: 0, statuses: {
      'Chưa cọc': { count: 0, value: 0 }, 'Đã cọc': { count: 0, value: 0 }, 'Đã tất toán': { count: 0, value: 0 }
    } };
    for (var i = 0; i < items.length; i++) {
      var it = items[i];
      var grand = (it.total || 0) + (it.extra || 0);
      var key = reportStatusKey(it.payment);
      var settled = key === 'Đã tất toán';
      var dep = settled ? grand : Math.min(grand, it.deposit || 0);
      var rem = settled ? 0 : Math.max(0, grand - dep);
      t.value += grand;
      t.collected += dep;
      t.remaining += rem;
      t.statuses[key].count += 1;
      t.statuses[key].value += grand;
    }
    return t;
  }

  function renderReport() {
    var prefix = reportYear + '-' + pad2(reportMonth);
    var items = [];
    for (var i = 0; i < crm.items.length; i++) {
      if (crm.items[i].dateKey.indexOf(prefix) === 0) items.push(crm.items[i]);
    }
    var t = reportTotals(items);
    if (els.reportMonthLabel) els.reportMonthLabel.textContent = 'Tháng ' + reportMonth + ', ' + reportYear;
    if (!els.reportBody) return;
    var html = '';
    html += '<div class="report-hero"><p class="eyebrow">Tổng giá trị tháng</p>' +
      '<p class="report-hero__value">' + escHtml(formatMoneyVn(t.value)) + ' ₫</p>' +
      '<p class="report-hero__sub">' + t.count + ' lịch hẹn · đã thu ' + escHtml(formatMoneyVn(t.collected)) +
      ' ₫ · còn lại ' + escHtml(formatMoneyVn(t.remaining)) + ' ₫</p></div>';
    html += '<div class="report-stats">' +
      '<div class="report-stat"><small>Số lịch hẹn</small><b>' + t.count + '</b></div>' +
      '<div class="report-stat"><small>Tổng giá trị</small><b>' + escHtml(formatMoneyVn(t.value)) + ' ₫</b></div>' +
      '<div class="report-stat"><small>Đã thu</small><b>' + escHtml(formatMoneyVn(t.collected)) + ' ₫</b></div>' +
      '<div class="report-stat"><small>Còn lại</small><b>' + escHtml(formatMoneyVn(t.remaining)) + ' ₫</b></div></div>';
    var order = ['Chưa cọc', 'Đã cọc', 'Đã tất toán'];
    html += '<div class="report-break"><p class="field__label">Theo trạng thái thanh toán</p>';
    for (var s = 0; s < order.length; s++) {
      var k = order[s], v = t.statuses[k];
      var pct = t.value > 0 ? Math.round(v.value / t.value * 100) : 0;
      html += '<div class="report-row"><div class="report-row__top"><span class="report-row__name">' + k + '</span>' +
        '<span class="report-row__val">' + v.count + ' lịch · ' + escHtml(formatMoneyVn(v.value)) + ' ₫</span></div>' +
        '<div class="album-bar"><span class="album-bar__fill" style="width:' + pct + '%"></span></div></div>';
    }
    html += '</div>';
    if (items.length) {
      html += '<div class="report-list"><p class="field__label">Chi tiết trong tháng</p><ul>';
      for (var j = 0; j < items.length; j++) {
        var it = items[j];
        html += '<li class="report-item"><span class="report-item__time">' + escHtml(keyToShort(it.dateKey).slice(0, 5)) + ' · ' + escHtml(it.time) + '</span>' +
          '<span class="report-item__name">' + escHtml(it.name || 'Khách hàng') + '</span>' +
          '<span class="report-item__amt">' + escHtml(formatMoneyVn((it.total || 0) + (it.extra || 0))) + ' ₫</span></li>';
      }
      html += '</ul></div>';
    } else {
      html += '<div class="album-state"><strong>Tháng này chưa có lịch hẹn</strong><span>Chọn tháng khác hoặc thêm lịch hẹn mới.</span></div>';
    }
    html += '<p class="field__hint">Chỉ tính các lịch đang hiển thị trong ứng dụng (không gồm hợp đồng đã ẩn hoặc chưa đồng bộ).</p>';
    els.reportBody.innerHTML = html;
  }

  function stepReportMonth(delta) {
    var m = reportMonth + delta, y = reportYear;
    if (m < 1) { m = 12; y -= 1; } else if (m > 12) { m = 1; y += 1; }
    reportMonth = m;
    reportYear = y;
    renderReport();
  }

  /* ------------------------------ Album: chia sẻ, tin nhắn, ZIP, đánh dấu mới ------------------------------ */

  function currentDetailAlbum() {
    return albumDetail.id ? findAlbum(albumDetail.id) : null;
  }

  function albumShareMessage(a) {
    var lines = ['Mời anh/chị xem và chọn ảnh album "' + a.name + '":', a.clientUrl];
    if (a.hasPassword) lines.push('(Album có mật khẩu — anh/chị vui lòng nhập mật khẩu đã được gửi riêng.)');
    return lines.join('\n');
  }

  function shareCurrentAlbum() {
    var a = currentDetailAlbum();
    if (!a) return;
    if (!a.clientUrl) { showToast('Album này chưa có link khách.'); return; }
    var msg = albumShareMessage(a);
    if (typeof navigator.share === 'function') {
      try {
        var p = navigator.share({ title: 'Album ' + a.name, text: msg, url: a.clientUrl });
        if (p && typeof p.catch === 'function') {
          p.catch(function (err) {
            if (err && err.name === 'AbortError') return;
            copyText(msg, 'Đã sao chép tin nhắn gửi khách.');
          });
        }
        return;
      } catch (e) { /* trình duyệt không cho chia sẻ: chuyển sang sao chép */ }
    }
    copyText(msg, 'Đã sao chép tin nhắn gửi khách.');
  }

  function copyAlbumMessage() {
    var a = currentDetailAlbum();
    if (!a) return;
    copyText(albumShareMessage(a), 'Đã sao chép tin nhắn gửi khách.');
  }

  // Lấy ảnh gốc (bytes) của một ảnh trong album: ưu tiên /api/download, dự phòng /api/thumb w1600
  function albumFetchBlob(url, timeoutMs) {
    return new Promise(function (resolve, reject) {
      if (typeof window.fetch !== 'function') { reject(new Error('no fetch')); return; }
      var opts = { method: 'GET', cache: 'no-store', credentials: 'same-origin' };
      var ctl = null, timer = 0;
      if (typeof AbortController === 'function') {
        ctl = new AbortController();
        opts.signal = ctl.signal;
        timer = window.setTimeout(function () { ctl.abort(); }, timeoutMs || 60000);
      }
      window.fetch(url, opts).then(function (res) {
        if (!res.ok) {
          var e = new Error('HTTP ' + res.status);
          e.type = 'http';
          e.status = res.status;
          throw e;
        }
        return res.blob();
      }).then(function (blob) {
        if (timer) window.clearTimeout(timer);
        resolve(blob);
      }, function (err) {
        if (timer) window.clearTimeout(timer);
        reject(err);
      });
    });
  }

  function fetchOriginalBytes(id) {
    var urls = ['/api/download?id=' + encodeURIComponent(id), '/api/thumb?id=' + encodeURIComponent(id) + '&sz=1600'];
    var idx = 0;
    function attempt() {
      if (idx >= urls.length) return Promise.resolve(null);
      var url = urls[idx++];
      return albumFetchBlob(url, 60000).then(function (blob) {
        var type = String((blob && blob.type) || '');
        if (blob && blob.size > 0 && type.indexOf('text/html') < 0 && type.indexOf('application/json') < 0) {
          return blob.arrayBuffer().then(function (ab) { return new Uint8Array(ab); });
        }
        return attempt();
      }, function () { return attempt(); });
    }
    return attempt();
  }

  var zipCrcTable = null;
  function crc32(bytes) {
    if (!zipCrcTable) {
      zipCrcTable = new Uint32Array(256);
      for (var n = 0; n < 256; n++) {
        var c = n;
        for (var k = 0; k < 8; k++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
        zipCrcTable[n] = c >>> 0;
      }
    }
    var crc = 0xFFFFFFFF;
    for (var i = 0; i < bytes.length; i++) crc = zipCrcTable[(crc ^ bytes[i]) & 0xFF] ^ (crc >>> 8);
    return (crc ^ 0xFFFFFFFF) >>> 0;
  }

  function dosDateTime(d) {
    var time = ((d.getHours() & 31) << 11) | ((d.getMinutes() & 63) << 5) | ((Math.floor(d.getSeconds() / 2)) & 31);
    var date = (((Math.max(1980, d.getFullYear()) - 1980) & 127) << 9) | (((d.getMonth() + 1) & 15) << 5) | (d.getDate() & 31);
    return { time: time, date: date };
  }

  // Tạo file ZIP (phương thức STORE — không nén, tên file UTF-8) từ [{name, data: Uint8Array}]
  function buildZipBlob(files) {
    var enc = new TextEncoder();
    var parts = [];
    var central = [];
    var offset = 0;
    var dt = dosDateTime(new Date());
    for (var i = 0; i < files.length; i++) {
      var nameBytes = enc.encode(files[i].name);
      var data = files[i].data;
      var crc = crc32(data);
      var lh = new ArrayBuffer(30);
      var lv = new DataView(lh);
      lv.setUint32(0, 0x04034b50, true);
      lv.setUint16(4, 20, true);
      lv.setUint16(6, 0x0800, true);
      lv.setUint16(8, 0, true);
      lv.setUint16(10, dt.time, true);
      lv.setUint16(12, dt.date, true);
      lv.setUint32(14, crc, true);
      lv.setUint32(18, data.length, true);
      lv.setUint32(22, data.length, true);
      lv.setUint16(26, nameBytes.length, true);
      lv.setUint16(28, 0, true);
      parts.push(new Uint8Array(lh), nameBytes, data);
      var ch = new ArrayBuffer(46);
      var cv = new DataView(ch);
      cv.setUint32(0, 0x02014b50, true);
      cv.setUint16(4, 20, true);
      cv.setUint16(6, 20, true);
      cv.setUint16(8, 0x0800, true);
      cv.setUint16(10, 0, true);
      cv.setUint16(12, dt.time, true);
      cv.setUint16(14, dt.date, true);
      cv.setUint32(16, crc, true);
      cv.setUint32(20, data.length, true);
      cv.setUint32(24, data.length, true);
      cv.setUint16(28, nameBytes.length, true);
      cv.setUint16(30, 0, true);
      cv.setUint16(32, 0, true);
      cv.setUint16(34, 0, true);
      cv.setUint16(36, 0, true);
      cv.setUint32(38, 0, true);
      cv.setUint32(42, offset, true);
      central.push(new Uint8Array(ch), nameBytes);
      offset += 30 + nameBytes.length + data.length;
    }
    var centralSize = 0;
    for (var c = 0; c < central.length; c++) centralSize += central[c].length;
    var eocd = new ArrayBuffer(22);
    var ev = new DataView(eocd);
    ev.setUint32(0, 0x06054b50, true);
    ev.setUint16(4, 0, true);
    ev.setUint16(6, 0, true);
    ev.setUint16(8, files.length, true);
    ev.setUint16(10, files.length, true);
    ev.setUint32(12, centralSize, true);
    ev.setUint32(16, offset, true);
    ev.setUint16(20, 0, true);
    var all = parts.concat(central, [new Uint8Array(eocd)]);
    return new Blob(all, { type: 'application/zip' });
  }

  var zipBusy = false;

  function downloadAlbumZip() {
    if (zipBusy) return;
    var a = currentDetailAlbum();
    if (!a) return;
    if (albumDetail.photosLoading) { showToast('Đang tải danh sách ảnh đã chọn… thử lại sau ít giây.'); return; }
    if (!albumDetail.photosLoaded || albumDetail.photosError) { showToast('Chưa có danh sách ảnh đã chọn để tải ZIP.'); return; }
    if (!albumDetail.photos.length) { showToast('Khách chưa chọn ảnh nào để tải.'); return; }
    var photos = albumDetail.photos.slice();
    var btn = els.albumZip;
    var oldLabel = btn ? btn.textContent : '';
    var usedNames = {};
    var files = [];
    var failed = 0;
    zipBusy = true;
    if (btn) btn.disabled = true;
    function setProgress(done) { if (btn) btn.textContent = 'Đang tải ' + done + '/' + photos.length + '…'; }
    setProgress(0);
    var chain = Promise.resolve();
    photos.forEach(function (p, i) {
      chain = chain.then(function () {
        return fetchOriginalBytes(p.id).then(function (bytes) {
          if (bytes) {
            var base = (cleanStr(p.name) || ('anh_' + (i + 1) + '.jpg')).replace(/[\\/:*?"<>|]+/g, '_');
            var name = base, c = 1;
            while (usedNames[name.toLowerCase()]) {
              c++;
              var dot = base.lastIndexOf('.');
              name = dot > 0 ? base.slice(0, dot) + ' (' + c + ')' + base.slice(dot) : base + ' (' + c + ')';
            }
            usedNames[name.toLowerCase()] = 1;
            files.push({ name: name, data: bytes });
          } else {
            failed++;
          }
          setProgress(i + 1);
        });
      });
    });
    chain.then(function () {
      zipBusy = false;
      if (btn) { btn.disabled = false; btn.textContent = oldLabel; }
      if (!files.length) { showToast('Không tải được ảnh gốc nào từ máy chủ.'); return; }
      var blob = buildZipBlob(files);
      if (!downloadBlob(blob, safeFileSlug(a.name) + '_anh-goc.zip')) { showToast('Trình duyệt không cho tải file ZIP.'); return; }
      var mb = (blob.size / 1048576).toFixed(1);
      showToast(files.length === photos.length
        ? ('Đã tạo ZIP ' + files.length + ' ảnh gốc (' + mb + ' MB).')
        : ('Đã tạo ZIP ' + files.length + '/' + photos.length + ' ảnh (' + failed + ' ảnh lỗi, ' + mb + ' MB).'));
    }, function () {
      zipBusy = false;
      if (btn) { btn.disabled = false; btn.textContent = oldLabel; }
      showToast('Có lỗi khi tạo ZIP ảnh. Thử lại nhé.');
    });
  }

  // Đánh dấu album có cập nhật mới (khách vừa chọn thêm ảnh / ghi chú) kể từ lần xem gần nhất
  var ALBUM_SEEN_KEY = 'adtl-album-seen-v1';

  function loadAlbumSeen() {
    try {
      var d = JSON.parse(storeGet(ALBUM_SEEN_KEY) || '{}');
      return (d && typeof d === 'object' && !Array.isArray(d)) ? d : {};
    } catch (e) { return {}; }
  }

  function saveAlbumSeen(map) {
    try { window.localStorage.setItem(ALBUM_SEEN_KEY, JSON.stringify(map)); } catch (e) { /* bỏ qua */ }
  }

  function albumSeenBaseline(items) {
    var seen = loadAlbumSeen();
    var hasAny = false;
    for (var k in seen) { if (Object.prototype.hasOwnProperty.call(seen, k)) { hasAny = true; break; } }
    if (!hasAny && items.length) {
      for (var i = 0; i < items.length; i++) seen[items[i].id] = { s: items[i].selected, c: items[i].comments };
      saveAlbumSeen(seen);
    }
    return seen;
  }

  function isAlbumNew(a, seen) {
    var s = seen[a.id];
    if (!s) return false;
    return a.selected > (Number(s.s) || 0) || a.comments > (Number(s.c) || 0);
  }

  function markAlbumSeen(a) {
    if (!a) return;
    var seen = loadAlbumSeen();
    seen[a.id] = { s: a.selected, c: a.comments };
    saveAlbumSeen(seen);
  }

  /* ------------------------------ Khoá ứng dụng (PIN + Face ID / Touch ID) ------------------------------ */

  var LOCK_KEY = 'adtl-lock-v1';
  var LOCK_AUTO_MS = 60 * 1000;
  var lockCfg = null;
  var locked = false;
  var hiddenAt = 0;
  var bioAvailable = false;

  function bytesToHex(buf) {
    var a = new Uint8Array(buf), s = '';
    for (var i = 0; i < a.length; i++) s += ('0' + a[i].toString(16)).slice(-2);
    return s;
  }

  function randBytes(n) {
    var a = new Uint8Array(n);
    if (window.crypto && typeof window.crypto.getRandomValues === 'function') window.crypto.getRandomValues(a);
    else for (var i = 0; i < n; i++) a[i] = Math.floor(Math.random() * 256);
    return a;
  }

  function b64urlFromBuf(buf) {
    var a = new Uint8Array(buf), s = '';
    for (var i = 0; i < a.length; i++) s += String.fromCharCode(a[i]);
    return window.btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  function bufFromB64url(str) {
    var s = String(str || '').replace(/-/g, '+').replace(/_/g, '/');
    while (s.length % 4) s += '=';
    var bin = window.atob(s), a = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) a[i] = bin.charCodeAt(i);
    return a.buffer;
  }

  // Băm PIN bằng SHA-256 (WebCrypto) kèm salt; có dự phòng FNV nếu trình duyệt không có WebCrypto
  function lockHash(pin, salt) {
    var input = 'adtl:' + salt + ':' + pin;
    try {
      if (window.crypto && window.crypto.subtle && typeof window.crypto.subtle.digest === 'function' && typeof TextEncoder === 'function') {
        return window.crypto.subtle.digest('SHA-256', new TextEncoder().encode(input)).then(function (buf) {
          return bytesToHex(buf);
        }, function () { return Promise.resolve('fnv:' + fnvHash(input)); });
      }
    } catch (e) { /* bỏ qua */ }
    return Promise.resolve('fnv:' + fnvHash(input));
  }

  function fnvHash(str) {
    var h = 0x811c9dc5;
    for (var i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = (h + ((h << 1) + (h << 4) + (h << 7) + (h << 8) + (h << 24))) >>> 0;
    }
    return h.toString(16);
  }

  function loadLockCfg() {
    try {
      var d = JSON.parse(storeGet(LOCK_KEY) || 'null');
      if (d && typeof d === 'object' && d.hash && d.salt) {
        lockCfg = d;
        return d;
      }
    } catch (e) { /* bỏ qua */ }
    lockCfg = null;
    return null;
  }

  function saveLockCfg(cfg) {
    lockCfg = cfg || null;
    try {
      if (cfg) window.localStorage.setItem(LOCK_KEY, JSON.stringify(cfg));
      else window.localStorage.removeItem(LOCK_KEY);
    } catch (e) { /* bỏ qua */ }
  }

  function verifyPin(pin) {
    if (!lockCfg) return Promise.resolve(false);
    return lockHash(pin, lockCfg.salt || '').then(function (h) { return h === lockCfg.hash; }, function () { return false; });
  }

  function checkBioSupport() {
    bioAvailable = false;
    try {
      if (!window.PublicKeyCredential || !navigator.credentials || typeof navigator.credentials.create !== 'function') return Promise.resolve(false);
      if (typeof PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable !== 'function') return Promise.resolve(false);
      return PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable().then(function (ok) {
        bioAvailable = !!ok;
        return bioAvailable;
      }, function () { return false; });
    } catch (e) { return Promise.resolve(false); }
  }

  function setLockSettingsMsg(msg) {
    if (!els.lockSettingsError) return;
    if (msg) { els.lockSettingsError.textContent = msg; els.lockSettingsError.hidden = false; }
    else { els.lockSettingsError.textContent = ''; els.lockSettingsError.hidden = true; }
  }

  function setLockScreenError(msg) {
    if (!els.lockScreenError) return;
    if (msg) { els.lockScreenError.textContent = msg; els.lockScreenError.hidden = false; }
    else { els.lockScreenError.textContent = ''; els.lockScreenError.hidden = true; }
  }

  function refreshLockSettingsUI() {
    loadLockCfg();
    var on = !!lockCfg;
    var hasBio = !!(on && bioAvailable);
    if (els.lockStatus) {
      els.lockStatus.textContent = on
        ? 'Đang bật — hỏi mã PIN khi mở lại ứng dụng hoặc sau khi rời app quá 1 phút.'
        : 'Chưa bật. Đặt mã PIN 4–8 số để khoá ứng dụng.';
    }
    if (els.lockOldWrap) els.lockOldWrap.hidden = !on;
    if (els.lockPin1Label) els.lockPin1Label.textContent = on ? 'Mã PIN mới (để trống nếu không đổi)' : 'Mã PIN mới (4–8 số)';
    if (els.lockSaveBtn) els.lockSaveBtn.textContent = on ? 'Lưu thay đổi' : 'Bật khoá';
    if (els.lockDisableBtn) els.lockDisableBtn.hidden = !on;
    if (els.lockBioBox) els.lockBioBox.hidden = !hasBio;
    if (els.lockBioBtn) els.lockBioBtn.textContent = (lockCfg && lockCfg.webauthnId) ? 'Tắt mở khoá Face ID / Touch ID' : 'Thiết lập Face ID / Touch ID';
    if (els.lockBioStatus) {
      els.lockBioStatus.textContent = (lockCfg && lockCfg.webauthnId)
        ? 'Đã bật mở khoá nhanh bằng Face ID / Touch ID.'
        : 'Có thể mở khoá nhanh bằng Face ID / Touch ID thay vì gõ PIN.';
    }
  }

  function openSettings() {
    if (!els.settingsDialog) return;
    if (els.lockOldPin) els.lockOldPin.value = '';
    if (els.lockPin1) els.lockPin1.value = '';
    if (els.lockPin2) els.lockPin2.value = '';
    setLockSettingsMsg('');
    setNotifyError('');
    setRemindError('');
    refreshLockSettingsUI();
    refreshNotifyUI();
    loadRemindSettings();
    openDialog(els.settingsDialog);
    checkBioSupport().then(function () {
      if (els.settingsDialog && els.settingsDialog.open) refreshLockSettingsUI();
    });
  }

  function closeSettings() {
    closeDialog(els.settingsDialog);
  }

  function applyNewPin(newPin, wasOn) {
    var salt = bytesToHex(randBytes(16));
    lockHash(newPin, salt).then(function (hash) {
      var prev = lockCfg || {};
      saveLockCfg({ salt: salt, hash: hash, webauthnId: prev.webauthnId || '', enabled: true });
      if (els.lockOldPin) els.lockOldPin.value = '';
      if (els.lockPin1) els.lockPin1.value = '';
      if (els.lockPin2) els.lockPin2.value = '';
      refreshLockSettingsUI();
      showToast(wasOn ? 'Đã đổi mã PIN.' : 'Đã bật khoá ứng dụng.');
    });
  }

  function saveLockFromSettings() {
    loadLockCfg();
    var on = !!lockCfg;
    var oldPin = cleanStr(els.lockOldPin ? els.lockOldPin.value : '');
    var pin1 = cleanStr(els.lockPin1 ? els.lockPin1.value : '');
    var pin2 = cleanStr(els.lockPin2 ? els.lockPin2.value : '');
    setLockSettingsMsg('');
    if (on) {
      if (!/^\d{4,8}$/.test(oldPin)) { setLockSettingsMsg('Nhập đúng mã PIN hiện tại để thay đổi hoặc tắt khoá.'); return; }
      verifyPin(oldPin).then(function (ok) {
        if (!ok) { setLockSettingsMsg('Mã PIN hiện tại không đúng.'); return; }
        if (!pin1 && !pin2) { showToast('Không có thay đổi nào.'); return; }
        if (!/^\d{4,8}$/.test(pin1)) { setLockSettingsMsg('Mã PIN mới phải gồm 4–8 chữ số.'); return; }
        if (pin1 !== pin2) { setLockSettingsMsg('Hai lần nhập mã PIN mới không khớp.'); return; }
        applyNewPin(pin1, true);
      });
      return;
    }
    if (!/^\d{4,8}$/.test(pin1)) { setLockSettingsMsg('Mã PIN phải gồm 4–8 chữ số.'); return; }
    if (pin1 !== pin2) { setLockSettingsMsg('Hai lần nhập mã PIN không khớp.'); return; }
    applyNewPin(pin1, false);
  }

  function disableLockFromSettings() {
    loadLockCfg();
    if (!lockCfg) { refreshLockSettingsUI(); return; }
    var oldPin = cleanStr(els.lockOldPin ? els.lockOldPin.value : '');
    if (!/^\d{4,8}$/.test(oldPin)) { setLockSettingsMsg('Nhập mã PIN hiện tại để tắt khoá.'); return; }
    verifyPin(oldPin).then(function (ok) {
      if (!ok) { setLockSettingsMsg('Mã PIN hiện tại không đúng.'); return; }
      saveLockCfg(null);
      if (els.lockOldPin) els.lockOldPin.value = '';
      if (els.lockPin1) els.lockPin1.value = '';
      if (els.lockPin2) els.lockPin2.value = '';
      setLockSettingsMsg('');
      refreshLockSettingsUI();
      showToast('Đã tắt khoá ứng dụng.');
    });
  }

  function registerBio() {
    if (!lockCfg) return;
    if (!bioAvailable) { setLockSettingsMsg('Thiết bị/trình duyệt này không hỗ trợ Face ID / Touch ID cho ứng dụng web.'); return; }
    var email = storeGet('admin_email') || 'local-user';
    navigator.credentials.create({ publicKey: {
      challenge: randBytes(32),
      rp: { name: 'Âm Dương Lịch' },
      user: { id: randBytes(16), name: email, displayName: 'Chủ máy' },
      pubKeyCredParams: [{ type: 'public-key', alg: -7 }, { type: 'public-key', alg: -257 }],
      authenticatorSelection: { authenticatorAttachment: 'platform', userVerification: 'required', residentKey: 'discouraged' },
      timeout: 60000,
      attestation: 'none'
    } }).then(function (cred) {
      if (cred && cred.rawId) {
        lockCfg.webauthnId = b64urlFromBuf(cred.rawId);
        saveLockCfg(lockCfg);
        setLockSettingsMsg('');
        refreshLockSettingsUI();
        showToast('Đã bật mở khoá bằng Face ID / Touch ID.');
      }
    }, function (err) {
      setLockSettingsMsg('Chưa thiết lập được Face ID / Touch ID' + (err && err.name === 'NotAllowedError' ? ' (đã huỷ).' : '.'));
    });
  }

  function toggleBioFromSettings() {
    loadLockCfg();
    if (!lockCfg) return;
    if (lockCfg.webauthnId) {
      lockCfg.webauthnId = '';
      saveLockCfg(lockCfg);
      refreshLockSettingsUI();
      showToast('Đã tắt mở khoá bằng Face ID / Touch ID.');
      return;
    }
    registerBio();
  }

  function unlockWithBio() {
    if (!lockCfg || !lockCfg.webauthnId) return Promise.resolve(false);
    if (!window.PublicKeyCredential || !navigator.credentials || typeof navigator.credentials.get !== 'function') return Promise.resolve(false);
    try {
      return navigator.credentials.get({ publicKey: {
        challenge: randBytes(32),
        allowCredentials: [{ id: bufFromB64url(lockCfg.webauthnId), type: 'public-key', transports: ['internal'] }],
        userVerification: 'required',
        timeout: 60000
      } }).then(function (assertion) { return !!assertion; }, function () { return false; });
    } catch (e) { return Promise.resolve(false); }
  }

  function closeAppDialogsForLock() {
    var ids = ['albumDialog', 'photoDialog', 'eventDialog', 'albumCreateDialog', 'agendaDialog', 'reportDialog', 'settingsDialog', 'installDialog'];
    for (var i = 0; i < ids.length; i++) {
      var d = $(ids[i]);
      if (d && d.open) closeDialog(d);
    }
  }

  function showLockScreen() {
    if (locked) return;
    if (!loadLockCfg()) return;
    locked = true;
    closeAppDialogsForLock();
    setLockScreenError('');
    if (els.lockPinInput) els.lockPinInput.value = '';
    var canBio = !!(lockCfg && lockCfg.webauthnId && window.PublicKeyCredential && navigator.credentials && typeof navigator.credentials.get === 'function');
    if (els.lockBioUnlock) els.lockBioUnlock.hidden = !canBio;
    document.body.classList.add('is-locked');
    if (els.lockScreen) els.lockScreen.hidden = false;
    window.setTimeout(function () {
      if (els.lockPinInput) { try { els.lockPinInput.focus(); } catch (e) { /* bỏ qua */ } }
    }, 80);
  }

  function hideLockScreen() {
    locked = false;
    document.body.classList.remove('is-locked');
    if (els.lockScreen) els.lockScreen.hidden = true;
    setLockScreenError('');
  }

  function tryUnlockWithPin() {
    if (!loadLockCfg()) { hideLockScreen(); return; }
    var pin = cleanStr(els.lockPinInput ? els.lockPinInput.value : '');
    if (!/^\d{4,8}$/.test(pin)) { setLockScreenError('Nhập mã PIN gồm 4–8 chữ số.'); return; }
    verifyPin(pin).then(function (ok) {
      if (ok) { hideLockScreen(); updateReminder(); }
      else {
        setLockScreenError('Mã PIN không đúng. Thử lại.');
        if (els.lockPinInput) { els.lockPinInput.value = ''; try { els.lockPinInput.focus(); } catch (e) { /* bỏ qua */ } }
      }
    });
  }

  function tryUnlockWithBio() {
    unlockWithBio().then(function (ok) {
      if (ok) { hideLockScreen(); updateReminder(); }
      else setLockScreenError('Không mở khoá được bằng Face ID / Touch ID. Hãy dùng mã PIN.');
    });
  }

  /* ------------------------------ Thông báo nhắc hẹn (OneSignal Web Push) ------------------------------ */

  var ONESIGNAL_SDK_URL = './vendor/onesignal/OneSignalSDK.page.es6.js?v=160902';
  var notify = {
    appId: '',
    os: null,
    sdkRequested: false,
    ready: false,
    initError: '',
    permission: false,
    permissionNative: '',
    subscribed: false,
    busy: false,
    linkedEmail: ''
  };

  function getOneSignalAppId() {
    try {
      var meta = document.querySelector('meta[name="onesignal-app-id"]');
      return meta ? cleanStr(meta.getAttribute('content')) : '';
    } catch (e) { return ''; }
  }

  function notifySupported() {
    var secure = false;
    try { secure = window.isSecureContext === true; } catch (e) { secure = false; }
    if (!secure) {
      secure = window.location.protocol === 'https:' || window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
    }
    return secure && typeof window.Notification === 'function' && 'serviceWorker' in navigator && 'PushManager' in window;
  }

  function ensureOneSignalSdk() {
    if (window.OneSignal || notify.sdkRequested) return;
    notify.sdkRequested = true;
    var s = document.createElement('script');
    s.src = ONESIGNAL_SDK_URL;
    s.async = true;
    s.setAttribute('data-onesignal-sdk', '1');
    s.onerror = function () {
      notify.initError = 'load';
      notify.ready = false;
      refreshNotifyUI();
    };
    document.head.appendChild(s);
  }

  function setNotifyError(msg) {
    if (!els.notifyError) return;
    if (msg) {
      els.notifyError.textContent = msg;
      els.notifyError.hidden = false;
    } else {
      els.notifyError.textContent = '';
      els.notifyError.hidden = true;
    }
  }

  function syncNotifyState() {
    var os = notify.os;
    if (!os) return;
    try {
      notify.permission = !!os.Notifications.permission;
      notify.permissionNative = cleanStr(os.Notifications.permissionNative);
      var ps = os.User && os.User.PushSubscription;
      notify.subscribed = !!(ps && ps.optedIn === true && notify.permission);
    } catch (e) { /* bỏ qua */ }
  }

  function notifyHostname() {
    try { return String(window.location.hostname || '').toLowerCase(); } catch (e) { return ''; }
  }

  function notifyIsLocalhost() {
    var h = notifyHostname();
    return h === 'localhost' || h === '127.0.0.1' || h === '[::1]';
  }

  // Chỉ bật push trên đúng tên miền chính (hoặc localhost khi thử máy); tránh tạo subscription lạ ở bản xem trước github.io
  function notifyOriginAllowed() {
    var h = notifyHostname();
    return h === 'chonanhnhanh.vn' || h === 'www.chonanhnhanh.vn' || notifyIsLocalhost();
  }

  // Gắn thiết bị với đúng tài khoản CRM (OneSignal External ID = admin_email) để n8n gửi đúng người
  function linkOneSignalEmail() {
    if (!notify.ready || !notify.os) return;
    var email = cleanStr(storeGet('admin_email')).toLowerCase();
    if (!email) {
      if (notify.linkedEmail) {
        notify.linkedEmail = '';
        try {
          var p0 = notify.os.logout();
          if (p0 && typeof p0.catch === 'function') p0.catch(function () { /* bỏ qua */ });
        } catch (e) { /* bỏ qua */ }
      }
      return;
    }
    if (notify.linkedEmail === email) return;
    notify.linkedEmail = email;
    try {
      var p = notify.os.login(email);
      if (p && typeof p.catch === 'function') p.catch(function () { /* bỏ qua */ });
    } catch (e) { /* bỏ qua */ }
  }

  function initOneSignal() {
    notify.appId = getOneSignalAppId();
    if (!notify.appId) { notify.initError = 'no-app-id'; refreshNotifyUI(); return; }
    if (!notifyOriginAllowed()) { notify.initError = 'origin'; refreshNotifyUI(); return; }
    if (!notifySupported()) { notify.initError = 'unsupported'; refreshNotifyUI(); return; }
    window.OneSignalDeferred = window.OneSignalDeferred || [];
    window.OneSignalDeferred.push(function (OneSignal) {
      var swPath = new URL('./lich-sw.js', window.location.href).pathname;
      var swScope = new URL('./', window.location.href).pathname;
      var initOpts = {
        appId: notify.appId,
        path: '/',
        serviceWorkerPath: swPath,
        serviceWorkerParam: { scope: swScope },
        serviceWorkerOverrideForTypical: true,
        welcomeNotification: { disable: true }
      };
      if (notifyIsLocalhost()) initOpts.allowLocalhostAsSecureOrigin = true;
      return Promise.resolve(OneSignal.init(initOpts)).then(function () {
        notify.ready = true;
        notify.os = OneSignal;
        notify.initError = '';
        linkOneSignalEmail();
        syncNotifyState();
        try {
          OneSignal.Notifications.addEventListener('permissionChange', function () { syncNotifyState(); refreshNotifyUI(); });
          OneSignal.User.PushSubscription.addEventListener('change', function () { syncNotifyState(); refreshNotifyUI(); });
          OneSignal.Notifications.addEventListener('foregroundWillDisplay', function (event) {
            try {
              if (event && typeof event.preventDefault === 'function') {
                event.preventDefault();
                if (event.notification && typeof event.notification.display === 'function') event.notification.display();
              }
            } catch (e) { /* bỏ qua */ }
          });
        } catch (e) { /* bỏ qua */ }
        refreshNotifyUI();
      }, function () {
        notify.ready = false;
        notify.initError = 'init';
        refreshNotifyUI();
      });
    });
    ensureOneSignalSdk();
    // Nếu SDK bị chặn (CSP/mạng) khiến init không bao giờ trả về, báo lỗi thay vì treo ở "Đang khởi tạo…"
    setTimeout(function () {
      if (!notify.ready && !notify.initError) {
        notify.initError = 'init';
        refreshNotifyUI();
      }
    }, 15000);
  }

  function notifyIsIOSNonStandalone() {
    return isIOS() && !state.standalone;
  }

  function refreshNotifyUI() {
    if (!els.notifyStatus) return;
    if (notify.os) syncNotifyState();
    var status = '';
    var showEnable = false;
    var showDisable = false;
    var enableLabel = 'Bật thông báo nhắc hẹn';
    if (!notify.appId) {
      status = 'Chưa cấu hình OneSignal App ID — tính năng thông báo đẩy đang tắt.';
    } else if (!notifyOriginAllowed()) {
      status = 'Thông báo đẩy chỉ hoạt động trên https://chonanhnhanh.vn (bản chạy chính thức).';
    } else if (!notifySupported()) {
      status = notifyIsIOSNonStandalone()
        ? 'Trên iPhone/iPad hãy Thêm ứng dụng vào MH chính rồi mở từ đó để bật thông báo (cần iOS 16.4+).'
        : 'Thiết bị/trình duyệt này không hỗ trợ thông báo đẩy (cần HTTPS và trình duyệt có Web Push).';
    } else if (notifyIsIOSNonStandalone() && !notify.permission) {
      status = 'Để nhận thông báo trên iPhone/iPad: Thêm ứng dụng vào MH chính, mở từ màn hình chính rồi bật thông báo tại đây.';
    } else if (notify.initError === 'load' || notify.initError === 'init') {
      status = 'Không khởi tạo được OneSignal. Kiểm tra kết nối mạng / CSP rồi tải lại trang.';
    } else if (!notify.ready) {
      status = 'Đang khởi tạo OneSignal…';
    } else if (notify.permission && notify.subscribed) {
      status = 'Đang nhận thông báo nhắc hẹn trên thiết bị này (trước 1 ngày & trước 2 giờ).';
      showDisable = true;
    } else if (notify.permissionNative === 'denied' || (typeof Notification !== 'undefined' && Notification.permission === 'denied')) {
      status = 'Trình duyệt đang chặn quyền thông báo. Hãy mở cài đặt trang/ứng dụng và cho phép Thông báo.';
    } else if (notify.permission) {
      status = 'Đã cho phép thông báo nhưng thiết bị này đang tắt nhận push.';
      showEnable = true;
      enableLabel = 'Bật lại thông báo';
    } else {
      status = 'Chưa bật thông báo trên thiết bị này.';
      showEnable = true;
    }
    els.notifyStatus.textContent = status;
    if (els.notifyEnableBtn) {
      els.notifyEnableBtn.hidden = !showEnable;
      els.notifyEnableBtn.disabled = !!notify.busy;
      els.notifyEnableBtn.textContent = enableLabel;
    }
    if (els.notifyDisableBtn) {
      els.notifyDisableBtn.hidden = !showDisable;
      els.notifyDisableBtn.disabled = !!notify.busy;
    }
  }

  function enableNotifications() {
    if (!notify.appId || !notifySupported()) { refreshNotifyUI(); return; }
    if (!notify.ready || !notify.os) {
      setNotifyError('OneSignal chưa sẵn sàng. Đợi vài giây rồi bấm lại (kiểm tra mạng / CSP nếu vẫn lỗi).');
      refreshNotifyUI();
      return;
    }
    setNotifyError('');
    notify.busy = true;
    refreshNotifyUI();
    var os = notify.os;
    Promise.resolve().then(function () {
      if (typeof Notification !== 'undefined' && Notification.permission === 'granted' &&
          os.User && os.User.PushSubscription && os.User.PushSubscription.optedIn === false) {
        return os.User.PushSubscription.optIn();
      }
      return os.Notifications.requestPermission();
    }).then(function () {
      notify.busy = false;
      linkOneSignalEmail();
      syncNotifyState();
      refreshNotifyUI();
      if (notify.permission && notify.subscribed) showToast('Đã bật thông báo nhắc hẹn trên thiết bị này.');
      else if (notify.permissionNative === 'denied') setNotifyError('Trình duyệt đang chặn quyền thông báo — hãy cho phép trong cài đặt trang web/ứng dụng.');
      else if (!notify.subscribed) setNotifyError('Chưa đăng ký được thiết bị nhận thông báo. Hãy thử lại.');
    }, function () {
      notify.busy = false;
      refreshNotifyUI();
      setNotifyError('Không xin được quyền thông báo. Hãy thử lại và chọn “Cho phép”.');
    });
  }

  function disableNotifications() {
    if (!notify.ready || !notify.os) return;
    setNotifyError('');
    notify.busy = true;
    refreshNotifyUI();
    var os = notify.os;
    Promise.resolve().then(function () {
      if (os.User && os.User.PushSubscription && typeof os.User.PushSubscription.optOut === 'function') {
        return os.User.PushSubscription.optOut();
      }
    }).then(function () {
      notify.busy = false;
      if (notify.os && notify.os.User && notify.os.User.PushSubscription) {
        try { notify.subscribed = !!notify.os.User.PushSubscription.optedIn; } catch (e) { notify.subscribed = false; }
      }
      if (!notify.subscribed) notify.subscribed = false;
      refreshNotifyUI();
      showToast('Đã tắt thông báo trên thiết bị này (các thiết bị khác không đổi).');
    }, function () {
      notify.busy = false;
      refreshNotifyUI();
      setNotifyError('Không tắt được thông báo. Thử lại nhé.');
    });
  }

  /* --- Giờ gửi thông báo nhắc hẹn (lưu trên máy chủ qua webhook n8n /api/push-settings-*) --- */

  var PUSH_SETTINGS_CACHE_KEY = 'adtl-push-settings-v1';
  var remindCfg = { loading: false, saving: false };
  var REMIND_DEFAULTS = { first_enabled: true, first_minutes: 1440, second_enabled: true, second_minutes: 120 };

  function remindGetEmail() { return cleanStr(storeGet('admin_email')).toLowerCase(); }

  function remindBool(v, d) {
    if (v === true || v === 'true' || v === 1 || v === '1') return true;
    if (v === false || v === 'false' || v === 0 || v === '0') return false;
    return d;
  }

  function remindMinutes(v, d) {
    var n = Math.round(Number(v));
    return (isFinite(n) && n >= 5 && n <= 20160) ? n : d;
  }

  function normalizeRemind(data) {
    data = data || {};
    return {
      first_enabled: remindBool(data.first_enabled, true),
      first_minutes: remindMinutes(data.first_minutes, 1440),
      second_enabled: remindBool(data.second_enabled, true),
      second_minutes: remindMinutes(data.second_minutes, 120)
    };
  }

  function fmtRemindMinutes(m) {
    m = Math.max(1, Math.round(Number(m) || 0));
    var d = Math.floor(m / 1440), h = Math.floor((m % 1440) / 60), mi = m % 60;
    var parts = [];
    if (d) parts.push(d + ' ngày');
    if (h) parts.push(h + ' giờ');
    if (mi) parts.push(mi + ' phút');
    return parts.join(' ') || (m + ' phút');
  }

  function describeRemind(cfg) {
    var parts = [];
    if (cfg.first_enabled) parts.push('trước ' + fmtRemindMinutes(cfg.first_minutes));
    if (cfg.second_enabled) parts.push('trước ' + fmtRemindMinutes(cfg.second_minutes));
    return parts.length ? parts.join(' & ') : 'không gửi nhắc';
  }

  function setRemindError(msg) {
    if (!els.remindError) return;
    if (msg) { els.remindError.textContent = msg; els.remindError.hidden = false; }
    else { els.remindError.textContent = ''; els.remindError.hidden = true; }
  }

  function setRemindCfgStatus(text) {
    if (els.remindCfgStatus) els.remindCfgStatus.textContent = text;
  }

  function setRemindRowState() {
    if (els.remind1Row) els.remind1Row.classList.toggle('is-off', !(els.remind1On && els.remind1On.checked));
    if (els.remind2Row) els.remind2Row.classList.toggle('is-off', !(els.remind2On && els.remind2On.checked));
  }

  function fillRemindRow(onEl, numEl, unitEl, enabled, minutes) {
    if (!onEl || !numEl || !unitEl) return;
    onEl.checked = !!enabled;
    var m = Math.max(5, Math.min(20160, Math.round(Number(minutes) || 0)));
    var unit = 1, num = m;
    if (m % 1440 === 0) { unit = 1440; num = m / 1440; }
    else if (m % 60 === 0) { unit = 60; num = m / 60; }
    unitEl.value = String(unit);
    numEl.value = String(num);
  }

  function fillRemindForm(cfg) {
    fillRemindRow(els.remind1On, els.remind1Num, els.remind1Unit, cfg.first_enabled, cfg.first_minutes);
    fillRemindRow(els.remind2On, els.remind2Num, els.remind2Unit, cfg.second_enabled, cfg.second_minutes);
    setRemindRowState();
  }

  function readRemindRow(onEl, numEl, unitEl) {
    var enabled = !!(onEl && onEl.checked);
    var raw = cleanStr(numEl && numEl.value);
    var num = raw === '' ? NaN : Number(raw);
    var unit = Number(unitEl && unitEl.value) || 1;
    var okNum = isFinite(num) && Math.floor(num) === num && num >= 1;
    return { enabled: enabled, minutes: okNum ? num * unit : NaN };
  }

  function validateRemindForm() {
    var a = readRemindRow(els.remind1On, els.remind1Num, els.remind1Unit);
    var b = readRemindRow(els.remind2On, els.remind2Num, els.remind2Unit);
    if (!a.enabled && !b.enabled) return { error: 'Hãy bật ít nhất 1 mốc nhắc (hoặc tắt thông báo trên thiết bị này nếu không muốn nhận).' };
    if (a.enabled && (!isFinite(a.minutes) || a.minutes < 5 || a.minutes > 20160)) return { error: 'Mốc nhắc lần 1 phải từ 5 phút đến 14 ngày.' };
    if (b.enabled && (!isFinite(b.minutes) || b.minutes < 5 || b.minutes > 20160)) return { error: 'Mốc nhắc lần 2 phải từ 5 phút đến 14 ngày.' };
    if (a.enabled && b.enabled && a.minutes === b.minutes) return { error: 'Hai mốc nhắc đang trùng nhau — hãy chọn 2 mốc khác nhau.' };
    var first = a.enabled ? a.minutes : (isFinite(a.minutes) && a.minutes >= 5 && a.minutes <= 20160 ? a.minutes : REMIND_DEFAULTS.first_minutes);
    var second = b.enabled ? b.minutes : (isFinite(b.minutes) && b.minutes >= 5 && b.minutes <= 20160 ? b.minutes : REMIND_DEFAULTS.second_minutes);
    return {
      ok: true,
      payload: { first_enabled: a.enabled, first_minutes: first, second_enabled: b.enabled, second_minutes: second }
    };
  }

  function loadRemindCache() {
    try {
      var raw = storeGet(PUSH_SETTINGS_CACHE_KEY);
      if (!raw) return null;
      var data = JSON.parse(raw);
      if (!data || data.email !== remindGetEmail()) return null;
      return normalizeRemind(data);
    } catch (e) { return null; }
  }

  function saveRemindCache(cfg) {
    try {
      window.localStorage.setItem(PUSH_SETTINGS_CACHE_KEY, JSON.stringify({
        email: remindGetEmail(),
        first_enabled: cfg.first_enabled, first_minutes: cfg.first_minutes,
        second_enabled: cfg.second_enabled, second_minutes: cfg.second_minutes
      }));
    } catch (e) { /* bỏ qua */ }
  }

  function loadRemindSettings() {
    if (!els.remind1Num) return;
    var email = remindGetEmail();
    if (!email) {
      fillRemindForm(REMIND_DEFAULTS);
      setRemindCfgStatus('Chưa đăng nhập CRM — đang hiển thị giờ mặc định (1 ngày & 2 giờ).');
      return;
    }
    var cached = loadRemindCache();
    fillRemindForm(cached || REMIND_DEFAULTS);
    setRemindCfgStatus(cached ? ('Đang dùng: ' + describeRemind(cached) + ' (giờ đã lưu trên máy).') : 'Mặc định: trước 1 ngày và trước 2 giờ.');
    if (remindCfg.loading || typeof window.fetch !== 'function') return;
    remindCfg.loading = true;
    window.fetch('/api/push-settings-get?email=' + encodeURIComponent(email), { cache: 'no-store', credentials: 'same-origin' })
      .then(function (res) { if (!res.ok) throw new Error('http ' + res.status); return res.json(); })
      .then(function (data) {
        remindCfg.loading = false;
        if (!data || data.ok === false) throw new Error('bad');
        var cfg = normalizeRemind(data);
        fillRemindForm(cfg);
        saveRemindCache(cfg);
        setRemindCfgStatus('Đang dùng: ' + describeRemind(cfg) + ' (đã tải từ máy chủ).');
      })
      .catch(function () {
        remindCfg.loading = false;
        setRemindCfgStatus(cached
          ? ('Chưa tải được giờ nhắc từ máy chủ — đang hiển thị giờ đã lưu trên máy: ' + describeRemind(cached) + '.')
          : 'Chưa tải được giờ nhắc từ máy chủ — đang hiển thị mặc định 1 ngày & 2 giờ.');
      });
  }

  function saveRemindSettings() {
    if (remindCfg.saving) return;
    setRemindError('');
    var v = validateRemindForm();
    if (v.error) { setRemindError(v.error); return; }
    var email = remindGetEmail();
    if (!email) { setRemindError('Chưa đăng nhập CRM — không lưu được giờ nhắc.'); return; }
    if (typeof window.fetch !== 'function') { setRemindError('Trình duyệt không hỗ trợ lưu giờ nhắc.'); return; }
    remindCfg.saving = true;
    if (els.remindSaveBtn) { els.remindSaveBtn.disabled = true; els.remindSaveBtn.textContent = 'Đang lưu…'; }
    var payload = {
      email: email,
      first_enabled: v.payload.first_enabled, first_minutes: v.payload.first_minutes,
      second_enabled: v.payload.second_enabled, second_minutes: v.payload.second_minutes
    };
    window.fetch('/api/push-settings-save', {
      method: 'POST', cache: 'no-store', credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload)
    }).then(function (res) {
      if (!res.ok) throw new Error('http ' + res.status);
      return res.json();
    }).then(function (data) {
      remindCfg.saving = false;
      if (els.remindSaveBtn) { els.remindSaveBtn.disabled = false; els.remindSaveBtn.textContent = 'Lưu giờ nhắc'; }
      if (!data || data.ok === false) throw new Error('bad');
      var saved = normalizeRemind(data);
      fillRemindForm(saved);
      saveRemindCache(saved);
      setRemindCfgStatus('Đang dùng: ' + describeRemind(saved) + ' (đã lưu lên máy chủ).');
      showToast('Đã lưu giờ gửi thông báo nhắc hẹn.');
    }).catch(function () {
      remindCfg.saving = false;
      if (els.remindSaveBtn) { els.remindSaveBtn.disabled = false; els.remindSaveBtn.textContent = 'Lưu giờ nhắc'; }
      setRemindError('Không lưu được giờ nhắc. Kiểm tra workflow n8n đã Active (webhook push-settings-save) và mạng rồi thử lại.');
    });
  }

  /* --- Chuyển màn hình Lịch / Album --- */

  function viewFromHash() {
    var h = String(window.location.hash || '').toLowerCase();
    return (h === '#album' || h === '#albums') ? 'albums' : 'calendar';
  }

  function applyView(view, fromHash) {
    var name = view === 'albums' ? 'albums' : 'calendar';
    if (els.viewCalendar) els.viewCalendar.hidden = name !== 'calendar';
    if (els.viewAlbums) els.viewAlbums.hidden = name !== 'albums';
    if (els.tabCalendar) {
      els.tabCalendar.classList.toggle('is-active', name === 'calendar');
      els.tabCalendar.setAttribute('aria-selected', name === 'calendar' ? 'true' : 'false');
    }
    if (els.tabAlbums) {
      els.tabAlbums.classList.toggle('is-active', name === 'albums');
      els.tabAlbums.setAttribute('aria-selected', name === 'albums' ? 'true' : 'false');
    }
    document.body.setAttribute('data-view', name);
    if (!fromHash) {
      try {
        var hash = name === 'albums' ? '#album' : '#lich';
        if (window.history && typeof window.history.replaceState === 'function') {
          window.history.replaceState(null, '', hash);
        }
      } catch (e) { /* bỏ qua */ }
    }
    if (name === 'albums') maybeSyncAlbums();
  }

  function switchView(name) {
    var target = name === 'albums' ? 'albums' : 'calendar';
    var current = viewFromHash();
    if (current === target) {
      window.scrollTo(0, 0);
      return;
    }
    applyView(target, false);
    window.scrollTo(0, 0);
  }

  /* ------------------------------ Gắn sự kiện ------------------------------ */

  function bindEvents() {
    els.themeToggle.addEventListener('click', function () {
      var cur = document.documentElement.getAttribute('data-theme');
      setTheme(cur === 'dark' ? 'light' : 'dark', true);
    });

    els.installBtn.addEventListener('click', handleInstallClick);
    els.installClose.addEventListener('click', closeInstallDialog);
    els.installDialog.addEventListener('click', function (e) {
      if (e.target === els.installDialog) closeInstallDialog();
    });

    window.addEventListener('beforeinstallprompt', function (e) {
      e.preventDefault();
      state.deferredPrompt = e;
      els.installBtn.hidden = state.standalone;
    });

    window.addEventListener('appinstalled', function () {
      state.deferredPrompt = null;
      state.standalone = true;
      updateInstallUI();
      showToast('Đã cài đặt Âm Dương Lịch vào máy.');
    });

    if (window.matchMedia) {
      var mq = window.matchMedia('(display-mode: standalone)');
      var onModeChange = function (e) {
        state.standalone = e.matches || window.navigator.standalone === true;
        updateInstallUI();
      };
      if (mq.addEventListener) mq.addEventListener('change', onModeChange);
      else if (mq.addListener) mq.addListener(onModeChange);
    }

    els.calendarGrid.addEventListener('click', function (e) {
      var btn = e.target.closest ? e.target.closest('button.day') : null;
      if (btn) selectDate(btn.getAttribute('data-key'));
    });

    els.calendarGrid.addEventListener('keydown', function (e) {
      var delta = 0;
      if (e.key === 'ArrowLeft') delta = -1;
      else if (e.key === 'ArrowRight') delta = 1;
      else if (e.key === 'ArrowUp') delta = -7;
      else if (e.key === 'ArrowDown') delta = 7;
      else return;

      var btn = e.target.closest ? e.target.closest('button.day') : null;
      if (!btn) return;
      var all = els.calendarGrid.querySelectorAll('button.day');
      var idx = Array.prototype.indexOf.call(all, btn);
      var next = all[idx + delta];
      if (next) {
        e.preventDefault();
        next.focus();
      }
    });

    els.prevMonth.addEventListener('click', function () { changeMonth(-1); });
    els.nextMonth.addEventListener('click', function () { changeMonth(1); });
    els.todayBtn.addEventListener('click', goToday);
    els.backTodayBtn.addEventListener('click', goToday);

    if (els.scheduleRefresh) {
      els.scheduleRefresh.addEventListener('click', function () { syncSchedule(true); });
    }
    if (els.scheduleList) {
      els.scheduleList.addEventListener('click', function (e) {
        var t = e.target && e.target.closest ? e.target.closest('[data-action]') : null;
        if (!t) return;
        var action = t.getAttribute('data-action');
        if (action === 'retry-schedule') { syncSchedule(true); return; }
        var id = t.getAttribute('data-id') || '';
        if (!id) return;
        if (action === 'edit-event') openEventDialog(id);
        else if (action === 'delete-event') deleteScheduleItem(id);
        else if (action === 'settle-event') settleScheduleItem(id);
        else if (action === 'ics-event') downloadIcs(findScheduleItem(id));
      });
    }
    if (els.reminderBar) els.reminderBar.addEventListener('click', goToNextEvent);

    // Gợi ý cài đặt iOS
    if (els.iosHintHow) {
      els.iosHintHow.addEventListener('click', function () { openInstallDialog(); });
    }
    if (els.iosHintClose) {
      els.iosHintClose.addEventListener('click', function () {
        try { window.localStorage.setItem(IOS_HINT_KEY, '1'); } catch (e) { /* bỏ qua */ }
        if (els.iosInstallHint) els.iosInstallHint.hidden = true;
      });
    }

    // Tab Lịch / Album
    if (els.tabCalendar) els.tabCalendar.addEventListener('click', function () { switchView('calendar'); });
    if (els.tabAlbums) els.tabAlbums.addEventListener('click', function () { switchView('albums'); });
    window.addEventListener('hashchange', function () {
      applyView(viewFromHash(), true);
      window.scrollTo(0, 0);
    });

    bindAlbumEvents();
    bindCreateEvents();
    bindFeatureEvents();

    window.addEventListener('offline', function () {
      showToast('Bạn đang ngoại tuyến – ứng dụng vẫn hoạt động bình thường.');
    });
    window.addEventListener('online', function () {
      showToast('Đã có kết nối mạng trở lại.');
      syncSchedule(false);
      syncAlbums(false);
    });

    document.addEventListener('visibilitychange', function () {
      if (document.hidden) {
        hiddenAt = Date.now();
        return;
      }
      var away = hiddenAt ? (Date.now() - hiddenAt) : 0;
      hiddenAt = 0;
      if (lockCfg && away > LOCK_AUTO_MS) {
        showLockScreen();
        return;
      }
      refreshNow();
      maybeSyncSchedule();
      maybeSyncAlbums();
      updateReminder();
    });
  }

  // Sự kiện cho: tìm lịch/sắp tới, báo cáo tháng, cài đặt & khoá ứng dụng
  function bindFeatureEvents() {
    if (els.scheduleSearch) els.scheduleSearch.addEventListener('click', openAgenda);
    if (els.agendaDialog) {
      if (els.agendaClose) els.agendaClose.addEventListener('click', function () { closeDialog(els.agendaDialog); });
      els.agendaDialog.addEventListener('click', function (e) { if (e.target === els.agendaDialog) closeDialog(els.agendaDialog); });
      if (els.agendaSearch) els.agendaSearch.addEventListener('input', renderAgenda);
      var chips = els.agendaDialog.querySelectorAll('.agenda-chip');
      for (var i = 0; i < chips.length; i++) {
        chips[i].addEventListener('click', function () { setAgendaRange(this.getAttribute('data-range')); });
      }
      if (els.agendaResults) {
        els.agendaResults.addEventListener('click', function (e) {
          var b = e.target && e.target.closest ? e.target.closest('[data-key]') : null;
          if (b) agendaGoTo(b.getAttribute('data-key'));
        });
      }
    }

    if (els.reportBtn) els.reportBtn.addEventListener('click', openReport);
    if (els.reportDialog) {
      if (els.reportClose) els.reportClose.addEventListener('click', function () { closeDialog(els.reportDialog); });
      els.reportDialog.addEventListener('click', function (e) { if (e.target === els.reportDialog) closeDialog(els.reportDialog); });
      if (els.reportPrev) els.reportPrev.addEventListener('click', function () { stepReportMonth(-1); });
      if (els.reportNext) els.reportNext.addEventListener('click', function () { stepReportMonth(1); });
    }

    if (els.settingsBtn) els.settingsBtn.addEventListener('click', openSettings);
    if (els.settingsDialog) {
      if (els.settingsClose) els.settingsClose.addEventListener('click', closeSettings);
      if (els.settingsDone) els.settingsDone.addEventListener('click', closeSettings);
      els.settingsDialog.addEventListener('click', function (e) { if (e.target === els.settingsDialog) closeSettings(); });
    }
    if (els.lockSaveBtn) els.lockSaveBtn.addEventListener('click', saveLockFromSettings);
    if (els.lockDisableBtn) els.lockDisableBtn.addEventListener('click', disableLockFromSettings);
    if (els.lockBioBtn) els.lockBioBtn.addEventListener('click', toggleBioFromSettings);
    if (els.lockUnlockBtn) els.lockUnlockBtn.addEventListener('click', tryUnlockWithPin);
    if (els.lockBioUnlock) els.lockBioUnlock.addEventListener('click', tryUnlockWithBio);
    if (els.lockPinInput) {
      els.lockPinInput.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') { e.preventDefault(); tryUnlockWithPin(); }
      });
      els.lockPinInput.addEventListener('input', function () {
        els.lockPinInput.value = els.lockPinInput.value.replace(/\D+/g, '').slice(0, 8);
      });
    }
    if (els.lockPin1) els.lockPin1.addEventListener('input', function () { els.lockPin1.value = els.lockPin1.value.replace(/\D+/g, '').slice(0, 8); });
    if (els.lockPin2) els.lockPin2.addEventListener('input', function () { els.lockPin2.value = els.lockPin2.value.replace(/\D+/g, '').slice(0, 8); });
    if (els.lockOldPin) els.lockOldPin.addEventListener('input', function () { els.lockOldPin.value = els.lockOldPin.value.replace(/\D+/g, '').slice(0, 8); });

    // Xuất lịch .ics & thông báo nhắc hẹn (OneSignal)
    if (els.agendaExportIcs) els.agendaExportIcs.addEventListener('click', downloadUpcomingIcs);
    if (els.notifyEnableBtn) els.notifyEnableBtn.addEventListener('click', enableNotifications);
    if (els.notifyDisableBtn) els.notifyDisableBtn.addEventListener('click', disableNotifications);

    // Giờ gửi thông báo nhắc hẹn
    [els.remind1On, els.remind2On].forEach(function (el) {
      if (el) el.addEventListener('change', function () { setRemindRowState(); setRemindError(''); });
    });
    if (els.remindSaveBtn) els.remindSaveBtn.addEventListener('click', saveRemindSettings);
  }

  function bindAlbumEvents() {
    if (els.albumsRefresh) {
      els.albumsRefresh.addEventListener('click', function () { syncAlbums(true); });
    }
    if (els.albumSearch) {
      els.albumSearch.addEventListener('input', function () { renderAlbums(); });
    }
    if (els.viewAlbums) {
      els.viewAlbums.addEventListener('click', function (e) {
        var t = e.target && e.target.closest ? e.target.closest('[data-action]') : null;
        if (!t) return;
        var action = t.getAttribute('data-action');
        if (action === 'retry-albums') {
          syncAlbums(true);
        } else if (action === 'clear-album-search') {
          if (els.albumSearch) els.albumSearch.value = '';
          renderAlbums();
          if (els.albumSearch) els.albumSearch.focus();
        }
      });
    }
    if (els.albumGrid) {
      els.albumGrid.addEventListener('click', function (e) {
        var t = e.target && e.target.closest ? e.target.closest('[data-action]') : null;
        if (!t) return;
        var action = t.getAttribute('data-action');
        var card = t.closest('[data-album-id]');
        var a = card ? findAlbum(card.getAttribute('data-album-id')) : null;
        if (!a) return;
        if (action === 'copy-album-link') {
          copyAlbumClientLink(a);
        } else if (action === 'open-album') {
          openAlbumDetail(a.id);
        }
      });
      // Ảnh bìa lỗi: thử ảnh dự phòng (/api/thumb), vẫn lỗi thì bỏ ảnh để hiện chữ cái đầu
      els.albumGrid.addEventListener('error', function (e) {
        var img = e.target;
        if (!img || img.tagName !== 'IMG' || !img.classList || !img.classList.contains('album-card__img')) return;
        var fb = img.getAttribute('data-fallback');
        if (fb && img.getAttribute('data-fb') !== '1') {
          img.setAttribute('data-fb', '1');
          img.src = fb;
          return;
        }
        if (img.parentNode) img.parentNode.removeChild(img);
      }, true);
    }

    // Hộp thoại chi tiết album
    if (els.albumDialog) {
      if (els.albumDialogClose) {
        els.albumDialogClose.addEventListener('click', closeAlbumDetail);
      }
      els.albumDialog.addEventListener('click', function (e) {
        if (e.target === els.albumDialog) closeAlbumDetail();
      });
      els.albumDialog.addEventListener('close', resetAlbumDialog);
      if (els.albumCopyLink) {
        els.albumCopyLink.addEventListener('click', function () {
          var val = els.albumClientLink ? els.albumClientLink.value : '';
          if (val) copyText(val, 'Đã sao chép link album gửi khách.');
        });
      }
      if (els.albumShare) els.albumShare.addEventListener('click', shareCurrentAlbum);
      if (els.albumMessage) els.albumMessage.addEventListener('click', copyAlbumMessage);
      if (els.albumZip) els.albumZip.addEventListener('click', downloadAlbumZip);
      if (els.albumTabPhotos) {
        els.albumTabPhotos.addEventListener('click', function () { setAlbumDetailTab('photos'); });
      }
      if (els.albumTabNotes) {
        els.albumTabNotes.addEventListener('click', function () { setAlbumDetailTab('notes'); });
      }
      if (els.albumCopyNames) {
        els.albumCopyNames.addEventListener('click', copyAlbumFileNames);
      }
      if (els.albumDelete) {
        els.albumDelete.addEventListener('click', deleteCurrentAlbum);
      }
      bindPhotoGrid(els.albumPhotos, 'open-photo', 'retry-album-photos', function () {
        var a = findAlbum(albumDetail.id);
        if (a) loadAlbumPhotos(a, albumDetail.token);
      }, function (index) {
        openLightbox(albumDetail.photos, index);
      });
      bindPhotoGrid(els.albumNotes, 'open-note-photo', 'retry-album-notes', function () {
        var a = findAlbum(albumDetail.id);
        if (a) loadAlbumNotes(a, albumDetail.token);
      }, function (index) {
        openLightbox(albumDetail.notes, index);
      });
    }

    // Xem ảnh lớn
    if (els.photoDialog) {
      if (els.photoClose) els.photoClose.addEventListener('click', function () { closeDialog(els.photoDialog); });
      if (els.photoPrev) els.photoPrev.addEventListener('click', function () { lightboxStep(-1); });
      if (els.photoNext) els.photoNext.addEventListener('click', function () { lightboxStep(1); });
      els.photoDialog.addEventListener('click', function (e) {
        if (e.target === els.photoDialog) closeDialog(els.photoDialog);
      });
      var lbX = 0, lbY = 0;
      els.photoDialog.addEventListener('touchstart', function (e) {
        if (e.touches && e.touches.length === 1) { lbX = e.touches[0].clientX; lbY = e.touches[0].clientY; }
      }, { passive: true });
      els.photoDialog.addEventListener('touchend', function (e) {
        if (!e.changedTouches || !e.changedTouches.length) return;
        var dx = e.changedTouches[0].clientX - lbX;
        var dy = e.changedTouches[0].clientY - lbY;
        if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.4) lightboxStep(dx < 0 ? 1 : -1);
      }, { passive: true });
    }

    document.addEventListener('keydown', function (e) {
      if (!els.photoDialog || !els.photoDialog.open) return;
      if (e.key === 'ArrowLeft') { e.preventDefault(); lightboxStep(-1); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); lightboxStep(1); }
    });
  }

  // Gắn sự kiện cho hộp thoại thêm lịch hẹn và tạo album
  function bindCreateEvents() {
    if (els.scheduleAdd) els.scheduleAdd.addEventListener('click', function () { openEventDialog(); });
    if (els.eventDialog) {
      if (els.eventDialogClose) els.eventDialogClose.addEventListener('click', closeEventDialog);
      if (els.eventCancel) els.eventCancel.addEventListener('click', closeEventDialog);
      els.eventDialog.addEventListener('click', function (e) {
        if (e.target === els.eventDialog) closeEventDialog();
      });
      els.eventDialog.addEventListener('close', function () { setEventSubmitting(false); });
      if (els.eventForm) els.eventForm.addEventListener('submit', submitEvent);
      if (els.evDate) {
        els.evDate.addEventListener('input', updateEventLunarHint);
        els.evDate.addEventListener('change', updateEventLunarHint);
      }
      var moneyInputs = [els.evTotal, els.evDeposit, els.evExtra];
      for (var i = 0; i < moneyInputs.length; i++) {
        if (moneyInputs[i]) {
          moneyInputs[i].addEventListener('input', updateEventMoneyPreview);
          moneyInputs[i].addEventListener('change', updateEventMoneyPreview);
        }
      }
    }

    if (els.albumsAdd) els.albumsAdd.addEventListener('click', openAlbumCreateDialog);
    if (els.albumCreateDialog) {
      if (els.albumCreateClose) els.albumCreateClose.addEventListener('click', closeAlbumCreateDialog);
      if (els.albumCreateCancel) els.albumCreateCancel.addEventListener('click', closeAlbumCreateDialog);
      if (els.albumCreateDone) els.albumCreateDone.addEventListener('click', closeAlbumCreateDialog);
      els.albumCreateDialog.addEventListener('click', function (e) {
        if (e.target === els.albumCreateDialog) closeAlbumCreateDialog();
      });
      els.albumCreateDialog.addEventListener('close', function () { setAlbumCreating(false); });
      if (els.albumCreateForm) els.albumCreateForm.addEventListener('submit', submitAlbumCreate);
      if (els.albumResultCopy) {
        els.albumResultCopy.addEventListener('click', function () {
          if (lastCreatedAlbum && lastCreatedAlbum.link) {
            copyText(lastCreatedAlbum.link, 'Đã sao chép link album gửi khách.');
          }
        });
      }
    }
  }

  // Gắn sự kiện cho lưới ảnh (ảnh đã chọn / ghi chú): mở ảnh lớn, thử lại, ảnh dự phòng
  function bindPhotoGrid(container, openAction, retryAction, onRetry, onOpen) {
    if (!container) return;
    container.addEventListener('click', function (e) {
      var t = e.target && e.target.closest ? e.target.closest('[data-action]') : null;
      if (!t) return;
      var action = t.getAttribute('data-action');
      if (action === retryAction) {
        onRetry();
      } else if (action === openAction) {
        onOpen(Number(t.getAttribute('data-index')) || 0);
      }
    });
    container.addEventListener('error', function (e) {
      var img = e.target;
      if (!img || img.tagName !== 'IMG') return;
      var fb = img.getAttribute('data-fallback');
      if (fb && img.getAttribute('data-fb') !== '1') {
        img.setAttribute('data-fb', '1');
        img.src = fb;
        return;
      }
      if (img.parentNode) img.parentNode.removeChild(img);
    }, true);
  }

  /* ------------------------------ Khởi động ------------------------------ */

  function init() {
    state.standalone = isStandalone();
    initTheme();
    updateInstallUI();
    bindEvents();
    refreshNow();
    window.setInterval(refreshNow, 250);

    // Lịch làm việc CRM: hiển thị bản lưu tạm (nếu có) rồi đồng bộ mới
    loadCrmCache();
    if (crm.loadedAt) {
      crm.status = 'ready';
      buildCalendar();
    }
    updateScheduleUI();
    syncSchedule(false);
    updateReminder();
    window.setInterval(function () {
      if (!document.hidden) maybeSyncSchedule();
    }, 60000);

    // Album CRM: hiển thị bản lưu tạm (nếu có) rồi đồng bộ mới
    loadAlbumCache();
    updateAlbumsUI();
    maybeSyncAlbums();
    window.setInterval(function () {
      if (!document.hidden) maybeSyncAlbums();
    }, 60000);

    // Màn hình theo hash (#album, #them-lich) — mặc định là Lịch
    applyView(viewFromHash(), true);
    if (String(window.location.hash || '').toLowerCase() === '#them-lich') {
      try { window.history.replaceState(null, '', '#lich'); } catch (e) { /* bỏ qua */ }
      openEventDialog();
    }

    // Khoá ứng dụng (nếu đã bật mã PIN): che toàn bộ nội dung cho tới khi mở khoá
    if (loadLockCfg()) showLockScreen();

    // Thông báo nhắc hẹn OneSignal (chỉ khởi động khi có App ID trong meta onesignal-app-id)
    initOneSignal();

    if (document.readyState === 'complete') registerServiceWorker();
    else window.addEventListener('load', registerServiceWorker);
  }

  init();
})();
