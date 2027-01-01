"use strict";

/* ==========================================================
   Consistency English — js/gate.js
   The account screen and the rules about when it appears.

   The owner's decision (29 Dec 2026):
     · the installed app (PWA / standalone) opens on the account
       screen, always, from the first launch;
     · the website itself stays open to visitors and to Google, and
       the tools — correction, dictionary, exercises, level test,
       books, lessons — need an account;
     · Google is the first, one-tap way in, with email + password
       beside it.

   The shape is his pick from the reel: one step per screen, a light
   card on a coffee wave, rounded fields, six code boxes, a drawn tick
   at the end.

   Two ways in, and both are checked by the server before anything
   opens:
     · Google — the ID token is checked by the Apps Script backend
       (action "auth"), as the books page always did;
     · email + password, with a six-digit code sent to the inbox
       (actions signUp / signIn / verifyCode / requestCode /
       setPassword / session / googleSession).

   A signed-in device keeps a session in localStorage
   (eb.gate.pass.v2). It opens the site straight away next time and is
   checked against the server in the background; only a server that
   rejects it takes it away.

   The switch is in js/config.js (window.EB_GATE):
     enabled     false turns the whole gate off
     allPages    true puts every page behind the account, the home
                 page included (the "close everything" flip)
     standalone  false lets the installed app open like the website
     emailAuth   false hides the email steps, Google only
     seoOpen     false puts the intro / SEO pages behind the account
     alwaysOpen  pages that never ask (legal pages, admin panel)
========================================================== */

(function () {

    /* Bumping this retires every session left by an older gate. */
    const RULES = "2";

    const PASS_KEY = "eb.gate.pass.v2";

    const CFG = window.EB_GATE || {};

    const ALWAYS_OPEN = (CFG.alwaysOpen && CFG.alwaysOpen.length)
        ? CFG.alwaysOpen
        : ["privacy.html", "cookies.html", "admin.html", "google29d714c397f76b5d.html"];

    const SEO_PAGES = (CFG.seoPages && CFG.seoPages.length)
        ? CFG.seoPages
        : ["learn-english.html", "english-words.html", "grammar-checker.html", "english-level-test.html"];

    const TOOL_PAGES = (CFG.toolPages && CFG.toolPages.length)
        ? CFG.toolPages
        : ["books.html", "inventory.html", "lesson-test.html", "level-exam.html", "phonetics.html",
           "points.html", "roleplay.html", "shop.html", "streak.html", "vocab.html"];

    const TOOL_ROUTES = (CFG.toolRoutes && CFG.toolRoutes.length)
        ? CFG.toolRoutes
        : ["checker", "vocabulary", "dictionary", "favorites", "history", "progress", "quiz",
           "phrases", "placement", "sessions", "profile", "report"];

    const LESSON_FOLDERS = (CFG.lessonFolders && CFG.lessonFolders.length)
        ? CFG.lessonFolders
        : ["a1", "a2", "b1", "b2", "c1"];

    const DAYS = Number(CFG.days) > 0 ? Number(CFG.days) : 30;

    const RESEND_SECONDS = 45;

    /* ----------------------------------------------------------
       Where this file lives, so every asset works from a lesson page
       two folders down as well as from the site root.
    ---------------------------------------------------------- */

    const ROOT = (function () {

        try {

            const script = document.currentScript;

            if (script && script.src) {

                const url = String(script.src);

                const cut = url.indexOf("js/gate.js");

                if (cut > -1) return url.slice(0, cut);

            }

        }

        catch (error) { /* fall through */ }

        return "./";

    })();

    function asset(path) { return ROOT + path; }

    /* ----------------------------------------------------------
       Which page is this, and which rule applies?
    ---------------------------------------------------------- */

    function pageName() {

        const parts = String(location.pathname || "/").split("/");

        let name = parts[parts.length - 1] || "";

        if (!name) name = "index.html";

        try { name = decodeURIComponent(name); } catch (error) { /* keep it raw */ }

        return name.toLowerCase();

    }

    const PAGE = pageName();

    function inLessonFolder() {

        const parts = String(location.pathname || "/").split("/").filter(Boolean);

        if (parts.length < 2) return false;

        const folder = parts[parts.length - 2].toLowerCase();

        return LESSON_FOLDERS.indexOf(folder) !== -1;

    }

    function isStandalone() {

        try {

            if (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) return true;

            if (window.matchMedia && window.matchMedia("(display-mode: fullscreen)").matches) return true;

        }

        catch (error) { /* older browser */ }

        if (navigator.standalone === true) return true;

        return false;

    }

    /* "wall"  the page is the account screen until the learner signs in
       "tools" the page is open; its tool routes raise the sheet
       "off"   nothing here asks for an account */
    function mode() {

        if (CFG.enabled === false) return "off";

        if (ALWAYS_OPEN.indexOf(PAGE) !== -1) return "off";

        if (isStandalone() && CFG.standalone !== false) return "wall";

        if (CFG.allPages === true) return "wall";

        if (CFG.seoOpen !== false && SEO_PAGES.indexOf(PAGE) !== -1) return "off";

        if (TOOL_PAGES.indexOf(PAGE) !== -1) return "wall";

        if (inLessonFolder()) return "wall";

        if (PAGE === "index.html") return "tools";

        return "off";

    }

    /* ----------------------------------------------------------
       The session kept on this device
    ---------------------------------------------------------- */

    function readPass() {

        try {

            const raw = localStorage.getItem(PASS_KEY);

            if (!raw) return null;

            const pass = JSON.parse(raw);

            if (!pass || pass.rules !== RULES || !pass.at) return null;

            const age = Date.now() - Number(pass.at);

            if (!(age >= 0) || age > DAYS * 86400000) return null;

            return pass;

        }

        catch (error) { return null; }

    }

    function savePass(pass) {

        try {

            localStorage.setItem(PASS_KEY, JSON.stringify({
                token: String(pass.token || ""),
                email: String(pass.email || ""),
                name: String(pass.name || ""),
                kind: String(pass.kind || "email"),
                at: Date.now(),
                rules: RULES
            }));

        }

        catch (error) { /* private mode: this visit stays unlocked in memory */ }

    }

    function dropPass() {

        try { localStorage.removeItem(PASS_KEY); } catch (error) { /* nothing to drop */ }

    }

    /* ----------------------------------------------------------
       The words
    ---------------------------------------------------------- */

    const COPY = {

        ar: {
            brand: "Consistency English",
            dir: "rtl",
            welcomeBack: "أهلاً بيك تاني",
            welcomeSub: "كمّل من المكان اللي وقفت فيه.",
            signupHead: "اعمل حسابك",
            signupSub: "دقيقة واحدة، وكل حاجة بتتحفظ معاك.",
            codeHead: "شوف إيميلك",
            codeSub: "بعتنالك 6 أرقام على <b>{email}</b>",
            resetHead: "استرجاع كلمة السر",
            resetSub: "اكتب إيميلك، وهنبعتلك كود تغيّر بيه كلمة السر.",
            newPassHead: "كلمة سر جديدة",
            newPassSub: "اختار كلمة سر جديدة لحساب <b>{email}</b>.",

            login: "تسجيل الدخول",
            signup: "اعمل حساب",
            verify: "تأكيد الكود",
            sendCode: "ابعت الكود",
            savePassword: "احفظ كلمة السر",
            back: "رجوع",
            later: "مش دلوقتي",
            nudgeText: "حسابك بيحفظ تقدمك ونقطك وسلسلتك على أي جهاز.",
            nudgeCta: "اعمل حساب",
            nudgeClose: "مش دلوقتي",

            email: "الإيميل",
            emailHint: "name@example.com",
            password: "كلمة السر",
            passwordHint: "٨ حروف على الأقل",
            name: "الاسم",
            nameHint: "اسمك زي ما تحب يظهر",
            confirm: "تأكيد كلمة السر",
            confirmHint: "اكتبها تاني",

            forgot: "نسيت كلمة السر؟",
            or: "أو بالإيميل",
            google: "الدخول بجوجل",
            noAccount: "جديد هنا؟",
            makeAccount: "اعمل حساب",
            haveAccount: "عندك حساب؟",
            signInLink: "سجّل دخول",
            resendIn: "تبعت كود تاني بعد {s} ثانية",
            resend: "ابعت كود تاني",

            checking: "بنتأكد من جلستك…",
            working: "لحظة…",
            sending: "بنبعت الكود…",
            opening: "تمام، بندخّلك…",
            welcome: "أهلاً {name}",
            welcomePlain: "أهلاً بيك",
            signedAs: "دخلت بحساب {email}",

            benefit1: "نتيجة اختبار المستوى بتتحفظ وتفتح من أي جهاز.",
            benefit2: "كلمات اليوم والاختبار اليومي بيمشوا على مستواك.",
            benefit3: "نقطك وستريكك ومشترياتك في مكان واحد.",

            gateTitle: "سجّل دخولك",
            gateSub: "مرة واحدة بس، وتقدمك ونقطك وسلسلتك بيتحفظوا معاك على أي جهاز.",

            errLogin: "الإيميل أو كلمة السر مش مظبوطين.",
            errExists: "الإيميل ده معمول عليه حساب. سجّل دخول.",
            errNoAccount: "مفيش حساب بالإيميل ده.",
            errWeak: "كلمة السر لازم ٨ حروف على الأقل.",
            errEmail: "اكتب إيميل صح.",
            errName: "اكتب اسمك.",
            errMismatch: "كلمتين السر مش زي بعض.",
            errCode: "الكود مش مظبوط. جرّب تاني.",
            errExpired: "الكود انتهى. ابعت واحد جديد.",
            errNet: "مش قادرين نوصل بالسيرفر. جرّب تاني.",
            errGeneric: "حصلت مشكلة. جرّب تاني.",
            errNotVerified: "حسابك محتاج تأكيد. بعتنالك كود جديد.",
            errNoApi: "تسجيل الدخول بالإيميل مش متاح دلوقتي.",
            sentNew: "بعتنا كود جديد.",
            inapp: "إنت فاتح الموقع من جوّه تطبيق (إنستجرام أو فيسبوك مثلًا)، وجوجل مش بيسمح بتسجيل الدخول جوه التطبيقات دي. افتح الرابط في كروم أو سفاري.",
            note: "بنأكد حسابك على السيرفر قبل ما الموقع يفتح.",
            privacy: "الخصوصية",
            cookies: "الكوكيز",
            free: "مجاني · مفيش إعلانات"
        },

        en: {
            brand: "Consistency English",
            dir: "ltr",
            welcomeBack: "Welcome back",
            welcomeSub: "Pick up right where you left off.",
            signupHead: "Create your account",
            signupSub: "One minute, and everything is saved with you.",
            codeHead: "Check your email",
            codeSub: "We sent six digits to <b>{email}</b>",
            resetHead: "Reset your password",
            resetSub: "Type your email and we will send you a code.",
            newPassHead: "New password",
            newPassSub: "Choose a new password for <b>{email}</b>.",

            login: "Log in",
            signup: "Sign up",
            verify: "Confirm the code",
            sendCode: "Send the code",
            savePassword: "Save password",
            back: "Back",
            later: "Not now",
            nudgeText: "An account keeps your progress, coins and streak on every device.",
            nudgeCta: "Create an account",
            nudgeClose: "Not now",

            email: "Email",
            emailHint: "name@example.com",
            password: "Password",
            passwordHint: "At least 8 characters",
            name: "Name",
            nameHint: "How your name shows up",
            confirm: "Confirm password",
            confirmHint: "Type it again",

            forgot: "Forgot password?",
            or: "or use email",
            google: "Continue with Google",
            noAccount: "New here?",
            makeAccount: "Create an account",
            haveAccount: "Already have an account?",
            signInLink: "Log in",
            resendIn: "Resend in {s}s",
            resend: "Resend the code",

            checking: "Checking your session…",
            working: "One moment…",
            sending: "Sending the code…",
            opening: "You're in…",
            welcome: "Welcome, {name}",
            welcomePlain: "Welcome",
            signedAs: "Signed in as {email}",

            benefit1: "Your level result is saved and opens on any device.",
            benefit2: "The daily words and the daily quiz follow your level.",
            benefit3: "Your coins, streak and purchases live in one place.",

            gateTitle: "Sign in",
            gateSub: "Once, and your progress, coins and streak are saved on every device.",

            errLogin: "That email or password is not right.",
            errExists: "That email already has an account. Log in.",
            errNoAccount: "There is no account with that email.",
            errWeak: "A password needs at least 8 characters.",
            errEmail: "Type a valid email.",
            errName: "Type your name.",
            errMismatch: "The two passwords do not match.",
            errCode: "That code is not right. Try again.",
            errExpired: "That code expired. Send a new one.",
            errNet: "We cannot reach the server. Try again.",
            errGeneric: "Something went wrong. Try again.",
            errNotVerified: "Your account needs confirming. We sent a new code.",
            errNoApi: "Email sign-in is not available right now.",
            sentNew: "We sent a new code.",
            inapp: "You are inside an app's browser (Instagram or Facebook, for example), and Google does not allow sign-in there. Open this link in Chrome or Safari.",
            note: "We confirm your account on the server before the site opens.",
            privacy: "Privacy",
            cookies: "Cookies",
            free: "Free · no ads"
        }

    };

    function lang() {

        /* The app itself is the best answer: i18n.js has already decided
           which language the page is in by the time the screen is built. */
        try {

            if (typeof I18N !== "undefined" && I18N.get) {

                const live = String(I18N.get() || "").toLowerCase();

                if (live === "en" || live === "ar") return live;

            }

        }

        catch (error) { /* i18n.js is not on this page */ }

        try {

            const raw = localStorage.getItem("englishbot_settings");

            if (raw) {

                const saved = JSON.parse(raw);

                const value = String((saved && (saved.lang || saved.language)) || "").toLowerCase();

                if (value === "en" || value === "ar") return value;

            }

        }

        catch (error) { /* first visit */ }

        /* The site is Arabic first, and several pages carry lang="en" while
           showing Arabic. The account screen follows the learner's saved
           language, and Arabic when there is none — never the tag. */
        return "ar";

    }

    let copy = COPY[lang()] || COPY.ar;

    function t(key, vars) {

        let line = copy[key] || COPY.ar[key] || "";

        if (vars) Object.keys(vars).forEach(function (k) { line = line.split("{" + k + "}").join(vars[k]); });

        return line;

    }

    function escapeHtml(value) {

        return String(value || "").replace(/[&<>"']/g, function (c) {
            return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
        });

    }

    /* ----------------------------------------------------------
       The server
    ---------------------------------------------------------- */

    function apiUrl() {

        const config = window.EB_CONFIG || {};

        return String(CFG.apiUrl || config.accountsApiUrl || config.adminApiUrl || "");

    }

    function emailEnabled() {

        return CFG.emailAuth !== false && !!apiUrl();

    }

    async function call(action, payload) {

        const url = apiUrl();

        if (!url) throw new Error("no-api");

        const body = Object.assign({ action: action }, payload || {});

        let response;

        try {

            response = await fetch(url, {
                method: "POST",
                headers: { "Content-Type": "text/plain;charset=utf-8" },
                body: JSON.stringify(body)
            });

        }

        catch (error) { throw new Error("network"); }

        let data = null;

        try { data = await response.json(); } catch (error) { throw new Error("network"); }

        if (!data || data.ok !== true) {

            const failure = new Error((data && data.error) || "failed");

            failure.data = data || {};

            throw failure;

        }

        return data;

    }

    /* ----------------------------------------------------------
       Icons
    ---------------------------------------------------------- */

    const ICON_MAIL = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="4.5" width="19" height="15" rx="3"/><path d="m3 7 9 6 9-6"/></svg>';

    const ICON_LOCK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="10" width="16" height="10.5" rx="3"/><path d="M8 10V7.5a4 4 0 0 1 8 0V10"/></svg>';

    const ICON_USER = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="3.6"/><path d="M4.5 20c.9-3.6 3.8-5.6 7.5-5.6s6.6 2 7.5 5.6"/></svg>';

    const ICON_EYE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12Z"/><circle cx="12" cy="12" r="2.8"/></svg>';

    const ICON_EYE_OFF = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3l18 18"/><path d="M10.6 6.1A9.9 9.9 0 0 1 12 5.5c6.4 0 10 6.5 10 6.5a17 17 0 0 1-3.3 3.9"/><path d="M6.3 7.6A17 17 0 0 0 2 12s3.6 6.5 10 6.5a9.6 9.6 0 0 0 3.7-.7"/><path d="M9.9 9.9a2.9 2.9 0 0 0 4.1 4.1"/></svg>';

    const G_LOGO = '<svg viewBox="0 0 48 48" width="19" height="19" aria-hidden="true" focusable="false"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>';

    const CHECK = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M20 6 9 17l-5-5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';

    const TICK = '<svg viewBox="0 0 52 52" aria-hidden="true" focusable="false">' +
        '<circle class="ce-tick-ring" cx="26" cy="26" r="24"/>' +
        '<path class="ce-tick-mark" d="M15 27.5 L23 35 L37 19"/></svg>';

    const WAVE = '<svg class="ce-gate-wave" viewBox="0 0 1440 104" preserveAspectRatio="none" aria-hidden="true">' +
        '<path class="w2" d="M0 40c180-32 300 20 480 10s300-46 480-26 300 42 480 24v56H0Z"/>' +
        '<path class="w1" d="M0 58c170-24 300 16 480 8s300-38 480-20 300 34 480 18v40H0Z"/>' +
        '<path class="w0" d="M0 58c170-24 300 16 480 8s300-38 480-20 300 34 480 18"/></svg>';

    function field(options) {

        const id = options.id;

        const eye = options.eye
            ? '<button type="button" class="ce-gate-eye" data-eye="' + id + '" aria-label="' +
                (lang() === "en" ? "Show password" : "إظهار كلمة السر") + '">' + ICON_EYE + "</button>"
            : "";

        return '<div class="ce-gate-field">' +
            '<label for="' + id + '">' + options.label + "</label>" +
            '<span class="ce-gate-ic">' + options.icon + "</span>" +
            '<input id="' + id + '" name="' + id + '" type="' + (options.type || "text") + '"' +
                ' inputmode="' + (options.inputmode || "text") + '"' +
                ' autocomplete="' + (options.autocomplete || "off") + '"' +
                ' placeholder="' + (options.placeholder || "") + '"' +
                (options.maxlength ? ' maxlength="' + options.maxlength + '"' : "") +
                (options.dir ? ' dir="' + options.dir + '"' : "") +
                ">" + eye + "</div>";

    }

    function otpBoxes() {

        let boxes = "";

        for (let i = 0; i < 6; i++) {

            boxes += '<input type="text" inputmode="numeric" pattern="[0-9]*" maxlength="1" ' +
                'aria-label="' + (i + 1) + '" data-otp="' + i + '"' +
                (i === 0 ? ' autocomplete="one-time-code"' : ' autocomplete="off"') + ">";

        }

        return '<div class="ce-gate-otp" id="ceOtp">' + boxes + "</div>";

    }

    /* ----------------------------------------------------------
       State
    ---------------------------------------------------------- */

    let node = null;

    let mounted = false;

    let busy = false;

    let unlocking = false;

    let currentStep = "login";

    let pendingEmail = "";

    let pendingPurpose = "signup";

    let resetToken = "";

    let resendUntil = 0;

    let resendTimer = null;

    let googleDone = false;

    let overlayMode = false;

    let allowClose = false;

    function $(selector) { return node ? node.querySelector(selector) : null; }

    /* ----------------------------------------------------------
       Building the screen
    ---------------------------------------------------------- */

    function build() {

        const wrap = document.createElement("div");

        wrap.className = "ce-gate" + (allowClose ? " is-overlay" : "");

        wrap.id = "ceGate";

        wrap.setAttribute("role", "dialog");

        wrap.setAttribute("aria-modal", "true");

        wrap.setAttribute("aria-labelledby", "ceGateTitle");

        wrap.setAttribute("dir", copy.dir);

        const close = allowClose
            ? '<button type="button" class="ce-gate-close" data-close="1" aria-label="' + t("later") + '">✕</button>'
            : "";

        wrap.innerHTML =
            '<div class="ce-gate-head">' + WAVE + close +
                '<div class="ce-gate-brand">' +
                    '<img src="' + asset("assets/ce-logo.png") + '" alt="" width="26" height="26">' +
                    "<span>" + copy.brand + "</span>" +
                "</div>" +
                '<h1 class="ce-gate-h1" id="ceGateTitle"></h1>' +
                '<p class="ce-gate-sub"></p>' +
            "</div>" +
            '<div class="ce-gate-sheet">' +

                /* ---- log in ---- */
                '<section class="ce-gate-step" data-step="login" data-active>' +
                    '<div class="ce-gate-google ce-gate-google-main" id="ceGoogle"></div>' +
                    (emailEnabled() ? '<div class="ce-gate-or">' + t("or") + "</div>" : "") +
                    '<div class="ce-gate-email-only">' +
                        field({ id: "ceEmail", label: t("email"), icon: ICON_MAIL, type: "email", inputmode: "email", autocomplete: "email", placeholder: t("emailHint"), dir: "ltr" }) +
                        field({ id: "cePass", label: t("password"), icon: ICON_LOCK, type: "password", autocomplete: "current-password", placeholder: t("passwordHint"), dir: "ltr", eye: true }) +
                        '<div class="ce-gate-link-row"><button type="button" class="ce-gate-link" data-go="reset">' + t("forgot") + "</button></div>" +
                        '<button type="button" class="ce-gate-btn is-quiet" data-act="login"><span class="ce-gate-spin" aria-hidden="true"></span><span class="ce-gate-btn-text">' + t("login") + "</span></button>" +
                    "</div>" +
                    '<ul class="ce-gate-list">' +
                        '<li>' + CHECK + "<span>" + t("benefit1") + "</span></li>" +
                        '<li>' + CHECK + "<span>" + t("benefit2") + "</span></li>" +
                        '<li>' + CHECK + "<span>" + t("benefit3") + "</span></li>" +
                    "</ul>" +
                    '<p class="ce-gate-msg" id="ceMsg" role="status" aria-live="polite"></p>' +
                    '<p class="ce-gate-hint" id="ceHint" hidden></p>' +
                    '<div class="ce-gate-foot">' +
                        '<span>' + t("noAccount") + "</span>" +
                        '<button type="button" class="ce-gate-link" data-go="signup">' + t("makeAccount") + "</button>" +
                    "</div>" +
                    '<div class="ce-gate-legal">' +
                        '<a href="' + asset("privacy.html") + '">' + t("privacy") + "</a>" +
                        '<a href="' + asset("cookies.html") + '">' + t("cookies") + "</a>" +
                        "<span>" + t("free") + "</span>" +
                    "</div>" +
                "</section>" +

                /* ---- sign up ---- */
                '<section class="ce-gate-step" data-step="signup">' +
                    '<div class="ce-gate-step-head"><button type="button" class="ce-gate-back" data-go="login">← ' + t("back") + "</button></div>" +
                    '<h2 class="ce-gate-step-title">' + t("signupHead") + "</h2>" +
                    '<p class="ce-gate-step-lead">' + t("signupSub") + "</p>" +
                    field({ id: "ceName", label: t("name"), icon: ICON_USER, autocomplete: "name", placeholder: t("nameHint") }) +
                    field({ id: "ceEmailUp", label: t("email"), icon: ICON_MAIL, type: "email", inputmode: "email", autocomplete: "email", placeholder: t("emailHint"), dir: "ltr" }) +
                    field({ id: "cePassUp", label: t("password"), icon: ICON_LOCK, type: "password", autocomplete: "new-password", placeholder: t("passwordHint"), dir: "ltr", eye: true }) +
                    field({ id: "cePassUp2", label: t("confirm"), icon: ICON_LOCK, type: "password", autocomplete: "new-password", placeholder: t("confirmHint"), dir: "ltr", eye: true }) +
                    '<button type="button" class="ce-gate-btn" data-act="signup"><span class="ce-gate-spin" aria-hidden="true"></span><span class="ce-gate-btn-text">' + t("signup") + "</span></button>" +
                    '<p class="ce-gate-msg" id="ceMsgUp" role="status" aria-live="polite"></p>' +
                    '<div class="ce-gate-foot"><span>' + t("haveAccount") + "</span>" +
                        '<button type="button" class="ce-gate-link" data-go="login">' + t("signInLink") + "</button></div>" +
                "</section>" +

                /* ---- the code ---- */
                '<section class="ce-gate-step" data-step="code">' +
                    '<div class="ce-gate-step-head"><button type="button" class="ce-gate-back" data-go="back">← ' + t("back") + "</button></div>" +
                    '<h2 class="ce-gate-step-title">' + t("codeHead") + "</h2>" +
                    '<p class="ce-gate-step-lead" id="ceCodeLead"></p>' +
                    otpBoxes() +
                    '<p class="ce-gate-resend" id="ceResend"></p>' +
                    '<button type="button" class="ce-gate-btn" data-act="code"><span class="ce-gate-spin" aria-hidden="true"></span><span class="ce-gate-btn-text">' + t("verify") + "</span></button>" +
                    '<p class="ce-gate-msg" id="ceMsgCode" role="status" aria-live="polite"></p>' +
                "</section>" +

                /* ---- reset: the email ---- */
                '<section class="ce-gate-step" data-step="reset">' +
                    '<div class="ce-gate-step-head"><button type="button" class="ce-gate-back" data-go="login">← ' + t("back") + "</button></div>" +
                    '<h2 class="ce-gate-step-title">' + t("resetHead") + "</h2>" +
                    '<p class="ce-gate-step-lead">' + t("resetSub") + "</p>" +
                    field({ id: "ceResetEmail", label: t("email"), icon: ICON_MAIL, type: "email", inputmode: "email", autocomplete: "email", placeholder: t("emailHint"), dir: "ltr" }) +
                    '<button type="button" class="ce-gate-btn" data-act="reset"><span class="ce-gate-spin" aria-hidden="true"></span><span class="ce-gate-btn-text">' + t("sendCode") + "</span></button>" +
                    '<p class="ce-gate-msg" id="ceMsgReset" role="status" aria-live="polite"></p>' +
                "</section>" +

                /* ---- the new password ---- */
                '<section class="ce-gate-step" data-step="newpass">' +
                    '<h2 class="ce-gate-step-title">' + t("newPassHead") + "</h2>" +
                    '<p class="ce-gate-step-lead" id="ceNewPassLead"></p>' +
                    field({ id: "ceNewPass", label: t("password"), icon: ICON_LOCK, type: "password", autocomplete: "new-password", placeholder: t("passwordHint"), dir: "ltr", eye: true }) +
                    field({ id: "ceNewPass2", label: t("confirm"), icon: ICON_LOCK, type: "password", autocomplete: "new-password", placeholder: t("confirmHint"), dir: "ltr", eye: true }) +
                    '<button type="button" class="ce-gate-btn" data-act="newpass"><span class="ce-gate-spin" aria-hidden="true"></span><span class="ce-gate-btn-text">' + t("savePassword") + "</span></button>" +
                    '<p class="ce-gate-msg" id="ceMsgNew" role="status" aria-live="polite"></p>' +
                "</section>" +

            "</div>" +
            '<div class="ce-gate-done" id="ceDone" hidden>' + TICK + "<p></p><small></small></div>";

        return wrap;

    }

    function step(name) {

        currentStep = name;

        if (!node) return;

        Array.prototype.forEach.call(node.querySelectorAll(".ce-gate-step"), function (section) {
            section.removeAttribute("data-active");
        });

        const section = node.querySelector('[data-step="' + name + '"]');

        if (section) section.setAttribute("data-active", "");

        const head = node.querySelector(".ce-gate-h1");
        const sub = node.querySelector(".ce-gate-sub");

        if (head) head.textContent = overlayMode ? t("gateTitle") : t("welcomeBack");
        if (sub) sub.textContent = overlayMode ? t("gateSub") : t("welcomeSub");

        const first = node.querySelector('[data-step="' + name + '"] input:not([type="hidden"])');

        if (first && window.matchMedia && window.matchMedia("(min-width:760px)").matches) {

            setTimeout(function () { try { first.focus({ preventScroll: true }); } catch (error) { /* no focus */ } }, 120);

        }

        node.scrollTop = 0;

    }

    function message(text, kind) {

        /* The message belongs to the step that is showing, so a sign-up
           error never lands on the hidden log-in step. */
        const el = node
            ? (node.querySelector(".ce-gate-step[data-active] .ce-gate-msg") || node.querySelector("#ceMsg"))
            : null;

        if (!el) return;

        el.textContent = text || "";

        if (kind) el.setAttribute("data-kind", kind);
        else el.removeAttribute("data-kind");

    }

    function hint(text) {

        const el = $("#ceHint");

        if (!el) return;

        el.textContent = text || "";

        if (text) el.removeAttribute("hidden");
        else el.setAttribute("hidden", "hidden");

    }

    function setBusy(on, label) {

        busy = !!on;

        const buttons = node ? node.querySelectorAll(".ce-gate-step[data-active] .ce-gate-btn") : [];

        Array.prototype.forEach.call(buttons, function (button) {

            button.disabled = !!on;

            button.classList.toggle("is-busy", !!on);

            const text = button.querySelector(".ce-gate-btn-text");

            if (text) {

                if (on && label) {

                    if (!button.getAttribute("data-label")) button.setAttribute("data-label", text.textContent);

                    text.textContent = label;

                }

                else if (button.getAttribute("data-label")) {

                    text.textContent = button.getAttribute("data-label");

                    button.removeAttribute("data-label");

                }

            }

        });

    }

    function invalid(input, bad) {

        if (!input) return;

        if (bad) input.setAttribute("aria-invalid", "true");
        else input.removeAttribute("aria-invalid");

    }

    function validEmail(value) {

        return /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(String(value || "").trim());

    }

    /* ----------------------------------------------------------
       The flow
    ---------------------------------------------------------- */

    function bind() {

        node.addEventListener("click", function (event) {

            const target = event.target;

            const closer = target.closest ? target.closest("[data-close]") : null;

            if (closer) { closeSheet(); return; }

            const eye = target.closest ? target.closest("[data-eye]") : null;

            if (eye) {

                const input = node.querySelector("#" + eye.getAttribute("data-eye"));

                if (input) {

                    const showing = input.type === "text";

                    input.type = showing ? "password" : "text";

                    eye.innerHTML = showing ? ICON_EYE : ICON_EYE_OFF;

                    eye.setAttribute("aria-label", showing
                        ? (lang() === "en" ? "Show password" : "إظهار كلمة السر")
                        : (lang() === "en" ? "Hide password" : "إخفاء كلمة السر"));

                }

                return;

            }

            const go = target.closest ? target.closest("[data-go]") : null;

            if (go) {

                const where = go.getAttribute("data-go");

                message("", "");

                if (where === "back") { step(pendingPurpose === "reset" ? "reset" : "signup"); return; }

                step(where);

                return;

            }

            const act = target.closest ? target.closest("[data-act]") : null;

            if (!act) return;

            const action = act.getAttribute("data-act");

            if (action === "login") doLogin();
            else if (action === "signup") doSignup();
            else if (action === "code") doCode();
            else if (action === "reset") doReset();
            else if (action === "newpass") doNewPassword();

        });

        node.addEventListener("keydown", function (event) {

            if (event.key === "Escape" && allowClose) { closeSheet(); return; }

            if (event.key !== "Enter") return;

            if (!event.target || event.target.tagName !== "INPUT") return;

            const section = event.target.closest(".ce-gate-step");

            if (!section) return;

            const which = section.getAttribute("data-step");

            if (which === "login") doLogin();
            else if (which === "signup") doSignup();
            else if (which === "code") doCode();
            else if (which === "reset") doReset();
            else if (which === "newpass") doNewPassword();

        });

        /* The six boxes: type one, jump on, paste all six, delete back. */
        const otp = $("#ceOtp");

        if (otp) {

            otp.addEventListener("input", function (event) {

                const input = event.target;

                const value = String(input.value || "").replace(/\D/g, "");

                input.value = value.slice(-1);

                input.classList.toggle("is-filled", !!input.value);

                otp.classList.remove("is-bad");

                if (input.value) {

                    const next = input.nextElementSibling;

                    if (next) next.focus();

                }

                if (otpValue().length === 6) doCode();

            });

            otp.addEventListener("keydown", function (event) {

                const input = event.target;

                if (event.key === "Backspace" && !input.value) {

                    const previous = input.previousElementSibling;

                    if (previous) { previous.focus(); previous.value = ""; previous.classList.remove("is-filled"); }

                }

                if (event.key === "ArrowLeft" && input.previousElementSibling) input.previousElementSibling.focus();

                if (event.key === "ArrowRight" && input.nextElementSibling) input.nextElementSibling.focus();

            });

            otp.addEventListener("paste", function (event) {

                const text = String((event.clipboardData || window.clipboardData || {}).getData("text") || "").replace(/\D/g, "");

                if (!text) return;

                event.preventDefault();

                const boxes = otp.querySelectorAll("input");

                text.slice(0, 6).split("").forEach(function (digit, index) {

                    if (boxes[index]) { boxes[index].value = digit; boxes[index].classList.add("is-filled"); }

                });

                const next = boxes[Math.min(text.length, 5)];

                if (next) next.focus();

                if (text.length >= 6) doCode();

            });

        }

    }

    function otpValue() {

        const otp = $("#ceOtp");

        if (!otp) return "";

        return Array.prototype.map.call(otp.querySelectorAll("input"), function (input) {
            return input.value || "";
        }).join("");

    }

    function clearOtp() {

        const otp = $("#ceOtp");

        if (!otp) return;

        Array.prototype.forEach.call(otp.querySelectorAll("input"), function (input) {
            input.value = "";
            input.classList.remove("is-filled");
        });

    }

    function startResend() {

        resendUntil = Date.now() + RESEND_SECONDS * 1000;

        paintResend();

        if (resendTimer) clearInterval(resendTimer);

        resendTimer = setInterval(function () {

            if (Date.now() >= resendUntil) { clearInterval(resendTimer); resendTimer = null; }

            paintResend();

        }, 500);

    }

    function paintResend() {

        const host = $("#ceResend");

        if (!host) return;

        const left = Math.max(0, Math.ceil((resendUntil - Date.now()) / 1000));

        if (left > 0) { host.innerHTML = "<span>" + t("resendIn", { s: left }) + "</span>"; return; }

        host.innerHTML = '<button type="button" data-resend="1">' + t("resend") + "</button>";

        const button = host.querySelector("[data-resend]");

        if (button) button.addEventListener("click", function () { requestCode(pendingPurpose); });

    }

    function goCode(email, purpose) {

        pendingEmail = email;

        pendingPurpose = purpose;

        const lead = $("#ceCodeLead");

        if (lead) lead.innerHTML = t("codeSub", { email: "<b>" + escapeHtml(email) + "</b>" });

        clearOtp();

        message("", "");

        step("code");

        startResend();

        setTimeout(function () {

            const first = $("#ceOtp input");

            if (first) { try { first.focus({ preventScroll: true }); } catch (error) { /* no focus */ } }

        }, 240);

    }

    async function doLogin() {

        if (busy) return;

        const email = String(($("#ceEmail") || {}).value || "").trim();

        const password = String(($("#cePass") || {}).value || "");

        invalid($("#ceEmail"), false);
        invalid($("#cePass"), false);

        if (!validEmail(email)) { invalid($("#ceEmail"), true); message(t("errEmail"), "error"); return; }

        if (!password) { invalid($("#cePass"), true); message(t("errLogin"), "error"); return; }

        if (!emailEnabled()) { message(t("errNoApi"), "error"); return; }

        setBusy(true, t("working"));

        message("", "");

        try {

            const data = await call("signIn", { email: email, password: password });

            savePass({ token: data.token, email: data.email || email, name: data.name || "", kind: "email" });

            celebrate(data.name || data.email || email, data.email || email);

        }

        catch (error) {

            setBusy(false);

            if (error.message === "need_verify") { message(t("errNotVerified"), "error"); goCode(email, "signup"); return; }

            if (error.message === "bad") message(t("errLogin"), "error");
            else if (error.message === "network" || error.message === "no-api") message(t("errNet"), "error");
            else message(t("errGeneric"), "error");

        }

    }

    async function doSignup() {

        if (busy) return;

        const name = String(($("#ceName") || {}).value || "").trim();

        const email = String(($("#ceEmailUp") || {}).value || "").trim();

        const password = String(($("#cePassUp") || {}).value || "");

        const again = String(($("#cePassUp2") || {}).value || "");

        [["#ceName", name], ["#ceEmailUp", email], ["#cePassUp", password], ["#cePassUp2", again]].forEach(function (pair) {
            invalid($(pair[0]), false);
        });

        if (!name) { invalid($("#ceName"), true); message(t("errName"), "error"); return; }

        if (!validEmail(email)) { invalid($("#ceEmailUp"), true); message(t("errEmail"), "error"); return; }

        if (password.length < 8) { invalid($("#cePassUp"), true); message(t("errWeak"), "error"); return; }

        if (password !== again) { invalid($("#cePassUp2"), true); message(t("errMismatch"), "error"); return; }

        if (!emailEnabled()) { message(t("errNoApi"), "error"); return; }

        setBusy(true, t("sending"));

        message("", "");

        try {

            await call("signUp", { name: name, email: email, password: password });

            setBusy(false);

            goCode(email, "signup");

        }

        catch (error) {

            setBusy(false);

            if (error.message === "exists") message(t("errExists"), "error");
            else if (error.message === "weak") message(t("errWeak"), "error");
            else if (error.message === "bad_email") message(t("errEmail"), "error");
            else if (error.message === "network" || error.message === "no-api") message(t("errNet"), "error");
            else message(t("errGeneric"), "error");

        }

    }

    async function doCode() {

        if (busy) return;

        const code = otpValue();

        const otp = $("#ceOtp");

        if (code.length !== 6) { message(t("errCode"), "error"); return; }

        setBusy(true, t("working"));

        message("", "");

        try {

            const data = await call("verifyCode", { email: pendingEmail, code: code, purpose: pendingPurpose });

            if (pendingPurpose === "reset") {

                resetToken = String(data.resetToken || "");

                setBusy(false);

                const lead = $("#ceNewPassLead");

                if (lead) lead.innerHTML = t("newPassSub", { email: "<b>" + escapeHtml(pendingEmail) + "</b>" });

                step("newpass");

                return;

            }

            savePass({ token: data.token, email: data.email || pendingEmail, name: data.name || "", kind: "email" });

            celebrate(data.name || pendingEmail, data.email || pendingEmail);

        }

        catch (error) {

            setBusy(false);

            if (otp) {

                otp.classList.add("is-bad", "is-shaking");

                setTimeout(function () { otp.classList.remove("is-shaking"); }, 620);

            }

            setTimeout(clearOtp, 340);

            if (error.message === "bad_code") message(t("errCode"), "error");
            else if (error.message === "expired") message(t("errExpired"), "error");
            else if (error.message === "network") message(t("errNet"), "error");
            else message(t("errGeneric"), "error");

        }

    }

    async function doReset() {

        if (busy) return;

        const email = String(($("#ceResetEmail") || {}).value || "").trim();

        invalid($("#ceResetEmail"), false);

        if (!validEmail(email)) { invalid($("#ceResetEmail"), true); message(t("errEmail"), "error"); return; }

        if (!emailEnabled()) { message(t("errNoApi"), "error"); return; }

        setBusy(true, t("sending"));

        message("", "");

        try {

            await call("requestCode", { email: email, purpose: "reset" });

            setBusy(false);

            goCode(email, "reset");

        }

        catch (error) {

            setBusy(false);

            if (error.message === "no_account") message(t("errNoAccount"), "error");
            else if (error.message === "network") message(t("errNet"), "error");
            else message(t("errGeneric"), "error");

        }

    }

    async function doNewPassword() {

        if (busy) return;

        const password = String(($("#ceNewPass") || {}).value || "");

        const again = String(($("#ceNewPass2") || {}).value || "");

        invalid($("#ceNewPass"), false);
        invalid($("#ceNewPass2"), false);

        if (password.length < 8) { invalid($("#ceNewPass"), true); message(t("errWeak"), "error"); return; }

        if (password !== again) { invalid($("#ceNewPass2"), true); message(t("errMismatch"), "error"); return; }

        setBusy(true, t("working"));

        message("", "");

        try {

            const data = await call("setPassword", { email: pendingEmail, resetToken: resetToken, password: password });

            savePass({ token: data.token, email: data.email || pendingEmail, name: data.name || "", kind: "email" });

            celebrate(data.name || pendingEmail, data.email || pendingEmail);

        }

        catch (error) {

            setBusy(false);

            if (error.message === "expired") message(t("errExpired"), "error");
            else if (error.message === "network") message(t("errNet"), "error");
            else message(t("errGeneric"), "error");

        }

    }

    async function requestCode(purpose) {

        if (busy || !pendingEmail) return;

        setBusy(true, t("sending"));

        try {

            await call("requestCode", { email: pendingEmail, purpose: purpose });

            startResend();

            message(t("sentNew"), "ok");

        }

        catch (error) {

            message(error.message === "network" ? t("errNet") : t("errGeneric"), "error");

        }

        finally { setBusy(false); }

    }

    /* ----------------------------------------------------------
       Google
    ---------------------------------------------------------- */

    function mountGoogle() {

        const host = $("#ceGoogle");

        if (!host) return;

        /* A real button on the first paint, never an empty slot while
           Google's script is on its way. js/auth.js replaces it with the
           site's own button the moment it can draw one. */
        googleFallback(host);

        const upgrade = function () {

            if (!window.Auth || !Auth.renderButton) return;

            const stage = document.createElement("div");

            Auth.renderButton(stage).then(function () {

                const drawn = stage.querySelector(".ce-google-btn");

                if (drawn) { host.innerHTML = ""; host.appendChild(drawn); }

            }).catch(function () { /* the plain button stays */ });

        };

        if (window.Auth && Auth.renderButton) {

            upgrade();

            return;

        }

        loadScript(asset("js/config.js?v=9.9.64")).then(function () {
            return loadScript(asset("js/auth.js?v=9.9.65"));
        }).then(upgrade).catch(function () { /* the plain button stays */ });

    }

    function googleFallback(host) {

        if (!host) return;

        host.innerHTML = '<button type="button" class="ce-google-btn">' + G_LOGO +
            '<span class="ce-g-text">' + t("google") + "</span></button>";

        host.querySelector("button").addEventListener("click", function () {

            if (window.Auth && Auth.renderButton) {

                const stage = document.createElement("div");

                Auth.renderButton(stage).then(function () {

                    const drawn = stage.querySelector(".ce-google-btn");

                    if (drawn) { host.innerHTML = ""; host.appendChild(drawn); drawn.click(); }

                }).catch(function () { hint(t("inapp")); });

                return;

            }

            hint(t("inapp"));

        });

    }

    function loadScript(src) {

        return new Promise(function (resolve, reject) {

            const script = document.createElement("script");

            script.src = src;
            script.async = false;
            script.onload = function () { resolve(); };
            script.onerror = function () { reject(new Error("script")); };

            document.head.appendChild(script);

        });

    }

    async function googleSignedIn() {

        if (googleDone) return;

        googleDone = true;

        message(t("checking"), "");

        let verified = null;

        try { if (window.Auth && Auth.verify) verified = await Auth.verify(); }
        catch (error) { verified = null; }

        if (!verified || !verified.ok) {

            /* A token left from an older visit, or a Google session the
               server no longer accepts: drop it quietly and show the
               sign-in button, not an error. Only an attempt the learner
               just made earns a red line. */
            googleDone = false;

            try { if (window.Auth && Auth.signOut) Auth.signOut(); } catch (error) { /* nothing to drop */ }

            message("", "");

            return;

        }

        const email = verified.email || "";

        const name = verified.name || "";

        try {

            const data = await call("googleSession", { credential: Auth.credential(), name: name });

            savePass({ token: data.token, email: data.email || email, name: data.name || name, kind: "google" });

        }

        catch (error) {

            /* No account service on the backend: the Google token was still
               checked by the server, so the visit counts. */
            savePass({ token: "", email: email, name: name, kind: "google" });

        }

        celebrate(name || email, email);

    }

    /* ----------------------------------------------------------
       Opening and closing
    ---------------------------------------------------------- */

    function lock() {

        document.documentElement.classList.add("ce-gate-locked");

        try {

            Array.prototype.forEach.call(document.body.children, function (child) {

                if (child === node) return;

                child.setAttribute("inert", "");
                child.setAttribute("data-ce-gate-inert", "1");

            });

        }

        catch (error) { /* older browser: the hidden page is enough */ }

    }

    function releaseInert() {

        try {

            Array.prototype.forEach.call(document.querySelectorAll("[data-ce-gate-inert]"), function (child) {

                child.removeAttribute("inert");
                child.removeAttribute("data-ce-gate-inert");

            });

        }

        catch (error) { /* nothing was set */ }

    }

    function celebrate(name, email) {

        const line = $("#ceDone p");
        const small = $("#ceDone small");
        const first = String(name || "").split(" ")[0];

        if (line) line.textContent = first ? t("welcome", { name: first }) : t("welcomePlain");
        if (small) small.textContent = email ? t("signedAs", { email: email }) : "";

        const done = $("#ceDone");

        if (done) done.removeAttribute("hidden");

        setBusy(false);
        message("", "");

        setTimeout(function () { close(true); }, 900);

    }

    function close(silent) {

        if (!node) return;

        const finishing = node;

        if (silent) { detach(); return; }

        finishing.classList.add("is-leaving");

        setTimeout(detach, 400);

    }

    /* Google's chooser sheet and Google's own One Tap box live on <body>,
       outside the gate. A sign-in that finishes while either is open used
       to leave a fixed, full-screen layer (a dimmed sheet, or Google's
       prompt) over the page until the learner reloaded: the page looked
       blank and out of place. They leave with the gate. */
    function clearOverlays() {

        ["ce-google-sheet", "credential_picker_container"].forEach(function (id) {

            try {

                const el = document.getElementById(id);

                if (el && el.parentNode) el.parentNode.removeChild(el);

            }

            catch (error) { /* nothing to remove */ }

        });

    }

    function detach() {

        if (node && node.parentNode) node.parentNode.removeChild(node);

        node = null;

        clearOverlays();

        if (resendTimer) { clearInterval(resendTimer); resendTimer = null; }

        document.documentElement.classList.remove("ce-gate-locked");
        document.documentElement.classList.add("ce-gate-open");

        releaseInert();

        const pass = readPass();

        const user = pass ? { name: pass.name, email: pass.email, kind: pass.kind } : null;

        try {

            if (user && window.Auth && Auth.current && Auth.current()) {
                document.dispatchEvent(new CustomEvent("eb:auth", { detail: { signedIn: true, user: user } }));
            }

            document.dispatchEvent(new CustomEvent("eb:gate", { detail: { signedIn: true, user: user } }));

        }

        catch (error) { /* the page keeps working */ }

        unlocking = false;

        /* In the tools mode the page was drawn behind the sheet: it is
           already there, so nothing has to be redrawn. */
        if (mode() === "tools") checkRoute(true);

    }

    function closeSheet() {

        if (!allowClose) return;

        close(false);

        /* "Not now" takes the visitor back to the open page instead of
           leaving them on a tool they cannot use. */
        if (mode() === "tools") {

            const target = "#home";

            if (String(location.hash || "") !== target) {

                try { location.hash = target; } catch (error) { /* older browser */ }

            }

        }

    }

    function mount(asOverlay) {

        if (node) return node;

        overlayMode = !!asOverlay;

        allowClose = !!asOverlay;

        node = build();

        document.body.appendChild(node);

        if (!asOverlay) lock();

        bind();

        step("login");

        mountGoogle();

        if (inAppBrowser()) hint(t("inapp"));

        if (!emailEnabled()) {

            /* Google creates the account on the way in, so there is no
               separate sign-up to offer and no password to reset. */
            const only = node.querySelector(".ce-gate-email-only");

            if (only) only.setAttribute("hidden", "hidden");

            const foot = node.querySelector('[data-step="login"] .ce-gate-foot');

            if (foot) foot.setAttribute("hidden", "hidden");

        }

        return node;

    }

    /* ----------------------------------------------------------
       The website's own routes (index.html is a single page app)
    ---------------------------------------------------------- */

    function routeName() {

        return String(location.hash || "").replace(/^#\/?/, "").split("?")[0].toLowerCase();

    }

    function routeNeedsAccount(route) {

        if (!route) return false;

        return TOOL_ROUTES.indexOf(route) !== -1;

    }

    let checking = false;

    function checkRoute(quiet) {

        if (mode() !== "tools") return;

        if (checking) return;

        checking = true;

        try {

            const route = routeName();

            const needs = routeNeedsAccount(route);

            const signed = !!readPass();

            if (needs && !signed) {

                if (!node) mount(true);

            }

            else if (node && !busy) {

                detach();

            }

        }

        finally { checking = false; }

    }

    /* The app changes the address with history.replaceState, which fires
       nothing: it is wrapped here so a tool route raises the sheet the
       moment it is reached, however it was reached. */
    function watchRoutes() {

        try {

            const replace = history.replaceState;

            history.replaceState = function () {

                const result = replace.apply(this, arguments);

                setTimeout(function () { checkRoute(); }, 0);

                return result;

            };

        }

        catch (error) { /* the listeners below still cover it */ }

        window.addEventListener("hashchange", function () { checkRoute(); });
        window.addEventListener("popstate", function () { checkRoute(); });

        checkRoute(true);

    }

    /* ----------------------------------------------------------
       Start
    ---------------------------------------------------------- */

    function start() {

        if (mounted) return;

        mounted = true;

        unlocking = false;

        const where = mode();

        if (where === "off") { scheduleNudge(); return; }

        try {

            if (where === "wall") {

                const pass = readPass();

                if (pass) {

                    /* Signed in on this device already: open straight away and
                       check the session with the server in the background. */
                    setTimeout(refresh, 1400);

                    return;

                }

                mount(false);

                if (window.Auth && Auth.credential && Auth.credential()) { googleSignedIn(); return; }

                if (window.Auth && Auth.restore) {

                    message(t("checking"), "");

                    Auth.restore().then(function (ok) { if (!ok) message("", ""); }).catch(function () { message("", ""); });

                }

                return;

            }

            /* tools: the page is open, its tools are not */
            watchRoutes();

            if (!readPass()) setTimeout(refresh, 1600);

        }

        catch (error) {

            /* A broken wall must never leave a blank site. */
            document.documentElement.classList.remove("ce-gate-locked");

            try { if (node && node.parentNode) node.parentNode.removeChild(node); } catch (inner) { /* gone */ }

            node = null;

        }

    }

    /* Is the session on this device still real? Only the server says no. */
    function refresh() {

        const pass = readPass();

        if (!pass || !pass.token) return;

        call("session", { token: pass.token }).then(function (data) {

            savePass({ token: pass.token, email: data.email || pass.email, name: data.name || pass.name, kind: pass.kind });

        }).catch(function (error) {

            if (error.message === "expired" || error.message === "bad_token") {

                dropPass();

                if (mode() === "tools") { checkRoute(); return; }

                window.location.reload();

            }

        });

    }

    function inAppBrowser() {

        const ua = String(navigator.userAgent || "");

        return /(FBAN|FBAV|FB_IAB|Instagram|Line\/|Twitter|MicroMessenger|Snapchat|Pinterest)/i.test(ua) || /; wv\)/i.test(ua);

    }

    function onAuthEvent(event) {

        const detail = (event && event.detail) || {};

        if (detail.signedIn === false) {

            dropPass();

            if (!node && mode() !== "off") { mounted = false; start(); }

            return;

        }

        if (detail.signedIn === true && node) googleSignedIn();

    }

    /* ---- the first decision, while the page is still parsing ---- */

    const where = mode();

    if (where === "wall" && !readPass()) lock();

    if (where === "wall") {

        setTimeout(function () {

            if (!mounted && document.documentElement.classList.contains("ce-gate-locked")) {
                document.documentElement.classList.remove("ce-gate-locked");
            }

        }, 6000);

    }

    document.addEventListener("eb:auth", onAuthEvent);

    if (document.readyState === "loading") {

        document.addEventListener("DOMContentLoaded", start, { once: true });

    }

    else {

        start();

    }


    /* ----------------------------------------------------------
       The reminder: one slim line, now and then, never in the way.
       It waits until the visitor has actually used the site (45s and
       past the first screen), never appears to someone signed in, and
       comes back at most once every five days.
    ---------------------------------------------------------- */

    const NUDGE_KEY = "eb.gate.nudge.v1";

    const NUDGE_AFTER = 45;

    const NUDGE_EVERY = 5;

    const NUDGE_SCROLL = 600;

    let nudgeNode = null;

    function nudgeDue() {

        if (node || nudgeNode) return false;

        if (readPass()) return false;

        if (ALWAYS_OPEN.indexOf(PAGE) !== -1) return false;

        try {

            const at = Number(localStorage.getItem(NUDGE_KEY) || 0);

            if (at && Date.now() - at < NUDGE_EVERY * 86400000) return false;

        }

        catch (error) { /* private mode */ }

        return true;
    }

    function closeNudge() {

        if (!nudgeNode) return;

        try { nudgeNode.parentNode.removeChild(nudgeNode); } catch (error) { /* gone */ }

        nudgeNode = null;
    }

    function showNudge() {

        if (!nudgeDue()) return;

        const bar = document.createElement("div");

        bar.className = "ce-nudge";

        bar.setAttribute("role", "region");

        bar.innerHTML =
            '<span class="ce-nudge-text">' + escapeHtml(t("nudgeText")) + "</span>" +
            '<button class="ce-nudge-go" type="button">' + escapeHtml(t("nudgeCta")) + "</button>" +
            '<button class="ce-nudge-x" type="button" aria-label="' + escapeHtml(t("nudgeClose")) + '">\u00d7</button>';

        document.body.appendChild(bar);

        nudgeNode = bar;

        try { localStorage.setItem(NUDGE_KEY, String(Date.now())); } catch (error) { /* private mode */ }

        bar.querySelector(".ce-nudge-go").addEventListener("click", function () { closeNudge(); if (!node) mount(true); });

        bar.querySelector(".ce-nudge-x").addEventListener("click", closeNudge);
    }

    function scheduleNudge() {

        if (!nudgeDue()) return;

        setTimeout(function () {

            if (!nudgeDue()) return;

            if (document.visibilityState && document.visibilityState !== "visible") return;

            const past = function () { return (window.scrollY || 0) > NUDGE_SCROLL; };

            if (past()) { showNudge(); return; }

            const onScroll = function () {

                if (!past()) return;

                window.removeEventListener("scroll", onScroll);

                showNudge();
            };

            window.addEventListener("scroll", onScroll, { passive: true });

        }, NUDGE_AFTER * 1000);
    }

    window.EBGate = {

        mode: mode,

        isUnlocked: function () { return !document.documentElement.classList.contains("ce-gate-locked"); },

        user: function () { return readPass(); },

        open: function () { if (!node) mount(true); },

        signOut: function () {

            const pass = readPass();

            if (pass && pass.token) { try { call("signOut", { token: pass.token }); } catch (error) { /* local only */ } }

            dropPass();

            if (window.Auth && Auth.signOut) Auth.signOut();

        }

    };

})();
