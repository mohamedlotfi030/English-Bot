/* ==========================================================================
   Consistency English — اسم المشتري على بانر الرئيسية
   اللي بيشتري "اسمك على البانر" من المتجر (٤٠ عملة) اسمه بيقعد على بانر
   الرئيسية يومين. السيرفر هو اللي بيقول البانر شغال ولا لأ (action: shop
   بيرجّع banner.until)، والصفحة دي بترسمه وبس. مفيش تخزين محلي للقرار:
   لو الميعاد عدّى، البانر بيختفي لوحده.
   ========================================================================== */
(function (global, document) {
  'use strict';

  var ID = 'nameBanner';
  var tries = 0;

  function cfg() { try { return String((global.EB_CONFIG || {}).adminApiUrl || ''); } catch (e) { return ''; } }
  function cred() { try { return String((global.Auth && Auth.credential && Auth.credential()) || ''); } catch (e) { return ''; } }
  function who() { try { return (global.Auth && Auth.current && Auth.current()) || null; } catch (e) { return null; } }
  function ar() {
    try { if (global.I18N && I18N.get) return I18N.get() !== 'en'; } catch (e) {}
    return (document.documentElement.lang || '').indexOf('ar') === 0;
  }
  function esc(v) {
    return String(v == null ? '' : v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function drop() { var n = document.getElementById(ID); if (n && n.parentNode) n.parentNode.removeChild(n); }

  function when(iso) {
    var d = new Date(iso);
    if (isNaN(d.getTime())) return '';
    try {
      return d.toLocaleDateString(ar() ? 'ar-EG' : 'en-GB', { day: 'numeric', month: 'long' });
    } catch (e) { return d.toISOString().slice(0, 10); }
  }

  function paint(info) {
    var user = who();
    /* الاسم اللي جاي من السيرفر هو اللي صاحبه كتبه وقت الشراء. لو مفيش،
       بنستخدم اسم الحساب المسجّل. الإيميل عمره ما بيظهر. */
    var name = String((info && info.name) || '').trim() ||
      String((user && user.name) || '').trim();
    if (!name) return;
    var main = document.querySelector('.main');
    if (!main) return;
    drop();

    var box = document.createElement('div');
    box.id = ID;
    box.setAttribute('role', 'note');
    box.dir = ar() ? 'rtl' : 'ltr';
    box.style.cssText = [
      'display:flex', 'align-items:center', 'justify-content:center', 'gap:8px',
      'margin:0 0 14px', 'padding:10px 14px', 'border-radius:14px',
      'background:linear-gradient(90deg,#1b2b45,#22385c)',
      'border:1px solid rgba(232,195,106,.45)',
      'color:#f4efe6', 'font-size:14px', 'line-height:1.5', 'text-align:center',
      'box-shadow:0 6px 18px rgba(0,0,0,.18)'
    ].join(';');
    box.innerHTML =
      '<span aria-hidden="true" style="color:#e8c36a;font-size:16px">\u2605</span>' +
      '<span>' + (ar() ? 'على بانر الرئيسية: ' : 'On the home banner: ') +
      '<strong style="color:#e8c36a">' + esc(name) + '</strong>' +
      (ar() ? ' — لحد ' : ' — until ') + esc(when(info.until)) + '</span>';

    main.insertBefore(box, main.firstChild);
  }

  function call(payload) {
    return fetch(cfg(), {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload)
    }).then(function (r) { return r.json(); }).catch(function () { return null; });
  }

  function alive(b) {
    return !!(b && b.until && new Date(b.until).getTime() > Date.now());
  }

  /* البانر بقى للزوار: بنسأل endpoint عام الأول (من غير توكن)، ولو رجع
     فاضي بنجرب حساب المسجّل — عشان صاحب البانر يشوفه برضه قبل ما ينشر
     الـendpoint الجديد. */
  function load() {
    if (!cfg()) return;
    call({ action: 'bannerBoard' }).then(function (d) {
      if (d && d.ok && alive(d.banner)) { paint(d.banner); return; }
      var token = cred();
      if (!token) { drop(); return; }
      return call({ action: 'shop', credential: token }).then(function (s) {
        if (s && s.ok && alive(s.banner)) {
          s.banner.name = s.banner.name || '';
          paint(s.banner);
          return;
        }
        drop();
      });
    });
  }

  /* الجلسة بتستعيد نفسها بعد التحميل بشوية، فبنستنى التوكن بدل ما نستسلم. */
  function boot() {
    if (!cfg()) return;
    load();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else setTimeout(boot, 200);

  /* تغيير اللغة بيعيد رسم البانر بالنص الصح */
  document.addEventListener('click', function (e) {
    var t = e.target;
    while (t && t !== document) {
      if (t.id === 'langBtn' || t.id === 'shopLang') { setTimeout(load, 300); return; }
      t = t.parentNode;
    }
  });
})(window, document);
