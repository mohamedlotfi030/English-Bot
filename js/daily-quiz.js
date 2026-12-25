"use strict";

/* ==========================================================
   English-Bot — daily-quiz.js
   The five questions of the day.

   They are chosen from the learner's own level and seeded by
   the date, so everyone sees the same five all day and the set
   changes at midnight. The result is written to activity.js, so
   the profile's best score and its mistakes come from it.

   The general quiz (quiz.js) is untouched and stays separate.
========================================================== */

const DailyQuiz = (() => {

    const COUNT = 5;

    const OPTIONS = 4;

    const LEVELS = ["A1", "A2", "B1", "B2", "C1"];

    const SEED_SALT = "daily-quiz-v1";

    function t(key, vars) {

        // I18N is a top-level const, not a window property.
        return (typeof I18N !== "undefined" && I18N && I18N.t) ? I18N.t(key, vars) : key;
    }

    function escapeHtml(value) {

        return String(value === null || value === undefined ? "" : value)

            .replace(/&/g, "&amp;")

            .replace(/</g, "&lt;")

            .replace(/>/g, "&gt;")

            .replace(/"/g, "&quot;");
    }

    /* ---------- the day ---------- */

    function dayKey(date) {

        const d = date || new Date();

        const month = String(d.getMonth() + 1).padStart(2, "0");

        const day = String(d.getDate()).padStart(2, "0");

        return d.getFullYear() + "-" + month + "-" + day;
    }

    /* ---------- a seeded random, so the five are the same all day ---------- */

    function hashSeed(text) {

        let h = 2166136261;

        for (let i = 0; i < text.length; i += 1) {

            h ^= text.charCodeAt(i);

            h = Math.imul(h, 16777619);
        }

        return h >>> 0;
    }

    function randomFrom(seed) {

        let a = seed >>> 0;

        return function next() {

            a += 0x6D2B79F5;

            let t2 = a;

            t2 = Math.imul(t2 ^ (t2 >>> 15), t2 | 1);

            t2 ^= t2 + Math.imul(t2 ^ (t2 >>> 7), t2 | 61);

            return ((t2 ^ (t2 >>> 14)) >>> 0) / 4294967296;
        };
    }

    function shuffled(list, random) {

        const out = list.slice();

        for (let i = out.length - 1; i > 0; i -= 1) {

            const j = Math.floor(random() * (i + 1));

            const value = out[i];

            out[i] = out[j];

            out[j] = value;
        }

        return out;
    }

    /* ---------- the words ---------- */

    function coreTable() {

        return (typeof window.CORE_WORDS === "object" && window.CORE_WORDS) || {};
    }

    function meaningOf(word) {

        const item = coreTable()[String(word || "").toLowerCase()];

        if (!item) return "";

        if (Array.isArray(item)) return String(item[0] || "").trim();

        return String(item.ar || "").trim();
    }

    /* The account's level when one is given, the device's otherwise. */
    function levelsFor(level) {

        const clean = String(level || "").toUpperCase();

        const pick = LEVELS.indexOf(clean) > -1 ? clean : "";

        if (!pick) {

            const result = (typeof getLevelResult === "function") ? getLevelResult() : null;

            const saved = result && LEVELS.indexOf(result.pick) > -1 ? result.pick : "A1";

            const index = LEVELS.indexOf(saved);

            const list = [saved];

            if (index > -1 && LEVELS[index + 1]) list.push(LEVELS[index + 1]);

            return list;
        }

        const index = LEVELS.indexOf(pick);

        const list = [pick];

        if (index > -1 && LEVELS[index + 1]) list.push(LEVELS[index + 1]);

        return list;
    }

    /* The learner's level first, then the nearest levels that still
       carry an Arabic meaning, so a B1 learner is never handed an
       empty quiz by a thin meaning table. */
    function levelOrder(level) {

        const chosen = levelsFor(level);

        const base = LEVELS.indexOf(chosen[0]);

        const rest = LEVELS.filter(item => chosen.indexOf(item) === -1);

        rest.sort((a, b) => Math.abs(LEVELS.indexOf(a) - base) - Math.abs(LEVELS.indexOf(b) - base));

        return chosen.concat(rest);
    }

    function levelPool(level) {

        const table = (window.VOCAB_DATA && window.VOCAB_DATA.levels) || {};

        const out = [];

        const order = levelOrder(level);

        for (let i = 0; i < order.length; i += 1) {

            (table[order[i]] || []).forEach(item => {

                const word = item[0];

                if (out.indexOf(word) === -1 && meaningOf(word)) out.push(word);
            });

            if (out.length >= COUNT * 4) break;
        }

        return out;
    }

    function meaningPool() {

        const table = coreTable();

        const out = [];

        Object.keys(table).forEach(word => {

            const meaning = meaningOf(word);

            if (meaning && out.indexOf(meaning) === -1) out.push(meaning);
        });

        return out;
    }

    /* The five of the day: same list for every visitor, new at midnight. */
    function questionsFor(date, level) {

        const key = dayKey(date);

        const random = randomFrom(hashSeed(key + "|" + SEED_SALT + "|" + (level || "")));

        const words = shuffled(levelPool(level), random).slice(0, COUNT);

        const meanings = meaningPool();

        return words.map(word => {

            const answer = meaningOf(word);

            const wrong = shuffled(meanings.filter(value => value !== answer), random).slice(0, OPTIONS - 1);

            return { word, answer, options: shuffled([answer].concat(wrong), random) };
        });
    }

    /* ---------- what the learner did today ---------- */

    function todayResult(date) {

        return (window.Activity && Activity.dailyResult) ? Activity.dailyResult(dayKey(date)) : null;
    }

    /* ---------- drawing ---------- */

    function mount(host, options) {

        if (!host) return;

        const opts = options || {};

        const key = dayKey();

        const questions = questionsFor(undefined, opts.level);

        const done = todayResult();

        if (!questions.length) {

            host.innerHTML = '<p class="hint">' + escapeHtml(t("dq.empty")) + "</p>";

            return;
        }

        if (done) {

            renderDone(host, questions, done);
            return;
        }

        let index = 0;

        const answers = [];

        paint();

        function paint() {

            const question = questions[index];

            host.innerHTML = `

                <div class="dq-progress">

                    <span>${escapeHtml(t("dq.question", { n: String(index + 1), total: String(questions.length) }))}</span>

                    <div class="dq-dots">${questions.map((item, i) => `<i class="${i < index ? "done" : ""}${i === index ? " now" : ""}"></i>`).join("")}</div>

                </div>

                <p class="dq-word" dir="ltr">${escapeHtml(question.word)}</p>

                <p class="hint">${escapeHtml(t("dq.pick"))}</p>

                <div class="dq-options">

                    ${question.options.map((option, i) => `<button class="dq-option" type="button" data-option="${i}">${escapeHtml(option)}</button>`).join("")}

                </div>

                <p class="dq-feedback" id="dqFeedback" aria-live="polite"></p>

            `;

            host.querySelectorAll("[data-option]").forEach(button => {

                button.addEventListener("click", () => answer(button));
            });
        }

        function answer(button) {

            const question = questions[index];

            const chosen = question.options[Number(button.dataset.option)];

            const right = chosen === question.answer;

            answers.push({ word: question.word, ok: right });

            if (window.Activity && !right) Activity.wrong(question.word, "daily");

            host.querySelectorAll("[data-option]").forEach(option => {

                option.disabled = true;

                const value = question.options[Number(option.dataset.option)];

                if (value === question.answer) option.classList.add("correct");

                else if (option === button) option.classList.add("wrong");
            });

            const feedback = host.querySelector("#dqFeedback");

            if (feedback) {

                feedback.textContent = right
                    ? t("dq.correct")
                    : t("dq.wrong", { answer: question.answer });

                feedback.className = "dq-feedback " + (right ? "is-correct" : "is-wrong");
            }

            setTimeout(() => {

                index += 1;

                if (index < questions.length) {

                    paint();
                    return;
                }

                const score = answers.filter(item => item.ok).length;

                if (window.Activity && Activity.daily) Activity.daily(score, questions.length, answers);

                creditDaily(score, questions.length);

                renderDone(host, questions, { score, total: questions.length, answers }, opts.onFinish);
            }, right ? 900 : 2200);
        }
    }

    /* عملات تحدي اليوم: السيرفر هو اللي بيدفع، مرة واحدة في اليوم لكل حساب.
       الرقم هنا نسخة احتياطية للنسخة القديمة من السيرفر (wallet) بس. */
    var COINS_PER_QUESTION = 3;

    function creditDaily(score, total) {
        try {
            var url = String((window.EB_CONFIG || {}).adminApiUrl || "");
            var cred = (window.Auth && Auth.credential) ? (Auth.credential() || "") : "";
            if (!url || !cred) return;
            var day = new Date().toISOString().slice(0, 10);
            var key = "ce-daily-coins-" + day;
            try { if (localStorage.getItem(key)) return; } catch (e) {}
            var mark = function () { try { localStorage.setItem(key, "1"); } catch (e) {} };
            var post = function (payload) {
                return fetch(url, {
                    method: "POST",
                    headers: { "Content-Type": "text/plain;charset=utf-8" },
                    body: JSON.stringify(payload)
                }).then(function (r) { return r.json(); });
            };
            var correct = Math.max(0, Math.min(Number(total) || 5, Number(score) || 0));
            post({ action: "dailyQuiz", correct: correct, credential: cred }).then(function (res) {
                if (res && res.ok) { mark(); return null; }
                var amount = Math.min(15, correct * COINS_PER_QUESTION);
                if (!amount) { mark(); return null; }
                return post({ action: "wallet", reason: "daily", delta: amount, credential: cred })
                    .then(function (r2) { if (r2 && r2.ok) mark(); });
            }).catch(function () {});
        } catch (e) {}
    }

    function renderDone(host, questions, result, onFinish) {

        const score = result.score;

        const total = result.total;

        const answers = result.answers || [];

        host.innerHTML = `

            <div class="dq-done">

                <p class="dq-score"><strong>${score}/${total}</strong></p>

                <p class="hint">${escapeHtml(t("dq.score", { score: String(score), total: String(total) }))}</p>

                <ul class="dq-review">

                    ${questions.map((question, i) => {

                        const item = answers[i];

                        const ok = item ? item.ok : null;

                        return `<li><span class="dq-mark ${ok === true ? "ok" : ok === false ? "no" : ""}">${ok === true ? "✓" : ok === false ? "✗" : "·"}</span> <strong dir="ltr">${escapeHtml(question.word)}</strong> <span class="hint">${escapeHtml(question.answer)}</span></li>`;

                    }).join("")}

                </ul>

                <p class="hint">${escapeHtml(t("dq.tomorrow"))}</p>

            </div>

        `;

        if (typeof onFinish === "function") onFinish(result);
    }

    return { mount, questionsFor, dayKey, todayResult };

})();

/* ==========================================================
   End of daily-quiz.js
========================================================== */
