/* ==========================================================
   English-Bot
   dictionary.js
   One word card, used by three places:
     - Dictionary tab  (search a word)
     - Vocabulary tab  (tap a word in the CEFR list)
     - Favorites tab   (tap a saved word)

   The card shows:
     - the word with its CEFR level and part of speech
     - its IPA, and pronunciation buttons for American and British
     - the Arabic meaning
     - an explanation in English
     - an example sentence

   Pronunciation: the IPA and the recorded clips come from the Open
   Dictionary API (Wiktionary data, audio from Wikimedia Commons).
   Each button says which way it will speak: a recorded clip, or the
   device voice. The device voice is a labelled fallback, never a
   silent one.
========================================================== */

"use strict";

const WordView = (() => {

    function escapeHtml(value) {

        return String(value === null || value === undefined ? "" : value)

            .replace(/&/g, "&amp;")

            .replace(/</g, "&lt;")

            .replace(/>/g, "&gt;")

            .replace(/"/g, "&quot;")

            .replace(/'/g, "&#039;");

    }

    function t(key, vars) {

        return I18N.t(key, vars);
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

                <button class="fav-btn" data-fav="${escapeHtml(word)}" aria-label="${escapeHtml(t("dict.save_word"))}">

                    <i class="fa-regular fa-heart"></i>

                </button>

            </div>

            <div class="pron-row">

                <button class="audio-btn" data-pron="us">

                    <i class="fa-solid fa-volume-high"></i> <span>${escapeHtml(t("dict.us"))}</span>

                </button>

                <button class="audio-btn" data-pron="uk">

                    <i class="fa-solid fa-volume-high"></i> <span>${escapeHtml(t("dict.uk"))}</span>

                </button>

            </div>

            <p class="pron-note" id="wordPronNote"></p>

            <div class="word-section arabic-block">

                <div class="block-label">${escapeHtml(t("dict.meaning_ar"))}</div>

                <p class="arabic" id="wordArabic" dir="rtl" lang="ar">

                    <span class="spinner"></span>

                </p>

                <span class="word-source" id="wordArabicSource"></span>

            </div>

            <div class="word-section">

                <div class="block-label">${escapeHtml(t("dict.explanation"))}</div>

                <div id="wordDefinitions">

                    <span class="spinner"></span>

                </div>

            </div>

            <div class="word-section">

                <div class="block-label">${escapeHtml(t("dict.example"))}</div>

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

            box.innerHTML = '<span class="soft-error">' + escapeHtml(t("dict.no_ar")) + '</span>' +

                ' <button class="link-btn" data-retry-arabic="1">' + escapeHtml(t("dict.retry_ar")) + '</button>';

        }

    }

    function renderDefinitions(container, definitions, reason) {

        const box = container.querySelector("#wordDefinitions");

        if (!box) return;

        if (!definitions || !definitions.length) {

            box.innerHTML = '<p class="soft-error">' +

                escapeHtml(reason === "network" ? t("dict.unreachable") : t("dict.no_def")) +

                '</p><button class="link-btn" data-retry-definition="1">' + escapeHtml(t("dict.retry_def")) + '</button>';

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

            box.innerHTML = '<span class="soft-error">' + escapeHtml(t("dict.no_example")) + '</span>';

        }

    }

    /**
     * Show the IPA. When American and British differ, both are shown
     * and labelled, which is what a learner actually needs.
     */
    function renderPhonetic(container, state) {

        const box = container.querySelector("#wordIpa");

        if (!box) return;

        const us = state.phoneticUS || "";

        const uk = state.phoneticUK || "";

        const any = state.phonetic || us || uk;

        if (!any) {

            box.innerHTML = '<span class="ipa-missing">' + escapeHtml(t("dict.ipa_missing")) + '</span>';

            return;
        }

        if (us && uk && us !== uk) {

            box.innerHTML = '<span class="ipa-pair"><b>' + escapeHtml(t("common.us")) + '</b> ' + escapeHtml(us) +

                '</span><span class="ipa-pair"><b>' + escapeHtml(t("common.uk")) + '</b> ' + escapeHtml(uk) + '</span>';

            return;
        }

        box.textContent = any;

    }

    /**
     * Tell the learner how each button will speak, before they press it.
     * This is the label that makes the device voice a deliberate choice.
     */
    function renderPronNote(container, state) {

        const note = container.querySelector("#wordPronNote");

        if (!note) return;

        const audio = (state.detail && state.detail.audio) || {};

        const hasUs = !!audio.us;

        const hasUk = !!audio.uk;

        const offline = typeof navigator !== "undefined" && navigator.onLine === false;

        container.querySelectorAll("[data-pron]").forEach(button => {

            const accent = button.dataset.pron;

            const recorded = accent === "us" ? hasUs : hasUk;

            const tag = button.querySelector(".pron-tag");

            if (tag) tag.remove();

            button.classList.toggle("is-device", !recorded);

            button.title = recorded ? t("dict.audio_recorded") : t("dict.audio_device");

            const label = document.createElement("span");

            label.className = "pron-tag";

            label.textContent = recorded ? t("dict.audio_recorded") : t("dict.audio_device");

            button.appendChild(label);

        });

        if (offline) {

            note.textContent = t("dict.audio_offline_note");

            note.dataset.mode = "device";

            return;
        }

        if (hasUs && hasUk) {

            note.textContent = t("dict.audio_recorded_note");

            note.dataset.mode = "recorded";

            return;
        }

        if (hasUs || hasUk) {

            note.textContent = (hasUs ? t("dict.us") : t("dict.uk")) + ": " + t("dict.audio_recorded") +

                " · " + (hasUs ? t("dict.uk") : t("dict.us")) + ": " + t("dict.audio_device_note");

            note.dataset.mode = "mixed";

            return;
        }

        note.textContent = t("dict.audio_device_note");

        note.dataset.mode = "device";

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

                if (audio) {

                    Speech.playOrSay(audio, state.word, accent, button, {

                        onFallback() {

                            showToast(t("dict.audio_failed"), "warning");

                            renderPronNote(container, state);

                        }

                    });

                    return;
                }

                // No recording for this accent: say so, then use the
                // device voice. A labelled fallback, not a silent one.
                showToast(t("dict.audio_device_note"), "info");

                Speech.say(state.word, accent, button);

            });

        });

        const favButton = container.querySelector("[data-fav]");

        if (favButton) {

            favButton.addEventListener("click", () => {

                const word = favButton.dataset.fav;

                if (typeof toggleFavorite === "function") toggleFavorite(word);

                const saved = typeof isFavorite === "function" && isFavorite(word);

                showToast(saved

                    ? t("common.fav_added", { word })

                    : t("common.fav_removed", { word }));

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

            state.detail.audio = result.entry.audio || { us: "", uk: "" };

            state.detail.definitions = result.entry.definitions;

            state.phonetic = result.entry.phonetic;

            state.phoneticUS = result.entry.phoneticUS || result.entry.phonetic;

            state.phoneticUK = result.entry.phoneticUK || result.entry.phonetic;

            renderPhonetic(container, state);

            renderPronNote(container, state);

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

            renderPronNote(container, state);

            return;

        }

        renderDefinitions(container, [], result.reason);

        if (!state.coreExample) renderExample(container, "");

        renderPronNote(container, state);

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

            phonetic: "",

            phoneticUS: "",

            phoneticUK: "",

            detail: { audio: { us: "", uk: "" }, arabic: "", definitions: [] }

        };

        container.innerHTML = skeleton(clean, level);

        bindControls(container, state);

        syncFavorite(container, clean);

        renderPronNote(container, state);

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

                <button class="sheet-close" id="sheetClose" aria-label="${WordView.escapeHtml(I18N.t("common.close"))}">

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

                showToast(I18N.t("dict.need_word"), "error");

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
