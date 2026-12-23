/* ==========================================================
   English-Bot
   placement-focus.js

   Exam focus mode for the level test.

   Once a paper starts:
     - the page asks for full screen, where the browser allows it
     - the shell (sidebar, header, footer) steps out of the way,
       and moving to another page of the app is held back, so
       nothing on the screen invites the learner to wander off
     - leaving the page is noticed, and the learner is told once,
       in plain words, that the test is for their own level
     - a second real absence cancels the attempt: no result is
       saved, and the learner is told to start again

   The line between "a glance" and "leaving the test":

     - Under GRACE_MS the switch is ignored. That covers a
       notification banner sliding in, a call popping up, an
       accidental swipe of the app switcher.
     - From GRACE_MS up it is one real absence. The first one is a
       warning and the paper carries on exactly where it was.
     - The second real absence cancels the attempt.

   The section clock never pauses, so time spent away is time
   lost, and the warning says so.

   iOS Safari on a phone has no element full screen; the mode then
   runs without it (the shell still steps out of the way) and says
   so once, instead of failing.
========================================================== */

"use strict";

const PlacementFocus = (() => {

    /* A glance, not a departure. */
    const GRACE_MS = 3000;

    /* How many real absences the paper survives. */
    const STRIKES_TO_CANCEL = 2;

    let active = false;
    let cancelled = false;
    let strikes = 0;
    let leaveStartedAt = 0;
    let warningOpen = false;
    let wantedFullscreen = false;
    let leavingOnPurpose = false;
    let cancelHandler = null;
    let overlay = null;
    let strip = null;
    let lastFocus = null;

    function t(key, vars) {

        return typeof I18N !== "undefined" ? I18N.t(key, vars) : key;
    }

    function rtl() {

        return typeof I18N !== "undefined" ? I18N.isRtl() : true;
    }

    /* ======================================================
       Full screen
    ====================================================== */

    function fullscreenElement() {

        return document.fullscreenElement || document.webkitFullscreenElement || null;
    }

    function supportsFullscreen() {

        const el = document.documentElement;

        return !!(el.requestFullscreen || el.webkitRequestFullscreen);
    }

    /* Must be called inside a user gesture (the start button, or the
       button on the warning card). A refusal is not an error: the
       test simply runs without it. */
    function enterFullscreen() {

        if (!supportsFullscreen() || fullscreenElement()) return;

        wantedFullscreen = true;

        try {

            const el = document.documentElement;

            const result = el.requestFullscreen

                ? el.requestFullscreen({ navigationUI: "hide" })

                : el.webkitRequestFullscreen();

            if (result && result.catch) {

                result.catch(() => { wantedFullscreen = false; });
            }

        }

        catch (error) {

            wantedFullscreen = false;
        }
    }

    function leaveFullscreen() {

        if (!fullscreenElement()) return;

        leavingOnPurpose = true;

        try {

            const result = document.exitFullscreen

                ? document.exitFullscreen()

                : document.webkitExitFullscreen();

            if (result && result.catch) result.catch(() => { leavingOnPurpose = false; });

        }

        catch (error) {

            leavingOnPurpose = false;
        }

        // The flag clears itself even when the browser fires no event.
        setTimeout(() => { leavingOnPurpose = false; }, 1200);
    }

    /* ======================================================
       The strip above the paper
    ====================================================== */

    function paintStrip() {

        removeStrip();

        const area = document.getElementById("placementArea");

        if (!active || !area || !area.parentNode) return;

        strip = document.createElement("div");

        strip.className = "p2f-strip";

        strip.setAttribute("role", "status");

        const icon = document.createElement("i");

        icon.className = "fa-solid fa-lock";

        icon.setAttribute("aria-hidden", "true");

        const label = document.createElement("span");

        label.innerHTML = "<strong>" + t("p2f.strip") + "</strong>";

        strip.appendChild(icon);

        strip.appendChild(label);

        // A browser without element full screen still gets the mode,
        // and is told so once, here, instead of at a surprise moment.
        if (!supportsFullscreen()) {

            const note = document.createElement("span");

            note.className = "p2f-strip-note";

            note.textContent = t("p2f.strip.nofs");

            strip.appendChild(note);
        }

        area.parentNode.insertBefore(strip, area);
    }

    function removeStrip() {

        if (strip && strip.parentNode) strip.parentNode.removeChild(strip);

        strip = null;
    }

    /* ======================================================
       The warning card
    ====================================================== */

    function sectionClock() {

        if (typeof Placement === "undefined" || typeof Placement.clock !== "function") return "";

        return Placement.clock() || "";
    }

    function showWarning() {

        removeOverlay();

        warningOpen = true;

        lastFocus = document.activeElement;

        const dir = rtl() ? "rtl" : "ltr";

        const lang = rtl() ? "ar" : "en";

        const clock = sectionClock();

        overlay = document.createElement("div");

        overlay.className = "p2f-overlay";

        overlay.setAttribute("role", "alertdialog");

        overlay.setAttribute("aria-modal", "true");

        overlay.setAttribute("aria-labelledby", "p2fTitle");

        overlay.setAttribute("aria-describedby", "p2fBody");

        overlay.setAttribute("dir", dir);

        overlay.setAttribute("lang", lang);

        overlay.innerHTML = `
            <div class="p2f-card">
                <div class="p2f-icon" aria-hidden="true"><i class="fa-solid fa-triangle-exclamation"></i></div>
                <h3 class="p2f-title" id="p2fTitle">${t("p2f.warn.title")}</h3>
                <p class="p2f-body" id="p2fBody">${t("p2f.warn.body")}</p>
                <p class="p2f-note">${t("p2f.warn.clock")}</p>
                ${clock
                    ? `<div class="p2f-clock"><i class="fa-solid fa-clock" aria-hidden="true"></i>
                           <span>${t("p2f.warn.left")}</span> <bdi dir="ltr">${clock}</bdi></div>`
                    : ""}
                <p class="p2f-note">${t("p2f.warn.next")}</p>
                <button class="btn btn-primary p2f-btn" id="p2fContinue" type="button">
                    <i class="fa-solid fa-arrow-${rtl() ? "left" : "right"}" aria-hidden="true"></i>
                    ${t("p2f.warn.button")}
                </button>
                <p class="p2f-small">${t("p2f.warn.small")}</p>
            </div>
        `;

        document.body.appendChild(overlay);

        const go = document.getElementById("p2fContinue");

        if (go) {

            go.addEventListener("click", dismissWarning);

            try { go.focus(); } catch (error) { /* no focus to give */ }
        }

        overlay.addEventListener("keydown", trapTab);
    }

    function removeOverlay() {

        if (overlay && overlay.parentNode) overlay.parentNode.removeChild(overlay);

        overlay = null;

        warningOpen = false;
    }

    function trapTab(event) {

        if (event.key !== "Tab" || !overlay) return;

        const items = overlay.querySelectorAll("button, [href], input, select, textarea, [tabindex]:not([tabindex='-1'])");

        if (!items.length) return;

        const first = items[0];

        const last = items[items.length - 1];

        if (event.shiftKey && document.activeElement === first) {

            event.preventDefault();

            last.focus();
        }

        else if (!event.shiftKey && document.activeElement === last) {

            event.preventDefault();

            first.focus();
        }
    }

    function dismissWarning() {

        removeOverlay();

        // The click on this button is a gesture: full screen can be
        // asked for again if it was lost while the card was open.
        if (wantedFullscreen && !fullscreenElement()) enterFullscreen();

        if (lastFocus && lastFocus.focus && document.contains(lastFocus)) {

            try { lastFocus.focus(); } catch (error) { /* the item was redrawn */ }
        }

        lastFocus = null;
    }

    /* ======================================================
       Strikes
    ====================================================== */

    function strike() {

        if (!active || cancelled) return;

        strikes += 1;

        if (strikes >= STRIKES_TO_CANCEL) {

            cancel();
            return;
        }

        showWarning();
    }

    function cancel() {

        if (!active || cancelled) return;

        cancelled = true;

        active = false;

        removeOverlay();

        removeStrip();

        document.body.classList.remove("is-test-focus");

        leaveFullscreen();

        const handler = cancelHandler;

        cancelHandler = null;

        if (typeof handler === "function") handler();
    }

    /* ======================================================
       Noticing that the learner left
    ====================================================== */

    function beginLeave() {

        if (!active || cancelled) return;

        if (leaveStartedAt) return;

        leaveStartedAt = Date.now();
    }

    function endLeave() {

        if (!active || cancelled) return;

        if (!leaveStartedAt) return;

        const away = Date.now() - leaveStartedAt;

        leaveStartedAt = 0;

        // A glance is not a departure.
        if (away < GRACE_MS) return;

        strike();
    }

    function onVisibility() {

        if (!active || cancelled) return;

        if (document.hidden) beginLeave();

        else endLeave();
    }

    function onPageHide() {

        beginLeave();
    }

    function onPageShow() {

        endLeave();
    }

    function onFullscreenChange() {

        if (leavingOnPurpose) {

            leavingOnPurpose = false;

            return;
        }

        if (!active || cancelled) return;

        // Entering full screen is not news.
        if (fullscreenElement()) return;

        // Leaving the tab can take full screen with it; that is one
        // absence, already being timed.
        if (document.hidden || leaveStartedAt) {

            beginLeave();

            return;
        }

        // Still in front of the page and full screen is gone: the
        // learner pressed Escape, which is a deliberate step out.
        strike();
    }

    function onBeforeUnload(event) {

        if (!active || cancelled) return;

        event.preventDefault();

        event.returnValue = "";

        return "";
    }

    /* ======================================================
       Public
    ====================================================== */

    function start(options) {

        cancelHandler = options && typeof options.onCancel === "function" ? options.onCancel : null;

        active = true;

        cancelled = false;

        strikes = 0;

        leaveStartedAt = 0;

        warningOpen = false;

        wantedFullscreen = false;

        document.body.classList.add("is-test-focus");

        paintStrip();

        enterFullscreen();
    }

    function stop() {

        active = false;

        cancelled = false;

        strikes = 0;

        leaveStartedAt = 0;

        removeOverlay();

        removeStrip();

        document.body.classList.remove("is-test-focus");

        leaveFullscreen();

        cancelHandler = null;

        lastFocus = null;
    }

    /* Called when the paper is redrawn (a language switch, for
       example): the strip and an open warning come back in the
       current language. */
    function refresh() {

        if (!active) return;

        paintStrip();

        if (warningOpen) showWarning();
    }

    function isBlocking() {

        return active && !cancelled;
    }

    function blockedNavigation() {

        if (typeof showToast === "function") showToast(t("p2f.blocked"), "warning");
    }

    document.addEventListener("visibilitychange", onVisibility);

    document.addEventListener("webkitvisibilitychange", onVisibility);

    document.addEventListener("fullscreenchange", onFullscreenChange);

    document.addEventListener("webkitfullscreenchange", onFullscreenChange);

    window.addEventListener("pagehide", onPageHide);

    window.addEventListener("pageshow", onPageShow);

    window.addEventListener("beforeunload", onBeforeUnload);

    return { start, stop, refresh, isBlocking, blockedNavigation };

})();

/* ==========================================================
   End of placement-focus.js
========================================================== */
