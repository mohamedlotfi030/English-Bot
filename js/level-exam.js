/* ==========================================================================
   Consistency English — امتحان الترقية
   بيتبني من بنك أسئلة كبير: كل وحدات المستوى (اختيار / إكمال / سماع)،
   وكل محاولة بتسحب ٤٠ سؤال مختلف. النجاح ٨٠٪. الدخول بـ١٠٠ عملة،
   والنجاح بـ٣٠٠، ومرتين في اليوم.
   ========================================================================== */
(function () {
  'use strict';

  var QUESTIONS = 40;
  var PASS_RATE = 0.8;
  var FEE = 100;          /* أول محاولة */
  var RETRY_FEE = 50;     /* كل محاولة بعدها */
  var PRIZE = 300;
  var MINUTES = 40;
  var ATTEMPTS_PER_DAY = 2;

  var params = new URLSearchParams(location.search);
  var level = (params.get('level') || '').toUpperCase();
  var book = (level || 'A1').toLowerCase();
  var bank = [];
  var picked = [];
  var answers = [];
  var index = 0;
  var coins = 0;
  var fee = 100;          /* بييجي من السيرفر: ١٠٠ أول مرة، ٥٠ بعد كده */
  var startedAt = 0;
  var timerId = 0;
  var running = false;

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
  function coinWord(n) {
    n = Math.abs(Math.round(n));
    if (en()) return n === 1 ? 'coin' : 'coins';
    if (n <= 1) return 'عملة';
    if (n <= 10) return 'عملات';
    return 'عملة';
  }
  function plain(s) { return String(s == null ? '' : s).replace(/\{\{|\}\}|\[\[|\]\]/g, ''); }
  function norm(s) {
    return String(s || '').toLowerCase().replace(/[.!?,;:"']/g, '').replace(/\s+/g, ' ').trim();
  }

  /* ---------- بنك الأسئلة ---------- */
  function buildBank(data) {
    var out = [];
    (data.units || []).forEach(function (u) {
      var title = (u.title && (en() ? u.title.en : u.title.ar)) || u.id;
      (u.choose || []).forEach(function (c) {
        if (!c || !c.q || !c.a || !c.opts || c.opts.length < 2) return;
        out.push({
          area: u.id, areaName: title, kind: 'choose',
          stem: c.q, opts: c.opts.slice(), answer: c.a,
          why: en() ? (c.whyEn || {}) : (c.why || {})
        });
      });
      (u.complete || []).forEach(function (c) {
        if (!c || !c.q || !c.accept || !c.accept.length) return;
        out.push({
          area: u.id, areaName: title, kind: 'complete',
          stem: c.q, accept: c.accept.map(function (x) { return norm(x); }),
          hint: en() ? (c.hintEn || c.hint || '') : (c.hint || ''),
          why: en() ? (c.whyEn || '') : (c.why || '')
        });
      });
      (u.examples || []).forEach(function (ex) {
        var text = ex && ex.en ? String(ex.en) : '';
        if (text.split(/\s+/).length < 4) return;
        out.push({ area: u.id, areaName: title, kind: 'listen', say: text, accept: [norm(text)], why: '' });
      });
    });
    return out;
  }

  /* خلط الاختيارات: ترتيب الاختيارات في الملف ثابت، فلو ما خلطناهوش
     الإجابة بتقعد في نفس المكان في كل محاولة لكل الناس. */
  function shuffled(list) {
    var a = list.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function draw(n, attempt) {
    /* خلط عشوائي حقيقي كل محاولة، مع محاولة توزيع الأسئلة على كل الوحدات */
    var pool = bank.slice();
    for (var i = pool.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = pool[i]; pool[i] = pool[j]; pool[j] = t;
    }
    var byArea = {};
    pool.forEach(function (q) { (byArea[q.area] = byArea[q.area] || []).push(q); });
    var areas = Object.keys(byArea);
    var out = [];
    var round = 0;
    while (out.length < n && round < 20) {
      for (var a = 0; a < areas.length && out.length < n; a++) {
        var list = byArea[areas[a]];
        if (list[round]) out.push(list[round]);
      }
      round += 1;
    }
    return out.slice(0, n).map(function (q) {
      if (q.kind !== 'choose') return q;
      var copy = {};
      for (var k in q) if (Object.prototype.hasOwnProperty.call(q, k)) copy[k] = q[k];
      copy.opts = shuffled(q.opts);
      return copy;
    });
  }

  /* ---------- التقدّم والبوابة ---------- */
  function progressKey() { return 'ce-' + book + '-progress-v2'; }
  function lessonStatus() {
    var done = 0, total = 0;
    var all = {};
    try { all = JSON.parse(localStorage.getItem(progressKey()) || '{}') || {}; } catch (e) { all = {}; }
    (window.__units || []).forEach(function (u) {
      total += 1;
      var st = all[u.id];
      if (st && st.finished) done += 1;
    });
    return { done: done, total: total };
  }

  function attemptsToday() {
    var today = new Date();
    var key = today.getFullYear() + '-' + (today.getMonth() + 1) + '-' + today.getDate();
    var all = {};
    try { all = JSON.parse(localStorage.getItem('ce.exam-attempts') || '{}') || {}; } catch (e) { all = {}; }
    var mine = all[key] || {};
    return { key: key, all: all, used: Number(mine[level] || 0) };
  }
  function noteAttempt() {
    var a = attemptsToday();
    a.all[a.key] = a.all[a.key] || {};
    a.all[a.key][level] = a.used + 1;
    try { localStorage.setItem('ce.exam-attempts', JSON.stringify(a.all)); } catch (e) {}
  }

  /* ---------- السيرفر ---------- */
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

  /* ---------- الشاشات ---------- */
  function renderHead() {
    el('exTitle').textContent = L('امتحان الترقية', 'Level-up exam');
    el('exBack').textContent = L('← الموقع', '← Back to the site');
    el('exLang').textContent = en() ? 'ع' : 'EN';
    el('exCoins').textContent = num(coins);
    el('exUnitLbl').textContent = coinWord(coins);
  }

  function renderIntro() {
    var lessons = lessonStatus();
    var attempts = attemptsToday();
    var ready = lessons.total > 0 && lessons.done >= lessons.total;
    var canPay = coins >= fee;
    var left = Math.max(0, ATTEMPTS_PER_DAY - attempts.used);
    /* البوابة الحقيقية دلوقتي: دروس المستوى. الملازم والكلمات لسه مش متتبَّعة،
       فمش بنحطها كشرط ولا بنقول إن الامتحان مقفول عليها. */
    var rows = [
      { label: L('دروس المستوى', 'Lessons of this level'), value: num(lessons.done) + ' / ' + num(lessons.total), ok: ready }
    ];
    el('exIntro').innerHTML =
      '<div class="ex-intro">' +
        '<h2>' + L('امتحان ' + level, level + ' level-up exam') + '</h2>' +
        '<p>' + L(
          num(QUESTIONS) + ' سؤال مختلط (اختيار، إكمال، سماع) من كل وحدات المستوى، بوقت ' + num(MINUTES) + ' دقيقة، والنجاح ' + num(PASS_RATE * 100) + '٪. أول محاولة بـ' + num(FEE) + ' ' + coinWord(FEE) + '، وكل محاولة بعدها بـ' + num(RETRY_FEE) + '، مش بترجع. والنجاح بـ' + num(PRIZE) + ' ' + coinWord(PRIZE) + '.',
          QUESTIONS + ' mixed questions (choice, completion, listening) from every unit of the level, ' + MINUTES + ' minutes, pass at ' + (PASS_RATE * 100) + '%. The first attempt costs ' + FEE + ' coins, each retry ' + RETRY_FEE + ', non-refundable. Passing pays ' + PRIZE + ' coins.'
        ) + '</p>' +
        '<ul class="ex-check">' + rows.map(function (r) {
          return '<li class="' + (r.ok ? 'is-done' : 'is-missing') + '"><span class="tick"></span><span>' + esc(r.label) + '</span><span class="num">' + esc(r.value) + '</span></li>';
        }).join('') + '</ul>' +
        '<p class="ex-price">' + L('محاولات النهاردة: ' + num(attempts.used) + ' من ' + num(ATTEMPTS_PER_DAY) + ' — فاضل ' + num(left) + '.',
          'Attempts today: ' + attempts.used + ' of ' + ATTEMPTS_PER_DAY + ' — ' + left + ' left.') + '</p>' +
        '<div class="ex-actions">' +
          '<button type="button" class="lt-btn" id="exStart"' + ((ready && canPay && left > 0 && credential()) ? '' : ' disabled') + '>' +
            L('ابدأ — ' + num(fee) + ' ' + coinWord(fee), 'Start — ' + fee + ' coins') + '</button>' +
          '<a class="lt-btn is-ghost" href="./points.html">' + L('نقطي', 'My points') + '</a>' +
        '</div>' +
        '<p class="ex-price" id="exWhy"></p>' +
      '</div>';
    var why = '';
    if (!credential()) why = L('محتاج تسجيل دخول الأول.', 'Sign in first.');
    else if (!ready) why = L('لسه فاضل دروس في المستوى ده.', 'You still have lessons left in this level.');
    else if (!canPay) why = L('محتاج ' + num(fee - coins) + ' ' + coinWord(fee - coins) + ' كمان للدخول.', 'You need ' + (fee - coins) + ' more coins to enter.');
    else if (left <= 0) why = L('خلصت محاولتين النهاردة. ارجع بكرة.', 'You used both attempts today. Come back tomorrow.');
    el('exWhy').textContent = why;
    el('exStart').addEventListener('click', startExam);
  }

  function startExam() {
    if (running) return;
    var btn = el('exStart');
    if (btn) btn.disabled = true;
    call({ action: 'examStart', level: level, fee: fee }).then(function (d) {
      if (d && d.ok) {
        if (typeof d.coins === 'number') { coins = d.coins; renderHead(); }
        noteAttempt();
        runExam();
        return;
      }
      if (d && d.error === 'no_coins') { el('exWhy').textContent = L('الرصيد مش كافي للدخول.', 'Not enough coins to enter.'); if (btn) btn.disabled = false; return; }
      if (d && d.error === 'limit') { el('exWhy').textContent = L('خلصت محاولتين النهاردة.', 'Both attempts used today.'); return; }
      /* السيرفر لسه من غير الأكشن: مش بنخصم ومش بنبدأ امتحان بفلوس */
      el('exWhy').textContent = L('الدفع لسه مش متاح على السيرفر — الامتحان مش هيبدأ عشان منخصمش عملات على الفاضي.', 'Payment is not live on the server yet — the exam will not start so no coins are taken.');
      if (btn) btn.disabled = false;
    });
  }

  function runExam() {
    running = true;
    picked = draw(QUESTIONS, Date.now());
    answers = [];
    index = 0;
    startedAt = Date.now();
    el('exIntro').hidden = true;
    el('exDots').hidden = false;
    el('exCard').hidden = false;
    el('exTimer').hidden = false;
    startTimer();
    renderCard();
  }

  function startTimer() {
    var end = startedAt + MINUTES * 60 * 1000;
    clearInterval(timerId);
    timerId = setInterval(function () {
      var left = Math.max(0, end - Date.now());
      var m = Math.floor(left / 60000);
      var s = Math.floor((left % 60000) / 1000);
      var box = el('exTimer');
      box.textContent = String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
      box.classList.toggle('is-low', left < 5 * 60000);
      if (left <= 0) { clearInterval(timerId); finish(); }
    }, 500);
  }

  function dots() {
    return picked.map(function (q, i) {
      var cls = 'is-' + (i < answers.length ? (answers[i].ok ? 'done' : 'miss') : (i === index ? 'now' : 'idle'));
      return '<i class="' + cls + '"></i>';
    }).join('');
  }

  function speak(text) {
    try {
      if (!window.speechSynthesis) return;
      var u = new SpeechSynthesisUtterance(text);
      u.lang = 'en-US';
      u.rate = 0.92;
      speechSynthesis.cancel();
      speechSynthesis.speak(u);
    } catch (e) {}
  }

  function renderCard() {
    if (index >= picked.length) { finish(); return; }
    var q = picked[index];
    el('exDots').innerHTML = dots();
    var head = '<p class="lt-q">' + num(index + 1) + ' / ' + num(picked.length) + ' · ' + esc(q.areaName) + '</p>';
    var body = '';
    if (q.kind === 'listen') {
      body = '<p class="lt-stem">' + L('اسمع الجملة واكتبها زي ما سمعتها.', 'Listen and type the sentence you hear.') + '</p>' +
        '<div class="lt-input-row"><input class="lt-input" id="exInput" type="text" dir="ltr" autocomplete="off" spellcheck="false">' +
        '<button type="button" class="lt-btn" id="exCheck">' + L('تحقق', 'Check') + '</button></div>' +
        '<div class="lt-foot"><button type="button" class="lt-btn is-ghost" id="exPlay">' + L('اسمع تاني', 'Play again') + '</button></div>';
    } else if (q.kind === 'choose') {
      body = '<p class="lt-stem" dir="ltr">' + esc(plain(q.stem)).replace(/_{2,}/g, '<span class="blank">____</span>') + '</p>' +
        '<div class="lt-opts">' + q.opts.map(function (o, i) {
          return '<button type="button" class="lt-opt" data-i="' + i + '" dir="ltr">' + esc(plain(o)) + '</button>';
        }).join('') + '</div>';
    } else {
      body = '<p class="lt-stem" dir="ltr">' + esc(plain(q.stem)).replace(/_{2,}/g, '<span class="blank">____</span>') + '</p>' +
        '<div class="lt-input-row"><input class="lt-input" id="exInput" type="text" dir="ltr" autocomplete="off" spellcheck="false" placeholder="' + esc(q.hint || '') + '">' +
        '<button type="button" class="lt-btn" id="exCheck">' + L('تحقق', 'Check') + '</button></div>';
    }
    el('exCard').innerHTML = head + body + '<div class="lt-foot" id="exFoot"></div>';
    el('exCard').querySelectorAll('.lt-opt').forEach(function (b) {
      b.addEventListener('click', function () { answer(Number(this.getAttribute('data-i'))); });
    });
    var check = el('exCheck');
    if (check) {
      check.addEventListener('click', function () { answerText(); });
      el('exInput').addEventListener('keydown', function (e) { if (e.key === 'Enter') answerText(); });
      el('exInput').focus();
    }
    var play = el('exPlay');
    if (play) { play.addEventListener('click', function () { speak(q.say); }); speak(q.say); }
    renderHead();
  }

  function next() {
    index += 1;
    renderCard();
  }

  function answer(i) {
    var q = picked[index];
    var ok = String(q.opts[i]) === String(q.answer);
    el('exCard').querySelectorAll('.lt-opt').forEach(function (b, bi) {
      if (String(q.opts[bi]) === String(q.answer)) b.classList.add('is-right');
      else if (bi === i) b.classList.add('is-wrong');
      b.disabled = true;
    });
    answers.push({ ok: ok, area: q.area, areaName: q.areaName, kind: q.kind });
    el('exFoot').innerHTML = '<button type="button" class="lt-btn" id="exNext">' + L('التالي', 'Next') + '</button>';
    el('exNext').addEventListener('click', next);
    el('exDots').innerHTML = dots();
  }

  function answerText() {
    var q = picked[index];
    var input = el('exInput');
    var value = norm(input.value);
    if (!value) { input.focus(); return; }
    var ok = q.accept.some(function (a) { return a === value; });
    input.disabled = true;
    var check = el('exCheck');
    if (check) check.disabled = true;
    answers.push({ ok: ok, area: q.area, areaName: q.areaName, kind: q.kind });
    var fb = document.createElement('p');
    fb.className = 'lt-feedback ' + (ok ? 'is-right' : 'is-wrong');
    fb.innerHTML = ok ? L('صح', 'Correct') : L('الصح: ', 'Answer: ') + '<b dir="ltr">' + esc(q.kind === 'listen' ? q.say : q.accept[0]) + '</b>';
    el('exCard').insertBefore(fb, el('exFoot'));
    el('exFoot').innerHTML = '<button type="button" class="lt-btn" id="exNext">' + L('التالي', 'Next') + '</button>';
    el('exNext').addEventListener('click', next);
    el('exDots').innerHTML = dots();
  }

  function finish() {
    if (!running) return;
    running = false;
    clearInterval(timerId);
    el('exTimer').hidden = true;
    el('exDots').hidden = true;
    el('exCard').hidden = true;
    var total = picked.length;
    var score = answers.filter(function (a) { return a.ok; }).length;
    var rate = total ? score / total : 0;
    var passed = rate >= PASS_RATE;

    /* المناطق الضعيفة: كل وحدة تحت ٦٠٪ */
    var byArea = {};
    answers.forEach(function (a) {
      var rec = byArea[a.area] = byArea[a.area] || { name: a.areaName, ok: 0, all: 0 };
      rec.all += 1;
      if (a.ok) rec.ok += 1;
    });
    var weak = Object.keys(byArea).map(function (k) {
      var r = byArea[k];
      return { name: r.name, rate: r.all ? r.ok / r.all : 0, ok: r.ok, all: r.all };
    }).filter(function (r) { return r.rate < 0.6; }).sort(function (a, b) { return a.rate - b.rate; });

    var box = el('exResult');
    box.hidden = false;
    box.innerHTML = '<h2>' + (passed ? L('عدّيت وطلعت للمستوى اللي بعده', 'Passed — you moved up') : L('مش كفاية المرة دي', 'Not this time')) + '</h2>' +
      '<div class="score" dir="ltr">' + num(score) + ' / ' + num(total) + '</div>' +
      '<p>' + (passed
        ? L('نجحت بنسبة ' + num(Math.round(rate * 100)) + '٪. المكافأة ' + num(PRIZE) + ' ' + coinWord(PRIZE) + ' والمستوى اتحدّث.',
            'You scored ' + Math.round(rate * 100) + '%. Prize ' + PRIZE + ' coins and your level moved up.')
        : L('محتاج ' + num(PASS_RATE * 100) + '٪. راجع المناطق اللي تحت، وعندك محاولتين بس في اليوم.',
            'You need ' + (PASS_RATE * 100) + '%. Review the areas below; two attempts a day only.')) + '</p>' +
      (weak.length
        ? '<ul class="ex-weak">' + weak.map(function (w) {
            return '<li><span>' + esc(w.name) + '</span><b dir="ltr">' + num(w.ok) + '/' + num(w.all) + '</b></li>';
          }).join('') + '</ul>'
        : '') +
      '<div class="lt-actions" style="margin-top:16px">' +
        '<a class="lt-btn" href="./' + book + '/index.html">' + L('ارجع للدروس', 'Back to lessons') + '</a>' +
        '<a class="lt-btn is-ghost" href="./points.html">' + L('نقطي', 'My points') + '</a>' +
      '</div>' +
      '<div id="exReward"></div>';

    if (!passed) return;
    call({ action: 'examFinish', level: level, score: score, total: total, prize: PRIZE }).then(function (d) {
      var out = el('exReward');
      if (!out) return;
      if (d && d.ok) {
        if (typeof d.coins === 'number') { coins = d.coins; renderHead(); }
        out.innerHTML = '<p class="lt-feedback is-right">' + L('+' + num(d.awarded || PRIZE) + ' ' + coinWord(d.awarded || PRIZE) + '، ومستواك بقى ' + esc(d.level || ''), '+' + (d.awarded || PRIZE) + ' coins, level now ' + esc(d.level || '')) + '</p>';
      } else {
        out.innerHTML = '<p class="lt-feedback">' + L('النتيجة محفوظة على الجهاز بس — السيرفر لسه مش بيسجل الترقية.', 'Result saved on this device only — the server does not record the level-up yet.') + '</p>';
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

  function loadBook() {
    var s = document.createElement('script');
    s.src = './' + book + '/data.js';
    s.onload = function () {
      var data = null;
      try { data = (typeof BOOK !== 'undefined') ? BOOK : window.BOOK; } catch (e) { data = window.BOOK; }
      if (!data || !data.units) return;
      window.__units = data.units;
      bank = buildBank(data);
      renderIntro();
    };
    s.onerror = function () {
      el('exIntro').innerHTML = '<div class="ex-intro"><p>' + esc(L('مش لاقي بيانات المستوى ده.', 'Level data not found.')) + '</p></div>';
    };
    document.body.appendChild(s);
  }

  function boot() {
    try {
      var saved = (typeof loadData === 'function') ? loadData('englishbot_lang', null) : null;
      if (saved && typeof I18N !== 'undefined' && I18N.set) I18N.set(saved);
    } catch (e) {}
    if (!level) {
      try { var lv = getLevelResult(); if (lv && lv.pick) level = String(lv.pick).toUpperCase(); } catch (e) {}
      if (!level) level = 'A1';
      book = level.toLowerCase();
    }
    el('exLang').addEventListener('click', function () {
      try { I18N.set(I18N.get() === 'ar' ? 'en' : 'ar'); } catch (e) {}
      syncDir();
      renderHead();
      if (!running && !picked.length) { bank = []; loadBook(); }
    });
    syncDir();
    renderHead();
    call({ action: 'shop' }).then(function (d) {
      if (d && d.ok && typeof d.coins === 'number') { coins = d.coins; renderHead(); if (!running && bank.length) renderIntro(); }
    });
    call({ action: 'examInfo', level: level }).then(function (d) {
      if (d && d.ok) {
        if (typeof d.fee === 'number') fee = d.fee;
        if (typeof d.coins === 'number') coins = d.coins;
        renderHead();
        if (!running) renderIntro();
      }
    });
    loadBook();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
