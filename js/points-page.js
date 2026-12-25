/* ==========================================================================
   Consistency English — صفحة النقط
   كل العملات اللي اتكسبت واتصرفت، من سجل الحساب على السيرفر.
   ========================================================================== */
(function () {
  'use strict';

  var state = { coins: 0, earned: 0, spent: 0, entries: [] };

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
  function when(iso) {
    var d = new Date(iso);
    if (isNaN(d.getTime())) return '';
    try { return d.toLocaleString(en() ? 'en-GB' : 'ar-EG', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }); }
    catch (e) { return String(iso).slice(0, 16).replace('T', ' '); }
  }
  function credential() { try { return (window.Auth && Auth.credential && Auth.credential()) || ''; } catch (e) { return ''; } }
  function apiUrl() { try { return String((window.EB_CONFIG || {}).adminApiUrl || ''); } catch (e) { return ''; } }
  function call(payload) {
    var url = apiUrl(), cred = credential();
    if (!url || !cred) return Promise.resolve(null);
    payload.credential = cred;
    return fetch(url, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(payload) })
      .then(function (r) { return r.json(); })
      .catch(function () { return null; });
  }

  var HOW = [
    [['اختبار المستوى', 'Level test'], 100],
    [['أول تحدي في اليوم', 'First challenge of the day'], null],
    [['كل تحدي زيادة', 'Each extra challenge'], 3],
    [['سقف اليوم', 'Daily cap'], 150]
  ];

  function reason(r) {
    var k = String(r || '');
    var map = {
      placement: ['مكافأة اختبار المستوى', 'Level test bonus'],
      daily: ['تحدي اليوم', 'Daily challenge'],
      extra: ['تحدي زيادة', 'Extra challenge'],
      streak: ['الستريك', 'Streak'],
      lesson: ['درس خلصته', 'Finished a lesson'],
      'lesson-test': ['اختبار درس عدّيته', 'Passed a lesson test'],
      note: ['ملزمة فتحتها', 'Opened a note'],
      'note-test': ['اختبار ملزمة عدّيته', 'Passed a note test']
    };
    if (map[k]) return L(map[k]);
    if (k.indexOf('shop-') === 0) {
      var id = k.slice(5);
      var names = {
        banner: ['اسمك على البانر', 'Your name on the banner'],
        session: ['سيشن في وقتك', 'A session at your time'],
        'theme-royal': ['ثيم رويال', 'Royal theme'],
        'theme-emerald': ['ثيم إميرالد', 'Emerald theme'],
        'theme-rose': ['ثيم روز', 'Rose theme'],
        'theme-sand': ['ثيم ساند', 'Sand theme']
      };
      return names[id] ? L(names[id]) : L(['شراء من المتجر', 'Shop purchase']);
    }
    return k || L(['عملات', 'Coins']);
  }

  function render() {
    el('ptTitle').textContent = L(['نقطي', 'My points']);
    el('ptBack').textContent = L(['← الموقع', '← Back to the site']);
    el('ptLang').textContent = en() ? 'ع' : 'EN';
    el('ptCoins').textContent = num(state.coins);
    el('ptUnit').textContent = unit(state.coins);
    el('ptEarnedLbl').textContent = L(['اتكسبت', 'Earned']);
    el('ptSpentLbl').textContent = L(['اتصرفت', 'Spent']);
    el('ptNowLbl').textContent = L(['الرصيد دلوقتي', 'Balance now']);
    el('ptEarned').textContent = num(state.earned);
    el('ptSpent').textContent = num(state.spent);
    el('ptNow').textContent = num(state.coins);
    el('ptHowTitle').textContent = L(['بتكسب منين', 'How you earn']);
    el('ptLogTitle').textContent = L(['كل الحركات', 'Every movement']);

    el('ptHowList').innerHTML = HOW.map(function (h) {
      var label = esc(L(h[0]));
      if (h[1] === null) label = esc(L(['أول تحدي في اليوم', 'First challenge of the day'])) + ' <b>10 + 2×</b>' + esc(L([' الستريك', ' streak']));
      else label = label + ' <b>' + num(h[1]) + '</b>';
      return '<li><span>' + label + '</span></li>';
    }).join('');

    if (!credential()) {
      el('ptNote').textContent = L(['سجّل الدخول من الموقع عشان تشوف نقطك.', 'Sign in on the site to see your points.']);
      el('ptRows').innerHTML = '<li class="pt-empty">' + esc(L(['محتاج تسجيل دخول.', 'Sign-in needed.'])) + '</li>';
      return;
    }
    el('ptNote').textContent = L(
      ['كل حركة على حسابك، الأحدث فوق. النقط بتتخزن على السيرفر، فبتشوفها من أي جهاز.',
       'Every movement on your account, newest first. Points live on the server, so they follow you across devices.']
    );
    el('ptRows').innerHTML = state.entries.length
      ? state.entries.map(function (e) {
          var d = Math.round(Number(e.delta) || 0);
          return '<li class="pt-row"><span class="pt-what">' + esc(reason(e.reason)) + '</span>' +
            '<span class="pt-when">' + esc(when(e.at)) + '</span>' +
            '<span class="pt-amt' + (d < 0 ? ' is-out' : '') + '" dir="ltr">' + (d > 0 ? '+' : '') + num(d) + '</span></li>';
        }).join('')
      : '<li class="pt-empty">' + esc(L(['مفيش حركات لسه. أول تحدي يبدأ الحكاية.', 'Nothing yet. Your first challenge starts it.'])) + '</li>';
  }

  function load() {
    call({ action: 'shop' }).then(function (d) {
      if (d && d.ok) {
        state.coins = typeof d.coins === 'number' ? d.coins : 0;
        render();
      }
    });
    call({ action: 'ledger', limit: 60 }).then(function (d) {
      if (d && d.ok) {
        state.entries = d.entries || [];
        var earned = 0, spent = 0;
        state.entries.forEach(function (e) {
          var v = Math.round(Number(e.delta) || 0);
          if (v > 0) earned += v; else spent += -v;
        });
        state.earned = earned;
        state.spent = spent;
        render();
      }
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
    try {
      var saved = (typeof loadData === 'function') ? loadData('englishbot_lang', null) : null;
      if (saved && typeof I18N !== 'undefined' && I18N.set) I18N.set(saved);
    } catch (e) {}
    el('ptLang').addEventListener('click', function () {
      try { I18N.set(I18N.get() === 'ar' ? 'en' : 'ar'); } catch (e) {}
      syncDir();
      render();
    });
    syncDir();
    render();
    load();
    var tries = 0;
    var wait = setInterval(function () {
      tries++;
      if (credential()) { clearInterval(wait); load(); return; }
      if (tries > 40) clearInterval(wait);
    }, 250);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
