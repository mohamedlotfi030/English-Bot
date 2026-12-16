/* ==========================================================
   English-Bot
   app.js
   Starts the application. One start point only: the page boots
   once, after the HTML is ready.
========================================================== */

"use strict";

const App = (() => {

    let started = false;

    function checkBrowser() {

        if (typeof fetch === "undefined") {

            showToast("This browser is too old for \u2068Consistency English\u2069.", "error");

            return false;

        }

        if (!("localStorage" in window)) {

            showToast(I18N.t("app.private"), "warning");

        }

        if (!Speech.supportsSpeech()) {

            showToast(I18N.t("common.no_speech"), "warning");

        }

        return true;

    }

    function watchNetwork() {

        window.addEventListener("online", () => {

            showToast(I18N.t("common.online"));

        });

        window.addEventListener("offline", () => {

            showToast(I18N.t("common.offline"), "warning");

        });

    }

    function start() {

        if (started) return;

        started = true;

        if (!checkBrowser()) return;

        watchNetwork();

        try {

            UI.init();

        }

        catch (error) {

            console.error("Start error:", error);

            if (typeof window.__bootFailed === "function") {

                window.__bootFailed();

                return;
            }

            const content = document.getElementById("content");

            if (content) {

                content.innerHTML = `

                    <section class="card">

                        <h2>The app could not start / لم يعمل التطبيق</h2>

                        <p>Reload the page. If it keeps happening, check that all files were uploaded.</p>

                        <p dir="rtl" lang="ar">أعد تحميل الصفحة. إن تكرر الأمر، تحقّق من أن كل الملفات مرفوعة.</p>

                    </section>

                `;

            }

        }

    }

    return { start };

})();

document.addEventListener("DOMContentLoaded", () => App.start());

/* ==========================================================
   End of app.js
========================================================== */
