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

    function lang() {
        try { return (window.I18N && I18N.get && I18N.get()) === "en" ? "en" : "ar"; }
        catch (error) { return "ar"; }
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

    function handleCredential(response) {
        const value = response && response.credential;
        if (!value) return;
        token = value;
        saveToken(value);
        user = userFromClaims(claims(value));
        document.dispatchEvent(new CustomEvent("eb:auth", { detail: { signedIn: true, user: user } }));

        /* Every confirmed sign-in is recorded, on whatever page it happened
           and whether or not this account already has a saved level. The log
           is fire-and-forget: it can never slow or break the sign-in. */
        try { logSignIn(); } catch (error) { /* never let the log touch the sign-in */ }
    }

    function init() {
        if (!clientId()) return Promise.reject(new Error("no-client-id"));
        if (initPromise) return initPromise;
        initPromise = loadScript().then(function () {
            window.google.accounts.id.initialize({
                /* اللغة من هنا، مش من رابط السكربت */
                locale: "en",
                client_id: clientId(),
                callback: handleCredential,
                // Silent only: a learner who signed in before is handed a
                // fresh token without a click when they come back.
                auto_select: true,
                cancel_on_tap_outside: true,
                ux_mode: "popup"
            });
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

    /* Renders the official Google button into a container. */
    function renderButton(container) {
        if (!container) return Promise.reject(new Error("no-container"));
        return init().then(function () {
            container.innerHTML = "";
            /* العرض لازم يتحدد من هنا: من غير width جوجل بترسم زرار ٣٠٠ بكسل
               ويتقطع على الموبايل. بناخد عرض الحاوية ونحده بين ٢٠٠ و٣٠٠. */
            /* الموبايل: زرار جوجل المرسوم جوه iframe بيتقطع على العروض الضيقة،
               فبنحط زرار بتاعنا بنفس الشكل والعلامة، وبيفتح نفس تسجيل الدخول. */
            if (window.innerWidth <= 640) {
                const own = document.createElement("button");
                own.type = "button";
                own.className = "eb-google-btn";
                own.innerHTML =
                    '<svg viewBox="0 0 48 48" width="18" height="18" aria-hidden="true" focusable="false">' +
                    '<path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9 3.6l6.7-6.7C35.6 2.6 30.2.5 24 .5 14.6.5 6.5 5.9 2.6 13.8l7.8 6.1C12.3 13.2 17.6 9.5 24 9.5z"/>' +
                    '<path fill="#4285F4" d="M46.1 24.5c0-1.6-.1-2.8-.4-4.1H24v8.2h12.6c-.3 2.1-1.6 5.2-4.7 7.3l7.6 5.9c4.4-4.1 6.6-10.1 6.6-17.3z"/>' +
                    '<path fill="#FBBC05" d="M10.4 28.1a14.6 14.6 0 0 1 0-9.2l-7.8-6.1a23.6 23.6 0 0 0 0 21.4l7.8-6.1z"/>' +
                    '<path fill="#34A853" d="M24 47.5c6.2 0 11.5-2 15.4-5.6l-7.6-5.9c-2 1.4-4.8 2.4-7.8 2.4-6.4 0-11.7-3.7-13.6-8.9l-7.8 6.1C6.5 42.1 14.6 47.5 24 47.5z"/></svg>' +
                    '<span>' + (lang() === "en" ? "Sign in with Google" : "تسجيل الدخول بـ Google") + '</span>';
                own.addEventListener("click", function () {
                    try { window.google.accounts.id.prompt(); }
                    catch (e) { window.location.href = "./books.html"; }
                });
                container.appendChild(own);
                return;
            }
            let btnWidth = Math.floor(container.clientWidth || 0);
            if (!btnWidth || btnWidth > 320) btnWidth = 300;
            btnWidth = Math.max(200, Math.min(btnWidth, 300));
            window.google.accounts.id.renderButton(container, {
                width: btnWidth,
                type: "standard",
                theme: "outline",
                size: "large",
                text: "signin_with",
                shape: "pill",
                logo_alignment: "center",
                locale: lang() === "en" ? "en" : "ar"
            });
        });
    }

    return { init, restore, renderButton, current, credential, signOut, verify, logSignIn, claims };

})();

window.Auth = Auth;
