/* ==========================================================
   إنجليزي صح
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

    const ERROR_TEXT = {

        busy: "The form is busy right now. Please try again later.",

        slow: "A message was already sent from here a moment ago. Please wait a minute.",

        email: "That email address does not look right. Leave it empty if you do not want an answer.",

        empty: "Write what went wrong first.",

        server: "Your report did not reach us. Please try again in a minute."

    };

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

        setStatus("warning", "The contact form is not connected yet, so a message cannot be sent from here right now. The owner still has to finish setting it up.");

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

            setStatus("error", "Write what went wrong first.");

            messageBox.focus();

            return;

        }

        if (message.length < 5) {

            setStatus("error", "Please write a little more, so the problem is clear.");

            messageBox.focus();

            return;

        }

        if (email && !validEmail(email)) {

            setStatus("error", ERROR_TEXT.email);

            emailBox.focus();

            return;

        }

        const last = Number(localStorage.getItem(LAST_SEND_KEY) || 0);

        const wait = MIN_GAP_MS - (Date.now() - last);

        if (wait > 0) {

            setStatus("warning", "A message was already sent from this device. Please wait " + Math.ceil(wait / 1000) + " seconds.");

            return;

        }

        // honeypot: a person never fills this field, a bot usually does
        if (trap && trap.value.trim()) {

            setStatus("ok", "Thank you. Your report was sent.");

            return;

        }

        sending = true;

        setBusy(true);

        setStatus("warning", "Sending your report...");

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

                const failure = new Error(ERROR_TEXT[reason] || ERROR_TEXT.server);

                failure.own = true;

                throw failure;

            }

            localStorage.setItem(LAST_SEND_KEY, String(Date.now()));

            messageBox.value = "";

            emailBox.value = "";

            updateCount();

            setStatus("ok", "Thank you. Your report was sent, and it will be read.");

        }

        catch (error) {

            let text;

            if (error && error.name === "AbortError") {

                text = "The message took too long to send. Check your connection and try again.";

            }

            else if (error && error.own) {

                text = error.message;

            }

            else {

                // a network failure: the browser's own wording is no use to a visitor
                text = ERROR_TEXT.server;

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
