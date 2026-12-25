/* ==========================================================================
   Consistency English — المساعد (companion widget)
   2D layered WebP renderer + daily challenge. The 3D upgrade slot is unwired.

   Public API (window.CECompanion):
     mount() / unmount() / refresh()
     setState('welcome'|'done'|'oops'|'thinking'|'party'|'sleep')
     say('text')
     setSettings({enabled, gender, style}) / getSettings()
     hook3D(fn)
     challenge.open() / .close() / .today() / .submit('text') / .streak()
   ========================================================================== */
(function (global, document) {
  'use strict';

  var KEY = 'ce.companion';
  var CH_KEY = 'ce.companion.challenge';
  /* Off until the visitor switches her on from Settings (and is signed in
     with Google). The banner on the home page explains who she is. */
  var DEFAULTS = { enabled: false, gender: 'girl', style: 'anime', voice: true };

  var STATES = {
    welcome:  { eyes: 'open',   mouth: 'orig',  bubble: 'أهلاً! أنا مساعدك في Consistency English' },
    done:     { eyes: 'happy',  mouth: 'grin',  bubble: 'تمام كده! إجابة صح ✓' },
    oops:     { eyes: 'open',   mouth: 'half',  bubble: 'قربت… راجع كلمة واحدة وابعت تاني' },
    thinking: { eyes: 'open',   mouth: 'flat',  bubble: 'ثانية واحدة… بفكر' },
    party:    { eyes: 'happy',  mouth: 'grin',  bubble: 'مبروك! كملت الدرس' },
    sleep:    { eyes: 'closed', mouth: 'small', bubble: '' }
  };

  var MOUTH_CYCLE = ['open', 'half', 'orig', 'flat'];
  var BASE = detectBase();

  var el = {};
  var state = { name: 'welcome', gender: 'girl', eye: 'open', mouth: 'orig' };
  var timers = { blink: 0, talk: 0, bubble: 0, intro: 0 };
  var talking = false, mounted = false, preloaded = {};

  /* ------------------------------------------------------------------ utils */
  function detectBase() {
    var s = document.currentScript;
    if (s && s.src) return s.src.replace(/[^/]*$/, '');
    return '';
  }
  function asset(g, n) { return BASE + 'assets/' + g + '/' + n + '.webp'; }
  function rand(a, b) { return a + Math.random() * (b - a); }
  function pad(n) { return (n < 10 ? '0' : '') + n; }

  function readSettings() {
    var raw = null;
    try { raw = JSON.parse(global.localStorage.getItem(KEY) || 'null'); } catch (e) { raw = null; }
    var out = { enabled: DEFAULTS.enabled, gender: DEFAULTS.gender, style: DEFAULTS.style, voice: DEFAULTS.voice };
    if (raw && typeof raw === 'object') {
      if (typeof raw.enabled === 'boolean') out.enabled = raw.enabled;
      if (raw.gender === 'girl' || raw.gender === 'boy') out.gender = raw.gender;
      if (typeof raw.style === 'string' && raw.style) out.style = raw.style;
      if (typeof raw.voice === 'boolean') out.voice = raw.voice;
    }
    return out;
  }
  function writeSettings(patch) {
    var next = readSettings(), k;
    for (k in patch) if (Object.prototype.hasOwnProperty.call(patch, k)) next[k] = patch[k];
    try { global.localStorage.setItem(KEY, JSON.stringify(next)); } catch (e) {}
    return next;
  }

  /* التفعيل محتاج تسجيل دخول بجوجل. Auth بيتحمّل قبلنا في كل صفحة. */
  function signedIn() {
    try { return !!(global.Auth && global.Auth.current && global.Auth.current()); }
    catch (e) { return false; }
  }

  /* ------------------------------------------------------------------- dom */
  function build() {
    var root = document.createElement('div');
    root.id = 'ce-companion';
    root.setAttribute('data-gender', state.gender);
    root.setAttribute('aria-hidden', 'true');
    root.innerHTML =
      '<div class="ce-card" id="ce-card" data-open="0" role="dialog" aria-label="تحدي اليوم">' +
        '<div class="ce-card-head">' +
          '<span class="ce-card-title">تحدي اليوم</span>' +
          '<span class="ce-lv" id="ce-lv">A2</span>' +
        '</div>' +
        '<p class="ce-sub" id="ce-sub"></p>' +
        '<p class="ce-sent" id="ce-sent" dir="ltr"></p>' +
        '<p class="ce-write">اكتب التصحيح في البطاقة وابعت</p>' +
        '<form class="ce-form" id="ce-form" autocomplete="off">' +
          '<input id="ce-input" type="text" dir="ltr" spellcheck="false" ' +
                 'placeholder="اكتب الجملة الصح…" aria-label="تصحيح الجملة">' +
          '<button type="submit" id="ce-send">صحّح</button>' +
        '</form>' +
        '<p class="ce-feedback" id="ce-feedback" data-kind=""></p>' +
        '<div class="ce-foot">' +
          '<span class="ce-streak" id="ce-streak">استريك: 0</span>' +
          '<span class="ce-foot-btns">' +
            '<button type="button" class="ce-replay" id="ce-replay">اسمع</button>' +
            '<button type="button" class="ce-close" id="ce-close" aria-label="إغلاق">إغلاق</button>' +
          '</span>' +
        '</div>' +
      '</div>' +
      '<button type="button" class="ce-chip" id="ce-chip">تحدي اليوم</button>' +
      '<div class="ce-bubble" id="ce-bubble"></div>' +
      '<div class="ce-dots" aria-hidden="true"><i></i><i></i><i></i></div>' +
      '<div class="ce-zzz" aria-hidden="true">z z z</div>' +
      '<div class="ce-stage">' +
        '<div class="ce-sway"><div class="ce-breathe"><div class="ce-hair">' +
          '<img class="ce-body" alt="">' +
          '<img class="ce-eyes" alt="">' +
          '<img class="ce-mouth" alt="">' +
        '</div></div></div>' +
        '<div class="ce-sparkles" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>' +
        '<div class="ce-3d"></div>' +
      '</div>';

    document.body.appendChild(root);
    el.root = root;
    el.body = root.querySelector('.ce-body');
    el.eyes = root.querySelector('.ce-eyes');
    el.mouth = root.querySelector('.ce-mouth');
    el.bubble = root.querySelector('.ce-bubble');
    el.slot3d = root.querySelector('.ce-3d');
    el.stage = root.querySelector('.ce-stage');
    el.card = root.querySelector('#ce-card');
    el.chip = root.querySelector('#ce-chip');
    el.form = root.querySelector('#ce-form');
    el.input = root.querySelector('#ce-input');
    el.sub = root.querySelector('#ce-sub');
    el.sent = root.querySelector('#ce-sent');
    el.lv = root.querySelector('#ce-lv');
    el.feedback = root.querySelector('#ce-feedback');
    el.streak = root.querySelector('#ce-streak');
    el.replay = root.querySelector('#ce-replay');
    el.dots = root.querySelector('.ce-dots');
    el.zzz = root.querySelector('.ce-zzz');
    el.sparkles = root.querySelector('.ce-sparkles');
    el.stage.setAttribute('role', 'button');
    el.stage.setAttribute('tabindex', '0');
    el.stage.setAttribute('aria-label', 'المساعد — افتح تحدي اليوم');
    el.stage.addEventListener('click', function () { openCard(); });
    el.stage.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openCard(); }
    });
    if (el.replay) el.replay.addEventListener('click', function () { replayLine(); });

    el.form.addEventListener('submit', function (e) {
      e.preventDefault();
      submitAnswer(el.input.value);
    });
    root.querySelector('#ce-close').addEventListener('click', function () { closeCard(); });
    el.chip.addEventListener('click', function () { openCard(); });
  }

  function paint() {
    if (!mounted) return;
    el.body.src = asset(state.gender, 'body');
    el.eyes.src = asset(state.gender, 'eyes_' + state.eye);
    el.mouth.src = asset(state.gender, 'mouth_' + state.mouth);
  }

  function preload() {
    var names = ['body', 'eyes_open', 'eyes_closed', 'eyes_happy',
                 'mouth_orig', 'mouth_open', 'mouth_half', 'mouth_flat',
                 'mouth_grin', 'mouth_small'];
    ['girl', 'boy'].forEach(function (g) {
      names.forEach(function (n) {
        var k = g + '/' + n;
        if (preloaded[k]) return;
        var img = new Image(); img.src = asset(g, n); preloaded[k] = img;
      });
    });
  }

  /* -------------------------------------------------------------- animation */
  function scheduleBlink() {
    clearTimeout(timers.blink);
    timers.blink = setTimeout(function () {
      if (!mounted) return;
      if (state.eye === 'open') {
        state.eye = 'closed';
        el.eyes.src = asset(state.gender, 'eyes_closed');
        setTimeout(function () {
          if (!mounted || state.eye !== 'closed') return;
          state.eye = 'open';
          el.eyes.src = asset(state.gender, 'eyes_open');
          scheduleBlink();
        }, 115);
      } else {
        scheduleBlink();
      }
    }, rand(2600, 5600));
  }

  function startTalking() {
    if (talking) return;
    talking = true;
    var i = 0;
    (function step() {
      if (!talking || !mounted) return;
      state.mouth = MOUTH_CYCLE[i % MOUTH_CYCLE.length];
      i++;
      el.mouth.src = asset(state.gender, 'mouth_' + state.mouth);
      timers.talk = setTimeout(step, rand(95, 165));
    })();
  }
  function stopTalking() {
    talking = false;
    clearTimeout(timers.talk);
    if (!mounted) return;
    state.mouth = (STATES[state.name] || STATES.welcome).mouth;
    el.mouth.src = asset(state.gender, 'mouth_' + state.mouth);
  }

  function showBubble(text, ms) {
    if (!mounted) return;
    clearTimeout(timers.bubble);
    if (!text) { el.bubble.textContent = ''; el.bubble.removeAttribute('data-show'); return; }
    peekIn();
    el.bubble.textContent = text;
    el.bubble.setAttribute('data-show', '1');
    startTalking();
    timers.bubble = setTimeout(function () {
      el.bubble.removeAttribute('data-show');
      stopTalking();
      setTimeout(function () { if (el.bubble) el.bubble.textContent = ''; }, 320);
      peekOutSoon(1800);
    }, ms || 4200);
  }

  /* ======================================================================
     الحركة — تطل من الحد، تبص، تلوّح، تفكر، تفرح، تشجّع، تنام، وتظبط الحجاب
     كلها CSS transforms على طبقات، محترمة لـprefers-reduced-motion
     ====================================================================== */
  var anim = { peek: 1, peekTimer: 0, lookTimer: 0, idleTimer: 0, hairTimer: 0, moodTimer: 0, asleep: false };

  function reduced() {
    try { return !!(global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches); }
    catch (e) { return false; }
  }
  function setAttr(name, value) {
    if (!mounted || !el.root) return;
    if (value === null) el.root.removeAttribute(name);
    else el.root.setAttribute(name, value);
  }
  function peekIn() {
    if (!mounted) return;
    if (anim.asleep) wake();
    clearTimeout(anim.peekTimer);
    anim.peek = 0;
    setAttr('data-peek', '0');
  }
  function peekOutSoon(ms) {
    if (!mounted) return;
    clearTimeout(anim.peekTimer);
    anim.peekTimer = setTimeout(function () {
      if (!mounted || ch.open || document.hidden || anim.asleep) return;
      anim.peek = 1;
      setAttr('data-peek', '1');
    }, (ms == null ? 2600 : ms));
  }
  function mood(name, ms) {
    if (!mounted) return;
    clearTimeout(anim.moodTimer);
    setAttr('data-mood', name);
    anim.moodTimer = setTimeout(function () { setAttr('data-mood', null); }, ms || 1800);
  }
  function wave() {
    if (!mounted) return;
    peekIn();
    if (reduced()) return;
    setAttr('data-wave', '1');
    setTimeout(function () { setAttr('data-wave', null); }, 1600);
  }
  function lookAround() {
    if (!mounted || reduced()) return;
    setAttr('data-look', '1');
    setTimeout(function () { setAttr('data-look', null); }, 2700);
  }
  function happy() {
    if (!mounted) return;
    if (reduced()) return;
    setAttr('data-mood', 'happy');
    clearTimeout(anim.moodTimer);
    anim.moodTimer = setTimeout(function () { setAttr('data-mood', null); }, 1400);
  }
  function shakeHead() {
    if (!mounted || reduced()) return;
    setAttr('data-mood', 'shake');
    clearTimeout(anim.moodTimer);
    anim.moodTimer = setTimeout(function () { setAttr('data-mood', null); }, 1000);
  }
  function sleepNow() {
    if (!mounted || ch.open || anim.asleep) return;
    anim.asleep = true;
    stopVoice();
    state.eye = 'closed'; state.mouth = 'small';
    el.eyes.src = asset(state.gender, 'eyes_closed');
    el.mouth.src = asset(state.gender, 'mouth_small');
    setAttr('data-asleep', '1');
    setAttr('data-peek', '1');
  }
  function wake() {
    if (!anim.asleep) return;
    anim.asleep = false;
    setAttr('data-asleep', null);
    state.eye = 'open'; state.mouth = 'orig';
    if (mounted) {
      el.eyes.src = asset(state.gender, 'eyes_open');
      el.mouth.src = asset(state.gender, 'mouth_orig');
      scheduleBlink();
    }
    touchIdle();
  }
  function touchIdle() {
    clearTimeout(anim.idleTimer);
    anim.idleTimer = setTimeout(sleepNow, 120000);   /* دقيقتين سكون */
  }
  /* أي حركة من الزائر بتصحّيها وبترجّع عدّاد السكون */
  function onActivity() {
    if (!mounted) return;
    touchIdle();
    if (anim.asleep) wake();
  }
  function scheduleHairfix() {
    clearTimeout(anim.hairTimer);
    anim.hairTimer = setTimeout(function () {
      if (mounted && !reduced() && !anim.asleep) {
        setAttr('data-hairfix', '1');
        setTimeout(function () { setAttr('data-hairfix', null); }, 1100);
      }
      scheduleHairfix();
    }, rand(18000, 42000));
  }
  var eyesRaf = 0, eyesAt = null;
  function eyesFollow(e) {
    eyesAt = e;
    if (eyesRaf) return;
    eyesRaf = global.requestAnimationFrame(function () {
      eyesRaf = 0;
      var ev = eyesAt;
      if (!mounted || !ev || reduced() || anim.asleep || !el.eyes || !el.stage) return;
      if (anim.peek === 1 && !ch.open) { el.eyes.style.transform = ''; return; }
      var r = el.stage.getBoundingClientRect();
      var cx = r.left + r.width / 2, cy = r.top + r.height * 0.24;
      var dx = Math.max(-1, Math.min(1, (ev.clientX - cx) / 240));
      var dy = Math.max(-1, Math.min(1, (ev.clientY - cy) / 240));
      el.eyes.style.transform = 'translate(' + (dx * 3).toFixed(1) + 'px,' + (dy * 2).toFixed(1) + 'px)';
    });
  }
  function peekCycle() {
    clearTimeout(anim.peekTimer);
    anim.peekTimer = setTimeout(function () {
      if (!mounted) return;
      if (document.hidden || ch.open || anim.asleep || reduced() || busy()) { peekCycle(); return; }
      peekIn();
      lookAround();
      showBubble(resolveLine('idle') || 'عايز تحدي؟ دوس عليّا', 5200);
      setTimeout(peekCycle, 9000);
    }, rand(40000, 75000));
  }

  /* ---------------------------------------------------------------- expressions */
  function express(name) {
    if (!STATES[name]) return;
    state.name = name;
    state.eye = STATES[name].eyes;
    state.mouth = STATES[name].mouth;
    if (!mounted) return;
    el.eyes.src = asset(state.gender, 'eyes_' + state.eye);
    if (!talking) el.mouth.src = asset(state.gender, 'mouth_' + state.mouth);
    if (state.eye === 'open') scheduleBlink();
  }

  function setState(name) {
    express(name);
    if (mounted) showBubble((STATES[name] || {}).bubble || '');
  }

  /* ======================================================================
     التحدي اليومي
     ====================================================================== */
  var ch = { item: null, solved: false, open: false };

  function dayIndex() {
    var d = new Date();
    return Math.floor(new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime() / 86400000);
  }
  function dayKey() {
    var d = new Date();
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  }
  function bank() { return global.CE_CHALLENGES || []; }

  function readStreak() {
    var s = null;
    try { s = JSON.parse(global.localStorage.getItem(CH_KEY) || 'null'); } catch (e) { s = null; }
    if (!s || typeof s !== 'object') s = {};
    return {
      lastDay: typeof s.lastDay === 'number' ? s.lastDay : -1,
      streak: typeof s.streak === 'number' ? s.streak : 0,
      best: typeof s.best === 'number' ? s.best : 0,
      total: typeof s.total === 'number' ? s.total : 0
    };
  }
  function writeStreak(s) {
    try { global.localStorage.setItem(CH_KEY, JSON.stringify(s)); } catch (e) {}
    return s;
  }

  function todayItem() {
    var b = bank();
    if (!b.length) return null;
    return b[((dayIndex() % b.length) + b.length) % b.length];
  }

  /* --- evaluation: tolerant, not a literal string compare --- */
  function norm(s) {
    return String(s == null ? '' : s)
      .toLowerCase()
      .replace(/[’‘`]/g, "'")
      .replace(/[.,!?;:"“”()\[\]{}]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }
  /* optimal string alignment distance: counts a swapped pair as one edit,
     so a typo like "yaers" for "years" is forgiven */
  function lev(a, b) {
    var m = a.length, n = b.length, i, j, d = [], cost, v;
    if (!m) return n;
    if (!n) return m;
    for (i = 0; i <= m; i++) { d[i] = [i]; }
    for (j = 0; j <= n; j++) { d[0][j] = j; }
    for (i = 1; i <= m; i++) {
      for (j = 1; j <= n; j++) {
        cost = a.charAt(i - 1) === b.charAt(j - 1) ? 0 : 1;
        v = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
        if (i > 1 && j > 1 &&
            a.charAt(i - 1) === b.charAt(j - 2) &&
            a.charAt(i - 2) === b.charAt(j - 1)) {
          v = Math.min(v, d[i - 2][j - 2] + 1);
        }
        d[i][j] = v;
      }
    }
    return d[m][n];
  }

  function judge(answer, item) {
    var u = norm(answer);
    if (!u) return { ok: false, kind: 'empty' };
    if (!item) return { ok: false, kind: 'far' };

    var best = null, i, g, d;
    for (i = 0; i < item.good.length; i++) {
      g = norm(item.good[i]);
      d = lev(u, g);
      if (!best || d < best.d) best = { d: d, g: g };
    }
    // still the original wrong sentence
    if (lev(u, norm(item.bad)) === 0) return { ok: false, kind: 'same', target: best.g };
    if (best.d === 0) return { ok: true, kind: 'exact' };

    // typos are forgiven: 1 char on short answers, 2 on longer ones
    var tol = best.g.length >= 30 ? 2 : 1;
    if (best.d <= tol && u.length >= 8) return { ok: true, kind: 'typo' };

    var closeLimit = Math.max(4, Math.round(best.g.length * 0.18));
    if (best.d <= closeLimit) return { ok: false, kind: 'close', target: best.g };
    return { ok: false, kind: 'far', target: best.g };
  }

  function setFeedback(kind, msg, en) {
    if (!mounted || !el.feedback) return;
    el.feedback.setAttribute('data-kind', kind || '');
    el.feedback.textContent = '';
    if (msg) el.feedback.appendChild(document.createTextNode(msg));
    if (en) {
      var b = document.createElement('bdi');
      b.setAttribute('dir', 'ltr');
      b.textContent = en;
      el.feedback.appendChild(document.createTextNode(' '));
      el.feedback.appendChild(b);
    }
  }

  function streakLabel(n) {
    if (n <= 0) return 'استريك: 0';
    return 'استريك: ' + n + ' يوم';
  }

  function renderCard() {
    if (!mounted) return;
    var item = ch.item;
    var st = readStreak();
    if (!item) {
      el.sent.textContent = 'مفيش تحديات متاحة دلوقتي.';
      el.lv.textContent = '';
    } else {
      el.sent.textContent = item.bad;
      el.lv.textContent = item.lv;
    }
    el.streak.textContent = streakLabel(st.streak);
    el.card.setAttribute('data-solved', ch.solved ? '1' : '0');
    if (ch.solved && item) {
      setFeedback('solved', 'خلصت تحدي النهاردة ✓ التصحيح:', item.good[0]);
      el.input.value = '';
      el.input.setAttribute('disabled', 'disabled');
      el.input.setAttribute('placeholder', 'نرجع بكرة بتحدي جديد');
    } else {
      setFeedback('', '', '');
      el.input.removeAttribute('disabled');
      el.input.setAttribute('placeholder', 'اكتب الجملة الصح…');
    }
  }

  function setSub(t) {
    if (!el.sub) return;
    el.sub.textContent = t || '';
    el.sub.setAttribute('data-empty', t ? '0' : '1');
  }

  function openCard() {
    if (!mounted) return;
    wake();
    peekIn();
    ch.item = todayItem();
    ch.solved = readStreak().lastDay === dayIndex();
    ch.open = true;
    renderCard();
    var p = pickLine('challenge-open');
    var line = p ? fillLine(p.t, {}) : '';
    setSub(line);
    if (line) speakLine('challenge-open', p.i, line);
    el.card.setAttribute('data-open', '1');
    el.chip.setAttribute('data-show', '0');
    el.bubble.removeAttribute('data-show');
    stopTalking();
    express(ch.solved ? 'done' : 'thinking');
    setTimeout(function () { if (ch.open && !ch.solved) el.input.focus(); }, 260);
  }

  function closeCard() {
    if (!mounted) return;
    ch.open = false;
    el.card.setAttribute('data-open', '0');
    el.chip.setAttribute('data-show', '1');
    updateChip();
    if (!ch.solved) express('welcome');
    peekOutSoon(1400);
  }

  function updateChip() {
    if (!mounted) return;
    var st = readStreak();
    if (st.lastDay === dayIndex()) {
      el.chip.textContent = 'تحدي النهاردة تم ✓' + (st.streak > 0 ? ' · استريك ' + st.streak : '');
    } else {
      el.chip.textContent = 'تحدي اليوم' + (st.streak > 0 ? ' · استريك ' + st.streak : '');
    }
  }

  function submitAnswer(text) {
    var item = ch.item || todayItem();
    if (!item) return null;
    var r = judge(text, item);

    if (r.ok) {
      var st = readStreak(), d = dayIndex();
      if (st.lastDay !== d) {
        st.streak = (st.lastDay === d - 1) ? st.streak + 1 : 1;
        st.lastDay = d;
        st.total = st.total + 1;
        st.best = Math.max(st.best, st.streak);
        writeStreak(st);
      }
      ch.solved = true;
      express('done');
      happy();
      setSub(resolveLine('challenge-done', { n: arDays(st.streak) }));
      setFeedback('ok',
        r.kind === 'typo' ? 'صح ✓ (سبتلك غلطة كتابة صغيرة):' : 'صح ✓',
        item.good[0]);
      setTimeout(function () {
        if (!mounted) return;
        el.card.setAttribute('data-solved', '1');
        el.input.setAttribute('disabled', 'disabled');
        el.input.setAttribute('placeholder', 'نرجع بكرة بتحدي جديد');
        el.streak.textContent = streakLabel(readStreak().streak);
        updateChip();
      }, 700);
    } else {
      express('oops');
      shakeHead();
      setSub(resolveLine('challenge-oops'));
      var msg;
      if (r.kind === 'empty') msg = 'اكتب تصحيحك الأول 🙂';
      else if (r.kind === 'same') msg = 'دي نفس الجملة اللي فيها الغلطة — فين التصحيح؟';
      else if (r.kind === 'close') msg = 'قربت أوي… راجع حاجة صغيرة كمان.';
      else msg = 'لسه مش هي.';
      setFeedback('bad', msg, '');
      if (item.tip) el.feedback.appendChild(document.createTextNode(' ' + item.tip));
    }
    return r;
  }


  /* ======================================================================
     النصوص: say(key) بيقرا من CE_MESSAGES، ولو المفتاح مش موجود بيبقى نص حر
     ====================================================================== */
  /* أعداد عربية: ١ و٢ مفرد، ٣–١٠ جمع، ١١+ مفرد منصوب */
  var AR_DIGITS = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  function arDigits(n) {
    return String(n).replace(/[0-9]/g, function (d) { return AR_DIGITS[+d]; });
  }
  function arDays(n) {
    n = Math.max(0, Math.round(+n || 0));
    if (n === 1) return 'يوم واحد';
    if (n === 2) return 'يومين';
    if (n <= 10) return arDigits(n) + ' أيام';
    return arDigits(n) + ' يوم';
  }
  function arQuestions(n) {
    n = Math.max(0, Math.round(+n || 0));
    if (n === 1) return 'سؤال واحد';
    if (n === 2) return 'سؤالين';
    if (n <= 10) return arDigits(n) + ' أسئلة';
    return arDigits(n) + ' سؤال';
  }

  function pickLine(key) {
    var bank = global.CE_MESSAGES || {};
    var m = bank[key];
    if (!m || !m.lines || !m.lines.length) return null;
    var i = Math.floor(Math.random() * m.lines.length);
    var line = m.lines[i];
    if (line && typeof line === 'object') line = line.t;
    return { i: i, t: String(line) };
  }

  function fillLine(text, opts) {
    return String(text).replace(/\{(\w+)\}/g, function (_, k) {
      return (opts && opts[k] != null) ? opts[k] : '';
    }).replace(/\s{2,}/g, ' ').trim();
  }

  function resolveLine(key, opts) {
    var p = pickLine(key);
    return p ? fillLine(p.t, opts) : null;
  }

  /* ======================================================================
     الصوت: ملف Opus لو موجود (audio/<id>.opus)، وإلا speechSynthesis.
     التحميل عند الطلب: مفيش أي ملف بيتطلب غير لما سطره يتقال أول مرة،
     وبعدها المتصفح بيكاشه. لو الملف ٤٠٤ أو التشغيل اترفض، بنرجع للتوليد.
     ====================================================================== */
  var AUDIO_BASE = BASE + 'audio/';
  var audioEl = null;
  var audioCache = {};
  var audioDead = {};
  var audioErr = '';            // آخر سبب فشل (للتشخيص)
  var audioUnlocked = false;    // أول تفاعل من الزائر بيفتح الصوت
  var pendingLine = null;       // سطر اتطلب قبل التفاعل، بيتقال أول ما الصوت يتفتح
  var lastSpoken = null;
  var canOgg = (function () {
    try { return !!document.createElement('audio').canPlayType('audio/ogg; codecs=opus'); }
    catch (e) { return false; }
  })();

  /* الصوت بيتبع إعداد الصوت بس. «تقليل الحركة» بيوقف الأنيميشن، مش الكلام. */
  function voiceOn() { return readSettings().voice !== false; }

  function unlockAudio() {
    if (audioUnlocked) return;
    audioUnlocked = true;
    try {
      var AC = global.AudioContext || global.webkitAudioContext;
      if (AC) { var c = new AC(); if (c.state === 'suspended' && c.resume) c.resume(); }
    } catch (e) {}
    try {
      var silent = new global.Audio('data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAESsAABErAAABAAgAZGF0YQAAAAA=');
      silent.volume = 0.001;
      var pr = silent.play();
      if (pr && pr.catch) pr.catch(function () {});
    } catch (e) {}
    if (pendingLine) {
      var p = pendingLine; pendingLine = null;
      setTimeout(function () { playFile(p.key, p.i, p.text); }, 60);
    }
  }

  function audioSrc(key, i) {
    var map = global.CE_AUDIO;
    if (!map || i == null || i < 0) return '';
    var f = map[key + '-' + pad(i + 1)];
    return f ? (AUDIO_BASE + f) : '';
  }

  function speakTTS(text) {
    try {
      if (!global.speechSynthesis || !global.SpeechSynthesisUtterance) return;
      var u = new global.SpeechSynthesisUtterance(String(text).replace(/\s+/g, ' '));
      u.lang = 'ar-EG';
      u.rate = 1.02;
      u.pitch = 1.05;
      global.speechSynthesis.cancel();
      global.speechSynthesis.speak(u);
    } catch (e) {}
  }

  function stopVoice() {
    try { if (audioEl) { audioEl.pause(); try { audioEl.currentTime = 0; } catch (e2) {} audioEl = null; } } catch (e) {}
    try { if (global.speechSynthesis) global.speechSynthesis.cancel(); } catch (e) {}
  }

  function playFile(key, i, text) {
    var url = audioSrc(key, i);
    if (!url || audioDead[url] || !canOgg) { speakTTS(text); return; }
    try {
      stopVoice();
      var a = audioCache[url];
      if (!a) {
        a = new global.Audio(url);
        a.preload = 'auto';
        a.onerror = function () {
          audioErr = url + ' :: media error ' + (a.error && a.error.code);
          audioDead[url] = true; speakTTS(text);
        };
        audioCache[url] = a;
      }
      audioEl = a;
      try { a.currentTime = 0; } catch (e2) {}
      var pr = a.play();
      if (pr && pr.catch) pr.catch(function (err) {
        if (err && err.name === 'AbortError') return;   /* اتقاطعت بسطر جديد، مش ملف بايظ */
        audioErr = url + ' :: ' + (err && (err.name + ' ' + err.message));
        if (err && err.name === 'NotAllowedError') { pendingLine = { key: key, i: i, text: text }; return; }
        audioDead[url] = true;
        speakTTS(text);
      });
    } catch (e) { speakTTS(text); }
  }

  function speakLine(key, i, text) {
    lastSpoken = { key: key, i: i, text: text };
    if (!voiceOn()) return;
    if (!audioUnlocked) { pendingLine = lastSpoken; return; }
    playFile(key, i, text);
  }

  /* زرار 🔊 في البطاقة: إعادة السطر الأخير بتفاعل مباشر، فبيشتغل دايماً */
  function replayLine() {
    if (!lastSpoken) return;
    audioUnlocked = true;
    playFile(lastSpoken.key, lastSpoken.i, lastSpoken.text);
  }

  /* المتصفحات بتمنع الصوت قبل أول تفاعل. أول لمسة أو كيبورد بتفتح القفل،
     وأول سطر كان مستني بيتقال في اللحظة دي. */
  ['pointerdown', 'keydown', 'touchstart'].forEach(function (n) {
    document.addEventListener(n, unlockAudio, { passive: true });
  });

  function say(key, opts) {
    opts = opts || {};
    if (!mounted) return '';
    var p = pickLine(key);
    var text = p ? fillLine(p.t, opts) : String(key);
    if (opts.tip) text += '\n' + opts.tip;
    var m = (global.CE_MESSAGES || {})[key];
    if (m && m.state) express(m.state);
    eng.lastSpoke = Date.now();
    speakLine(key, p ? p.i : -1, text);
    showBubble(text, opts.ms || 4800);
    return text;
  }

  /* ======================================================================
     think(prompt) — فاضي دلوقتي. لما يبقى فيه Worker:
       CECompanion.hookThink(function (prompt) { return fetch(...) })
     وبعدها المحرك بيستخدم رد الـWorker بدل نص البنك، من غير أي تغيير تاني.
     ====================================================================== */
  var thinkImpl = null;
  function think(prompt) {
    if (typeof thinkImpl === 'function') {
      try { return Promise.resolve(thinkImpl(prompt)); } catch (e) { return Promise.resolve(null); }
    }
    return Promise.resolve(null);
  }
  function hookThink(fn) { thinkImpl = fn; }

  /* ======================================================================
     محرك الإشارات — بيقرا من الصفحة لوحده، من غير أي هوكات
     ====================================================================== */
  var VISIT_KEY = 'ce.companion.visits';
  var eng = {
    lastActivity: 0, lastSpoke: 0, cooldown: 26000, quiet: 600000,
    used: {}, started: false, timer: 0, observer: null, lastSubmit: null
  };

  var SIGNAL_WEIGHTS = {
    'sig-streak-end': 5,
    'sig-return': 5,
    'sig-test-done': 4,
    'sig-repeat': 4,
    'sig-evening': 3,
    'sig-visit': 2,
    'sig-dictionary': 2,
    'sig-mistake': 1,
    'sig-idle': 1
  };

  /* كل إشارة بتروح لموقفها في البنك */
  var SIGNAL_KEY = {
    'sig-idle': 'idle',
    'sig-mistake': 'after-mistake',
    'sig-repeat': 'after-3',
    'sig-dictionary': 'dictionary',
    'sig-test-done': 'test-end',
    'sig-return': 'return',
    'sig-visit': 'encourage',
    'sig-streak-end': 'streak-end',
    'sig-evening': 'end-of-day'
  };

  function reducedMotion() {
    return !!(global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }
  function busy() {
    if (!mounted || document.hidden) return true;
    if (ch.open) return true;
    var a = document.activeElement;
    if (a && (a.tagName === 'INPUT' || a.tagName === 'TEXTAREA')) return true;
    return false;
  }

  function fire(key, opts) {
    opts = opts || {};
    if (!mounted) return false;
    var now = Date.now();
    if (!opts.force) {
      if (busy() || reducedMotion()) return false;
      if (now - eng.lastSpoke < eng.cooldown) return false;
      if (eng.used[key] && (now - eng.used[key]) < eng.quiet) return false;
    }
    eng.used[key] = now;
    eng.lastSpoke = now;
    var lineKey = SIGNAL_KEY[key] || key;
    var ctx = 'signal:' + key + ' ' + JSON.stringify(opts);
    Promise.resolve(think(ctx)).then(function (txt) {
      if (!mounted) return;
      var text = (typeof txt === 'string' && txt.trim()) ? txt.trim() : resolveLine(lineKey, opts);
      if (!text) return;
      var m = (global.CE_MESSAGES || {})[lineKey];
      if (m && m.state) express(m.state);
      showBubble(text, 4800);
    }).catch(function () {
      var text = resolveLine(lineKey, opts);
      if (text && mounted) showBubble(text, 4800);
    });
    return true;
  }

  function startEngine() {
    if (eng.started) return;
    eng.started = true;
    eng.lastActivity = Date.now();

    var bump = function () { eng.lastActivity = Date.now(); };
    ['pointerdown', 'keydown', 'scroll', 'mousemove', 'touchstart'].forEach(function (n) {
      document.addEventListener(n, bump, { passive: true });
    });

    /* فتح القاموس */
    document.addEventListener('click', function (e) {
      var t = e.target && e.target.closest ? e.target.closest('a,button,[data-page]') : null;
      if (!t) return;
      var s = ((t.textContent || '') + ' ' + (t.getAttribute('href') || '') + ' ' +
               (t.getAttribute('data-page') || '')).toLowerCase();
      if (/قاموس|dictionary|vocab|معنى|كلمة/.test(s)) fire('sig-dictionary');
    }, true);

    /* زرار التصحيح + نفس النص = نفس الغلطة */
    document.addEventListener('click', function (e) {
      var b = e.target && e.target.closest ? e.target.closest('button,a') : null;
      if (!b) return;
      var label = (b.textContent || '').toLowerCase();
      if (!/صحّح|صحح|تحقق|check|correct|fix/.test(label)) return;
      var scope = b.closest('form,section,div') || document;
      var f = scope.querySelector('textarea,input[type=text]');
      if (!f || !f.value || f.value.trim().length < 8) return;
      var cur = norm(f.value);
      if (eng.lastSubmit && lev(cur, eng.lastSubmit) <= 3) fire('sig-repeat');
      else fire('sig-mistake');
      eng.lastSubmit = cur;
    }, true);

    /* خلاص التست: ظهور النتيجة في الصفحة */
    if (global.MutationObserver && document.body) {
      var scanAt = 0;
      eng.observer = new MutationObserver(function () {
        var now = Date.now();
        if (now - scanAt < 1500) return;
        scanAt = now;
        var txt = (document.body.innerText || '').slice(-4000);
        if (/النتيجة|نتيجتك|your result|your score|score\s*[:：]/i.test(txt)) fire('sig-test-done');
      });
      eng.observer.observe(document.body, { childList: true, subtree: true });
    }

    eng.timer = setInterval(function () {
      if (!mounted) return;
      var now = Date.now();
      if (now - eng.lastActivity > 45000) fire('sig-idle');
      if (new Date().getHours() >= 21) fire('sig-evening');
    }, 5000);

    setTimeout(visitSignals, 6000);
  }

  function stopEngine() {
    if (!eng.started) return;
    eng.started = false;
    clearInterval(eng.timer);
    if (eng.observer) { try { eng.observer.disconnect(); } catch (e) {} eng.observer = null; }
  }

  function visitSignals() {
    var v = null;
    try { v = JSON.parse(global.localStorage.getItem(VISIT_KEY) || 'null'); } catch (e) { v = null; }
    var today = dayIndex();
    if (!v || typeof v !== 'object') v = { last: today, count: 0 };
    var gap = today - (typeof v.last === 'number' ? v.last : today);
    v.count = (typeof v.count === 'number' ? v.count : 0) + 1;
    v.last = today;
    try { global.localStorage.setItem(VISIT_KEY, JSON.stringify(v)); } catch (e) {}
    if (gap >= 2) fire('sig-return', { n: arDays(gap) });
    else if (v.count === 3 || v.count === 7 || v.count === 15) fire('sig-visit');
  }

  /* ------------------------------------------------------------------- api */
  function mount() {
    if (mounted) return;
    var s = readSettings();
    if (!s.enabled) return;
    if (!signedIn()) return;
    state.gender = s.gender;
    if (!document.body) { document.addEventListener('DOMContentLoaded', mount); return; }
    build();
    mounted = true;
    paint();
    preload();
    requestAnimationFrame(function () { if (el.root) el.root.setAttribute('data-ready', '1'); });
    setTimeout(function () { if (mounted && el.root) el.root.setAttribute('data-ready', '1'); }, 90);
    scheduleBlink();
    updateChip();
    el.chip.setAttribute('data-show', '0');

    startEngine();
    (function () {
      var st = readStreak();
      if (st.streak > 0 && st.lastDay < dayIndex() - 1) {
        setTimeout(function () { fire('sig-streak-end', { streak: arDigits(st.streak) }); }, 9000);
      }
    })();

    touchIdle();
    scheduleHairfix();
    peekCycle();
    document.addEventListener('pointermove', eyesFollow, { passive: true });
    document.addEventListener('touchstart', eyesFollow, { passive: true });
    ['pointerdown', 'keydown', 'touchstart', 'scroll', 'mousemove'].forEach(function (n) {
      document.addEventListener(n, onActivity, { passive: true });
    });

    clearTimeout(timers.intro);
    timers.intro = setTimeout(function () {
      if (!mounted || ch.open) return;
      wave();
      say('hello', { ms: 5200 });
    }, 1200);

    setTimeout(function () { maybeUpgrade3D(); }, 1200);
  }

  function unmount() {
    mounted = false; talking = false; ch.open = false;
    stopVoice();
    stopEngine();
    clearTimeout(timers.blink); clearTimeout(timers.talk);
    clearTimeout(timers.bubble); clearTimeout(timers.intro);
    clearTimeout(anim.peekTimer); clearTimeout(anim.idleTimer);
    clearTimeout(anim.hairTimer); clearTimeout(anim.moodTimer);
    try { document.removeEventListener('pointermove', eyesFollow); } catch (e) {}
    try { document.removeEventListener('touchstart', eyesFollow); } catch (e) {}
    try {
      ['pointerdown', 'keydown', 'touchstart', 'scroll', 'mousemove'].forEach(function (n) {
        document.removeEventListener(n, onActivity);
      });
    } catch (e) {}
    if (el.root && el.root.parentNode) el.root.parentNode.removeChild(el.root);
    el = {};
  }

  function setSettings(patch) {
    var next = writeSettings(patch || {});
    if (next.enabled && !signedIn()) {
      writeSettings({ enabled: false });
      return { enabled: false, needsAuth: true };
    }
    if (next.enabled) {
      if (!mounted) mount();
      else if (next.gender !== state.gender) {
        state.gender = next.gender;
        el.root.setAttribute('data-gender', next.gender);
        paint();
      }
    } else {
      unmount();
    }
    return next;
  }

  function refresh() {
    var s = readSettings();
    if (s.enabled && signedIn()) {
      if (!mounted) mount();
      else if (s.gender !== state.gender) {
        state.gender = s.gender;
        el.root.setAttribute('data-gender', s.gender);
        paint();
      }
    } else if (mounted) {
      unmount();
    }
  }

  /* ------------------------------------------------------- 3D upgrade slot */
  function networkOK() {
    var c = global.navigator && global.navigator.connection;
    if (!c || !c.effectiveType) return true;
    return ['4g'].indexOf(c.effectiveType) !== -1;
  }
  function deviceOK() {
    var m = global.navigator && global.navigator.deviceMemory;
    return (typeof m !== 'number') || m >= 4;
  }
  function maybeUpgrade3D() {
    if (!mounted || !el.slot3d) return;
    if (typeof global.CECompanion3DLoader !== 'function') return;
    if (!networkOK() || !deviceOK()) return;
    if (document.visibilityState === 'hidden') return;
    try {
      Promise.resolve(global.CECompanion3DLoader(el.slot3d)).then(function (ok) {
        if (!ok || !mounted) return;
        el.stage.setAttribute('data-mode', '3d');
      }).catch(function () {});
    } catch (e) {}
  }
  function hook3D(fn) { global.CECompanion3DLoader = fn; }

  global.CECompanion = {
    mount: mount,
    unmount: unmount,
    setState: setState,
    say: say,
    think: think,
    hookThink: hookThink,
    signal: fire,
    signals: function () { return Object.keys(SIGNAL_WEIGHTS); },
    setSettings: setSettings,
    getSettings: readSettings,
    refresh: refresh,
    hook3D: hook3D,
    states: Object.keys(STATES),
    audio: function () {
      return {
        files: Object.keys(global.CE_AUDIO || {}).length,
        base: AUDIO_BASE, unlocked: audioUnlocked, pending: !!pendingLine,
        canOgg: canOgg, dead: Object.keys(audioDead), err: audioErr
      };
    },
    enable: function () { return setSettings({ enabled: true }); },
    peek: function (on) { if (on) peekIn(); else peekOutSoon(0); },
    motion: function (name) {
      if (name === 'wave') wave();
      else if (name === 'happy') happy();
      else if (name === 'shake') shakeHead();
      else if (name === 'sleep') sleepNow();
      else if (name === 'wake') wake();
      else if (name === 'think') mood('thinking', 2400);
    },
    challenge: {
      open: openCard,
      close: closeCard,
      today: function () { return todayItem(); },
      submit: submitAnswer,
      judge: judge,
      streak: readStreak,
      dayKey: dayKey,
      bankSize: function () { return bank().length; }
    }
  };

  global.addEventListener('storage', function (e) {
    if (e.key === KEY) refresh();
  });

  /* أحداث الصفحة: ce:test-start · ce:test-progress · ce:test-wrong · ce:test-end
     ce:proof-done · ce:proof-repeat  (اختياري — المحرك شغال من غيرها) */
  ['ce:test-start', 'ce:test-progress', 'ce:test-wrong', 'ce:test-end',
   'ce:proof-done', 'ce:proof-repeat'].forEach(function (name) {
    document.addEventListener(name, function (e) {
      var opts = e.detail || {};
      if (name === 'ce:test-progress' && opts.n != null) {
        opts = { n: arQuestions(opts.n) };
      }
      say(name.slice(3), opts);
    });
  });

  /* تسجيل الدخول بيشغّلها، والخروج بيقفلها. */
  document.addEventListener('eb:auth', function (e) {
    var on = !!(e && e.detail && e.detail.signedIn);
    if (on) { if (readSettings().enabled) refresh(); }
    else unmount();
  });

  function boot() {
    if (!signedIn()) return;              /* مقفولة لحد تسجيل الدخول */
    if (!readSettings().enabled) return;  /* ومقفولة لحد ما يتفعّلها من الإعدادات */
    mount();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})(window, document);
