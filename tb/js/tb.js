/* Trợ lý Nhắc việc – logic ứng dụng (PWA, giọng nói, thông báo OneSignal)
   Không phụ thuộc thư viện ngoài (ngoài OneSignal Web SDK tự host). */
(function () {
  'use strict';

  /* ============================== Tiện ích ============================== */

  function $(id) { return document.getElementById(id); }
  function cleanStr(v) { return v == null ? '' : String(v).trim(); }
  function escHtml(v) {
    return String(v == null ? '' : v).replace(/[&<>"']/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
  }
  function pad2(n) { return n < 10 ? '0' + n : '' + n; }
  function randId(len) {
    len = len || 8;
    var chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
    var s = '';
    for (var i = 0; i < len; i++) s += chars.charAt(Math.floor(Math.random() * chars.length));
    return s;
  }
  function dateKey(d) {
    d = d instanceof Date ? d : new Date(d);
    return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
  }
  function fmtTime(ms) {
    var d = ms instanceof Date ? ms : new Date(ms);
    return pad2(d.getHours()) + ':' + pad2(d.getMinutes());
  }
  function fmtDateShort(ms) {
    var d = ms instanceof Date ? ms : new Date(ms);
    return pad2(d.getDate()) + '/' + pad2(d.getMonth() + 1) + '/' + d.getFullYear();
  }
  function weekdayVi(d) {
    var w = ['Chủ nhật', 'Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7'];
    return w[d.getDay()];
  }
  function fmtDateLong(ms) {
    var d = ms instanceof Date ? ms : new Date(ms);
    return weekdayVi(d) + ', ' + fmtDateShort(d);
  }
  function dayDiffFromToday(ms) {
    var d = ms instanceof Date ? ms : new Date(ms);
    var t = new Date();
    var a = new Date(t.getFullYear(), t.getMonth(), t.getDate()).getTime();
    var b = new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
    return Math.round((b - a) / 86400000);
  }
  function relativeLabel(ms) {
    var diff = dayDiffFromToday(ms);
    if (diff === 0) return 'Hôm nay';
    if (diff === 1) return 'Ngày mai';
    if (diff === 2) return 'Ngày kia';
    if (diff === -1) return 'Hôm qua';
    if (diff < 0) return 'Quá hạn · ' + fmtDateShort(ms);
    var d = new Date(ms);
    return weekdayVi(d) + ', ' + pad2(d.getDate()) + '/' + pad2(d.getMonth() + 1);
  }
  function fmtRemind(min) {
    min = Math.round(Number(min) || 0);
    if (min <= 0) return 'đúng giờ';
    var d = Math.floor(min / 1440), h = Math.floor((min % 1440) / 60), mi = min % 60;
    var parts = [];
    if (d) parts.push(d + ' ngày');
    if (h) parts.push(h + ' giờ');
    if (mi) parts.push(mi + ' phút');
    return 'trước ' + parts.join(' ');
  }
  function toDateInputValue(ms) {
    var d = ms instanceof Date ? ms : new Date(ms);
    return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
  }
  function toTimeInputValue(ms) {
    var d = ms instanceof Date ? ms : new Date(ms);
    return pad2(d.getHours()) + ':' + pad2(d.getMinutes());
  }
  function localDateFromInputs(dv, tv) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(dv) || !/^\d{2}:\d{2}$/.test(tv)) return null;
    var dp = dv.split('-'), tp = tv.split(':');
    var y = Number(dp[0]), mo = Number(dp[1]), da = Number(dp[2]), hh = Number(tp[0]), mi = Number(tp[1]);
    var d = new Date(y, mo - 1, da, hh, mi, 0, 0);
    if (d.getFullYear() !== y || d.getMonth() !== mo - 1 || d.getDate() !== da || d.getHours() !== hh || d.getMinutes() !== mi) return null;
    return d;
  }

  var store = {
    get: function (k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { window.localStorage.setItem(k, v); return true; } catch (e) { return false; } }
  };

  var toastTimer = 0;
  function showToast(msg) {
    var t = $('toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('is-show'); }, 3200);
  }

  /* ============================== Cấu hình / trạng thái ============================== */

  var TASKS_KEY = 'tb-tasks-v1';
  var SETTINGS_KEY = 'tb-settings-v1';
  var FIRED_KEY = 'tb-fired-v1';
  var DEVICE_KEY = 'tb-device-id-v1';
  var IOS_HINT_KEY = 'tb-ios-hint-dismissed';
  var REMIND_MAX = 20160;

  var DEFAULT_SETTINGS = { theme: 'auto', ttsEnabled: true, voiceURI: '', rate: 0.95, pitch: 1, serverSync: true, syncAt: 0, syncError: '' };
  var settings = Object.assign({}, DEFAULT_SETTINGS);
  var tasks = [];
  var fired = {};
  var currentTab = 'today';
  var listening = false;
  var rec = null;
  var recState = { finalText: '', interimText: '', gotFinal: false, hadError: false };
  var parseCtx = { editingId: null, source: '' };
  var alarmQueue = [];
  var currentAlarm = null;
  var alarmTimer = 0;
  var syncState = { busy: false, timer: 0, pending: false, lastAt: 0, lastError: '' };

  function getOwner() {
    var email = cleanStr(store.get('admin_email')).toLowerCase();
    if (email && email.indexOf('@') > 0) return email;
    var dev = cleanStr(store.get(DEVICE_KEY));
    if (!dev) {
      dev = 'device-' + randId(12);
      store.set(DEVICE_KEY, dev);
    }
    return dev;
  }
  function externalIdFor(owner) { return 'tb:' + owner; }

  function loadSettings() {
    try {
      var raw = store.get(SETTINGS_KEY);
      var o = raw ? JSON.parse(raw) : {};
      if (o && typeof o === 'object') settings = Object.assign({}, DEFAULT_SETTINGS, o);
    } catch (e) { settings = Object.assign({}, DEFAULT_SETTINGS); }
    settings.rate = Math.max(0.6, Math.min(1.4, Number(settings.rate) || 0.95));
    settings.pitch = Math.max(0.5, Math.min(1.6, Number(settings.pitch) || 1));
  }
  function saveSettings() {
    store.set(SETTINGS_KEY, JSON.stringify(settings));
  }
  function loadTasks() {
    tasks = [];
    try {
      var raw = store.get(TASKS_KEY);
      var arr = raw ? JSON.parse(raw) : [];
      if (Array.isArray(arr)) {
        arr.forEach(function (t) {
          if (!t || typeof t !== 'object') return;
          var due = Number(t.dueAt);
          if (!isFinite(due)) return;
          var rb = Math.max(0, Math.min(REMIND_MAX, Math.round(Number(t.remindBefore) || 0)));
          var na = Number(t.notifyAt);
          if (!isFinite(na)) na = due - rb * 60000;
          tasks.push({
            id: cleanStr(t.id) || ('t-' + due.toString(36) + '-' + randId(4)),
            title: cleanStr(t.title) || 'Công việc',
            dueAt: due, notifyAt: na, remindBefore: rb,
            done: !!t.done, createdAt: Number(t.createdAt) || Date.now(), updatedAt: Number(t.updatedAt) || Date.now()
          });
        });
      }
    } catch (e) { tasks = []; }
  }
  function saveTasks() { store.set(TASKS_KEY, JSON.stringify(tasks)); }
  function loadFired() {
    fired = {};
    try {
      var raw = store.get(FIRED_KEY);
      var o = raw ? JSON.parse(raw) : {};
      if (o && typeof o === 'object') fired = o;
    } catch (e) { fired = {}; }
  }
  function saveFired() { store.set(FIRED_KEY, JSON.stringify(fired)); }
  function pruneFired() {
    var cutoff = Date.now() - 3 * 86400000;
    var changed = false;
    Object.keys(fired).forEach(function (k) {
      if (!(Number(fired[k]) > cutoff)) { delete fired[k]; changed = true; }
    });
    if (changed) saveFired();
  }
  function taskById(id) {
    for (var i = 0; i < tasks.length; i++) if (tasks[i].id === id) return tasks[i];
    return null;
  }

  /* ============================== Phần tử DOM ============================== */

  var els = {
    clockTime: $('clockTime'), clockDate: $('clockDate'), themeBtn: $('themeBtn'), settingsBtn: $('settingsBtn'),
    iosHint: $('iosHint'), iosHintOk: $('iosHintOk'),
    pushPill: $('pushPill'), pushDot: $('pushDot'), pushPillText: $('pushPillText'),
    voicePill: $('voicePill'), voiceDot: $('voiceDot'), voicePillText: $('voicePillText'),
    syncPill: $('syncPill'), syncDot: $('syncDot'), syncPillText: $('syncPillText'),
    netDot: $('netDot'), heroStatusText: $('heroStatusText'),
    micBtn: $('micBtn'), micTitle: $('micTitle'), micSub: $('micSub'),
    transcriptBox: $('transcriptBox'), transcriptText: $('transcriptText'), voiceError: $('voiceError'),
    manualForm: $('manualForm'), manualInput: $('manualInput'), parseBtn: $('parseBtn'),
    parseCard: $('parseCard'), parseHeading: $('parseHeading'), parseClose: $('parseClose'),
    pvTitle: $('pvTitle'), pvDate: $('pvDate'), pvTime: $('pvTime'), pvRemind: $('pvRemind'),
    pvCustomWrap: $('pvCustomWrap'), pvCustomNum: $('pvCustomNum'), pvCustomUnit: $('pvCustomUnit'),
    pvSummary: $('pvSummary'), pvWarnings: $('pvWarnings'), pvError: $('pvError'),
    pvSave: $('pvSave'), pvCancel: $('pvCancel'),
    tabToday: $('tabToday'), tabUpcoming: $('tabUpcoming'), tabDone: $('tabDone'),
    cntToday: $('cntToday'), cntUpcoming: $('cntUpcoming'), cntDone: $('cntDone'),
    taskList: $('taskList'), taskEmpty: $('taskEmpty'), emptyTitle: $('emptyTitle'), emptyText: $('emptyText'),
    alarmDialog: $('alarmDialog'), alarmEyebrow: $('alarmEyebrow'), alarmTime: $('alarmTime'), alarmDate: $('alarmDate'),
    alarmTitle: $('alarmTitle'), alarmNote: $('alarmNote'), alarmDone: $('alarmDone'),
    alarmSnooze5: $('alarmSnooze5'), alarmSnooze10: $('alarmSnooze10'), alarmSpeak: $('alarmSpeak'), alarmClose: $('alarmClose'),
    settingsDialog: $('settingsDialog'), settingsClose: $('settingsClose'), settingsDone: $('settingsDone'),
    setTts: $('setTts'), setVoice: $('setVoice'), setPitch: $('setPitch'), setRate: $('setRate'), setRateVal: $('setRateVal'),
    voiceStatus: $('voiceStatus'), voiceTestBtn: $('voiceTestBtn'),
    pushStatus: $('pushStatus'), pushEnableBtn: $('pushEnableBtn'), pushDisableBtn: $('pushDisableBtn'),
    pushError: $('pushError'), pushOwner: $('pushOwner'),
    syncStatus: $('syncStatus'), setSync: $('setSync'), syncNowBtn: $('syncNowBtn'),
    settingsOwner: $('settingsOwner'), themeColorMeta: $('themeColorMeta')
  };

  /* ============================== Giao diện sáng/tối ============================== */

  function effectiveTheme() {
    if (settings.theme === 'light' || settings.theme === 'dark') return settings.theme;
    try { return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'; } catch (e) { return 'light'; }
  }
  function applyTheme() {
    var t = effectiveTheme();
    document.documentElement.setAttribute('data-theme', t);
    if (els.themeColorMeta) els.themeColorMeta.setAttribute('content', t === 'dark' ? '#120f14' : '#f7f1e4');
  }
  function toggleTheme() {
    var cur = effectiveTheme();
    settings.theme = cur === 'dark' ? 'light' : 'dark';
    saveSettings();
    applyTheme();
    showToast(settings.theme === 'dark' ? 'Đã chuyển giao diện tối' : 'Đã chuyển giao diện sáng');
  }

  /* ============================== Giọng đọc (TTS) ============================== */

  var voices = [];
  var speechUnlocked = false;

  function getSynth() {
    try { return ('speechSynthesis' in window) ? window.speechSynthesis : null; } catch (e) { return null; }
  }
  function loadVoices() {
    var synth = getSynth();
    if (!synth) { voices = []; populateVoiceSelect(); refreshVoiceStatus(); return; }
    try { voices = synth.getVoices() || []; } catch (e) { voices = []; }
    populateVoiceSelect();
    refreshVoiceStatus();
  }
  var ONLINE_VOICE_ID = 'online:vi';
  function isOnlineVoice() { return settings.voiceURI === ONLINE_VOICE_ID; }
  function viVoiceScore(v) {
    var s = 0;
    var lang = String(v.lang || '').toLowerCase();
    var name = String(v.name || '').toLowerCase();
    var isViName = /vietnam|tiếng việt|tieng viet|vietnamese/.test(name);
    // Tránh nhận nhầm giọng tiếng Anh (vd Microsoft David - English) là giọng Việt
    if (!isViName && /english|united states|french|german|spanish|japanese|korean|chinese|portuguese|russian|italian/.test(name)) return 0;
    if (/^vi[-_]vn/.test(lang)) s += 10;
    else if (/^vi\b/.test(lang)) s += 8;
    if (isViName) s += 5;
    if (v.localService) s += 1;
    return s;
  }
  function viVoices() {
    return voices.filter(function (v) { return viVoiceScore(v) > 0; })
      .sort(function (a, b) { return viVoiceScore(b) - viVoiceScore(a); });
  }
  function populateVoiceSelect() {
    if (!els.setVoice) return;
    var sel = els.setVoice;
    var prev = settings.voiceURI || sel.value || '';
    var html = '<option value="">Tự động (ưu tiên tiếng Việt)</option>';
    html += '<optgroup label="Giọng online (cần mạng)">' +
      '<option value="' + ONLINE_VOICE_ID + '">Giọng online tiếng Việt – Google (nữ, rõ, cần mạng)</option>' +
      '</optgroup>';
    var vis = viVoices();
    var others = voices.filter(function (v) { return viVoiceScore(v) === 0; });
    if (vis.length) {
      html += '<optgroup label="Tiếng Việt (giọng máy)">';
      vis.forEach(function (v) { html += '<option value="' + escHtml(v.voiceURI) + '">' + escHtml(v.name + ' (' + v.lang + ')') + '</option>'; });
      html += '</optgroup>';
    }
    if (others.length) {
      html += '<optgroup label="Ngôn ngữ khác">';
      others.slice(0, 40).forEach(function (v) { html += '<option value="' + escHtml(v.voiceURI) + '">' + escHtml(v.name + ' (' + v.lang + ')') + '</option>'; });
      html += '</optgroup>';
    }
    sel.innerHTML = html;
    var exists = false;
    for (var i = 0; i < sel.options.length; i++) if (sel.options[i].value === prev) { exists = true; break; }
    sel.value = exists ? prev : '';
  }
  function pickVoice() {
    if (!voices.length) loadVoices();
    if (settings.voiceURI) {
      for (var i = 0; i < voices.length; i++) if (voices[i].voiceURI === settings.voiceURI) return voices[i];
    }
    var vis = viVoices();
    return vis.length ? vis[0] : null;
  }
  function speechAvailable() { return !!getSynth() && (typeof window.SpeechSynthesisUtterance === 'function'); }
  function pitchLabel(v) {
    v = Number(v) || 1;
    if (v <= 0.78) return 'Rất trầm / chậm';
    if (v < 0.95) return 'Trầm ấm';
    if (v <= 1.05) return 'Tự nhiên';
    if (v < 1.3) return 'Trong trẻo';
    return 'Cao, rõ';
  }
  function refreshVoiceStatus() {
    var synthOk = speechAvailable();
    var vis = viVoices();
    var enabled = !!settings.ttsEnabled;
    var status;
    if (enabled && isOnlineVoice()) {
      status = 'Đang dùng giọng online tiếng Việt (Google) — cần mạng; khi offline tự chuyển giọng máy nếu có.';
      if (els.voiceStatus) els.voiceStatus.textContent = status;
      if (els.voiceDot) els.voiceDot.classList.toggle('is-off', navigator.onLine === false);
      if (els.voicePillText) els.voicePillText.textContent = navigator.onLine === false ? 'Online (off)' : 'Online';
      return;
    }
    if (!synthOk && !isOnlineVoice()) status = 'Thiết bị/trình duyệt không hỗ trợ đọc to (Web Speech).';
    else if (!enabled) status = 'Đang tắt giọng đọc.';
    else if (vis.length) {
      var chosen = pickVoice();
      status = 'Có ' + vis.length + ' giọng tiếng Việt trên máy — dùng: ' + (chosen ? chosen.name : vis[0].name) + ' · kiểu ' + pitchLabel(settings.pitch) + '.';
    } else status = 'Sẵn sàng (dùng giọng tiếng Việt mặc định của máy khi đọc; có thể thêm giọng trong Cài đặt máy).';
    if (els.voiceStatus) els.voiceStatus.textContent = status;
    if (els.voiceDot) els.voiceDot.classList.toggle('is-off', !enabled || !synthOk);
    if (els.voicePillText) els.voicePillText.textContent = !synthOk ? 'Không hỗ trợ' : (!enabled ? 'Tắt' : (vis.length ? 'Tiếng Việt' : 'Sẵn sàng'));
  }
  var ttsAudio = null;
  function getTtsAudio() {
    if (!ttsAudio) {
      try { ttsAudio = new Audio(); ttsAudio.preload = 'auto'; } catch (e) { ttsAudio = null; }
    }
    return ttsAudio;
  }
  function unlockTtsAudio() {
    var a = getTtsAudio();
    if (!a || a.getAttribute('data-unlocked') === '1') return;
    try {
      a.setAttribute('data-unlocked', '1');
      a.src = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAgD4AAAB9AAACABAAZGF0YQAAAAA=';
      a.volume = 0.01;
      var p = a.play();
      if (p && typeof p.catch === 'function') p.catch(function () {});
    } catch (e) {}
  }
  function speakOnline(text, opts) {
    var a = getTtsAudio();
    if (!a || typeof window.Audio !== 'function') return false;
    opts = opts || {};
    var phrase = String(text == null ? '' : text).slice(0, 190);
    if (!phrase) { if (opts.onend) opts.onend(); return false; }
    var done = false;
    function finish(ok) {
      if (done) return;
      done = true;
      if (ok) { if (opts.onstart) opts.onstart(); if (opts.onend) opts.onend(); }
    }
    function fallback() {
      if (done) return;
      done = true;
      speakSystem(text, opts);
    }
    try { a.pause(); } catch (e) {}
    a.onended = function () { finish(true); };
    a.onerror = fallback;
    try { a.volume = 1; a.playbackRate = Math.max(0.6, Math.min(1.4, Number(opts.rate) || settings.rate || 0.95)); a.preservesPitch = true; } catch (e) {}
    try {
      a.src = '/api/tts?text=' + encodeURIComponent(phrase);
      var p = a.play();
      if (p && typeof p.then === 'function') {
        p.then(function () { if (opts.onstart) opts.onstart(); }).catch(function () { fallback(); });
      } else if (opts.onstart) opts.onstart();
      return true;
    } catch (e) {
      fallback();
      return false;
    }
  }
  function speak(text, opts) {
    opts = opts || {};
    if (isOnlineVoice() && navigator.onLine !== false) {
      if (speakOnline(text, opts)) return true;
    }
    return speakSystem(text, opts);
  }
  function speakSystem(text, opts) {
    opts = opts || {};
    var synth = getSynth();
    if (!synth || typeof window.SpeechSynthesisUtterance !== 'function') {
      if (opts.onend) opts.onend();
      return false;
    }
    try { synth.cancel(); } catch (e) {}
    try {
      var u = new window.SpeechSynthesisUtterance(String(text));
      u.lang = 'vi-VN';
      var v = pickVoice();
      if (v) { u.voice = v; u.lang = v.lang || 'vi-VN'; }
      u.rate = Math.max(0.6, Math.min(1.4, Number(opts.rate) || settings.rate || 0.95));
      u.pitch = Math.max(0.5, Math.min(1.6, Number(opts.pitch) || settings.pitch || 1));
      u.volume = 1;
      u.onstart = function () { if (opts.onstart) opts.onstart(); };
      u.onend = function () { if (opts.onend) opts.onend(); };
      u.onerror = function () { if (opts.onend) opts.onend(); };
      synth.speak(u);
      speechUnlocked = true;
      return true;
    } catch (e) {
      if (opts.onend) opts.onend();
      return false;
    }
  }
  function unlockSpeechOnce() {
    if (speechUnlocked) return;
    var synth = getSynth();
    if (!synth) return;
    speechUnlocked = true;
    try {
      var u = new window.SpeechSynthesisUtterance(' ');
      u.lang = 'vi-VN';
      u.volume = 0.01;
      synth.speak(u);
    } catch (e) {}
  }
  function speakTaskPhrase(task, prefix) {
    if (!task) return '';
    var when = ' lúc ' + fmtTime(task.dueAt) + ' ' + relativeLabel(task.dueAt).toLowerCase();
    if (prefix === 'alarm') {
      if (task.remindBefore > 0) {
        return 'Sắp đến giờ: ' + task.title + '.' + when + '.';
      }
      return 'Đã đến giờ: ' + task.title + '.';
    }
    if (prefix === 'saved') {
      return 'Đã đặt nhắc lúc ' + fmtTime(task.dueAt) + ' ' + relativeLabel(task.dueAt).toLowerCase() +
        (task.remindBefore > 0 ? ', ' + fmtRemind(task.remindBefore) : '') + ': ' + task.title + '.';
    }
    return 'Nhắc việc: ' + task.title + '.' + when + '.';
  }
  function speakTask(task, prefix) {
    if (!settings.ttsEnabled || !task) return false;
    return speak(speakTaskPhrase(task, prefix || 'read'));
  }

  /* ============================== OneSignal (thông báo đẩy) ============================== */

  var OS = { appId: '', os: null, ready: false, sdkLoaded: false, initError: '', permission: false, permissionNative: '', subscribed: false, busy: false, linkedId: '' };

  function osHostname() { try { return String(window.location.hostname || '').toLowerCase(); } catch (e) { return ''; } }
  function osLocalhost() { var h = osHostname(); return h === 'localhost' || h === '127.0.0.1' || h === '[::1]'; }
  function osHostOk() { var h = osHostname(); return h === 'chonanhnhanh.vn' || h === 'www.chonanhnhanh.vn' || osLocalhost(); }
  function osSupported() {
    var secure = false;
    try { secure = window.isSecureContext === true; } catch (e) {}
    if (!secure) { try { secure = location.protocol === 'https:' || osLocalhost(); } catch (e) {} }
    return secure && typeof window.Notification === 'function' && 'serviceWorker' in navigator && 'PushManager' in window;
  }
  function osIsIOSNonStandalone() {
    var ua = navigator.userAgent || '';
    var ios = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    var standalone = false;
    try { standalone = (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true; } catch (e) {}
    return ios && !standalone;
  }
  function getOneSignalAppId() {
    try {
      var meta = document.querySelector('meta[name="onesignal-app-id"]');
      return meta ? cleanStr(meta.getAttribute('content')) : '';
    } catch (e) { return ''; }
  }
  function setPushError(msg) {
    if (!els.pushError) return;
    if (msg) { els.pushError.textContent = msg; els.pushError.hidden = false; }
    else { els.pushError.textContent = ''; els.pushError.hidden = true; }
  }
  function syncOsState() {
    var os = OS.os;
    if (!os) return;
    try {
      OS.permission = !!os.Notifications.permission;
      OS.permissionNative = cleanStr(os.Notifications.permissionNative);
      var ps = os.User && os.User.PushSubscription;
      OS.subscribed = !!(ps && ps.optedIn === true && OS.permission);
    } catch (e) {}
  }
  function linkOneSignal() {
    if (!OS.ready || !OS.os) return;
    var ext = externalIdFor(getOwner());
    if (OS.linkedId === ext) return;
    OS.linkedId = ext;
    try {
      var p = OS.os.login(ext);
      if (p && typeof p.catch === 'function') p.catch(function () {});
    } catch (e) {}
  }
  function ensureOneSignalSdk() {
    if (OS.sdkLoaded || window.OneSignal) return;
    OS.sdkLoaded = true;
    var s = document.createElement('script');
    s.src = './vendor/onesignal/OneSignalSDK.page.es6.js?v=160902';
    s.async = true;
    s.setAttribute('data-onesignal-sdk', '1');
    s.onerror = function () { OS.initError = 'load'; OS.ready = false; refreshPushUI(); };
    document.head.appendChild(s);
  }
  function initOneSignal() {
    OS.appId = getOneSignalAppId();
    if (!OS.appId) { OS.initError = 'no-app-id'; refreshPushUI(); return; }
    if (!osHostOk()) { OS.initError = 'origin'; refreshPushUI(); return; }
    if (!osSupported()) { OS.initError = 'unsupported'; refreshPushUI(); return; }
    window.OneSignalDeferred = window.OneSignalDeferred || [];
    window.OneSignalDeferred.push(function (OneSignal) {
      var swPath = new URL('./tb-sw.js', window.location.href).pathname;
      var swScope = new URL('./', window.location.href).pathname;
      var initOpts = {
        appId: OS.appId,
        path: '/',
        serviceWorkerPath: swPath,
        serviceWorkerParam: { scope: swScope },
        serviceWorkerOverrideForTypical: true,
        welcomeNotification: { disable: true }
      };
      if (osLocalhost()) initOpts.allowLocalhostAsSecureOrigin = true;
      return Promise.resolve(OneSignal.init(initOpts)).then(function () {
        OS.ready = true;
        OS.os = OneSignal;
        OS.initError = '';
        linkOneSignal();
        syncOsState();
        try {
          OneSignal.Notifications.addEventListener('permissionChange', function () { syncOsState(); refreshPushUI(); });
          OneSignal.User.PushSubscription.addEventListener('change', function () { syncOsState(); refreshPushUI(); });
        } catch (e) {}
        refreshPushUI();
      }, function () {
        OS.ready = false;
        OS.initError = 'init';
        refreshPushUI();
      });
    });
    ensureOneSignalSdk();
    setTimeout(function () {
      if (!OS.ready && !OS.initError) { OS.initError = 'init'; refreshPushUI(); }
    }, 15000);
  }
  function pushStateInfo() {
    if (!OS.appId) return { key: 'no-app-id', text: 'Chưa cấu hình OneSignal App ID — thông báo đẩy đang tắt.', enable: false, disable: false, enableLabel: 'Bật thông báo' };
    if (!osHostOk()) return { key: 'origin', text: 'Thông báo đẩy chỉ hoạt động trên https://chonanhnhanh.vn (bản chạy chính thức).', enable: false, disable: false, enableLabel: 'Bật thông báo' };
    if (!osSupported()) {
      return {
        key: 'unsupported',
        text: osIsIOSNonStandalone()
          ? 'Trên iPhone/iPad hãy Thêm ứng dụng vào MH chính rồi mở từ đó để bật thông báo (cần iOS 16.4+).'
          : 'Thiết bị/trình duyệt này không hỗ trợ thông báo đẩy (cần HTTPS và trình duyệt có Web Push).',
        enable: false, disable: false, enableLabel: 'Bật thông báo'
      };
    }
    if (osIsIOSNonStandalone() && !OS.permission) {
      return { key: 'ios-install', text: 'Để nhận thông báo trên iPhone/iPad: Thêm ứng dụng vào MH chính, mở từ màn hình chính rồi bật thông báo tại đây.', enable: false, disable: false, enableLabel: 'Bật thông báo' };
    }
    if (OS.initError === 'load' || OS.initError === 'init') {
      return { key: 'init-error', text: 'Không khởi tạo được OneSignal. Kiểm tra kết nối mạng / CSP rồi tải lại trang.', enable: false, disable: false, enableLabel: 'Bật thông báo' };
    }
    if (!OS.ready) return { key: 'loading', text: 'Đang khởi tạo OneSignal…', enable: false, disable: false, enableLabel: 'Bật thông báo' };
    if (OS.permission && OS.subscribed) {
      return { key: 'on', text: 'Đang nhận thông báo đẩy trên thiết bị này (OneSignal).', enable: false, disable: true, enableLabel: 'Bật thông báo' };
    }
    if (OS.permissionNative === 'denied' || (typeof window.Notification !== 'undefined' && window.Notification.permission === 'denied')) {
      return { key: 'denied', text: 'Trình duyệt đang chặn quyền thông báo. Hãy mở cài đặt trang/ứng dụng và cho phép Thông báo.', enable: false, disable: false, enableLabel: 'Bật thông báo' };
    }
    if (OS.permission) {
      return { key: 'allowed-off', text: 'Đã cho phép thông báo nhưng thiết bị này đang tắt nhận push.', enable: true, disable: false, enableLabel: 'Bật lại thông báo' };
    }
    return { key: 'off', text: 'Chưa bật thông báo trên thiết bị này.', enable: true, disable: false, enableLabel: 'Bật thông báo trên thiết bị này' };
  }
  function refreshPushUI() {
    var info = pushStateInfo();
    if (els.pushStatus) els.pushStatus.textContent = info.text;
    if (els.pushEnableBtn) {
      els.pushEnableBtn.hidden = !info.enable;
      els.pushEnableBtn.disabled = !!OS.busy;
      els.pushEnableBtn.textContent = info.enableLabel;
    }
    if (els.pushDisableBtn) {
      els.pushDisableBtn.hidden = !info.disable;
      els.pushDisableBtn.disabled = !!OS.busy;
    }
    if (els.pushDot) els.pushDot.classList.toggle('is-off', info.key !== 'on');
    if (els.pushPillText) {
      els.pushPillText.textContent = info.key === 'on' ? 'Đang bật' : (info.key === 'no-app-id' || info.key === 'origin' ? 'Tắt' : (info.key === 'loading' ? 'Đang bật…' : 'Chưa bật'));
    }
    if (els.pushOwner) els.pushOwner.textContent = externalIdFor(getOwner());
    if (els.settingsOwner) els.settingsOwner.textContent = 'Tài khoản: ' + getOwner();
  }
  function enablePush() {
    if (!OS.appId || !osSupported() || !osHostOk()) { refreshPushUI(); return; }
    if (!OS.ready || !OS.os) { setPushError('OneSignal chưa sẵn sàng. Đợi vài giây rồi bấm lại (kiểm tra mạng / CSP nếu vẫn lỗi).'); refreshPushUI(); return; }
    setPushError('');
    OS.busy = true;
    refreshPushUI();
    var os = OS.os;
    Promise.resolve().then(function () {
      if (typeof window.Notification !== 'undefined' && window.Notification.permission === 'granted' &&
          os.User && os.User.PushSubscription && os.User.PushSubscription.optedIn === false) {
        return os.User.PushSubscription.optIn();
      }
      return os.Notifications.requestPermission();
    }).then(function () {
      OS.busy = false;
      linkOneSignal();
      syncOsState();
      refreshPushUI();
      if (OS.permission && OS.subscribed) showToast('Đã bật thông báo đẩy trên thiết bị này.');
      else if (OS.permissionNative === 'denied') setPushError('Trình duyệt đang chặn quyền thông báo — hãy cho phép trong cài đặt trang web/ứng dụng.');
      else if (!OS.subscribed) setPushError('Chưa đăng ký được thiết bị nhận thông báo. Hãy thử lại.');
    }, function () {
      OS.busy = false;
      refreshPushUI();
      setPushError('Không xin được quyền thông báo. Hãy thử lại và chọn “Cho phép”.');
    });
  }
  function disablePush() {
    if (!OS.ready || !OS.os) return;
    setPushError('');
    OS.busy = true;
    refreshPushUI();
    var os = OS.os;
    Promise.resolve().then(function () {
      if (os.User && os.User.PushSubscription && typeof os.User.PushSubscription.optOut === 'function') return os.User.PushSubscription.optOut();
    }).then(function () {
      OS.busy = false;
      syncOsState();
      refreshPushUI();
      showToast('Đã tắt thông báo trên thiết bị này (thiết bị khác không đổi).');
    }, function () {
      OS.busy = false;
      refreshPushUI();
      setPushError('Không tắt được thông báo. Thử lại nhé.');
    });
  }

  /* ============================== Nhận diện giọng nói ============================== */

  function showVoiceError(msg) {
    if (!els.voiceError) return;
    if (msg) { els.voiceError.textContent = msg; els.voiceError.hidden = false; }
    else { els.voiceError.textContent = ''; els.voiceError.hidden = true; }
  }
  function setListeningUI(on) {
    listening = !!on;
    if (els.micBtn) {
      els.micBtn.classList.toggle('is-listening', on);
      els.micBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
    }
    if (els.micTitle) els.micTitle.textContent = on ? 'Đang nghe…' : 'Nhấn để nói';
    if (els.micSub) els.micSub.textContent = on ? 'Hãy nói giờ và công việc, ví dụ: “7 giờ sáng mai đi chụp ảnh cưới”' : 'Ví dụ: “7 giờ sáng mai đi chụp ảnh cưới”';
    if (els.heroStatusText) els.heroStatusText.textContent = on ? 'Đang nghe bạn nói…' : (navigator.onLine === false ? 'Đang ngoại tuyến' : 'Sẵn sàng nghe bạn nói');
  }
  function toggleListening() {
    if (listening) {
      try { if (rec) rec.stop(); } catch (e) {}
      return;
    }
    showVoiceError('');
    unlockSpeechOnce();
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      showVoiceError('Trình duyệt này không hỗ trợ nhận diện giọng nói — bạn hãy gõ câu vào ô bên dưới (ví dụ: “7 giờ sáng mai đi chụp ảnh cưới”).');
      if (els.manualInput) els.manualInput.focus();
      return;
    }
    try {
      recState = { finalText: '', interimText: '', gotFinal: false, hadError: false };
      var r = new SR();
      rec = r;
      r.lang = 'vi-VN';
      r.interimResults = true;
      r.continuous = false;
      r.maxAlternatives = 1;
      r.onstart = function () {
        setListeningUI(true);
        if (els.transcriptBox) els.transcriptBox.hidden = false;
        if (els.transcriptText) els.transcriptText.textContent = '…';
      };
      r.onresult = function (ev) {
        var fin = '', inter = '';
        for (var i = ev.resultIndex; i < ev.results.length; i++) {
          var t = ev.results[i][0] ? ev.results[i][0].transcript : '';
          if (ev.results[i].isFinal) fin += t; else inter += t;
        }
        if (fin.trim()) { recState.finalText = (recState.finalText + ' ' + fin).trim(); recState.gotFinal = true; }
        recState.interimText = inter.trim();
        var shown = (recState.finalText + ' ' + recState.interimText).trim();
        if (shown && els.transcriptText) els.transcriptText.textContent = shown;
      };
      r.onerror = function (ev) {
        recState.hadError = true;
        setListeningUI(false);
        var code = (ev && ev.error) || '';
        var msg = 'Không nhận diện được giọng nói. Hãy thử lại hoặc gõ câu vào ô bên dưới.';
        if (code === 'not-allowed' || code === 'service-not-allowed') msg = 'Chưa được phép dùng micro. Hãy cho phép micro cho trang này trong cài đặt trình duyệt rồi thử lại.';
        else if (code === 'no-speech') msg = 'Không nghe thấy giọng nói — hãy thử lại hoặc gõ câu vào ô bên dưới.';
        else if (code === 'network') msg = 'Nhận diện giọng nói cần kết nối mạng — kiểm tra mạng hoặc gõ câu vào ô bên dưới.';
        else if (code === 'audio-capture') msg = 'Không tìm thấy micro trên thiết bị.';
        else if (code === 'aborted') msg = '';
        if (msg) showVoiceError(msg);
      };
      r.onend = function () {
        setListeningUI(false);
        if (recState.hadError) return;
        var text = (recState.finalText || recState.interimText || '').trim();
        if (text) {
          if (els.transcriptText) els.transcriptText.textContent = text;
          handleCommandText(text, 'voice');
        } else {
          showVoiceError('Không nghe thấy giọng nói — hãy thử lại hoặc gõ câu vào ô bên dưới.');
        }
      };
      r.start();
    } catch (e) {
      setListeningUI(false);
      showVoiceError('Không bắt đầu được nhận diện giọng nói: ' + (e && e.message ? e.message : e));
    }
  }

  /* ============================== Phân tích câu & khung xem trước ============================== */

  function setPreviewError(msg) {
    if (!els.pvError) return;
    if (msg) { els.pvError.textContent = msg; els.pvError.hidden = false; }
    else { els.pvError.textContent = ''; els.pvError.hidden = true; }
  }
  function renderPreviewWarnings(list) {
    if (!els.pvWarnings) return;
    list = (list || []).filter(Boolean);
    if (!list.length) { els.pvWarnings.hidden = true; els.pvWarnings.innerHTML = ''; return; }
    els.pvWarnings.hidden = false;
    els.pvWarnings.innerHTML = list.map(function (w) { return '<li>' + escHtml(w) + '</li>'; }).join('');
  }
  function setRemindSelect(min) {
    if (!els.pvRemind) return;
    min = Math.max(0, Math.min(REMIND_MAX, Math.round(Number(min) || 0)));
    var presets = ['0', '5', '10', '15', '30', '60', '120', '1440'];
    if (presets.indexOf(String(min)) >= 0) {
      els.pvRemind.value = String(min);
      els.pvCustomWrap.hidden = true;
    } else {
      els.pvRemind.value = 'custom';
      els.pvCustomWrap.hidden = false;
      var num = min || 45, unit = 1;
      if (num >= 1440 && num % 1440 === 0) { unit = 1440; num = num / 1440; }
      else if (num >= 60 && num % 60 === 0) { unit = 60; num = num / 60; }
      els.pvCustomNum.value = String(num);
      els.pvCustomUnit.value = String(unit);
    }
  }
  function getRemindFromPreview() {
    if (!els.pvRemind) return 0;
    var v = els.pvRemind.value;
    if (v !== 'custom') return Math.max(0, parseInt(v, 10) || 0);
    var num = Number(cleanStr(els.pvCustomNum.value));
    var unit = Number(els.pvCustomUnit.value) || 1;
    if (!isFinite(num) || Math.floor(num) !== num || num < 1) return NaN;
    var mins = num * unit;
    return (mins >= 1 && mins <= REMIND_MAX) ? mins : NaN;
  }
  function buildPreviewSummary() {
    var title = cleanStr(els.pvTitle.value) || '(chưa có công việc)';
    var due = localDateFromInputs(cleanStr(els.pvDate.value), cleanStr(els.pvTime.value));
    if (!due) return 'Chọn ngày và giờ để xem giờ sẽ nhắc.';
    var remind = getRemindFromPreview();
    if (!isFinite(remind)) return 'Thời gian nhắc trước chưa hợp lệ (tối đa 14 ngày).';
    var notify = new Date(due.getTime() - remind * 60000);
    var s = '🔔 Sẽ nhắc lúc ' + fmtTime(notify) + ' ' + fmtDateShort(notify) + ' (' + fmtRemind(remind) + ') · ' + title;
    if (notify.getTime() <= Date.now() && due.getTime() > Date.now()) s += ' — nhắc trước đã qua, sẽ nhắc ngay khi lưu.';
    return s;
  }
  function updatePreviewSummary() {
    if (els.pvSummary) els.pvSummary.textContent = buildPreviewSummary();
  }
  function readPreviewValues() {
    var title = cleanStr(els.pvTitle.value);
    if (!title) return { error: 'Hãy nhập tên công việc.' };
    var due = localDateFromInputs(cleanStr(els.pvDate.value), cleanStr(els.pvTime.value));
    if (!due) return { error: 'Hãy chọn ngày và giờ cho nhắc việc.' };
    if (due.getTime() <= Date.now()) return { error: 'Thời gian này đã qua — hãy chọn thời gian khác.' };
    var remind = getRemindFromPreview();
    if (!isFinite(remind)) return { error: 'Thời gian nhắc trước phải từ 1 phút đến 20160 phút (14 ngày).' };
    return { title: title, dueAt: due.getTime(), remindBefore: remind, notifyAt: due.getTime() - remind * 60000 };
  }
  function openParseForm(result, editTask) {
    if (!els.parseCard) return;
    parseCtx.editingId = editTask ? editTask.id : null;
    parseCtx.source = result ? result.text : '';
    els.parseCard.hidden = false;
    els.parseHeading.textContent = editTask ? 'Sửa nhắc việc' : 'Nhắc việc mới';
    setPreviewError('');
    if (editTask) {
      els.pvTitle.value = editTask.title;
      els.pvDate.value = toDateInputValue(editTask.dueAt);
      els.pvTime.value = toTimeInputValue(editTask.dueAt);
      setRemindSelect(editTask.remindBefore);
      renderPreviewWarnings([]);
    } else {
      els.pvTitle.value = result.title || '';
      if (result.dueAt) {
        els.pvDate.value = toDateInputValue(result.dueAt);
        els.pvTime.value = toTimeInputValue(result.dueAt);
      } else {
        var def = new Date(Date.now() + 3600000);
        def.setMinutes(0, 0, 0);
        els.pvDate.value = toDateInputValue(def);
        els.pvTime.value = toTimeInputValue(def);
      }
      setRemindSelect(result.remindBefore || 0);
      var warn = (result.warnings || []).slice();
      if (result.text && !cleanStr(result.title)) warn.push('Chưa nghe rõ công việc — hãy nhập lại.');
      renderPreviewWarnings(warn);
    }
    updatePreviewSummary();
    try { els.parseCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); } catch (e) {}
  }
  function hideParseForm() {
    if (els.parseCard) els.parseCard.hidden = true;
    parseCtx.editingId = null;
    parseCtx.source = '';
    setPreviewError('');
  }
  function handleCommandText(text, source) {
    text = cleanStr(text);
    if (!text) return;
    if (els.manualInput) els.manualInput.value = text;
    var res = TBParse.parse(text);
    openParseForm(res, null);
  }
  function savePreview() {
    setPreviewError('');
    var v = readPreviewValues();
    if (v.error) { setPreviewError(v.error); return; }
    var now = Date.now();
    var notifyAt = v.notifyAt;
    if (notifyAt <= now) notifyAt = now + 2000;
    var task;
    if (parseCtx.editingId) {
      task = taskById(parseCtx.editingId);
      if (!task) { hideParseForm(); render(); showToast('Nhắc việc không còn tồn tại.'); return; }
      task.title = v.title;
      task.dueAt = v.dueAt;
      task.remindBefore = v.remindBefore;
      task.notifyAt = notifyAt;
      task.done = false;
      task.updatedAt = now;
    } else {
      task = {
        id: 't-' + now.toString(36) + '-' + randId(4),
        title: v.title, dueAt: v.dueAt, notifyAt: notifyAt, remindBefore: v.remindBefore,
        done: false, createdAt: now, updatedAt: now
      };
      tasks.push(task);
    }
    saveTasks();
    hideParseForm();
    render();
    scheduleSync(700);
    if (els.manualInput) els.manualInput.value = '';
    if (els.transcriptBox) els.transcriptBox.hidden = true;
    showToast('Đã lưu nhắc: ' + task.title);
    speakTask(task, 'saved');
    setTimeout(checkAlarms, 300);
  }

  /* ============================== Danh sách nhắc việc ============================== */

  function taskTimestampBadge(t) {
    return '<span class="badge badge--gold">' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>' +
      'Nhắc ' + escHtml(fmtRemind(t.remindBefore)) + '</span>';
  }
  function taskCardHtml(t, now) {
    var overdue = !t.done && t.dueAt < now;
    var rel = relativeLabel(t.dueAt);
    var cls = 'task' + (t.done ? ' is-done' : '') + (overdue ? ' is-overdue' : '');
    var badges = taskTimestampBadge(t);
    if (overdue) badges += '<span class="badge badge--danger">Quá giờ</span>';
    if (t.done) badges += '<span class="badge badge--green">Đã xong</span>';
    return '<article class="' + cls + '" data-id="' + escHtml(t.id) + '">' +
      '<button class="task__check" type="button" data-act="toggle" aria-label="' + (t.done ? 'Mở lại nhắc việc' : 'Đánh dấu đã xong') + '" title="' + (t.done ? 'Mở lại' : 'Đã xong') + '">' +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>' +
      '</button>' +
      '<div class="task__main">' +
        '<div class="task__top"><span class="task__time">' + escHtml(fmtTime(t.dueAt)) + '</span><span class="task__rel">' + escHtml(rel) + '</span></div>' +
        '<p class="task__title">' + escHtml(t.title) + '</p>' +
        '<div class="task__meta">' + badges + '</div>' +
      '</div>' +
      '<div class="task__actions">' +
        '<button class="act-btn" type="button" data-act="speak" aria-label="Đọc to nhắc việc" title="Đọc to">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6.5 9H3v6h3.5L11 19V5Z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg>' +
        '</button>' +
        '<button class="act-btn" type="button" data-act="edit" aria-label="Sửa nhắc việc" title="Sửa">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>' +
        '</button>' +
        '<button class="act-btn act-btn--danger" type="button" data-act="delete" aria-label="Xoá nhắc việc" title="Xoá">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M19 6l-1 14H6L5 6"/></svg>' +
        '</button>' +
      '</div>' +
    '</article>';
  }
  function render() {
    var now = Date.now();
    var todayKey = dateKey(new Date());
    var todayList = [], upList = [], doneList = [];
    tasks.forEach(function (t) {
      if (t.done) doneList.push(t);
      else if (dateKey(new Date(t.dueAt)) <= todayKey) todayList.push(t);
      else upList.push(t);
    });
    todayList.sort(function (a, b) { return a.dueAt - b.dueAt; });
    upList.sort(function (a, b) { return a.dueAt - b.dueAt; });
    doneList.sort(function (a, b) { return (b.updatedAt || 0) - (a.updatedAt || 0); });
    if (els.cntToday) els.cntToday.textContent = String(todayList.length);
    if (els.cntUpcoming) els.cntUpcoming.textContent = String(upList.length);
    if (els.cntDone) els.cntDone.textContent = String(doneList.length);
    ['today', 'upcoming', 'done'].forEach(function (tab) {
      var el = tab === 'today' ? els.tabToday : (tab === 'upcoming' ? els.tabUpcoming : els.tabDone);
      if (!el) return;
      var active = currentTab === tab;
      el.classList.toggle('is-active', active);
      el.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    var list = currentTab === 'today' ? todayList : (currentTab === 'upcoming' ? upList : doneList);
    if (els.taskList) els.taskList.innerHTML = list.map(function (t) { return taskCardHtml(t, now); }).join('');
    if (els.taskEmpty) {
      var empty = list.length === 0;
      els.taskEmpty.hidden = !empty;
      if (empty) {
        if (currentTab === 'today') {
          els.emptyTitle.textContent = 'Hôm nay chưa có nhắc việc';
          els.emptyText.textContent = 'Nhấn nút micro và nói, ví dụ: “3 giờ chiều nay gọi khách”.';
        } else if (currentTab === 'upcoming') {
          els.emptyTitle.textContent = 'Chưa có nhắc việc sắp tới';
          els.emptyText.textContent = 'Nói “7 giờ sáng mai đi chụp ảnh cưới” để thêm nhắc việc ngày mai.';
        } else {
          els.emptyTitle.textContent = 'Chưa có nhắc việc nào đã xong';
          els.emptyText.textContent = 'Bấm nút tròn bên trái mỗi nhắc việc khi bạn làm xong.';
        }
      }
    }
  }
  function setTab(tab) {
    currentTab = tab;
    render();
  }
  function updateTask(id, mutate, toastMsg) {
    var t = taskById(id);
    if (!t) return null;
    mutate(t);
    t.updatedAt = Date.now();
    saveTasks();
    render();
    scheduleSync(700);
    if (toastMsg) showToast(toastMsg);
    return t;
  }
  function deleteTask(id) {
    var t = taskById(id);
    if (!t) return;
    if (!window.confirm('Xoá nhắc việc "' + t.title + '"?')) return;
    tasks = tasks.filter(function (x) { return x.id !== id; });
    Object.keys(fired).forEach(function (k) { if (k.indexOf(id + '@') === 0) delete fired[k]; });
    saveFired();
    saveTasks();
    render();
    scheduleSync(700);
    showToast('Đã xoá nhắc việc.');
  }

  /* ============================== Báo giờ & đọc to ============================== */

  function firedKey(t) { return t.id + '@' + t.notifyAt; }
  function markFired(t) { fired[firedKey(t)] = Date.now(); saveFired(); }
  function checkAlarms() {
    var now = Date.now();
    var changed = false;
    tasks.forEach(function (t) {
      if (t.done) return;
      if (t.notifyAt > now) return;
      if (now - t.notifyAt > 30 * 60000) return; // bỏ qua nhắc đã quá cũ
      var key = firedKey(t);
      if (fired[key]) return;
      var dup = alarmQueue.some(function (q) { return q.key === key; }) || (currentAlarm && currentAlarm.key === key);
      if (dup) return;
      fired[key] = now;
      changed = true;
      alarmQueue.push({ taskId: t.id, key: key });
    });
    if (changed) saveFired();
    if (!currentAlarm) showNextAlarm();
  }
  function alarmSpokenText(task) {
    if (task.remindBefore > 0) {
      var rel = relativeLabel(task.dueAt).toLowerCase();
      return 'Sắp đến giờ: ' + task.title + '. Công việc lúc ' + fmtTime(task.dueAt) + ' ' + rel + '.';
    }
    return 'Đã đến giờ: ' + task.title + '.';
  }
  function showNextAlarm() {
    clearTimeout(alarmTimer);
    var next = null;
    while (alarmQueue.length) {
      var item = alarmQueue.shift();
      var task = taskById(item.taskId);
      if (!task || task.done) continue;
      // nếu task đã bị dời lịch/snooze thì bỏ qua cảnh báo cũ
      if (item.key !== firedKey(task)) continue;
      next = { taskId: task.id, key: item.key };
      break;
    }
    if (!next) {
      currentAlarm = null;
      closeAlarmDialog();
      return;
    }
    var t = taskById(next.taskId);
    if (!t) { currentAlarm = null; showNextAlarm(); return; }
    currentAlarm = next;
    if (els.alarmEyebrow) els.alarmEyebrow.textContent = t.remindBefore > 0 ? ('Sắp đến giờ · ' + fmtRemind(t.remindBefore)) : 'Đến giờ làm việc';
    if (els.alarmTime) els.alarmTime.textContent = fmtTime(t.dueAt);
    if (els.alarmDate) els.alarmDate.textContent = relativeLabel(t.dueAt) + ' · ' + fmtDateShort(t.dueAt);
    if (els.alarmTitle) els.alarmTitle.textContent = t.title;
    if (els.alarmNote) {
      els.alarmNote.textContent = settings.ttsEnabled && speechAvailable() ? 'Đang đọc to…' : 'Giọng đọc đang tắt — bật trong Cài đặt để nghe đọc.';
      els.alarmNote.classList.toggle('is-speaking', !!(settings.ttsEnabled && speechAvailable()));
    }
    if (els.alarmDialog && !els.alarmDialog.open) {
      try { els.alarmDialog.showModal(); } catch (e) { els.alarmDialog.setAttribute('open', 'open'); }
    }
    speakAlarm();
  }
  function speakAlarm() {
    if (!currentAlarm) return;
    var t = taskById(currentAlarm.taskId);
    if (!t) return;
    if (!settings.ttsEnabled || !speechAvailable()) {
      if (els.alarmNote) els.alarmNote.textContent = 'Giọng đọc đang tắt — bật trong Cài đặt để nghe đọc.';
      return;
    }
    if (els.alarmNote) {
      els.alarmNote.textContent = 'Đang đọc to…';
      els.alarmNote.classList.add('is-speaking');
    }
    speak(alarmSpokenText(t), {
      onend: function () {
        if (els.alarmNote && currentAlarm) {
          els.alarmNote.textContent = 'Đã đọc xong — bấm “Đọc lại” nếu cần.';
          els.alarmNote.classList.remove('is-speaking');
        }
      }
    });
  }
  function closeAlarmDialog() {
    if (els.alarmDialog && els.alarmDialog.open) {
      try { els.alarmDialog.close(); } catch (e) { els.alarmDialog.removeAttribute('open'); }
    }
  }
  function onAlarmClosed() {
    currentAlarm = null;
    try { var synth = getSynth(); if (synth) synth.cancel(); } catch (e) {}
    alarmTimer = setTimeout(showNextAlarm, 350);
  }
  function alarmActionDone() {
    if (!currentAlarm) return;
    var t = updateTask(currentAlarm.taskId, function (x) { x.done = true; }, 'Đã đánh dấu xong: ' + (taskById(currentAlarm.taskId) || {}).title);
    closeAlarmDialog();
    onAlarmClosed();
    if (t && settings.ttsEnabled) speak('Đã đánh dấu hoàn thành.');
  }
  function alarmActionSnooze(mins) {
    if (!currentAlarm) return;
    var now = Date.now();
    updateTask(currentAlarm.taskId, function (x) {
      x.notifyAt = now + mins * 60000;
      x.updatedAt = now;
    }, 'Sẽ nhắc lại sau ' + mins + ' phút.');
    closeAlarmDialog();
    onAlarmClosed();
  }
  function openTaskFromNotification(taskId) {
    var t = taskById(taskId);
    if (!t) { showToast('Không tìm thấy nhắc việc trong danh sách.'); return; }
    markFired(t);
    if (currentAlarm) {
      alarmQueue.unshift({ taskId: t.id, key: firedKey(t) });
      return;
    }
    alarmQueue.unshift({ taskId: t.id, key: firedKey(t) });
    showNextAlarm();
  }

  /* ============================== Đồng bộ máy chủ (n8n + Supabase) ============================== */

  function updateSyncUI() {
    var txt;
    if (!settings.serverSync) txt = 'Đã tắt đồng bộ máy chủ (chỉ nhắc khi app đang mở).';
    else if (syncState.busy) txt = 'Đang đồng bộ lên máy chủ…';
    else if (syncState.lastError) txt = 'Chưa đồng bộ được: ' + syncState.lastError;
    else if (syncState.lastAt) txt = 'Đã đồng bộ lúc ' + fmtTime(syncState.lastAt) + ' ' + fmtDateShort(syncState.lastAt) + '.';
    else txt = 'Chưa đồng bộ — sẽ tự đồng bộ khi có thay đổi.';
    if (els.syncStatus) els.syncStatus.textContent = txt;
    var ok = settings.serverSync && !syncState.lastError && (syncState.lastAt > 0);
    if (els.syncDot) els.syncDot.classList.toggle('is-off', !settings.serverSync || !!syncState.lastError);
    if (els.syncPillText) els.syncPillText.textContent = !settings.serverSync ? 'Tắt' : (syncState.busy ? 'Đang lưu…' : (syncState.lastError ? 'Lỗi' : (ok ? 'Đã lưu' : 'Chưa lưu')));
    if (els.setSync) els.setSync.checked = !!settings.serverSync;
  }
  function scheduleSync(delay) {
    if (!settings.serverSync) return;
    clearTimeout(syncState.timer);
    syncState.timer = setTimeout(function () { syncNow(false); }, delay == null ? 900 : delay);
  }
  function syncNow(manual) {
    if (!settings.serverSync) {
      if (manual) showToast('Đồng bộ máy chủ đang tắt trong Cài đặt.');
      return;
    }
    if (syncState.busy) { syncState.pending = true; return; }
    if (typeof window.fetch !== 'function') { if (manual) showToast('Trình duyệt không hỗ trợ đồng bộ.'); return; }
    syncState.busy = true;
    syncState.lastError = '';
    updateSyncUI();
    var owner = getOwner();
    var payload = {
      owner: owner,
      tasks: tasks.map(function (t) {
        return {
          id: t.id, title: t.title,
          due_at: new Date(t.dueAt).toISOString(),
          notify_at: new Date(t.notifyAt).toISOString(),
          remind_before: t.remindBefore,
          done: !!t.done,
          updated_at: new Date(t.updatedAt || Date.now()).toISOString()
        };
      })
    };
    window.fetch('/api/tb-tasks-sync', {
      method: 'POST', cache: 'no-store', credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    }).then(function (res) {
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return res.json();
    }).then(function (data) {
      syncState.busy = false;
      if (!data || data.ok === false) throw new Error((data && data.message) || 'Máy chủ báo lỗi');
      syncState.lastAt = Date.now();
      syncState.lastError = '';
      settings.syncAt = syncState.lastAt;
      settings.syncError = '';
      saveSettings();
      updateSyncUI();
      if (manual) showToast('Đã đồng bộ ' + tasks.length + ' nhắc việc lên máy chủ.');
      if (syncState.pending) { syncState.pending = false; scheduleSync(500); }
    }).catch(function (err) {
      syncState.busy = false;
      syncState.lastError = String((err && err.message) || err).slice(0, 120);
      settings.syncError = syncState.lastError;
      saveSettings();
      updateSyncUI();
      if (manual) showToast('Chưa đồng bộ được — kiểm tra workflow n8n tb-tasks-sync đã Active chưa.');
      if (syncState.pending) { syncState.pending = false; scheduleSync(1500); }
    });
  }

  /* ============================== Cài đặt & sự kiện ============================== */

  function syncSettingsForm() {
    loadVoices();
    if (els.setTts) els.setTts.checked = !!settings.ttsEnabled;
    if (els.setPitch) {
      var pv = String(settings.pitch);
      var okP = false;
      for (var i = 0; i < els.setPitch.options.length; i++) if (els.setPitch.options[i].value === pv) { okP = true; break; }
      els.setPitch.value = okP ? pv : '1';
    }
    if (els.setRate) els.setRate.value = String(settings.rate);
    if (els.setRateVal) els.setRateVal.textContent = Number(settings.rate).toFixed(2).replace(/0$/, '').replace(/\.$/, '.0');
    if (els.setVoice) els.setVoice.value = settings.voiceURI || '';
    if (els.setSync) els.setSync.checked = !!settings.serverSync;
    refreshVoiceStatus();
    refreshPushUI();
    updateSyncUI();
  }
  function openSettings() {
    if (!els.settingsDialog) return;
    setPushError('');
    loadVoices();
    syncSettingsForm();
    updateSyncUI();
    refreshPushUI();
    linkOneSignal();
    setTimeout(function () { if (els.settingsDialog && els.settingsDialog.open) { loadVoices(); syncSettingsForm(); } }, 500);
    if (!els.settingsDialog.open) {
      try { els.settingsDialog.showModal(); } catch (e) { els.settingsDialog.setAttribute('open', 'open'); }
    }
  }
  function closeSettings() {
    if (els.settingsDialog && els.settingsDialog.open) {
      try { els.settingsDialog.close(); } catch (e) { els.settingsDialog.removeAttribute('open'); }
    }
  }
  function applyVoiceChoice() {
    if (!els.setVoice) return;
    settings.voiceURI = els.setVoice.value || '';
    saveSettings();
    refreshVoiceStatus();
  }

  function updateNetDot() {
    var off = navigator.onLine === false;
    if (els.netDot) els.netDot.classList.toggle('is-off', off);
    if (!listening && els.heroStatusText) els.heroStatusText.textContent = off ? 'Đang ngoại tuyến — vẫn nhắc khi app mở' : 'Sẵn sàng nghe bạn nói';
  }

  function tick() {
    var now = new Date();
    if (els.clockTime) els.clockTime.textContent = pad2(now.getHours()) + ':' + pad2(now.getMinutes());
    if (els.clockDate) {
      var tk = dateKey(now);
      var t0 = dateKey(new Date());
      if (els.clockDate.getAttribute('data-k') !== tk) {
        els.clockDate.setAttribute('data-k', tk);
        els.clockDate.textContent = (tk === t0 ? 'Hôm nay' : weekdayVi(now)) + ' · ' + pad2(now.getDate()) + '/' + pad2(now.getMonth() + 1);
      }
    }
    checkAlarms();
  }

  function showIosHintIfNeeded() {
    if (!els.iosHint) return;
    if (!osIsIOSNonStandalone()) return;
    if (store.get(IOS_HINT_KEY) === '1') return;
    els.iosHint.hidden = false;
  }

  function bindEvents() {
    if (els.themeBtn) els.themeBtn.addEventListener('click', toggleTheme);
    if (els.settingsBtn) els.settingsBtn.addEventListener('click', openSettings);
    if (els.pushPill) els.pushPill.addEventListener('click', openSettings);
    if (els.syncPill) els.syncPill.addEventListener('click', openSettings);
    if (els.voicePill) els.voicePill.addEventListener('click', function () {
      unlockSpeechOnce();
      if (!settings.ttsEnabled) { openSettings(); return; }
      speak('Xin chào, đây là giọng đọc nhắc việc. Bảy giờ sáng mai, đi chụp ảnh cưới.');
      showToast('Đang đọc thử giọng…');
    });
    if (els.iosHintOk) els.iosHintOk.addEventListener('click', function () {
      store.set(IOS_HINT_KEY, '1');
      els.iosHint.hidden = true;
    });
    if (els.micBtn) els.micBtn.addEventListener('click', toggleListening);
    if (els.manualForm) els.manualForm.addEventListener('submit', function (ev) {
      ev.preventDefault();
      unlockSpeechOnce();
      handleCommandText(els.manualInput ? els.manualInput.value : '', 'text');
    });
    document.querySelectorAll('.chip[data-text]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        unlockSpeechOnce();
        handleCommandText(btn.getAttribute('data-text') || '', 'chip');
      });
    });
    if (els.parseClose) els.parseClose.addEventListener('click', hideParseForm);
    if (els.pvCancel) els.pvCancel.addEventListener('click', hideParseForm);
    if (els.pvSave) els.pvSave.addEventListener('click', savePreview);
    if (els.pvRemind) els.pvRemind.addEventListener('change', function () {
      if (els.pvCustomWrap) els.pvCustomWrap.hidden = els.pvRemind.value !== 'custom';
      setPreviewError('');
      updatePreviewSummary();
    });
    [els.pvTitle, els.pvDate, els.pvTime, els.pvCustomNum, els.pvCustomUnit].forEach(function (el) {
      if (el) el.addEventListener('input', function () { setPreviewError(''); updatePreviewSummary(); });
      if (el) el.addEventListener('change', function () { setPreviewError(''); updatePreviewSummary(); });
    });
    [els.tabToday, els.tabUpcoming, els.tabDone].forEach(function (el) {
      if (el) el.addEventListener('click', function () { setTab(el.getAttribute('data-tab') || 'today'); });
    });
    if (els.taskList) els.taskList.addEventListener('click', function (ev) {
      var btn = ev.target && ev.target.closest ? ev.target.closest('[data-act]') : null;
      if (!btn) return;
      var card = btn.closest('.task');
      if (!card) return;
      var id = card.getAttribute('data-id');
      var t = taskById(id);
      if (!t) return;
      var act = btn.getAttribute('data-act');
      if (act === 'toggle') {
        var nowDone = !t.done;
        updateTask(id, function (x) { x.done = nowDone; }, nowDone ? 'Đã xong: ' + t.title : 'Đã mở lại: ' + t.title);
      } else if (act === 'edit') {
        unlockSpeechOnce();
        openParseForm(null, t);
      } else if (act === 'delete') {
        deleteTask(id);
      } else if (act === 'speak') {
        unlockSpeechOnce();
        if (!settings.ttsEnabled) { showToast('Giọng đọc đang tắt — bật trong Cài đặt.'); return; }
        if (!speakTask(t, 'read')) showToast('Thiết bị không hỗ trợ đọc to.');
      }
    });
    if (els.alarmDone) els.alarmDone.addEventListener('click', alarmActionDone);
    if (els.alarmSnooze5) els.alarmSnooze5.addEventListener('click', function () { alarmActionSnooze(5); });
    if (els.alarmSnooze10) els.alarmSnooze10.addEventListener('click', function () { alarmActionSnooze(10); });
    if (els.alarmSpeak) els.alarmSpeak.addEventListener('click', function () {
      if (!settings.ttsEnabled) { settings.ttsEnabled = true; saveSettings(); syncSettingsForm(); }
      speakAlarm();
    });
    if (els.alarmClose) els.alarmClose.addEventListener('click', function () {
      closeAlarmDialog();
      onAlarmClosed();
    });
    if (els.alarmDialog) els.alarmDialog.addEventListener('close', function () {
      if (currentAlarm) onAlarmClosed();
    });
    if (els.settingsClose) els.settingsClose.addEventListener('click', closeSettings);
    if (els.settingsDone) els.settingsDone.addEventListener('click', closeSettings);
    if (els.settingsDialog) els.settingsDialog.addEventListener('click', function (ev) {
      if (ev.target === els.settingsDialog) closeSettings();
    });
    if (els.setTts) els.setTts.addEventListener('change', function () {
      settings.ttsEnabled = !!els.setTts.checked;
      saveSettings();
      refreshVoiceStatus();
      if (settings.ttsEnabled) { unlockSpeechOnce(); speak('Đã bật giọng đọc thông báo.'); }
    });
    if (els.setVoice) els.setVoice.addEventListener('change', applyVoiceChoice);
    if (els.setPitch) els.setPitch.addEventListener('change', function () {
      settings.pitch = Math.max(0.5, Math.min(1.6, Number(els.setPitch.value) || 1));
      saveSettings();
      refreshVoiceStatus();
      unlockSpeechOnce();
      if (settings.ttsEnabled) speak('Đã đổi kiểu giọng đọc: ' + pitchLabel(settings.pitch) + '.');
    });
    if (els.setRate) els.setRate.addEventListener('input', function () {
      settings.rate = Math.max(0.6, Math.min(1.4, Number(els.setRate.value) || 0.95));
      if (els.setRateVal) els.setRateVal.textContent = settings.rate.toFixed(2);
      saveSettings();
    });
    if (els.voiceTestBtn) els.voiceTestBtn.addEventListener('click', function () {
      unlockSpeechOnce();
      if (!settings.ttsEnabled) { settings.ttsEnabled = true; saveSettings(); syncSettingsForm(); }
      speak('Xin chào, đây là giọng đọc nhắc việc. Bảy giờ sáng mai, đi chụp ảnh cưới.');
      showToast('Đang đọc thử giọng…');
    });
    if (els.pushEnableBtn) els.pushEnableBtn.addEventListener('click', enablePush);
    if (els.pushDisableBtn) els.pushDisableBtn.addEventListener('click', disablePush);
    if (els.setSync) els.setSync.addEventListener('change', function () {
      settings.serverSync = !!els.setSync.checked;
      saveSettings();
      updateSyncUI();
      if (settings.serverSync) { scheduleSync(200); showToast('Đã bật đồng bộ máy chủ.'); }
      else showToast('Đã tắt đồng bộ máy chủ.');
    });
    if (els.syncNowBtn) els.syncNowBtn.addEventListener('click', function () { syncNow(true); });
    window.addEventListener('online', function () {
      updateNetDot();
      if (settings.serverSync && (syncState.lastError || syncState.pending)) scheduleSync(400);
    });
    window.addEventListener('offline', updateNetDot);
    // mở khoá âm thanh ở lần chạm đầu tiên
    var unlockHandler = function () {
      unlockSpeechOnce();
      unlockTtsAudio();
      document.removeEventListener('pointerdown', unlockHandler);
      document.removeEventListener('touchstart', unlockHandler);
    };
    document.addEventListener('pointerdown', unlockHandler, { passive: true });
    document.addEventListener('touchstart', unlockHandler, { passive: true });
    // thông báo từ Service Worker khi bấm vào push
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.addEventListener('message', function (ev) {
        if (ev.data && ev.data.type === 'tb-open-task' && ev.data.taskId) openTaskFromNotification(ev.data.taskId);
      });
    }
    var synth = getSynth();
    if (synth) {
      try { synth.addEventListener('voiceschanged', loadVoices); } catch (e) {}
    }
  }

  function registerServiceWorker() {
    if (!('serviceWorker' in navigator)) return;
    try {
      navigator.serviceWorker.register('./tb-sw.js').catch(function () {});
    } catch (e) {}
  }

  function initFromUrl() {
    var taskId = '', speak = false;
    try {
      var p = new URLSearchParams(window.location.search);
      taskId = cleanStr(p.get('task'));
      speak = p.get('speak') === '1';
    } catch (e) {}
    if (taskId) {
      setTimeout(function () { openTaskFromNotification(taskId); }, 700);
    }
  }

  function init() {
    loadSettings();
    loadTasks();
    loadFired();
    pruneFired();
    applyTheme();
    bindEvents();
    if (els.manualInput) els.manualInput.value = '';
    loadVoices();
    refreshVoiceStatus();
    syncSettingsForm();
    syncState.lastAt = Number(settings.syncAt) || 0;
    syncState.lastError = cleanStr(settings.syncError);
    updateSyncUI();
    refreshPushUI();
    updateNetDot();
    showIosHintIfNeeded();
    render();
    tick();
    setInterval(tick, 1000);
    setInterval(function () {
      if (settings.serverSync && syncState.lastError && navigator.onLine !== false) syncNow(false);
    }, 60000);
    initOneSignal();
    registerServiceWorker();
    if (settings.serverSync && tasks.length > 0) scheduleSync(1500);
    initFromUrl();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
