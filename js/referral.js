/* ==========================================================================
   Consistency English — referral links
   كل حساب ليه كود ثابت، واللينك بيشيله: ?ref=CODE
   الكود بيتحفظ على الجهاز أول ما حد يفتح اللينك، وبيتربط بالحساب بعد
   تسجيل الدخول. الجديد بياخد 30 عملة، وصاحبه بياخد 50 بعد أول نشاط حقيقي.
   ========================================================================== */
(function () {
  'use strict';

  var KEY = 'ce.ref.v1';
  var TTL = 30 * 24 * 60 * 60 * 1000;

  function apiUrl() { try { return String((window.EB_CONFIG || {}).adminApiUrl || ''); } catch (e) { return ''; } }
  function credential() { try { return (window.Auth && Auth.credential && Auth.credential()) || ''; } catch (e) { return ''; } }
  function en() { try { return I18N.get() !== 'ar'; } catch (e) { return true; } }
  function L(a, b) { return en() ? b : a; }

  function call(payload) {
    var url = apiUrl(), cred = credential();
    if (!url || !cred) return Promise.resolve(null);
    payload.credential = cred;
    return fetch(url, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(payload) })
      .then(function (r) { return r.json(); })
      .catch(function () { return null; });
  }

  function read() {
    try {
      var v = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (!v || !v.code) return '';
      if (Date.now() - (Number(v.at) || 0) > TTL) return '';
      return String(v.code);
    } catch (e) { return ''; }
  }

  function save(code) {
    if (!code) return;
    var clean = String(code).trim().toUpperCase().replace(/[^0-9A-Z]/g, '').slice(0, 12);
    if (!clean) return;
    try { localStorage.setItem(KEY, JSON.stringify({ code: clean, at: Date.now() })); } catch (e) {}
  }

  /* ?ref=CODE على أي صفحة */
  function capture() {
    try {
      var m = /[?&]ref=([0-9A-Za-z]{4,12})/.exec(location.search || '');
      if (m) save(m[1]);
    } catch (e) {}
  }

  function attach() {
    var code = read();
    if (!code || !credential()) return Promise.resolve(null);
    return call({ action: 'refJoin', code: code });
  }

  /* بعد أي نشاط حقيقي: السيرفر هو اللي بيتأكد إن فيه نشاط، ومش بيدفع مرتين. */
  function activity() {
    if (!credential()) return Promise.resolve(null);
    var stamp = '';
    try { stamp = sessionStorage.getItem('ce.ref.credit') || ''; } catch (e) { stamp = ''; }
    if (stamp) return Promise.resolve(null);
    try { sessionStorage.setItem('ce.ref.credit', '1'); } catch (e) {}
    return call({ action: 'refCredit' });
  }

  function info() { return call({ action: 'refInfo' }); }

  function link(code) {
    var base = location.origin + location.pathname.replace(/[^/]*$/, '');
    return base + '?ref=' + encodeURIComponent(code || '');
  }

  window.CERef = { capture: capture, attach: attach, activity: activity, info: info, link: link, code: read, call: call };

  capture();

  document.addEventListener('eb:auth', function (e) {
    if (e && e.detail && e.detail.signedIn) {
      attach().then(function () { activity(); });
    }
  });

  /* الشبكة بترجع متأخرة أحيانًا، فبنحاول مرتين بدل ما نستنى حدث مش مضمون */
  setTimeout(function () { attach().then(function () { activity(); }); }, 1600);
  setTimeout(function () { attach().then(function () { activity(); }); }, 4200);
})();
