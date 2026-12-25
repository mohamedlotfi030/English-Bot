/* ==========================================================================
   Consistency English — الشعار الخاص
   اللي بيشتري «لوجو خاص» بيتغيّر شعار الموقع في الهيدر بشعاره هو:
   لكل الزوار أول ٣ أيام، وبعد كده على حسابه هو بس.
   ========================================================================== */
(function () {
  'use strict';

  var CACHE = 'ce.logo.v1';
  var TTL = 10 * 60 * 1000;

  function apiUrl() { try { return String((window.EB_CONFIG || {}).adminApiUrl || ''); } catch (e) { return ''; } }
  function credential() { try { return (window.Auth && Auth.credential && Auth.credential()) || ''; } catch (e) { return ''; } }

  function cached() {
    try {
      var v = JSON.parse(sessionStorage.getItem(CACHE) || 'null');
      if (!v || (Date.now() - (Number(v.at) || 0)) > TTL) return null;
      return String(v.url || '');
    } catch (e) { return null; }
  }
  function store(url) {
    try { sessionStorage.setItem(CACHE, JSON.stringify({ url: String(url || ''), at: Date.now() })); } catch (e) {}
  }

  function apply(url) {
    if (!url) return false;
    var marks = document.querySelectorAll('#homeLogo .logo-mark');
    if (!marks.length) return false;
    Array.prototype.forEach.call(marks, function (img) {
      img.setAttribute('src', url);
      img.removeAttribute('srcset');
      img.style.objectFit = 'contain';
      img.style.borderRadius = '8px';
      img.setAttribute('data-custom-logo', '1');
    });
    var link = document.getElementById('homeLogo');
    if (link) link.setAttribute('data-custom-logo', '1');
    return true;
  }

  function publicLogo() {
    var url = apiUrl();
    if (!url) return Promise.resolve('');
    return fetch(url + '?action=logo&t=' + Date.now())
      .then(function (r) { return r.json(); })
      .then(function (d) { return (d && d.ok && d.url) || ''; })
      .catch(function () { return ''; });
  }

  function mine() {
    var url = apiUrl(), cred = credential();
    if (!url || !cred) return Promise.resolve('');
    return fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ action: 'logoState', credential: cred })
    })
      .then(function (r) { return r.json(); })
      .then(function (d) { return (d && d.ok && d.url) || ''; })
      .catch(function () { return ''; });
  }

  function boot() {
    var hit = cached();
    if (hit !== null) { apply(hit); return; }
    mine().then(function (u) { return u || publicLogo(); }).then(function (u) {
      store(u);
      apply(u);
    });
  }

  window.CELogo = {
    apply: apply,
    refresh: function () { store(''); boot(); }
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
