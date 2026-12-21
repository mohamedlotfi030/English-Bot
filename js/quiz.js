/* ==========================================================
   English-Bot
   quiz.js
   A quiz built from the words in Favorites.

   One saved word is shown, four Arabic meanings are offered, and
   the score is kept as you go. Everything comes from the device:
   the favorites list, the Arabic meanings that ship with the app
   (window.CORE_WORDS) and the meanings already cached when a word
   card was opened. No network, so it works offline.
========================================================== */

"use strict";

const Quiz = (() => {

    const MAX_QUESTIONS = 8;

    const OPTIONS = 4;

    const CACHE_PREFIX = "englishbot_cache_ar_";

    let state = null;

    /* ======================================================
       Meanings
    ====================================================== */

    function coreTable() {

        return (typeof window.CORE_WORDS === "object" && window.CORE_WORDS) || {};
    }

    /** The Arabic meaning stored when a word card was opened. */
    function cachedMeaning(word) {

        try {

            const raw = localStorage.getItem(CACHE_PREFIX + String(word || "").toLowerCase());

            if (!raw) return "";

            const box = JSON.parse(raw);

            const value = box && box.value;

            if (value && typeof value.text === "string") return value.text.trim();

        }

        catch (error) {

            return "";
        }

        return "";
    }

    function coreMeaning(word) {

        const table = coreTable();

        const item = table[String(word || "").toLowerCase()];

        if (!item) return "";

        if (Array.isArray(item)) return String(item[0] || "").trim();

        return String(item.ar || "").trim();
    }

    function meaningOf(word) {

        return coreMeaning(word) || cachedMeaning(word);
    }

    /** Every meaning the device knows: used for the wrong choices. */
    function allMeanings() {

        const table = coreTable();

        const list = [];

        Object.keys(table).forEach(word => {

            const value = coreMeaning(word);

            if (value && list.indexOf(value) === -1) list.push(value);
        });

        (typeof getFavorites === "function" ? getFavorites() : []).forEach(word => {

            const value = cachedMeaning(word);

            if (value && list.indexOf(value) === -1) list.push(value);
        });

        return list;
    }

    /* ======================================================
       Building a round
    ====================================================== */

    function shuffle(list) {

        const copy = list.slice();

        for (let index = copy.length - 1; index > 0; index -= 1) {

            const other = Math.floor(Math.random() * (index + 1));

            const swap = copy[index];

            copy[index] = copy[other];

            copy[other] = swap;
        }

        return copy;
    }

    /** Saved words that have a meaning stored on this device. */
    function readyWords() {

        const favorites = (typeof getFavorites === "function" ? getFavorites() : []) || [];

        return favorites.filter(word => !!meaningOf(word));
    }

    function posOf(word) {

        const levels = (window.VOCAB_DATA && window.VOCAB_DATA.levels) || {};

        const target = String(word || "").toLowerCase();

        for (const level of Object.keys(levels)) {

            const found = levels[level].find(item => item[0] === target);

            if (found) return { pos: found[1] || "", level };
        }

        return { pos: "", level: "" };
    }

    function buildQuestions() {

        const words = shuffle(readyWords()).slice(0, MAX_QUESTIONS);

        const everyMeaning = allMeanings();

        return words.map(word => {

            const answer = meaningOf(word);

            const wrong = shuffle(everyMeaning.filter(value => value !== answer)).slice(0, OPTIONS - 1);

            const info = posOf(word);

            return {

                word,

                answer,

                level: info.level,

                pos: info.pos,

                options: shuffle([answer].concat(wrong))

            };
        });
    }

    /* ======================================================
       Rendering
    ====================================================== */

    function escapeHtml(value) {

        return String(value === null || value === undefined ? "" : value)

            .replace(/&/g, "&amp;")

            .replace(/</g, "&lt;")

            .replace(/>/g, "&gt;")

            .replace(/"/g, "&quot;")

            .replace(/'/g, "&#039;");
    }

    function box() {

        return document.getElementById("quizArea");
    }

    function bestLine() {

        const best = getQuizBest();

        if (!best.total) return "";

        return '<p class="hint quiz-best">' +

            escapeHtml(I18N.t("quiz.best", { score: best.score, total: best.total })) + '</p>';
    }

    function renderStart() {

        const target = box();

        if (!target) return;

        const ready = readyWords().length;

        target.innerHTML = `

            <div class="quiz-start">

                <p class="quiz-intro">${escapeHtml(I18N.t("quiz.start_desc"))}</p>

                <p class="quiz-pool">

                    <i class="fa-solid fa-heart" aria-hidden="true"></i>

                    ${escapeHtml(I18N.t(ready === 1 ? "quiz.pool_one" : "quiz.pool", { count: ready }))}

                    <span class="quiz-offline"><i class="fa-solid fa-wifi" aria-hidden="true"></i>

                        ${escapeHtml(I18N.t("quiz.offline"))}</span>

                </p>

                ${bestLine()}

                <button class="btn btn-primary" id="quizStartBtn">

                    <i class="fa-solid fa-play" aria-hidden="true"></i> ${escapeHtml(I18N.t("quiz.start"))}

                </button>

            </div>

        `;

        const start = document.getElementById("quizStartBtn");

        if (start) start.addEventListener("click", begin);
    }

    function begin() {

        const questions = buildQuestions();

        if (!questions.length) {

            renderStart();

            return;
        }

        state = { questions, index: 0, score: 0, answered: false };

        renderQuestion();
    }

    function renderQuestion() {

        const target = box();

        if (!target || !state) return;

        const question = state.questions[state.index];

        const total = state.questions.length;

        target.innerHTML = `

            <div class="quiz-progress">

                <span>${escapeHtml(I18N.t("quiz.question", { n: state.index + 1, total }))}</span>

                <span class="quiz-score">${escapeHtml(I18N.t("quiz.score", { score: state.score }))}</span>

            </div>

            <div class="quiz-prompt">

                <p class="hint">${escapeHtml(I18N.t("quiz.choose"))}</p>

                <p class="quiz-word">

                    ${escapeHtml(question.word)}

                    ${question.level ? '<span class="level-badge level-' + question.level.toLowerCase() + '">' + escapeHtml(question.level) + '</span>' : ""}

                </p>

            </div>

            <div class="quiz-options" role="group">

                ${question.options.map((option, index) =>

                    '<button class="quiz-option" data-option="' + index + '" dir="rtl" lang="ar">' +

                    escapeHtml(option) + '</button>'

                ).join("")}

            </div>

            <p class="quiz-feedback" id="quizFeedback" role="status" aria-live="polite"></p>

            <div class="quiz-actions">

                <button class="btn btn-primary hidden" id="quizNextBtn"></button>

            </div>

        `;

        target.querySelectorAll("[data-option]").forEach(button => {

            button.addEventListener("click", () => answer(button));

        });
    }

    function answer(button) {

        if (!state || state.answered) return;

        state.answered = true;

        const question = state.questions[state.index];

        const chosen = question.options[Number(button.dataset.option)];

        const correct = chosen === question.answer;

        if (correct) state.score += 1;

        const target = box();

        target.querySelectorAll("[data-option]").forEach(option => {

            const value = question.options[Number(option.dataset.option)];

            option.disabled = true;

            if (value === question.answer) option.classList.add("correct");

            else if (option === button) option.classList.add("wrong");

        });

        const feedback = document.getElementById("quizFeedback");

        if (feedback) {

            feedback.className = "quiz-feedback " + (correct ? "is-correct" : "is-wrong");

            feedback.innerHTML = correct

                ? '<i class="fa-solid fa-circle-check" aria-hidden="true"></i> ' + escapeHtml(I18N.t("quiz.correct"))

                : '<i class="fa-solid fa-circle-xmark" aria-hidden="true"></i> ' +

                    escapeHtml(I18N.t("quiz.wrong", { answer: question.answer }));
        }

        const next = document.getElementById("quizNextBtn");

        if (next) {

            const last = state.index === state.questions.length - 1;

            next.textContent = last ? I18N.t("quiz.finish") : I18N.t("quiz.next");

            next.classList.remove("hidden");

            next.addEventListener("click", advance);
            next.focus();
            scheduleAutoAdvance(correct);
        }
    }

    let autoTimer = null;

    /* Move on by itself: the learner asked for the exercise to carry
       on instead of stopping after every answer. A wrong answer gets a
       longer pause so the right one can be read. */
    function scheduleAutoAdvance(correct) {

        clearTimeout(autoTimer);

        autoTimer = setTimeout(() => {

            const btn = document.getElementById("quizNextBtn");

            if (!btn || btn.classList.contains("hidden")) return;

            advance();

        }, correct ? 1400 : 3400);

    }

    function advance() {

        clearTimeout(autoTimer);

        if (!state) return;

        state.answered = false;

        if (state.index === state.questions.length - 1) {

            finish();

            return;
        }

        state.index += 1;

        renderQuestion();
    }

    function finish() {

        const target = box();

        if (!target || !state) return;

        const total = state.questions.length;

        const score = state.score;

        saveQuizBest(score, total);

        const ratio = score / total;

        const icon = ratio === 1 ? "fa-trophy" : ratio >= 0.6 ? "fa-thumbs-up" : "fa-book-open";

        target.innerHTML = `

            <div class="quiz-result">

                <i class="fa-solid ${icon} quiz-result-icon" aria-hidden="true"></i>

                <p class="quiz-result-score">${escapeHtml(I18N.t("quiz.result", { score, total }))}</p>

                ${bestLine()}

                <button class="btn btn-primary" id="quizAgainBtn">

                    <i class="fa-solid fa-rotate-right" aria-hidden="true"></i> ${escapeHtml(I18N.t("quiz.again"))}

                </button>

            </div>

        `;

        const again = document.getElementById("quizAgainBtn");

        if (again) again.addEventListener("click", begin);
    }

    /** Fill #quizArea (called by the Quiz page). */
    function mount() {

        state = null;

        if (!readyWords().length) {

            const target = box();

            if (target) {

                const favorites = (typeof getFavorites === "function" ? getFavorites() : []) || [];

                target.innerHTML = `

                    <div class="empty-state">

                        <i class="fa-regular fa-heart" aria-hidden="true"></i>

                        <p>${escapeHtml(favorites.length ? I18N.t("quiz.empty.title") : I18N.t("quiz.empty.title"))}</p>

                        <p class="hint">${escapeHtml(favorites.length ? I18N.t("quiz.need") : I18N.t("quiz.empty.text"))}</p>

                        <button class="btn btn-primary" id="quizGoVocab">${escapeHtml(I18N.t("quiz.empty.button"))}</button>

                    </div>

                `;

                const go = document.getElementById("quizGoVocab");

                if (go) go.addEventListener("click", () => UI.loadPage("vocabulary"));
            }

            return;
        }

        renderStart();
    }

    return { mount, readyWords };

})();

/* ==========================================================
   End of quiz.js
========================================================== */
