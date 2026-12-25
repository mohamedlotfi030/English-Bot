/* ==========================================================================
   Consistency English — محرّك اختبار الدرس
   بيبني ٥ أسئلة من محتوى الدرس نفسه (choose / complete) — نفس المحرّك
   بيشتغل على كل الكتب (a1 / a2 / b1 ...) لأن شكل البيانات واحد.
   النجاح ٤ من ٥، والتكرار مسموح، والمكافأة مرة واحدة لكل درس.
   ========================================================================== */
(function () {
  'use strict';

  var PASS = 4;          /* من ٥ */
  var TOTAL = 5;
  var REWARD_TEST = 20;  /* عملات على اختبار الدرس */

  var params = new URLSearchParams(location.search);
  /* وضع الملزمة: ?book=A1&track=pdf|live — ٥ أسئلة من كل وحدات الملزمة */
  var bookParam = params.get('book');
  var track = params.get('track') || 'pdf';
  var unitId = bookParam ? (String(bookParam).toUpperCase() + '-book') : (params.get('unit') || 'a1-01');
  var bookName = bookParam ? String(bookParam).toLowerCase() : unitId.split('-')[0];
  var rewardKind = bookParam ? (track === 'live' ? 'note-live-test' : 'note-test') : 'test';
  var REWARD_AMOUNT = bookParam ? (track === 'live' ? 25 : 15) : 20;
  var unit = null;
  var questions = [];
  var answers = [];
  var index = 0;
  var coins = 0;
  var busy = false;
  var rewardDone = false;   /* المكافأة بتتطلب مرة واحدة لكل محاولة ناجحة */

  function en() { try { return I18N.get() !== 'ar'; } catch (e) { return false; } }
  function L(a, b) { return en() ? b : a; }
  function el(id) { return document.getElementById(id); }
  function esc(v) {
    return String(v == null ? '' : v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function num(n) {
    n = Math.round(Number(n) || 0);
    if (en()) return String(n);
    return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; });
  }
  function unitWord(n) {
    n = Math.abs(Math.round(n));
    if (en()) return n === 1 ? 'coin' : 'coins';
    if (n <= 1) return 'عملة';
    if (n <= 10) return 'عملات';
    return 'عملة';
  }
  /* نص الدرس فيه {{...}} للكلمات المهمة — بنشيلها ونعرضها عادية */
  function plain(s) {
    return String(s == null ? '' : s).replace(/\{\{|\}\}|\[\[|\]\]/g, '');
  }
  function withBlank(q) {
    return esc(plain(q)).replace(/_{2,}/g, '<span class="blank">____</span>');
  }

  /* ---------- عشوائية ثابتة لكل محاولة ---------- */
  function hash(str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function rng(seed) {
    var s = seed >>> 0;
    return function () {
      s = (s + 0x6D2B79F5) >>> 0;
      var t = s;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function shuffle(arr, rand) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(rand() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  /* خلط الاختيارات لازم يبقى عشوائي كل محاولة. الترتيب المبني على بذرة
     ثابتة كان بيرجّع نفس ترتيب الاختيارات كل مرة، فالإجابة بتقعد في نفس
     المكان مهما حاول التلميذ تاني. */
  function fresh() {
    return rng((Date.now() ^ Math.floor(Math.random() * 0xFFFFFFFF)) >>> 0);
  }

  /* ---------- بناء الأسئلة من الدرس ---------- */
  function build(u, attempt) {
    var rand = rng(hash(u.id + ':' + attempt));
    var choose = shuffle((u.choose || []).filter(function (c) { return c && c.q && c.a && c.opts && c.opts.length > 1; }), rand);
    var complete = shuffle((u.complete || []).filter(function (c) { return c && c.q && c.accept && c.accept.length; }), rand);
    var out = [];
    /* ٣ اختيار من متعدد + ٢ إكمال = ٥ */
    choose.slice(0, 3).forEach(function (c) {
      out.push({
        kind: 'choose',
        stem: c.q,
        opts: shuffle(c.opts, fresh()),
        answer: c.a,
        why: (c.why && (en() ? null : c.why[c.a === c.opts[0] ? c.opts[1] : c.opts[0]])) || '',
        whyMap: c.why || {},
        whyEn: c.whyEn || {}
      });
    });
    complete.slice(0, TOTAL - out.length).forEach(function (c) {
      out.push({
        kind: 'complete',
        stem: c.q,
        accept: c.accept.map(function (x) { return String(x).trim().toLowerCase(); }),
        hint: en() ? (c.hintEn || c.hint || '') : (c.hint || ''),
        why: en() ? (c.whyEn || '') : (c.why || '')
      });
    });
    /* لو الدرس قصير، نكمّل من الاختيار المتبقي */
    while (out.length < TOTAL && choose.length > out.length) {
      var c2 = choose[out.length];
      out.push({ kind: 'choose', stem: c2.q, opts: shuffle(c2.opts, fresh()), answer: c2.a, whyMap: c2.why || {}, whyEn: c2.whyEn || {} });
    }
    return shuffle(out, rand);
  }

  /* ---------- السيرفر ---------- */
  function credential() { try { return (window.Auth && Auth.credential && Auth.credential()) || ''; } catch (e) { return ''; } }
  function accountKey() {
    try { var w = window.Auth && Auth.current && Auth.current(); if (w && w.email) return String(w.email).toLowerCase(); } catch (e) {}
    return 'guest';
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

  function passMap() {
    try { return JSON.parse(localStorage.getItem('ce.lesson-tests') || '{}') || {}; } catch (e) { return {}; }
  }
  function recordPass(best, passed) {
    var all = passMap();
    var mine = all[accountKey()] || {};
    var prev = mine[unitId] || { best: 0, passed: false };
    mine[unitId] = { best: Math.max(prev.best || 0, best), passed: prev.passed || passed, at: Date.now() };
    all[accountKey()] = mine;
    try { localStorage.setItem('ce.lesson-tests', JSON.stringify(all)); } catch (e) {}
  }

  /* ---------- الرسم ---------- */
  function dots() {
    return questions.map(function (q, i) {
      var cls = 'is-' + (i < answers.length ? (answers[i].ok ? 'done' : 'miss') : (i === index ? 'now' : 'idle'));
      return '<i class="' + cls + '"></i>';
    }).join('');
  }

  function renderHead() {
    el('ltTitle').textContent = bookParam ? L('اختبار الملزمة', 'Book test') : L('اختبار الدرس', 'Lesson test');
    el('ltBack').textContent = L('← الموقع', '← Back to the site');
    el('ltLang').textContent = en() ? 'ع' : 'EN';
    el('ltCoins').textContent = num(coins);
    el('ltUnitLbl').textContent = unitWord(coins);
    el('ltSub').textContent = unit
      ? L('اختبار قصير على ' + plain(unit.title.ar || '') + ' — ' + TOTAL + ' أسئلة من الدرس نفسه، والنجاح ' + PASS + ' من ' + TOTAL + '.',
          'A short test on ' + (unit.title.en || '') + ' — ' + TOTAL + ' questions from the lesson itself, pass at ' + PASS + ' of ' + TOTAL + '.')
      : '';
    el('ltDots').innerHTML = dots();
  }

  function question() { return questions[index]; }

  function renderCard() {
    if (index >= questions.length) { renderResult(); return; }
    el('ltResult').hidden = true;
    el('ltCard').hidden = false;
    var q = question();
    var head = '<p class="lt-q">' + num(index + 1) + ' / ' + num(questions.length) + '</p>';
    var body = '<p class="lt-stem" dir="ltr">' + withBlank(q.stem) + '</p>';
    if (q.kind === 'choose') {
      body += '<div class="lt-opts">' + q.opts.map(function (o, i) {
        return '<button type="button" class="lt-opt" data-i="' + i + '" dir="ltr">' + esc(plain(o)) + '</button>';
      }).join('') + '</div>';
    } else {
      body += '<div class="lt-input-row"><input class="lt-input" id="ltInput" type="text" dir="ltr" autocomplete="off" spellcheck="false" placeholder="' + esc(q.hint || '') + '">' +
        '<button type="button" class="lt-btn" id="ltCheck">' + L('تحقق', 'Check') + '</button></div>';
    }
    el('ltCard').innerHTML = head + body + '<div class="lt-foot" id="ltFoot"></div>';
    el('ltCard').querySelectorAll('.lt-opt').forEach(function (b) {
      b.addEventListener('click', function () { answerChoose(Number(this.getAttribute('data-i'))); });
    });
    var check = el('ltCheck');
    if (check) {
      check.addEventListener('click', answerComplete);
      el('ltInput').addEventListener('keydown', function (e) { if (e.key === 'Enter') answerComplete(); });
      el('ltInput').focus();
    }
    renderHead();
  }

  function whyFor(q, picked) {
    if (q.kind === 'complete') return plain(en() ? (q.why || '') : (q.why || ''));
    var map = en() ? (q.whyEn || {}) : (q.whyMap || {});
    return plain(map[picked] || '');
  }

  function lockCard() {
    el('ltCard').querySelectorAll('.lt-opt').forEach(function (b) { b.disabled = true; });
    var input = el('ltInput');
    if (input) input.disabled = true;
    var check = el('ltCheck');
    if (check) check.disabled = true;
  }

  function showFeedback(ok, pickedText, q) {
    var fb = document.createElement('p');
    fb.className = 'lt-feedback ' + (ok ? 'is-right' : 'is-wrong');
    var head = ok ? L('صح', 'Correct') : L('الصح: ', 'Answer: ');
    var body = ok ? '' : '<b dir="ltr">' + esc(q.kind === 'choose' ? plain(q.answer) : plain(q.accept[0])) + '</b>';
    var why = whyFor(q, pickedText);
    fb.innerHTML = head + body + (why ? '<span class="why">' + esc(why) + '</span>' : '');
    el('ltCard').insertBefore(fb, el('ltFoot'));
    el('ltFoot').innerHTML = '<button type="button" class="lt-btn" id="ltNext">' +
      (index + 1 >= questions.length ? L('النتيجة', 'See result') : L('التالي', 'Next')) + '</button>';
    el('ltNext').addEventListener('click', function () { index += 1; renderCard(); });
  }

  function answerChoose(i) {
    if (el('ltCard').querySelector('.lt-feedback')) return;
    var q = question();
    var picked = q.opts[i];
    var ok = String(picked) === String(q.answer);
    el('ltCard').querySelectorAll('.lt-opt').forEach(function (b, bi) {
      var val = q.opts[bi];
      if (String(val) === String(q.answer)) b.classList.add('is-right');
      else if (bi === i) b.classList.add('is-wrong');
    });
    answers.push({ ok: ok, at: index });
    lockCard();
    showFeedback(ok, picked, q);
    renderHead();
  }

  function answerComplete() {
    if (el('ltCard').querySelector('.lt-feedback')) return;
    var q = question();
    var input = el('ltInput');
    var value = String(input.value || '').trim().toLowerCase().replace(/[.!?]+$/, '');
    if (!value) { input.focus(); return; }
    var ok = q.accept.some(function (a) { return a.replace(/[.!?]+$/, '') === value; });
    answers.push({ ok: ok, at: index });
    lockCard();
    showFeedback(ok, value, q);
    renderHead();
  }

  function renderResult() {
    var score = answers.filter(function (a) { return a.ok; }).length;
    var passed = score >= PASS;
    recordPass(score, passed);
    el('ltCard').hidden = true;
    var box = el('ltResult');
    box.hidden = false;
    box.innerHTML = '<h2>' + (passed ? L('عدّيت', 'Passed') : L('قرّبت', 'Close')) + '</h2>' +
      '<div class="score" dir="ltr">' + num(score) + ' / ' + num(questions.length) + '</div>' +
      '<p>' + (passed
        ? L('نجحت في اختبار الدرس. المكافأة ' + num(REWARD_AMOUNT) + ' ' + unitWord(REWARD_AMOUNT) + ' مرة واحدة لكل درس.',
            'You passed the lesson test. The reward is ' + REWARD_TEST + ' coins, once per lesson.')
        : L('محتاج ' + num(PASS) + ' من ' + num(questions.length) + '. جرّب تاني — الأسئلة بتتغيّر.',
            'You need ' + PASS + ' of ' + questions.length + '. Try again — the questions change.')) + '</p>' +
      '<div class="lt-actions">' +
        '<button type="button" class="lt-btn" id="ltAgain">' + L('جرّب تاني', 'Try again') + '</button>' +
        (bookParam
          ? '<a class="lt-btn is-ghost" href="./books.html">' + L('ارجع للملازم', 'Back to the notes') + '</a>'
          : '<a class="lt-btn is-ghost" href="./' + bookName + '/' + (unit ? unit.slug : 'index.html') + '">' + L('ارجع للدرس', 'Back to the lesson') + '</a>') +
        '<a class="lt-btn is-ghost" href="./points.html">' + L('نقطي', 'My points') + '</a>' +
      '</div>' +
      '<div id="ltReward"></div>';
    el('ltAgain').addEventListener('click', function () { start(true); });
    renderHead();

    if (!passed) return;
    if (rewardDone) return;
    rewardDone = true;
    var local = (passMap()[accountKey()] || {})[unitId] || {};
    call({ action: 'lessonReward', lessonId: unitId, kind: rewardKind, score: score, total: questions.length }).then(function (d) {
      var out = el('ltReward');
      if (!out) return;
      if (d && d.ok) {
        if (typeof d.coins === 'number') { coins = d.coins; renderHead(); }
        out.innerHTML = d.awarded
          ? '<p class="lt-feedback is-right">' + L('+' + num(d.awarded) + ' ' + unitWord(d.awarded) + ' اتضافت لرصيدك.', '+' + d.awarded + ' coins added to your balance.') + '</p>'
          : '<p class="lt-feedback">' + L('المكافأة بتتاخد مرة واحدة لكل درس — خدتها قبل كده.', 'The reward is once per lesson — you already have it.') + '</p>';
      } else if (!credential()) {
        out.innerHTML = '<p class="lt-feedback">' + L('سجّل الدخول من الموقع عشان المكافأة تتسجل على حسابك.', 'Sign in on the site so the reward is saved to your account.') + '</p>';
      } else if (local.passed) {
        out.innerHTML = '<p class="lt-feedback">' + L('المكافأة بتتاخد مرة واحدة لكل درس — خدتها قبل كده.', 'The reward is once per lesson — you already have it.') + '</p>';
      }
    });
  }

  function start(again) {
    var attempt = 0;
    if (again) {
      try { attempt = Number(sessionStorage.getItem('lt-attempt:' + unitId) || 0) + 1; } catch (e) { attempt = 1; }
      try { sessionStorage.setItem('lt-attempt:' + unitId, String(attempt)); } catch (e) {}
    }
    questions = build(unit, attempt);
    answers = [];
    index = 0;
    rewardDone = false;
    renderCard();
  }

  function loadCoins() {
    call({ action: 'shop' }).then(function (d) {
      if (d && d.ok && typeof d.coins === 'number') { coins = d.coins; renderHead(); }
    });
  }

  function syncDir() {
    var ar = false;
    try { ar = I18N.get() === 'ar'; } catch (e) {}
    document.documentElement.lang = ar ? 'ar' : 'en';
    document.documentElement.dir = ar ? 'rtl' : 'ltr';
    document.body.dir = ar ? 'rtl' : 'ltr';
  }

  function withData(fn) {
    var s = document.createElement('script');
    s.src = './' + bookName + '/data.js';
    s.onload = fn;
    s.onerror = function () {
      el('ltCard').innerHTML = '<p class="lt-sub">' + esc(L('مش لاقي بيانات الدرس.', 'Lesson data not found.')) + '</p>';
    };
    document.body.appendChild(s);
  }

  function boot() {
    try {
      var saved = (typeof loadData === 'function') ? loadData('englishbot_lang', null) : null;
      if (saved && typeof I18N !== 'undefined' && I18N.set) I18N.set(saved);
    } catch (e) {}
    el('ltLang').addEventListener('click', function () {
      try { I18N.set(I18N.get() === 'ar' ? 'en' : 'ar'); } catch (e) {}
      syncDir();
      if (unit) { start(false); } else { renderHead(); }
    });
    syncDir();
    renderHead();
    withData(function () {
      /* data.js بيعرّف BOOK بـconst، فمش على window — بنقراه من الاسم العام */
      var book = null;
      try { book = (typeof BOOK !== 'undefined') ? BOOK : window.BOOK; } catch (e) { book = window.BOOK; }
      if (!book || !book.units) return;
      if (bookParam) {
        /* ملزمة كاملة: بنجمع أسئلة كل الوحدات في بنك واحد */
        var allChoose = [], allComplete = [];
        book.units.forEach(function (u) {
          (u.choose || []).forEach(function (c) { if (c && c.q && c.a && c.opts && c.opts.length > 1) allChoose.push(c); });
          (u.complete || []).forEach(function (c) { if (c && c.q && c.accept && c.accept.length) allComplete.push(c); });
        });
        unit = {
          id: unitId,
          slug: 'index.html',
          title: { en: String(bookParam).toUpperCase() + ' book', ar: 'ملزمة ' + String(bookParam).toUpperCase() },
          choose: allChoose,
          complete: allComplete
        };
      } else {
        unit = book.units.filter(function (u) { return u.id === unitId; })[0] || book.units[0];
      }
      start(false);
      loadCoins();
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
