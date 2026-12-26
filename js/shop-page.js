/* ==========================================================================
   Consistency English — صفحة المتجر
   كل الأسعار والسحب على السيرفر. الصفحة دي بتعرض بس، والشرا بيتم عبر
   نفس الأكشنز اللي البانل القديم بيستخدمها (shop / buy / requestSession).
   ========================================================================== */
(function () {
  'use strict';

  var THEMES = [
    { id: 'theme-royal', price: 60, name: ['ثيم رويال', 'Royal'], desc: ['كحلي غامق وذهبي', 'Deep indigo and gold'], swatch: ['#0B0A1A', '#14122B', '#D9B45C'] },
    { id: 'theme-emerald', price: 70, name: ['ثيم إميرالد', 'Emerald'], desc: ['أخضر غامق ونعناعي', 'Deep green and mint'], swatch: ['#07130F', '#0D1F18', '#4FD3A0'] },
    { id: 'theme-rose', price: 80, name: ['ثيم روز', 'Rose'], desc: ['بنفسجي غامق ووردي', 'Deep plum and rose'], swatch: ['#140A12', '#22101D', '#F08BB8'] },
    { id: 'theme-sand', price: 90, name: ['ثيم ساند', 'Sand'], desc: ['رملي دافي وذهبي هادي', 'Warm sand and soft gold'], swatch: ['#14100A', '#201A11', '#E0B36A'] }
  ];
  var ITEMS = [
    { id: 'banner', price: 40, kind: 'banner', name: ['اسمك على البانر', 'Your name on the banner'], desc: ['يومين على بانر الرئيسية، وكل شرا بيضيف يومين.', 'Two days on the home banner. Buying again extends it.'] },
    { id: 'logo', price: 200, kind: 'logo', name: ['لوجو الموقع بشعارك', 'Your own site logo'], desc: ['بتحط شعارك مكان شعار الموقع: بيظهر لكل الزوار ٣ أيام، وبعدها بيفضل على حسابك انت لوحدك.', 'Your logo replaces the site mark: everyone sees it for 3 days, then it stays on your account only.'] }
  ].concat(THEMES.map(function (t) { return { id: t.id, price: t.price, kind: 'theme', theme: t, name: t.name, desc: t.desc }; }))
   .concat([{ id: 'session', price: 500, kind: 'session', name: ['سيشن في وقتك', 'A session at your time'], desc: ['سيشن مباشر مع المدرّس، وانت بتختار الوقت بعد الشراء.', 'A live session with the teacher, at a time you choose after buying.'] }]);

  var EARN = [
    ['تحدي اليوم', 'Daily challenge'],
    ['الستريك اليومي', 'Your daily streak'],
    ['تخلص مستوى', 'Finishing a level'],
    ['تدعي صاحبك', 'Inviting a friend'],
    ['تشارك نتيجتك', 'Sharing your result']
  ];

  var state = { coins: 0, owned: [], banner: null, entries: [], busy: false, logo: null, ref: null };

  function en() { try { return I18N.get() !== 'ar'; } catch (e) { return true; } }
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
    if (n === 1) return 'عملة';
    if (n <= 10) return 'عملات';
    return 'عملة';
  }
  function when(iso) {
    var d = new Date(iso);
    if (isNaN(d.getTime())) return '';
    try {
      return d.toLocaleString(en() ? 'en-GB' : 'ar-EG', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
    } catch (e) { return String(iso).slice(0, 16).replace('T', ' '); }
  }
  function credential() { try { return (window.Auth && Auth.credential && Auth.credential()) || ''; } catch (e) { return ''; } }
  function accountKey() {
    try { var w = window.Auth && Auth.current && Auth.current(); if (w && w.email) return String(w.email).toLowerCase(); } catch (e) {}
    return 'guest';
  }
  function apiUrl() { try { return String((window.EB_CONFIG || {}).adminApiUrl || ''); } catch (e) { return ''; } }

  function readLocal() {
    var all = {};
    try { all = JSON.parse(localStorage.getItem('ce.shop') || '{}') || {}; } catch (e) { all = {}; }
    var s = all[accountKey()];
    if (!s || typeof s !== 'object') s = {};
    if (!s.owned || typeof s.owned !== 'object') s.owned = {};
    if (typeof s.themeActive !== 'string') s.themeActive = '';
    return s;
  }
  function writeLocal(s) {
    var all = {};
    try { all = JSON.parse(localStorage.getItem('ce.shop') || '{}') || {}; } catch (e) { all = {}; }
    all[accountKey()] = s;
    try { localStorage.setItem('ce.shop', JSON.stringify(all)); } catch (e) {}
  }

  function call(payload) {
    var url = apiUrl(), cred = credential();
    if (!url || !cred) return Promise.resolve(null);
    payload.credential = cred;
    return fetch(url, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(payload) })
      .then(function (r) { return r.json(); })
      .catch(function () { return null; });
  }

  function ownedMap() {
    var out = {};
    (state.owned || []).forEach(function (o) {
      if (!o || !o.item || String(o.status) === 'refunded') return;
      out[o.item] = o;
    });
    return out;
  }

  function applyTheme(id) {
    ['royal', 'emerald', 'rose', 'sand'].forEach(function (t) { document.body.classList.remove('ce-theme-' + t); });
    if (!id) return;
    document.body.classList.add('ce-theme-' + id.replace('theme-', ''));
  }

  /* ---------- render ---------- */
  function card(item) {
    var owned = ownedMap();
    var mine = owned[item.id];
    var local = readLocal();
    var active = item.kind === 'theme' && local.themeActive === item.id;
    var hasLogo = item.kind === 'logo' && state.logo && state.logo.owned;
    /* اللي دفع اللوجو مرة، تغيير الصورة مش بيكلفه تاني */
    var price = hasLogo ? 0 : item.price;
    var can = state.coins >= price && Boolean(credential());
    var media = '';
    if (item.kind === 'theme') {
      var s = item.theme.swatch;
      media = '<div class="shop-preview" style="--p1:' + s[0] + ';--p2:' + s[1] + ';--p3:' + s[2] + '">' +
        '<span class="pv-side"></span><span class="pv-bar"></span>' +
        '<span class="pv-hero"></span><span class="pv-line"></span><span class="pv-line short"></span>' +
        '<span class="pv-btn"></span></div>';
    } else if (item.kind === 'banner') {
      media = '<div class="shop-preview pv-banner"><span class="pv-chip">' + esc(L(['على البانر', 'On the banner'])) + '</span><span class="pv-name">' + esc(nameOf()) + '</span></div>';
    } else if (item.kind === 'logo') {
      var lu = (state.logo && state.logo.url) || '';
      media = '<div class="shop-preview pv-logo">' + (lu
        ? '<img src="' + esc(lu) + '" alt="">'
        : '<span class="pv-logo-mark">' + esc(L(['شعارك هنا', 'Your mark here'])) + '</span>') + '</div>';
    } else {
      media = '<div class="shop-preview pv-session"><span class="pv-cal"></span><span class="pv-clock"></span></div>';
    }

    var btn;
    if (item.kind === 'theme' && mine) {
      btn = '<button type="button" class="shop-btn ' + (active ? 'is-ghost' : '') + '" data-apply="' + item.id + '">' +
        (active ? L(['مستخدم دلوقتي', 'In use']) : L(['استخدمه', 'Apply'])) + '</button>';
    } else if (item.kind === 'session' && mine) {
      btn = '<button type="button" class="shop-btn is-ghost" disabled>' +
        (String(mine.status) === 'requested' ? L(['الوقت اتطلب', 'Time requested']) : L(['اختر وقتك تحت', 'Pick your time below'])) + '</button>';
    } else if (item.kind === 'logo') {
      btn = '<button type="button" class="shop-btn" data-buy="' + item.id + '"' + (can ? '' : ' disabled') + '>' +
        (can
          ? L(hasLogo ? ['غيّر اللوجو', 'Change logo'] : ['اشتري', 'Buy'])
          : (credential() ? L(['محتاج ' + num(price - state.coins) + ' كمان', num(price - state.coins) + ' more']) : L(['سجّل الدخول', 'Sign in']))) + '</button>';
    } else if (item.kind === 'banner') {
      btn = '<button type="button" class="shop-btn" data-buy="' + item.id + '"' + (can ? '' : ' disabled') + '>' +
        (can ? L(['اشتري', 'Buy']) : (credential() ? L(['محتاج ' + num(item.price - state.coins) + ' كمان', num(item.price - state.coins) + ' more']) : L(['سجّل الدخول', 'Sign in']))) + '</button>';
    } else if (mine) {
      btn = '<button type="button" class="shop-btn is-ghost" disabled>' + L(['معاك', 'Owned']) + '</button>';
    } else {
      btn = '<button type="button" class="shop-btn" data-buy="' + item.id + '"' + (can ? '' : ' disabled') + '>' +
        (can ? L(['اشتري', 'Buy']) : (credential() ? L(['محتاج ' + num(item.price - state.coins) + ' كمان', num(item.price - state.coins) + ' more']) : L(['سجّل الدخول', 'Sign in']))) + '</button>';
    }

    var extra = '';
    if (item.kind === 'logo') {
      extra = '<div class="shop-logo-up">' +
        '<input type="file" id="shopLogoFile" accept="image/png,image/jpeg,image/webp,image/gif,image/svg+xml">' +
        '<p class="shop-card-note" id="shopLogoHint">' +
          esc(hasLogo
            ? L(['معاك — اختار صورة تانية لو عايز تغيّره.', 'Owned — choose another image to replace it.'])
            : L(['صورة مربعة تقريبًا وأقل من ٢ ميجا.', 'A roughly square image under 2 MB.'])) +
        '</p>' +
      '</div>';
    }
    if (item.kind === 'banner' && state.banner && state.banner.until) {
      extra = '<p class="shop-card-note">' + esc(L(['على البانر لحد ', 'On the banner until ']) + when(state.banner.until)) + '</p>';
    }
    if (item.kind === 'session' && mine && String(mine.status) === 'new') {
      extra = '<div class="shop-when"><input type="datetime-local" id="shopWhen"><button type="button" class="shop-btn" id="shopWhenSend">' + L(['ابعت الطلب', 'Send request']) + '</button></div>';
    }

    return '<article class="shop-card' + (mine ? ' is-owned' : '') + '">' +
      media +
      '<h3 class="shop-card-title">' + esc(L(item.name)) + (mine ? '<span class="shop-owned">' + L(['معاك', 'Owned']) + '</span>' : '') + '</h3>' +
      '<p class="shop-card-desc">' + esc(L(item.desc)) + '</p>' +
      extra +
      '<div class="shop-card-foot"><span class="shop-price" dir="ltr">' + (hasLogo ? L(['مدفوع', 'Paid']) : num(price) + ' <small>' + unit(price) + '</small>') + '</span>' + btn + '</div>' +
    '</article>';
  }

  function nameOf() {
    try { var w = window.Auth && Auth.current && Auth.current(); if (w && w.name) return String(w.name).split(/\s+/)[0]; } catch (e) {}
    return L(['اسمك', 'Your name']);
  }

  function render() {
    var local = readLocal();
    applyTheme(local.themeActive);

    el('shopTitle').textContent = L(['المتجر', 'Shop']);
    el('shopBack').textContent = L(['← الموقع', '← Back to the site']);
    el('shopLang').textContent = en() ? 'ع' : 'EN';
    el('shopCoins').textContent = num(state.coins);
    el('shopUnit').textContent = unit(state.coins);
    el('shopEarnTitle').textContent = L(['تكسب عملات منين', 'How to earn coins']);
    el('shopHistTitle').textContent = L(['السجل', 'History']);
    el('shopEarnList').innerHTML = EARN.map(function (e) {
      var label = esc(L(e));
      /* الستريك ليه صفحة، فالشرحة بتودي عليها */
      if (e[0].indexOf('الستريك') === 0) return '<li><a class="shop-earn-link" href="./streak.html">' + label + '</a></li>';
      return '<li>' + label + '</li>';
    }).join('');

    var note;
    if (!credential()) note = L(['سجّل الدخول من الموقع عشان تشتري وتشوف رصيدك.', 'Sign in on the site to buy and see your balance.']);
    else if (state.coins < 40) note = L(['معاك ' + num(state.coins) + ' ' + unit(state.coins) + '. أرخص حاجة بـ٤٠، ففاضل ' + num(40 - state.coins) + '.', 'You have ' + num(state.coins) + ' ' + unit(state.coins) + '. The cheapest item is 40, so ' + num(40 - state.coins) + ' to go.']);
    else note = L(['معاك ' + num(state.coins) + ' ' + unit(state.coins) + ' تصرفهم.', 'You have ' + num(state.coins) + ' ' + unit(state.coins) + ' to spend.']);
    el('shopNote').textContent = note;

    renderInvite();
    renderChars();
    el('shopGrid').innerHTML = ITEMS.map(card).join('');
    el('shopGrid').querySelectorAll('[data-buy]').forEach(function (b) {
      b.addEventListener('click', function () { buy(this.getAttribute('data-buy')); });
    });
    el('shopGrid').querySelectorAll('[data-apply]').forEach(function (b) {
      b.addEventListener('click', function () { applyOwned(this.getAttribute('data-apply')); });
    });
    var send = el('shopWhenSend');
    if (send) send.addEventListener('click', sendTime);

    el('shopHistList').innerHTML = state.entries.length
      ? state.entries.map(function (e) {
          var d = Number(e.delta) || 0;
          return '<li class="shop-hist-row"><span>' + esc(reason(e.reason)) + '</span><span class="shop-hist-when">' + esc(when(e.at)) + '</span><span class="shop-hist-amt' + (d < 0 ? ' is-out' : '') + '" dir="ltr">' + (d > 0 ? '+' : '') + num(d) + '</span></li>';
        }).join('')
      : '<li class="shop-hist-empty">' + esc(L(['مفيش حركات لسه.', 'Nothing yet.'])) + '</li>';
  }

  /* ادعي صاحبك: اللينك بيشيل كود الحساب، والاتنين بياخدوا عملات. */
  function renderInvite() {
    var host = el('shopInvite');
    if (!host) return;
    var title = L(['ادعي صاحبك', 'Invite a friend']);
    if (!credential()) {
      host.innerHTML = '<h2 class="shop-sec-title">' + esc(title) + '</h2>' +
        '<p class="shop-card-note">' + esc(L(['سجّل الدخول عشان يبقى ليك لينك دعوة.', 'Sign in to get your invite link.'])) + '</p>';
      return;
    }
    if (!state.ref) {
      host.innerHTML = '<h2 class="shop-sec-title">' + esc(title) + '</h2>' +
        '<p class="shop-card-note">' + esc(L(['بنجهز اللينك…', 'Preparing your link…'])) + '</p>';
      return;
    }
    var link = CERef.link(state.ref.code);
    var msg = L([
      'جرّب Consistency English معايا: موقع مجاني لتعلم الإنجليزي. سجّل من اللينك ده وخد ' + num(state.ref.newcomer) + ' عملة تبدأ بيها: ' + link,
      'Join me on Consistency English, a free English-learning site. Sign up with my link and start with ' + state.ref.newcomer + ' coins: ' + link
    ]);
    host.innerHTML = '<h2 class="shop-sec-title">' + esc(title) + '</h2>' +
      '<p class="shop-sec-sub">' + esc(L([
        'كل واحد بيسجل من لينكك بياخد ' + num(state.ref.newcomer) + ' عملة، وانت بتاخد ' + num(state.ref.sharer) + ' بعد أول نشاط ليه.',
        'Each friend who joins from your link starts with ' + state.ref.newcomer + ' coins, and you get ' + state.ref.sharer + ' once they actually use the site.'
      ])) + '</p>' +
      '<div class="shop-invite-box"><input id="shopRefLink" class="shop-ref-input" type="text" readonly value="' + esc(link) + '" dir="ltr">' +
        '<button type="button" class="shop-btn" id="shopRefCopy">' + esc(L(['انسخ', 'Copy'])) + '</button>' +
        '<a class="shop-btn is-ghost" id="shopRefWa" target="_blank" rel="noopener" href="https://wa.me/?text=' + encodeURIComponent(msg) + '">' +
          esc(L(['ابعتها واتساب', 'Share on WhatsApp'])) + '</a>' +
      '</div>' +
      '<ul class="shop-ref-stats">' +
        '<li><b>' + num(state.ref.invited) + '</b> ' + esc(L(['دعوة', 'invited'])) + '</li>' +
        '<li><b>' + num(state.ref.pending) + '</b> ' + esc(L(['مستنية نشاط', 'pending'])) + '</li>' +
        '<li><b>' + num(state.ref.earned) + '</b> ' + esc(L(['عملة كسبتها', 'coins earned'])) + '</li>' +
      '</ul>';
    var copy = el('shopRefCopy');
    if (copy) copy.addEventListener('click', function () {
      var input = el('shopRefLink');
      try { input.select(); input.setSelectionRange(0, 999); } catch (e) {}
      try {
        navigator.clipboard.writeText(link).then(function () { copy.textContent = L(['اتنسخ ✓', 'Copied ✓']); });
      } catch (e) {
        try { document.execCommand('copy'); copy.textContent = L(['اتنسخ ✓', 'Copied ✓']); } catch (e2) {}
      }
    });
  }

  function renderChars() {
    var host = el('shopChars');
    if (!host || !window.CECharacters) return;
    CECharacters.load().then(function (st) {
      st.coins = typeof st.coins === 'number' ? st.coins : state.coins;
      CECharacters.render(host, st);
    });
  }

  function reason(r) {
    var map = {
      placement: ['مكافأة اختبار المستوى', 'Level test bonus'],
      daily: ['تحدي اليوم', 'Daily challenge'],
      extra: ['تحدي زيادة', 'Extra challenge']
    };
    var k = String(r || '');
    if (map[k]) return L(map[k]);
    if (k.indexOf('shop-') === 0) {
      var id = k.slice(5);
      var found = ITEMS.filter(function (i) { return i.id === id; })[0];
      return found ? L(found.name) : L(['شراء', 'Purchase']);
    }
    return k || L(['عملات', 'Coins']);
  }

  /* ---------- actions ---------- */
  /* رسالة صريحة بدل السكوت: قبل كده أي فشل في الشراء كان بيعدي
     كأن مفيش حاجة حصلت، والمستخدم يفتكر إنه اشترى. */
  function say(text) {
    var n = el('shopNote');
    if (n) n.textContent = text;
  }

  function buy(id) {
    if (state.busy) return;
    if (!credential()) {
      say(L(['سجّل الدخول بجوجل الأول عشان تشتري.', 'Sign in with Google first to buy.']));
      return;
    }
    if (id === 'logo') { buyLogo(); return; }
    state.busy = true;
    call({ action: 'buy', item: id }).then(function (d) {
      state.busy = false;
      if (d && d.ok) {
        state.coins = d.coins;
        state.owned = d.owned || state.owned;
        if (d.banner) state.banner = d.banner;
        var local = readLocal();
        local.owned[id] = true;
        if (id.indexOf('theme-') === 0) local.themeActive = id;
        writeLocal(local);
        render(); load();
        return;
      }
      if (d && d.error === 'no_coins') {
        state.coins = d.coins;
        render();
        say(L(['رصيدك مش كافي. محتاج ' + num(d.price || 0) + ' ' + unit(d.price || 0) + '.',
               'Not enough coins. You need ' + num(d.price || 0) + '.']));
        return;
      }
      if (d && d.error === 'owned') {
        render();
        say(L(['انت شاريها خلاص.', 'You already own this.']));
        return;
      }
      render();
      say(L(['الشراء ما تمش. جرّب تاني مرة — ولو اتكرر، متدفعش تاني وكلّمني.',
             'The purchase did not go through. Try again once; if it repeats, do not retry and tell me.']));
    });
  }

  /* اللوجو محتاج صورة، فبيروح للسيرفر مع الصورة نفسها في نفس الطلب. */
  function buyLogo() {
    var input = el('shopLogoFile');
    var hint = el('shopLogoHint');
    var file = input && input.files && input.files[0];
    if (!file) { if (hint) hint.textContent = L(['اختار صورة الأول.', 'Choose an image first.']); return; }
    if (file.size > 2 * 1024 * 1024) { if (hint) hint.textContent = L(['الصورة كبيرة — خليها أقل من ٢ ميجا.', 'Too big — keep it under 2 MB.']); return; }
    if (hint) hint.textContent = L(['برفع الصورة…', 'Uploading…']);
    var reader = new FileReader();
    reader.onload = function () {
      var raw = String(reader.result || '');
      var data = raw.indexOf(',') > -1 ? raw.split(',')[1] : '';
      if (!data) { if (hint) hint.textContent = L(['مش قادر أقرا الصورة.', 'Could not read the image.']); return; }
      state.busy = true;
      call({ action: 'logoBuy', file: { data: data, mime: file.type || 'image/png', name: file.name || 'logo' } }).then(function (d) {
        state.busy = false;
        if (d && d.ok) {
          state.coins = typeof d.coins === 'number' ? d.coins : state.coins;
          state.logo = { owned: true, url: d.url || '' };
          try { if (window.CELogo && CELogo.refresh) CELogo.refresh(); } catch (e) {}
          render(); load();
          return;
        }
        if (d && d.error === 'no_coins') {
          state.coins = d.coins;
          render();
          if (hint) hint.textContent = L(['الرصيد مش كافي.', 'Not enough coins.']);
          return;
        }
        render();
        var now = el('shopLogoHint');
        if (now) now.textContent = L(['مش عارف أرفع الصورة دلوقتي. جرّب تاني.', 'Could not upload right now. Try again.']);
      });
    };
    reader.readAsDataURL(file);
  }

  function applyOwned(id) {
    var local = readLocal();
    if (!local.owned[id]) return;
    local.themeActive = (local.themeActive === id) ? '' : id;
    writeLocal(local);
    render();
  }

  function sendTime() {
    var input = el('shopWhen');
    if (!input || !input.value) return;
    call({ action: 'requestSession', when: input.value }).then(function (d) {
      if (d && d.ok) { state.owned = d.owned || state.owned; render(); }
    });
  }

  function load() {
    call({ action: 'shop' }).then(function (d) {
      if (d && d.ok) {
        state.coins = typeof d.coins === 'number' ? d.coins : state.coins;
        state.owned = d.owned || [];
        state.banner = d.banner || null;
        var local = readLocal();
        state.owned.forEach(function (o) { if (o && o.item) local.owned[o.item] = true; });
        writeLocal(local);
        render();
      }
    });
    call({ action: 'ledger', limit: 12 }).then(function (d) {
      if (d && d.ok) { state.entries = d.entries || []; render(); }
    });
    call({ action: 'logoState' }).then(function (d) {
      if (d && d.ok) { state.logo = { owned: !!d.owned, url: d.url || '' }; render(); }
    });
    call({ action: 'refInfo' }).then(function (d) {
      if (d && d.ok) {
        state.ref = {
          code: d.code,
          invited: d.invited || 0,
          earned: d.earned || 0,
          pending: d.pending || 0,
          newcomer: d.newcomer || 30,
          sharer: d.sharer || 50
        };
        render();
      }
    });
  }

  function boot() {
    /* اللغة بتتقرا من نفس مفتاح الموقع، وإلا الصفحة تفتح إنجليزي دايمًا */
    try {
      var saved = (typeof loadData === 'function') ? loadData('englishbot_lang', null) : null;
      if (saved && typeof I18N !== 'undefined' && I18N.set) I18N.set(saved);
    } catch (e) {}
    try { if (window.I18N && I18N.get) { document.documentElement.lang = I18N.get(); document.documentElement.dir = I18N.get() === 'ar' ? 'rtl' : 'ltr'; } } catch (e) {}
    el('shopLang').addEventListener('click', function () {
      try { I18N.set(I18N.get() === 'ar' ? 'en' : 'ar'); } catch (e) {}
      document.documentElement.lang = I18N.get();
      document.documentElement.dir = I18N.get() === 'ar' ? 'rtl' : 'ltr';
      render();
    });
    render();
    load();
    /* الجلسة بترجع متأخرة أحيانًا (GIS)، فبنعيد المحاولة بدل ما الصفحة
       تفضل على «سجّل الدخول» وهي مسجّلة فعلًا. */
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

/* ==========================================================================
   المساعد في الركن: الصفحة دي مش محمّلة vrm-hero.js، فلو حد فتح المتجر
   والمساعد متفعّل من قبل، الموديل ما بيتحمّلش والركن بيفضل فاضي. بنحمّله
   هنا بنفس الطريقة اللي زرار التفعيل بيستخدمها.
   ========================================================================== */
(function () {
  'use strict';
  var on = false;
  try { on = localStorage.getItem('ce.assistant') === '1'; } catch (e) { on = false; }
  if (!on || typeof window.CEVRMRefresh === 'function') return;
  function ready() {
    try { if (typeof window.CEVRMRefresh === 'function') window.CEVRMRefresh(); } catch (e) {}
  }
  try {
    if (!document.querySelector('script[type="importmap"]')) {
      var im = document.createElement('script');
      im.type = 'importmap';
      im.textContent = '{"imports":{' +
        '"three":"https://cdn.jsdelivr.net/npm/three@0.161.0/build/three.module.js",' +
        '"three/addons/":"https://cdn.jsdelivr.net/npm/three@0.161.0/examples/jsm/",' +
        '"@pixiv/three-vrm":"https://cdn.jsdelivr.net/npm/@pixiv/three-vrm@3.0.0/lib/three-vrm.module.js"' +
        '}}';
      document.head.appendChild(im);
    }
    var s = document.createElement('script');
    s.type = 'module';
    s.src = './vrm-hero.js?v=9.9.75';
    s.onload = function () { setTimeout(ready, 250); };
    document.head.appendChild(s);
  } catch (e) {}
})();
