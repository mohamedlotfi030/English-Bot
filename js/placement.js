/* ==========================================================
   English-Bot
   placement.js
   An English level test: grammar, vocabulary and reading, timed,
   scored, and mapped to a CEFR level from A1 to C1.

   It runs entirely on the device: the question bank ships with the
   app (js/placement-data.js), nothing is fetched, nothing is sent.
   A run draws four grammar items and four vocabulary items per
   level, plus two reading passages, and shuffles both the questions
   and the options, so a retake is not the same paper.
========================================================== */

"use strict";

const Placement = (() => {

    const LEVELS = ["A1", "A2", "B1", "B2", "C1"];

    const PER_LEVEL = 4;

    const PASSAGES = 2;

    const MINUTES = 20;

    let state = null;

    let timer = null;

    function t(key, vars) {

        return I18N.t(key, vars);
    }

    function escapeHtml(value) {

        return String(value === null || value === undefined ? "" : value)

            .replace(/&/g, "&amp;")

            .replace(/</g, "&lt;")

            .replace(/>/g, "&gt;")

            .replace(/"/g, "&quot;")

            .replace(/'/g, "&#039;");
    }

    function shuffle(list) {

        const copy = list.slice();

        for (let i = copy.length - 1; i > 0; i -= 1) {

            const j = Math.floor(Math.random() * (i + 1));

            const swap = copy[i];

            copy[i] = copy[j];

            copy[j] = swap;
        }

        return copy;
    }

    /** Shuffle the options and keep the correct one in step. */
    function withOptions(item) {

        const pairs = item.options.map((text, index) => ({ text, correct: index === item.answer }));

        const mixed = shuffle(pairs);

        return {

            options: mixed.map(pair => pair.text),

            answer: mixed.findIndex(pair => pair.correct)

        };
    }

    function bank() {

        return window.PLACEMENT_BANK || { grammar: [], vocabulary: [], reading: [] };
    }

    /* ======================================================
       Building a paper
    ====================================================== */

    function buildPaper() {

        const source = bank();

        const questions = [];

        LEVELS.forEach(level => {

            const grammar = shuffle(source.grammar.filter(item => item.level === level)).slice(0, PER_LEVEL);

            grammar.forEach(item => {

                const mixed = withOptions(item);

                questions.push({

                    kind: "grammar",

                    level,

                    prompt: item.q,

                    topic: item.topic,

                    options: mixed.options,

                    answer: mixed.answer

                });
            });

            const vocabulary = shuffle(source.vocabulary.filter(item => item.level === level)).slice(0, PER_LEVEL);

            vocabulary.forEach(item => {

                const mixed = withOptions(item);

                questions.push({

                    kind: "vocabulary",

                    level,

                    prompt: item.q,

                    word: item.word,

                    options: mixed.options,

                    answer: mixed.answer

                });
            });
        });

        const passages = shuffle(source.reading).slice(0, PASSAGES);

        passages.forEach(passage => {

            shuffle(passage.questions).forEach(question => {

                const mixed = withOptions(question);

                questions.push({

                    kind: "reading",

                    level: passage.level,

                    prompt: question.q,

                    passage: { title: passage.title, text: passage.text },

                    options: mixed.options,

                    answer: mixed.answer

                });
            });
        });

        return questions;
    }

    /* ======================================================
       Screen
    ====================================================== */

    function box() {

        return document.getElementById("placementArea");
    }

    function clock() {

        if (!state) return "0:00";

        const left = Math.max(0, Math.round((state.endsAt - Date.now()) / 1000));

        const minutes = Math.floor(left / 60);

        const seconds = left % 60;

        return minutes + ":" + String(seconds).padStart(2, "0");
    }

    function renderIntro() {

        const target = box();

        if (!target) return;

        const total = PER_LEVEL * LEVELS.length * 2 + PASSAGES * 5;

        target.innerHTML = `

            <div class="placement-intro">

                <p class="placement-lead">${escapeHtml(t("placement.desc"))}</p>

                <ul class="placement-facts">

                    <li><i class="fa-solid fa-list-check" aria-hidden="true"></i>

                        ${escapeHtml(t("placement.fact.count", { n: total }))}</li>

                    <li><i class="fa-solid fa-clock" aria-hidden="true"></i>

                        ${escapeHtml(t("placement.fact.time", { n: MINUTES }))}</li>

                    <li><i class="fa-solid fa-wifi" aria-hidden="true"></i>

                        ${escapeHtml(t("placement.fact.offline"))}</li>

                </ul>

                <p class="hint">${escapeHtml(t("placement.fact.levels"))}</p>

                <button class="btn btn-primary" id="placementStart">

                    <i class="fa-solid fa-play" aria-hidden="true"></i> ${escapeHtml(t("placement.start"))}

                </button>

            </div>

        `;

        const start = document.getElementById("placementStart");

        if (start) start.addEventListener("click", begin);
    }

    function begin() {

        const questions = buildPaper();

        if (!questions.length) return;

        state = {

            questions,

            index: 0,

            answers: new Array(questions.length).fill(-1),

            endsAt: Date.now() + MINUTES * 60 * 1000,

            done: false

        };

        if (timer) clearInterval(timer);

        timer = setInterval(tick, 1000);

        renderQuestion();
    }

    function tick() {

        if (!state || state.done) {

            if (timer) clearInterval(timer);

            timer = null;

            return;
        }

        const label = document.getElementById("placementTimer");

        if (label) {

            label.textContent = clock();

            label.classList.toggle("is-low", state.endsAt - Date.now() < 60000);
        }

        if (Date.now() >= state.endsAt) finish(true);
    }

    function sectionLabel(kind) {

        return t("placement.section." + kind);
    }

    function renderQuestion() {

        const target = box();

        if (!target || !state) return;

        const question = state.questions[state.index];

        const total = state.questions.length;

        const chosen = state.answers[state.index];

        const progress = Math.round((state.index / total) * 100);

        target.innerHTML = `

            <div class="placement-bar">

                <span class="placement-section">${escapeHtml(sectionLabel(question.kind))}</span>

                <span class="placement-count">${escapeHtml(t("placement.question", { n: state.index + 1, total }))}</span>

                <span class="placement-clock" id="placementTimer" aria-live="off">${clock()}</span>

            </div>

            <div class="progress placement-progress"><span class="progress-bar" style="width:${progress}%"></span></div>

            ${question.passage ? `

            <div class="placement-passage">

                <strong>${escapeHtml(question.passage.title)}</strong>

                <p>${escapeHtml(question.passage.text)}</p>

            </div>` : ""}

            <p class="placement-prompt">${escapeHtml(question.prompt)}</p>

            <div class="placement-options" role="group">

                ${question.options.map((option, index) => `

                    <button class="placement-option${chosen === index ? " is-chosen" : ""}"

                            data-option="${index}" aria-pressed="${chosen === index}">

                        <span class="placement-letter">${String.fromCharCode(65 + index)}</span>

                        <span>${escapeHtml(option)}</span>

                    </button>

                `).join("")}

            </div>

            <div class="placement-actions">

                <button class="btn btn-primary" id="placementNext"${chosen === -1 ? " disabled" : ""}>

                    ${escapeHtml(state.index === total - 1 ? t("placement.finish") : t("placement.next"))}

                </button>

            </div>

        `;

        target.querySelectorAll("[data-option]").forEach(button => {

            button.addEventListener("click", () => {

                state.answers[state.index] = Number(button.dataset.option);

                renderQuestion();
            });

        });

        const next = document.getElementById("placementNext");

        if (next) {

            next.addEventListener("click", () => {

                if (state.answers[state.index] === -1) return;

                if (state.index === total - 1) finish(false);

                else {

                    state.index += 1;

                    renderQuestion();

                }
            });
        }

        if (state.endsAt - Date.now() < 60000) {

            const label = document.getElementById("placementTimer");

            if (label) label.classList.add("is-low");
        }
    }

    /* ======================================================
       Scoring
    ====================================================== */

    function scoreOf() {

        const byLevel = {};

        LEVELS.forEach(level => { byLevel[level] = { right: 0, total: 0 }; });

        const reading = { right: 0, total: 0 };

        state.questions.forEach((question, index) => {

            const correct = state.answers[index] === question.answer;

            // The level comes from grammar and vocabulary, which are
            // drawn evenly per level. Reading is reported on its own:
            // ten questions from two passages would otherwise weigh a
            // single level far too heavily.
            if (question.kind === "reading") {

                reading.total += 1;

                if (correct) reading.right += 1;

                return;
            }

            const bucket = byLevel[question.level];

            if (!bucket) return;

            bucket.total += 1;

            if (correct) bucket.right += 1;
        });

        let right = 0;

        let answered = 0;

        state.questions.forEach((question, index) => {

            if (state.answers[index] === question.answer) right += 1;

            if (state.answers[index] > -1) answered += 1;
        });

        // The level is the highest band passed, and every band below it
        // must be passed too: a placement, not a lucky guess. If the A1
        // band itself is not passed, there is no level to claim: the
        // result says "below A1" rather than handing out a label the
        // score does not support.
        let level = null;

        for (const code of LEVELS) {

            const bucket = byLevel[code];

            if (!bucket.total) break;

            if (bucket.right / bucket.total >= 0.5) level = code;

            else break;
        }

        return { right, answered, total: state.questions.length, byLevel, reading, level };

    }

    function finish(ranOut) {

        if (!state || state.done) return;

        state.done = true;

        if (timer) clearInterval(timer);

        timer = null;

        const score = scoreOf();

        renderResult(score, ranOut);
    }

    function renderResult(score, ranOut) {

        const target = box();

        if (!target) return;

        const percent = Math.round((score.right / score.total) * 100);

        const below = !score.level;

        const levelIndex = below ? -1 : LEVELS.indexOf(score.level);

        target.innerHTML = `

            <div class="placement-result">

                ${ranOut ? `<p class="placement-timeout"><i class="fa-solid fa-hourglass-end" aria-hidden="true"></i>

                    ${escapeHtml(t("placement.timeup"))}</p>` : ""}

                ${below ? `

                <div class="placement-level placement-level-below">

                    <span class="placement-level-code">${escapeHtml(t("placement.level.below"))}</span>

                </div>

                <p class="placement-below-line">${escapeHtml(t("placement.below.line"))}</p>` : `

                <div class="placement-level level-${score.level.toLowerCase()}">

                    <span class="placement-level-code">${escapeHtml(score.level)}</span>

                    <span class="placement-level-name">${escapeHtml(t("placement.level." + score.level))}</span>

                </div>`}

                <p class="placement-score">${escapeHtml(t("placement.score", {

                    right: score.right,

                    total: score.total,

                    percent

                }))}</p>

                <div class="placement-breakdown">

                    ${LEVELS.map((code, index) => {

                        const bucket = score.byLevel[code];

                        const value = bucket.total ? Math.round((bucket.right / bucket.total) * 100) : 0;

                        return `

                        <div class="placement-row${index === levelIndex ? " is-current" : ""}">

                            <span class="placement-row-code">${escapeHtml(code)}</span>

                            <span class="placement-row-bar"><span style="width:${value}%"></span></span>

                            <span class="placement-row-value">${bucket.right}/${bucket.total}</span>

                        </div>`;

                    }).join("")}

                    <div class="placement-row placement-row-reading">

                        <span class="placement-row-code">${escapeHtml(t("placement.section.reading"))}</span>

                        <span class="placement-row-bar"><span style="width:${Math.round((score.reading.right / Math.max(score.reading.total, 1)) * 100)}%"></span></span>

                        <span class="placement-row-value">${score.reading.right}/${score.reading.total}</span>

                    </div>

                </div>

                <div class="placement-next-steps">

                    <strong>${escapeHtml(t("placement.focus.title"))}</strong>

                    <ul>

                        ${t("placement.focus." + (score.level || "below")).split("|").map(item =>

                            "<li>" + escapeHtml(item) + "</li>"

                        ).join("")}

                    </ul>

                </div>

                <div class="placement-actions">

                    <button class="btn btn-secondary" id="placementRetake">

                        <i class="fa-solid fa-rotate-right" aria-hidden="true"></i> ${escapeHtml(t("placement.retake"))}

                    </button>

                    <button class="btn btn-primary" id="placementVocab">

                        ${escapeHtml(t(below ? "placement.practise.below" : "placement.practise.vocab"))}

                    </button>

                    <button class="btn btn-secondary" id="placementGrammar">

                        ${escapeHtml(t("placement.practise.grammar"))}

                    </button>

                </div>

            </div>

        `;

        const retake = document.getElementById("placementRetake");

        if (retake) retake.addEventListener("click", () => {

            state = null;

            renderIntro();
        });

        const vocab = document.getElementById("placementVocab");

        if (vocab) vocab.addEventListener("click", () => UI.loadPage("vocabulary"));

        const grammar = document.getElementById("placementGrammar");

        if (grammar) grammar.addEventListener("click", () => UI.loadPage("checker"));
    }

    /** Fill #placementArea (called by the Level test page). */
    function mount() {

        if (timer) clearInterval(timer);

        timer = null;

        state = null;

        renderIntro();
    }

    function stop() {

        if (timer) clearInterval(timer);

        timer = null;

        state = null;
    }

    return { mount, stop };

})();

/* ==========================================================
   End of placement.js
========================================================== */
