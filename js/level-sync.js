"use strict";

/* ==========================================================
   English-Bot — level-sync.js
   The learner's level belongs to their Google account, not to
   one browser. The placement result is written to the account
   and read back on any device, so the daily quiz and the daily
   five words follow them around.

   Contract with the Apps Script endpoint:
     { action: "getLevel",  credential }              -> { ok, level, score }
     { action: "saveLevel", credential, level, score } -> { ok }

   A copy is kept on the device so the app still works offline,
   and so a signed-out visitor keeps the level they tested.
========================================================== */

const AccountLevel = (() => {

    const KEY = "eb.account.level.v1";

    const LEVELS = ["A1", "A2", "B1", "B2", "C1"];

    function endpoint() {

        return String((window.EB_CONFIG || {}).adminApiUrl || "");
    }

    function user() {

        return (window.Auth && Auth.current) ? Auth.current() : null;
    }

    function signedIn() { return Boolean(user()); }

    function email() {

        const who = user();

        return who && who.email ? String(who.email).toLowerCase() : "";
    }

    function credential() {

        return (window.Auth && Auth.credential) ? (Auth.credential() || "") : "";
    }

    function readBox() {

        try {

            const raw = localStorage.getItem(KEY);

            const box = raw ? JSON.parse(raw) : {};

            return (box && typeof box === "object") ? box : {};
        }

        catch (error) { return {}; }
    }

    /* The last level this device saw for this account. */
    function local() {

        const key = email();

        if (!key) return null;

        const item = readBox()[key];

        return item && item.pick ? item : null;
    }

    function remember(level, score) {

        const key = email();

        if (!key) return null;

        const clean = String(level || "").toUpperCase();

        const value = {

            level: clean,

            pick: (LEVELS.indexOf(clean) > -1) ? clean : "A1",

            score: (typeof score === "number") ? score : null,

            at: Date.now()
        };

        try {

            const box = readBox();

            box[key] = value;

            localStorage.setItem(KEY, JSON.stringify(box));
        }

        catch (error) { /* private mode: the account still has it */ }

        return value;
    }

    async function post(payload) {

        const url = endpoint();

        if (!url) throw new Error("no-endpoint");

        const response = await fetch(url, {

            method: "POST",

            headers: { "Content-Type": "text/plain;charset=utf-8" },

            body: JSON.stringify(payload)
        });

        return response.json();
    }

    /**
     * What the account says the level is.
     * status: signed_out | ok | none | unavailable | offline
     */
    async function fetchLevel() {

        if (!signedIn()) return { status: "signed_out" };

        try {

            const data = await post({ action: "getLevel", credential: credential() });

            if (data && data.ok && data.level) {

                // The server accepted the token, so this is a confirmed
                // sign-in too: record it once, in the background.
                if (window.Auth && Auth.logSignIn) Auth.logSignIn();

                const value = remember(data.level, data.score);

                // The rest of the app reads the device copy.
                if (typeof saveLevelResult === "function") saveLevelResult(data.level);

                return { status: "ok", value };
            }

            if (data && data.ok && !data.level) return { status: "none" };

            if (data && (data.error === "none" || data.error === "no-level")) return { status: "none" };

            // An older server that does not know the action yet, or a
            // refusal: keep working with what this device knows.
            return { status: "unavailable", error: (data && data.error) || "" };
        }

        catch (error) {

            return { status: "offline" };
        }
    }

    async function saveLevel(level, score) {

        const value = remember(level, score);

        if (!signedIn()) return { status: "signed_out", value };

        try {

            const data = await post({

                action: "saveLevel",

                credential: credential(),

                level: String(level || ""),

                score: (typeof score === "number") ? score : null
            });

            if (data && data.ok) return { status: "ok", value };

            return { status: "failed", error: (data && data.error) || "", value };
        }

        catch (error) {

            return { status: "offline", value };
        }
    }

    return { fetchLevel, saveLevel, local, remember, signedIn, email, LEVELS };

})();

/* ==========================================================
   End of level-sync.js
========================================================== */
