/* ==========================================================================
   Consistency English — بانر تعريفي مرة واحدة
   بيعرّف بالمساعد ويقول للناس تفعّلها بنفسها من الإعدادات.
   مفيش تفعيل تلقائي: البانر بيفتح الإعدادات وبس، والقرار للزائر.
   الاستخدام: حط <div data-ce-banner></div> في المكان اللي تحبه.
   ========================================================================== */
(function (global, document) {
  'use strict';

  var FLAG = 'ce.companion.banner';

  function flag() {
    try { return global.localStorage.getItem(FLAG); } catch (e) { return null; }
  }
  function setFlag(v) {
    try { global.localStorage.setItem(FLAG, v); } catch (e) {}
  }

  function mount() {
    var host = document.querySelector('[data-ce-banner]');
    if (!host) return;
    if (flag()) return;

    host.innerHTML =
      '<div class="ce-banner" role="note">' +
        '<div class="ce-banner-text">' +
          '<strong>في مساعد صغيرة في الموقع</strong>' +
          '<span>بتطل من ركن الشاشة، بتقولك تعمل إيه دلوقتي، وبتشجعك على تحدي اليوم. ' +
          'مش شغالة غير لما تفتحها بنفسك من الإعدادات — عشان الصفحة تفضل خفيفة. ' +
          'وتفعيلها محتاج تسجيل دخول بجوجل.</span>' +
        '</div>' +
        '<a class="ce-banner-btn" href="#settings" id="ce-banner-go">فعّلها من الإعدادات</a>' +
        '<button type="button" class="ce-banner-x" id="ce-banner-x" aria-label="إغلاق">×</button>' +
      '</div>';

    var go = host.querySelector('#ce-banner-go');
    var x = host.querySelector('#ce-banner-x');

    go.addEventListener('click', function (e) {
      e.preventDefault();
      setFlag('done');
      var card = document.getElementById('ce-settings');
      if (card && card.scrollIntoView) {
        card.scrollIntoView({ behavior: 'smooth', block: 'center' });
        var t = card.querySelector('#ce-enabled');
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
