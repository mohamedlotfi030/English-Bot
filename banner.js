/* ==========================================================================
   Consistency English — بانر تعريفي مرة واحدة
   بيظهر في الصفحة الرئيسية لو المستخدم لسه مختارش حاجة عن المساعد،
   وبيختفي نهائي بعد ما يتفعّل أو يتقفل أو يتقفل بالضغط على ×.
   الاستخدام: حط <div data-ce-banner></div> في المكان اللي تحبه.
   ========================================================================== */
(function (global, document) {
  'use strict';

  var FLAG = 'ce.companion.banner';
  var SETTINGS = 'ce.companion';

  function flag() {
    try { return global.localStorage.getItem(FLAG); } catch (e) { return null; }
  }
  function setFlag(v) {
    try { global.localStorage.setItem(FLAG, v); } catch (e) {}
  }
  function hasExplicitChoice() {
    try { return !!global.localStorage.getItem(SETTINGS); } catch (e) { return false; }
  }
  function enabledNow() {
    return !!(global.CECompanion && global.CECompanion.getSettings && global.CECompanion.getSettings().enabled);
  }

  function mount() {
    var host = document.querySelector('[data-ce-banner]');
    if (!host) return;
    if (flag()) return;

    // المساعد متظبط ومفعّل خلاص؟ مفيش داعي للبانر
    if (hasExplicitChoice() && enabledNow()) { setFlag('done'); return; }

    host.innerHTML =
      '<div class="ce-banner" role="note">' +
        '<div class="ce-banner-text">' +
          '<strong>عندك مساعد شخصي في الموقع</strong>' +
          '<span>بيظهر في التحدي اليومي واختبار المستوى والمصحح، وتقدر تشغّله أو تقفله من الإعدادات.</span>' +
        '</div>' +
        '<a class="ce-banner-btn" href="#" id="ce-banner-go">الإعدادات</a>' +
        '<button type="button" class="ce-banner-x" id="ce-banner-x" aria-label="إغلاق">×</button>' +
      '</div>';

    var go = host.querySelector('#ce-banner-go');
    var x = host.querySelector('#ce-banner-x');

    go.addEventListener('click', function (e) {
      e.preventDefault();
      setFlag('done');
      if (global.CECompanion && global.CECompanion.setSettings && !hasExplicitChoice()) {
        global.CECompanion.setSettings({ enabled: true });
      }
      var card = document.getElementById('ce-settings');
      if (card && card.scrollIntoView) {
        card.scrollIntoView({ behavior: 'smooth', block: 'center' });
        var t = card.querySelector('input');
        if (t && t.focus) setTimeout(function () { t.focus(); }, 450);
      } else if (host.getAttribute('data-ce-settings-url')) {
        global.location.href = host.getAttribute('data-ce-settings-url');
      }
      hide(host);
    });

    x.addEventListener('click', function () {
      setFlag('done');
      hide(host);
    });
  }

  function hide(host) {
    var b = host.querySelector('.ce-banner');
    if (b) b.setAttribute('data-hide', '1');
    setTimeout(function () { host.innerHTML = ''; }, 320);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount);
  } else {
    setTimeout(mount, 60);
  }
})(window, document);
