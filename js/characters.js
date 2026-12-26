/* ==========================================================================
   Consistency English — الشخصيات
   قايمة واحدة هي مصدر كل حاجة: الاسم، السعر، الصوت، الصورة.
   شخصية جديدة = إدخال هنا + صورة + سطر سعر على السيرفر، من غير أي كود جديد.
   نور مجانية وافتراضية، والباقي بيتشترى بالعملات ويفضل على الحساب.
   ========================================================================== */
(function () {
  'use strict';

  var LIST = [
    {
      id: 'nour',
      free: true,
      price: 0,
      name: { ar: 'نور', en: 'Nour' },
      desc: {
        ar: 'الأنيسة الافتراضية: بتشجعك، بتفتح التحدي، وبتفرح معاك لما تنجح.',
        en: 'The default companion: she cheers you on, opens the challenge, and celebrates with you.'
      },
      voice: 'nour',
      art: '',
      accent: '#5FD3A6'
    },
    {
      id: 'omar',
      free: false,
      price: 350,
      name: { ar: 'عمر', en: 'Omar' },
      desc: {
        ar: 'ولد هادي، بيشرح بهدوء وبيشجّعك تكمل.',
        en: 'A calm one who explains quietly and keeps you going.'
      },
      voice: '',
      art: '',
      accent: '#7FB2F0'
    },
    {
      id: 'yara',
      free: false,
      price: 350,
      name: { ar: 'يارا', en: 'Yara' },
      desc: {
        ar: 'سريعة ومرحة، بتصحّحلك بأسلوب خفيف.',
        en: 'Quick and cheerful, corrects you with a light touch.'
      },
      voice: '',
      art: '',
      accent: '#F08FB2'
    }
  ];

  var KEY = 'ce.characters.v1';
  var SETTINGS = 'ce.companion.settings.v1';

  function apiUrl() { try { return String((window.EB_CONFIG || {}).adminApiUrl || ''); } catch (e) { return ''; } }
  function credential() { try { return (window.Auth && Auth.credential && Auth.credential()) || ''; } catch (e) { return ''; } }
  function en() { try { return I18N.get() !== 'ar'; } catch (e) { return true; } }
  function L(pair) { return en() ? pair.en : pair.ar; }
  function esc(v) {
    return String(v == null ? '' : v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function num(n) {
    n = Math.round(Number(n) || 0);
    if (en()) return String(n);
    return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; });
  }
  function unit(n) {
    n = Math.abs(Math.round(Number(n) || 0));
    if (en()) return n === 1 ? 'coin' : 'coins';
    if (n === 1) return 'عملة';
    if (n <= 10) return 'عملات';
    return 'عملة';
  }

  function call(payload) {
    var url = apiUrl(), cred = credential();
    if (!url || !cred) return Promise.resolve(null);
    payload.credential = cred;
    return fetch(url, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(payload) })
      .then(function (r) { return r.json(); })
      .catch(function () { return null; });
  }

  function byId(id) {
    var key = String(id || '').toLowerCase();
    for (var i = 0; i < LIST.length; i++) if (LIST[i].id === key) return LIST[i];
    return LIST[0];
  }

  function ownedLocal() {
    try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { return {}; }
  }
  function markOwned(id) {
    var map = ownedLocal();
    map[String(id)] = true;
    try { localStorage.setItem(KEY, JSON.stringify(map)); } catch (e) {}
  }

  function current() {
    try {
      var s = JSON.parse(localStorage.getItem(SETTINGS) || '{}');
      var id = s && s.character ? String(s.character).toLowerCase() : '';
      if (id && byId(id).id === id) return id;
    } catch (e) {}
    return LIST[0].id;
  }

  /* التفعيل حاجة والشراء حاجة تانية. التفعيل بيكتب مفتاح واحد، واللودر
     مش بيحمّل أي موديل غيره. الريلود بيضمن إن الموديل القديم بيتقفل
     ويتحرر سياقه بدل ما يفضل شغال في الخلفية. */
  var ACTIVE = 'ce.assistant';

  function activeId() {
    try { return localStorage.getItem(ACTIVE) === '1' ? (localStorage.getItem(ACTIVE + '.id') || '') : ''; } catch (e) { return ''; }
  }

  function activate(id) {
    var target = byId(id);
    try {
      localStorage.setItem(ACTIVE, '1');
      localStorage.setItem(ACTIVE + '.id', target.id);
    } catch (e) {}
    setCurrent(id);
    try { location.reload(); } catch (e) {}
    return target.id;
  }

  function deactivate() {
    try { localStorage.setItem(ACTIVE, '0'); localStorage.removeItem(ACTIVE + '.id'); } catch (e) {}
    try { location.reload(); } catch (e) {}
    return '';
  }

  function setCurrent(id) {
    var target = byId(id);
    try {
      var s = JSON.parse(localStorage.getItem(SETTINGS) || '{}') || {};
      s.character = target.id;
      localStorage.setItem(SETTINGS, JSON.stringify(s));
    } catch (e) {}
    try { if (window.CECompanion && CECompanion.setSettings) CECompanion.setSettings({ character: target.id }); } catch (e) {}
    return target.id;
  }

  /* مين معاه إيه: نور مجانية دايمًا، والباقي من السيرفر */
  function load() {
    return call({ action: 'charList' }).then(function (d) {
      var owned = [LIST[0].id];
      if (d && d.ok) {
        (d.owned || []).forEach(function (id) { if (id) { owned.push(String(id)); markOwned(id); } });
      }
      Object.keys(ownedLocal()).forEach(function (id) {
        if (ownedLocal()[id] && owned.indexOf(id) === -1) owned.push(id);
      });
      /* السعر من السيرفر مش من الصفحة: الاتنين ما يقدروش يختلفوا. */
      if (d && d.prices) {
        LIST.forEach(function (c) { if (typeof d.prices[c.id] === 'number') c.price = d.prices[c.id]; });
      }
      return { owned: owned, coins: d && typeof d.coins === 'number' ? d.coins : null, ok: Boolean(d && d.ok) };
    });
  }

  function buy(id) {
    return call({ action: 'charBuy', id: byId(id).id }).then(function (d) {
      if (d && d.ok) markOwned(id);
      return d;
    });
  }

  function greetingName() {
    try {
      var w = (window.Auth && Auth.current) ? Auth.current() : null;
      if (w && w.name) {
        var first = String(w.name).trim().split(/\s+/)[0];
        if (first) return first;
      }
    } catch (e) {}
    return '';
  }

  /* قسم المتجر */
  function render(host, state) {
    if (!host) return;
    var signedIn = Boolean(credential());
    var owned = (state && state.owned) || [LIST[0].id];
    var active = activeId();
    var coins = state && typeof state.coins === 'number' ? state.coins : null;

    host.innerHTML = '<h2 class="shop-sec-title">' + esc(L({ ar: 'الشخصيات', en: 'Characters' })) + '</h2>' +
      '<p class="shop-sec-sub">' + esc(L({
        ar: 'اختار اللي تظهرلك في الموقع. اللي بتشتريه بيفضل على حسابك.',
        en: 'Pick who appears on the site. Anything you buy stays on your account.'
      })) + '</p>' +
      '<div class="shop-chars">' + LIST.map(function (c) {
        var mine = owned.indexOf(c.id) > -1;
        var isActive = c.id === active;
        var can = signedIn && (mine || coins === null || coins >= c.price);
        var btn;
        if (isActive) btn = '<button type="button" class="shop-btn is-ghost" data-char-off="1">' + esc(L({ ar: 'اقفلها', en: 'Turn off' })) + '</button>';
        else if (mine) btn = '<button type="button" class="shop-btn" data-char-on="' + esc(c.id) + '">' + esc(L({ ar: 'شغّلها', en: 'Activate' })) + '</button>';
        else if (!signedIn) btn = '<button type="button" class="shop-btn" disabled>' + esc(L({ ar: 'سجّل الدخول', en: 'Sign in' })) + '</button>';
        else btn = '<button type="button" class="shop-btn" data-char-buy="' + esc(c.id) + '"' + (can ? '' : ' disabled') + '>' +
          (can ? esc(L({ ar: 'اشتري', en: 'Buy' })) : esc(L({ ar: 'محتاج ' + num(c.price - (coins || 0)) + ' كمان', en: num(c.price - (coins || 0)) + ' more' }))) + '</button>';

        return '<article class="shop-card shop-char' + (isActive ? ' is-owned' : '') + '" data-id="' + esc(c.id) + '">' +
          '<div class="shop-char-art"' + (c.art ? ' style="background-image:url(' + esc(c.art) + ')"' : '') + '>' +
            (c.art ? '' : '<span class="shop-char-initial">' + esc(L(c.name).slice(0, 1)) + '</span>') +
          '</div>' +
          '<h3 class="shop-card-title">' + esc(L(c.name)) + (isActive ? '<span class="shop-owned">' + esc(L({ ar: 'مستخدمة', en: 'Active' })) + '</span>' : '') + '</h3>' +
          '<p class="shop-card-desc">' + esc(L(c.desc)) + '</p>' +
          '<div class="shop-card-foot"><span class="shop-price" dir="ltr">' +
            (c.free || c.price === 0 ? esc(L({ ar: 'مجانًا', en: 'Free' })) : num(c.price) + ' <small>' + unit(c.price) + '</small>') +
          '</span>' + btn + '</div>' +
        '</article>';
      }).join('') + '</div>';

    /* التفعيل خطوة لوحدها، وواحدة بس في المرة. */
    host.querySelectorAll('[data-char-on]').forEach(function (b) {
      b.addEventListener('click', function () { activate(this.getAttribute('data-char-on')); });
    });
    host.querySelectorAll('[data-char-off]').forEach(function (b) {
      b.addEventListener('click', function () { deactivate(); });
    });
    host.querySelectorAll('[data-char-buy]').forEach(function (b) {
      b.addEventListener('click', function () {
        var id = this.getAttribute('data-char-buy');
        this.disabled = true;
        buy(id).then(function (d) {
          /* الشراء بيدي ملكية بس، مش بيشغّل حاجة */
          if (d && d.ok) { load().then(function (s) { render(host, s); }); }
          else { render(host, state); }
        });
      });
    });
  }

  window.CECharacters = {
    list: function () { return LIST.slice(); },
    byId: byId,
    current: current,
    setCurrent: setCurrent,
    activeId: activeId,
    activate: activate,
    deactivate: deactivate,
    load: load,
    buy: buy,
    render: render,
    greetingName: greetingName,
    name: function (id) { return L(byId(id).name); }
  };
})();
