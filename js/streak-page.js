/* ==========================================================================
   Consistency English — صفحة الستريك
   بتعرض ستريك الحساب الحالي، الشعلة اللي بتكبر مع الأيام، آخر ٧ أيام،
   ولوحة الستريك. عند ٥ أيام بيسأل المستخدم: اسمك ينزل على البانر؟
   ========================================================================== */
(function () {
  'use strict';

  var CONSENT_KEY = 'ce.streak-consent';
  var BOARD_DAYS = 5; /* أقل عدد أيام يدخل اللوحة */

  var state = { coins: 0, board: null, busy: false };

  function en() { try { return I18N.get() !== 'ar'; } catch (e) { return false; } }
  function L(pair) { return en() ? pair[1] : pair[0]; }
  function el(id) { return document.getElementById(id); }
  function esc(v) {
    return String(v == null ? '' : v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function num(n) {
    n = Math.round(Number(n) || 0);
    if (en()) return String(n);
    return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; });
  }
  function unit(n) {
    n = Math.abs(Math.round(n));
    if (en()) return n === 1 ? 'coin' : 'coins';
    if (n <= 1) return 'عملة';
    if (n <= 10) return 'عملات';
    return 'عملة';
  }
  /* عربي سليم: ١ يوم واحد، ٢ يومين، ٣–١٠ أيام، ١١+ يوم */
  function dayWord(n) {
    n = Math.abs(Math.round(Number(n) || 0));
    if (en()) return n === 1 ? 'day' : 'days';
    if (n === 1) return 'يوم واحد';
    if (n === 2) return 'يومين';
    if (n >= 3 && n <= 10) return num(n) + ' أيام';
    return num(n) + ' يوم';
  }
  function credential() { try { return (window.Auth && Auth.credential && Auth.credential()) || ''; } catch (e) { return ''; } }
  function accountKey() {
    try { var w = window.Auth && Auth.current && Auth.current(); if (w && w.email) return String(w.email).toLowerCase(); } catch (e) {}
    return 'guest';
  }
  function nameOf() {
    try { var w = window.Auth && Auth.current && Auth.current(); if (w && w.name) return String(w.name).split(/\s+/)[0]; } catch (e) {}
    return '';
  }
  function apiUrl() { try { return String((window.EB_CONFIG || {}).adminApiUrl || ''); } catch (e) { return ''; } }
  function call(payload) {
    var url = apiUrl(), cred = credential();
    if (!url || !cred) return Promise.resolve(null);
    payload.credential = cred;
    return fetch(url, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(payload) })
      .then(function (r) { return r.json(); })
      .catch(function () { return null; });
  }

  /* ---------- الموافقة ---------- */
  function consentMap() {
    try { return JSON.parse(localStorage.getItem(CONSENT_KEY) || '{}') || {}; } catch (e) { return {}; }
  }
  function getConsent() { return consentMap()[accountKey()] || ''; }
  function setConsent(v) {
    var all = consentMap();
    all[accountKey()] = v;
    try { localStorage.setItem(CONSENT_KEY, JSON.stringify(all)); } catch (e) {}
  }

  /* ---------- الستريك ---------- */
  function summary() {
    try { if (typeof streakSummary === 'function') return streakSummary(); } catch (e) {}
    return { count: 0, best: 0, week: [], activeToday: false, keepable: false };
  }
  function levelOf(count) {
    if (count <= 0) return 0;
    if (count < 3) return 1;
    if (count < 7) return 2;
    if (count < 30) return 3;
    return 4;
  }

  function weekRow(week) {
    var today = '';
    try { today = (typeof localDayKey === 'function') ? localDayKey() : ''; } catch (e) {}
    var names = en()
      ? ['S', 'M', 'T', 'W', 'T', 'F', 'S']
      : ['ح', 'ن', 'ث', 'ر', 'خ', 'ج', 'س'];
    return week.map(function (d) {
      var date = new Date(d.day + 'T00:00:00');
      var idx = isNaN(date.getTime()) ? 0 : date.getDay();
      var cls = 'streak-day' + (d.active ? ' is-on' : '') + (d.day === today ? ' is-today' : '');
      return '<div class="' + cls + '"><span class="dot"></span><span class="lbl">' + names[idx] + '</span></div>';
    }).join('');
  }

  function renderHero() {
    var s = summary();
    var lvl = levelOf(s.count);
    el('stFlame').setAttribute('data-level', String(lvl));
    /* «٢» لوحدها مش عربي سليم مع «يومين»، فبنخفي الرقم في الحالة دي */
    var twoOnly = !en() && s.count === 2;
    el('stCount').textContent = twoOnly ? '' : num(s.count);
    el('stCount').textContent = twoOnly ? '' : num(s.count);
    el('stCountLabel').textContent = en()
      ? (s.count === 1 ? 'day' : 'days')
      : (s.count === 1 ? 'يوم' : (s.count === 2 ? 'يومين' : (s.count >= 3 && s.count <= 10 ? 'أيام' : 'يوم')));
    el('stBest').textContent = en()
      ? 'Best streak: ' + s.best + (s.best === 1 ? ' day' : ' days')
      : 'أطول ستريك: ' + dayWord(s.best);
    var sub;
    if (s.count === 0 && s.keepable) sub = L(['لسه محافظ على ستريكك — خد تحدي النهاردة عشان ميكسرش.', 'Your streak is still alive. Do today\u2019s challenge to keep it.']);
    else if (s.count === 0) sub = L(['لسه مفيش ستريك. أول تحدي النهاردة يبدأه.', 'No streak yet. Today\u2019s first challenge starts it.']);
    else if (s.activeToday) sub = L(['حساب النهاردة اتعدّ. شغال.', 'Today is counted. Good.']);
    else sub = L(['خد تحدي النهاردة عشان السلسلة تزيد.', 'Do today\u2019s challenge to keep the chain going.']);
    el('stSub').textContent = sub;
    el('stWeek').innerHTML = weekRow(s.week || []);
    return s;
  }

  /* ---------- اللوحة ---------- */
  function renderBoard(s) {
    var note = el('stBoardNote');
    var list = el('stBoardList');
    var me = nameOf();
    var rows = [];

    if (state.board && state.board.rows && state.board.rows.length) {
      rows = state.board.rows;
      note.textContent = L(
        ['أطول ستريك فوق. الشعلة جنب اسم اللي عدّى ' + dayWord(BOARD_DAYS) + '، والاسم بينزل بعد موافقته.',
         'Longest streak on top. The flame marks anyone past ' + dayWord(BOARD_DAYS) + ', and a name only goes up after they agree.']
      );
    } else {
      note.textContent = L(
        ['اللوحة بتتجمّع من حسابات الموقع. أول ما يبقى فيه ناس عندها ' + dayWord(BOARD_DAYS) + ' أو أكتر، أسماءهم بتنزل هنا بعد موافقتهم — ومفيش اسم بينزل من غير موافقة.',
         'The board fills up from site accounts. Once people reach ' + dayWord(BOARD_DAYS) + ', their names appear here after they agree. No name goes up without agreement.']
      );
      if (me && s.count > 0) rows = [{ name: me, days: s.count, me: true }];
    }

    if (!rows.length) {
      list.innerHTML = '<li class="streak-empty">' + esc(L(['لسه فاضي.', 'Nothing here yet.'])) + '</li>';
      return;
    }
    list.innerHTML = rows.map(function (r, i) {
      var days = Math.round(Number(r.days) || 0);
      var flame = days >= BOARD_DAYS ? '<span class="streak-flag" title="' + esc(L(['مميز', 'Featured'])) + '"></span>' : '';
      var lvChip = r.level ? '<span class="streak-lvl" dir="ltr">' + esc(r.level) + '</span>' : '';
      return '<li class="streak-row' + (r.me ? ' is-me' : '') + '">' +
        '<span class="streak-rank">' + num(i + 1) + '</span>' +
        '<span class="streak-name">' + esc(r.name || '') + '</span>' + lvChip + flame +
        '<span class="streak-days" dir="ltr">' + num(days) + '</span>' +
        '</li>';
    }).join('');
  }

  /* ---------- برومبت ٥ أيام ---------- */
  function maybeAsk(s) {
    if (s.count < BOARD_DAYS) return;
    if (getConsent()) return;
    if (!nameOf()) return; /* من غير اسم على الحساب مفيش حاجة نعرضها */
    el('stConsentTitle').textContent = L(['عدّيت ' + dayWord(BOARD_DAYS), 'You hit ' + BOARD_DAYS + ' days']);
    el('stConsentText').innerHTML = L(
      ['تحب اسمك <bdi>' + esc(nameOf()) + '</bdi> يظهر على البانر وفي لوحة الستريك مع الشعلة؟ لو مش عايز، الشعلة هتفضل عندك والاسم مش هيظهر لحد.',
       'Do you want your name <bdi>' + esc(nameOf()) + '</bdi> on the banner and on the streak board with the flame? If not, you keep the flame and your name stays private.']
    );
    el('stYes').textContent = L(['أيوه، نزّل اسمي', 'Yes, show my name']);
    el('stNo').textContent = L(['لأ، الشعلة بس', 'No, just the flame']);
    el('stConsent').hidden = false;
  }

  function closeConsent(v) {
    setConsent(v);
    el('stConsent').hidden = true;
    if (v === 'yes') {
      call({ action: 'streakConsent', consent: 'yes', days: summary().count, name: nameOf() }).then(function (d) {
        if (d && d.ok && d.rows) { state.board = { rows: d.rows }; renderBoard(summary()); }
      });
    }
  }

  /* ---------- عام ---------- */
  function render() {
    el('stTitle').textContent = L(['الستريك', 'Streak']);
    el('stBack').textContent = L(['← الموقع', '← Back to the site']);
    el('stLang').textContent = en() ? 'ع' : 'EN';
    el('stCoins').textContent = num(state.coins);
    el('stUnit').textContent = unit(state.coins);
    el('stBoardTitle').textContent = L(['لوحة الستريك', 'Streak board']);
    var s = renderHero();
    renderBoard(s);
    maybeAsk(s);
  }

  function load() {
    call({ action: 'shop' }).then(function (d) {
      if (d && d.ok) { state.coins = typeof d.coins === 'number' ? d.coins : state.coins; render(); }
    });
    call({ action: 'streakBoard' }).then(function (d) {
      if (d && d.ok && d.rows) { state.board = { rows: d.rows }; render(); }
    });
  }

  function syncDir() {
    var ar = false;
    try { ar = I18N.get() === 'ar'; } catch (e) {}
    document.documentElement.lang = ar ? 'ar' : 'en';
    document.documentElement.dir = ar ? 'rtl' : 'ltr';
    document.body.dir = ar ? 'rtl' : 'ltr';
  }

  function boot() {
    /* اللغة بتتقرا من نفس مفتاح الموقع، وإلا الصفحة تفتح إنجليزي دايمًا */
    try {
      var saved = (typeof loadData === 'function') ? loadData('englishbot_lang', null) : null;
      if (saved && typeof I18N !== 'undefined' && I18N.set) I18N.set(saved);
    } catch (e) {}
    try { if (window.I18N && I18N.get) { document.documentElement.lang = I18N.get(); document.documentElement.dir = I18N.get() === 'ar' ? 'rtl' : 'ltr'; } } catch (e) {}
    el('stLang').addEventListener('click', function () {
      try { I18N.set(I18N.get() === 'ar' ? 'en' : 'ar'); } catch (e) {}
      document.documentElement.lang = I18N.get();
      document.documentElement.dir = I18N.get() === 'ar' ? 'rtl' : 'ltr';
      render();
    });
    el('stYes').addEventListener('click', function () { closeConsent('yes'); });
    el('stNo').addEventListener('click', function () { closeConsent('no'); });
    syncDir();
    render();
    load();
    var tries = 0;
    var wait = setInterval(function () {
      tries++;
      if (credential()) { clearInterval(wait); render(); load(); return; }
      if (tries > 40) clearInterval(wait);
    }, 250);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
