"use strict";

/* ==========================================================
   English-Bot — config.js
   Every outside endpoint the site needs is a single line here,
   so it can be changed without touching the rest of the code.
========================================================== */

window.EB_CONFIG = {

    /* Live Sessions --------------------------------------------------
       In Google Sheets: File > Share > Publish to web > CSV, then
       paste that link here. Columns (row 1 is the header):
       level | topic | date | time | duration | join | notes
       date = YYYY-MM-DD, time = HH:MM (24h, Cairo time).          */
    sessionsCsvUrl: "",

    /* Suggestions ---------------------------------------------------
       FormSubmit: put the inbox that should receive the ideas in
       suggestEmail. FormSubmit sends a confirmation email the first
       time; click it once and the form works for good.            */
    suggestEmail: "",

    /* Admin ---------------------------------------------------------
       The Apps Script web app (apps-script/Code.gs). One /exec URL
       gives the site the announcement, the session list and the
       password-checked admin actions. See docs/ADMIN-SETUP.md.      */
    adminApiUrl: "https://script.google.com/macros/s/AKfycbxIAsc_7h9kj1T4s7VmaZ3v4f1nUBxbEIDWUnW3-Qj3dInAhBLdgnBJ-rdLRrqz4MQ/exec",

    /* Accounts ------------------------------------------------------
       The email + password service (apps-script/accounts.gs), its own
       web app so it can never break the backend above. Deployed
       29 Dec 2026 from the owner's account.                        */
    accountsApiUrl: "https://script.google.com/macros/s/AKfycbw2EP0LBBy4k5foV0xA-f2c7MwDfVveD7xh0qzCKQpmFpcMiISFJW1pIwB36FlELyg/exec",

    /* Google sign-in ------------------------------------------------
       The OAuth client for this site (Google Cloud console). The ID
       token it returns is checked on the server (action "auth")
       before anything is unlocked. See docs/ADMIN-SETUP.md.        */
    googleClientId: "582560118579-5l3mcd2bdme2g655fj1sqp019mh61kkr.apps.googleusercontent.com",

    /* Account gate ---------------------------------------------------
       One switch for the whole site (js/gate.js, css/gate.css).

       The owner's decision, 29 Dec 2026:
         · the installed app (PWA / standalone) opens on the account
           screen, always;
         · the website stays open to visitors and Google, and the tools
           need an account;
         · Google is the first, one-tap way in.

       enabled:false   takes the gate away from every page.
       allPages:true   closes the whole site, home page included — the
                       one flip if he ever wants everything locked.
       standalone:false lets the installed app open like the website.
       emailAuth:false hides the email/password steps (Google only).
       seoOpen:false   puts the intro / SEO pages behind the account.
       alwaysOpen      pages that never ask: the legal pages, and the
                       admin panel (it has its own lock). */
    gate: {
        /* 1 Jan 2027 — nothing is locked any more. The site opens for a
           visitor with no account: every page, every tool, the tests and the
           lessons. The account screen opens only when the learner reaches
           something that needs one (progress, coins, streak, profile, a
           booked session), and a slim reminder bar asks once in a while. */
        enabled: false,
        allPages: false,
        standalone: false,
        /* Email + password and the six-digit code are built and tested
           (js/gate.js). They need the account actions on the Apps Script
           side; until that is deployed this stays false and the screen
           opens with Google alone. Flip it to true the day the deploy
           lands — nothing else changes. */
        emailAuth: true,
        seoOpen: true,
        days: 30,
        alwaysOpen: ["privacy.html", "cookies.html", "admin.html", "google29d714c397f76b5d.html"],
        seoPages: ["learn-english.html", "english-words.html", "grammar-checker.html", "english-level-test.html"],
        toolPages: ["books.html", "inventory.html", "lesson-test.html", "level-exam.html", "phonetics.html",
                    "points.html", "roleplay.html", "shop.html", "streak.html", "vocab.html"],
        toolRoutes: ["checker", "vocabulary", "dictionary", "favorites", "history", "progress", "quiz",
                     "phrases", "placement", "sessions", "profile", "report"],
        lessonFolders: ["a1", "a2", "b1", "b2", "c1"]
    }
};

/* The gate reads this, not EB_CONFIG: the app bundle carries its own copy
   of the config above and would overwrite it on the home page. */
window.EB_GATE = (window.EB_CONFIG && window.EB_CONFIG.gate) || {};
