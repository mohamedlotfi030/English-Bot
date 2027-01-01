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
  var GATE_KEY = 'ce.companion.gate';
  /* Off until the visitor switches her on from Settings (and is signed in
     with Google). The banner on the home page explains who she is. */
  /* نور مش بتظهر لوحدها. مفيش حاجة بتتحمّل أوتوماتيك: الزائر هو اللي
     بيشغّلها من الإعدادات، والقرار بيفضل محفوظ على الجهاز. */
  var DEFAULTS = { enabled: false, character: 'nour', gender: 'girl', style: 'anime', voice: true };
  /* المفتاح اللي بيقرر الظهور. مكتوب بس لما الزائر يشغّلها بنفسه، فمفيش
     قيمة قديمة تقدر تشغّلها من غير قراره. */
  var ON_KEY = 'ce.companion.on';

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
  var state = { name: 'welcome', character: 'nour', gender: 'girl', eye: 'open', mouth: 'orig' };
  var timers = { blink: 0, talk: 0, bubble: 0, intro: 0 };
  var talking = false, mounted = false, preloaded = {};

  /* ------------------------------------------------------------------ utils */
  function detectBase() {
    var s = document.currentScript;
    if (s && s.src) return s.src.replace(/[^/]*$/, '');
    return '';
  }
  function asset(g, n) { return BASE + 'assets/' + g + '/' + n + '.webp'; }
  function nourAsset(n) { return BASE + 'assets/nour/nour-' + n + '.png'; }

  /* ======================================================================
     نور 2D الجديدة: ٣ طبقات — جناح شمال، جناح يمين، وجسم فوقهم.
     الجسم بيتغيّر للتعبير والكلام، والجناحين بيرفرفوا بـrAF على منحنى
     الباكدج نفسه: قفل سريع في أول 35% من دورة 350ms، وفرد أهدى في الباقي.
     ====================================================================== */
  var NW_SIZE = 140;                 /* 96 متاح كـfallback بتغيير الرقم ده */
  var NW_PERIOD = 350, NW_BEAT = 0.35, NW_FOLD = 0.13, NW_ROT = 2.2, NW_PHASE = 0.09;
  var nwRaf = 0, nwOn = false, nwLast = 0, nwPhase = 0, nwTalkState = false, nwExpr = 'neutral', nwWarmed = false;

  function nwAsset(part) { return BASE + 'assets/nour/nw' + NW_SIZE + '-' + part + '.webp'; }

  function nwBody(name) {
    if (!el.nourBody || !name) return;
    if (el.nourBody.getAttribute('data-frame') === name) return;
    el.nourBody.setAttribute('data-frame', name);
    el.nourBody.src = nwAsset('body-' + name);
  }

  /* 0..1 جوه الدورة: قفل بـeaseOutCubic في أول 35%، وفرد بـeaseInOutCubic بعدها */
  function nwBeat(p) {
    if (p < NW_BEAT) {
      var x = p / NW_BEAT;
      return 1 - Math.pow(1 - x, 3);
    }
    var y = (p - NW_BEAT) / (1 - NW_BEAT);
    var e = y < 0.5 ? 4 * y * y * y : 1 - Math.pow(-2 * y + 2, 3) / 2;
    return 1 - e;
  }

  function nwTick(ts) {
    if (!nwOn) return;
    nwRaf = global.requestAnimationFrame(nwTick);
    if (!nwLast) nwLast = ts;
    nwPhase = (nwPhase + (ts - nwLast) / NW_PERIOD) % 1;
    nwLast = ts;
    /* وقت الكلام السعة بتقل لـ0.45، والجسم بيبقى وضع الكلام */
    if (talking !== nwTalkState) {
      nwTalkState = talking;
      nwBody(talking ? 'talk' : nwExpr);
    }
    var amp = talking ? 0.45 : 1;
    var a = nwBeat(nwPhase);
    var b = nwBeat((nwPhase - NW_PHASE + 1) % 1);
    if (el.nourWL) {
      el.nourWL.style.transform = 'scaleX(' + (1 - NW_FOLD * amp * a).toFixed(4) + ') rotate(' + (NW_ROT * amp * a).toFixed(3) + 'deg)';
    }
    if (el.nourWR) {
      el.nourWR.style.transform = 'scaleX(' + (1 - NW_FOLD * amp * b).toFixed(4) + ') rotate(' + (-NW_ROT * amp * b).toFixed(3) + 'deg)';
    }
  }

  function nwStart() {
    if (nwOn || nourReduced()) return;
    nwOn = true;
    nwLast = 0;
    nwRaf = global.requestAnimationFrame(nwTick);
  }
  function nwStop() {
    nwOn = false;
    if (nwRaf) { try { global.cancelAnimationFrame(nwRaf); } catch (e) {} nwRaf = 0; }
  }

  /* أول رسم: neutral + الجناحين بس (21KB). الباقي بعد أول رسم أو أول تفاعل. */
  function nwWarm() {
    if (nwWarmed) return;
    nwWarmed = true;
    var rest = ['blink', 'talk', 'happy', 'enc', 'think', 'wave'];
    var go = function () {
      for (var i = 0; i < rest.length; i++) {
        try { var im = new global.Image(); im.src = nwAsset('body-' + rest[i]); } catch (e) {}
      }
    };
    if ('requestIdleCallback' in global) global.requestIdleCallback(go, { timeout: 2500 });
    else setTimeout(go, 1400);
  }
  function rand(a, b) { return a + Math.random() * (b - a); }
  function pad(n) { return (n < 10 ? '0' : '') + n; }

  function readSettings() {
    var raw = null;
    try { raw = JSON.parse(global.localStorage.getItem(KEY) || 'null'); } catch (e) { raw = null; }
    var out = { enabled: switchedOn(), character: DEFAULTS.character,
                gender: DEFAULTS.gender, style: DEFAULTS.style, voice: DEFAULTS.voice };
    if (raw && typeof raw === 'object') {
      /* الإصدار اللي فات كان بيقفلها لوحدها لما التفعيل يحتاج تسجيل دخول،
         فـ"مقفولة" اللي اتكتبت ساعتها مش قرار من الزائر. بتتشال مرة واحدة
         بس، وبعد كده أي إقفال من الإعدادات بيتحترم. */
      if (raw.enabled === false && !gateCleared()) {
        try {
          raw.enabled = true;
          global.localStorage.setItem(KEY, JSON.stringify(raw));
          global.localStorage.setItem(GATE_KEY, '1');
        } catch (e) { /* مش قادر أكتب: هتفضل مقفولة على الجهاز ده */ }
      }
      if (raw.gender === 'girl' || raw.gender === 'boy') out.gender = raw.gender;
      if (raw.character && /^[a-z0-9_-]{1,24}$/.test(String(raw.character))) out.character = String(raw.character);
      if (!raw.character && (raw.gender === 'girl' || raw.gender === 'boy')) out.character = raw.gender;
      if (typeof raw.style === 'string' && raw.style) out.style = raw.style;
      if (typeof raw.voice === 'boolean') out.voice = raw.voice;
    }
    return out;
  }
  /* الظهور بيتقرر من قرار صريح واحد وبس. */
  function switchedOn() {
    try { return global.localStorage.getItem(ON_KEY) === '1'; } catch (e) { return false; }
  }
  function gateCleared() {
    try { return global.localStorage.getItem(GATE_KEY) === '1'; } catch (e) { return true; }
  }
  function writeSettings(patch) {
    var next = readSettings(), k;
    for (k in patch) if (Object.prototype.hasOwnProperty.call(patch, k)) next[k] = patch[k];
    try {
      var wantOn = Object.prototype.hasOwnProperty.call(patch || {}, 'enabled') ? !!patch.enabled : switchedOn();
      if (wantOn) global.localStorage.setItem(ON_KEY, '1');
      else global.localStorage.removeItem(ON_KEY);
      global.localStorage.setItem(KEY, JSON.stringify(next));
      // أي قرار من الزائر (حتى الإقفال) بيقفل باب الترقية القديمة للأبد.
      global.localStorage.setItem(GATE_KEY, '1');
    } catch (e) {}
    try {
      document.documentElement.classList.toggle('ce-on', !!(next.enabled && switchedOn()));
    } catch (e) {}
    return next;
  }

  /* ------------------------------------------------------------------- dom */
  function build() {
    var root = document.createElement('div');
    root.id = 'ce-companion';
    root.setAttribute('data-gender', state.gender);
    root.setAttribute('data-character', state.character);
    root.setAttribute('aria-hidden', 'true');
    root.innerHTML =
      '<div class="ce-card" id="ce-card" data-open="0" role="dialog" aria-label="تحدي اليوم">' +
        '<div class="ce-card-head">' +
          '<span class="ce-card-title" id="ce-title">تحدي اليوم</span>' +
          '<span class="ce-lv" id="ce-lv">A2</span>' +
          '<button type="button" class="ce-x" id="ce-x" aria-label="إغلاق">×</button>' +
        '</div>' +
        '<p class="ce-sub" id="ce-sub"></p>' +
        '<div class="ce-hud">' +
          '<span class="ce-coins" id="ce-coins">٠</span>' +
          '<span class="ce-points" id="ce-points"></span>' +
          '<span class="ce-timer" id="ce-timer"></span>' +
        '</div>' +
        '<div class="ce-timerbar"><i id="ce-timerfill"></i></div>' +
        '<p class="ce-sent" id="ce-sent" dir="ltr"></p>' +
        '<div class="ce-play" id="ce-play"></div>' +
        '<p class="ce-write" id="ce-write">اكتب التصحيح في البطاقة وابعت</p>' +
        '<form class="ce-form" id="ce-form" autocomplete="off">' +
          '<input id="ce-input" type="text" dir="ltr" spellcheck="false" ' +
                 'placeholder="اكتب الجملة الصح…" aria-label="تصحيح الجملة">' +
          '<button type="submit" id="ce-send">صحّح</button>' +
        '</form>' +
        '<p class="ce-feedback" id="ce-feedback" data-kind=""></p>' +
        '<button type="button" class="ce-next" id="ce-next" hidden>هات تحدي تاني</button>' +
        '<div class="ce-foot">' +
          '<span class="ce-streak" id="ce-streak">استريك: 0</span>' +
          '<span class="ce-foot-btns">' +
            '<button type="button" class="ce-replay" id="ce-replay">اسمع</button>' +
            '<button type="button" class="ce-close" id="ce-close" aria-label="إغلاق">إغلاق</button>' +
          '</span>' +
        '</div>' +
      '</div>' +
      '<div class="ce-wallet" id="ce-wallet" data-open="0" role="dialog" aria-label="عملاتك">' +
        '<div class="ce-card-head">' +
          '<span class="ce-card-title" id="ce-wallet-title">عملاتك</span>' +
          '<button type="button" class="ce-wallet-x" id="ce-wallet-x" aria-label="إغلاق">إغلاق</button>' +
        '</div>' +
        '<p class="ce-wallet-balance"><b id="ce-wallet-n">0</b> <span id="ce-wallet-unit">عملة</span></p>' +
        '<p class="ce-wallet-note" id="ce-wallet-note"></p>' +
        '<ul class="ce-shop-list" id="ce-shop-list"></ul>' +
        '<div class="ce-shop-session" id="ce-shop-session" hidden>' +
          '<label class="ce-shop-label" for="ce-shop-when" id="ce-shop-when-label">اختار وقت السيشن</label>' +
          '<div class="ce-shop-when-row">' +
            '<input type="datetime-local" id="ce-shop-when" class="ce-shop-when">' +
            '<button type="button" class="ce-shop-send" id="ce-shop-send">ابعت الطلب</button>' +
          '</div>' +
          '<p class="ce-shop-hint" id="ce-shop-hint"></p>' +
        '</div>' +
        '<p class="ce-wallet-sub" id="ce-wallet-sub">السجل</p>' +
        '<ul class="ce-wallet-list" id="ce-wallet-list"></ul>' +
      '</div>' +
      '<button type="button" class="ce-chip" id="ce-chip">تحدي اليوم</button>' +
      '<button type="button" class="ce-audio" id="ce-audio" aria-label="الصوت" aria-pressed="true" data-on="1">' +
        '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
          '<path class="ce-audio-wave" d="M4 9h3l4-3v12l-4-3H4z"/>' +
          '<path class="ce-audio-arc" d="M15.5 8.5a5 5 0 0 1 0 7"/>' +
          '<path class="ce-audio-arc2" d="M18 6a8.5 8.5 0 0 1 0 12"/>' +
          '<path class="ce-audio-slash" d="M15.9 9.6l4.2 4.8M20.1 9.6l-4.2 4.8"/>' +
        '</svg>' +
      '</button>' +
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
        /* غبار ذهبي في طبقة لوحده، بيتساقط حوالين رجليها ومش جزء من الصورة */
        '<canvas class="ce-dust" aria-hidden="true"></canvas>' +
        '<div class="ce-nour" id="ce-nour" data-mode="live">' +
          '<div class="ce-nour-drift"><div class="ce-nour-rot">' +
            '<img class="nw-wing nw-wing-left" alt="" aria-hidden="true" src="' + nwAsset('wing-left') + '">' +
            '<img class="nw-wing nw-wing-right" alt="" aria-hidden="true" src="' + nwAsset('wing-right') + '">' +
            '<img class="nw-body" alt="" data-frame="neutral" src="' + nwAsset('body-neutral') + '">' +
          '</div></div>' +
        '</div>' +
        '<div class="ce-3d"></div>' +
      '</div>';

    /* الشريط بره الويدجت: الويدجت عليه transform، فأي عنصر fixed جواه بيتحسب
       على مقاسه هو مش على الشاشة. */
    var dock = document.createElement('div');
    dock.className = 'ce-dock';
    dock.setAttribute('aria-hidden', 'true');
    document.body.appendChild(dock);
    document.body.appendChild(root);
    /* parkInline بتتنفذ من index.html بعد ما الصفحة تترسم */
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
    el.play = root.querySelector('#ce-play');
    el.write = root.querySelector('#ce-write');
    el.coins = root.querySelector('#ce-coins');
    el.points = root.querySelector('#ce-points');
    el.timer = root.querySelector('#ce-timer');
    el.timerFill = root.querySelector('#ce-timerfill');
    el.lv = root.querySelector('#ce-lv');
    el.title = root.querySelector('#ce-title');
    el.wallet = root.querySelector('#ce-wallet');
    el.walletTitle = root.querySelector('#ce-wallet-title');
    el.walletN = root.querySelector('#ce-wallet-n');
    el.walletUnit = root.querySelector('#ce-wallet-unit');
    el.walletNote = root.querySelector('#ce-wallet-note');
    el.walletList = root.querySelector('#ce-wallet-list');
    el.shopList = root.querySelector('#ce-shop-list');
    el.shopSession = root.querySelector('#ce-shop-session');
    el.shopWhen = root.querySelector('#ce-shop-when');
    el.shopSend = root.querySelector('#ce-shop-send');
    el.shopHint = root.querySelector('#ce-shop-hint');
    el.shopWhenLabel = root.querySelector('#ce-shop-when-label');
    el.walletSub = root.querySelector('#ce-wallet-sub');
    el.walletX = root.querySelector('#ce-wallet-x');
    el.next = root.querySelector('#ce-next');
    el.feedback = root.querySelector('#ce-feedback');
    el.streak = root.querySelector('#ce-streak');
    el.x = root.querySelector('#ce-x');
    el.replay = root.querySelector('#ce-replay');
    if (el.replay) el.replay.style.display = 'none';
    el.dots = root.querySelector('.ce-dots');
    el.zzz = root.querySelector('.ce-zzz');
    el.sparkles = root.querySelector('.ce-sparkles');
    el.nour = root.querySelector('#ce-nour');
    el.nourBody = root.querySelector('.nw-body');
    el.nourWL = root.querySelector('.nw-wing-left');
    el.nourWR = root.querySelector('.nw-wing-right');
    el.dust = root.querySelector('.ce-dust');
    el.audioBtn = root.querySelector('#ce-audio');
    el.stage.setAttribute('role', 'button');
    el.stage.setAttribute('tabindex', '0');
    el.stage.setAttribute('aria-label', tr('المساعد — افتح تحدي اليوم'));
    el.stage.addEventListener('click', function () {
      if (grab.suppress) { grab.suppress = false; return; }
      openCard();
    });
    el.stage.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openCard(); }
    });
    if (el.replay) el.replay.addEventListener('click', function () { replayLine(); });
    if (el.next) el.next.addEventListener('click', function () { openNextChallenge(); });

    el.form.addEventListener('submit', function (e) {
      e.preventDefault();
      submitAnswer(el.input.value);
    });
    root.querySelector('#ce-close').addEventListener('click', function () { closeCard(); });
    var xb = root.querySelector('#ce-x');
    if (xb) xb.addEventListener('click', function () { closeCard(); });
    el.chip.addEventListener('click', function () { openCard(); });
    if (el.audioBtn) {
      el.audioBtn.addEventListener('click', function () {
        var on = readSettings().voice !== false;
        writeSettings({ voice: !on });
        paintAudioBtn();
        if (on) { try { if (audioEl) audioEl.pause(); } catch (e) {} }
      });
      paintAudioBtn();
    }
  }

  function paintAudioBtn() {
    if (!mounted || !el.audioBtn) return;
    var on = readSettings().voice !== false;
    el.audioBtn.setAttribute('data-on', on ? '1' : '0');
    el.audioBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
    el.audioBtn.setAttribute('aria-label', on ? tr('إيقاف الصوت') : tr('تشغيل الصوت'));
  }

  function paint() {
    if (!mounted) return;
    paintAudioBtn();
    if (state.character !== 'girl' && state.character !== 'boy') { setupNour(); return; }
    el.body.src = asset(state.gender, 'body');
    el.eyes.src = asset(state.gender, 'eyes_' + state.eye);
    el.mouth.src = asset(state.gender, 'mouth_' + state.mouth);
  }


  /* ======================================================================
     نور — طبقات حية: الصورة بتطفو بـCSS والشرر بيتساقط على canvas وراها.
     مفيش فيديو، فمفيش لوب ظاهر ولا وقفة. ولو «تقليل الحركة» مفعّل: صورة ثابتة.
     ====================================================================== */
  var nourWired = false, nourIO = null, nourMq = null, dust = null;

  function nourReduced() {
    return !!(global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }
  function nourStill() {
    if (el.nour) el.nour.setAttribute('data-mode', 'still');
    if (dust) dust.pause();
    nwStop();
  }
  function nourPlay() {
    if (!el.nour) return;
    if (nourReduced() || document.hidden) { nourStill(); return; }
    el.nour.setAttribute('data-mode', 'live');
    if (dust) dust.start();
    nwStart();
  }

  /* ======================================================================
     الغبار الذهبي — طبقة كانفس لوحدها، بتقع وتتحرك حوالين رجليها.
     سبرايت واحد بيتعمل مرة واحدة وبعدها drawImage، مش gradient لكل حبيبة.
     ====================================================================== */
  var dustStat = { frames: 0, ms: 0 };

  function setupDust() {
    var cv = el.dust;
    if (!cv || !cv.getContext) return null;
    var ctx = cv.getContext('2d', { alpha: true });
    /* غبار ناعم: 1.5x كفاية عليه، والـ3x بيضاعف الشغل ٤ مرات من غير فايدة */
    var dpr = Math.min(global.devicePixelRatio || 1, 1.5);
    var W = 0, H = 0, raf = 0, last = 0, running = false, parts = [], sprite = null;

    function makeSprite() {
      var s = 32, c = document.createElement('canvas');
      c.width = s; c.height = s;
      var g = c.getContext('2d');
      var rg = g.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
      rg.addColorStop(0, 'rgba(255,238,190,1)');
      rg.addColorStop(0.38, 'rgba(255,206,112,0.55)');
      rg.addColorStop(1, 'rgba(255,182,62,0)');
      g.fillStyle = rg;
      g.fillRect(0, 0, s, s);
      return c;
    }

    function size() {
      var r = cv.getBoundingClientRect();
      W = Math.max(1, Math.round(r.width || 140));
      H = Math.max(1, Math.round(r.height || 110));
      cv.width = Math.round(W * dpr);
      cv.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function want() {
      var mem = global.navigator && global.navigator.deviceMemory;
      if (typeof mem === 'number' && mem < 4) return 14;
      return W < 150 ? 18 : 26;
    }

    function seed() {
      parts = [];
      var n = want(), i;
      for (i = 0; i < n; i++) {
        parts.push({
          x: Math.random(), y: Math.random(), sz: rand(2.6, 6.4),
          vy: rand(9, 26), sway: rand(0.14, 0.46), ph: rand(0, Math.PI * 2),
          amp: rand(1.6, 6.5), a: rand(0.45, 0.95)
        });
      }
    }

    function draw(dt) {
      ctx.clearRect(0, 0, W, H);
      ctx.globalCompositeOperation = 'lighter';
      for (var i = 0; i < parts.length; i++) {
        var p = parts[i];
        p.y += (p.vy / H) * dt;
        p.ph += p.sway * Math.PI * 2 * dt;
        if (p.y > 1.04) { p.y = -0.05; p.x = Math.random(); }
        var fade = Math.min(1, p.y / 0.12) * Math.min(1, (1.02 - p.y) / 0.18);
        if (fade <= 0) continue;
        var s = p.sz * (W / 130);
        ctx.globalAlpha = p.a * fade;
        ctx.drawImage(sprite, (p.x * W) + Math.sin(p.ph) * p.amp - s / 2, p.y * H - s / 2, s, s);
      }
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';
    }

    function frame(t) {
      if (!running) return;
      var t0 = (global.performance && global.performance.now) ? global.performance.now() : 0;
      var dt = last ? Math.min((t - last) / 1000, 0.05) : 0.016;
      last = t;
      draw(dt);
      dustStat.frames++;
      if (t0) dustStat.ms += ((global.performance.now ? global.performance.now() : 0) - t0);
      raf = global.requestAnimationFrame(frame);
    }

    /* قياس تكلفة الرسم: بنلف draw() لوحدها من غير rAF */
    function bench(n) {
      n = n || 240;
      if (!sprite) sprite = makeSprite();
      if (!W || !H) size();
      if (!parts.length) seed();
      var t0 = global.performance.now();
      for (var i = 0; i < n; i++) draw(0.016);
      var ms = (global.performance.now() - t0) / n;
      return { particles: parts.length, msPerDraw: Math.round(ms * 1000) / 1000, box: { w: W, h: H } };
    }

    function start() {
      if (running) return;
      if (!sprite) sprite = makeSprite();
      if (!W || !H) size();
      if (!parts.length) seed();
      running = true; last = 0;
      raf = global.requestAnimationFrame(frame);
    }
    function pause() {
      running = false;
      if (raf) global.cancelAnimationFrame(raf);
      raf = 0;
      if (ctx) ctx.clearRect(0, 0, W, H);
    }
    function sync() {
      if (!mounted) return;
      if (reduced() || document.hidden || roam.parked) { pause(); return; }
      start();
    }

    size(); seed();
    if (global.ResizeObserver) {
      try { new global.ResizeObserver(function () { size(); seed(); }).observe(cv); } catch (e) {}
    } else {
      global.addEventListener('resize', function () { size(); seed(); });
    }
    return { start: start, pause: pause, sync: sync, bench: bench, stats: function () { return { particles: parts.length, frames: dustStat.frames, ms: dustStat.ms }; } };
  }

  function setupNour() {
    if (!el.nour) return;
    if (!dust) dust = setupDust();
    if (!nourWired) {
      nourWired = true;
      if (global.matchMedia) {
        nourMq = global.matchMedia('(prefers-reduced-motion: reduce)');
        var onMq = function () { if (nourReduced()) nourStill(); else nourPlay(); };
        if (nourMq.addEventListener) nourMq.addEventListener('change', onMq);
        else if (nourMq.addListener) nourMq.addListener(onMq);
      }
      document.addEventListener('visibilitychange', function () {
        if (document.hidden) nourStill(); else nourPlay();
      });
    }
    nwWarm();
    if (!nourIO && 'IntersectionObserver' in global) {
      nourIO = new global.IntersectionObserver(function (rows) {
        for (var i = 0; i < rows.length; i++) {
          if (rows[i].isIntersecting && rows[i].intersectionRatio > 0) nourPlay();
          else nourStill();
        }
      }, { threshold: [0, 0.05] });
      nourIO.observe(el.root);
    }
    nourPlay();
  }

  /* ======================================================================
     صوت نور: الربط بالنص نفسه مش بالرقم، عشان مستحيل يتشغّل مقطع غلط.
     ملف ناقص أو صوت مقفول أو لسه مفيش تفاعل = النص بس، من غير أي صوت بديل.
     ====================================================================== */
  var lastAudioStatus = '';

  function playEncFile(id) {
    var m = global.CE_AUDIO, f = m && m[id];
    if (!f) return 'missing';
    var url = AUDIO_BASE + f;
    if (audioDead[url]) return 'missing';
    try {
      if (audioEl) { try { audioEl.pause(); } catch (e0) {} }
      var a = audioCache[url];
      if (!a) {
        a = new global.Audio(url);
        a.preload = 'auto';
        a.onerror = function () { audioDead[url] = true; };
        audioCache[url] = a;
      }
      audioEl = a;
      try { a.currentTime = 0; } catch (e1) {}
      var pr = a.play();
      if (pr && pr.catch) pr.catch(function () { audioDead[url] = true; });
      return 'played';
    } catch (e) { return 'missing'; }
  }

  function playEncouragement(text) {
    var map = global.CE_VOICE_TEXT || {}, id = '', k;
    for (k in map) { if (map[k] === text) { id = k; break; } }
    if (!id) { lastAudioStatus = 'no-clip'; return; }
    if (!voiceOn()) { lastAudioStatus = id + ' :: muted'; return; }
    if (!audioUnlocked) { lastAudioStatus = id + ' :: blocked'; return; }
    lastAudioStatus = id + ' :: ' + playEncFile(id);
  }

  function encourage(stateName, opts) {
    opts = opts || {};
    if (!mounted) return '';
    var api = global.CEEncouragement;
    var p = api && api.pickLine ? api.pickLine(stateName, opts.n) : null;
    var text = p ? p.text : '';
    if (!text) return '';
    eng.lastSpoke = Date.now();
    playEncouragement(text);
    showBubble(text, opts.ms || 4200);
    return text;
  }

  /* الاسم الأول من الحساب: مش من خانة بيكتبها الزائر، ولا اللقب. */
  function firstName() {
    try {
      var w = (typeof Auth !== 'undefined' && Auth && Auth.current) ? Auth.current() : null;
      if (w && w.name) {
        var first = String(w.name).trim().split(/\s+/)[0];
        if (first && first.length <= 24) return first;
      }
    } catch (e) {}
    return '';
  }

  function characterName() {
    try {
      if (global.CECharacters && CECharacters.name) return CECharacters.name(state.character) || '';
    } catch (e) {}
    return '';
  }

  /* ترحيب بالاسم عند الدخول، وكل مرة تتغيّر الشخصية. */
  function greetCharacter() {
    if (!mounted) return;
    var who = firstName();
    var whoName = characterName() || (isEN() ? 'Nour' : 'نور');
    var text;
    if (isEN()) text = (who ? 'Welcome, ' + who + '! I am ' + whoName + '.' : 'Welcome! I am ' + whoName + '.');
    else text = (who ? 'أهلاً يا ' + who + '، أنا ' + whoName + '.' : 'أهلاً بيك، أنا ' + whoName + '.');
    wave();
    showBubble(text, 4600);
  }

  function welcome() {
    if (!mounted) return '';
    /* على شاشات القراية (تقرير/اختبار) هي مسنودة في الحرف: بتحيّي بحركة
       بس من غير بالونة كلام تغطي سطر من النص. */
    if (roam.parked) { wave(); return ''; }
    /* عربي: سطر التسجيل اللي ليه صوت. إنجليزي: سطر من بنك الرسايل الإنجليزي
       (مفيش تسجيل إنجليزي، فالنص بس). */
    var text = '';
    var who = firstName();
    if (isEN()) {
      text = resolveLine('hello') || '';
      if (text && who) text = 'Welcome, ' + who + '! ' + text;
    } else {
      var map = global.CE_VOICE_TEXT || {};
      var line = map['enc-welcome-01'] || '';
      /* المقطع المسجّل بيتشغّل بنصه الأصلي، والبالونة بتعرض الاسم */
      if (line) playEncouragement(line);
      text = line;
      if (line && who) text = line.replace('أهلاً بيك', 'أهلاً يا ' + who);
    }
    if (!text) return '';
    showBubble(text, 4600);
    return text;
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
    /* على شاشات القراية (تقرير/اختبار) مفيش بالونة كلام فوق النص،
       والكارت المفتوح بياخد سطره جواه فمفيش بالونة تغطيه */
    if (roam.parked) return;
    if (!mounted) return;
    if (ch.open) { clearTimeout(timers.bubble); el.bubble.textContent = ''; el.bubble.removeAttribute('data-show'); return; }
    clearTimeout(timers.bubble);
    if (!text) { el.bubble.textContent = ''; el.bubble.removeAttribute('data-show'); return; }
    peekIn();
    el.bubble.textContent = text;
    el.bubble.setAttribute('data-show', '1');
    try { touchSettle(); } catch (e) {}
    reserveBubbleSpace(true);
    startTalking();
    /* على الموبايل: دوسة على البالونة بتقفلها */
    el.bubble.onclick = function () { hideBubble(); };
    timers.bubble = setTimeout(hideBubble, ms || 4200);
  }

  /* مساحة محفوظة تحت الصفحة بقدر البالونة، عشان تبقى قابلة للتمرير ومتغطيش نص */
  /* على الموبايل النور قاعد في شريط سفلي ليه مساحته، والبالبونة بتزيد عليه،
     فمفيش نص تحتهم بيتغطى. */
  function reserveBubbleSpace(on) {
    try {
      if (window.innerWidth > 640) return;
      var base = 128;   /* مساحة النور نفسها */
      if (!on) { document.body.style.paddingBottom = base + 'px'; return; }
      var h = el.bubble ? Math.ceil(el.bubble.getBoundingClientRect().height) : 0;
      document.body.style.paddingBottom = (base + h + 12) + 'px';
    } catch (e) {}
  }

  function hideBubble() {
    clearTimeout(timers.bubble);
    if (el.bubble) {
      el.bubble.removeAttribute('data-show');
      el.bubble.onclick = null;
    }
    reserveBubbleSpace(false);
    stopTalking();
    setTimeout(function () { if (el.bubble) el.bubble.textContent = ''; }, 320);
    peekOutSoon(1800);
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
      anim.peek = 0;            /* ظاهرة، فعينها تتابع المؤشر برضه */
      setAttr('data-peek', '0');
      roamStep();
    }, (ms == null ? 2600 : ms));
  }

  /* ------------------------------------------------------------------ roam
     نور مش قاعدة في الركن: بتطفو في مساحة واسعة تحت الصفحة، بعيدة عن
     السايدبار وعن أزرار الهيدر، وبتفضل صغيرة. البطاقة بتفتح مكانها بس. */
  var roam = { timer: 0, hold: false, placed: false, parked: false, parkX: 56, parkY: 0, homeX: 0, homeY: 0, calmUntil: 0 };

  /* الاتجاه: في RTL الحافة اللي بنرسو عليها هي الشمال. الإزاحة اللي بتدخل
     جوه الشاشة موجبة في RTL وسالبة في LTR، فبنحسب كل حاجة "لداخل" وبعدين
     بنحوّلها بـ inward(). */
  function isRTL() {
    try {
      var host = document.body || document.documentElement;
      return global.getComputedStyle(host).direction === 'rtl';
    } catch (e) { return false; }
  }
  /* الركن بيتبع اتجاه الصفحة، مش اتجاه نص الويدجت (اللي بيتغير مع لغة الواجهة) */
  function syncDir() {
    var rtl = isRTL();
    if (el.root) {
      var want = rtl ? 'rtl' : 'ltr';
      if (el.root.getAttribute('data-dir') !== want) el.root.setAttribute('data-dir', want);
    }
    return rtl;
  }
  function inward(d) { return isRTL() ? Math.round(d) : -Math.round(d); }

  /* نفس --ce-floor-base من الـ CSS: الأرضية اللي فوق الشريط السفلي. */
  function floorPx() {
    try {
      var v = parseFloat(global.getComputedStyle(el.root).getPropertyValue('--ce-floor-base'));
      return isFinite(v) ? v : 14;
    } catch (e) { return 14; }
  }

  function roamBounds() {

    var vw = global.innerWidth || 1280;
    var vh = global.innerHeight || 800;
    var w = (el.root && el.root.offsetWidth) || 92;
    var phone = vw <= 640;
    var rtl = syncDir();

    /* باند صغير في ركن نهاية السطر: مساحة تتحرك فيها من غير ما تعدي على
       كلام. الرقم مسافة لداخل من الحافة. */
    /* الرِيل المحجوز على الحرف: مش بتخرج منه، فمبتعديش على المحتوى. */
    var rail = 0;
    try { rail = parseFloat((window.getComputedStyle || global.getComputedStyle)(document.body).paddingInlineEnd) || 0; } catch (e) { rail = 0; }
    var room = rail > w ? rail - w - 10 : 8;
    var bandX = phone ? 26 : Math.round(Math.min(vw * 0.16, 190, Math.max(8, room)));
    var bandY = phone ? 20 : Math.round(Math.min(vh * 0.08, 56));

    var minX, maxX;
    if (rtl) { minX = 0; maxX = bandX; } else { minX = -bandX; maxX = 0; }

    /* السايدبار ثابت على الشمال في الديسكتوب: مش بنخليها تدخل فوقه. */
    if (!rtl) {
      var leftLimit = 0;
      try {
        var side = document.querySelector('.sidebar');
        if (side && global.getComputedStyle(side).position === 'fixed') {
          leftLimit = side.getBoundingClientRect().width;
        }
      } catch (e) { leftLimit = 0; }
      var floorX = Math.round(leftLimit + 12 - vw + w);
      if (minX < floorX) minX = floorX;
      if (minX > maxX) minX = maxX;
    }

    return {
      minX: minX,
      maxX: maxX,
      top: -bandY,
      bottom: 0
    };
  }



  /* ------------------------------------------------------------------ quiet
     مكانها المختار لازم يكون فاضي: مش فوق كلام ومش فوق شخصية. السحب ممكن
     يوصلها فوق أي حاجة، لكن هي بنفسها ما تختارش تقعد على حاجة تتقرا. */
  function textyNode(px, py) {
    try {
      var node = document.elementFromPoint(px, py);
      if (!node) return false;
      if (el.root && el.root.contains(node)) return true;
      var tag = String(node.tagName || '').toUpperCase();
      if (tag === 'CANVAS' || tag === 'IMG' || tag === 'VIDEO') return true;
      if (node.closest && node.closest('.hv2-stage, [data-model], .ce-card')) return true;
      if (/^(P|H1|H2|H3|H4|H5|H6|LI|A|BUTTON|INPUT|TEXTAREA|LABEL|SMALL|SPAN|STRONG|B|EM|I)$/.test(tag)) {
        return !!(node.textContent && node.textContent.trim().length > 2);
      }
      var txt = node.textContent ? node.textContent.trim() : '';
      return txt.length > 40;
    } catch (e) { return false; }
  }

  function spotIsQuiet(x, y) {
    var vw = global.innerWidth || 1280, vh = global.innerHeight || 800;
    var w = (el.root && el.root.offsetWidth) || 92;
    var h = (el.root && el.root.offsetHeight) || 160;
    var left = isRTL() ? x : (vw - w + x);
    var cx = left + w / 2, cy = vh - floorPx() - h + y + h / 2;
    if (textyNode(cx, cy)) return false;
    if (textyNode(cx, cy - h * 0.32)) return false;
    if (textyNode(cx, cy + h * 0.28)) return false;
    return true;
  }

  function quietSpot() {
    var vh = global.innerHeight || 800;
    var b = roamBounds();
    var midX = Math.round((b.minX + b.maxX) / 2);
    var midY = Math.round((b.top + b.bottom) / 2);
    /* أول ظهور: في نص الباند، فوق الأرضية، يعني باينة وقريبة ومش على الكلام */
    var tries = [
      [midX, midY],
      [midX, b.top],
      [b.maxX, b.bottom],
      [b.minX, b.top],
      [midX, -Math.round(vh * 0.18)]
    ];
    for (var i = 0; i < tries.length; i++) if (spotIsQuiet(tries[i][0], tries[i][1])) return tries[i];
    return tries[0];
  }


  function rehome() {
    var q = quietSpot();
    grab.homeX0 = q[0]; grab.homeY0 = q[1];
    if (!grab.active) roamPlace(q[0], q[1]);
  }

  function watchQuiet() {
    var t = 0;
    function again() { clearTimeout(t); t = setTimeout(rehome, 400); }
    global.addEventListener('resize', again);
    try {
      if (global.MutationObserver && document.body) {
        new MutationObserver(again).observe(document.body, { childList: true, subtree: true, characterData: true });
      }
    } catch (e) {}
  }

  function roamPlace(x, y) {
    if (!el.root) return;
    if (!grab.active) { roam.homeX = Math.round(x); roam.homeY = Math.round(y); }
    el.root.style.setProperty('--ce-x', Math.round(x) + 'px');
    el.root.style.setProperty('--ce-y', Math.round(y) + 'px');
  }

  function roamStep() {
    clearTimeout(roam.timer);
    if (!mounted || !el.root) return;
    if (roam.parked) { roamPlace(roam.parkX, roam.parkY); return; }
    if (grab.placedByUser) { roam.timer = setTimeout(roamStep, 4000); return; }
    /* بعد نطة الرجوع بنسيبها تستقر شوية قبل ما تطفو تاني */
    if (roam.calmUntil && Date.now() < roam.calmUntil) {
      roam.timer = setTimeout(roamStep, Math.max(400, roam.calmUntil - Date.now()));
      return;
    }
    if (reduced() || document.hidden || ch.open || roam.hold || anim.asleep) {
      roam.timer = setTimeout(roamStep, 2500);
      return;
    }
    var b = roamBounds();
    var x = b.minX, y = b.top;
    for (var i = 0; i < 8; i++) {
      x = b.minX + Math.random() * (b.maxX - b.minX);
      y = b.top + Math.random() * (b.bottom - b.top);
      if (spotIsQuiet(x, y)) break;
    }
    roamPlace(x, y);
    roam.timer = setTimeout(roamStep, 6500 + Math.random() * 6500);
  }

  function roamStart() {
    clearTimeout(roam.timer);
    if (roam.parked) { roam.placed = true; roamPlace(roam.parkX, roam.parkY); return; }
    if (reduced()) { roamPlace(inward(10), -18); return; }
    if (!roam.placed) {
      roam.placed = true;
      var b = roamBounds();
      /* أول ما تظهر: في النص الشمال شوية وفوق الأرضية، يعني باينة وقريبة */
      var q0 = quietSpot();
      grab.homeX0 = q0[0]; grab.homeY0 = q0[1];
      roamPlace(q0[0], q0[1]);
      watchQuiet();
    }
    roam.timer = setTimeout(roamStep, 5200);
  }

  function roamStop() {
    clearTimeout(roam.timer);
  }

  /* شاشات القراية (اختيار الاختبار، الاختبار، التقرير) بنسندها في الحرف
     اليمين تحت بدل ما تلف فوق الكلام وتغطي الأسئلة أو نتيجة التقرير. */
  function park(on, x, y) {
    roam.parked = !!on;
    if (typeof x === 'number') roam.parkX = x;
    if (typeof y === 'number') roam.parkY = y;
    if (!el.root) return;          /* لسه ما اتركّبتش: العلم بيتحفظ وتطبقه وقت التركيب */
    if (on) {
      roam.hold = true;
      roamStop();
      roamPlace(roam.parkX, roam.parkY);
      if (dust) dust.pause();
      /* بالونة كانت مفتوحة قبل ما نسند: تتشال عشان ما تغطيش النص */
      try { if (el.bubble) el.bubble.removeAttribute('data-show'); } catch (e) {}
    } else {
      roam.hold = false;
      roamStep();
    }
  }
  /* ======================================================================
     المسك — بتتشال بالإيد، ترجع مكانها بنطة صغيرة، وتزهق لو اتقرصت كتير
     ====================================================================== */
  var grab = {
    active: false, moved: false, suppress: false, pending: null,
    pointerId: null, startX: 0, startY: 0, px: 0, py: 0,
    startLeft: 0, startTop: 0, startRight: 0, startBottom: 0,
    dx: 0, dy: 0, holdTimer: 0, heldTimer: 0, holdFired: false,
    lastX: 0, lastY: 0, lastT: 0, speed: 0, pokes: [], placedByUser: false
  };
  var ANNOY = {
    poke: ['annoy-poke-01', 'annoy-poke-02'],
    far:  ['annoy-far-01', 'annoy-far-02'],
    hold: ['annoy-hold-01', 'annoy-hold-02'],
    drop: ['annoy-drop-01', 'annoy-drop-02']
  };
  /* بتفضل مكان ما سيبتها. وبعد هدوء ٥٢ ثانية ترجع لمكانها بنطة صغيرة. */
  var settle = { timer: 0, quietMs: 52000 };
  function touchSettle() {
    clearTimeout(settle.timer);
    settle.timer = setTimeout(function () {
      if (!mounted) return;
      if (grab.active || ch.open || document.hidden) { touchSettle(); return; }
      hopHome();
    }, settle.quietMs);
  }
  function hopHome() {
    if (!mounted || !el.root) return;
    grab.placedByUser = false;
    setAttr('data-settle', '1');
    roamPlace(roam.homeX, roam.homeY);
    setTimeout(function () { setAttr('data-settle', null); }, 720);
    roam.hold = false;
    /* نطة الرجوع تخلص الأول، وبعدها ترجع تطفو */
    roam.calmUntil = Date.now() + 6000;
    clearTimeout(roam.timer);
    roam.timer = setTimeout(roamStep, 6000);
  }

  var ANNOY_EN = {
    poke: 'Hey, easy with the poking.',
    far:  'Where are you taking me? Put me back.',
    hold: 'Let go for a second, will you?',
    drop: 'Careful! You nearly dropped me.'
  };
  var annoyAt = 0;

  function ceVar(name) {
    var v = 0;
    try { v = parseFloat(global.getComputedStyle(el.root).getPropertyValue(name)) || 0; } catch (e) { v = 0; }
    return v;
  }

  function annoy(kind) {
    if (!mounted) return '';
    var now = Date.now();
    if (now - annoyAt < 5500) return '';
    annoyAt = now;
    var ids = ANNOY[kind] || ANNOY.poke;
    var id = ids[Math.floor(Math.random() * ids.length)];
    var en = false;
    try { en = !!isEN(); } catch (e) { en = false; }
    var text = (global.CE_VOICE_TEXT || {})[id] || '';
    if (en) text = ANNOY_EN[kind] || ANNOY_EN.poke;
    mood('shake', 1100);
    if (text) showBubble(text, 2800);
    if (!en && text && voiceOn() && audioUnlocked) playEncFile(id);
    grab.pokes = [];
    return text;
  }

  function beginGrab(ev) {
    if (!mounted || !el.root) return;
    var r = el.root.getBoundingClientRect();
    grab.active = true; grab.moved = false; grab.holdFired = false;
    grab.pointerId = ev.pointerId;
    grab.startX = ceVar('--ce-x'); grab.startY = ceVar('--ce-y');
    grab.px = ev.clientX; grab.py = ev.clientY;
    grab.startLeft = r.left; grab.startTop = r.top;
    grab.startRight = r.right; grab.startBottom = r.bottom;
    grab.lastX = ev.clientX; grab.lastY = ev.clientY; grab.lastT = Date.now(); grab.speed = 0;
    grab.dx = 0; grab.dy = 0;
    setAttr('data-drag', '1');
    grab.placedByUser = false;
    roam.hold = true; roamStop();
    touchSettle();
    try { el.stage.setPointerCapture(ev.pointerId); } catch (e) {}
    clearTimeout(grab.heldTimer);
    grab.heldTimer = setTimeout(function () {
      if (grab.active && !grab.moved) { grab.holdFired = true; annoy('hold'); }
    }, 2200);
  }

  function moveGrab(ev) {
    if (!grab.active) return;
    var vw = global.innerWidth || 1280, vh = global.innerHeight || 800;
    var dx = ev.clientX - grab.px, dy = ev.clientY - grab.py;
    dx = Math.max(-grab.startLeft, Math.min(vw - grab.startRight, dx));
    dy = Math.max(-grab.startTop, Math.min(vh - grab.startBottom, dy));
    if (Math.abs(dx) > 3 || Math.abs(dy) > 3) grab.moved = true;
    var now = Date.now(), dt = now - grab.lastT;
    if (dt > 16) {
      grab.speed = Math.sqrt(Math.pow(ev.clientX - grab.lastX, 2) + Math.pow(ev.clientY - grab.lastY, 2)) / dt;
      grab.lastX = ev.clientX; grab.lastY = ev.clientY; grab.lastT = now;
    }
    grab.dx = dx; grab.dy = dy;
    roamPlace(grab.startX + dx, grab.startY + dy);
  }

  function endGrab(ev) {
    if (!grab.active) return;
    grab.active = false;
    clearTimeout(grab.heldTimer);
    setAttr('data-drag', null);
    try { el.stage.releasePointerCapture(grab.pointerId); } catch (e) {}
    var dist = Math.sqrt(grab.dx * grab.dx + grab.dy * grab.dy);
    if (grab.moved) {
      /* مكان ما سيبتها: مفيش رجوع فوري، ومفيش طفو يمشيها من مكانها */
      grab.placedByUser = true;
      roam.hold = true;
      roamStop();
      grab.suppress = true;
      if (grab.speed > 0.55) annoy('drop');
      else if (dist > 130) annoy('far');
      else if (grab.holdFired) annoy('hold');
    }
    grab.dx = 0; grab.dy = 0;
    touchSettle();
  }

  function wireGrab() {
    el.stage.addEventListener('pointerdown', function (ev) {
      if (ev.button != null && ev.button > 0) return;
      grab.pending = ev;
      grab.dx = 0; grab.dy = 0;
      beginGrab(ev);
    });
    el.stage.addEventListener('pointermove', function (ev) {
      if (grab.active) { moveGrab(ev); return; }
      if (grab.pending) {
        var d = Math.sqrt(Math.pow(ev.clientX - grab.pending.clientX, 2) + Math.pow(ev.clientY - grab.pending.clientY, 2));
        if (d > 10) { clearTimeout(grab.holdTimer); grab.pending = null; }
      }
    });
    el.stage.addEventListener('pointerup', function (ev) {
      clearTimeout(grab.holdTimer);
      grab.pending = null;
      if (grab.active) { endGrab(ev); return; }
      var now = Date.now();
      grab.pokes.push(now);
      grab.pokes = grab.pokes.filter(function (t) { return now - t < 3200; });
      touchSettle();
      if (grab.pokes.length >= 3) { annoy('poke'); grab.suppress = true; }
    });
    el.stage.addEventListener('pointercancel', function (ev) {
      clearTimeout(grab.holdTimer);
      grab.pending = null;
      if (grab.active) endGrab(ev);
    });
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
    setAttr('data-peek', '0');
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
      if (roam.parked) { peekCycle(); return; }
      peekIn();
      lookAround();
      showBubble(resolveLine('idle') || tr('عايز تحدي؟ دوس عليّا'), 5200);
      setTimeout(peekCycle, 9000);
    }, rand(40000, 75000));
  }

  /* ---------------------------------------------------------------- expressions */

  /* حالة المساعد -> إطار جسم نور */
  var NW_EXPR = {
    welcome: 'wave', done: 'happy', party: 'happy', oops: 'enc',
    thinking: 'think', sleep: 'blink'
  };

  function express(name) {
    if (!STATES[name]) return;
    state.name = name;
    state.eye = STATES[name].eyes;
    state.mouth = STATES[name].mouth;
    if (!mounted) return;
    el.eyes.src = asset(state.gender, 'eyes_' + state.eye);
    if (!talking) el.mouth.src = asset(state.gender, 'mouth_' + state.mouth);
    /* نور 2D: نفس الحالات، صور جسم مختلفة */
    nwExpr = NW_EXPR[name] || 'neutral';
    if (!talking) nwBody(nwExpr);
    if (state.eye === 'open') scheduleBlink();
  }

  function setState(name) {
    express(name);
    if (mounted) showBubble((STATES[name] || {}).bubble || '');
  }

  /* ======================================================================
     التحدي اليومي
     ====================================================================== */
  var ch = { item: null, idx: -1, solved: false, open: false, bonus: false };

  /* التقدم بيتحفظ لكل حساب لوحده، مش سطر واحد مشترك للكل.
     كل حساب عنده سلسلة تحديات، وكل تحدي بيخلصه بيتسجل عليه، فمش بيرجع
     له تاني، والحساب الجديد بيبدأ من مكان مختلف. */
  var PROGRESS_KEY = 'ce.companion.progress.v1';

  function accountKey() {
    try {
      var who = (typeof Auth !== 'undefined' && Auth && Auth.current) ? Auth.current() : null;
      if (who && who.email) return String(who.email).toLowerCase();
    } catch (e) { /* مش مسجل دخول: التقدم لصاحب الجهاز */ }
    return 'guest';
  }

  function hashStr(v) {
    var h = 0, i, s2 = String(v || '');
    for (i = 0; i < s2.length; i++) h = (h * 31 + s2.charCodeAt(i)) >>> 0;
    return h;
  }

  function readAllProgress() {
    var all = null;
    try { all = JSON.parse(global.localStorage.getItem(PROGRESS_KEY) || '{}'); } catch (e) { all = null; }
    return (all && typeof all === 'object') ? all : {};
  }

  function readProgress() {
    var all = readAllProgress();
    var key = accountKey();
    var p = all[key];
    if (!p || typeof p !== 'object') p = {};
    return {
      key: key,
      lastDay: typeof p.lastDay === 'number' ? p.lastDay : -1,
      streak: typeof p.streak === 'number' ? p.streak : 0,
      best: typeof p.best === 'number' ? p.best : 0,
      total: typeof p.total === 'number' ? p.total : 0,
      day: typeof p.day === 'number' ? p.day : -1,
      extra: typeof p.extra === 'number' ? p.extra : 0,
      rounds: typeof p.rounds === 'number' ? p.rounds : 0,
      done: Array.isArray(p.done) ? p.done.slice(0) : []
    };
  }

  function writeProgress(p) {
    var all = readAllProgress();
    var key = p.key || accountKey();
    all[key] = {
      lastDay: p.lastDay, streak: p.streak, best: p.best,
      total: p.total, day: p.day, extra: p.extra, rounds: p.rounds, done: p.done
    };
    try { global.localStorage.setItem(PROGRESS_KEY, JSON.stringify(all)); } catch (e) {}
    return p;
  }

  /* المستوى اللي التلميذ عليه: من حسابه الأول، وبعدين من الاختبار على الجهاز. */
  function learnerLevel() {
    var lv = '';
    try {
      if (typeof AccountLevel !== 'undefined' && AccountLevel && AccountLevel.local) {
        var a = AccountLevel.local();
        lv = (a && a.level) || '';
      }
    } catch (e) { lv = ''; }
    if (!lv) {
      try {
        if (typeof getLevelResult === 'function') {
          var d = getLevelResult();
          lv = (d && d.level) || '';
        }
      } catch (e) { lv = ''; }
    }
    return String(lv || '').toUpperCase();
  }

  function dayIndex() {
    var d = new Date();
    return Math.floor(new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime() / 86400000);
  }
  function dayKey() {
    var d = new Date();
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  }
  function bank() { return global.CE_CHALLENGES || []; }

  /* ترتيب السلسلة: مستوى التلميذ الأول، وبعده الأصعب، وفي الآخر الأسهل.
     وكل حساب بيبدأ من مكان مختلف فيها، فالحساب الجديد مش بيلاقي نفس تحدي
     الحساب اللي قبله. */
  var LEVEL_ORDER = ['A2', 'B1', 'B2', 'C1', 'A1'];

  /* التحدي محتاج حساب، والأسئلة من مستوى التلميذ أو أعلى — مش أقل. */
  function hasAccount() {
    try {
      var who = (typeof Auth !== 'undefined' && Auth && Auth.current) ? Auth.current() : null;
      return Boolean(who && who.email);
    } catch (e) { return false; }
  }

  function sequence() {
    var b = bank(), lv = learnerLevel() || 'A2', order = [], levels, i, k, L;
    var start = LEVEL_ORDER.indexOf(lv);
    if (start < 0) start = 0;
    levels = LEVEL_ORDER.slice(start);
    for (k = 0; k < levels.length; k++) {
      L = levels[k];
      for (i = 0; i < b.length; i++) {
        if (order.indexOf(i) === -1 && String(b[i].lv || '').toUpperCase() === L) order.push(i);
      }
    }
    for (i = 0; i < b.length; i++) if (order.indexOf(i) === -1) order.push(i);
    if (!order.length) return order;
    var off = hashStr(accountKey()) % order.length;
    return order.slice(off).concat(order.slice(0, off));
  }

  /* أول تحدي لسه ما اتحلش على الحساب ده. لو خلص البنك كله، الدورة تبدأ تاني. */
  function currentIndex() {
    var seq = sequence();
    if (!seq.length) return -1;
    var p = readProgress(), i;
    for (i = 0; i < seq.length; i++) if (p.done.indexOf(seq[i]) === -1) return seq[i];
    p.done = [];
    writeProgress(p);
    return seq[0];
  }

  function nextIndexAfter(idx) {
    var seq = sequence();
    if (!seq.length) return -1;
    var p = readProgress(), pos = seq.indexOf(idx), k, i;
    if (pos < 0) pos = 0;
    for (k = 1; k <= seq.length; k++) {
      i = seq[(pos + k) % seq.length];
      if (p.done.indexOf(i) === -1) return i;
    }
    return currentIndex();
  }

  /* ------------------------------------------------------------------ wallet
     العملات بتتسجل لكل حساب لوحده. المصدر على الجهاز، وفيه مكان واحد
     جاهز لمزامنة السيرفر لما يبقى فيه أكشن wallet على الباك-إند. */
  var WALLET_KEY = 'ce.companion.wallet.v1';

  var COIN_RULES = {
    placement: 100,     /* أول مرة يخلّص اختبار المستوى */
    daily: 10,          /* أول تحدي في اليوم */
    perStreakDay: 2,    /* زيادة على طول الاستريك */
    extra: 3            /* كل تحدي زيادة بعد الأول */
  };

  function readWallet() {
    var all = {};
    try { all = JSON.parse(global.localStorage.getItem(WALLET_KEY) || '{}') || {}; } catch (e) { all = {}; }
    var key = accountKey();
    var w = all[key];
    if (!w || typeof w !== 'object') w = {};
    return {
      key: key,
      coins: typeof w.coins === 'number' ? w.coins : 0,
      earned: typeof w.earned === 'number' ? w.earned : 0,
      placementPaid: Boolean(w.placementPaid)
    };
  }

  function writeWallet(w) {
    var all = {};
    try { all = JSON.parse(global.localStorage.getItem(WALLET_KEY) || '{}') || {}; } catch (e) { all = {}; }
    all[w.key || accountKey()] = { coins: w.coins, earned: w.earned, placementPaid: w.placementPaid };
    try { global.localStorage.setItem(WALLET_KEY, JSON.stringify(all)); } catch (e) {}
    return w;
  }

  /* الرصيد الحقيقي على السيرفر مربوط بالحساب. النسخة على الجهاز كاش
     بيتحدث من رد السيرفر، وبتفضل شغالة لو الجهاز مش متصل أو الزائر مش داخل. */
  function apiUrl() {
    try { return String((global.EB_CONFIG || {}).adminApiUrl || ""); } catch (e) { return ""; }
  }
  function credential() {
    try { return (global.Auth && Auth.credential) ? (Auth.credential() || "") : ""; } catch (e) { return ""; }
  }

  function cacheBalance(coins) {
    var w = readWallet();
    if (typeof coins !== "number" || !isFinite(coins)) return w;
    w.coins = Math.max(0, Math.round(coins));
    writeWallet(w);
    paintCoins();
    return w;
  }

  function walletRequest(payload) {
    var url = apiUrl(), cred = credential();
    if (!url || !cred) return Promise.resolve(null);
    var body = {};
    for (var k in payload) if (Object.prototype.hasOwnProperty.call(payload, k)) body[k] = payload[k];
    body.credential = cred;
    return fetch(url, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(body)
    }).then(function (r) { return r.json(); })
      .then(function (d) {
        if (d && d.ok && typeof d.coins === "number") cacheBalance(d.coins);
        return d;
      })
      .catch(function () { return null; });
  }

  /* يجيب الرصيد من السيرفر (بعد الدخول أو أول تحميل) */
  function walletRefresh() {
    if (!credential()) return Promise.resolve(null);
    return walletRequest({ action: "wallet" });
  }

  function awardCoins(n, reason) {
    if (!n) return readWallet();
    var w = readWallet();
    w.coins = w.coins + n;
    w.earned = w.earned + n;
    writeWallet(w);
    paintCoins();
    if (reason && credential()) {
      /* السيرفر هو اللي بيحسب ويحفظ، وردّه بيصحح الكاش */
      walletRequest({ action: "wallet", reason: reason, delta: n });
    }
    return w;
  }

  /* ١٠٠ عملة مرة واحدة لما يخلّص اختبار تحديد المستوى */
  function awardPlacement() {
    var w = readWallet();
    if (w.placementPaid) return { ok: false, reason: 'already', coins: w.coins };
    w.placementPaid = true;
    w.coins = w.coins + COIN_RULES.placement;
    w.earned = w.earned + COIN_RULES.placement;
    writeWallet(w);
    paintCoins();
    showBubble(tr('١٠٠ عملة على اختبار المستوى، مبروك.'), 5200);
    if (el.points) el.points.textContent = tr('+١٠٠ عملة');
    /* السيرفر بيدفع الـ١٠٠ مرة واحدة للحساب، وردّه هو الرصيد النهائي */
    if (credential()) walletRequest({ action: "wallet", reason: "placement" });
    return { ok: true, coins: w.coins, added: COIN_RULES.placement };
  }

  function paintCoins() {
    var n = num(readWallet().coins);
    if (mounted && el.coins) el.coins.textContent = tr('عملات: ') + n;
    var top = document.getElementById('ce-coins-top-n');
    if (top) top.textContent = n;
  }

  /* ------------------------------------------------------------------ panel
     لوحة العملات: الرصيد، وكشف صغير (كام، وليه، وإمتى) من سجل السيرفر.
     لو الزائر مش داخل: الرصيد من الكاش، والسجل مش متاح. */
  var wallet = { open: false, busy: false };

  function escHtml(v) {
    return String(v === null || v === undefined ? '' : v)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function reasonLabel(reason) {
    var r = String(reason || '').trim();
    var map = {
      placement: ['مكافأة اختبار المستوى', 'Level test bonus'],
      daily: ['تحدي اليوم', 'Daily challenge'],
      extra: ['تحدي زيادة', 'Extra challenge'],
      spend: ['اتصرفت', 'Spent']
    };
    if (map[r]) return isEN() ? map[r][1] : map[r][0];
    return r || (isEN() ? 'Coins' : 'عملات');
  }

  /* وحدة العملة جنب الرصيد: coins في الإنجليزي، وقاعدة العدد في العربي */
  function unitLabel(n) {
    n = Math.abs(Math.round(+n || 0));
    if (isEN()) return n === 1 ? 'coin' : 'coins';
    if (n === 1) return 'عملة';
    if (n <= 10) return 'عملات';
    return 'عملة';
  }

  function whenLabel(at) {
    var d = new Date(at);
    if (isNaN(d.getTime())) return '';
    try {
      return d.toLocaleString(isEN() ? 'en-GB' : 'ar-EG',
        { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
    } catch (e) { return d.toISOString().slice(0, 16).replace('T', ' '); }
  }

  function walletLedger() {
    if (!credential()) return Promise.resolve(null);
    return walletRequest({ action: 'ledger', limit: 12 }).then(function (d) {
      return (d && d.ok && d.entries && d.entries.length) ? d.entries : null;
    });
  }

  function paintWallet(entries) {
    if (!el.wallet) return;
    var w = readWallet();
    if (el.walletTitle) el.walletTitle.textContent = isEN() ? 'Shop' : 'المتجر';
    if (el.walletN) el.walletN.textContent = num(w.coins);
    if (el.walletUnit) el.walletUnit.textContent = unitLabel(w.coins);
    if (el.walletNote) {
      el.walletNote.textContent = credential()
        ? (isEN() ? 'Every coin you earn is listed here.' : 'كل عملة كسبتها مكتوبة هنا.')
        : (isEN() ? 'Sign in to see where every coin came from.' : 'سجّل الدخول عشان تشوف كل عملة جات منين.');
    }
    if (!el.walletList) return;
    if (entries === null) {
      el.walletList.innerHTML = '<li class="ce-w-empty">' +
        (credential()
          ? (isEN() ? 'Loading your history…' : 'بجيب سجلك…')
          : (isEN() ? 'No history on this device yet.' : 'مفيش سجل على الجهاز ده لسه.')) + '</li>';
      return;
    }
    if (!entries.length) {
      el.walletList.innerHTML = '<li class="ce-w-empty">' +
        (isEN() ? 'No coins yet. Take the challenge or the level test.' : 'لسه مفيش عملات. خد التحدي أو اختبار المستوى.') + '</li>';
      return;
    }
    el.walletList.innerHTML = entries.map(function (e) {
      var d = Number(e.delta) || 0;
      var sign = d > 0 ? '+' : '';
      return '<li class="ce-w-row">' +
        '<span class="ce-w-why">' + escHtml(reasonLabel(e.reason)) + '</span>' +
        '<span class="ce-w-when">' + escHtml(whenLabel(e.at)) + '</span>' +
        '<span class="ce-w-amt' + (d < 0 ? ' is-out' : '') + '" dir="ltr">' + sign + num(d) + '</span>' +
      '</li>';
    }).join('');
  }

  function openWallet() {
    if (!mounted || !el.wallet) return;
    wake(); peekIn(); roamStop();
    if (ch.open) closeCard();
    wallet.open = true;
    if (el.root) el.root.setAttribute('data-card', '1');
    el.wallet.setAttribute('data-open', '1');
    if (el.chip) el.chip.setAttribute('data-show', '0');
    paintWallet(null);
    paintShop(null);
    walletLedger().then(function (rows) { if (wallet.open) paintWallet(rows); });
    if (credential()) {
      walletRequest({ action: 'shop' }).then(function (d) {
        if (!wallet.open) return;
        if (d && d.ok) { applyPurchases(d); paintShop(d); }
      });
    }
  }

  function closeWallet() {
    if (!el.wallet) return;
    wallet.open = false;
    el.wallet.setAttribute('data-open', '0');
    if (el.root) el.root.removeAttribute('data-card');
    if (el.chip) el.chip.setAttribute('data-show', '1');
    updateChip();
    peekOutSoon(1200);
    roamStep();
  }


  /* ------------------------------------------------------------------ shop
     المتجر جوه نفس اللوحة: الرصيد فوق، والسلع، وتحتها الكشف كسجل.
     السعر والسحب بيتأكدوا على السيرفر، واللي اتشرى بيتسجل على الحساب،
     فالحاجة المشتراة بتفضل مع الحساب على أي جهاز. */
  var SHOP_KEY = 'ce.shop';
  var SHOP_ITEMS = [
    { id: 'banner', price: 40 },
    { id: 'theme-royal', price: 60 },
    { id: 'theme-emerald', price: 70 },
    { id: 'theme-rose', price: 80 },
    { id: 'theme-sand', price: 90 },
    { id: 'session', price: 500 }
  ];
  var shop = { open: false, state: null, busy: false };

  /* بانر الرئيسية: الاسم بيقعد يومين بعد الشراء. النسخة التلقائية
     للمتعلمين المميزين جاهزة ومقفولة: on=false، وبتتفتح بعلامة واحدة. */
  var BANNER_AUTO = { on: false, streak: 7, total: 25, days: 3 };

  function readShop() {
    var all = {};
    try { all = JSON.parse(global.localStorage.getItem(SHOP_KEY) || '{}') || {}; } catch (e) { all = {}; }
    var key = accountKey();
    var s = all[key];
    if (!s || typeof s !== 'object') s = {};
    return {
      key: key,
      owned: (s.owned && typeof s.owned === 'object') ? s.owned : {},
      initials: typeof s.initials === 'string' ? s.initials : '',
      bannerUntil: typeof s.bannerUntil === 'string' ? s.bannerUntil : '',
      royal: Boolean(s.royal),
      themeActive: typeof s.themeActive === 'string' ? s.themeActive : ''
    };
  }

  function writeShop(s) {
    var all = {};
    try { all = JSON.parse(global.localStorage.getItem(SHOP_KEY) || '{}') || {}; } catch (e) { all = {}; }
    all[s.key || accountKey()] = s;
    try { global.localStorage.setItem(SHOP_KEY, JSON.stringify(all)); } catch (e) {}
  }

  function itemText(id) {
    var en = isEN();
    if (id === 'banner') return {
      title: en ? 'Your name on the banner' : 'اسمك على البانر',
      desc: en ? 'Two days on the home banner. Buying it again while it is active extends it.' : 'يومين على بانر الرئيسية، ولو اشتريته تاني وهو شغال بيتمد.'
    };
    if (id.indexOf('theme-') === 0) {
      var pal = {
        'theme-royal': ['ثيم رويال', 'Royal theme', 'كحلي غامق وذهبي.', 'Deep indigo and gold.'],
        'theme-emerald': ['ثيم إميرالد', 'Emerald theme', 'أخضر غامق ونعناعي.', 'Deep green and mint.'],
        'theme-rose': ['ثيم روز', 'Rose theme', 'بنفسجي غامق ووردي.', 'Deep plum and rose.'],
        'theme-sand': ['ثيم ساند', 'Sand theme', 'رملي دافي وذهبي هادي.', 'Warm sand and soft gold.']
      }[id] || ['ثيم', 'Theme', '', ''];
      return {
        title: en ? pal[1] : pal[0],
        desc: (en ? pal[3] : pal[2]) + (en ? ' Yours for good.' : ' ليك على طول.')
      };
    }
    return {
      title: en ? 'A session at your time' : 'سيشن في وقتك',
      desc: en ? 'A live session with the teacher, at a time you choose after buying.' : 'سيشن مباشر مع المدرّس، وانت بتختار الوقت بعد الشراء.'
    };
  }

  function ownedMap(state) {
    var out = {};
    var local = readShop();
    var list = (state && state.owned) || null;
    if (list) {
      list.forEach(function (o) {
        if (!o || !o.item) return;
        if (String(o.status || '') === 'refunded') return;
        if (String(o.item) === 'banner') return;   /* البانر بيتجدد مش بيتقفل */
        out[o.item] = { status: String(o.status || 'owned'), note: String(o.note || '') };
      });
      return out;
    }
    /* مش داخل: بنقرا اللي اتحفظ على الجهاز عشان الشكل ما يتقلبش */
    for (var k in local.owned) if (local.owned[k]) out[k] = { status: 'owned', note: '' };
    return out;
  }

  function shopCoins(state) {
    if (state && typeof state.coins === 'number' && isFinite(state.coins)) return Math.max(0, Math.round(state.coins));
    return readWallet().coins;
  }

  function paintShop(state) {
    if (!el.shopList) return;
    shop.state = state;
    var coins = shopCoins(state);
    var owned = ownedMap(state);
    var en = isEN();
    var cheapest = 40;
    var short = Math.max(0, cheapest - coins);

    if (el.walletNote) {
      if (!credential()) {
        el.walletNote.textContent = en
          ? 'Sign in to buy: the balance and what you own live on your account.'
          : 'سجّل الدخول عشان تشتري: الرصيد واللي بتملكه على حسابك.';
      } else if (owned.theme && owned.session) {
        el.walletNote.textContent = en
          ? 'You own everything in the shop.'
          : 'عندك كل حاجة في المتجر.';
      } else if (short > 0) {
        el.walletNote.textContent = en
          ? 'You have ' + num(coins) + ' ' + unitLabel(coins) + '. The cheapest item is ' + num(cheapest) + ', so ' + num(short) + ' to go.'
          : 'معاك ' + num(coins) + ' ' + unitLabel(coins) + '. أرخص حاجة في المتجر بـ' + num(cheapest) + '، فاضل ' + num(short) + '.';
      } else {
        el.walletNote.textContent = en
          ? 'You have ' + num(coins) + ' ' + unitLabel(coins) + ' to spend.'
          : 'معاك ' + num(coins) + ' ' + unitLabel(coins) + ' تصرفهم.';
      }
    }

    el.shopList.innerHTML = SHOP_ITEMS.map(function (it) {
      var t = itemText(it.id);
      var own = owned[it.id];
      var can = coins >= it.price && !own && Boolean(credential());
      var right;
      if (own) {
        right = (it.id === 'session' && own.status === 'requested')
          ? '<span class="ce-shop-own">' + (en ? 'Time requested' : 'الوقت اتطلب') + '</span>'
          : '<span class="ce-shop-own">' + (en ? 'Owned' : 'معاك') + '</span>';
      } else if (!credential()) {
        right = '<span class="ce-shop-price" dir="ltr">' + num(it.price) + '</span>';
      } else if (can) {
        right = '<button type="button" class="ce-shop-buy" data-buy="' + it.id + '">' +
          (en ? 'Buy' : 'اشتري') + ' · <bdi>' + num(it.price) + '</bdi></button>';
      } else {
        right = '<span class="ce-shop-short">' + (en
          ? num(it.price - coins) + ' more'
          : 'محتاج ' + num(it.price - coins) + ' كمان') + '</span>';
      }
      var extra = '';
      if (it.id === 'banner') {
        var until = bannerUntil();
        extra = '<span class="ce-shop-desc">' + (until
          ? (en ? 'On the banner until ' : 'على البانر لحد ') + escHtml(whenLabel(until))
          : (en ? 'Not on the banner right now.' : 'مش على البانر دلوقتي.')) + '</span>';
      }
      if (own && it.id === 'logo') {
        extra = '<div class="ce-shop-inline">' +
          '<input type="text" id="ce-logo-initials" maxlength="3" value="' + escHtml(readShop().initials) + '" placeholder="' + (en ? 'AB' : 'م.ش') + '">' +
          '<button type="button" class="ce-shop-send" id="ce-logo-save">' + (en ? 'Save' : 'احفظ') + '</button>' +
        '</div>';
      }
      if (own && it.id.indexOf('theme-') === 0) {
        var active = document.body.classList.contains('ce-theme-' + it.id.slice(6));
        extra = '<div class="ce-shop-inline">' +
          '<button type="button" class="ce-shop-send" data-theme="' + it.id + '">' +
          (active ? (en ? 'In use' : 'شغال دلوقتي') : (en ? 'Use it' : 'استخدمه')) +
          '</button></div>';
      }
      return '<li class="ce-shop-item' + (own ? ' is-owned' : '') + '">' +
        '<div class="ce-shop-main">' +
          '<span class="ce-shop-title">' + escHtml(t.title) + '</span>' +
          '<span class="ce-shop-desc">' + escHtml(t.desc) + '</span>' +
          extra +
        '</div>' +
        '<div class="ce-shop-side">' + right + '</div>' +
      '</li>';
    }).join('');

    /* سيشن: الفورم بيظهر بعد الشراء لحد ما الوقت يتبعت */
    if (el.shopSession) {
      var ses = owned.session;
      var needTime = Boolean(ses && ses.status === 'new');
      var asked = Boolean(ses && ses.status === 'requested');
      el.shopSession.hidden = !(needTime || asked);
      if (el.shopWhenLabel) {
        el.shopWhenLabel.textContent = asked
          ? (en ? 'Your session time' : 'وقت السيشن بتاعك')
          : (en ? 'Pick a time for your session' : 'اختار وقت السيشن');
      }
      if (el.shopSend) el.shopSend.textContent = en ? 'Send the request' : 'ابعت الطلب';
      if (el.shopWhen) el.shopWhen.hidden = !needTime;
      if (el.shopSend) el.shopSend.hidden = !needTime;
      if (el.shopHint) {
        el.shopHint.textContent = asked
          ? (en ? 'Sent. The teacher confirms it, and you get the link here.' : 'اتبعت. المدرّس بيأكده، واللينك بيوصلك هنا.')
          : (needTime ? (en ? 'Any time that suits you in the next two weeks.' : 'أي وقت يناسبك في الأسبوعين الجايين.') : '');
      }
    }

    if (el.walletSub) el.walletSub.textContent = en ? 'History' : 'السجل';

    var buys = el.shopList.querySelectorAll('[data-buy]');
    for (var i = 0; i < buys.length; i++) {
      buys[i].addEventListener('click', function () { buyItem(this.getAttribute('data-buy')); });
    }
    var logoBtn = el.shopList.querySelector('#ce-logo-save');
    if (logoBtn) logoBtn.addEventListener('click', saveInitials);
    var themeBtns = el.shopList.querySelectorAll('[data-theme]');
    for (var j = 0; j < themeBtns.length; j++) {
      themeBtns[j].addEventListener('click', function () { useTheme(this.getAttribute('data-theme')); });
    }
  }

  function applyPurchases(state) {
    var owned = ownedMap(state);
    var local = readShop();
    local.owned = {};
    for (var k in owned) local.owned[k] = true;
    applyThemeClass(local);
    if (state && state.banner && state.banner.until) local.bannerUntil = state.banner.until;
    writeShop(local);
    paintLogo();
    paintBanner();
  }

  function buyItem(id) {
    if (shop.busy) return;
    var item = null;
    SHOP_ITEMS.forEach(function (it) { if (it.id === id) item = it; });
    if (!item) return;
    if (!credential()) { paintShop(shop.state); return; }
    shop.busy = true;
    walletRequest({ action: 'buy', item: id }).then(function (d) {
      shop.busy = false;
      if (d && d.ok) {
        applyPurchases(d);
        paintShop({ coins: d.coins, owned: d.owned });
        walletLedger().then(function (rows) { if (wallet.open) paintWallet(rows); });
        var local = readShop();
        local.owned[id] = true;
        if (id.indexOf('theme-') === 0) local.themeActive = id;
        writeShop(local);
        applyThemeClass(local);
        paintShop({ coins: d.coins, owned: d.owned });
        return;
      }
      if (d && d.error === 'no_coins') {
        paintShop({ coins: d.coins, owned: d.owned || [] });
        return;
      }
      paintShop(shop.state);
    });
  }

  function saveInitials() {
    var input = el.shopList.querySelector('#ce-logo-initials');
    if (!input) return;
    var local = readShop();
    local.initials = String(input.value || '').trim().slice(0, 3).toUpperCase();
    writeShop(local);
    paintLogo();
  }

  var THEME_IDS = ['theme-royal', 'theme-emerald', 'theme-rose', 'theme-sand'];

  function applyThemeClass(local) {
    THEME_IDS.forEach(function (t) { document.body.classList.remove('ce-theme-' + t.slice(6)); });
    var on = local && local.themeActive;
    if (on && THEME_IDS.indexOf(on) > -1 && local.owned && local.owned[on]) {
      document.body.classList.add('ce-theme-' + on.slice(6));
    }
  }

  function useTheme(id) {
    var local = readShop();
    if (!local.owned || !local.owned[id]) return;
    local.themeActive = (local.themeActive === id) ? '' : id;
    writeShop(local);
    applyThemeClass(local);
    paintShop(shop.state);
  }

  /* اللوجو الشخصي: حروف العميل جنب اسم الموقع، لو اشترى اللوجو */
  function paintLogo() {
    var local = readShop();
    var brand = document.querySelector('.sidebar-brand, .brand, .logo');
    if (!brand) return;
    var mark = document.getElementById('ce-logo-mark');
    if (!local.owned.logo || !local.initials) {
      if (mark) mark.remove();
      return;
    }
    if (!mark) {
      mark = document.createElement('span');
      mark.id = 'ce-logo-mark';
      mark.className = 'ce-logo-mark';
      brand.appendChild(mark);
    }
    mark.textContent = local.initials;
  }

  /* ---- اسم على بانر الرئيسية ---- */
  function bannerUntil() {
    var u = readShop().bannerUntil;
    if (!u) return '';
    var t = new Date(u).getTime();
    return (isFinite(t) && t > Date.now()) ? u : '';
  }

  function bannerName() {
    var who = null;
    try { who = (typeof Auth !== 'undefined' && Auth.current) ? Auth.current() : null; } catch (e) { who = null; }
    var name = (who && (who.name || who.given_name)) || '';
    name = String(name).trim().split(/\s+/)[0] || '';
    if (name) return name;
    var st = readShop();
    return String(st.initials || '').trim();
  }

  /* القاعدة التلقائية: مقفولة لحد ما تتفتح بالعلامة */
  function autoBannerOn() {
    if (!BANNER_AUTO.on) return false;
    var p = readProgress();
    return (p.streak >= BANNER_AUTO.streak) || (p.total >= BANNER_AUTO.total);
  }

  function paintBanner() {
    var host = document.querySelector('.hv2-copy') || document.querySelector('.hero');
    if (!host) return;
    var mark = document.getElementById('ce-banner-name');
    var name = bannerName();
    var until = bannerUntil();
    var show = Boolean(name) && (Boolean(until) || autoBannerOn());
    if (!show) { if (mark) mark.remove(); return; }
    if (!mark) {
      mark = document.createElement('p');
      mark.id = 'ce-banner-name';
      mark.className = 'ce-banner-name';
      host.insertBefore(mark, host.firstChild);
    }
    var en = isEN();
    mark.innerHTML = '<span class="ce-bn-label">' + (en ? 'On the banner' : 'على البانر') + '</span>' +
      '<b class="ce-bn-name">' + escHtml(name) + '</b>' +
      (until ? '<span class="ce-bn-until">' + (en ? 'until ' : 'لحد ') + escHtml(whenLabel(until)) + '</span>' : '');
  }

  function sendSessionRequest() {
    if (!el.shopWhen) return;
    var when = String(el.shopWhen.value || '').trim();
    if (!when) return;
    if (el.shopHint) el.shopHint.textContent = isEN() ? 'Sending…' : 'بيبعت…';
    walletRequest({ action: 'requestSession', when: when }).then(function (d) {
      if (d && d.ok) {
        paintShop({ coins: shopCoins(shop.state), owned: d.owned });
        return;
      }
      if (el.shopHint) el.shopHint.textContent = isEN()
        ? 'The request did not go through. Try again in a minute.'
        : 'الطلب مروحش. جرّب تاني بعد شوية.';
    });
  }

  /* عدّاد العملات في الشريط العلوي، جنب أيقونات الحساب، ظاهر على طول */
  function mountTopCoins() {
    if (document.getElementById('ce-coins-top')) { paintCoins(); return; }
    var right = document.querySelector('.header .header-right') || document.querySelector('.header');
    if (!right) return;
    var box = document.createElement('button');
    box.type = 'button';
    box.id = 'ce-coins-top';
    box.className = 'ce-coins-top';
    box.setAttribute('aria-label', tr('عملاتك'));
    box.title = tr('عملاتك');
    box.innerHTML = '<span class="ce-coin-dot" aria-hidden="true"></span><span id="ce-coins-top-n">' + num(0) + '</span>';
    /* العداد بيودّي لصفحة المتجر الكاملة، واللوحة الصغيرة بقت للسجل بس */
    box.addEventListener('click', function () {
      try { global.location.href = BASE + 'shop.html'; } catch (e) { openWallet(); }
    });
    right.insertBefore(box, right.firstChild);

    /* شارة المستوى جنب عدّاد العملات: مستوى الحساب من الاختبار */
    try {
      var lv = '';
      if (typeof AccountLevel !== 'undefined' && AccountLevel && AccountLevel.local) {
        var a = AccountLevel.local();
        lv = (a && a.level) || '';
      }
      if (!lv) {
        var dev = (typeof getLevelResult === 'function') ? getLevelResult() : null;
        lv = (dev && dev.level) || '';
      }
      if (lv && !document.getElementById('ce-level-top')) {
        var chip = document.createElement('a');
        chip.id = 'ce-level-top';
        chip.className = 'ce-level-top';
        chip.href = BASE + 'level-exam.html?level=' + encodeURIComponent(lv);
        chip.setAttribute('dir', 'ltr');
        chip.textContent = String(lv).toUpperCase();
        chip.title = tr('مستواك');
        right.insertBefore(chip, box);
      }
    } catch (e) { /* مش مسجل دخول */ }

    paintCoins();
  }

  /* ------------------------------------------------------------------- games
     أربع أنواع من التمارين بتتبدّل: اختيار من متعدد، توصيل كلمة بمعناها،
     ترتيب جملة، وتصحيح سريع. مؤقت ونقاط على كل واحدة. */
  var MODES = ['choice', 'fix', 'order', 'match'];

  var game = {
    mode: 'fix', timer: 0, left: 0, total: 0, points: 0,
    mistakes: 0, locked: false, order: [], answer: [], target: 0, picked: '', pairs: []
  };

  function roundSeconds(mode) {
    if (mode === 'fix') return 60;
    if (mode === 'order') return 45;
    return 40;
  }

  function levelOfWord(word) {
    var data = (global.VOCAB_DATA && global.VOCAB_DATA.levels) || {};
    var lv, list, i;
    for (lv in data) {
      if (!Object.prototype.hasOwnProperty.call(data, lv)) continue;
      list = data[lv];
      for (i = 0; i < list.length; i++) {
        if (String(list[i][0]).toLowerCase() === String(word).toLowerCase()) return lv;
      }
    }
    return '';
  }

  /* كلمات ومعانيها من الجدول اللي الموقع شايله أصلاً (CORE_WORDS). */
  function meaningPairs() {
    var core = global.CORE_WORDS || {};
    var want = learnerLevel() || 'A2';
    var out = [], outOther = [], w, row;
    for (w in core) {
      if (!Object.prototype.hasOwnProperty.call(core, w)) continue;
      row = core[w];
      if (!row || !row[0]) continue;
      var item = { word: w, meaning: String(row[0]) };
      if (levelOfWord(w) === want) out.push(item); else outOther.push(item);
    }
    return out.length >= 6 ? out : out.concat(outOther);
  }

  function shuffle(list) {
    var a = list.slice(0), i, j, t;
    for (i = a.length - 1; i > 0; i--) {
      j = Math.floor(Math.random() * (i + 1));
      t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function sameLevelPool() {
    var b = bank(), lv = ch.item ? String(ch.item.lv || '').toUpperCase() : '';
    var out = [], i;
    for (i = 0; i < b.length; i++) if (String(b[i].lv || '').toUpperCase() === lv) out.push(b[i]);
    return out.length >= 4 ? out : b;
  }

  function pickMode() {
    /* عدّاد الجولات على الحساب هو اللي بيلف الأنواع، عشان الأنواع الأربعة
       تتبادل كلها بدل ما نوعين بس يلفوا ورا بعض. */
    var mode = MODES[readProgress().rounds % MODES.length];
    if (mode === 'match' && meaningPairs().length < 6) mode = 'choice';
    return mode;
  }

  /* ------------------------------------------------------------------ timer */
  function stopTimer() {
    clearInterval(game.timer);
    game.timer = 0;
  }

  function paintTimer() {
    if (!mounted) return;
    var pct = game.total ? Math.max(0, Math.round((game.left / game.total) * 100)) : 0;
    if (el.timer) el.timer.textContent = game.left > 0 ? num(game.left) + tr(' ث') : '';
    if (el.timerFill) {
      el.timerFill.style.width = pct + '%';
      el.timerFill.setAttribute('data-low', game.left <= 10 ? '1' : '0');
    }
    if (el.points) el.points.textContent = game.points > 0 ? '+' + num(game.points) : '';
  }

  /* مفيش وقت في التحدي: العدّاد اللي كان بيطلّع اللاعب بره الوقت اتشال */
  function startTimer() {
    stopTimer();
    game.total = 0; game.left = 0;
    if (el.timer) el.timer.textContent = '';
    if (el.timerFill) el.timerFill.style.width = '0%';
  }

  /* --------------------------------------------------------------- feedback */
  function roundOutOfTime() {
    if (game.locked || ch.solved) return;
    game.locked = true;
    var item = ch.item;
    express('oops');
    setSub(tr('الوقت خلص. شوف التصحيح وجرب اللي بعده.'));
    setFeedback('bad', tr('الوقت خلص — التصحيح:'), item ? item.good[0] : '');
    if (item && item.tip) el.feedback.appendChild(document.createTextNode(' ' + tr(item.tip)));
    ch.solved = true;
    if (el.next) el.next.hidden = false;
    el.card.setAttribute('data-solved', '1');
    if (el.input) el.input.setAttribute('disabled', 'disabled');
  }

  function roundWin(kind, extraMsg) {
    if (ch.solved) return;
    stopTimer();
    game.locked = true;
    var item = ch.item;
    game.points = Math.max(5, 10 - game.mistakes * 2);
    var st = readProgress(), d = dayIndex();
    var firstToday = st.lastDay !== d;
    var coins = 0;
    if (ch.idx >= 0 && st.done.indexOf(ch.idx) === -1) { st.done.push(ch.idx); st.total = st.total + 1; }
    if (firstToday) {
      st.streak = (st.lastDay === d - 1) ? st.streak + 1 : 1;
      st.lastDay = d; st.day = d; st.extra = 0;
      st.best = Math.max(st.best, st.streak);
      coins = COIN_RULES.daily + COIN_RULES.perStreakDay * st.streak;
    } else {
      st.extra = (st.day === d ? st.extra : 0) + 1;
      st.day = d;
      coins = COIN_RULES.extra;
    }
    writeProgress(st);
    awardCoins(coins, firstToday ? 'daily' : 'extra');
    paintCoins();
    ch.solved = true;
    express('done');
    happy();
    setSub(resolveLine('challenge-done', { n: days(st.streak) }));
    setFeedback('ok', (kind === 'typo' ? tr('صح ✓ (سبتلك غلطة كتابة صغيرة):') : tr('صح ✓')),
      item ? item.good[0] : '');
    el.card.setAttribute('data-solved', '1');
    if (el.input) { el.input.value = ''; el.input.setAttribute('disabled', 'disabled'); }
    if (el.next) el.next.hidden = false;
    el.streak.textContent = streakLabel(st.streak) + (st.day === d && st.extra > 0 ? ' · +' + num(st.extra) + tr(' كمان') : '');
    paintTimer();
    if (el.points) el.points.textContent = '+' + num(game.points) + tr(' نقطة · +') + coins(coins);
    updateChip();
    if (extraMsg) setSub(extraMsg);
  }

  function roundLose(msg, en) {
    game.mistakes = game.mistakes + 1;
    express('oops');
    shakeHead();
    setSub(resolveLine('challenge-oops'));
    setFeedback('bad', msg, en || '');
    if (ch.item && ch.item.tip) el.feedback.appendChild(document.createTextNode(' ' + tr(ch.item.tip)));
  }

  /* ------------------------------------------------------------ the rounds */
  function buildPlay() {
    if (!el.play) return;
    el.play.innerHTML = '';
    el.play.setAttribute('data-mode', game.mode);
    var showForm = game.mode === 'fix';
    if (el.form) el.form.hidden = !showForm;
    if (el.write) el.write.hidden = !showForm;

    if (game.mode === 'choice') buildChoice();
    else if (game.mode === 'order') buildOrder();
    else if (game.mode === 'match') buildMatch();
  }

  function buildChoice() {
    var item = ch.item;
    /* الجملة الغلط نفسها بتتحط مع الاختيارات كفخ: التلميذ لازم يختار النسخة
       الصح من بينها، مش يستنتجها من إنها الوحيدة اللي ليها معنى. */
    var pool = shuffle(sameLevelPool().filter(function (x) { return x !== item; })).slice(0, 2);
    var list = [item.good[0], item.bad].concat(pool.map(function (x) { return x.good[0]; }));
    var seen = {};
    var options = shuffle(list.filter(function (text) {
      var k = norm(text);
      if (!k || seen[k]) return false;
      seen[k] = 1;
      return true;
    }));
    var wrap = document.createElement('div');
    wrap.className = 'ce-options';
    options.forEach(function (text) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'ce-option';
      b.setAttribute('dir', 'ltr');
      b.textContent = text;
      b.addEventListener('click', function () {
        if (ch.solved || game.locked) return;
        if (text === item.good[0]) { b.setAttribute('data-ok', '1'); roundWin('exact'); }
        else { b.setAttribute('data-bad', '1'); b.disabled = true; roundLose(tr('مش دي. بص على زمن الجملة تاني.')); }
      });
      wrap.appendChild(b);
    });
    el.play.appendChild(wrap);
  }

  /* الكلمات اللي في الجملة الغلط وبس: بتتحط في البنك كفخ، عشان اختيار الكلمة
     يبقى جزء من التحدي مش الترتيب لوحده. */
  function decoyWords(bad, good) {
    var need = {}, out = [], i, w;
    for (i = 0; i < good.length; i++) {
      w = norm(good[i]);
      if (w) need[w] = (need[w] || 0) + 1;
    }
    var badWords = String(bad || '').replace(/[.!?]+$/, '').split(/\s+/);
    for (i = 0; i < badWords.length; i++) {
      w = norm(badWords[i]);
      if (!w) continue;
      if (need[w]) { need[w] -= 1; continue; }
      if (out.indexOf(badWords[i]) === -1) out.push(badWords[i]);
    }
    return out.slice(0, 3);
  }

  function buildOrder() {
    var item = ch.item;
    var words = String(item.good[0]).replace(/[.!?]+$/, '').split(/\s+/);
    /* البنك: كلمات الجملة الصح مخلوطة + الكلمة الغلط من الجملة الأصلية.
       مفيش حاجة في البطاقة بتقول الكلمة الصح غير إن التلميذ يقرأ ويختار. */
    game.target = words.length;
    game.order = shuffle(words.concat(decoyWords(item.bad, words)));
    game.answer = [];
    var bank2 = document.createElement('div');
    bank2.className = 'ce-words';
    var line = document.createElement('div');
    line.className = 'ce-answer';
    line.setAttribute('dir', 'ltr');
    line.id = 'ce-answer';
    /* تعليمة النوع بلغة الصفحة: الـCSS بيقراها من data-ph */
    line.setAttribute('data-ph', isEN() ? 'Put the words in order here' : 'رتّب الكلمات هنا');

    /* الخانات بتشيل رقم الكلمة في البنك مش نصها: كلمة متكررة زي "the"
       لازم تتسحب مرتين، والكلمة الغلط تفضل فخ. */
    function paint() {
      line.innerHTML = '';
      game.answer.forEach(function (slot, i) {
        var chip = document.createElement('button');
        chip.type = 'button';
        chip.className = 'ce-word';
        chip.textContent = game.order[slot];
        chip.addEventListener('click', function () {
          if (ch.solved) return;
          game.answer.splice(i, 1);
          paint();
        });
        line.appendChild(chip);
      });
      bank2.innerHTML = '';
      game.order.forEach(function (w, i) {
        if (game.answer.indexOf(i) > -1) return;
        var chip = document.createElement('button');
        chip.type = 'button';
        chip.className = 'ce-word';
        chip.textContent = w;
        chip.addEventListener('click', function () {
          if (ch.solved) return;
          game.answer.push(i);
          paint();
          if (game.answer.length >= game.target) check();
        });
        bank2.appendChild(chip);
      });
    }

    /* الترتيب بيتقارن بالحرف: الكلمات بتتسحب من البنك، فمفيش غلطة كتابة
       تتسامح، والكلمة الغلط لازم تترفض مش تتقبل كأنها تصحيح. */
    function check() {
      var got = norm(game.answer.map(function (slot) { return game.order[slot]; }).join(' '));
      var want = norm(words.join(' '));
      if (got === want) { roundWin('exact'); return; }
      roundLose(tr('الترتيب لسه مش مظبوط. شيل كلمة وجرب تاني.'), '');
      game.answer = [];
      paint();
    }

    el.play.appendChild(line);
    el.play.appendChild(bank2);
    paint();
  }

  function buildMatch() {
    var pairs = shuffle(meaningPairs()).slice(0, 4);
    game.pairs = pairs;
    game.picked = '';
    var words = shuffle(pairs), means = shuffle(pairs);
    var grid = document.createElement('div');
    grid.className = 'ce-match';
    var colW = document.createElement('div'), colM = document.createElement('div');
    colW.className = 'ce-col'; colM.className = 'ce-col';
    var matched = 0;

    words.forEach(function (p) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'ce-pair'; b.setAttribute('data-side', 'w');
      b.textContent = p.word;
      b.addEventListener('click', function () {
        if (ch.solved || b.getAttribute('data-done') === '1') return;
        Array.prototype.forEach.call(colW.children, function (n) { n.removeAttribute('data-pick'); });
        b.setAttribute('data-pick', '1');
        game.picked = p.word;
      });
      colW.appendChild(b);
    });

    means.forEach(function (p) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'ce-pair'; b.setAttribute('data-side', 'm');
      b.textContent = p.meaning;
      b.addEventListener('click', function () {
        if (ch.solved || b.getAttribute('data-done') === '1' || !game.picked) return;
        if (game.picked === p.word) {
          b.setAttribute('data-done', '1');
          Array.prototype.forEach.call(colW.children, function (n) {
            if (n.textContent === p.word) n.setAttribute('data-done', '1');
            n.removeAttribute('data-pick');
          });
          game.picked = '';
          matched += 1;
          if (matched === 4) roundWin('exact');
        } else {
          b.setAttribute('data-bad', '1');
          setTimeout(function () { b.removeAttribute('data-bad'); }, 600);
          game.mistakes = game.mistakes + 1;
        }
      });
      colM.appendChild(b);
    });

    grid.appendChild(colW); grid.appendChild(colM);
    el.play.appendChild(grid);
  }

  function startRound(idx) {
    stopTimer();
    var pr = readProgress();
    pr.rounds = pr.rounds + 1;
    writeProgress(pr);
    ch.idx = idx;
    ch.item = idx < 0 ? null : bank()[idx];
    ch.solved = false;
    ch.bonus = readProgress().lastDay === dayIndex();
    game.mode = pickMode();
    game.points = 0;
    game.mistakes = 0;
    game.locked = false;
    paintCoins();
    renderRound();
    if (ch.item) startTimer();
  }

  function renderRound() {
    if (!mounted) return;
    var item = ch.item;
    if (el.title) el.title.textContent = tr(ch.bonus ? 'تحدي كمان' : 'تحدي اليوم');
    if (el.lv) el.lv.textContent = item ? item.lv : '';
    if (el.sent) el.sent.textContent = item ? (game.mode === 'match' ? tr('اختار معنى كل كلمة.') : item.bad) : tr('مفيش تحديات متاحة دلوقتي.');
    /* في وضع التوصيل مفيش جملة نصحّحها، فبنشيل خانة الكتابة وبنغيّر تعليمة البطاقة */
    var matching = !!(item && game.mode === 'match');
    if (el.card) el.card.setAttribute('data-mode', matching ? 'match' : 'fix');
    var writeP = document.getElementById('ce-write');
    var form = document.getElementById('ce-form');
    if (writeP) writeP.hidden = matching;
    if (form) form.hidden = matching;
    setSub(matching ? tr('وصّل كل كلمة بمعناها من العمودين.') : tr('فين الغلطة في الجملة دي؟ صلّحها واكتبها.'));
    if (el.input) {
      el.input.value = '';
      el.input.removeAttribute('disabled');
      el.input.setAttribute('placeholder', tr('اكتب الجملة الصح…'));
    }
    setFeedback('', '', '');
    if (el.next) el.next.hidden = true;
    el.card.setAttribute('data-solved', '0');
    el.streak.textContent = streakLabel(readProgress().streak) +
      (function () { var p = readProgress(); return (p.day === dayIndex() && p.extra > 0) ? ' · +' + num(p.extra) + tr(' كمان') : ''; })();
    if (el.points) el.points.textContent = '';
    if (!item) { if (el.play) el.play.innerHTML = ''; return; }
    buildPlay();
    paintTimer();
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

  /* أعداد عربية صح: ١ و٢ مفرد، ٣–١٠ جمع، ١١+ مفرد (زي باقي الموقع) */
  function streakLabel(n) {
    n = Math.max(0, Math.round(+n || 0));
    if (!n) return tr('استريك: ٠');
    return tr('استريك: ') + days(n);
  }

  /* التحدي اللي بعده في سلسلة الحساب: أول واحد لسه ما اتحلش. */
  function nextChallenge() {
    var b = bank();
    if (!b.length) return null;
    var idx = nextIndexAfter(ch.idx);
    if (idx < 0) return null;
    ch.idx = idx;
    ch.item = b[idx];
    ch.solved = false;
    ch.bonus = readProgress().lastDay === dayIndex();
    return ch.item;
  }

  function openNextChallenge() {
    if (!mounted) return;
    if (!nextChallenge()) return;
    startRound(ch.idx);
    express('thinking');
    var p = pickLine('challenge-open');
    var line = p ? fillLine(p.t, {}) : '';
    if (line) setSub(line);
    if (line) speakLine('challenge-open', p.i, line);
    setTimeout(function () { if (ch.open && game.mode === 'fix') el.input.focus(); }, 120);
  }

  function setSub(t) {
    if (!el.sub) return;
    el.sub.textContent = t || '';
    el.sub.setAttribute('data-empty', t ? '0' : '1');
  }

  function openCard() {
    if (!mounted) return;
    if (!hasAccount()) { showBubble(tr('سجّل دخولك عشان يفتحلك تحدي اليوم.')); return; }
    wake();
    peekIn();
    roamStop();          /* البطاقة بتفتح مكان ما هي واقفة */

    ch.open = true;
    if (el.root) el.root.setAttribute('data-card', '1');
    startRound(currentIndex());
    var p = pickLine('challenge-open');
    var line = p ? fillLine(p.t, {}) : '';
    /* سطر التشجيع بيروح للبالونة والصوت، وسطر البطاقة بيفضل تعليمة السؤال
       نفسها عشان ميقولش حاجة والسؤال حاجة تانية. */
    if (line) { speakLine('challenge-open', p.i, line); showBubble(line); }
    el.card.setAttribute('data-open', '1');
    try { if (window.innerWidth <= 640) document.body.style.paddingBottom = '330px'; } catch (e) {}
    el.chip.setAttribute('data-show', '0');
    el.bubble.removeAttribute('data-show');
    stopTalking();
    express(ch.solved ? 'done' : 'thinking');
    setTimeout(function () { if (ch.open && !ch.solved && game.mode === 'fix') el.input.focus(); }, 260);
  }

  function closeCard() {
    if (!mounted) return;
    ch.open = false;
    if (el.root) el.root.removeAttribute('data-card');
    try { document.body.style.paddingBottom = ''; } catch (e) {}
    el.card.setAttribute('data-open', '0');
    el.chip.setAttribute('data-show', '1');
    updateChip();
    if (!ch.solved) express('welcome');
    peekOutSoon(1400);
    roamStep();
  }

  function updateChip() {
    if (!mounted) return;
    if (!hasAccount()) { el.chip.setAttribute('data-show', '0'); return; }
    var st = readProgress();
    var extra = (st.day === dayIndex() && st.extra > 0) ? ' · +' + num(st.extra) + tr(' كمان') : '';
    if (st.lastDay === dayIndex()) {
      el.chip.textContent = tr('تحدي النهاردة تم ✓') + (st.streak > 0 ? tr(' · استريك ') + days(st.streak) : '') + extra;
    } else {
      el.chip.textContent = tr('تحدي اليوم') + (st.streak > 0 ? tr(' · استريك ') + days(st.streak) : '');
    }
    placeChip();
  }

  /* الشيب ما يقعدش على كلام: فوقها لو فاضي، تحتها لو فوقها كلام، ومخفي لو
     الاتنين مشغولين. */
  function placeChip() {
    if (!el.chip || !el.stage) return;
    try {
      var r = el.stage.getBoundingClientRect();
      var x = r.right - 24;
      var above = textyNode(x, r.top - 14);
      var below = textyNode(x, r.bottom + 14);
      if (!above) el.root.removeAttribute('data-chip');
      else if (!below) el.root.setAttribute('data-chip', 'below');
      else el.root.setAttribute('data-chip', 'hide');
    } catch (e) { el.root.removeAttribute('data-chip'); }
  }

  function submitAnswer(text) {
    if (ch.solved || game.locked) return null;
    var item = ch.item || (ch.idx >= 0 ? bank()[ch.idx] : null);
    if (!item) return null;
    var r = judge(text, item);
    if (r.ok) {
      roundWin(r.kind);
    } else {
      var msg;
      if (r.kind === 'empty') msg = tr('اكتب تصحيحك الأول.');
      else if (r.kind === 'same') msg = tr('دي نفس الجملة اللي فيها الغلطة — فين التصحيح؟');
      else if (r.kind === 'close') msg = tr('قربت أوي… راجع حاجة صغيرة كمان.');
      else msg = tr('لسه مش هي.');
      roundLose(msg, '');
    }
    return r;
  }

  /* ======================================================================
     النصوص: say(key) بيقرا من CE_MESSAGES، ولو المفتاح مش موجود بيبقى نص حر
     ====================================================================== */
  /* ------------------------------------------------------------------ لغة
     نور بتتكلم لغة الصفحة. القاموس الإنجليزي (companion-en.js) مفاتيحه
     هي نفس النصوص العربية، فمفيش قاموس تاني يتزامن مع التغييرات. */
  function isEN() {
    /* I18N معرّفة بـconst، فمش على window: بنسأل عنها بالاسم مش بـglobal */
    try { return !(typeof I18N !== 'undefined' && I18N.get && I18N.get() === 'ar'); }
    catch (e) { return true; }
  }
  function tr(s) {
    if (!isEN() || !s) return s;
    var d = global.CE_EN || {};
    return (typeof d[s] === 'string') ? d[s] : s;
  }
  function msgsBank() {
    return (isEN() && global.CE_MESSAGES_EN) ? global.CE_MESSAGES_EN : (global.CE_MESSAGES || {});
  }

  /* أعداد عربية: ١ و٢ مفرد، ٣–١٠ جمع، ١١+ مفرد منصوب — وإنجليزي في وضع EN */
  var AR_DIGITS = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  function arDigits(n) {
    return String(n).replace(/[0-9]/g, function (d) { return AR_DIGITS[+d]; });
  }
  function num(n) { return isEN() ? String(n) : arDigits(n); }
  function days(n) {
    n = Math.max(0, Math.round(+n || 0));
    if (isEN()) return n + (n === 1 ? ' day' : ' days');
    if (n === 1) return 'يوم واحد';
    if (n === 2) return 'يومين';
    if (n <= 10) return num(n) + ' أيام';
    return num(n) + ' يوم';
  }
  /* ١ عملة واحدة · ٢ عملتين · ٣–١٠ عملات · ١١+ عملة */
  function coins(n) {
    n = Math.max(0, Math.round(+n || 0));
    if (isEN()) return n + (n === 1 ? ' coin' : ' coins');
    if (n === 1) return 'عملة واحدة';
    if (n === 2) return 'عملتين';
    if (n <= 10) return num(n) + ' عملات';
    return num(n) + ' عملة';
  }
  function questions(n) {
    n = Math.max(0, Math.round(+n || 0));
    if (isEN()) return n + (n === 1 ? ' question' : ' questions');
    if (n === 1) return 'سؤال واحد';
    if (n === 2) return 'سؤالين';
    if (n <= 10) return num(n) + ' أسئلة';
    return num(n) + ' سؤال';
  }

  function pickLine(key) {
    var bank = msgsBank();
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
  /* الصوت اتشال نهائيًا (١ يناير ٢٠٢٧): المساعد بيتكلم على الشاشة بس. */
  function voiceOn() { return false; }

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

  function audioMap() {
    if (isEN()) return global.CE_AUDIO_EN || global.CE_AUDIO || {};
    return global.CE_AUDIO || {};
  }

  function audioSrc(key, i) {
    var map = audioMap();
    if (!map || i == null || i < 0) return '';
    var f = map[key + '-' + pad(i + 1)];
    return f ? (AUDIO_BASE + f) : '';
  }

  function speakTTS(text) { return;   /* مفيش كلام مسموع */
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

  function playFile(key, i, text) { return;   /* مفيش صوت خالص */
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
    var m = msgsBank()[key];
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
      var m = msgsBank()[lineKey];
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
    if (gap >= 2) fire('sig-return', { n: days(gap) });
    else if (v.count === 3 || v.count === 7 || v.count === 15) fire('sig-visit');
  }

  /* ------------------------------------------------------------------- api */
  /* نصوص البطاقة الثابتة (العناوين والأزرار) بتتترجم مرة واحدة بعد الرسم:
     المفتاح هو النص العربي نفسه، فلو النص مش في القاموس بيفضل زي ما هو. */
  function translateStatic() {
    if (!el.root || !isEN()) return;
    var d = global.CE_EN || {};
    var walk = document.createTreeWalker(el.root, NodeFilter.SHOW_TEXT, null);
    var n;
    while ((n = walk.nextNode())) {
      var raw = n.nodeValue || '';
      var key = raw.trim();
      if (!key) continue;
      if (typeof d[key] === 'string') n.nodeValue = raw.replace(key, d[key]);
    }
    var attrs = ['placeholder', 'aria-label', 'title'];
    var list = el.root.querySelectorAll('[placeholder],[aria-label],[title]');
    for (var i = 0; i < list.length; i++) {
      for (var j = 0; j < attrs.length; j++) {
        var v = list[i].getAttribute(attrs[j]);
        if (v && typeof d[v] === 'string') list[i].setAttribute(attrs[j], d[v]);
      }
    }
    var w2 = document.createTreeWalker(el.root, NodeFilter.SHOW_TEXT, null), m;
    while ((m = w2.nextNode())) {
      if (/[\u0660-\u0669]/.test(m.nodeValue)) {
        m.nodeValue = m.nodeValue.replace(/[\u0660-\u0669]/g, function (c) {
          return String('٠١٢٣٤٥٦٧٨٩'.indexOf(c));
        });
      }
    }
  }


  /* موبايل: الشخصية بتنزل تحت بلوك النص بدل ما تقف فوقه.
     على 390 الكلام بياخد عرض الشاشة كله، فأي عنصر ثابت فوقه بيغطي سطور. */
  function parkInline(node) {
    try {
      if (!node) return;
      var mm = (typeof window !== 'undefined' ? window : global);
      var small = !!(mm.matchMedia && mm.matchMedia('(max-width: 1023px)').matches);
      if (!small) {
        /* شاشة كبيرة: بترجع تطفو في الرِيل المحجوز على الحرف */
        if (node.getAttribute('data-inline') === '1') {
          document.body.appendChild(node);
          node.removeAttribute('data-inline');
          node.style.setProperty('--ce-x', '0px');
          node.style.setProperty('--ce-y', '0px');
        }
        return;
      }
      var host = document.querySelector('.hv2-hero .hv2-copy');
      if (!host) host = inlineSlot();
      if (!host) return;
      if (node.getAttribute('data-inline') === '1' && node.isConnected && node.parentElement === host) return;
      host.appendChild(node);
      node.setAttribute('data-inline', '1');
      node.style.setProperty('--ce-x', '0px');
      node.style.setProperty('--ce-y', '0px');
    } catch (e) {}
  }

  /* صفحات ملهاش هيرو (المتجر): مكان محجوز جوه عمود الصفحة نفسه، فالشخصية
     واقفة في التدفق بدل ما تعوم فوق السلع. */
  function inlineSlot() {
    var wrap = document.querySelector('main.shop-wrap, main#content, main');
    if (!wrap) return null;
    var slot = null, i, kids = wrap.children;
    for (i = 0; i < kids.length; i++) if (kids[i].className === 'ce-inline-slot') { slot = kids[i]; break; }
    if (slot) return slot;
    slot = document.createElement('div');
    slot.className = 'ce-inline-slot';
    var note = null;
    for (i = 0; i < kids.length; i++) if (kids[i].className && String(kids[i].className).indexOf('shop-note') >= 0) { note = kids[i]; break; }
    if (note && note.nextSibling) wrap.insertBefore(slot, note.nextSibling);
    else wrap.insertBefore(slot, wrap.firstChild);
    return slot;
  }

  /* التنسيق على الشاشات الضيقة بيبدأ من هنا، في نفس النطاق اللي فيه
     parkInline، عشان يشتغل في الصفحة وفي الباندل الاتنين. */
  (function ceParkBoot() {
    function once() {
      var n = document.getElementById('ce-companion');
      if (n) parkInline(n);
      try {
        var w = (typeof window !== 'undefined' ? window : global);
        var rtl = w.getComputedStyle(document.body).direction === 'rtl';
        document.documentElement.classList.toggle('ce-rail-start', rtl);
        document.documentElement.classList.toggle('ce-shop', !!document.querySelector('.shop-head'));
      } catch (e) {}
    }
    var tries = [0, 300, 900, 1800, 3200, 6000];
    for (var i = 0; i < tries.length; i++) setTimeout(once, tries[i]);
    setInterval(once, 4000);
  })();

  function parkWatch(node) {
    var tries = [0, 300, 900, 1800, 3200];
    for (var i = 0; i < tries.length; i++) setTimeout(function () { parkInline(node); }, tries[i]);
    setInterval(function () {
      try {
        if (!node) return;
        if (node.getAttribute('data-inline') === '1' && !node.isConnected) {
          document.body.appendChild(node);
          node.removeAttribute('data-inline');
        }
        parkInline(node);
      } catch (e) {}
    }, 4000);
  }

  function mount() {
    if (mounted) return;
    var s = readSettings();
    if (!s.enabled) return;
    state.gender = s.gender;
    /* الشخصية المفعّلة هي اللي بتترسم، مش نور دايمًا */
    if (s.character) state.character = s.character;
    if (!document.body) { document.addEventListener('DOMContentLoaded', mount); return; }
    build();
    mounted = true;
    try { document.documentElement.classList.add('ce-on'); } catch (e) {}
    try { parkWatch(el.root); } catch (e) {}
    paint();
    preload();
    /* اتجاه الويدجت يتبع لغة الصفحة: عربي RTL، إنجليزي LTR */
    if (el.root) {
      el.root.style.direction = isEN() ? 'ltr' : 'rtl';
      el.root.setAttribute('data-lang', isEN() ? 'en' : 'ar');
      syncDir();
    }
    translateStatic();

    requestAnimationFrame(function () { if (el.root) el.root.setAttribute('data-ready', '1'); });
    setTimeout(function () { if (mounted && el.root) el.root.setAttribute('data-ready', '1'); }, 90);
    scheduleBlink();
    updateChip();
    el.chip.setAttribute('data-show', '0');

    reserveBubbleSpace(false);   /* النور ليه مساحته من أول ما يظهر */
    startEngine();
    (function () {
      var st = readProgress();
      if (st.streak > 0 && st.lastDay < dayIndex() - 1) {
        setTimeout(function () { fire('sig-streak-end', { streak: num(st.streak) }); }, 9000);
      }
    })();

    touchIdle();
    scheduleHairfix();
    peekCycle();
    document.addEventListener('pointermove', eyesFollow, { passive: true });
    document.addEventListener('touchstart', eyesFollow, { passive: true });
    document.addEventListener('visibilitychange', function () { if (dust) dust.sync(); });

    /* البطاقة بتتفتح في مكانها: بنوقف الطفو وهي مفتوحة أو ما حدش لامسها. */
    if (el.walletX) el.walletX.addEventListener('click', function (e) { e.preventDefault(); closeWallet(); });
    if (el.shopSend) el.shopSend.addEventListener('click', function (e) { e.preventDefault(); sendSessionRequest(); });
    paintLogo();
    paintBanner();
    try { applyThemeClass(readShop()); } catch (e) {}

    wireGrab();
    el.stage.addEventListener('pointerenter', function () { roam.hold = true; roamStop(); });
    el.stage.addEventListener('pointerleave', function () {
      if (grab.placedByUser) return;
      roam.hold = false; roamStep();
    });
    el.stage.addEventListener('focus', function () { roam.hold = true; roamStop(); });
    el.stage.addEventListener('blur', function () { roam.hold = false; roamStep(); });
    roamStart();
    if (dust) dust.sync();
    mountTopCoins();
    walletRefresh();
    ['pointerdown', 'keydown', 'touchstart', 'scroll', 'mousemove'].forEach(function (n) {
      document.addEventListener(n, onActivity, { passive: true });
    });

    clearTimeout(timers.intro);
    timers.intro = setTimeout(function () {
      if (!mounted || ch.open) return;
      wave();
      if (state.character === 'nour') welcome(); else say('hello', { ms: 5200 });
    }, 1200);

    /* مكان الموديل 3D: لو window.CE_VRM فيه صف للشخصية دي، vrm-hero بيلقط
       أي عنصر عليه data-model لوحده. صف واحد في vrm-config = موديل بدل الصورة. */
    try {
      var models = (global.CE_VRM && global.CE_VRM.models) || [];
      var pick = '';
      for (var mi = 0; mi < models.length; mi++) {
        var mrow = models[mi];
        if (mrow && (mrow.companion === true || mrow.id === state.character)) { pick = mrow.id; break; }
      }
      if (pick && el.slot3d) el.slot3d.setAttribute('data-model', pick);
    } catch (e) {}

    setTimeout(function () { maybeUpgrade3D(); }, 1200);
  }

  function unmount() {
    mounted = false; talking = false; ch.open = false;
    stopVoice();
    stopEngine();
    clearTimeout(timers.blink); clearTimeout(timers.talk);
    clearTimeout(timers.bubble); clearTimeout(timers.intro);
    roamStop(); roam.placed = false;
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
    if (next.enabled) {
      if (!mounted) mount();
      else {
        var changed = false;
        if (next.gender !== state.gender) {
          state.gender = next.gender;
          el.root.setAttribute('data-gender', next.gender);
          changed = true;
        }
        if (next.character !== state.character) {
          state.character = next.character;
          el.root.setAttribute('data-character', next.character);
          changed = true;
        }
        if (changed) {
          paint();
          greetCharacter();
        }
      }
    } else {
      unmount();
    }
    return next;
  }

  function refresh() {
    var s = readSettings();
    if (s.enabled) {
      if (!mounted) mount();
      else {
        var dirty = false;
        if (s.gender !== state.gender) {
          state.gender = s.gender;
          el.root.setAttribute('data-gender', s.gender);
          dirty = true;
        }
        /* تفعيل شخصية تانية بيبدّل اللي في الركن من غير ريلود */
        if (s.character && s.character !== state.character) {
          state.character = s.character;
          el.root.setAttribute('data-character', s.character);
          dirty = true;
        }
        if (dirty) paint();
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

  /* عدّاد العملات في الشريط العلوي مش ملك المساعد: بيظهر للكل سواء هي
     شغالة أو لأ. الصفحة بتقرأ الرصيد من هنا، والمساعد بيستخدم نفس الرقم. */
  global.CECoins = {
    value: function () { return num(readWallet().coins); },
    paint: function () { paintCoins(); }
  };

  /* التفعيل من زرار: على الموبايل الويدجت بيتركب جوه الصفحة (مش فوقها)،
     فممكن يبقى برّه الشاشة وساعتها المستخدم بيدوس ومش شايف حاجة.
     الدالة دي بتجيبها في النص وبتلفّ حولها حلقة ثانيتين عشان تبان. */
  function reveal() {
    if (!mounted || !el.root) return false;
    try {
      var r = el.root.getBoundingClientRect();
      var h = global.innerHeight || document.documentElement.clientHeight || 0;
      var w = global.innerWidth || document.documentElement.clientWidth || 0;
      var need = Math.min(r.height || 0, 170);
      if (r.height > 0 && r.top >= 0 && r.top + need <= h && r.left >= 0 && r.left + 60 <= w) return false;
      try { el.root.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'nearest' }); } catch (e1) {}
      el.root.style.outline = '3px solid #2dd4bf';
      el.root.style.outlineOffset = '4px';
      setTimeout(function () {
        try { if (el.root) { el.root.style.outline = ''; el.root.style.outlineOffset = ''; } } catch (e2) {}
      }, 2400);
      return true;
    } catch (e) { return false; }
  }

  global.CECompanion = {
    mount: mount,
    reveal: reveal,
    unmount: unmount,
    setState: setState,
    encourage: encourage,
    welcome: welcome,
    audioState: function () {
      return { unlocked: audioUnlocked, last: lastAudioStatus, dead: Object.keys(audioDead),
               voice: false, character: state.character };
    },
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
        files: Object.keys(audioMap()).length,
        base: AUDIO_BASE, unlocked: audioUnlocked, pending: !!pendingLine,
        canOgg: canOgg, dead: Object.keys(audioDead), err: audioErr
      };
    },
    enable: function () { return setSettings({ enabled: true }); },
    annoy: function (kind) { return annoy(kind || 'poke'); },
    hopHome: function () { hopHome(); },
    dust: function () { return dust ? dust.stats() : null; },
    dustBench: function (n) { return dust ? dust.bench(n) : null; },
    dustSync: function () { if (dust) dust.sync(); },
    settleState: function () { return { placedByUser: grab.placedByUser, quietMs: settle.quietMs, pending: !!settle.timer, home: { x: roam.homeX, y: roam.homeY } }; },
    grabState: function () { return { active: grab.active, moved: grab.moved, dx: grab.dx, dy: grab.dy, pokes: grab.pokes.length, home: { x: roam.homeX, y: roam.homeY } }; },
    coins: function () { return readWallet().coins; },
    refreshCoins: walletRefresh,
    awardPlacement: awardPlacement,
    peek: function (on) { if (on) peekIn(); else peekOutSoon(0); },
    /* اللغة اتغيرت: بنعيد التركيب عشان البطاقة والشريحة يبقوا بلغة الصفحة */
    langChanged: function () {
      if (!mounted) return;
      var wasOpen = ch.open;
      unmount();
      mount();
      if (wasOpen) openCard();
    },
    park: park,
    wallet: function () { return { open: wallet.open, coins: readWallet().coins }; },
    openWallet: openWallet,
    closeWallet: closeWallet,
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
      today: function () { var i = currentIndex(); return i < 0 ? null : bank()[i]; },
      mode: function () { return game.mode; },
      coins: function () { return readWallet().coins; },
      next: function () { return nextChallenge(); },
      submit: submitAnswer,
      judge: judge,
      streak: readProgress,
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
        opts = { n: questions(opts.n) };
      }
      say(name.slice(3), opts);
    });
  });

  /* نور مش مربوطة بحساب: تسجيل الدخول أو الخروج مش بيخليها تظهر أو تختفي.
     اللي بيقرر ظهورها هو مفتاح الإعدادات وبس. */
  document.addEventListener('eb:auth', function (e) {
    var on = !!(e && e.detail && e.detail.signedIn);
    if (on && readSettings().enabled) refresh();
    /* تبديل الحساب بيغيّر التقدم والرصيد اللي على الشاشة */
    if (on) walletRefresh();
    paintCoins();
    if (mounted) {
      updateChip();
      if (ch.open) startRound(currentIndex());
    }
  });

  function boot() {
    if (!readSettings().enabled) return;  /* مفيش تشغيل أوتوماتيك: لازم قرار منه */
    mount();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})(window, document);
