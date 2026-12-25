/* ==========================================================================
   Consistency English — مقتنياتك
   صفحة واحدة: الشخصيات والأطقم مع بعض، اللي معاك بيتلبس واللي مش معاك
   بيتقفل وبينزل بسعره.

   المصدر: السيرفر (action: outfitList) بيرجّع الأسعار ومين معاه إيه،
   والصفحة دي بترسم بس. اللي بيتلبس بيتحفظ على الجهاز في ce.inventory.v1
   والشخصية نفسها بتتحفظ في إعدادات المساعد عن طريق CECharacters.
   ========================================================================== */
(function () {
  'use strict';

  var KEY = 'ce.inventory.v1';

  var state = {
    ready: false,
    coins: 0,
    prices: null,
    outfits: [],      /* [{id, char, kind, price, free, owned}] */
    ownedChars: [],
    charPrices: {},
    serverOk: false,
    busy: false
  };

  function el(id) { return document.getElementById(id); }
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

  /* ---------- data ---------- */
  function data() { return window.CEInventoryData || { characters: [], outfits: [] }; }

  function displayOf(id) {
    var list = data().outfits || [];
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return { id: id, name: { ar: id, en: id }, palette: ['#1B3B5A', '#5FD3A6', '#0B0A1A'] };
  }

  function worn() {
    var v = null;
    try { v = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { v = null; }
    if (!v || typeof v !== 'object') v = {};
    if (!v.outfit || typeof v.outfit !== 'object') v.outfit = {};
    return v;
  }
  function saveWorn(v) {
    try { localStorage.setItem(KEY, JSON.stringify(v)); } catch (e) {}
  }

  function activeChar() {
    try { if (window.CECharacters && CECharacters.current) return CECharacters.current(); } catch (e) {}
    return (data().characters[0] || {}).id || '';
  }

  function outfitFor(charId) {
    var w = worn();
    var id = w.outfit[charId] || '';
    if (!id) {
      var rows = state.outfits.filter(function (o) { return o.char === charId; });
      var free = rows.filter(function (o) { return o.free; })[0] || rows[0];
      return free ? free.id : '';
    }
    return id;
  }

  /* ---------- server ---------- */
  function load() {
    return call({ action: 'outfitList' }).then(function (d) {
      if (d && d.ok) {
        state.serverOk = true;
        state.coins = typeof d.coins === 'number' ? d.coins : 0;
        state.prices = d.prices || null;
        state.outfits = (d.outfits || []).map(function (o) {
          return { id: o.id, char: o.char, kind: o.kind, price: Math.round(Number(o.price) || 0), free: !!o.free, owned: !!o.owned };
        });
        state.charPrices = d.characters || {};
        state.ownedChars = d.ownedCharacters || [];
        return;
      }
      /* السيرفر لسه من غير الأطقم: بنرسم اللي نقدر عليه من charList
         بدل ما الصفحة تطلع فاضية. */
      return call({ action: 'charList' }).then(function (c) {
        state.serverOk = false;
        state.coins = c && typeof c.coins === 'number' ? c.coins : 0;
        state.ownedChars = (c && c.owned ? c.owned.slice(0) : []);
        if (state.ownedChars.indexOf('nour') === -1) state.ownedChars.unshift('nour');
        state.outfits = (data().outfits || []).map(function (o) {
          return { id: o.id, char: (o.id.indexOf('nour') === 0 ? 'nour' : ''), kind: '', price: 0, free: o.id === 'nour-default', owned: o.id === 'nour-default' };
        });
      });
    }).then(function () {
      state.ready = true;
      render();
    });
  }

  function buy(id) {
    if (state.busy) return;
    state.busy = true;
    render();
    call({ action: 'outfitBuy', id: id }).then(function (d) {
      state.busy = false;
      if (d && d.ok) {
        state.coins = typeof d.coins === 'number' ? d.coins : state.coins;
        state.outfits.forEach(function (o) { if (o.id === id) o.owned = true; });
        equip(id);
        return;
      }
      if (d && d.error === 'no_coins') state.coins = d.coins;
      render();
      var note = el('invNote');
      if (note) {
        note.textContent = (d && d.error === 'no_coins')
          ? L({ ar: 'الرصيد مش كافي.', en: 'Not enough coins.' })
          : L({ ar: 'مش عارف أتمم الشراء دلوقتي. جرّب تاني.', en: 'Could not complete the purchase. Try again.' });
      }
    });
  }

  function buyChar(id) {
    if (state.busy) return;
    state.busy = true;
    render();
    call({ action: 'charBuy', id: id }).then(function (d) {
      state.busy = false;
      if (d && d.ok) {
        state.coins = typeof d.coins === 'number' ? d.coins : state.coins;
        if (state.ownedChars.indexOf(id) === -1) state.ownedChars.push(id);
        if (window.CECharacters && CECharacters.setCurrent) CECharacters.setCurrent(id);
        render();
        return;
      }
      if (d && d.error === 'no_coins') state.coins = d.coins;
      render();
      var note = el('invNote');
      if (note) {
        note.textContent = (d && d.error === 'no_coins')
          ? L({ ar: 'الرصيد مش كافي.', en: 'Not enough coins.' })
          : L({ ar: 'مش عارف أتمم الشراء دلوقتي. جرّب تاني.', en: 'Could not complete the purchase. Try again.' });
      }
    });
  }

  function equip(id) {
    var o = null;
    state.outfits.forEach(function (x) { if (x.id === id) o = x; });
    if (!o || !o.owned) return;
    var w = worn();
    w.outfit[o.char] = id;
    saveWorn(w);
    /* لو الطقم لشخصية مش هي اللي لابسة، بنلبسها هي كمان */
    if (window.CECharacters && CECharacters.setCurrent && activeChar() !== o.char) {
      CECharacters.setCurrent(o.char);
    }
    render();
  }

  function wearChar(id) {
    if (state.ownedChars.indexOf(id) === -1) return;
    try { if (window.CECharacters && CECharacters.setCurrent) CECharacters.setCurrent(id); } catch (e) {}
    render();
  }

  /* ---------- render ---------- */
  function charCard(c) {
    var owned = state.ownedChars.indexOf(c.id) > -1;
    var active = activeChar() === c.id;
    var price = Math.round(Number(state.charPrices[c.id]) || 0);
    var can = state.serverOk && state.coins >= price && !state.busy;
    var btn;
    if (active) btn = '<button type="button" class="inv-btn is-ghost" disabled>' + esc(L({ ar: 'لابسها دلوقتي', en: 'Wearing' })) + '</button>';
    else if (owned) btn = '<button type="button" class="inv-btn" data-wear="' + esc(c.id) + '">' + esc(L({ ar: 'البسها', en: 'Wear' })) + '</button>';
    else if (!state.serverOk) btn = '<button type="button" class="inv-btn" disabled>' + esc(L({ ar: 'قريبًا', en: 'Soon' })) + '</button>';
    else btn = '<button type="button" class="inv-btn" data-buy-char="' + esc(c.id) + '"' + (can ? '' : ' disabled') + '>' +
      (can ? esc(L({ ar: 'اشتري', en: 'Buy' })) : esc(L({ ar: 'محتاج ' + num(price - state.coins) + ' كمان', en: num(price - state.coins) + ' more' }))) + '</button>';

    return '<article class="inv-card' + (active ? ' is-on' : '') + (owned ? '' : ' is-locked') + '">' +
      '<div class="inv-art"' + (c.art ? ' style="background-image:url(' + esc(c.art) + ')"' : '') + '>' +
        (c.art ? '' : '<span class="inv-initial">' + esc(L(c.name).slice(0, 1)) + '</span>') +
        (active ? '<span class="inv-badge">' + esc(L({ ar: 'مستخدمة', en: 'Active' })) + '</span>' : '') +
      '</div>' +
      '<h3 class="inv-name">' + esc(L(c.name)) + '</h3>' +
      '<p class="inv-desc">' + esc(L(c.desc || { ar: '', en: '' })) + '</p>' +
      '<div class="inv-foot"><span class="inv-price" dir="ltr">' +
        (owned ? esc(L({ ar: 'معاك', en: 'Owned' })) : (state.serverOk ? num(price) + ' <small>' + unit(price) + '</small>' : '—')) +
      '</span>' + btn + '</div>' +
    '</article>';
  }

  function outfitCard(o) {
    var d = displayOf(o.id);
    var wornId = outfitFor(o.char);
    var isOn = wornId === o.id;
    var p = d.palette || ['#1B3B5A', '#5FD3A6', '#0B0A1A'];
    var price = o.free
      ? esc(L({ ar: 'مع الشخصية', en: 'With the character' }))
      : (state.serverOk ? num(o.price) + ' <small>' + unit(o.price) + '</small>' : '—');

    var btn;
    if (!o.owned) {
      var can = state.serverOk && state.coins >= o.price;
      btn = '<button type="button" class="inv-btn" data-buy="' + esc(o.id) + '"' + (can && !state.busy ? '' : ' disabled') + '>' +
        (state.serverOk
          ? (can ? esc(L({ ar: 'اشتري', en: 'Buy' })) : esc(L({ ar: 'محتاج ' + num(o.price - state.coins) + ' كمان', en: num(o.price - state.coins) + ' more' })))
          : esc(L({ ar: 'قريبًا', en: 'Soon' }))) + '</button>';
    } else if (isOn) {
      btn = '<button type="button" class="inv-btn is-ghost" disabled>' + esc(L({ ar: 'متلبس', en: 'Worn' })) + '</button>';
    } else {
      btn = '<button type="button" class="inv-btn" data-equip="' + esc(o.id) + '">' + esc(L({ ar: 'البسه', en: 'Wear' })) + '</button>';
    }

    return '<article class="inv-card inv-outfit' + (isOn ? ' is-on' : '') + (o.owned ? '' : ' is-locked') + '">' +
      '<div class="inv-swatch" style="--p1:' + esc(p[0]) + ';--p2:' + esc(p[1]) + ';--p3:' + esc(p[2]) + '">' +
        '<span class="sw-head"></span><span class="sw-body"></span><span class="sw-legs"></span>' +
        (o.owned ? '' : '<span class="inv-lock" aria-hidden="true">🔒</span>') +
      '</div>' +
      '<h3 class="inv-name">' + esc(L(d.name)) + '</h3>' +
      '<div class="inv-foot"><span class="inv-price" dir="ltr">' + price + '</span>' + btn + '</div>' +
    '</article>';
  }

  function render() {
    if (!state.ready) return;
    var coinsBox = el('invCoins');
    if (coinsBox) coinsBox.textContent = num(state.coins);
    var unitBox = el('invUnit');
    if (unitBox) unitBox.textContent = unit(state.coins);
    var title = el('invTitle');
    if (title) title.textContent = L({ ar: 'مقتنياتك', en: 'Your inventory' });
    var t1 = el('invCharsTitle');
    if (t1) t1.textContent = L({ ar: 'الشخصيات', en: 'Characters' });
    var t2 = el('invOutfitsTitle');
    if (t2) t2.textContent = L({ ar: 'الأطقم', en: 'Outfits' });

    var note = el('invNote');
    if (note) {
      note.textContent = !credential()
        ? L({ ar: 'سجّل الدخول من الموقع عشان تشوف مقتنياتك وتشتري.', en: 'Sign in on the site to see your items and buy.' })
        : (state.serverOk ? '' : L({ ar: 'الأسعار والشراء بيتفعّلوا مع تحديث السيرفر.', en: 'Prices and buying switch on with the server update.' }));
    }

    var chars = el('invChars');
    if (chars) {
      chars.innerHTML = (data().characters || []).map(charCard).join('');
      chars.querySelectorAll('[data-wear]').forEach(function (b) {
        b.addEventListener('click', function () { wearChar(this.getAttribute('data-wear')); });
      });
      chars.querySelectorAll('[data-buy-char]').forEach(function (b) {
        b.addEventListener('click', function () { buyChar(this.getAttribute('data-buy-char')); });
      });
    }

    var outfits = el('invOutfits');
    if (outfits) {
      var rows = state.outfits.slice(0);
      var order = {};
      (data().outfits || []).forEach(function (o, i) { order[o.id] = i; });
      rows.sort(function (a, b) { return (order[a.id] == null ? 99 : order[a.id]) - (order[b.id] == null ? 99 : order[b.id]); });
      outfits.innerHTML = rows.map(outfitCard).join('');
      outfits.querySelectorAll('[data-equip]').forEach(function (b) {
        b.addEventListener('click', function () { equip(this.getAttribute('data-equip')); });
      });
      outfits.querySelectorAll('[data-buy]').forEach(function (b) {
        b.addEventListener('click', function () { buy(this.getAttribute('data-buy')); });
      });
    }
  }

  function boot() {
    try {
      var saved = (typeof loadData === 'function') ? loadData('englishbot_lang', null) : null;
      if (saved && typeof I18N !== 'undefined' && I18N.set) I18N.set(saved);
    } catch (e) {}
    try { if (window.I18N && I18N.get) { document.documentElement.lang = I18N.get(); document.documentElement.dir = I18N.get() === 'ar' ? 'rtl' : 'ltr'; } } catch (e) {}

    var langBtn = el('invLang');
    if (langBtn) {
      langBtn.textContent = en() ? 'ع' : 'EN';
      langBtn.addEventListener('click', function () {
        try { I18N.set(I18N.get() === 'ar' ? 'en' : 'ar'); } catch (e) {}
        document.documentElement.lang = I18N.get();
        document.documentElement.dir = I18N.get() === 'ar' ? 'rtl' : 'ltr';
        langBtn.textContent = en() ? 'ع' : 'EN';
        render();
      });
    }

    var back = el('invBack');
    if (back) back.textContent = L({ ar: '← الموقع', en: '← Back to the site' });

    render();
    load();
    /* الجلسة بترجع متأخرة أحيانًا، فبنعيد المحاولة زي صفحة المتجر */
    var tries = 0;
    var wait = setInterval(function () {
      tries++;
      if (credential()) { clearInterval(wait); load(); return; }
      if (tries > 40) clearInterval(wait);
    }, 250);
  }

  window.CEInventory = { render: render, load: load, state: state };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
