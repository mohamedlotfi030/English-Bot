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

    /* Google sign-in ------------------------------------------------
       The OAuth client for this site (Google Cloud console). The ID
       token it returns is checked on the server (action "auth")
       before anything is unlocked. See docs/ADMIN-SETUP.md.        */
    googleClientId: "582560118579-5l3mcd2bdme2g655fj1sqp019mh61kkr.apps.googleusercontent.com"
};
