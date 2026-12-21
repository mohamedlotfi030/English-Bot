/* ==========================================================
   English-Bot
   vocab.js
   Vocabulary tab.

   The word list is grouped by CEFR level (A1 to C1) and comes
   from the Oxford 3000 / Oxford 5000 lists that ship with the app
   in js/vocab-data.js, so the list works with no internet.

   Tapping a word opens the word card: pronunciation (US + UK),
   Arabic meaning, an English explanation and an example sentence.
========================================================== */

"use strict";

const VocabTab = (() => {

    const LEVELS = ["A1", "A2", "B1", "B2", "C1"];

    const LEVEL_INFO = {

        A1: { label: "Beginner", arabic: "مبتدئ" },
        A2: { label: "Elementary", arabic: "ما قبل المتوسط" },
        B1: { label: "Intermediate", arabic: "متوسط" },
        B2: { label: "Upper intermediate", arabic: "فوق المتوسط" },
        C1: { label: "Advanced", arabic: "متقدم" }

    };

    function tr(key, vars) {

        return I18N.t(key, vars);

    }

    const PAGE_SIZE = 120;

    const LEVEL_KEY = "englishbot_vocab_level";

    let lookupTimer = null;

    let state = {

        level: "A1",

        query: "",

        shown: PAGE_SIZE,

        words: [],

        favorites: []

    };

    /* ======================================================
       Data helpers
    ====================================================== */

    function data() {

        return (typeof window.VOCAB_DATA === "object" && window.VOCAB_DATA) || { levels: {} };

    }

    function levelWords(level) {

        const levels = data().levels || {};

        return (levels[level] || []).map(item => ({

            word: item[0],

            pos: item[1] || ""

        }));

    }

    function totalFor(level) {

        const levels = data().levels || {};

        return (levels[level] || []).length;
    }

    function currentWords() {

        const query = state.query.trim().toLowerCase();

        if (!query) return levelWords(state.level);

        const levels = data().levels || {};

        const found = [];

        LEVELS.forEach(level => {

            (levels[level] || []).forEach(item => {

                if (item[0].indexOf(query) === 0) {

                    found.push({ word: item[0], pos: item[1], level });

                }

            });

        });

        return found;

    }

    /* ======================================================
       Render
    ====================================================== */

    function levelTabsHtml() {

        return LEVELS.map(level => `

            <button class="level-tab ${level === state.level ? "active" : ""}"

                    data-level="${level}">

                <span class="level-tab-code">${level}</span>

                <span class="level-tab-count">${totalFor(level)}</span>

            </button>

        `).join("");

    }

    function tileHtml(item) {

        const level = item.level || state.level;

        const saved = state.favorites.indexOf(item.word) > -1;

        return `

            <button class="word-tile" data-word="${item.word}" data-level="${level}" data-pos="${item.pos || ""}">

                <span class="word-tile-text">${item.word}</span>

                <span class="word-tile-meta">

                    ${state.query ? '<span class="level-dot level-' + level.toLowerCase() + '">' + level + '</span>' : ""}

                    ${saved ? '<i class="fa-solid fa-heart word-tile-fav"></i>' : ""}

                </span>

            </button>

        `;

    }

    function renderGrid() {

        const grid = document.getElementById("vocabGrid");

        const count = document.getElementById("vocabCount");

        const more = document.getElementById("vocabMore");

        if (!grid) return;

        clearTimeout(lookupTimer);

        state.favorites = (typeof getFavorites === "function" ? getFavorites() : []) || [];

        state.words = currentWords();

        if (!state.words.length) {

            /* The list is 4,925 words; English is not. When nothing in
               the list matches, look the word up in the dictionary and
               show its card here, marked as coming from the dictionary
               rather than from the list. */
            const wanted = state.query.trim();

            if (wanted.length > 1 && /^[a-z][a-z' -]*$/i.test(wanted)) {

                // Wait for a pause in the typing: one lookup per word, not
                // one per letter, and no half-typed words in the history.
                grid.innerHTML = '<div class="inline-loader"><span class="spinner"></span></div>';

                if (count) count.textContent = tr("nav.dictionary");

                if (more) more.classList.add("hidden");

                lookupTimer = setTimeout(() => {

                    if (document.getElementById("vocabGrid") === grid) {

                        renderDictionaryLookup(grid, count, more, wanted);

                    }

                }, 700);

                return;

            }

            grid.innerHTML = `

                <div class="empty-state">

                    <i class="fa-solid fa-magnifying-glass"></i>

                    <p>${tr("vocab.empty")} "${WordView.escapeHtml(state.query)}"</p>

                </div>

            `;

            if (count) count.textContent = "0 " + tr("vocab.words");

            if (more) more.classList.add("hidden");

            return;

        }

        const slice = state.words.slice(0, state.shown);

        grid.innerHTML = slice.map(tileHtml).join("");

        if (count) {

            count.textContent = state.query

                ? slice.length + " / " + state.words.length

                : slice.length + " / " + state.words.length + " " + tr("vocab.words");

        }

        if (more) {

            more.classList.toggle("hidden", state.shown >= state.words.length);

        }

        const query = state.query.trim().toLowerCase();

        if (query.length > 2 && !state.words.some(item => item.word.toLowerCase() === query)) {

            grid.insertAdjacentHTML("beforeend",

                '<button class="dict-lookup-link" id="vocabLookup" type="button">' +

                WordView.escapeHtml(tr("vocab.dict_lookup", { word: state.query.trim() })) + "</button>");

            const lookup = document.getElementById("vocabLookup");

            if (lookup) {

                lookup.addEventListener("click", () => {

                    renderDictionaryLookup(grid, count, more, state.query.trim());

                });

            }

        }

        grid.querySelectorAll(".word-tile").forEach(tile => {

            tile.addEventListener("click", () => {

                WordSheet.open(tile.dataset.word, tile.dataset.level, tile.dataset.pos);

            });

        });

    }


    /**
     * Nothing in the list matched: show the dictionary entry for the
     * word instead of an empty state.
     */
    function renderDictionaryLookup(grid, count, more, query) {

        if (more) more.classList.add("hidden");

        if (count) count.textContent = tr("nav.dictionary");

        grid.innerHTML = `

            <div class="dict-fallback">

                <p class="dict-fallback-note">

                    <i class="fa-solid fa-book" aria-hidden="true"></i>

                    ${WordView.escapeHtml(tr("vocab.dict_hit", { word: query }))}

                </p>

                <div id="vocabDictCard"></div>

            </div>

        `;

        const holder = document.getElementById("vocabDictCard");

        if (holder) {

            WordView.load(holder, query, "", "", { origin: "dictionary" });

        }

    }

    function refreshLevelHeader() {

        const label = document.getElementById("vocabLevelLabel");

        if (!label) return;

        label.innerHTML = '<strong>' + state.level + '</strong> · ' +

            WordView.escapeHtml(tr("level." + state.level)) +

            ' · ' + totalFor(state.level) + ' ' + WordView.escapeHtml(tr("vocab.words"));

    }

    /* ======================================================
       Mount
    ====================================================== */

    function mount() {

        const saved = localStorage.getItem(LEVEL_KEY);

        if (saved && LEVELS.indexOf(saved) > -1) state.level = saved;

        state.favorites = (typeof getFavorites === "function" ? getFavorites() : []) || [];

        state.shown = PAGE_SIZE;

        state.query = "";

        const search = document.getElementById("vocabSearch");

        if (search) {

            search.addEventListener("input", () => {

                state.query = search.value;

                state.shown = PAGE_SIZE;

                renderGrid();

            });

        }

        document.querySelectorAll(".level-tab").forEach(tab => {

            tab.addEventListener("click", () => {

                state.level = tab.dataset.level;

                state.query = "";

                state.shown = PAGE_SIZE;

                if (search) search.value = "";

                localStorage.setItem(LEVEL_KEY, state.level);

                document.querySelectorAll(".level-tab").forEach(item => {

                    item.classList.toggle("active", item.dataset.level === state.level);

                });

                refreshLevelHeader();

                renderGrid();

                scrollPageTop("smooth");

            });

        });

        const more = document.getElementById("vocabMore");

        if (more) {

            more.addEventListener("click", () => {

                state.shown += PAGE_SIZE;

                renderGrid();

            });

        }

        refreshLevelHeader();

        renderGrid();

    }

    return { mount, levelTabsHtml, LEVELS, LEVEL_INFO };

})();

/* ==========================================================
   End of vocab.js
========================================================== */
