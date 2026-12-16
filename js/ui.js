/* ==========================================================
   English-Bot
   ui.js
   Pages, navigation, theme and the mobile sidebar.
========================================================== */

"use strict";

const UI = (() => {

    const TITLES = {

        home: { title: "Home", subtitle: "Improve your English every day." },
        checker: { title: "Grammar", subtitle: "Find the mistake, read the correction, hear it." },
        vocabulary: { title: "Vocabulary", subtitle: "Words by CEFR level, A1 to C1." },
        dictionary: { title: "Dictionary", subtitle: "Meaning, pronunciation and examples." },
        favorites: { title: "Favorites", subtitle: "The words you saved." },
        history: { title: "History", subtitle: "Sentences you checked." },

        contact: { title: "تواصل معنا", subtitle: "Found a mistake or something broken? Tell us." },
        settings: { title: "Settings", subtitle: "Theme, voice and saved data." }

    };

    let currentPage = "home";

    function escapeHtml(value) {

        return WordView ? WordView.escapeHtml(value) : String(value || "");

    }

    function el(id) {

        return document.getElementById(id);

    }

    /* ======================================================
       Navigation
    ====================================================== */

    function bindNavigation() {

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

    function loadPage(page) {

        if (!TITLES[page]) page = "home";

        currentPage = page;

        document.querySelectorAll(".nav-item").forEach(item => {

            item.classList.toggle("active", item.dataset.page === page);

        });

        const title = el("pageTitle");

        const subtitle = el("pageSubtitle");

        if (title) title.textContent = TITLES[page].title;

        if (subtitle) subtitle.textContent = TITLES[page].subtitle;

        const settings = loadSettings();

        settings.lastPage = page;

        saveSettings(settings);

        closeSidebar();

        render(page);

        window.scrollTo({ top: 0 });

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

            case "contact": renderContact(content); break;

            case "settings": renderSettings(content); break;

            default: renderHome(content);

        }

    }

    function renderHome(content) {

        const totalWords = Object.keys((window.VOCAB_DATA && window.VOCAB_DATA.levels) || {})

            .reduce((sum, key) => sum + window.VOCAB_DATA.levels[key].length, 0);

        const favorites = (typeof getFavorites === "function" ? getFavorites() : []) || [];

        const history = (typeof getHistory === "function" ? getHistory() : []) || [];

        content.innerHTML = `

            <section class="card hero">

                <h2>Welcome to <span lang="ar" dir="rtl">إنجليزي صح</span> 👋</h2>

                <p>Check your grammar, hear the correction, and learn words level by level.</p>

            </section>

            <section class="dashboard">

                <div class="card action-card" data-page="checker">

                    <i class="fa-solid fa-spell-check"></i>

                    <h3>Grammar Checker</h3>

                    <p>Type a sentence, see the mistake and the corrected sentence, then listen to it.</p>

                    <span class="action-link">Open <i class="fa-solid fa-arrow-right"></i></span>

                </div>

                <div class="card action-card" data-page="vocabulary">

                    <i class="fa-solid fa-graduation-cap"></i>

                    <h3>Vocabulary</h3>

                    <p>${totalWords} words from A1 to C1, with Arabic meaning and pronunciation.</p>

                    <span class="action-link">Open <i class="fa-solid fa-arrow-right"></i></span>

                </div>

            </section>

            <section class="stats-grid">

                <div class="stat-card">

                    <i class="fa-solid fa-book-open"></i>

                    <h3>${totalWords}</h3>

                    <p>words in the list</p>

                </div>

                <div class="stat-card">

                    <i class="fa-solid fa-heart"></i>

                    <h3>${favorites.length}</h3>

                    <p>saved words</p>

                </div>

                <div class="stat-card">

                    <i class="fa-solid fa-clock-rotate-left"></i>

                    <h3>${history.length}</h3>

                    <p>checked sentences</p>

                </div>

            </section>

        `;

        content.querySelectorAll("[data-page]").forEach(card => {

            card.addEventListener("click", () => loadPage(card.dataset.page));

        });

    }

    function renderChecker(content) {

        content.innerHTML = `

            <section class="card">

                <div class="card-head">

                    <div>

                        <h2>Grammar Checker</h2>

                        <p class="hint">اكتب جملتك الإنجليزية، ثم اضغط Check grammar</p>

                    </div>

                </div>

                <textarea id="userInput"

                          rows="5"

                          maxlength="1000"

                          spellcheck="false"

                          placeholder="Type an English sentence, for example: he are going to school"></textarea>

                <div class="input-meta">

                    <span id="charCount">0 / 1000</span>

                    <span class="hint">Ctrl + Enter to check</span>

                </div>

                <div class="action-row">

                    <button class="btn btn-primary" id="checkBtn">

                        <i class="fa-solid fa-wand-magic-sparkles"></i> Check grammar

                    </button>

                    <button class="btn btn-secondary" id="clearBtn">Clear</button>

                </div>

                <div class="examples">

                    <span class="examples-label">Try:</span>

                    ${GrammarTab.examples.map(text =>

                        '<button class="chip-example" data-example="' + escapeHtml(text) + '">' +

                        escapeHtml(text) + '</button>'

                    ).join("")}

                </div>

            </section>

            <div id="grammarResult"></div>

        `;

        GrammarTab.mount();

    }

    function renderVocabulary(content) {

        content.innerHTML = `

            <section class="card">

                <div class="card-head">

                    <div>

                        <h2>Vocabulary</h2>

                        <p class="hint">اضغط على أي كلمة لترى معناها بالعربية، نطقها، وشرحها بالإنجليزية</p>

                    </div>

                </div>

                <div class="search-box">

                    <i class="fa-solid fa-magnifying-glass"></i>

                    <input id="vocabSearch"

                           type="search"

                           autocomplete="off"

                           placeholder="Search a word...">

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

                <button class="btn btn-secondary hidden" id="vocabMore">Show more words</button>

            </section>

        `;

        VocabTab.mount();

    }

    function renderDictionary(content) {

        const recent = (typeof getRecentSearches === "function" ? getRecentSearches() : []) || [];

        content.innerHTML = `

            <section class="card">

                <div class="card-head">

                    <div>

                        <h2>Dictionary</h2>

                        <p class="hint">ابحث عن أي كلمة إنجليزية</p>

                    </div>

                </div>

                <div class="search-row">

                    <div class="search-box">

                        <i class="fa-solid fa-magnifying-glass"></i>

                        <input id="dictionaryInput"

                               type="text"

                               autocomplete="off"

                               autocapitalize="none"

                               placeholder="Enter an English word">

                    </div>

                    <button class="btn btn-primary" id="dictionarySearchBtn">Search</button>

                </div>

                ${recent.length ? `

                <div class="examples">

                    <span class="examples-label">Recent:</span>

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

    function renderFavorites(content) {

        const favorites = (typeof getFavorites === "function" ? getFavorites() : []) || [];

        if (!favorites.length) {

            content.innerHTML = `

                <section class="card">

                    <h2>Favorites</h2>

                    <div class="empty-state">

                        <i class="fa-regular fa-heart"></i>

                        <p>No saved words yet.</p>

                        <p class="hint">Open Vocabulary and tap the heart on any word.</p>

                        <button class="btn btn-primary" id="goVocabulary">Open Vocabulary</button>

                    </div>

                </section>

            `;

            const go = el("goVocabulary");

            if (go) go.addEventListener("click", () => loadPage("vocabulary"));

            return;

        }

        content.innerHTML = `

            <section class="card">

                <h2>Favorites</h2>

                <div class="word-grid" id="favoritesGrid">

                    ${favorites.map(word =>

                        '<button class="word-tile" data-word="' + escapeHtml(word) + '">' +

                        '<span class="word-tile-text">' + escapeHtml(word) + '</span>' +

                        '</button>'

                    ).join("")}

                </div>

            </section>

        `;

        content.querySelectorAll(".word-tile").forEach(tile => {

            tile.addEventListener("click", () => {

                WordSheet.open(tile.dataset.word, "");

            });

        });

    }

    function renderHistory(content) {

        const history = (typeof getHistory === "function" ? getHistory() : []) || [];

        if (!history.length) {

            content.innerHTML = `

                <section class="card">

                    <h2>History</h2>

                    <div class="empty-state">

                        <i class="fa-solid fa-clock-rotate-left"></i>

                        <p>No checked sentences yet.</p>

                        <button class="btn btn-primary" id="goChecker">Check a sentence</button>

                    </div>

                </section>

            `;

            const go = el("goChecker");

            if (go) go.addEventListener("click", () => loadPage("checker"));

            return;

        }

        content.innerHTML = `

            <section class="card">

                <h2>History</h2>

                <ul class="history-list">

                    ${history.map(item => `

                        <li class="history-item" data-text="${escapeHtml(item.text)}">

                            <p>${escapeHtml(item.text)}</p>

                            <small>${formatDate(item.createdAt)}</small>

                        </li>

                    `).join("")}

                </ul>

                <button class="btn btn-danger" id="clearHistoryBtn">Clear history</button>

            </section>

        `;

        content.querySelectorAll(".history-item").forEach(item => {

            item.addEventListener("click", () => {

                sessionStorage.setItem("englishbot_recheck", item.dataset.text);

                loadPage("checker");

            });

        });

        const clear = el("clearHistoryBtn");

        if (clear) {

            clear.addEventListener("click", () => {

                clearHistory();

                showToast("History cleared.");

                loadPage("history");

            });

        }

    }

    function renderContact(content) {

        content.innerHTML = `

            <section class="card">

                <div class="card-head">

                    <div>

                        <h2>تواصل معنا</h2>

                        <p class="hint">وجدت خطأ في التصحيح أو شيئاً لا يعمل؟ اكتبه هنا، وسيصل إلى صاحب التطبيق على بريده.</p>

                    </div>

                </div>

                <form id="contactForm" class="contact-form" novalidate>

                    <label class="field" for="contactMessage">

                        <span class="field-label">What went wrong? <em>ماذا حدث؟</em></span>

                        <textarea id="contactMessage"

                                  rows="5"

                                  maxlength="2000"

                                  placeholder="For example: I typed &quot;He go to school&quot; and the app said the sentence was correct."></textarea>

                    </label>

                    <label class="field" for="contactEmail">

                        <span class="field-label">Your email, if you want an answer <em>بريدك (اختياري)</em></span>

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

                            <i class="fa-solid fa-paper-plane"></i> Send report

                        </button>

                        <span class="hint" id="contactCount">0 / 2000</span>

                    </div>

                    <div id="contactStatus" class="form-status hidden" role="status" aria-live="polite"></div>

                </form>

                <p class="hint contact-note">Your message goes straight to the owner of this app by email. Nothing else is collected.</p>

            </section>

        `;

        ContactTab.mount();

    }

    function renderSettings(content) {

        const settings = loadSettings();

        content.innerHTML = `

            <section class="card">

                <h2>Settings</h2>

                <div class="settings-row">

                    <div>

                        <strong>Theme</strong>

                        <p class="hint">Dark or light.</p>

                    </div>

                    <button class="btn btn-secondary" id="themeToggleBtn">

                        ${settings.theme === "light" ? "Switch to dark" : "Switch to light"}

                    </button>

                </div>

                <div class="settings-row column">

                    <div>

                        <strong>Speech speed</strong>

                        <p class="hint">How fast the pronunciation buttons speak.</p>

                    </div>

                    <input type="range" id="rateSlider" min="0.6" max="1.3" step="0.1"

                           value="${settings.speechRate}">

                    <span id="rateValue">${settings.speechRate}x</span>

                </div>

                <div class="settings-row">

                    <div>

                        <strong>Voice test</strong>

                        <p class="hint">Hear the same word in both accents.</p>

                    </div>

                    <div class="audio-group">

                        <button class="audio-btn" data-test="us">US</button>

                        <button class="audio-btn" data-test="uk">UK</button>

                    </div>

                </div>

                <div class="settings-row">

                    <div>

                        <strong>Saved data</strong>

                        <p class="hint">History, favorites and cached definitions.</p>

                    </div>

                    <button class="btn btn-danger" id="clearAllBtn">Clear everything</button>

                </div>

                <div class="about-box">

                    <strong>About</strong>

                    <p class="hint">Grammar: AI check (Cloudflare Workers AI) with LanguageTool as the fallback · Dictionary: dictionaryapi.dev · Arabic: MyMemory · Pronunciation: your device voices.</p>

                    <p class="hint">Version 8.0</p>

                </div>

            </section>

        `;

        const themeToggle = el("themeToggleBtn");

        if (themeToggle) {

            themeToggle.addEventListener("click", () => {

                toggleTheme();

                loadPage("settings");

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

                clearHistory();

                clearAllData();

                clearApiCache();

                // the saved theme is gone too, so go back to the default one
                applyTheme(loadSettings().theme);

                showToast("All saved data cleared.");

                loadPage("settings");

            });

        }

    }

    /* ======================================================
       Init
    ====================================================== */

    function init() {

        const settings = loadSettings();

        applyTheme(settings.theme);

        bindNavigation();

        loadPage(settings.lastPage || "home");

    }

    return {

        init,

        loadPage,

        applyTheme,

        getCurrentPage() {

            return currentPage;

        }

    };

})();

/* ==========================================================
   End of ui.js
========================================================== */
