"use strict";

/* ==========================================================
   English-Bot — auth.js
   Google sign-in (Google Identity Services).

   The page never decides "signed in" by itself: the ID token is
   checked by the Apps Script backend (action "auth"), and only a
   verified answer unlocks a download.

   The token lives in localStorage, so a learner who signed in once
   stays signed in on the next visit and in a new tab. An ID token is
   only good for about an hour, so a stored one past its expiry is
   never treated as a session: restore() asks Google for a fresh one
   silently, and only if that fails does the learner see the button
   again.
========================================================== */

const Auth = (() => {

    const TOKEN_KEY = "eb.google.token";

    /* Set once this device has signed in. It is what tells restore()
       that asking Google for a silent credential is worth doing. */
    const SEEN_KEY = "eb.google.seen";

    /* hl=en مقفول: الموقع لتعليم الإنجليزي، وزرار جوجل كان بيتعرّب على
       متصفح المستخدم وبيطلع كلماته مقلوبة. */
    const SCRIPT_URL = "https://accounts.google.com/gsi/client?hl=en";

    let token = null;

    let user = null;

    let scriptPromise = null;

    let initPromise = null;

    function config() { return window.EB_CONFIG || {}; }

    function clientId() { return String(config().googleClientId || ""); }

    function apiUrl() { return String(config().adminApiUrl || ""); }

    /* i18n.js declares I18N with const, so it is reachable as a bare name but
       it is NOT a property of window. Reading window.I18N always came back
       undefined, which is why Google's button stayed Arabic on an English
       page. Read the binding itself, the way the welcome note does. */
    function lang() {
        try { if (typeof I18N !== "undefined" && I18N.get && I18N.get() === "en") return "en"; }
        catch (error) { /* before i18n.js has run */ }
        return "ar";
    }

    /* The token is kept on the device, not in the tab: sessionStorage
       forgot it the moment the tab closed, which signed people out on
       their next visit. A build that still has the old per-tab copy
       hands it over once, so nobody is signed out by the change. */
    function readToken() {

        try {

            const saved = localStorage.getItem(TOKEN_KEY) || "";

            if (saved) return saved;

        }

        catch (error) { /* storage blocked: fall through to the old copy */ }

        try {

            const old = sessionStorage.getItem(TOKEN_KEY) || "";

            if (!old) return "";

            try { localStorage.setItem(TOKEN_KEY, old); localStorage.setItem(SEEN_KEY, "1"); } catch (error) { /* stays per tab */ }

            sessionStorage.removeItem(TOKEN_KEY);

            return old;

        }

        catch (error) { return ""; }
    }

    function saveToken(value) {

        try {

            if (value) { localStorage.setItem(TOKEN_KEY, value); localStorage.setItem(SEEN_KEY, "1"); }
            else { localStorage.removeItem(TOKEN_KEY); localStorage.removeItem(SEEN_KEY); }

            try { sessionStorage.removeItem(TOKEN_KEY); } catch (error) { /* nothing to clear */ }

            return;
        }

        catch (error) { /* private mode: keep it for this tab instead */ }

        try { if (value) sessionStorage.setItem(TOKEN_KEY, value); else sessionStorage.removeItem(TOKEN_KEY); }
        catch (error) { /* the token stays in memory for this page only */ }
    }

    function seenBefore() {
        try { return localStorage.getItem(SEEN_KEY) === "1"; }
        catch (error) { return false; }
    }

    /* An ID token carries its own expiry. Past it the token is dead to
       Google and to the backend, so it is not a session any more. */
    function fresh(value) {

        const claim = claims(value);

        if (!claim) return false;

        if (!claim.exp) return true;

        return Number(claim.exp) * 1000 > Date.now() + 60000;
    }

    /* The token's own claims, for showing a name and a picture. This is
       display only; it is never the reason to unlock anything. */
    function claims(value) {
        try {
            const part = String(value).split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
            const padded = part + "=".repeat((4 - (part.length % 4)) % 4);
            const json = decodeURIComponent(atob(padded).split("").map(function (c) {
                return "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2);
            }).join(""));
            return JSON.parse(json);
        }
        catch (error) { return null; }
    }

    function userFromClaims(claim) {
        const c = claim || {};
        return { name: c.name || "", email: c.email || "", picture: c.picture || "" };
    }

    function loadScript() {
        if (window.google && window.google.accounts && window.google.accounts.id) return Promise.resolve();
        if (scriptPromise) return scriptPromise;
        scriptPromise = new Promise(function (resolve, reject) {
            const script = document.createElement("script");
            script.src = SCRIPT_URL;
            script.async = true;
            script.defer = true;
            script.onload = function () { resolve(); };
            script.onerror = function () { reject(new Error("gsi-unavailable")); };
            document.head.appendChild(script);
        });
        return scriptPromise;
    }

    /* The chooser sheet is a fixed, full-screen layer: once the credential
       is here it must go, or it stays on top of the unlocked page. */
    function dropChooser() {
        try {
            const sheet = document.getElementById("ce-google-sheet");
            if (sheet && sheet.parentNode) sheet.parentNode.removeChild(sheet);
        }
        catch (error) { /* nothing to drop */ }
    }

    function handleCredential(response) {
        const value = response && response.credential;
        if (!value) return;
        dropChooser();
        token = value;
        saveToken(value);
        user = userFromClaims(claims(value));
        document.dispatchEvent(new CustomEvent("eb:auth", { detail: { signedIn: true, user: user } }));

        /* Every confirmed sign-in is recorded, on whatever page it happened
           and whether or not this account already has a saved level. The log
           is fire-and-forget: it can never slow or break the sign-in. */
        try { logSignIn(); } catch (error) { /* never let the log touch the sign-in */ }
    }

    /* Google fixes the button language at initialize() time, so the locale it
       was configured with has to be remembered: a page language switch means
       configuring it again, not just drawing the button again. */
    let initializedLocale = "";

    function configure() {
        const want = lang();
        window.google.accounts.id.initialize({
            /* اللغة من هنا، مش من رابط السكربت */
            locale: want,
            client_id: clientId(),
            callback: handleCredential,
            auto_select: true,
            cancel_on_tap_outside: true,
            ux_mode: "popup"
        });
        initializedLocale = want;
    }

    function init() {
        if (!clientId()) return Promise.reject(new Error("no-client-id"));
        if (initPromise) return initPromise;
        initPromise = loadScript().then(function () {
            window.google.accounts.id.initialize({
                /* اللغة من هنا، مش من رابط السكربت */
                locale: lang(),
                client_id: clientId(),
                callback: handleCredential,
                // Silent only: a learner who signed in before is handed a
                // fresh token without a click when they come back.
                auto_select: true,
                cancel_on_tap_outside: true,
                ux_mode: "popup"
            });
            initializedLocale = lang();
        });
        return initPromise;
    }

    function current() {
        if (token === null) token = readToken();
        if (token && !fresh(token)) return null;
        if (token && !user) user = userFromClaims(claims(token));
        return token ? user : null;
    }

    /* Only a token that is still good is handed to the backend; an
       expired one would come back rejected and look like a broken
       sign-in. restore() replaces it. */
    function credential() {
        const value = token || readToken();
        return value && fresh(value) ? value : "";
    }

    /* Silent sign-in for a returning visitor. Runs on page start: if
       this device signed in before and the stored token has expired,
       Google hands back a new one without showing anything. */
    let restorePromise = null;

    function restore() {

        if (restorePromise) return restorePromise;

        if (current()) { restorePromise = Promise.resolve(true); return restorePromise; }

        if (!seenBefore() && !readToken()) { restorePromise = Promise.resolve(false); return restorePromise; }

        restorePromise = init().then(function () {

            return new Promise(function (resolve) {

                let settled = false;

                const finish = function (ok) {
                    if (settled) return;
                    settled = true;
                    resolve(ok);
                };

                document.addEventListener("eb:auth", function () { finish(true); }, { once: true });

                try {

                    window.google.accounts.id.prompt(function (notification) {

                        if (!notification) return;

                        if (notification.isNotDisplayed && notification.isNotDisplayed()) finish(false);

                        else if (notification.isSkippedMoment && notification.isSkippedMoment()) finish(false);

                    });

                }

                catch (error) { finish(false); }

                // Never hold the page waiting on Google.
                setTimeout(function () { finish(Boolean(current())); }, 5000);

            });

        }).catch(function () { return false; });

        return restorePromise;
    }

    function signOut() {
        dropChooser();
        token = "";
        user = null;
        saveToken("");
        try {
            if (window.google && window.google.accounts && window.google.accounts.id) {
                window.google.accounts.id.disableAutoSelect();
                window.google.accounts.id.cancel();
            }
        }
        catch (error) { /* nothing to forget on Google's side */ }
        document.dispatchEvent(new CustomEvent("eb:auth", { detail: { signedIn: false } }));
    }

    /* One row per confirmed sign-in, in the SignIns tab of the sheet.
       Fire and forget: the log must never slow down or break a sign-in.
       The server checks the token again before it writes anything, and
       it is only called once per browser session. */
    const LOGGED_KEY = "eb.signin.logged";

    function logSignIn() {

        const endpoint = apiUrl();

        const value = credential();

        if (!endpoint || !value) return;

        try {

            const mark = value.slice(-32);

            if (sessionStorage.getItem(LOGGED_KEY) === mark) return;

            sessionStorage.setItem(LOGGED_KEY, mark);
        }

        catch (error) { /* private mode: still try once */ }

        try {

            fetch(endpoint, {

                method: "POST",

                headers: { "Content-Type": "text/plain;charset=utf-8" },

                body: JSON.stringify({ action: "logSignIn", credential: value }),

                keepalive: true

            }).catch(function () { /* the log is optional */ });
        }

        catch (error) { /* never let the log touch the sign-in */ }
    }

    /* Server check. Nothing is unlocked until this answers ok. */
    async function verify() {
        const value = credential();
        if (!value) return { ok: false, error: "no-token" };
        const endpoint = apiUrl();
        if (!endpoint) return { ok: false, error: "no-endpoint" };
        try {
            const response = await fetch(endpoint, {
                method: "POST",
                headers: { "Content-Type": "text/plain;charset=utf-8" },
                body: JSON.stringify({ action: "auth", credential: value })
            });
            const data = await response.json();
            if (!data || !data.ok) return { ok: false, error: (data && data.error) || "rejected" };

            // The token is confirmed: record the sign-in, without waiting.
            logSignIn();

            return { ok: true, email: data.email || "", name: data.name || "" };
        }
        catch (error) { return { ok: false, error: "network" }; }
    }

    /* --------------------------------------------------------------
       The sign-in control is ours, not Google's iframe.

       Google draws its own button inside a cross-origin frame we cannot
       restyle: on a dark page it showed a white pill with a white ring,
       square corners at some widths, and a different width on every page.
       So the visible button is a normal site button (same radius, height,
       shadow and colour as every primary button) carrying Google's G, and
       the account chooser opens from it: One Tap first, and if One Tap is
       unavailable - in-app browsers and blocked third-party cookies are the
       usual reasons - a small sheet with Google's own button inside, which
       always works.
       -------------------------------------------------------------- */

    const G_LOGO = '<svg viewBox="0 0 48 48" width="18" height="18" aria-hidden="true" focusable="false"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>';

    function signInLabel() {
        return lang() === "en" ? "Sign in with Google" : "سجّل الدخول بجوجل";
    }

    function drawButton(container) {
        container.innerHTML = "";
        const button = document.createElement("button");
        button.type = "button";
        button.className = "ce-google-btn";
        button.innerHTML = '<span class="ce-g-logo">' + G_LOGO + "</span><span class=\"ce-g-text\"></span>";
        button.querySelector(".ce-g-text").textContent = signInLabel();
        button.addEventListener("click", function () { openChooser(button); });
        container.appendChild(button);
        return button;
    }

    /* Google's own button, drawn inside a sheet. Used only when One Tap
       cannot appear, because it is the control that always opens the
       account chooser. */
    function officialButton(host) {
        let width = 280;
        try { width = Math.max(200, Math.min(300, Math.floor(host.clientWidth || 280))); } catch (e) {}
        window.google.accounts.id.renderButton(host, {
            width: width,
            type: "standard",
            theme: "filled_blue",
            size: "large",
            text: "signin_with",
            shape: "rectangular",
            logo_alignment: "center",
            locale: lang() === "en" ? "en" : "ar"
        });
    }

    function chooserSheet() {
        if (document.getElementById("ce-google-sheet")) return;
        const sheet = document.createElement("div");
        sheet.id = "ce-google-sheet";
        sheet.className = "ce-gsheet";
        sheet.innerHTML = '<div class="ce-gsheet-card" role="dialog" aria-modal="true">' +
            '<p class="ce-gsheet-title"></p>' +
            '<div class="ce-gsheet-host"></div>' +
            '<button type="button" class="ce-gsheet-close"></button>' +
            "</div>";
        sheet.querySelector(".ce-gsheet-title").textContent =
            lang() === "en" ? "Choose your Google account" : "اختار حساب جوجل";
        sheet.querySelector(".ce-gsheet-close").textContent =
            lang() === "en" ? "Cancel" : "إلغاء";
        const close = function () {
            sheet.remove();
            document.removeEventListener("keydown", onKey);
        };
        const onKey = function (event) { if (event.key === "Escape") close(); };
        sheet.querySelector(".ce-gsheet-close").addEventListener("click", close);
        sheet.addEventListener("click", function (event) { if (event.target === sheet) close(); });
        document.addEventListener("keydown", onKey);
        document.body.appendChild(sheet);
        officialButton(sheet.querySelector(".ce-gsheet-host"));
    }

    /* Google reports a prompt as displayed even when nothing has actually
       been drawn (seen in Chrome with One Tap unavailable: the picker frame
       is in the page at 0x0). Trusting that report left the learner tapping
       a button that did nothing, so the sheet is opened unless the prompt
       really has a size on screen. */
    function oneTapOnScreen() {
        try {
            const el = document.getElementById("credential_picker_iframe") ||
                document.getElementById("credential_picker_container");
            if (!el) return false;
            const rect = el.getBoundingClientRect();
            return rect.width > 0 && rect.height > 0;
        }
        catch (error) { return false; }
    }

    function openChooser(button) {
        if (button) button.disabled = true;
        const release = function () { if (button) button.disabled = false; };
        init().then(function () {
            let answered = false;
            try {
                window.google.accounts.id.prompt(function (note) {
                    answered = true;
                    let displayed = false;
                    try {
                        displayed = !!(note && note.isDisplayed && note.isDisplayed());
                        if (note && note.isNotDisplayed && note.isNotDisplayed()) displayed = false;
                        if (note && note.isSkippedMoment && note.isSkippedMoment()) displayed = false;
                    } catch (e) { displayed = false; }
                    if (!displayed) { chooserSheet(); release(); return; }

                    /* Reported displayed: give it a moment to paint, then
                       make sure something is really on screen. */
                    setTimeout(function () {
                        if (!oneTapOnScreen()) chooserSheet();
                        release();
                    }, 700);
                });
            } catch (error) {
                chooserSheet();
                release();
                return;
            }
            /* One Tap can stay silent: nothing drawn and no callback at all.
               Close whatever it may have drawn, then hand the learner the
               sheet so the sign-in is never a dead tap. */
            setTimeout(function () {
                if (answered) return;
                try { window.google.accounts.id.cancel(); } catch (e) {}
                chooserSheet();
                release();
            }, 3000);
        }).catch(function () {
            chooserSheet();
            release();
        });
    }

    /* Renders the site's sign-in button into a container. */
    function renderButton(container) {
        if (!container) return Promise.reject(new Error("no-container"));
        return init().then(function () {
            drawButton(container);
        }).catch(function () {
            drawButton(container);
        });
    }

    return { init, restore, renderButton, current, credential, signOut, verify, logSignIn, claims };

})();

window.Auth = Auth;
