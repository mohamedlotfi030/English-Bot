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

            showToast("This browser is too old for \u2068إنجليزي صح\u2069.", "error");

            return false;

        }

        if (!("localStorage" in window)) {

            showToast("Private mode: favorites and history cannot be saved.", "warning");

        }

        if (!Speech.supportsSpeech()) {

            showToast("This browser cannot read text aloud.", "warning");

        }

        return true;

    }

    function watchNetwork() {

        window.addEventListener("online", () => {

            showToast("You are back online.");

        });

        window.addEventListener("offline", () => {

            showToast("You are offline: basic checks only.", "warning");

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

            const content = document.getElementById("content");

            if (content) {

                content.innerHTML = `

                    <section class="card">

                        <h2>The app could not start</h2>

                        <p>Reload the page. If it keeps happening, check that all files were uploaded.</p>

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
