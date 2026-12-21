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

        "placement", "contact", "support", "settings"

    ];

    const VERSION = "9.5.0";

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

    function ensureProgressNav() {

        const menu = document.querySelector(".sidebar .menu");

        if (!menu) return;

        addNavItem(menu, "progress", "fa-chart-simple", "history");

        addNavItem(menu, "support", "fa-hand-holding-heart", "contact");

        // Keep the version stamp honest even when index.html is older.
        const stamp = document.querySelector(".sidebar-footer small");

        if (stamp && typeof VERSION !== "undefined") stamp.textContent = "Version " + VERSION + " · 22 Dec 2026";

    }

    function bindNavigation() {

        ensureProgressNav();

        document.querySelectorAll(".nav-item").forEach(item => {

            item.addEventListener("click", () => loadPage(item.dataset.page));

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

        { id: "teal", color: "#21B6A8" }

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

    function toggleTheme() {

        const settings = loadSettings();

        settings.theme = settings.theme === "light" ? "dark" : "light";

        saveSettings(settings);

        applyTheme(settings.theme);

    }

    /* ======================================================
       Router
    ====================================================== */

    function loadPage(page, options) {

        if (PAGES.indexOf(page) === -1) page = "home";

        const input = el("userInput");

        if (input) typedSentence = input.value;

        if (currentPage === "placement" && page !== "placement" &&

            typeof Placement !== "undefined") {

            Placement.stop();
        }

        currentPage = page;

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

        closeSidebar();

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

    function renderHome(content) {

        const totalWords = Object.keys((window.VOCAB_DATA && window.VOCAB_DATA.levels) || {})

            .reduce((sum, key) => sum + window.VOCAB_DATA.levels[key].length, 0);

        const favorites = (typeof getFavorites === "function" ? getFavorites() : []) || [];

        const history = (typeof getHistory === "function" ? getHistory() : []) || [];

        const totalLabel = totalWords.toLocaleString("en-US");

        content.innerHTML = `

            <section class="card hero">

                <h2>${escapeHtml(t("home.hero.title"))} <span lang="en">Consistency English</span> <i class="fa-solid fa-hand" aria-hidden="true"></i></h2>

                <p>${escapeHtml(t("home.hero.text"))}</p>

            </section>

            ${dailyCardHtml()}

            <section class="dashboard">

                <div class="card action-card" data-page="checker">

                    <i class="fa-solid fa-spell-check" aria-hidden="true"></i>

                    <h3>${escapeHtml(t("home.grammar.title"))}</h3>

                    <p>${escapeHtml(t("home.grammar.text"))}</p>

                    <span class="action-link">${escapeHtml(t("home.open"))} <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></span>

                </div>

                <div class="card action-card" data-page="vocabulary">

                    <i class="fa-solid fa-graduation-cap" aria-hidden="true"></i>

                    <h3>${escapeHtml(t("home.vocab.title"))}</h3>

                    <p>${escapeHtml(t("home.vocab.text", { total: totalLabel }))}</p>

                    <span class="action-link">${escapeHtml(t("home.open"))} <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></span>

                </div>

                <div class="card action-card" data-page="placement">

                    <i class="fa-solid fa-ranking-star" aria-hidden="true"></i>

                    <h3>${escapeHtml(t("nav.placement"))}</h3>

                    <p>${escapeHtml(t("home.placement.text"))}</p>

                    <span class="action-link">${escapeHtml(t("home.open"))} <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></span>

                </div>

            </section>

            <section class="stats-grid">

                <div class="stat-card">

                    <i class="fa-solid fa-book-open" aria-hidden="true"></i>

                    <p class="stat-number">${totalLabel}</p>

                    <p>${escapeHtml(t("home.stat.words"))}</p>

                </div>

                <div class="stat-card">

                    <i class="fa-solid fa-heart" aria-hidden="true"></i>

                    <p class="stat-number">${favorites.length}</p>

                    <p>${escapeHtml(t("home.stat.saved"))}</p>

                </div>

                <div class="stat-card">

                    <i class="fa-solid fa-clock-rotate-left" aria-hidden="true"></i>

                    <p class="stat-number">${history.length}</p>

                    <p>${escapeHtml(t("home.stat.checked"))}</p>

                </div>

            </section>

            <section class="card">

                <h2>${escapeHtml(t("home.how.title"))} <span lang="en">Consistency English</span></h2>

                <ol class="howto-list">

                    <li><strong>${escapeHtml(t("home.how.1.title"))}</strong> ${escapeHtml(t("home.how.1.text"))}</li>

                    <li><strong>${escapeHtml(t("home.how.2.title"))}</strong> ${escapeHtml(t("home.how.2.text", { total: totalLabel }))}</li>

                    <li><strong>${escapeHtml(t("home.how.3.title"))}</strong> ${escapeHtml(t("home.how.3.text"))}</li>

                </ol>

                <p class="hint">${escapeHtml(t("home.hint"))}</p>

            </section>

        `;

        content.querySelectorAll("[data-page]").forEach(card => {

            card.addEventListener("click", () => loadPage(card.dataset.page));

        });

        bindDaily();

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

                        <p class="hint">${escapeHtml(t("page.placement.sub"))}</p>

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

                        <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAASgAAAEoAQMAAADRyf5aAAAABlBMVEUKERn///900xqcAAABgklEQVR42u2aSw4CMQxDLe5/5yBo43yaGSHEDhdYQMPmKXGcdmCfLChKUd9GYa33H9bHv/qOPfDJ+ocoOFgYSMuMyBZD8Sq8EpvFCXCCa0e8Bl47w2C1MsXrJr8WrV2Q4nWrXy9GS76QuEm/Dl7sj8dL/XHgRWvhFbi9RHId4tX0i7D2e5sKtxfiVeuRvnVnFn8x6f2k9wEO7l2DoHj1/IrmSJtqbAHKr673DsfVzH1+1KZ4lf7o3EB7Tw1bO+LV9ctLMFHyjBOvQb+yvSfBnWXi1fQrzATPdIKZeA28ODSaK1pxr+LV5qE4JczzNj2GeNX+mEuytEtofryYhxCnq/Ss7jHEq83blo68QtLCjolXq0dDY5byS7yOecjcVRjL0fIELl7t/KtM13mElL8f/USUnqsWdUy8zv4YfTGDM/mJi3k77hpzkYYVE6+uX4bzwoMGVrwmXi5mSG5V94/3vCKnkB85Ea9Bv5IL45EhlF/X/RFVwGJ8FK/Jf+nJQUX9POoJaWYrCKOetxkAAAAASUVORK5CYII=" alt="${escapeHtml(t("support.qr_alt"))}" width="296" height="296" loading="lazy">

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

    }

    /* ======================================================
       Init
    ====================================================== */

    function init() {

        I18N.load();

        const settings = loadSettings();

        applyAccent(settings.accent);

        applyTheme(settings.theme);

        bindNavigation();

        applyLanguage();

        loadPage(settings.lastPage || "home", { scroll: false });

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
