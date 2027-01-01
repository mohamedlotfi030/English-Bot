/* ==========================================================
   English-Bot
   ui.js
   Pages, navigation, theme, language and the mobile sidebar.

   Every visible string comes from I18N.t(), so the whole
   interface can be English or Arabic. The learner's own content
   (English words, sentences, definitions) is never translated.
========================================================== */

"use strict";

const UI = (() => {

    const PAGES = [

        "home", "checker", "vocabulary", "dictionary",

        "favorites", "history", "progress", "quiz", "phrases",

        "placement", "contact", "support", "settings",

        "sessions", "suggestions", "profile", "report"

    ];

    const VERSION = "9.9.0";

    let currentPage = "home";

    let typedSentence = "";

    function el(id) {

        return document.getElementById(id);

    }

    function escapeHtml(value) {

        return (typeof WordView !== "undefined" && WordView) ? WordView.escapeHtml(value) : String(value || "");

    }

    function t(key, vars) {

        return I18N.t(key, vars);

    }

    /* ======================================================
       Language
    ====================================================== */

    function applyLanguage() {

        I18N.apply();

        const privacyLink = document.querySelector('.footer a[href*="privacy.html"]');

        if (privacyLink) privacyLink.textContent = t("footer.privacy");

        const cookiesLink = document.querySelector('.footer a[href*="cookies.html"]');

        if (cookiesLink) cookiesLink.textContent = t("footer.cookies");

        if (typeof refreshSessionBanner === "function") refreshSessionBanner();

        document.querySelectorAll(".nav-item").forEach(item => {

            const label = item.querySelector("span");

            if (label) label.textContent = t("nav." + item.dataset.page);
        });

        // The wordmark stays Latin in both languages; only the tagline
        // under it follows the interface language.
        const homeLogoLabel = document.getElementById("homeLogo");

        if (homeLogoLabel) {

            homeLogoLabel.setAttribute("aria-label",

                "Consistency English — " + t(I18N.isRtl() ? "nav.home" : "nav.home"));
        }

        const logoSmall = document.querySelector(".logo small");

        if (logoSmall) {

            logoSmall.textContent = I18N.isRtl() ? "تعلّم اللغة الإنجليزية" : "Learn English";

            logoSmall.setAttribute("lang", I18N.isRtl() ? "ar" : "en");
        }

        const footerRights = document.querySelector(".footer [data-footer='rights']");

        if (footerRights) {

            footerRights.textContent = t("footer.rights");

            // The copyright line is Arabic in the original markup; in the
            // English interface it must read left to right.
            if (I18N.isRtl()) {

                footerRights.setAttribute("dir", "rtl");

                footerRights.setAttribute("lang", "ar");
            }

            else {

                footerRights.removeAttribute("dir");

                footerRights.removeAttribute("lang");
            }
        }

        const footerContact = document.querySelector(".footer [data-page='contact']");

        if (footerContact) footerContact.textContent = t("footer.contact");

        const footerSupport = document.querySelector(".footer [data-page='support']");

        if (footerSupport) footerSupport.textContent = t("nav.support");

        // The account button carries the profile name in its label; repaint it
        // here so it follows the language like every other control.
        paintAccountButton();

        const title = el("pageTitle");

        const subtitle = el("pageSubtitle");

        if (title) title.textContent = t("page." + currentPage + ".title");

        if (subtitle) subtitle.textContent = t("page." + currentPage + ".sub");

    }

    /* ======================================================
       Navigation
    ====================================================== */

    /* The Progress tab is added here rather than in index.html so the
       navigation, the route table and the page all live in one file. */
    function addNavItem(menu, page, icon, afterPage) {

        if (menu.querySelector('.nav-item[data-page="' + page + '"]')) return;

        const anchor = menu.querySelector('.nav-item[data-page="' + afterPage + '"]');

        const item = document.createElement("button");

        item.className = "nav-item";

        item.dataset.page = page;

        item.innerHTML = '<i class="fa-solid ' + icon + '" aria-hidden="true"></i> <span>' + t("nav." + page) + "</span>";

        if (anchor && anchor.nextSibling) menu.insertBefore(item, anchor.nextSibling);

        else menu.appendChild(item);

        item.addEventListener("click", () => loadPage(page));

    }

    /* The header button shows the learner's own face once Google says who
       they are, and a plain head otherwise. */
    function paintAccountButton() {

        const button = document.getElementById("accountBtn");

        if (!button) return;

        const who = (window.Auth && Auth.current()) || null;

        if (who && who.picture) {

            button.innerHTML = '<img class="account-avatar" src="' + escapeHtml(who.picture) + '" alt="">';

        } else if (who && who.name) {

            button.innerHTML = '<span class="account-initial">' + escapeHtml(String(who.name).trim().charAt(0).toUpperCase()) + "</span>";

        } else {

            button.innerHTML = '<i class="fa-solid fa-user" aria-hidden="true"></i>';
        }

        button.setAttribute("aria-label", t("nav.profile"));

        button.title = t("nav.profile");
    }

    function ensureProgressNav() {

        const menu = document.querySelector(".sidebar .menu");

        if (!menu) return;

        // The menu is the six places a learner works in. Everything that is
        // the learner's own record (favourites, history, progress, report)
        // lives inside the profile now, and support lives in the footer.
        addNavItem(menu, "sessions", "fa-video", "dictionary");

        // Settings was dropped from the menu in 9.8.0 and had no other
        // way in; it comes back at the end of the menu.
        addNavItem(menu, "settings", "fa-gear", "support");

        // The profile is the learner's own corner, reached from the account
        // button in the header rather than the menu.
        let account = document.getElementById("accountBtn");

        if (!account) {

            const right = document.querySelector(".header .header-right");

            if (right) {

                account = document.createElement("button");

                account.className = "icon-btn account-btn";

                account.id = "accountBtn";

                account.dataset.page = "profile";

                account.innerHTML = '<i class="fa-solid fa-user" aria-hidden="true"></i>';

                right.appendChild(account);
            }
        }

        paintAccountButton();

        document.addEventListener("eb:auth", paintAccountButton);

        document.addEventListener("eb:auth", () => {

            if (currentPage === "profile") {

                const page = el("content");

                if (page) renderProfile(page);
            }
        });


        // Keep the version stamp honest even when index.html is older.
        const stamp = document.querySelector(".sidebar-footer small");

        if (stamp && typeof VERSION !== "undefined") stamp.textContent = "Version " + VERSION + " · 24 Dec 2026";

    }

    function bindNavigation() {

        ensureProgressNav();

        document.querySelectorAll(".nav-item").forEach(item => {

            item.addEventListener("click", () => {

                // The books and phonics pages are their own documents,
                // outside the app shell.
                if (item.dataset.page === "books") { location.href = "./books.html"; return; }

                if (item.dataset.page === "phonetics") { location.href = "./phonetics.html"; return; }

                // The roleplay page is its own document too.
                if (item.dataset.page === "roleplay") { location.href = "./roleplay.html"; return; }

                loadPage(item.dataset.page);
            });

        });

        // The account button in the header opens the profile.
        const accountBtn = el("accountBtn");

        if (accountBtn) {

            accountBtn.addEventListener("click", () => {

                /* No wall: the account screen opens when the learner asks for
                   something that needs one, and the icon is that door. */
                const who = (window.Auth && Auth.current) ? Auth.current() : null;

                if (!who && window.EBGate && EBGate.open) { EBGate.open(); return; }

                loadPage("profile");
            });
        }

        // A hand-typed or shared link (#favorites, #history) still lands on
        // the right section, including when it changes after boot.
        window.addEventListener("hashchange", () => {

            const page = String(location.hash || "").replace(/^#\/?/, "");

            if (!page || PAGES.indexOf(page) === -1) return;

            if (page === currentPage) return;

            loadPage(page);
        });

        const menuBtn = el("menuBtn");

        const overlay = el("overlay");

        const sidebar = el("sidebar");

        if (menuBtn && sidebar) {

            menuBtn.addEventListener("click", () => {

                sidebar.classList.toggle("active");

                if (overlay) overlay.classList.toggle("active");

            });

        }

        // The privacy and cookies pages sit outside the app; the footer links to them.
        const footer = document.querySelector(".footer");

        if (footer && !footer.querySelector('a[href*="privacy.html"]')) {

            const row = document.createElement("p");

            row.className = "footer-legal";

            row.innerHTML =

                '<a class="footer-link" href="./privacy.html">' + escapeHtml(t("footer.privacy")) + "</a>" +

                '<span aria-hidden="true"> · </span>' +

                '<a class="footer-link" href="./cookies.html">' + escapeHtml(t("footer.cookies")) + "</a>";

            footer.appendChild(row);

        }

        document.querySelectorAll(".footer [data-page]").forEach(link => {

            link.addEventListener("click", event => {

                event.preventDefault();

                loadPage(link.dataset.page);

            });

        });

        if (overlay) {

            overlay.addEventListener("click", () => {

                if (sidebar) sidebar.classList.remove("active");

                overlay.classList.remove("active");

                WordSheet.close();

            });

        }

        document.addEventListener("keydown", event => {

            if (event.key === "Escape") {

                if (WordSheet.isOpen()) WordSheet.close();

                if (sidebar) sidebar.classList.remove("active");

                if (overlay) overlay.classList.remove("active");

            }

        });

        const themeBtn = el("themeBtn");

        if (themeBtn) themeBtn.addEventListener("click", toggleTheme);

        // The wordmark is the way home, in both languages.
        const homeLogo = el("homeLogo");

        if (homeLogo) {

            homeLogo.addEventListener("click", event => {

                event.preventDefault();

                loadPage("home");
            });
        }

        const langBtn = el("langBtn");

        if (langBtn) {

            langBtn.addEventListener("click", () => {

                // Remember an open word card so it comes back in the
                // other language instead of disappearing.
                const open = (typeof WordSheet !== "undefined" && WordSheet.isOpen() && WordSheet.current)

                    ? WordSheet.current()

                    : null;

                WordSheet.close();

                const ok = I18N.toggle();

                if (ok === false) return;

                if (open && typeof WordSheet !== "undefined") {

                    WordSheet.open(open.word, open.level, open.pos, open.options);

                }

            });
        }

    }

    function closeSidebar() {

        const sidebar = el("sidebar");

        const overlay = el("overlay");

        if (sidebar) sidebar.classList.remove("active");

        if (overlay) overlay.classList.remove("active");

    }

    /* ======================================================
       Theme
    ====================================================== */

    const ACCENTS = [

        { id: "blue", color: "#5AA9F0" },

        { id: "mauve", color: "#B07CF0" },

        { id: "green", color: "#35C07A" },

        { id: "navy", color: "#2F6FB5" },

        { id: "maroon", color: "#B23A48" },

        { id: "teal", color: "#21B6A8" },

        { id: "fekrah", color: "#D49B27" }

    ];

    /** Swap only the brand colours; light/dark is a separate switch. */
    function applyAccent(accent) {

        const id = ACCENTS.some(item => item.id === accent) ? accent : "blue";

        if (id === "blue") document.documentElement.removeAttribute("data-accent");

        else document.documentElement.setAttribute("data-accent", id);

    }

    function applyTheme(theme) {

        document.body.classList.toggle("light", theme === "light");

        const icon = el("themeBtn") && el("themeBtn").querySelector("i");

        if (icon) {

            icon.className = theme === "light"

                ? "fa-solid fa-sun"

                : "fa-solid fa-moon";

        }

    }

    /* The new theme is revealed inside a circle that grows from the
       toggle button until it covers the screen (View Transitions). Browsers
       without it, and reduced-motion users, switch exactly as before. */
    function wipeTheme(origin, apply) {

        let reduce = false;

        try { reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) {}

        if (reduce) return false;

        if (typeof document.startViewTransition !== "function") return false;

        if (!origin || typeof origin.getBoundingClientRect !== "function") return false;

        const rect = origin.getBoundingClientRect();

        if (!rect.width && !rect.height) return false;

        const cx = rect.left + rect.width / 2;

        const cy = rect.top + rect.height / 2;

        const w = window.innerWidth;

        const h = window.innerHeight;

        const radius = Math.ceil(Math.hypot(Math.max(cx, w - cx), Math.max(cy, h - cy)));

        let transition;

        try { transition = document.startViewTransition(apply); } catch (e) { return false; }

        transition.ready.then(() => {

            document.documentElement.animate(

                { clipPath: [`circle(0px at ${cx}px ${cy}px)`, `circle(${radius}px at ${cx}px ${cy}px)`] },

                { duration: 850, easing: "cubic-bezier(0.22, 0.61, 0.36, 1)", pseudoElement: "::view-transition-new(root)" }

            );

        }).catch(() => {});

        return true;

    }

    function toggleTheme(event) {

        const settings = loadSettings();

        settings.theme = settings.theme === "light" ? "dark" : "light";

        saveSettings(settings);

        const origin = (event && event.currentTarget) || el("themeBtn");

        if (!wipeTheme(origin, () => applyTheme(settings.theme))) applyTheme(settings.theme);

    }

    /* ======================================================
       Router
    ====================================================== */

    function loadPage(page, options) {

        // A paper is running in exam focus mode: the page stays put until
        // it is finished or cancelled, whatever was clicked, linked or
        // reached with the back button.
        if (page !== "placement" && typeof PlacementFocus !== "undefined" && PlacementFocus.isBlocking()) {

            PlacementFocus.blockedNavigation();

            return;
        }

        if (PAGES.indexOf(page) === -1) page = "home";

        /* أي صفحة جديدة: نور ترجع تطفو. تقرير الحساب بس هو اللي بيسندها. */
        if (typeof CECompanion !== "undefined" && CECompanion.park) CECompanion.park(false);

        // Favourites, history, progress and the weekly report are the
        // learner's own record now: they open inside the profile, on the
        // matching section, so old links never dead-end.
        if (["favorites", "history", "progress", "report"].indexOf(page) > -1) {

            profileSection = page;

            page = "profile";
        }

        const input = el("userInput");

        if (input) typedSentence = input.value;

        if (currentPage === "placement" && page !== "placement" &&

            typeof Placement !== "undefined") {

            Placement.stop();
        }

        currentPage = page;

        // The page scrolls as a document now, so a new page starts at the top.
        try { window.scrollTo(0, 0); } catch (error) { /* nothing to scroll */ }

        document.querySelectorAll(".nav-item").forEach(item => {

            item.classList.toggle("active", item.dataset.page === page);

        });

        const title = el("pageTitle");

        const subtitle = el("pageSubtitle");

        if (title) title.textContent = t("page." + page + ".title");

        if (subtitle) subtitle.textContent = t("page." + page + ".sub");

        const settings = loadSettings();

        settings.lastPage = page;

        saveSettings(settings);

        if (String(location.hash || "").replace(/^#\/?/, "") !== page) {

            try { history.replaceState(null, "", "#" + page); } catch (error) { /* file:// */ }

        }

        closeSidebar();

        refreshSessionBanner();

        // A page render must never leave the learner with an empty
        // screen. If one throws, the previous screen is put back and a
        // message says what happened.
        const content = el("content");

        const snapshot = content ? content.innerHTML : "";

        try {

            render(page);

        }

        catch (error) {

            if (content) content.innerHTML = snapshot;

            if (typeof showToast === "function") showToast(t("common.page_failed"), "error");

        }

        if (!options || options.scroll !== false) scrollPageTop("instant");

    }

    /** Redraw the current page (used when the language changes). */
    function refresh() {

        // keep what is being typed: the page is about to be redrawn
        const input = el("userInput");

        if (input) typedSentence = input.value;

        const message = el("contactMessage") ? el("contactMessage").value : "";

        const email = el("contactEmail") ? el("contactEmail").value : "";

        applyLanguage();

        render(currentPage);

        if (el("contactMessage")) {

            el("contactMessage").value = message;

            el("contactMessage").dispatchEvent(new Event("input"));

            el("contactEmail").value = email;

        }

    }

    /* ======================================================
       Pages
    ====================================================== */

    function render(page) {

        const content = el("content");

        if (!content) return;

        switch (page) {

            case "checker": renderChecker(content); break;

            case "vocabulary": renderVocabulary(content); break;

            case "dictionary": renderDictionary(content); break;

            case "favorites": renderFavorites(content); break;

            case "history": renderHistory(content); break;

            case "progress": renderProgress(content); break;

            case "quiz": renderQuiz(content); break;

            case "phrases": renderPhrases(content); break;

            case "placement": renderPlacement(content); break;

            case "contact": renderContact(content); break;

            case "support": renderSupport(content); break;

            case "settings": renderSettings(content); break;

            case "sessions": renderSessions(content); break;

            case "suggestions": renderSuggestions(content); break;

            case "profile": renderProfile(content); break;

            case "report": renderReport(content); break;

            default: renderHome(content);

        }

    }

    /* ======================================================
       Home
    ====================================================== */

    function streakBlockHtml(streak) {

        const active = streak.count > 0;

        const week = streak.week || [];

        const boxes = week.map(item =>

            `<span class="streak-day${item.active ? " is-on" : ""}" title="${escapeHtml(item.day)}"></span>`

        ).join("");

        return `

            <div class="streak-wrap">

                <div class="streak-box${active ? " is-active" : ""}" title="${escapeHtml(Daily.streakLabel(streak))}">

                    <span class="streak-flame" aria-hidden="true"><i class="fa-solid ${active ? "fa-fire" : "fa-seedling"}"></i></span>

                    <span class="streak-count">${active ? streak.count : 0}</span>

                    <span class="streak-label">${escapeHtml(Daily.streakLabel(streak))}</span>

                    <span class="streak-best">${escapeHtml(t("streak.best", { n: streak.best || 0 }))}</span>

                </div>

                ${week.length ? `<div class="streak-week" aria-label="${escapeHtml(t("streak.week"))}">${boxes}</div>` : ""}

                ${streak.keepable ? `<p class="streak-keep"><i class="fa-solid fa-fire" aria-hidden="true"></i> ${escapeHtml(t("streak.keep"))}</p>` : ""}

            </div>

        `;

    }

    /** Before the level test there are no daily words: ask for the test. */
    function dailyLockedHtml() {

        return `

            <section class="card daily-card daily-locked" id="dailyCard">

                <div class="daily-head">

                    <div>

                        <h2><i class="fa-solid fa-calendar-day" aria-hidden="true"></i> ${escapeHtml(t("daily.title"))}</h2>

                        <p class="hint">${escapeHtml(t("daily.locked.sub"))}</p>

                    </div>

                </div>

                <p class="daily-locked-line">${escapeHtml(t("daily.locked.line"))}</p>

                <button class="btn btn-primary" id="dailyGoTest" type="button">

                    <i class="fa-solid fa-ranking-star" aria-hidden="true"></i> ${escapeHtml(t("daily.locked.button"))}

                </button>

            </section>

        `;

    }

    function dailyCardHtml() {

        if (!Daily.levelKnown()) return dailyLockedHtml();

        const state = Daily.today();

        const streak = (typeof streakSummary === "function") ? streakSummary() : Daily.currentStreak();

        const done = state.words.filter(item => state.known.indexOf(item.word) > -1).length;

        const complete = done >= state.words.length;

        return `

            <section class="card daily-card" id="dailyCard">

                <div class="daily-head">

                    <div>

                        <h2><i class="fa-solid fa-calendar-day" aria-hidden="true"></i> ${escapeHtml(t("daily.title"))}</h2>

                        <p class="hint">${escapeHtml(t("daily.sub"))}</p>

                    </div>

                    ${streakBlockHtml(streak)}

                </div>

                <ul class="daily-list">

                    ${state.words.map(item => {

                        const known = state.known.indexOf(item.word) > -1;

                        return `

                        <li class="daily-item${known ? " is-known" : ""}">

                            <button class="daily-word" data-word="${escapeHtml(item.word)}" data-level="${escapeHtml(item.level)}" data-pos="${escapeHtml(item.pos || "")}">

                                <span class="daily-word-text">${escapeHtml(item.word)}</span>

                                <span class="level-badge level-${item.level.toLowerCase()}">${escapeHtml(item.level)}</span>

                            </button>

                            <button class="daily-known" data-known="${escapeHtml(item.word)}"

                                    aria-pressed="${known ? "true" : "false"}">

                                <i class="fa-solid ${known ? "fa-circle-check" : "fa-circle"}" aria-hidden="true"></i>

                                <span>${escapeHtml(known ? t("daily.marked") : t("daily.mark"))}</span>

                            </button>

                        </li>`;

                    }).join("")}

                </ul>

                <p class="daily-foot hint" id="dailyFoot">

                    ${escapeHtml(complete ? t("daily.done") : t("daily.progress", { done, total: state.words.length }))}

                </p>

                <p class="hint daily-level">${escapeHtml(t("daily.level_line", {

                    levels: Daily.pickLevels().join(" · ")

                }))}</p>

                <p class="hint daily-tap">${escapeHtml(t("daily.tap"))}

                    ${streak.count ? escapeHtml(t("daily.streak_keep")) : escapeHtml(t("daily.streak_started"))}</p>

            </section>

        `;

    }

    function bindDaily() {

        const card = el("dailyCard");

        if (!card) return;

        const goTest = card.querySelector("#dailyGoTest");

        if (goTest) {

            goTest.addEventListener("click", () => loadPage("placement"));

            return;

        }

        card.querySelectorAll("[data-word]").forEach(button => {

            button.addEventListener("click", () => {

                WordSheet.open(button.dataset.word, button.dataset.level, button.dataset.pos);

            });

        });

        card.querySelectorAll("[data-known]").forEach(button => {

            button.addEventListener("click", () => {

                Daily.toggleKnown(button.dataset.known);

                const holder = el("dailyCard");

                if (!holder) return;

                const wrapper = document.createElement("div");

                wrapper.innerHTML = dailyCardHtml();

                holder.replaceWith(wrapper.firstElementChild);

                bindDaily();

            });

        });

    }

    /* Home, 9.9.0 — a landing page, not a tool page.

       The old home opened with a sentence box, so the site read as a
       grammar checker with some pages hidden behind it, and nothing on
       the page asked for an account. This one answers the three
       questions a first visit actually asks — what is this, what is
       inside it, why should I make an account — and puts the real
       Google button in two places: the hero and the account section.

       Nothing here is decoration: every card opens a page that already
       exists, the sentence box runs the same check as the Grammar tab,
       and the daily card is the same card the learner sees on their own
       page. The plain-HTML copy in index.html mirrors this for a
       crawler or a browser without JavaScript. */

    let homeAuthBound = false;

    /* The account the home page was last drawn for, so a repeated sign-in
       event cannot redraw it in a loop. */
    let homeAuthState = "";

    /** The sign-in block: the Google button, or who is already signed in. */
    function homeAccountHtml() {

        const who = (window.Auth && Auth.current) ? Auth.current() : null;

        if (who) {

            const rawFirst = String(who.name || "").trim().split(/\s+/)[0] || "";
            // "mariam" -> "Mariam": the greeting always shows a capital first letter.
            const first = rawFirst ? rawFirst.charAt(0).toLocaleUpperCase() + rawFirst.slice(1) : "";

            // The level the learner already has: the account's copy first,
            // then the one this device saved from the test.
            const account = (typeof AccountLevel !== "undefined" && AccountLevel && AccountLevel.local)
                ? AccountLevel.local()
                : null;

            const device = (typeof getLevelResult === "function") ? getLevelResult() : null;

            const level = (account && account.level) || (device && device.level) || "";

            return `

                <div class="hv2-acct is-in">

                    <p class="hv2-acct-label">${escapeHtml(t("home.v2.signed.welcome", { name: first }))}</p>

                    <p class="hv2-acct-note">${level
                        ? escapeHtml(t("home.v2.signed.level", { level: level }))
                        : escapeHtml(t("home.v2.signed.nolevel"))}</p>

                    <div class="hv2-acct-actions">

                        ${level
                            ? `<button class="btn btn-primary" type="button" data-scroll="dailyCard">${escapeHtml(t("home.v2.signed.continue"))}</button>`
                            : `<button class="btn btn-primary" type="button" data-page="placement">${escapeHtml(t("home.v2.signed.take"))}</button>`}

                        <button class="btn btn-secondary" type="button" data-page="profile">${escapeHtml(t("home.v2.signed.profile"))}</button>

                    </div>

                    <p class="hv2-acct-note">${escapeHtml(t("home.v2.signed.note"))}</p>

                </div>

            `;
        }

        return `

            <div class="hv2-acct">

                <p class="hv2-acct-label">${escapeHtml(t("home.v2.guestLabel"))}</p>

                <div class="hv2-acct-actions">

                    <button class="btn btn-primary" type="button" data-page="placement">${escapeHtml(t("home.v2.guestCta"))}</button>

                </div>

                <div class="hv2-google" data-google></div>

                <p class="hv2-acct-note">${escapeHtml(t("home.v2.guestNote"))}</p>

            </div>

        `;
    }

    /** Draws the official Google button into every slot on the page. */
    function mountHomeSignIn(content) {

        const slots = content.querySelectorAll("[data-google]");

        if (!slots.length) return;

        if (!window.Auth || !Auth.renderButton) {

            slots.forEach(slot => { slot.innerHTML = ""; });

            return;
        }

        slots.forEach(slot => {

            Auth.renderButton(slot).catch(() => {

                // Google's script did not load. Leave a real way in instead of
                // a hole: the Books page mounts the same button and retries.
                slot.innerHTML = `<a class="hv2-gbtn" href="./books.html">${escapeHtml(t("home.v2.googleFallback"))}</a>`;
            });
        });
    }

    function renderHome(content) {

        const totalWords = Object.keys((window.VOCAB_DATA && window.VOCAB_DATA.levels) || {})

            .reduce((sum, key) => sum + window.VOCAB_DATA.levels[key].length, 0);

        const totalLabel = totalWords.toLocaleString("en-US");

        /* The six tools, in the order a learner meets them. A card either
           opens a page, scrolls to the daily card, or links to the books. */
        const features = [

            { go: "page", value: "checker", icon: "fa-spell-check", key: "grammar" },

            { go: "page", value: "vocabulary", icon: "fa-graduation-cap", key: "vocab" },

            { go: "page", value: "phonetics", icon: "fa-ear-listen", key: "sound" },

            { go: "link", value: "./vocab.html", icon: "fa-images", key: "pictures" },

            { go: "page", value: "placement", icon: "fa-ranking-star", key: "level" },

            { go: "scroll", value: "dailyCard", icon: "fa-calendar-day", key: "daily" },

            { go: "link", value: "./books.html", icon: "fa-book-open", key: "books" }
        ];

        const featuresHtml = features.map(item => {

            const inner = `

                <span class="hv2-fic"><i class="fa-solid ${item.icon}" aria-hidden="true"></i></span>

                <h3>${escapeHtml(t("home.v2.feat." + item.key + ".title"))}</h3>

                <p>${escapeHtml(t("home.v2.feat." + item.key + ".text"))}</p>

                <span class="hv2-open">${escapeHtml(t("home.v2.open"))} <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></span>

            `;

            if (item.go === "link") return `<a class="card hv2-feat" href="${item.value}">${inner}</a>`;

            const target = item.go === "scroll" ? `data-scroll="${item.value}"` : `data-page="${item.value}"`;

            return `<div class="card hv2-feat" role="button" tabindex="0" ${target}>${inner}</div>`;
        }).join("");

        const steps = [1, 2, 3].map(number => `

            <li>

                <span class="hv2-step-n" aria-hidden="true">${number}</span>

                <div>

                    <strong>${escapeHtml(t("home.v2.steps." + number + ".title"))}</strong>

                    <p>${escapeHtml(t("home.v2.steps." + number + ".text"))}</p>

                </div>

            </li>

        `).join("");

        content.innerHTML = `


            <section class="hero hv2-hero">

                <div class="hv2-stage" id="hv2Stage" aria-hidden="true">
                    <div class="hv2-model hv2-model--omar" data-model="omar"></div>
                    <div class="hv2-model hv2-model--yara" data-model="yara"></div>
                </div>

                <div class="hv2-copy">

                    <h2>${escapeHtml(t("home.v2.title"))}</h2>

                    <p class="hv2-sub">${escapeHtml(t("home.v2.sub2"))}</p>

                    ${homeAccountHtml()}

                    <p class="hv2-testnote">

                        <span>${escapeHtml(t("home.v2.test.line1"))}</span>

                        <span>${escapeHtml(t("home.v2.test.line2"))}</span>

                    </p>

                </div>

                <div class="hv2-preview">

                    <div class="hv2-fix">

                        <p class="hv2-line is-bad">

                            <span class="hv2-mark" aria-hidden="true"><i class="fa-solid fa-xmark"></i></span>

                            <span class="hv2-txt" dir="ltr" lang="en">${escapeHtml(t("home.v2.preview.bad"))}</span>

                        </p>

                        <p class="hv2-line is-good">

                            <span class="hv2-mark" aria-hidden="true"><i class="fa-solid fa-check"></i></span>

                            <span class="hv2-txt" dir="ltr" lang="en">${escapeHtml(t("home.v2.preview.good"))}</span>

                        </p>

                        <p class="hv2-fix-note">${escapeHtml(t("home.v2.preview.note"))}</p>

                    </div>

                </div>

            </section>

            <section class="hv2-below">

                <span class="hero-kicker"><i class="fa-solid fa-graduation-cap" aria-hidden="true"></i> ${escapeHtml(t("home.v2.kicker"))}</span>

                <div class="hv2-below-row">

                    <div class="hv2-word">

                        <span class="hv2-lvl">B1</span>

                        <b dir="ltr" lang="en">consistent</b>

                        <span class="hv2-ipa" dir="ltr" lang="en">/kənˈsɪstənt/</span>

                        <span class="hv2-ar">${escapeHtml(t("home.hero.sampleGloss"))}</span>

                    </div>

                    <ul class="hv2-proof">

                        <li>${escapeHtml(t("home.v2.proof.words", { total: totalLabel }))}</li>

                        <li>${escapeHtml(t("home.v2.proof.audio"))}</li>

                        <li>${escapeHtml(t("home.v2.proof.books"))}</li>

                    </ul>

                </div>

            </section>

            <section class="hv2-sec" id="hv2Inside">

                <div class="hv2-sec-head">

                    <h2>${escapeHtml(t("home.v2.inside.title"))}</h2>

                    <p>${escapeHtml(t("home.v2.inside.sub"))}</p>

                </div>

                <div class="hv2-grid">${featuresHtml}</div>

            </section>

            <section class="hv2-signup" id="hv2Signup">

                <div class="hv2-signup-copy">

                    <h2>${escapeHtml(t("home.v2.why.title"))}</h2>

                    <p class="hv2-lead">${escapeHtml(t("home.v2.why.sub"))}</p>

                    <ul class="hv2-reasons">

                        <li>

                            <span class="hv2-ric" aria-hidden="true"><i class="fa-solid fa-ranking-star"></i></span>

                            <div>

                                <strong>${escapeHtml(t("home.v2.why.1.title"))}</strong>

                                <p>${escapeHtml(t("home.v2.why.1.text"))}</p>

                            </div>

                        </li>

                        <li>

                            <span class="hv2-ric" aria-hidden="true"><i class="fa-solid fa-calendar-day"></i></span>

                            <div>

                                <strong>${escapeHtml(t("home.v2.why.2.title"))}</strong>

                                <p>${escapeHtml(t("home.v2.why.2.text"))}</p>

                            </div>

                        </li>

                        <li>

                            <span class="hv2-ric" aria-hidden="true"><i class="fa-solid fa-book-open"></i></span>

                            <div>

                                <strong>${escapeHtml(t("home.v2.why.3.title"))}</strong>

                                <p>${escapeHtml(t("home.v2.why.3.text"))}</p>

                            </div>

                        </li>

                    </ul>

                    <p class="hv2-fine">${escapeHtml(t("home.v2.why.note"))}</p>

                </div>

                <div class="card hv2-signup-card">

                    <h3>${escapeHtml(t("home.v2.signup.title"))}</h3>

                    <p class="hint">${escapeHtml(t("home.v2.signup.sub"))}</p>

                    ${homeAccountHtml()}

                    <p class="hv2-or">${escapeHtml(t("home.v2.signup.or"))}</p>

                    <button class="hv2-link" type="button" data-scroll="hv2Try">${escapeHtml(t("home.v2.signup.try"))}</button>

                </div>

            </section>

            <section class="card hv2-try" id="hv2Try">

                <h2>${escapeHtml(t("home.v2.try.title"))}</h2>

                <p class="hv2-try-sub">${escapeHtml(t("home.v2.try.sub"))}</p>

                <div class="hv2-input">

                    <input type="text" dir="ltr" maxlength="1000" value="${escapeHtml(t("home.hero.demoValue"))}" aria-label="${escapeHtml(t("home.v2.try.placeholder"))}" placeholder="${escapeHtml(t("home.v2.try.placeholder"))}">

                    <button class="hv2-go" type="button"><i class="fa-solid fa-wand-magic-sparkles" aria-hidden="true"></i> ${escapeHtml(t("home.v2.try.go"))}</button>

                </div>

                <p class="hint">${escapeHtml(t("home.v2.try.hint"))}</p>

            </section>

            ${dailyCardHtml()}

            <section class="card hv2-story">

                <h2>${escapeHtml(t("home.v2.story.title"))}</h2>

                <p>${escapeHtml(t("home.v2.story.p1"))}</p>

                <p>${escapeHtml(t("home.v2.story.p2"))}</p>

            </section>

            <section class="hv2-sec">

                <div class="hv2-sec-head">

                    <h2>${escapeHtml(t("home.v2.steps.title"))}</h2>

                </div>

                <ol class="hv2-steps">${steps}</ol>

            </section>

            <section class="hv2-end">

                <h2>${escapeHtml(t("home.v2.end.title"))}</h2>

                <p>${escapeHtml(t("home.v2.end.sub"))}</p>

                <button class="btn btn-primary" type="button" data-scroll="hv2Signup">${escapeHtml(t("home.v2.end.cta"))}</button>

            </section>

        `;

        homeAuthState = ((window.Auth && Auth.current) ? (Auth.current() || {}) : {}).email || "";

        content.querySelectorAll("[data-page]").forEach(card => {

            card.addEventListener("click", () => loadPage(card.dataset.page));

        });

        // Cards that only move the eye down the page. Anchors are not used
        // because the hash is the app's router.
        content.querySelectorAll("[data-scroll]").forEach(button => {

            button.addEventListener("click", () => {

                const target = document.getElementById(button.dataset.scroll);

                if (!target) return;

                // Smooth only when the visitor has not asked their system to
                // reduce motion; otherwise the jump is instant.
                const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

                try { target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" }); }

                catch (error) { target.scrollIntoView(); }
            });
        });

        // A card that behaves like a button has to answer the keyboard too.
        content.querySelectorAll('.hv2-feat[role="button"]').forEach(card => {

            card.addEventListener("keydown", event => {

                if (event.key === "Enter" || event.key === " ") {

                    event.preventDefault();

                    card.click();
                }
            });
        });

        // The try-out box sends the sentence to the grammar tab and runs the
        // check there, so the button on the home page is real, not a picture.
        const tryInput = content.querySelector(".hv2-input input");

        const tryGo = content.querySelector(".hv2-go");

        if (tryGo) {

            const runHomeCheck = () => {

                const sentence = tryInput ? String(tryInput.value || "").trim() : "";

                if (!sentence) { if (tryInput) tryInput.focus(); return; }

                typedSentence = sentence.slice(0, 1000);

                loadPage("checker");

                const check = el("checkBtn");

                if (check) check.click();

            };

            tryGo.addEventListener("click", runHomeCheck);

            if (tryInput) {

                tryInput.addEventListener("keydown", event => {

                    if (event.key === "Enter") { event.preventDefault(); runHomeCheck(); }

                });

            }

        }

        mountHomeSignIn(content);

        bindDaily();

        // Signing in on this page redraws it, so the hero stops asking for an
        // account and the daily words pick up the account's level.
        if (!homeAuthBound) {

            homeAuthBound = true;

            document.addEventListener("eb:auth", () => {

                if (currentPage !== "home") return;

                const email = ((window.Auth && Auth.current) ? (Auth.current() || {}) : {}).email || "";

                // Already drawn for this account: nothing to change.
                if (email === homeAuthState) return;

                const pull = (typeof AccountLevel !== "undefined" && AccountLevel && AccountLevel.fetchLevel)
                    ? AccountLevel.fetchLevel().catch(() => null)
                    : Promise.resolve(null);

                pull.then(() => {

                    if (currentPage !== "home") return;

                    const page = el("content");

                    if (page) renderHome(page);
                });
            });
        }

        // The one-time welcome note lives in index.html. It waits until the
        // visitor has scrolled past the hero, so it never competes with the
        // sign-in button that is already on the first screen.
        if (typeof window.EBWelcomeNote === "function") window.EBWelcomeNote();

    }

    /* ======================================================
       Grammar
    ====================================================== */

    function renderChecker(content) {

        content.innerHTML = `

            <section class="card">

                <div class="card-head">

                    <div>

                        <h2>${escapeHtml(t("home.grammar.title"))}</h2>

                        <p class="hint">${escapeHtml(t("checker.hint"))}</p>

                    </div>

                </div>

                <textarea id="userInput"

                          rows="5"

                          maxlength="1000"

                          spellcheck="false"

                          placeholder="${escapeHtml(t("checker.placeholder"))}"></textarea>

                <div class="input-meta">

                    <span id="charCount">0 / 1000</span>

                    <span class="hint">${escapeHtml(t("checker.ctrl"))}</span>

                </div>

                <div class="action-row">

                    <button class="btn btn-primary" id="checkBtn">

                        <i class="fa-solid fa-wand-magic-sparkles" aria-hidden="true"></i> ${escapeHtml(t("checker.check"))}

                    </button>

                    <button class="btn btn-secondary" id="clearBtn">${escapeHtml(t("checker.clear"))}</button>

                </div>

                <div class="examples">

                    <span class="examples-label">${escapeHtml(t("checker.try"))}</span>

                    ${GrammarTab.examples.map(text =>

                        '<button class="chip-example" data-example="' + escapeHtml(text) + '">' +

                        escapeHtml(text) + '</button>'

                    ).join("")}

                </div>

            </section>

            <div id="grammarResult"></div>

        `;

        GrammarTab.mount();

        // A sentence sent here from History is already in the box: the one
        // typed earlier must not replace it.
        if (typedSentence) {

            const input = el("userInput");

            if (input && !input.value) {

                input.value = typedSentence;

                const counter = el("charCount");

                if (counter) counter.textContent = typedSentence.length + " / 1000";

            }

        }

    }

    /* ======================================================
       Vocabulary
    ====================================================== */

    function renderVocabulary(content) {

        content.innerHTML = `

            <section class="card">

                <div class="card-head">

                    <div>

                        <h2>${escapeHtml(t("nav.vocabulary"))}</h2>

                        <p class="hint">${escapeHtml(t("vocab.hint"))}</p>

                    </div>

                </div>

                <div class="search-box">

                    <i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i>

                    <input id="vocabSearch"

                           type="search"

                           autocomplete="off"

                           placeholder="${escapeHtml(t("vocab.search"))}">

                </div>

                <div class="level-tabs" id="levelTabs">

                    ${VocabTab.levelTabsHtml()}

                </div>

                <p class="vocab-level-label" id="vocabLevelLabel"></p>

            </section>

            <section class="card vocab-list-card">

                <div class="vocab-grid-head">

                    <span id="vocabCount"></span>

                </div>

                <div class="word-grid" id="vocabGrid"></div>

                <button class="btn btn-secondary hidden" id="vocabMore">${escapeHtml(t("vocab.more"))}</button>

            </section>

        `;

        VocabTab.mount();

    }

    /* ======================================================
       Dictionary
    ====================================================== */

    function renderDictionary(content) {

        const recent = (typeof getRecentSearches === "function" ? getRecentSearches() : []) || [];

        content.innerHTML = `

            <section class="card">

                <div class="card-head">

                    <div>

                        <h2>${escapeHtml(t("dict.title"))}</h2>

                        <p class="hint">${escapeHtml(t("dict.hint"))}</p>

                    </div>

                </div>

                <div class="search-row">

                    <div class="search-box">

                        <i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i>

                        <input id="dictionaryInput"

                               type="text"

                               autocomplete="off"

                               autocapitalize="none"

                               placeholder="${escapeHtml(t("dict.placeholder"))}">

                    </div>

                    <button class="btn btn-primary" id="dictionarySearchBtn">${escapeHtml(t("dict.search"))}</button>

                </div>

                ${recent.length ? `

                <div class="examples">

                    <span class="examples-label">${escapeHtml(t("dict.recent"))}</span>

                    ${recent.slice(0, 6).map(word =>

                        '<button class="chip-example" data-recent="' + escapeHtml(word) + '">' +

                        escapeHtml(word) + '</button>'

                    ).join("")}

                </div>` : ""}

                <div id="dictionaryResult" class="hidden"></div>

            </section>

        `;

        DictionaryTab.mount();

    }

    /* ======================================================
       Favorites
    ====================================================== */

    function renderFavorites(content) {

        const favorites = (typeof getFavorites === "function" ? getFavorites() : []) || [];

        if (!favorites.length) {

            content.innerHTML = `

                <section class="card">

                    <h2>${escapeHtml(t("nav.favorites"))}</h2>

                    <div class="empty-state">

                        <i class="fa-regular fa-heart" aria-hidden="true"></i>

                        <p>${escapeHtml(t("fav.empty.title"))}</p>

                        <p class="hint">${escapeHtml(t("fav.empty.text"))}</p>

                        <button class="btn btn-primary" id="goVocabulary">${escapeHtml(t("fav.empty.button"))}</button>

                    </div>

                </section>

            `;

            const go = el("goVocabulary");

            if (go) go.addEventListener("click", () => loadPage("vocabulary"));

            return;

        }

        content.innerHTML = `

            <section class="card">

                <div class="card-head">

                    <div>

                        <h2>${escapeHtml(t("nav.favorites"))}</h2>

                        <p class="hint">${escapeHtml(t("fav.empty.text"))}</p>

                    </div>

                </div>

                <div class="word-grid" id="favoritesGrid">

                    ${favorites.map(word =>

                        '<button class="word-tile" data-word="' + escapeHtml(word) + '">' +

                        '<span class="word-tile-text">' + escapeHtml(word) + '</span>' +

                        '</button>'

                    ).join("")}

                </div>

                <div class="action-row">

                    <button class="btn btn-primary" id="quizFavorites">

                        <i class="fa-solid fa-circle-question" aria-hidden="true"></i> ${escapeHtml(t("fav.quiz"))}

                    </button>

                </div>

            </section>

        `;

        content.querySelectorAll(".word-tile").forEach(tile => {

            tile.addEventListener("click", () => {

                WordSheet.open(tile.dataset.word, "");

            });

        });

        const quiz = el("quizFavorites");

        if (quiz) quiz.addEventListener("click", () => loadPage("quiz"));

    }

    /* ======================================================
       History
    ====================================================== */

    function renderHistory(content) {

        const history = (typeof getHistory === "function" ? getHistory() : []) || [];

        if (!history.length) {

            content.innerHTML = `

                <section class="card">

                    <h2>${escapeHtml(t("nav.history"))}</h2>

                    <div class="empty-state">

                        <i class="fa-solid fa-clock-rotate-left" aria-hidden="true"></i>

                        <p>${escapeHtml(t("hist.empty.title"))}</p>

                        <button class="btn btn-primary" id="goChecker">${escapeHtml(t("hist.empty.button"))}</button>

                    </div>

                </section>

            `;

            const go = el("goChecker");

            if (go) go.addEventListener("click", () => loadPage("checker"));

            return;

        }

        content.innerHTML = `

            <section class="card">

                <h2>${escapeHtml(t("nav.history"))}</h2>

                <ul class="history-list">

                    ${history.map(item => `

                        <li class="history-item" data-text="${escapeHtml(item.text)}" role="button" tabindex="0">

                            <p>${escapeHtml(item.text)}</p>

                            <small>${formatDate(item.createdAt, I18N.locale())}</small>

                        </li>

                    `).join("")}

                </ul>

                <button class="btn btn-danger" id="clearHistoryBtn">${escapeHtml(t("hist.clear"))}</button>

            </section>

        `;

        content.querySelectorAll(".history-item").forEach(item => {

            const recheck = () => {

                sessionStorage.setItem("englishbot_recheck", item.dataset.text);

                loadPage("checker");

            };

            item.addEventListener("click", recheck);

            item.addEventListener("keydown", event => {

                if (event.key === "Enter" || event.key === " ") {

                    event.preventDefault();

                    recheck();

                }

            });

        });

        const clear = el("clearHistoryBtn");

        if (clear) {

            clear.addEventListener("click", () => {

                clearHistory();

                showToast(t("hist.cleared"));

                loadPage("history");

            });

        }

    }

    /* ======================================================
       Quiz
    ====================================================== */

    function renderQuiz(content) {

        content.innerHTML = `

            <section class="card">

                <div class="card-head">

                    <div>

                        <h2>${escapeHtml(t("quiz.title"))}</h2>

                        <p class="hint">${escapeHtml(t("quiz.sub"))}</p>

                    </div>

                </div>

                <div id="quizArea"></div>

            </section>

        `;

        Quiz.mount();

    }

    /* ======================================================
       My phrases
    ====================================================== */

    function renderPhrases(content) {

        const phrases = (typeof getPhrases === "function" ? getPhrases() : []) || [];

        if (!phrases.length) {

            content.innerHTML = `

                <section class="card">

                    <h2>${escapeHtml(t("phrases.title"))}</h2>

                    <div class="empty-state">

                        <i class="fa-solid fa-bookmark" aria-hidden="true"></i>

                        <p>${escapeHtml(t("phrases.empty.title"))}</p>

                        <p class="hint">${escapeHtml(t("phrases.empty.text"))}</p>

                        <button class="btn btn-primary" id="goGrammar">${escapeHtml(t("phrases.empty.button"))}</button>

                    </div>

                </section>

            `;

            const go = el("goGrammar");

            if (go) go.addEventListener("click", () => loadPage("checker"));

            return;

        }

        content.innerHTML = `

            <section class="card">

                <div class="card-head">

                    <div>

                        <h2>${escapeHtml(t("phrases.title"))}</h2>

                        <p class="hint">${escapeHtml(t("phrases.sub"))}</p>

                    </div>

                    <span class="phrase-count">${escapeHtml(t("phrases.count", { count: phrases.length }))}</span>

                </div>

                <ul class="phrase-list">

                    ${phrases.map(item => `

                        <li class="phrase-item" data-id="${escapeHtml(item.id)}">

                            <p class="phrase-text">${escapeHtml(item.text)}</p>

                            ${item.original ? `<p class="phrase-original"><span>${escapeHtml(t("phrases.original"))}:</span> ${escapeHtml(item.original)}</p>` : ""}

                            <div class="phrase-row">

                                <div class="audio-group">

                                    <button class="audio-btn" data-phrase-speak="us" data-text="${escapeHtml(item.text)}">

                                        <i class="fa-solid fa-volume-high" aria-hidden="true"></i> ${escapeHtml(t("common.us"))}

                                    </button>

                                    <button class="audio-btn" data-phrase-speak="uk" data-text="${escapeHtml(item.text)}">

                                        <i class="fa-solid fa-volume-high" aria-hidden="true"></i> ${escapeHtml(t("common.uk"))}

                                    </button>

                                    <button class="audio-btn" data-phrase-copy="${escapeHtml(item.text)}">

                                        <i class="fa-solid fa-copy" aria-hidden="true"></i> ${escapeHtml(t("checker.copy"))}

                                    </button>

                                </div>

                                <button class="link-btn phrase-remove" data-phrase-remove="${escapeHtml(item.id)}">

                                    <i class="fa-solid fa-trash-can" aria-hidden="true"></i> ${escapeHtml(t("phrases.remove"))}

                                </button>

                            </div>

                            <small class="phrase-date">${formatDate(item.createdAt, I18N.locale())}</small>

                        </li>

                    `).join("")}

                </ul>

            </section>

        `;

        content.querySelectorAll("[data-phrase-speak]").forEach(button => {

            button.addEventListener("click", () => {

                Speech.say(button.dataset.text, button.dataset.phraseSpeak, button);

            });

        });

        content.querySelectorAll("[data-phrase-copy]").forEach(button => {

            button.addEventListener("click", () => {

                if (typeof copyToClipboard === "function") copyToClipboard(button.dataset.phraseCopy);

            });

        });

        content.querySelectorAll("[data-phrase-remove]").forEach(button => {

            button.addEventListener("click", () => {

                removePhrase(button.dataset.phraseRemove);

                showToast(t("phrases.removed"));

                loadPage("phrases");

            });

        });

    }

    /* ======================================================
       English level test
    ====================================================== */

    function renderPlacement(content) {

        content.innerHTML = `

            <section class="card">

                <div class="card-head">

                    <div>

                        <h2>${escapeHtml(t("page.placement.title"))}</h2>

                        <p class="hint" id="placementSub">${escapeHtml(t("page.placement.sub"))}</p>

                    </div>

                </div>

                <div id="placementArea"></div>

            </section>

        `;

        Placement.mount();

    }

    /* ======================================================
       Contact
    ====================================================== */

    function renderContact(content) {

        content.innerHTML = `

            <section class="card">

                <div class="card-head">

                    <div>

                        <h2>${escapeHtml(t("nav.contact"))}</h2>

                        <p class="hint">${escapeHtml(t("contact.hint"))}</p>

                    </div>

                </div>

                <form id="contactForm" class="contact-form" novalidate>

                    <label class="field" for="contactMessage">

                        <span class="field-label">${escapeHtml(t("contact.label"))}</span>

                        <textarea id="contactMessage"

                                  rows="5"

                                  maxlength="2000"

                                  placeholder="For example: I typed &quot;He go to school&quot; and the app said the sentence was correct."></textarea>

                    </label>

                    <label class="field" for="contactEmail">

                        <span class="field-label">${escapeHtml(t("contact.email_label"))}</span>

                        <input id="contactEmail"

                               type="email"

                               autocomplete="email"

                               maxlength="120"

                               placeholder="name@example.com">

                    </label>

                    <div class="hp-field" aria-hidden="true">

                        <label for="contactWebsite">Website</label>

                        <input id="contactWebsite" type="text" tabindex="-1" autocomplete="off">

                    </div>

                    <div class="action-row">

                        <button class="btn btn-primary" id="contactSend" type="submit">

                            <i class="fa-solid fa-paper-plane" aria-hidden="true"></i> ${escapeHtml(t("contact.send"))}

                        </button>

                        <span class="hint" id="contactCount">0 / 2000</span>

                    </div>

                    <div id="contactStatus" class="form-status hidden" role="status" aria-live="polite"></div>

                </form>

                <p class="hint contact-note">${escapeHtml(t("contact.note"))}</p>

            </section>

        `;

        ContactTab.mount();

    }

    /* ======================================================
       Settings
    ====================================================== */

    function renderProgress(content) {

        const streak = (typeof streakSummary === "function") ? streakSummary() : { count: 0, best: 0, week: [], keepable: false };

        const level = (typeof getLevelResult === "function") ? getLevelResult() : null;

        const favorites = (typeof getFavorites === "function" ? getFavorites() : []) || [];

        const phrases = (typeof getPhrases === "function" ? getPhrases() : []) || [];

        const best = (typeof getQuizBest === "function" ? getQuizBest() : { score: 0, total: 0 }) || { score: 0, total: 0 };

        const activeDays = (streak.week || []).filter(item => item.active).length;

        content.innerHTML = `

            <section class="card progress-card">

                <h2><i class="fa-solid fa-chart-simple" aria-hidden="true"></i> ${escapeHtml(t("progress.streak"))}</h2>

                ${streakBlockHtml(streak)}

                <p class="hint">${escapeHtml(streak.activeToday ? t("streak.today_done") : t("streak.how"))}</p>

                <div class="settings-row">

                    <div>

                        <strong>${escapeHtml(t("progress.week"))}</strong>

                        <p class="hint">${escapeHtml(t("progress.week_hint", { n: activeDays }))}</p>

                    </div>

                </div>

                <div class="settings-row">

                    <div>

                        <strong>${escapeHtml(t("progress.level"))}</strong>

                        <p class="hint">${escapeHtml(level && level.pick ? t("progress.level_value", { level: level.pick }) : t("progress.level_none"))}</p>

                    </div>

                </div>

                <div class="settings-row">

                    <div>

                        <strong>${escapeHtml(t("progress.favorites"))}</strong>

                        <p class="hint">${escapeHtml(t("progress.favorites_value", { n: favorites.length }))}</p>

                    </div>

                </div>

                <div class="settings-row">

                    <div>

                        <strong>${escapeHtml(t("progress.phrases"))}</strong>

                        <p class="hint">${escapeHtml(t("progress.phrases_value", { n: phrases.length }))}</p>

                    </div>

                </div>

                <div class="settings-row">

                    <div>

                        <strong>${escapeHtml(t("progress.quiz"))}</strong>

                        <p class="hint">${escapeHtml(best.total ? t("progress.quiz_value", { score: best.score, total: best.total }) : t("progress.quiz_none"))}</p>

                    </div>

                </div>

            </section>

        `;

    }

    function renderSupport(content) {

        content.innerHTML = `

            <section class="card support-card">

                <h2><i class="fa-solid fa-hand-holding-heart" aria-hidden="true"></i> ${escapeHtml(t("support.title"))}</h2>

                <p class="support-lead">${escapeHtml(t("support.lead"))}</p>

                <p class="hint">${escapeHtml(t("support.note"))}</p>

                <div class="support-free">

                    <p lang="ar">الموقع وكل حاجة فيه مجاني بالكامل. الدعم اختياري — بس لو حاب تساعدنا نكمل.</p>

                    <p lang="en" dir="ltr">Everything here is completely free. Supporting is optional — only if you want to help keep it running.</p>

                </div>

                <div class="support-row">

                    <div class="support-block">

                        <strong>${escapeHtml(t("support.instapay"))}</strong>

                        <p class="hint">${escapeHtml(t("support.instapay_hint"))}</p>

                        <a class="btn btn-primary" href="https://ipn.eg/S/abdelrahmanshib/instapay/9AWxHd" target="_blank" rel="noopener">

                            <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i> ${escapeHtml(t("support.instapay_btn"))}

                        </a>

                        <p class="support-copy-label">${escapeHtml(t("support.copy_label"))}</p>

                        <div class="support-copy">

                            <code id="instapayAddress" dir="ltr">abdelrahmanshib@instapay</code>

                            <button class="btn btn-secondary" id="copyInstapay" type="button">

                                <i class="fa-regular fa-copy" aria-hidden="true"></i> ${escapeHtml(t("support.copy"))}

                            </button>

                        </div>

                    </div>

                    <div class="support-block support-qr">

                        <strong>${escapeHtml(t("support.qr_title"))}</strong>

                        <p class="hint">${escapeHtml(t("support.qr_hint"))}</p>

                        <img src="./assets/qr-instapay.png" alt="${escapeHtml(t("support.qr_alt"))}" width="296" height="296" loading="lazy">

                    </div>

                </div>

                <div class="support-row">

                    <div class="support-block">

                        <strong>${escapeHtml(t("support.vodafone"))}</strong>

                        <p class="hint">${escapeHtml(t("support.vodafone_hint"))}</p>

                        <a class="btn btn-secondary" href="http://vf.eg/vfcash?id=mt&amp;qrId=utFz3T" target="_blank" rel="noopener">

                            <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i> ${escapeHtml(t("support.vodafone_btn"))}

                        </a>

                    </div>

                    <div class="support-block support-qr">

                        <strong>${escapeHtml(t("support.qr_title"))}</strong>

                        <p class="hint">${escapeHtml(t("support.vodafone_qr_hint"))}</p>

                        <img src="./assets/qr-vodafone.jpg" alt="${escapeHtml(t("support.vodafone_qr_alt"))}" width="200" height="200" loading="lazy">

                    </div>

                </div>

            </section>

        `;

        const copy = document.getElementById("copyInstapay");

        if (copy) {

            copy.addEventListener("click", () => {

                const value = "abdelrahmanshib@instapay";

                const done = () => showToast(t("support.copied"));

                if (navigator.clipboard && navigator.clipboard.writeText) {

                    navigator.clipboard.writeText(value).then(done).catch(done);

                }

                else {

                    done();

                }

            });

        }

    }


    /* ======================================================
       Live sessions
    ====================================================== */

    let sessionCache = null;

    /* Which sessions this signed-in person already booked, from the
       server; empty until it answers. */
    let myBookings = null;

    /* The join link of each session this person booked. The public list
       never carries a link, so it is asked for one booking at a time. */
    let myJoinLinks = {};

    function bookingApi(action, extra) {

        const api = (window.EB_CONFIG || {}).adminApiUrl;

        if (!api || !window.Auth) return Promise.reject(new Error("no endpoint"));

        return fetch(api, {
            method: "POST",
            headers: { "Content-Type": "text/plain;charset=utf-8" },
            body: JSON.stringify(Object.assign({ action: action, credential: Auth.credential() }, extra || {}))
        }).then(response => response.json());
    }

    function signedIn() {

        return Boolean(window.Auth && Auth.credential());
    }

    async function loadMyBookings() {

        myBookings = new Set();

        if (!signedIn()) return myBookings;

        try {

            const data = await bookingApi("myBookings");

            if (data && data.ok && Array.isArray(data.bookings)) {

                data.bookings.forEach(item => {

                    // A cancelled booking is not a seat: the server may still
                    // list the row, so the status decides.
                    const status = String(item.status || "").toLowerCase();

                    if (status === "cancelled" || status === "canceled" || status === "declined") return;

                    myBookings.add(String(item.sessionId));
                });
            }
        }

        catch (error) { /* the server has not confirmed this sign-in: show no bookings */ }

        return myBookings;
    }

    /* Ask for the join link of every session this person booked. The server
       answers only for a real booking, so nothing else is shown a link. */
    async function loadMyJoinLinks(list) {

        myJoinLinks = {};

        if (!signedIn() || !myBookings || !myBookings.size) return myJoinLinks;

        const mine = (list || []).filter(item => myBookings.has(String(item.id || "")));

        await Promise.all(mine.map(async item => {

            const id = String(item.id || "");

            try {

                const data = await bookingApi("joinLink", { sessionId: id });

                if (data && data.ok && data.join) myJoinLinks[id] = String(data.join);
            }

            catch (error) { /* no link for this one: the row simply has no button */ }
        }));

        return myJoinLinks;
    }

    function seatsHtml(item) {

        if (item.full || (typeof item.seatsLeft === "number" && item.seatsLeft <= 0)) {

            return `<span class="session-seats is-full">${escapeHtml(t("sessions.full"))}</span>`;
        }

        if (typeof item.seatsLeft === "number") {

            return `<span class="session-seats">${escapeHtml(t("sessions.seats_left", { count: String(item.seatsLeft) }))}</span>`;
        }

        return `<span class="session-seats is-open">${escapeHtml(t("sessions.seats_open"))}</span>`;
    }

    function bookingHtml(item) {

        const id = escapeHtml(String(item.id || ""));

        const mine = Boolean(myBookings && myBookings.has(String(item.id || "")));

        if (mine) {

            return `<div class="session-book"><span class="session-booked"><i class="fa-solid fa-circle-check" aria-hidden="true"></i> ${escapeHtml(t("sessions.booked"))}</span><button class="btn btn-secondary session-cancel" type="button" data-id="${id}">${escapeHtml(t("sessions.cancel"))}</button></div>`;
        }

        if (item.full) return "";

        return `<div class="session-book"><button class="btn btn-primary session-book-btn" type="button" data-id="${id}">${escapeHtml(t("sessions.book"))}</button><div class="session-google" data-google="${id}" hidden></div></div>`;
    }

    function sessionRowHtml(item) {

        const joinUrl = (myJoinLinks && myJoinLinks[String(item.id || "")]) || item.join || "";

        const join = joinUrl

            ? `<a class="btn btn-primary session-join" href="${escapeHtml(joinUrl)}" target="_blank" rel="noopener"><i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i> ${escapeHtml(t("sessions.join"))}</a>`

            : "";

        const duration = item.duration

            ? `<span class="session-meta"><i class="fa-regular fa-clock" aria-hidden="true"></i> ${escapeHtml(item.duration)} ${escapeHtml(t("sessions.minutes"))}</span>`

            : "";

        return `

            <article class="card session-card">

                <div class="session-head">

                    <span class="session-level">${escapeHtml(item.level)}</span>

                    <strong>${escapeHtml(item.topic)}</strong>

                </div>

                <p class="session-when">

                    <i class="fa-regular fa-calendar" aria-hidden="true"></i>

                    ${escapeHtml(Sessions.formatDay(item.start))} · ${escapeHtml(Sessions.formatTime(item.start))}

                    ${duration}

                </p>

                ${item.notes ? `<p class="hint">${escapeHtml(item.notes)}</p>` : ""}

                <p class="session-seatline">${seatsHtml(item)}</p>

                <p class="hint session-email-note"><i class="fa-regular fa-envelope" aria-hidden="true"></i> ${escapeHtml(t("sessions.email_note"))}</p>

                ${bookingHtml(item)}

                ${join}

            </article>

        `;

    }

    function bindSessionBooking(list) {

        list.querySelectorAll(".session-book-btn").forEach(button => {

            button.addEventListener("click", () => bookSeat(button.dataset.id, list));
        });

        list.querySelectorAll(".session-cancel").forEach(button => {

            button.addEventListener("click", () => cancelSeat(button.dataset.id, list));
        });
    }

    /* Booking needs a Google sign-in the server has checked. The button
       turns into the official Google button until then. */
    async function bookSeat(id, list) {

        if (!signedIn()) {

            const box = list.querySelector(`.session-google[data-google="${id}"]`);

            const button = list.querySelector(`.session-book-btn[data-id="${id}"]`);

            if (!box || !window.Auth) return;

            box.hidden = false;

            if (button) button.hidden = true;

            try { await Auth.renderButton(box); }

            catch (error) { showToast(t("sessions.book_failed"), "error"); }

            return;
        }

        const button = list.querySelector(`.session-book-btn[data-id="${id}"]`);

        if (button) button.disabled = true;

        try {

            const data = await bookingApi("book", { sessionId: id });

            if (data && data.ok) {

                if (myBookings) myBookings.add(String(id));

                showToast(t("sessions.booked_ok", { email: (data.booking && data.booking.email) || "" }));

                await paintSessions(undefined, true);

                return;
            }

            const reason = (data && data.error) || "";

            if (reason === "duplicate") { showToast(t("sessions.duplicate"), "error"); await paintSessions(undefined, true); return; }

            if (reason === "full") { showToast(t("sessions.full"), "error"); await paintSessions(undefined, true); return; }

            if (reason === "closed") { showToast(t("sessions.closed"), "error"); return; }

            showToast(t("sessions.book_failed"), "error");
        }

        catch (error) { showToast(t("sessions.book_failed"), "error"); }

        finally { if (button) button.disabled = false; }
    }

    async function cancelSeat(id, list) {

        const button = list.querySelector(`.session-cancel[data-id="${id}"]`);

        if (button) button.disabled = true;

        try {

            const data = await bookingApi("cancel", { sessionId: id });

            if (data && data.ok) {

                if (myBookings) myBookings.delete(String(id));

                showToast(t("sessions.cancel_ok"));

                await paintSessions(undefined, true);

                return;
            }

            showToast(t("sessions.cancel_failed"), "error");
        }

        catch (error) { showToast(t("sessions.cancel_failed"), "error"); }

        finally { if (button) button.disabled = false; }
    }

    async function paintSessions(content, force) {

        const list = el("sessionList");

        if (!list) return;

        const sessionConfig = window.EB_CONFIG || {};

        if (!sessionConfig.sessionsCsvUrl && !sessionConfig.adminApiUrl) {

            list.innerHTML = `<div class="empty"><i class="fa-solid fa-link-slash" aria-hidden="true"></i><p>${escapeHtml(t("sessions.not_configured"))}</p></div>`;

            return;

        }

        list.innerHTML = `<p class="hint">${escapeHtml(t("sessions.loading"))}</p>`;

        try {

            const all = await Sessions.load(Boolean(force));

            sessionCache = all;

            await loadMyBookings();

            const soon = Sessions.upcoming(all);

            await loadMyJoinLinks(soon);

            list.innerHTML = soon.length

                ? soon.map(sessionRowHtml).join("")

                : `<div class="empty"><i class="fa-regular fa-calendar-xmark" aria-hidden="true"></i><p>${escapeHtml(t("sessions.empty"))}</p><p class="hint">${escapeHtml(t("sessions.empty_hint"))}</p></div>`;

            bindSessionBooking(list);

            refreshSessionBanner();

        }

        catch (error) {

            list.innerHTML = `<div class="empty"><i class="fa-solid fa-triangle-exclamation" aria-hidden="true"></i><p>${escapeHtml(t("sessions.error"))}</p></div>`;

        }

    }

    document.addEventListener("eb:auth", () => {

        const list = el("sessionList");

        if (list) paintSessions();

    });

    function renderSessions(content) {

        content.innerHTML = `

            <section class="card">

                <h2><i class="fa-solid fa-video" aria-hidden="true"></i> ${escapeHtml(t("sessions.title"))}</h2>

                <p class="hint">${escapeHtml(t("sessions.lead"))}</p>

                <div class="session-actions">

                    <button class="btn btn-secondary" id="sessionRefresh" type="button"><i class="fa-solid fa-rotate" aria-hidden="true"></i> ${escapeHtml(t("sessions.refresh"))}</button>

                </div>

                <div id="sessionList" class="session-list"><p class="hint">${escapeHtml(t("sessions.loading"))}</p></div>

            </section>

        `;

        const refresh = el("sessionRefresh");

        if (refresh) refresh.addEventListener("click", () => { paintSessions(content); });

        paintSessions(content);

    }

    /* The bar at the top of every page: the announcement, the next
       session, or both. A visitor can dismiss the announcement; the
       dismissal sticks for that exact text, so a new text shows again. */
    let announcementCache = { at: 0, data: null };

    const BANNER_KEY = "eb.banner.dismissed";

    function bannerDismissed(text) {

        try { return localStorage.getItem(BANNER_KEY) === String(text || ""); }

        catch (error) { return false; }

    }

    function dismissBanner(text) {

        try { localStorage.setItem(BANNER_KEY, String(text || "")); }

        catch (error) { /* private mode: the bar simply stays */ }

    }

    async function readAnnouncement() {

        const api = (window.EB_CONFIG || {}).adminApiUrl;

        if (!api) return null;

        if (announcementCache.data && (Date.now() - announcementCache.at) < 5 * 60000) return announcementCache.data;

        try {

            const response = await fetch(api + "?action=announcement", { cache: "no-store" });

            const data = await response.json();

            announcementCache = { at: Date.now(), data: data };

            return data;

        }

        catch (error) { return announcementCache.data; }

    }

    /* Several things ask for the bar at once when a page starts
       (init, navigation, a language switch). Without this guard each
       call builds its own bar and the page shows two, so one refresh
       runs at a time and a request that arrives meanwhile reruns after. */
    let bannerBusy = false;

    let bannerQueued = false;

    async function refreshSessionBanner() {

        if (bannerBusy) { bannerQueued = true; return; }

        bannerBusy = true;

        try { await renderSessionBanner(); }

        catch (error) { /* the bar is optional; never break the page for it */ }

        finally {

            bannerBusy = false;

            if (bannerQueued) { bannerQueued = false; refreshSessionBanner(); }

        }

    }

    async function renderSessionBanner() {

        const main = document.querySelector(".main");

        if (!main) return;

        const config = window.EB_CONFIG || {};

        // A bar left over from an earlier render is dropped, so only one stays.
        document.querySelectorAll("#sessionBanner").forEach((node, index) => { if (index > 0) node.remove(); });

        let banner = el("sessionBanner");

        let soon = null;

        if (window.Sessions && (config.sessionsCsvUrl || config.adminApiUrl)) {

            try {

                const list = sessionCache || await Sessions.load(false);

                sessionCache = list;

                soon = Sessions.next(list);

            }

            catch (error) { soon = null; }

        }

        const ann = await readAnnouncement();

        const annText = String((ann && ann.text) || "").trim();

        const annOn = Boolean(ann && ann.on && annText) && !bannerDismissed(annText);

        const annLink = String((ann && ann.link) || "").trim();

        if (!soon && !annOn) {

            document.querySelectorAll("#sessionBanner").forEach(node => node.remove());

            return;
        }

        if (!banner) {

            banner = document.createElement("div");

            banner.id = "sessionBanner";

            banner.className = "session-banner";

            main.insertBefore(banner, main.firstChild);

        }

        const parts = [];

        if (annOn) {

            const link = annLink

                ? `<a class="session-banner-cta" href="${escapeHtml(annLink)}" target="_blank" rel="noopener">${escapeHtml(t("banner.open"))}</a>`

                : "";

            parts.push(`<span class="session-banner-ann"><i class="fa-solid fa-bullhorn" aria-hidden="true"></i> <span class="session-banner-text">${escapeHtml(annText)}</span>${link}</span>`);

            parts.push(`<button class="session-banner-close" id="bannerClose" type="button" aria-label="${escapeHtml(t("banner.close"))}">×</button>`);

        }

        if (soon) {

            parts.push(`<span class="session-banner-next"><i class="fa-solid fa-video" aria-hidden="true"></i> <span class="session-banner-text">${escapeHtml(t("banner.session", { day: Sessions.formatDay(soon.start), time: Sessions.formatTime(soon.start), topic: soon.topic }))}</span></span>`);

            parts.push(`<button class="session-banner-link" id="sessionBannerGo" type="button">${escapeHtml(t("banner.join"))}</button>`);

        }

        banner.innerHTML = parts.join("");

        const go = el("sessionBannerGo");

        if (go) go.addEventListener("click", () => loadPage("sessions"));

        const close = el("bannerClose");

        if (close) close.addEventListener("click", () => {

            dismissBanner(annText);

            refreshSessionBanner();

        });

    }

    /* ======================================================
       Suggestions
    ====================================================== */

    /* The Apps Script web app takes a 50 MB request, and base64 adds a
       third on top, so 10 MB of file is the safe ceiling. */
    const SUGGEST_FILE_LIMIT = 10 * 1024 * 1024;

    function readFileAsBase64(file) {

        return new Promise((resolve, reject) => {

            const reader = new FileReader();

            reader.onload = () => {

                const result = String(reader.result || "");

                resolve({ data: result.split(",")[1] || "", mime: file.type || "application/octet-stream", name: file.name || "idea" });

            };

            reader.onerror = () => reject(new Error("read failed"));

            reader.readAsDataURL(file);

        });

    }

    function renderSuggestions(content) {

        const config = window.EB_CONFIG || {};

        const api = config.adminApiUrl;

        const mail = config.suggestEmail;

        const ready = Boolean(api || mail);

        content.innerHTML = `

            <section class="card">

                <h2><i class="fa-solid fa-lightbulb" aria-hidden="true"></i> ${escapeHtml(t("suggest.title"))}</h2>

                <p class="support-lead">${escapeHtml(t("suggest.lead"))}</p>

                ${ready ? "" : `<p class="hint notice-line"><i class="fa-solid fa-circle-info" aria-hidden="true"></i> ${escapeHtml(t("suggest.not_configured"))}</p>`}

                <form id="suggestForm" class="suggest-form" novalidate>

                    <label class="field"><span>${escapeHtml(t("suggest.name"))}</span>

                        <input type="text" id="suggestName" name="name" autocomplete="name" placeholder="${escapeHtml(t("suggest.name_ph"))}">

                    </label>

                    <label class="field"><span>${escapeHtml(t("suggest.email"))}</span>

                        <input type="email" id="suggestEmail" name="email" autocomplete="email" placeholder="you@example.com">

                    </label>

                    <label class="field"><span>${escapeHtml(t("suggest.idea"))}</span>

                        <textarea id="suggestIdea" name="idea" rows="6" required placeholder="${escapeHtml(t("suggest.idea_ph"))}"></textarea>

                    </label>

                    <label class="field"><span>${escapeHtml(t("suggest.file"))}</span>

                        <input type="file" id="suggestFile" accept="image/*,.pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document">

                        <p class="hint">${escapeHtml(api ? t("suggest.file_hint") : t("suggest.file_off"))}</p>

                    </label>

                    <button class="btn btn-primary" id="suggestSend" type="submit" ${ready ? "" : "disabled"}><i class="fa-solid fa-paper-plane" aria-hidden="true"></i> ${escapeHtml(t("suggest.send"))}</button>

                    <p class="hint" id="suggestStatus" role="status"></p>

                </form>

            </section>

        `;

        const form = el("suggestForm");

        if (!form) return;

        form.addEventListener("submit", async event => {

            event.preventDefault();

            const status = el("suggestStatus");

            const send = el("suggestSend");

            const idea = (el("suggestIdea").value || "").trim();

            if (idea.length < 10) { if (status) status.textContent = t("suggest.required"); return; }

            if (!ready) { if (status) status.textContent = t("suggest.not_configured"); return; }

            if (send) send.disabled = true;

            if (status) status.textContent = t("suggest.sending");

            try {

                const payload = {

                    action: "idea",

                    name: (el("suggestName").value || "").trim(),

                    email: (el("suggestEmail").value || "").trim(),

                    idea: idea

                };

                const fileInput = el("suggestFile");

                const file = api && fileInput && fileInput.files && fileInput.files[0];

                if (file) {

                    if (file.size > SUGGEST_FILE_LIMIT) throw new Error("too big");

                    payload.file = await readFileAsBase64(file);

                }

                let ok = false;

                if (api) {

                    const response = await fetch(api, {

                        method: "POST",

                        headers: { "Content-Type": "text/plain;charset=utf-8" },

                        body: JSON.stringify(payload)

                    });

                    const data = await response.json();

                    ok = Boolean(data && data.ok);

                }

                else {

                    const response = await fetch("https://formsubmit.co/ajax/" + encodeURIComponent(mail), {

                        method: "POST",

                        headers: { "Content-Type": "application/json", "Accept": "application/json" },

                        body: JSON.stringify({ _subject: "Consistency English — idea", name: payload.name, email: payload.email, idea: idea })

                    });

                    ok = response.ok;

                }

                if (!ok) throw new Error("send failed");

                form.reset();

                if (status) status.textContent = t("suggest.ok");

            }

            catch (error) {

                if (status) status.textContent = (error && error.message === "too big") ? t("suggest.too_big") : t("suggest.fail");

            }

            finally { if (send) send.disabled = false; }

        });

    }

    /* ======================================================
       Profile
    ====================================================== */

    const PROFILE_KEY = "eb.profile.v1";

    function readProfile() {

        try { return JSON.parse(localStorage.getItem(PROFILE_KEY) || "{}") || {}; }

        catch (error) { return {}; }

    }

    function writeProfile(profile) {

        try { localStorage.setItem(PROFILE_KEY, JSON.stringify(profile)); }

        catch (error) { /* ignore */ }

    }

    function profileStats() {

        let words = 0, sentences = 0, streak = 0, quiz = 0;

        try { words = (getFavorites() || []).length; } catch (error) { /* ignore */ }

        try { sentences = (getHistory() || []).length; } catch (error) { /* ignore */ }

        try { streak = Daily.currentStreak().count || 0; } catch (error) { /* ignore */ }

        try {

            const saved = JSON.parse(localStorage.getItem("eb.quiz.best.v1") || "0");

            quiz = Number(saved) || 0;

        }

        catch (error) { quiz = 0; }

        return { words, sentences, streak, quiz };

    }

    let profileSection = "overview";

    function profileIdentity() {

        const user = (window.Auth && Auth.current()) || null;

        const saved = readProfile();

        return {

            signedIn: Boolean(user),

            name: (user && user.name) || saved.name || "",

            email: (user && user.email) || "",

            photo: (user && user.picture) || saved.photo || ""
        };
    }

    /* The learner's own days, newest first, with the words in them. */
    function profileDays() {

        if (!window.Activity) return [];

        return Activity.days().slice(0, 14).map(day => {

            const full = Activity.forDay(day.key);

            return { key: day.key, seen: full.seen, searched: full.searched, wrong: full.wrong.length };
        });
    }

    /* The daily quiz belongs to the account: sign in, then the level
       comes from the account, and a device that has never tested is
       sent to the placement test. */
    function mountDailyCard(host) {

        if (!host || typeof DailyQuiz === "undefined" || !DailyQuiz) return;

        const signedIn = Boolean(window.Auth && Auth.current && Auth.current());

        const refresh = () => { const page = el("content"); if (page) renderProfile(page); };

        if (!signedIn) {

            host.innerHTML = `
                <p class="hint">${escapeHtml(t("profile.quiz_signin"))}</p>
                <div id="dailySignIn" class="daily-signin"></div>
            `;

            if (window.Auth && Auth.renderButton) Auth.renderButton(el("dailySignIn")).catch(() => null);

            return;
        }

        host.innerHTML = '<p class="hint">' + escapeHtml(t("profile.quiz_loading")) + "</p>";

        const useDeviceLevel = () => {

            const local = (typeof AccountLevel !== "undefined" && AccountLevel.local) ? AccountLevel.local() : null;

            if (local) { DailyQuiz.mount(host, { level: local.pick, onFinish: refresh }); return; }

            const device = (typeof getLevelResult === "function") ? getLevelResult() : null;

            if (device) { DailyQuiz.mount(host, { onFinish: refresh }); return; }

            levelPrompt(host);
        };

        if (typeof AccountLevel === "undefined" || !AccountLevel) { useDeviceLevel(); return; }

        AccountLevel.fetchLevel().then(result => {

            if (!el("profileDailyQuiz")) return;

            if (result.status === "ok" && result.value) {

                DailyQuiz.mount(host, { level: result.value.pick, onFinish: refresh });

                return;
            }

            if (result.status === "none") { levelPrompt(host); return; }

            // The account could not be read right now: the device keeps it working.
            useDeviceLevel();

        }).catch(() => { if (el("profileDailyQuiz")) useDeviceLevel(); });
    }

    function levelPrompt(host) {

        host.innerHTML = `
            <p class="hint">${escapeHtml(t("profile.quiz_level_needed"))}</p>
            <p class="hint">${escapeHtml(t("profile.quiz_level_hint"))}</p>
            <button class="btn btn-primary" id="dailyGoPlacement" type="button">
                <i class="fa-solid fa-ranking-star" aria-hidden="true"></i> ${escapeHtml(t("profile.quiz_level_btn"))}
            </button>
        `;

        const button = el("dailyGoPlacement");

        if (button) button.addEventListener("click", () => loadPage("placement"));
    }

    /* The best five-question day, straight from the activity record. */
    function bestQuizText() {

        const best = (window.Activity && Activity.bestDaily) ? Activity.bestDaily() : null;

        return best ? best.score + "/" + best.total : "0";
    }

    function renderProfileOverview(body) {

        const days = profileDays();

        const mistakes = window.Activity ? Activity.mistakes(12) : [];

        const stats = profileStats();

        body.innerHTML = `

            <section class="card">

                <h2><i class="fa-solid fa-circle-question" aria-hidden="true"></i> ${escapeHtml(t("profile.today_quiz"))}</h2>

                <p class="hint">${escapeHtml(t("profile.today_quiz_hint"))}</p>

                <div id="profileDailyQuiz"></div>

            </section>

            <section class="card">

                <h2><i class="fa-regular fa-calendar" aria-hidden="true"></i> ${escapeHtml(t("profile.words_by_day"))}</h2>

                ${days.length ? days.map(day => `
                    <div class="profile-day">
                        <div class="profile-day-head">
                            <strong>${escapeHtml(day.key)}</strong>
                            <span class="hint">${escapeHtml(t("profile.day_counts", { seen: String(day.seen.length), searched: String(day.searched.length), wrong: String(day.wrong) }))}</span>
                        </div>
                        ${day.seen.length ? `<p class="profile-day-words">${day.seen.map(word => `<span class="profile-word">${escapeHtml(word)}</span>`).join("")}</p>` : ""}
                    </div>
                `).join("") : `<p class="hint">${escapeHtml(t("profile.no_activity"))}</p>`}

            </section>

            <section class="card">

                <h2><i class="fa-solid fa-triangle-exclamation" aria-hidden="true"></i> ${escapeHtml(t("profile.mistakes"))}</h2>

                ${mistakes.length ? `<ul class="mistake-list">${mistakes.map(item => `<li><strong>${escapeHtml(item.word)}</strong> <span class="hint">×${item.count} · ${escapeHtml(item.from)}</span></li>`).join("")}</ul>` : `<p class="hint">${escapeHtml(t("profile.no_mistakes"))}</p>`}

            </section>

        `;

        mountDailyCard(el("profileDailyQuiz"));
    }

    function paintProfileSection(content) {

        const body = el("profileBody");

        if (!body) return;

        /* تقرير المستوى والخطة كلام كتير: نور في الحرف لغاية ما نسيب التاب. */
        if (typeof CECompanion !== "undefined" && CECompanion.park) CECompanion.park(profileSection === "report");

        if (profileSection === "favorites") { renderFavorites(body); return; }

        if (profileSection === "history") { renderHistory(body); return; }

        if (profileSection === "progress") { renderProgress(body); return; }

        if (profileSection === "characters") { renderCharacters(body); return; }

        if (profileSection === "report") { renderReport(body); return; }

        renderProfileOverview(body);
    }

    /* الشخصيات: مين معاه إيه، ومين شغّال دلوقتي. الأسعار من السيرفر. */
    function renderCharacters(body) {
        if (!window.CECharacters) { body.innerHTML = ""; return; }
        body.innerHTML = '<p class="hint">' + escapeHtml(t("profile.characters_loading")) + '</p>';
        Promise.resolve(CECharacters.load()).then(function (state) {
            CECharacters.render(body, state || {});
        }).catch(function () {
            CECharacters.render(body, {});
        });
    }

    /* المستوى جنب الاسم، من نتيجة الاختبار أو من مستوى الحساب */
    function levelChipHtml() {

        let level = "";

        try {

            const r = (window.LevelReport && LevelReport.get) ? LevelReport.get() : null;

            if (r && r.level) level = r.level;

        }

        catch (error) { level = ""; }

        if (!level) {

            try {

                const acc = (window.AccountLevel && AccountLevel.local) ? AccountLevel.local() : null;

                const dev = (typeof getLevelResult === "function") ? getLevelResult() : null;

                level = (acc && acc.level) || (dev && dev.level) || "";

            }

            catch (error) { level = ""; }

        }

        let preliminary = false;

        try {

            const r = (window.LevelReport && LevelReport.get) ? LevelReport.get() : null;

            preliminary = Boolean(r && r.mode === "short");

        }

        catch (error) { preliminary = false; }

        if (!level) return "";

        const label = preliminary ? "مستوى مبدئي من الاختبار القصير" : "مستواك";

        return ` <span class="level-chip${preliminary ? " is-preliminary" : ""}" title="${label}">${escapeHtml(level)}${preliminary ? " *" : ""}</span>`;

    }

    /* التقرير والخطة: بيتبنوا من نتيجة الاختبار الحقيقية */
    function levelReportHtml() {

        if (!window.LevelReport) return "";

        const r = LevelReport.get();

        if (!r) return "";

        const a = LevelReport.analyse(r);

        if (!a) return "";

        const plan = LevelReport.plan(r, a);

        const preliminary = r.mode === "short";

        /* التقرير والخطة بلغة الواجهة، زي باقي الصفحة */
        const en = (typeof I18N !== "undefined" && I18N.get) ? I18N.get() !== "ar" : true;

        const L = (ar, e) => (en ? e : ar);

        const dateText = r.at
            ? new Date(r.at).toLocaleDateString(en ? "en-GB" : "ar-EG")
            : "";

        const skills = a.rows.map(x => `
            <div class="stat">
                <span>${x.pct === null ? "—" : x.pct + "%"}</span>
                <small>${escapeHtml(x.label)} · ${escapeHtml(x.verdict.label)}</small>
            </div>`).join("");

        const b = a.buckets;
        const line = (label, arr) => arr.length
            ? `<li><b>${label}:</b> ${arr.map(x => escapeHtml(x.label) + " (<bdi>" + x.pct + "%</bdi>)").join(" · ")}</li>`
            : "";
        const openLink = L("افتح الصفحة", "Open the page");
        const buckets = `<ul class="hint">
            ${line(L("محتاج يتطور", "Needs work"), b.improve)}
            ${line(L("كويس", "Good"), b.good)}
            ${line(L("قوي", "Strong"), b.solid)}
            ${b.tighten ? `<li><b>${L("ينضبط أكتر", "Sharpen")}:</b> ${escapeHtml(b.tighten.label)} — ${L("أضعف نقطة عندك", "your weakest point")} (<bdi>${b.tighten.pct}%</bdi>)${en ? "." : "، ابدأ بيها."} <a href="${b.tighten.page}">${openLink}</a></li>` : ""}
            <li><b>${L("الكلام", "Speaking")}:</b> ${L("مش مقاس في الاختبار، فمش بنحكم عليه.", "not measured by the test, so we do not judge it.")}</li>
        </ul>`;
        const weak = buckets + (a.weak.length
            ? `<ul class="hint">${a.weak.map(x => en
                ? `<li><b>${escapeHtml(x.label)}</b>: <bdi>${x.right}</bdi> of <bdi>${x.total}</bdi> right. Work on ${escapeHtml(x.tool)}. <a href="${x.page}">${openLink}</a></li>`
                : `<li><b>${escapeHtml(x.label)}</b>: <bdi>${x.right}</bdi> من <bdi>${x.total}</bdi> صح. اشتغل على ${escapeHtml(x.tool)} <a href="${x.page}">${openLink}</a></li>`).join("")}</ul>`
            : `<p class="hint">${L("مفيش مهارة ضعيفة في النتيجة دي. كمّل على نفس المستوى.", "No weak skill in this result. Keep going at the same level.")}</p>`);

        /* أرقام عربية في نص عربي، لاتينية في الإنجليزي */
        const arNum = (n) => en ? String(n) : String(n).replace(/[0-9]/g, c => "٠١٢٣٤٥٦٧٨٩"[+c]);

        const weeks = [1, 2, 3, 4].map(w => {

            const days = plan.filter(d => d.week === w);

            const first = days[0] || { title: "", minutes: 0 };

            const rows = days.map(d => `
                <li class="plan-day">
                    <b>${L("يوم", "Day")} <bdi>${arNum(d.day)}</bdi>:</b>
                    ${d.items.map(i => `<a href="${i.page}">${escapeHtml(i.label)}</a>`).join(" · ")}
                </li>`).join("");

            return `
                <div class="plan-week">
                    <h4>${L("الأسبوع", "Week")} <bdi>${arNum(w)}</bdi>: ${escapeHtml(first.title)} · <bdi>${arNum(first.minutes)}</bdi> ${L("دقيقة في اليوم", "minutes a day")}</h4>
                    <ul class="plan-days">${rows}</ul>
                </div>`;

        }).join("");

        const levelText = escapeHtml(r.level || "—");
        const heading = preliminary ? L("مستواك المبدئي", "Your preliminary level") : L("مستواك", "Your level");
        const which = preliminary
            ? L("الاختبار القصير (٣٥ سؤال)", "the short test (35 questions)")
            : L("اختبار المستوى الكامل", "the full level test");
        const scoreLine = en
            ? `This result is from ${which} you finished${dateText ? " on " + dateText : ""}. Overall score ${r.percent}% (${r.right} of ${r.total}).`
            : `النتيجة دي من ${which} اللي خلّصته${dateText ? " في " + dateText : ""}. النسبة الكلية ${r.percent}% (${r.right} من ${r.total}).`;
        const prelimNote = L(
            "المستوى ده مبدئي — الاختبار القصير بيدي فكرة، مش حكم نهائي. اعمل الاختبار الكامل عشان يتثبت.",
            "This level is preliminary. The short test gives an idea, not a verdict. Take the full test to settle it."
        );
        const speakingNote = L(
            "الكلام (speaking) مش مقاس في الاختبار ده، فمش بنحكم عليه. لو عايز تقيسه، جرب جلسة لايف أو الروليبلاي.",
            "Speaking is not measured by this test, so we do not judge it. To measure it, try a live session or roleplay."
        );
        const lead = en
            ? `Built from your result: ${escapeHtml(a.weak[0] ? a.weak[0].label : "Vocabulary")} first, then ${escapeHtml(a.weak[1] ? a.weak[1].label : "Grammar")}, ${plan[0].minutes} minutes a day.`
            : `مبنية على نتيجتك: ${escapeHtml(a.weak[0] ? a.weak[0].label : "المفردات")} الأول، وبعدها ${escapeHtml(a.weak[1] ? a.weak[1].label : "القواعد")}، و${plan[0].minutes} دقيقة في اليوم.`;

        return `
            <div class="level-report" dir="${en ? "ltr" : "rtl"}" lang="${en ? "en" : "ar"}">
            <section class="card">
                <h2><i class="fa-solid fa-clipboard-check" aria-hidden="true"></i> ${heading}: <bdi>${levelText}</bdi></h2>
                <p class="hint">${escapeHtml(scoreLine)}</p>
                ${preliminary ? `<p class="hint level-preliminary-note"><i class="fa-solid fa-circle-info" aria-hidden="true"></i> ${escapeHtml(prelimNote)}</p>` : ""}
                <div class="profile-stats">${skills}</div>
                <h3>${L("محتاج تقوّي إيه", "What to work on")}</h3>
                ${weak}
                <p class="hint">${escapeHtml(speakingNote)}</p>
            </section>
            <section class="card">
                <h2><i class="fa-solid fa-calendar-days" aria-hidden="true"></i> ${L("خطة ٣٠ يوم", "30-day plan")}</h2>
                <p class="hint">${lead}</p>
                ${weeks}
            </section>
            </div>`;
    }

    function renderProfile(content) {

        const who = profileIdentity();

        const totals = window.Activity ? Activity.totals() : { seen: 0, searched: 0, wrong: 0, days: 0 };

        const stats = profileStats();

        const initial = (who.name || "A").trim().charAt(0).toUpperCase();

        const tabs = [
            ["overview", t("profile.tab_overview")],
            ["favorites", t("profile.tab_favorites")],
            ["history", t("profile.tab_history")],
            ["progress", t("profile.tab_progress")],
            ["characters", t("profile.tab_characters")],
            ["report", t("profile.tab_report")]
        ];

        content.innerHTML = `

            <section class="card profile-card">

                <div class="profile-head">

                    <div class="profile-avatar" id="profileAvatar">${who.photo ? `<img src="${escapeHtml(who.photo)}" alt="">` : escapeHtml(initial)}</div>

                    <div class="profile-who">

                        <h2>${escapeHtml(who.name || t("profile.no_name"))}${levelChipHtml()}</h2>

                        <p class="hint">${who.email ? escapeHtml(who.email) : escapeHtml(t("profile.signin_hint"))}</p>

                    </div>

                    ${who.signedIn
                        ? `<button class="btn btn-secondary" id="profileSignOut" type="button">${escapeHtml(t("auth.signout"))}</button>`
                        : `<div id="profileGoogle"></div>`}

                </div>

                <div class="profile-stats">

                    <div class="stat"><span>${totals.seen}</span><small>${escapeHtml(t("profile.words_seen"))}</small></div>

                    <div class="stat"><span>${totals.searched}</span><small>${escapeHtml(t("profile.words_searched"))}</small></div>

                    <div class="stat"><span>${stats.streak}</span><small>${escapeHtml(t("profile.streak"))}</small></div>

                    <div class="stat"><span>${bestQuizText()}</span><small>${escapeHtml(t("profile.quiz_best"))}</small></div>

                </div>

            </section>

            <div class="profile-tabs">

                ${tabs.map(([key, label]) => `<button class="profile-tab${key === profileSection ? " on" : ""}" type="button" data-section="${key}">${escapeHtml(label)}</button>`).join("")}

            </div>

            <div id="profileBody"></div>

        `;

        content.querySelectorAll("[data-section]").forEach(button => {

            button.addEventListener("click", () => {

                profileSection = button.dataset.section;

                content.querySelectorAll("[data-section]").forEach(other => other.classList.toggle("on", other === button));

                paintProfileSection(content);
            });
        });

        const signOut = el("profileSignOut");

        if (signOut) signOut.addEventListener("click", () => {

            if (window.Auth) Auth.signOut();

            renderProfile(content);
        });

        const googleBox = el("profileGoogle");

        if (googleBox && window.Auth) Auth.renderButton(googleBox).catch(() => null);

        paintProfileSection(content);
    }

    /* ======================================================
       Weekly report
    ====================================================== */

    function renderReport(content) {

        const stats = profileStats();

        const streak = (() => { try { return Daily.currentStreak(); } catch (error) { return { count: 0, week: [] }; } })();

        const activeDays = (streak.week || []).filter(day => day.active).length;

        const lines = [

            t("report.line_words", { n: stats.words }),

            t("report.line_sentences", { n: stats.sentences }),

            t("report.line_days", { n: activeDays }),

            t("report.line_streak", { n: stats.streak })

        ];

        content.innerHTML = levelReportHtml() + `

            <section class="card">

                <h2><i class="fa-solid fa-file-lines" aria-hidden="true"></i> ${escapeHtml(t("report.title"))}</h2>

                <p class="hint">${escapeHtml(t("report.lead"))}</p>

                <ul class="report-list">

                    ${lines.map(line => `<li>${escapeHtml(line)}</li>`).join("")}

                </ul>

                <button class="btn btn-secondary" id="reportCopy" type="button"><i class="fa-regular fa-copy" aria-hidden="true"></i> ${escapeHtml(t("report.copy"))}</button>

                <p class="hint" id="reportStatus" role="status"></p>

            </section>

        `;

        const copy = el("reportCopy");

        if (copy) copy.addEventListener("click", () => {

            const text = lines.join("\n");

            const done = () => { const s = el("reportStatus"); if (s) s.textContent = t("report.copied"); };

            if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done).catch(done);

            else done();

        });

    }

    /* ======================================================
       Admin (structure only, closed until Google sign-in)
    ====================================================== */

    const ADMIN_KEY = "eb.admin.pw";

    const adminState = { tab: "ideas", ideas: null, ann: null, sessions: null, busy: false, error: "" };

    function adminPasswordValue() {

        try { return sessionStorage.getItem(ADMIN_KEY) || ""; }

        catch (error) { return ""; }

    }

    function setAdminPassword(value) {

        try { if (value) sessionStorage.setItem(ADMIN_KEY, value); else sessionStorage.removeItem(ADMIN_KEY); }

        catch (error) { /* ignore */ }

    }

    async function adminApi(action, extra) {

        const config = window.EB_CONFIG || {};

        if (!config.adminApiUrl) throw new Error("no endpoint");

        const response = await fetch(config.adminApiUrl, {

            method: "POST",

            headers: { "Content-Type": "text/plain;charset=utf-8" },

            body: JSON.stringify({ action: action, password: adminPasswordValue(), ...(extra || {}) })

        });

        const data = await response.json();

        if (data && data.error === "auth") { setAdminPassword(""); throw new Error("auth"); }

        if (!data || !data.ok) throw new Error((data && data.error) || "failed");

        return data;

    }

    function adminLoginHtml() {

        return `

            <section class="card">

                <h2><i class="fa-solid fa-lock" aria-hidden="true"></i> ${escapeHtml(t("admin.title"))}</h2>

                <p class="hint">${escapeHtml(t("admin.locked_text"))}</p>

                <div class="suggest-form">

                    <label class="field"><span>${escapeHtml(t("admin.password"))}</span>

                        <input type="password" id="adminPassword" autocomplete="current-password">

                    </label>

                    <button class="btn btn-primary" id="adminLogin" type="button"><i class="fa-solid fa-right-to-bracket" aria-hidden="true"></i> ${escapeHtml(t("admin.enter"))}</button>

                    <p class="hint" id="adminStatus" role="status"></p>

                </div>

            </section>

        `;

    }

    function adminShellHtml() {

        const tab = adminState.tab;

        return `

            <section class="card">

                <h2><i class="fa-solid fa-lock-open" aria-hidden="true"></i> ${escapeHtml(t("admin.title"))}</h2>

                <div class="admin-tabs">

                    <button class="admin-tab${tab === "ideas" ? " is-on" : ""}" data-tab="ideas">${escapeHtml(t("admin.ideas"))}</button>

                    <button class="admin-tab${tab === "announcement" ? " is-on" : ""}" data-tab="announcement">${escapeHtml(t("admin.announcement"))}</button>

                    <button class="admin-tab${tab === "sessions" ? " is-on" : ""}" data-tab="sessions">${escapeHtml(t("admin.sessions"))}</button>

                </div>

                <div id="adminPanel" class="admin-panel"></div>

                <p class="hint" id="adminStatus" role="status"></p>

            </section>

        `;

    }

    function paintAdminIdeas() {

        const panel = el("adminPanel");

        if (!panel) return;

        const list = adminState.ideas || [];

        if (!list.length) { panel.innerHTML = `<p class="hint">${escapeHtml(t("admin.no_ideas"))}</p>`; return; }

        panel.innerHTML = list.map(item => `

            <article class="admin-row">

                <div>

                    <strong>${escapeHtml(item.name || t("admin.anonymous"))}</strong>

                    <span class="hint">${escapeHtml(String(item.created || "").slice(0, 10))}${item.email ? " · " + escapeHtml(item.email) : ""}</span>

                    <p>${escapeHtml(item.idea || "")}</p>

                    ${item.fileUrl ? `<a class="btn btn-secondary" href="${escapeHtml(item.fileUrl)}" target="_blank" rel="noopener"><i class="fa-solid fa-download" aria-hidden="true"></i> ${escapeHtml(t("admin.download"))}</a>` : ""}

                </div>

                ${item.fileUrl && /\.(png|jpe?g|gif|webp)$/i.test(item.fileName || "") ? `<img class="admin-thumb" src="${escapeHtml(item.fileUrl)}" alt="">` : ""}

            </article>

        `).join("");

    }

    function paintAdminAnnouncement() {

        const panel = el("adminPanel");

        if (!panel) return;

        const ann = adminState.ann || { on: false, text: "" };

        panel.innerHTML = `

            <label class="field"><span>${escapeHtml(t("admin.announcement_text"))}</span>

                <textarea id="annText" rows="3" placeholder="${escapeHtml(t("admin.announcement_ph"))}">${escapeHtml(ann.text || "")}</textarea>

            </label>

            <label class="admin-toggle"><input type="checkbox" id="annOn" ${ann.on ? "checked" : ""}> ${escapeHtml(t("admin.announcement_on"))}</label>

            <button class="btn btn-primary" id="annSave" type="button"><i class="fa-solid fa-floppy-disk" aria-hidden="true"></i> ${escapeHtml(t("admin.save"))}</button>

        `;

        const save = el("annSave");

        if (save) save.addEventListener("click", async () => {

            const status = el("adminStatus");

            try {

                await adminApi("announcementSet", { text: el("annText").value || "", on: el("annOn").checked });

                if (status) status.textContent = t("admin.saved");

                refreshSessionBanner();

            }

            catch (error) { if (status) status.textContent = t("admin.failed"); }

        });

    }

    function sessionFormHtml(item) {

        const s = item || {};

        return `

            <div class="admin-session-form">

                <input type="hidden" id="sessId" value="${escapeHtml(s.id || "")}">

                <input type="text" id="sessLevel" placeholder="${escapeHtml(t("admin.level"))}" value="${escapeHtml(s.level || "")}">

                <input type="text" id="sessTopic" placeholder="${escapeHtml(t("admin.topic"))}" value="${escapeHtml(s.topic || "")}">

                <input type="date" id="sessDate" value="${escapeHtml(s.date || "")}">

                <input type="time" id="sessTime" value="${escapeHtml(s.time || "")}">

                <input type="number" id="sessDuration" min="0" placeholder="${escapeHtml(t("admin.duration"))}" value="${escapeHtml(String(s.duration || ""))}">

                <input type="url" id="sessJoin" placeholder="https://meet…" value="${escapeHtml(s.join || "")}">

                <input type="text" id="sessNotes" placeholder="${escapeHtml(t("admin.notes"))}" value="${escapeHtml(s.notes || "")}">

                <button class="btn btn-primary" id="sessSave" type="button"><i class="fa-solid fa-floppy-disk" aria-hidden="true"></i> ${escapeHtml(t("admin.save"))}</button>

            </div>

        `;

    }

    function paintAdminSessions() {

        const panel = el("adminPanel");

        if (!panel) return;

        const list = adminState.sessions || [];

        panel.innerHTML = sessionFormHtml(null) + `

            <div class="admin-sessions">

                ${list.map(item => `

                    <div class="admin-row admin-session">

                        <div>

                            <strong>${escapeHtml(item.topic || "")}</strong>

                            <span class="hint">${escapeHtml(item.level || "")} · ${escapeHtml(item.date || "")} ${escapeHtml(item.time || "")}</span>

                        </div>

                        <div class="admin-actions">

                            <button class="btn btn-secondary" data-edit="${escapeHtml(item.id)}" type="button"><i class="fa-solid fa-pen" aria-hidden="true"></i></button>

                            <button class="btn btn-danger" data-del="${escapeHtml(item.id)}" type="button"><i class="fa-solid fa-trash" aria-hidden="true"></i></button>

                        </div>

                    </div>

                `).join("")}

            </div>

        `;

        const save = el("sessSave");

        if (save) save.addEventListener("click", async () => {

            const status = el("adminStatus");

            const session = {

                id: el("sessId").value || "",

                level: el("sessLevel").value.trim(),

                topic: el("sessTopic").value.trim(),

                date: el("sessDate").value,

                time: el("sessTime").value,

                duration: el("sessDuration").value,

                join: el("sessJoin").value.trim(),

                notes: el("sessNotes").value.trim()

            };

            if (!session.topic || !session.date) { if (status) status.textContent = t("admin.failed"); return; }

            try {

                await adminApi("sessionSave", { session: session });

                if (status) status.textContent = t("admin.saved");

                await loadAdminTab("sessions");

            }

            catch (error) { if (status) status.textContent = t("admin.failed"); }

        });

        panel.querySelectorAll("[data-edit]").forEach(button => button.addEventListener("click", () => {

            const item = (adminState.sessions || []).find(x => String(x.id) === button.dataset.edit);

            if (!item) return;

            panel.querySelector(".admin-session-form").outerHTML = sessionFormHtml(item);

            paintAdminSessionsBound();

        }));

        panel.querySelectorAll("[data-del]").forEach(button => button.addEventListener("click", async () => {

            try {

                await adminApi("sessionDelete", { id: button.dataset.del });

                await loadAdminTab("sessions");

            }

            catch (error) { const status = el("adminStatus"); if (status) status.textContent = t("admin.failed"); }

        }));

    }

    function paintAdminSessionsBound() {

        const panel = el("adminPanel");

        if (!panel) return;

        const save = el("sessSave");

        if (!save) return;

        save.addEventListener("click", async () => {

            const status = el("adminStatus");

            const session = {

                id: el("sessId").value || "",

                level: el("sessLevel").value.trim(),

                topic: el("sessTopic").value.trim(),

                date: el("sessDate").value,

                time: el("sessTime").value,

                duration: el("sessDuration").value,

                join: el("sessJoin").value.trim(),

                notes: el("sessNotes").value.trim()

            };

            try {

                await adminApi("sessionSave", { session: session });

                if (status) status.textContent = t("admin.saved");

                await loadAdminTab("sessions");

            }

            catch (error) { if (status) status.textContent = t("admin.failed"); }

        });

    }

    async function loadAdminTab(tab) {

        adminState.tab = tab || adminState.tab;

        const status = el("adminStatus");

        if (tab === "ideas") {

            try { const data = await adminApi("ideas"); adminState.ideas = data.ideas || []; }

            catch (error) { if (status) status.textContent = t("admin.failed"); }

            paintAdminIdeas();

        }

        else if (tab === "announcement") {

            try { adminState.ann = await adminApi("announcementGet"); }

            catch (error) { if (status) status.textContent = t("admin.failed"); }

            paintAdminAnnouncement();

        }

        else {

            try {

                const config = window.EB_CONFIG || {};

                if (config.adminApiUrl) {

                    const response = await fetch(config.adminApiUrl + "?action=sessions", { cache: "no-store" });

                    const data = await response.json();

                    adminState.sessions = (data && data.sessions) || [];

                }

            }

            catch (error) { if (status) status.textContent = t("admin.failed"); }

            paintAdminSessions();

        }

    }

    function renderAdmin(content) {

        const config = window.EB_CONFIG || {};

        if (!config.adminApiUrl) {

            content.innerHTML = `

                <section class="card">

                    <h2><i class="fa-solid fa-lock" aria-hidden="true"></i> ${escapeHtml(t("admin.title"))}</h2>

                    <p class="support-lead">${escapeHtml(t("admin.not_connected"))}</p>

                    <p class="hint">${escapeHtml(t("admin.locked_text"))}</p>

                </section>

            `;

            return;

        }

        if (!adminPasswordValue()) {

            content.innerHTML = adminLoginHtml();

            const login = el("adminLogin");

            if (login) login.addEventListener("click", async () => {

                const status = el("adminStatus");

                setAdminPassword(el("adminPassword").value || "");

                try {

                    await adminApi("login");

                    renderAdmin(content);

                }

                catch (error) {

                    setAdminPassword("");

                    if (status) status.textContent = t("admin.wrong_password");

                }

            });

            return;

        }

        content.innerHTML = adminShellHtml();

        content.querySelectorAll(".admin-tab").forEach(button => button.addEventListener("click", () => {

            content.querySelectorAll(".admin-tab").forEach(b => b.classList.toggle("is-on", b === button));

            loadAdminTab(button.dataset.tab);

        }));

        loadAdminTab(adminState.tab);

    }

    function renderSettings(content) {

        const settings = loadSettings();

        const version = VERSION;

        content.innerHTML = `

            <section class="card">

                <h2>${escapeHtml(t("nav.settings"))}</h2>

                <div class="settings-row">

                    <div>

                        <strong>${escapeHtml(t("settings.lang"))}</strong>

                        <p class="hint">${escapeHtml(t("settings.lang_hint"))}</p>

                    </div>

                    <div class="segmented" role="group" aria-label="${escapeHtml(t("settings.lang"))}">

                        <button class="segment${I18N.get() === "en" ? " active" : ""}" data-lang="en">English</button>

                        <button class="segment${I18N.get() === "ar" ? " active" : ""}" data-lang="ar">العربية</button>

                    </div>

                </div>

                <div class="settings-row">

                    <div>

                        <strong>${escapeHtml(t("settings.theme"))}</strong>

                        <p class="hint">${escapeHtml(t("settings.theme_hint"))}</p>

                    </div>

                    <button class="btn btn-secondary" id="themeToggleBtn">

                        ${escapeHtml(settings.theme === "light" ? t("settings.theme_dark") : t("settings.theme_light"))}

                    </button>

                </div>

                <div class="settings-row">

                    <div>

                        <strong>${escapeHtml(t("settings.accent"))}</strong>

                        <p class="hint">${escapeHtml(t("settings.accent_hint"))}</p>

                    </div>

                    <div class="accent-swatches" role="group" aria-label="${escapeHtml(t("settings.accent"))}">

                        ${ACCENTS.map(item => `<button type="button" class="accent-swatch${settings.accent === item.id ? " is-on" : ""}" data-accent="${item.id}" style="background:${item.color}" title="${escapeHtml(t("accent." + item.id))}" aria-label="${escapeHtml(t("accent." + item.id))}" aria-pressed="${settings.accent === item.id}"></button>`).join("")}

                    </div>

                </div>

                <div class="settings-row">

                    <div>

                        <strong>${escapeHtml(t("settings.install"))}</strong>

                        <p class="hint" id="installHint">${escapeHtml(t("settings.install_hint"))}</p>

                    </div>

                    <button class="btn btn-primary" id="installAppBtn">${escapeHtml(t("settings.install_btn"))}</button>

                </div>

                <div class="settings-row column">

                    <div>

                        <strong>${escapeHtml(t("settings.speech"))}</strong>

                        <p class="hint">${escapeHtml(t("settings.speech_hint"))}</p>

                    </div>

                    <input type="range" id="rateSlider" min="0.6" max="1.3" step="0.1"

                           value="${settings.speechRate}">

                    <span id="rateValue">${settings.speechRate}x</span>

                </div>

                <div class="settings-row">

                    <div>

                        <strong>${escapeHtml(t("settings.voice"))}</strong>

                        <p class="hint">${escapeHtml(t("settings.voice_hint"))}</p>

                    </div>

                    <div class="audio-group">

                        <button class="audio-btn" data-test="us">${escapeHtml(t("common.us"))}</button>

                        <button class="audio-btn" data-test="uk">${escapeHtml(t("common.uk"))}</button>

                    </div>

                </div>

                <div class="settings-row">

                    <div>

                        <strong>${escapeHtml(t("settings.data"))}</strong>

                        <p class="hint">${escapeHtml(t("settings.data_hint"))}</p>

                    </div>

                    <button class="btn btn-danger" id="clearAllBtn">${escapeHtml(t("settings.clear"))}</button>

                </div>

                <section class="ce-settings" id="ce-settings" data-enabled="1">

                    <h3>${escapeHtml(t("settings.ce_title"))}</h3>

                    <p class="ce-sub">${escapeHtml(t("settings.ce_sub"))}</p>

                    <div class="ce-row">

                        <span class="ce-label">${escapeHtml(t("settings.ce_enabled"))}</span>

                        <label class="ce-switch">

                            <input type="checkbox" id="ce-enabled" aria-label="${escapeHtml(t("settings.ce_enabled"))}">

                            <span></span>

                        </label>

                    </div>

                    <div class="ce-row">

                        <span class="ce-label">${escapeHtml(t("settings.ce_voice"))}</span>

                        <label class="ce-switch">

                            <input type="checkbox" id="ce-voice" checked aria-label="${escapeHtml(t("settings.ce_voice"))}">

                            <span></span>

                        </label>

                    </div>

                    <div class="ce-row">

                        <span class="ce-label">${escapeHtml(t("settings.ce_look"))}</span>

                        <div class="ce-gender" role="radiogroup" aria-label="${escapeHtml(t("settings.ce_look"))}">

                            <label><input type="radio" name="ce-gender" value="girl" checked> ${escapeHtml(t("settings.ce_girl"))}</label>

                            <label><input type="radio" name="ce-gender" value="boy"> ${escapeHtml(t("settings.ce_boy"))}</label>

                        </div>

                    </div>

                </section>

                <div class="about-box">

                    <strong>${escapeHtml(t("settings.about"))}</strong>

                    <p class="hint">${escapeHtml(t("settings.about_text"))}</p>

                    <p class="hint">${escapeHtml(t("settings.version", { version }))}</p>

                </div>

            </section>

        `;

        content.querySelectorAll("[data-lang]").forEach(button => {

            button.addEventListener("click", () => {

                if (button.dataset.lang !== I18N.get()) I18N.set(button.dataset.lang);

            });

        });

        const themeToggle = el("themeToggleBtn");

        if (themeToggle) {

            themeToggle.addEventListener("click", () => {

                toggleTheme();

                loadPage("settings");

            });

        }

        content.querySelectorAll(".accent-swatch").forEach(swatch => {

            swatch.addEventListener("click", () => {

                const current = loadSettings();

                current.accent = swatch.dataset.accent;

                saveSettings(current);

                applyAccent(current.accent);

                loadPage("settings");

            });

        });

        const installBtn = el("installAppBtn");

        if (installBtn) {

            installBtn.addEventListener("click", () => {

                const hint = el("installHint");

                const say = state => {

                    if (!hint) return;

                    if (state === "ios") hint.textContent = t("settings.install_ios");

                    else if (state === "accepted" || state === "installed") hint.textContent = t("settings.install_done");

                    else if (state === "unavailable") hint.textContent = t("settings.install_unavailable");

                };

                if (typeof window.EBInstall !== "function") { say("unavailable"); return; }

                window.EBInstall().then(say).catch(() => say("unavailable"));

            });

        }

        const slider = el("rateSlider");

        const rateValue = el("rateValue");

        if (slider) {

            slider.addEventListener("input", () => {

                const value = Number(slider.value);

                if (rateValue) rateValue.textContent = value + "x";

                const current = loadSettings();

                current.speechRate = value;

                saveSettings(current);

            });

        }

        content.querySelectorAll("[data-test]").forEach(button => {

            button.addEventListener("click", () => {

                Speech.say("This app helps you speak with confidence.", button.dataset.test, button);

            });

        });

        const clearAll = el("clearAllBtn");

        if (clearAll) {

            clearAll.addEventListener("click", () => {

                const language = I18N.get();

                clearHistory();

                clearAllData();

                clearApiCache();

                typedSentence = "";

                // the interface language is not learner data: keep it
                saveData("englishbot_lang", language);

                // the saved theme is gone too, so go back to the default
                applyTheme(loadSettings().theme);

                showToast(t("settings.cleared"));

                loadPage("settings");

            });

        }

        // The companion card. CECompanion owns the state; this only
        // reflects it and writes back on change.
        const ceCard = content.querySelector("#ce-settings");

        if (ceCard && window.CECompanion) {

            const ceToggle = ceCard.querySelector("#ce-enabled");

            const ceVoice = ceCard.querySelector("#ce-voice");

            const ceRadios = ceCard.querySelectorAll('input[name="ce-gender"]');

            const ceSync = next => {

                const s = next || window.CECompanion.getSettings();

                if (ceToggle) ceToggle.checked = !!s.enabled;

                if (ceVoice) ceVoice.checked = s.voice !== false;

                ceCard.setAttribute("data-enabled", s.enabled ? "1" : "0");

                ceRadios.forEach(radio => { radio.checked = radio.value === s.gender; });

            };

            ceSync(null);

            if (ceToggle) {

                ceToggle.addEventListener("change", () => {

                    ceSync(window.CECompanion.setSettings({ enabled: ceToggle.checked }));

                });

            }

            if (ceVoice) {

                ceVoice.addEventListener("change", () => ceSync(window.CECompanion.setSettings({ voice: ceVoice.checked })));

            }

            ceRadios.forEach(radio => {

                radio.addEventListener("change", () => {

                    if (radio.checked) ceSync(window.CECompanion.setSettings({ gender: radio.value }));

                });

            });

        }

    }

    /* ======================================================
       Init
    ====================================================== */

    function init() {

        // The admin panel lives on its own page now; an old #admin
        // link still lands there instead of a dead route.
        if (String(location.hash || "").replace(/^#\/?/, "") === "admin") {

            location.replace("./admin.html");

            return;

        }

        I18N.load();

        const settings = loadSettings();

        applyAccent(settings.accent);

        applyTheme(settings.theme);

        bindNavigation();

        applyLanguage();

        // Opening the site, or any link to it, starts on Home. Only a
        // direct link to a page (#quiz, #support) goes somewhere else:
        // a returning visitor is never dropped onto their profile, and
        // the last page they happened to be on is not resumed either.
        const fromHash = String(location.hash || "").replace(/^#\/?/, "");

        const startPage = PAGES.indexOf(fromHash) > -1 ? fromHash : "home";

        loadPage(startPage, { scroll: false });

        // A learner who signed in on this device earlier stays signed in:
        // a stored token past its hour is replaced silently by Google.
        if (window.Auth && Auth.restore) Auth.restore();

        refreshSessionBanner();

        // The first page is drawn: the boot guard can stand down.
        if (typeof window.__appReady === "function") window.__appReady();

    }

    return {

        init,

        loadPage,

        refresh,

        applyTheme,

        applyLanguage,

        getCurrentPage() {

            return currentPage;

        }

    };

})();

/* ==========================================================
   End of ui.js
========================================================== */
