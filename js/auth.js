"use strict";

/* ==========================================================
   English-Bot — auth.js
   Google sign-in (Google Identity Services).

   The page never decides "signed in" by itself: the ID token is
   checked by the Apps Script backend (action "auth"), and only a
   verified answer unlocks a download.
========================================================== */

const Auth = (() => {

    const TOKEN_KEY = "eb.google.token";

    const SCRIPT_URL = "https://accounts.google.com/gsi/client";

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

    function readToken() {
        try { return sessionStorage.getItem(TOKEN_KEY) || ""; }
        catch (error) { return ""; }
    }

    function saveToken(value) {
        try { if (value) sessionStorage.setItem(TOKEN_KEY, value); else sessionStorage.removeItem(TOKEN_KEY); }
        catch (error) { /* private mode: the token stays in memory for this page only */ }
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
    }

    function init() {
        if (!clientId()) return Promise.reject(new Error("no-client-id"));
        if (initPromise) return initPromise;
        initPromise = loadScript().then(function () {
            window.google.accounts.id.initialize({
                client_id: clientId(),
                callback: handleCredential,
                auto_select: false,
                ux_mode: "popup"
            });
        });
        return initPromise;
    }

    function current() {
        if (token === null) token = readToken();
        if (token && !user) user = userFromClaims(claims(token));
        return token ? user : null;
    }

    function credential() { return token || readToken(); }

    function signOut() {
        token = "";
        user = null;
        saveToken("");
        try {
            if (window.google && window.google.accounts && window.google.accounts.id) window.google.accounts.id.disableAutoSelect();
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
            window.google.accounts.id.renderButton(container, {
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

    return { init, renderButton, current, credential, signOut, verify, logSignIn, claims };

})();

window.Auth = Auth;
