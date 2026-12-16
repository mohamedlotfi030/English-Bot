/* ==========================================================
   English-Bot
   dictionary.js
   One word card, used by three places:
     - Dictionary tab  (search a word)
     - Vocabulary tab  (tap a word in the CEFR list)
     - Favorites tab   (tap a saved word)

   The card shows:
     - the word with its CEFR level and part of speech
     - pronunciation buttons for American and British English
     - the Arabic meaning
     - an explanation in English
     - an example sentence
   Definitions come from dictionaryapi.dev, with Wiktionary as a
   backup; the Arabic meaning comes from MyMemory, with a second
   free translator as a backup. Everything is cached locally.
========================================================== */

"use strict";

const WordView = (() => {

    const LEVEL_LABELS = {

        A1: "A1 beginner",
        A2: "A2 elementary",
        B1: "B1 intermediate",
        B2: "B2 upper",
        C1: "C1 advanced"

    };

    function escapeHtml(value) {

        return String(value === null || value === undefined ? "" : value)

            .replace(/&/g, "&amp;")

            .replace(/</g, "&lt;")

            .replace(/>/g, "&gt;")

            .replace(/"/g, "&quot;")

            .replace(/'/g, "&#039;");

    }

    let posIndex = null;

    function posOf(word) {

        if (!posIndex) {

            posIndex = {};

            const levels = (window.VOCAB_DATA && window.VOCAB_DATA.levels) || {};

            Object.keys(levels).forEach(level => {

                levels[level].forEach(item => {

                    if (!posIndex[item[0]]) posIndex[item[0]] = item[1];

                });

            });

        }

        return posIndex[String(word || "").toLowerCase()] || "";

    }

    function coreWord(word) {

        const table = window.CORE_WORDS || {};

        const item = table[String(word || "").toLowerCase()];

        if (!item) return null;

        return Array.isArray(item)

            ? { arabic: item[0], example: item[1] }

            : { arabic: item.ar, example: item.ex };

    }

    function levelBadge(level) {

        if (!level) return "";

        return '<span class="level-badge level-' + level.toLowerCase() + '">' +

            escapeHtml(level) + '</span>';

    }

    function skeleton(word, level) {

        return `

            <div class="word-head">

                <div>

                    <h2 class="word-title">${escapeHtml(word)}</h2>

                    <div class="word-meta">

                        ${levelBadge(level)}

                        <span class="ipa" id="wordIpa"></span>

                    </div>

                </div>

                <button class="fav-btn" data-fav="${escapeHtml(word)}" aria-label="Save word">

                    <i class="fa-regular fa-heart"></i>

                </button>

            </div>

            <div class="pron-row">

                <button class="audio-btn" data-pron="us">

                    <i class="fa-solid fa-volume-high"></i> American

                </button>

                <button class="audio-btn" data-pron="uk">

                    <i class="fa-solid fa-volume-high"></i> British

                </button>

            </div>

            <div class="word-section arabic-block">

                <div class="block-label">المعنى بالعربية</div>

                <p class="arabic" id="wordArabic" dir="rtl" lang="ar">

                    <span class="spinner"></span>

                </p>

                <span class="word-source" id="wordArabicSource"></span>

            </div>

            <div class="word-section">

                <div class="block-label">Explanation in English</div>

                <div id="wordDefinitions">

                    <span class="spinner"></span>

                </div>

            </div>

            <div class="word-section">

                <div class="block-label">Example sentence</div>

                <p class="example-text" id="wordExample">

                    <span class="spinner"></span>

                </p>

            </div>

        `;

    }

    /* ======================================================
       Parts
    ====================================================== */

    function renderArabic(container, arabic, provider) {

        const box = container.querySelector("#wordArabic");

        if (!box) return;

        if (arabic) {

            box.innerHTML = escapeHtml(arabic);

            const label = container.querySelector("#wordArabicSource");

            if (label && provider) {

                label.textContent = "via " + provider;

            }

        }

        else {

            box.innerHTML = '<span class="soft-error">الترجمة غير متاحة الآن</span>' +

                ' <button class="link-btn" data-retry-arabic="1">حاول مرة أخرى</button>';

        }

    }

    function renderDefinitions(container, definitions, reason) {

        const box = container.querySelector("#wordDefinitions");

        if (!box) return;

        if (!definitions || !definitions.length) {

            box.innerHTML = '<p class="soft-error">' +

                (reason === "network"

                    ? "The dictionary is unreachable right now."
                    : "No definition found for this word.") +

                '</p><button class="link-btn" data-retry-definition="1">Try again</button>';

            return;

        }

        box.innerHTML = '<ol class="definition-list">' +

            definitions.slice(0, 3).map(item =>

                '<li>' +

                (item.pos ? '<span class="pos-badge">' + escapeHtml(item.pos) + '</span> ' : "") +

                escapeHtml(item.text) +

                '</li>'

            ).join("") +

            '</ol>';

    }

    function renderExample(container, example, source) {

        const box = container.querySelector("#wordExample");

        if (!box) return;

        if (example) {

            box.innerHTML = "\u201C" + escapeHtml(example) + "\u201D" +

                (source ? '<span class="word-source">' + escapeHtml(source) + '</span>' : "");

        }

        else {

            box.innerHTML = '<span class="soft-error">No example sentence available for this word.</span>';

        }

    }

    function renderPhonetic(container, phonetic) {

        const box = container.querySelector("#wordIpa");

        if (box) box.textContent = phonetic || "";

    }

    /* The word grid on the Vocabulary tab shows a small heart on saved
       words: keep it in step when the heart is used inside a card. */

    function syncTileHeart(word) {

        if (typeof isFavorite !== "function") return;

        const saved = isFavorite(word);

        document.querySelectorAll("#vocabGrid .word-tile").forEach(tile => {

            if (tile.dataset.word !== word) return;

            const meta = tile.querySelector(".word-tile-meta");

            if (!meta) return;

            const heart = meta.querySelector(".word-tile-fav");

            if (saved && !heart) {

                const icon = document.createElement("i");

                icon.className = "fa-solid fa-heart word-tile-fav";

                meta.appendChild(icon);

            }

            else if (!saved && heart) {

                heart.remove();

            }

        });

    }

    function syncFavorite(container, word) {

        const button = container.querySelector("[data-fav]");

        if (!button) return;

        const saved = typeof isFavorite === "function" && isFavorite(word);

        button.classList.toggle("active", !!saved);

        button.innerHTML = saved

            ? '<i class="fa-solid fa-heart"></i>'

            : '<i class="fa-regular fa-heart"></i>';

    }

    function bindControls(container, state) {

        container.querySelectorAll("[data-pron]").forEach(button => {

            button.addEventListener("click", () => {

                const accent = button.dataset.pron;

                const audio = state.detail && state.detail.audio ? state.detail.audio[accent] : "";

                Speech.playOrSay(audio, state.word, accent, button);

            });

        });

        const favButton = container.querySelector("[data-fav]");

        if (favButton) {

            favButton.addEventListener("click", () => {

                const word = favButton.dataset.fav;

                if (typeof toggleFavorite === "function") toggleFavorite(word);

                const saved = typeof isFavorite === "function" && isFavorite(word);

                showToast(saved ? "\"" + word + "\" added to favorites." : "\"" + word + "\" removed.");

                syncFavorite(container, word);

                syncTileHeart(word);

            });

        }

        container.addEventListener("click", event => {

            const retryArabic = event.target.closest("[data-retry-arabic]");

            if (retryArabic) {

                event.preventDefault();

                loadArabic(container, state);

                return;

            }

            const retryDefinition = event.target.closest("[data-retry-definition]");

            if (retryDefinition) {

                event.preventDefault();

                loadDefinitions(container, state);

            }

        });

    }

    /* ======================================================
       Loaders
    ====================================================== */

    async function loadArabic(container, state) {

        const box = container.querySelector("#wordArabic");

        if (box) box.innerHTML = '<span class="spinner"></span>';

        const result = await translateToArabic(state.word);

        state.detail.arabic = result.ok ? result.text : "";

        renderArabic(container, state.detail.arabic, result.provider);

    }

    async function loadDefinitions(container, state) {

        const box = container.querySelector("#wordDefinitions");

        if (box) box.innerHTML = '<span class="spinner"></span>';

        const result = await lookupWord(state.word);

        if (result.ok) {

            state.detail.audio = result.entry.audio;

            state.detail.definitions = result.entry.definitions;

            renderPhonetic(container, result.entry.phonetic);

            renderDefinitions(container, result.entry.definitions);

            if (state.coreExample) return;

            const withExample = result.entry.definitions.find(item => item.example);

            if (withExample && withExample.example) {

                renderExample(container, withExample.example);

            }

            else {

                const wiki = await lookupWiktionary(state.word, true, state.pos);

                renderExample(container, wiki.ok ? wiki.example : "");

            }

            return;

        }

        const wiki = await lookupWiktionary(state.word, false, state.pos);

        if (wiki.ok && wiki.definitions && wiki.definitions.length) {

            renderDefinitions(container, wiki.definitions);

            if (!state.coreExample) renderExample(container, wiki.example || "");

            return;

        }

        renderDefinitions(container, [], result.reason);

        if (!state.coreExample) renderExample(container, "");

    }

    /* ======================================================
       Public: fill a container with a word card
    ====================================================== */

    function load(container, word, level, pos) {

        if (!container) return;

        const clean = String(word || "").trim();

        const core = coreWord(clean);

        const state = {

            word: clean,

            coreExample: !!(core && core.example),

            pos: pos || posOf(clean),

            detail: { audio: { us: "", uk: "" }, arabic: "", definitions: [] }

        };

        container.innerHTML = skeleton(clean, level);

        bindControls(container, state);

        syncFavorite(container, clean);

        if (core && core.arabic) {

            state.detail.arabic = core.arabic;

            renderArabic(container, core.arabic, "\u2068إنجليزي صح\u2069");

        }

        else {

            loadArabic(container, state);

        }

        if (core && core.example) {

            renderExample(container, core.example, "example by \u2068إنجليزي صح\u2069");

        }

        loadDefinitions(container, state);

        if (typeof saveRecentSearch === "function") {

            try {

                saveRecentSearch(clean);

            }

            catch (error) {

                /* optional */

            }

        }

    }

    return { load, levelBadge, escapeHtml };

})();

/* ==========================================================
   Word sheet (popup used by the Vocabulary and Favorites tabs)
========================================================== */

const WordSheet = (() => {

    let opened = false;

    function close() {

        const container = document.getElementById("modalContainer");

        const wasOpen = opened;

        if (container) {

            container.classList.remove("active");

            container.innerHTML = "";

        }

        opened = false;

        document.body.classList.remove("sheet-open");

        // A word saved or removed inside the card changes the Favorites
        // page underneath it, so redraw that page when the card closes.
        if (wasOpen &&

            typeof UI !== "undefined" &&

            UI.getCurrentPage &&

            UI.getCurrentPage() === "favorites") {

            UI.loadPage("favorites");

        }

    }

    function open(word, level, pos) {

        const container = document.getElementById("modalContainer");

        if (!container) return;

        container.innerHTML = `

            <div class="sheet" role="dialog" aria-modal="true">

                <button class="sheet-close" id="sheetClose" aria-label="Close">

                    <i class="fa-solid fa-xmark"></i>

                </button>

                <div class="sheet-body" id="sheetBody"></div>

            </div>

        `;

        container.classList.add("active");

        document.body.classList.add("sheet-open");

        opened = true;

        const closeButton = document.getElementById("sheetClose");

        if (closeButton) closeButton.addEventListener("click", close);

        container.addEventListener("click", event => {

            if (event.target === container) close();

        });

        WordView.load(document.getElementById("sheetBody"), word, level, pos);

    }

    function isOpen() {

        return opened;

    }

    return { open, close, isOpen };

})();

/* ==========================================================
   Dictionary tab
========================================================== */

const DictionaryTab = (() => {

    function mount() {

        const input = document.getElementById("dictionaryInput");

        const button = document.getElementById("dictionarySearchBtn");

        const result = document.getElementById("dictionaryResult");

        if (!input || !button || !result) return;

        const search = () => {

            const word = input.value.trim();

            if (!word) {

                showToast("Type a word first.", "error");

                input.focus();

                return;

            }

            result.classList.remove("hidden");

            WordView.load(result, word, "");

        };

        button.addEventListener("click", search);

        input.addEventListener("keydown", event => {

            if (event.key === "Enter") {

                event.preventDefault();

                search();

            }

        });

        document.querySelectorAll("[data-recent]").forEach(chip => {

            chip.addEventListener("click", () => {

                input.value = chip.dataset.recent;

                search();

            });

        });

        input.focus();

    }

    return { mount };

})();

/* ==========================================================
   End of dictionary.js
========================================================== */
