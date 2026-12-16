/* ==========================================================
   Consistency English
   contact.js
   The «تواصل معنا» page: a visitor reports a mistake or
   something broken, and the message is delivered by email.

   Delivery: a small Google Apps Script web app that belongs to
   the app owner. It appends the message to a Google Sheet and
   emails it. The file contact-apps-script/Code.gs holds the
   script; the one-time steps are in README-AR.md.

   ONE THING TO SET: paste the deployment URL below, between the
   quotes. It looks like
   https://script.google.com/macros/s/AKfycb.../exec

   Nothing secret is stored here: that URL is a public endpoint
   that only accepts a message and an optional email address.
========================================================== */

"use strict";

const CONTACT_ENDPOINT = "https://script.google.com/macros/s/AKfycbxMq1ZMx4ZrwcC2hXbGuhKY9U2Hm4VtAlqVJzHp-wq8h-C5zre79wdR0hcMjIapSuNAsQ/exec";

const ContactTab = (() => {

    const MAX_MESSAGE = 2000;

    const MIN_GAP_MS = 30000;

    const LAST_SEND_KEY = "englishbot_contact_last";

    const ERROR_KEYS = {

        busy: "contact.err_busy",

        slow: "contact.err_slow",

        email: "contact.err_email",

        empty: "contact.err_empty",

        server: "contact.err_server"

    };

    function tr(key) {

        return (typeof I18N !== "undefined") ? I18N.t(key) : key;

    }

    /** The message for a failure reason, in the current language. */
    function errorText(reason) {

        return tr(ERROR_KEYS[reason] || ERROR_KEYS.server);

    }

    let sending = false;

    function el(id) {

        return document.getElementById(id);

    }

    function setStatus(kind, text) {

        const box = el("contactStatus");

        if (!box) return;

        box.className = "form-status " + kind;

        box.textContent = text;

    }

    function hideStatus() {

        const box = el("contactStatus");

        if (!box) return;

        box.className = "form-status hidden";

        box.textContent = "";

    }

    function setBusy(busy) {

        const button = el("contactSend");

        if (!button) return;

        button.disabled = busy;

        button.classList.toggle("loading", busy);

    }

    function validEmail(value) {

        return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);

    }

    /* ======================================================
       Not connected yet
    ====================================================== */

    function showNotConnected() {

        const form = el("contactForm");

        if (form) {

            form.querySelectorAll("textarea, input, button").forEach(field => {

                field.disabled = true;

            });

        }

        setStatus("warning", tr("contact.not_connected"));

    }

    /* ======================================================
       Send
    ====================================================== */

    async function send(event) {

        event.preventDefault();

        if (sending) return;

        const messageBox = el("contactMessage");

        const emailBox = el("contactEmail");

        const trap = el("contactWebsite");

        if (!messageBox || !emailBox) return;

        const message = messageBox.value.trim();

        const email = emailBox.value.trim();

        hideStatus();

        if (!message) {

            setStatus("error", tr("contact.empty"));

            messageBox.focus();

            return;

        }

        if (message.length < 5) {

            setStatus("error", tr("contact.short"));

            messageBox.focus();

            return;

        }

        if (email && !validEmail(email)) {

            setStatus("error", errorText("email"));

            emailBox.focus();

            return;

        }

        const last = Number(localStorage.getItem(LAST_SEND_KEY) || 0);

        const wait = MIN_GAP_MS - (Date.now() - last);

        if (wait > 0) {

            setStatus("warning", tr("contact.wait").replace("{seconds}", Math.ceil(wait / 1000)));

            return;

        }

        // honeypot: a person never fills this field, a bot usually does
        if (trap && trap.value.trim()) {

            setStatus("ok", tr("contact.sent"));

            return;

        }

        sending = true;

        setBusy(true);

        setStatus("warning", tr("contact.sending"));

        const controller = new AbortController();

        const timer = setTimeout(() => controller.abort(), 20000);

        try {

            const response = await fetch(CONTACT_ENDPOINT, {

                method: "POST",

                headers: { "Content-Type": "text/plain;charset=utf-8" },

                body: JSON.stringify({

                    message: message,

                    email: email,

                    website: "",

                    sentAt: new Date().toISOString()

                }),

                signal: controller.signal

            });

            let data = null;

            try {

                data = await response.json();

            }

            catch (parseError) {

                data = null;

            }

            if (!response.ok || !data || data.ok !== true) {

                const reason = (data && data.error) || "";

                const failure = new Error(errorText(reason));

                failure.own = true;

                throw failure;

            }

            localStorage.setItem(LAST_SEND_KEY, String(Date.now()));

            messageBox.value = "";

            emailBox.value = "";

            updateCount();

            setStatus("ok", tr("contact.sent_read"));

        }

        catch (error) {

            let text;

            if (error && error.name === "AbortError") {

                text = tr("contact.timeout");

            }

            else if (error && error.own) {

                text = error.message;

            }

            else {

                // a network failure: the browser's own wording is no use to a visitor
                text = errorText("server");

            }

            setStatus("error", text);

        }

        finally {

            clearTimeout(timer);

            sending = false;

            setBusy(false);

        }

    }

    /* ======================================================
       Mount
    ====================================================== */

    function updateCount() {

        const box = el("contactMessage");

        const count = el("contactCount");

        if (box && count) {

            count.textContent = box.value.length + " / " + MAX_MESSAGE;

        }

    }

    function mount() {

        const form = el("contactForm");

        const messageBox = el("contactMessage");

        if (!form || !messageBox) return;

        messageBox.addEventListener("input", updateCount);

        updateCount();

        form.addEventListener("submit", send);

        if (!CONTACT_ENDPOINT) {

            showNotConnected();

        }

        messageBox.focus();

    }

    return { mount };

})();

/* ==========================================================
   End of contact.js
========================================================== */
