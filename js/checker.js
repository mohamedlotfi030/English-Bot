/* ==========================================================
   English-Bot
   checker.js
   Grammar tab.

   Flow:
     1. the text is sent to LanguageTool (free, no key)
     2. the mistakes are listed and marked inside the sentence
     3. the corrected sentence is shown with US / UK pronunciation
     4. if LanguageTool is down or rate limited, the local rules in
        local-grammar.js still fix the basic mistakes, and the card
        says clearly that it was a basic check.
========================================================== */

"use strict";

const GrammarTab = (() => {

    const MAX_LENGTH = 1000;

    const EXAMPLES = [

        "he are going to school",
        "i has a apple",
        "She go to school every day",
        "I am agree with you",
        "The childs is playing outside"

    ];

    let busy = false;

    let lastResult = null;

    /* ======================================================
       Helpers
    ====================================================== */

    function escapeHtml(value) {

        return String(value === null || value === undefined ? "" : value)

            .replace(/&/g, "&amp;")

            .replace(/</g, "&lt;")

            .replace(/>/g, "&gt;")

            .replace(/"/g, "&quot;")

            .replace(/'/g, "&#039;");

    }

    function tr(key, vars) {

        return (typeof I18N !== "undefined") ? I18N.t(key, vars) : key;

    }

    /** Wire the "Add to my phrases" button of a result card. */
    function bindSavePhrase(corrected, original) {

        const button = document.getElementById("savePhraseBtn");

        if (!button) return;

        button.addEventListener("click", () => {

            const result = savePhrase(corrected, original);

            if (result.ok && result.duplicate) showToast(tr("phrases.duplicate"), "info");

            else if (result.ok) showToast(tr("phrases.added"));

            else showToast(tr("phrases.add_failed"), "error");

        });

    }

    function cleanMatches(text, matches) {

        const list = Array.isArray(matches) ? matches.slice() : [];

        return list

            .filter(match =>

                match &&

                Number.isFinite(match.offset) &&

                Number.isFinite(match.length) &&

                match.offset >= 0 &&

                match.offset + match.length <= text.length

            )

            .sort((a, b) => a.offset - b.offset || b.length - a.length)

            .filter((match, index, array) =>

                index === 0 ||

                match.offset >= array[index - 1].offset + array[index - 1].length

            );

    }

    function applyMatches(text, matches) {

        let output = "";

        let cursor = 0;

        matches.forEach(match => {

            const replacement = (match.replacements && match.replacements.length)

                ? match.replacements[0].value

                : text.substr(match.offset, match.length);

            output += text.slice(cursor, match.offset) + replacement;

            cursor = match.offset + match.length;

        });

        return output + text.slice(cursor);

    }

    function highlight(text, matches) {

        let output = "";

        let cursor = 0;

        matches.forEach((match, index) => {

            output += escapeHtml(text.slice(cursor, match.offset));

            const wrong = text.substr(match.offset, match.length);

            const suggestion = (match.replacements && match.replacements.length)

                ? match.replacements[0].value

                : "";

            output += '<mark class="error-mark" data-index="' + index + '"' +

                ' title="' + escapeHtml(match.message || "") + '">' +

                (wrong ? escapeHtml(wrong) : '<span class="missing-mark">&nbsp;</span>') +

                '</mark>';

            cursor = match.offset + match.length;

        });

        output += escapeHtml(text.slice(cursor));

        return output;

    }

    function suggestionList(match) {

        const list = (match.replacements || [])

            .slice(0, 4)

            .map(item => item && item.value)

            .filter(Boolean);

        if (!list.length) return "";

        return '<div class="suggestions">' +

            list.map(value =>

                '<span class="suggestion">' + escapeHtml(value) + '</span>'

            ).join("") +

            '</div>';

    }

    function categoryName(match) {

        const category = match.rule && match.rule.category;

        if (category && category.name) return category.name;

        if (match.rule && match.rule.issueType) return match.rule.issueType;

        return "Grammar";

    }

    /* ======================================================
       Render
    ====================================================== */

    function renderEmptyHint() {

        const box = document.getElementById("grammarResult");

        if (!box) return;

        box.innerHTML = "";

    }

    function renderLoading() {

        const box = document.getElementById("grammarResult");

        if (!box) return;

        box.innerHTML = `

            <section class="card result-card">

                <div class="inline-loader">

                    <span class="spinner"></span>

                    <span>${tr("checker.checking")}</span>

                </div>

            </section>

        `;

    }

    function renderError(message, retryable) {

        const box = document.getElementById("grammarResult");

        if (!box) return;

        box.innerHTML = `

            <section class="card result-card">

                <h3 class="result-title"><i class="fa-solid fa-triangle-exclamation"></i> ${tr("checker.could_not")}</h3>

                <p class="result-note">${escapeHtml(message)}</p>

                ${retryable ? '<button class="btn btn-primary" id="grammarRetry">' + tr("checker.retry") + '</button>' : ""}

            </section>

        `;

        const retry = document.getElementById("grammarRetry");

        if (retry) retry.addEventListener("click", run);

    }

    function renderResult(original, corrected, matches, source, extras, warnings, aiNote) {

        const box = document.getElementById("grammarResult");

        if (!box) return;

        const extraList = Array.isArray(extras) ? extras : [];

        const warnList = Array.isArray(warnings) ? warnings : [];

        const count = matches.length;

        const isBasic = source === "local";

        const sourceLine = isBasic

            ? '<span class="source-badge local"><i class="fa-solid fa-plug-circle-xmark"></i> ' + escapeHtml(tr("checker.source_local")) + '</span>'

            : '<span class="source-badge online"><i class="fa-solid fa-circle-check"></i> ' + escapeHtml(tr("checker.source_online")) + '</span>';

        let statusBlock;

        if (warnList.length) {

            statusBlock = `<div class="status-warn"><i class="fa-solid fa-triangle-exclamation"></i>

                 <div><strong>${escapeHtml(tr("checker.status.warn_title"))}</strong>

                 <span>${escapeHtml(count

                    ? tr("checker.status.warn_fixed", { n: count })

                    : tr("checker.status.warn_none"))}

                 ${escapeHtml(tr("checker.status.warn_read"))}</span></div></div>`;

        }

        else if (count === 0 && extraList.length === 0) {

            statusBlock = `<div class="status-ok"><i class="fa-solid fa-circle-check"></i>

                 <div><strong>${escapeHtml(tr("checker.status.ok_title"))}</strong>

                 <span>${escapeHtml(tr("checker.status.ok_text"))}</span></div></div>`;

        }

        else if (count === 0) {

            statusBlock = `<div class="status-bad"><i class="fa-solid fa-circle-exclamation"></i>

                 <div><strong>${escapeHtml(tr("checker.status.basic_title", { n: extraList.length }))}</strong>

                 <span>${escapeHtml(tr("checker.status.basic_text"))}</span></div></div>`;

        }

        else {

            statusBlock = `<div class="status-bad"><i class="fa-solid fa-circle-exclamation"></i>

                 <div><strong>${escapeHtml(tr("checker.status.count", { n: count }))}</strong>

                 <span>${escapeHtml(tr("checker.status.read"))}</span></div></div>`;

        }

        const issues = matches.map((match, index) => `

            <li class="issue" id="issue-${index}">

                <div class="issue-head">

                    <span class="issue-index">${index + 1}</span>

                    <span class="badge badge-primary">${escapeHtml(categoryName(match))}</span>

                </div>

                <p class="issue-message">${escapeHtml(match.message || "")}</p>

                ${match.arabic ? '<p class="issue-rule-ar" dir="rtl" lang="ar">' + escapeHtml(match.arabic) + '</p>' : ""}

                ${suggestionList(match)}

            </li>

        `).join("");

        box.innerHTML = `

            <section class="card result-card">

                <div class="result-top">

                    <h3 class="result-title"><i class="fa-solid fa-spell-check"></i> ${tr("checker.result")}</h3>

                    ${sourceLine}

                </div>

                ${statusBlock}

                ${aiNote ? '<p class="ai-note"><i class="fa-solid fa-circle-info"></i> ' + escapeHtml(aiNote) + '</p>' : ""}

                <div class="corrected-block">

                    <div class="block-label">${escapeHtml(warnList.length ? tr("checker.partly") : (isBasic ? tr("checker.basic") : tr("checker.corrected")))}</div>

                    <p class="corrected-text" id="correctedText">${escapeHtml(corrected)}</p>

                    <div class="audio-group">

                        <button class="audio-btn" data-speak="us" data-text="corrected">

                            <i class="fa-solid fa-volume-high"></i> ${escapeHtml(tr("common.us"))}

                        </button>

                        <button class="audio-btn" data-speak="uk" data-text="corrected">

                            <i class="fa-solid fa-volume-high"></i> ${escapeHtml(tr("common.uk"))}

                        </button>

                        <button class="audio-btn" id="copyCorrected">

                            <i class="fa-solid fa-copy"></i> ${escapeHtml(tr("checker.copy"))}

                        </button>

                        <button class="audio-btn phrase-btn" id="savePhraseBtn">

                            <i class="fa-solid fa-bookmark"></i> ${escapeHtml(tr("phrases.add"))}

                        </button>

                    </div>

                </div>

                ${count ? `

                <div class="original-block">

                    <div class="block-label">${escapeHtml(tr("checker.your_sentence"))}</div>

                    <p class="original-text">${highlight(original, matches)}</p>

                </div>

                <div class="issues-block">

                    <div class="block-label">${escapeHtml(tr("checker.fix"))}</div>

                    <ul class="issue-list">${issues}</ul>

                </div>

                ` : ""}

                ${warnList.length ? `

                <div class="issues-block">

                    <div class="block-label">${escapeHtml(tr("checker.still"))}</div>

                    <ul class="issue-list">

                        ${warnList.map(item => `

                            <li class="issue issue-warn">

                                <p class="issue-message">${escapeHtml(item)}</p>

                            </li>

                        `).join("")}

                    </ul>

                </div>

                ` : ""}

                ${extraList.length ? `

                <div class="issues-block">

                    <div class="block-label">${escapeHtml(tr("checker.also"))}</div>

                    <ul class="issue-list">

                        ${extraList.map(item => `

                            <li class="issue issue-extra">

                                <p class="issue-message">

                                    ${item.before

                                        ? '<span class="fixed-from">' + escapeHtml(item.before) + '</span> → <span class="fixed-to">' + escapeHtml(item.after) + '</span>'

                                        : 'Missing: <span class="fixed-to">' + escapeHtml(item.after) + '</span>'}

                                </p>

                                <p class="issue-note">${escapeHtml(item.message || "")}</p>

                                ${item.arabic ? '<p class="issue-rule-ar" dir="rtl" lang="ar">' + escapeHtml(item.arabic) + '</p>' : ""}

                            </li>

                        `).join("")}

                    </ul>

                </div>

                ` : ""}

            </section>

        `;

        box.querySelectorAll("[data-speak]").forEach(button => {

            button.addEventListener("click", () => {

                Speech.say(corrected, button.dataset.speak, button);

            });

        });

        box.querySelectorAll(".error-mark").forEach(mark => {

            mark.addEventListener("click", () => {

                const issue = document.getElementById("issue-" + mark.dataset.index);

                if (!issue) return;

                issue.classList.add("flash");

                issue.scrollIntoView({ behavior: "smooth", block: "center" });

                setTimeout(() => issue.classList.remove("flash"), 1200);

            });

        });

        const copyButton = document.getElementById("copyCorrected");

        if (copyButton) {

            copyButton.addEventListener("click", () => {

                if (typeof copyToClipboard === "function") {

                    copyToClipboard(corrected);

                }

            });

        }

        bindSavePhrase(corrected, original);

    }

    /* ======================================================
       AI result (ai-grammar.js)
    ====================================================== */

    function renderNotEnglish(text) {

        const box = document.getElementById("grammarResult");

        if (!box) return;

        box.innerHTML = `

            <section class="card result-card">

                <div class="result-top">

                    <h3 class="result-title"><i class="fa-solid fa-language"></i> ${tr("checker.result")}</h3>

                    <span class="source-badge local"><i class="fa-solid fa-circle-info"></i> ${escapeHtml(tr("checker.english_only"))}</span>

                </div>

                <div class="original-block">

                    <div class="block-label">${escapeHtml(tr("checker.your_sentence"))}</div>

                    <p class="original-text">${escapeHtml(text)}</p>

                </div>

                <div class="verdict-block status-warn">

                    <i class="fa-solid fa-triangle-exclamation"></i>

                    <div>

                        <strong>This is not an English sentence.</strong>

                        <span dir="rtl" lang="ar">دي مش جملة إنجليزي. اكتب الجملة بالإنجليزي عشان أقدر أصححها وأشرح لك الغلط.</span>

                    </div>

                </div>

            </section>

        `;

    }

    function highlightMarks(text, marks) {

        if (!marks || !marks.length) return escapeHtml(text);

        let output = "";

        let cursor = 0;

        marks.forEach(mark => {

            if (mark.offset < cursor) return;

            output += escapeHtml(text.slice(cursor, mark.offset));

            output += '<mark class="error-mark" data-index="' + mark.index + '">' +

                escapeHtml(text.substr(mark.offset, mark.length)) +

                '</mark>';

            cursor = mark.offset + mark.length;

        });

        return output + escapeHtml(text.slice(cursor));

    }

    function renderAiResult(typed, ai, warnings) {

        // The AI positions are counted on the text with its spaces tidied,
        // so the marks must be painted on that same text.
        const original = String(typed).replace(/\s+/g, " ").trim();

        const box = document.getElementById("grammarResult");

        if (!box) return;

        const mistakes = Array.isArray(ai.mistakes) ? ai.mistakes : [];

        const marks = Array.isArray(ai.marks) ? ai.marks : [];

        const warnList = Array.isArray(warnings) ? warnings : [];

        const isCorrect = ai.verdict === "correct";

        const notEnglish = ai.verdict === "not_english";

        const count = mistakes.length;

        const sourceLabel = ai.source === "workers-ai"

            ? tr("checker.source_ai") + " (Cloudflare Workers AI)"

            : tr("checker.source_ai");

        const issues = mistakes.map((mistake, index) => `

            <li class="issue" id="issue-${index}">

                <div class="issue-head">

                    <span class="issue-index">${index + 1}</span>

                    <span class="badge badge-primary">${escapeHtml(tr("nav.checker"))}</span>

                </div>

                <p class="issue-fix">

                    <span class="fixed-from">${escapeHtml(mistake.wrong || "∅")}</span>

                    <span class="fix-arrow">→</span>

                    <span class="fixed-to">${escapeHtml(mistake.fix || "∅")}</span>

                </p>

                <p class="issue-rule-en">${escapeHtml(mistake.ruleEn)}</p>

                <p class="issue-rule-ar" dir="rtl" lang="ar">${escapeHtml(mistake.ruleAr)}</p>

            </li>

        `).join("");

        let verdictClass = "status-bad";

        let verdictIcon = "fa-circle-exclamation";

        if (isCorrect) {

            verdictClass = "status-ok";

            verdictIcon = "fa-circle-check";

        }

        else if (notEnglish || ai.unsure) {

            verdictClass = "status-warn";

            verdictIcon = "fa-triangle-exclamation";

        }

        box.innerHTML = `

            <section class="card result-card">

                <div class="result-top">

                    <h3 class="result-title"><i class="fa-solid fa-wand-magic-sparkles"></i> ${escapeHtml(tr("checker.result"))}</h3>

                    <span class="source-badge ai"><i class="fa-solid fa-robot"></i> ${escapeHtml(sourceLabel)}</span>

                </div>

                <div class="corrected-block">

                    <div class="block-label">${escapeHtml(isCorrect ? tr("checker.unchanged") : (notEnglish || ai.unsure ? tr("checker.unchanged_ai") : tr("checker.corrected")))}</div>

                    <p class="corrected-text" id="correctedText">${escapeHtml(ai.corrected)}</p>

                    <div class="audio-group">

                        <button class="audio-btn" data-speak="us" data-text="corrected">

                            <i class="fa-solid fa-volume-high"></i> ${escapeHtml(tr("common.us"))}

                        </button>

                        <button class="audio-btn" data-speak="uk" data-text="corrected">

                            <i class="fa-solid fa-volume-high"></i> ${escapeHtml(tr("common.uk"))}

                        </button>

                        <button class="audio-btn" id="copyCorrected">

                            <i class="fa-solid fa-copy"></i> ${escapeHtml(tr("checker.copy"))}

                        </button>

                        <button class="audio-btn phrase-btn" id="savePhraseBtn">

                            <i class="fa-solid fa-bookmark"></i> ${escapeHtml(tr("phrases.add"))}

                        </button>

                    </div>

                </div>

                ${count ? `

                <div class="original-block">

                    <div class="block-label">${escapeHtml(tr("checker.your_sentence"))}</div>

                    <p class="original-text">${highlightMarks(original, marks)}</p>

                </div>

                <div class="issues-block">

                    <div class="block-label">${escapeHtml(count === 1 ? tr("checker.mistake") : tr("checker.mistakes"))}</div>

                    <ul class="issue-list">${issues}</ul>

                </div>

                ` : ""}

                ${warnList.length ? `

                <div class="issues-block">

                    <div class="block-label">${escapeHtml(tr("checker.still"))}</div>

                    <ul class="issue-list">

                        ${warnList.map(item => `

                            <li class="issue issue-warn">

                                <p class="issue-message">${escapeHtml(item)}</p>

                            </li>

                        `).join("")}

                    </ul>

                </div>

                ` : ""}

                <div class="verdict-block ${verdictClass}">

                    <i class="fa-solid ${verdictIcon}"></i>

                    <div>

                        <strong>${escapeHtml(ai.summaryEn)}</strong>

                        <span dir="rtl" lang="ar">${escapeHtml(ai.summaryAr)}</span>

                    </div>

                </div>

            </section>

        `;

        box.querySelectorAll("[data-speak]").forEach(button => {

            button.addEventListener("click", () => {

                Speech.say(ai.corrected, button.dataset.speak, button);

            });

        });

        box.querySelectorAll(".error-mark").forEach(mark => {

            mark.addEventListener("click", () => {

                const issue = document.getElementById("issue-" + mark.dataset.index);

                if (!issue) return;

                issue.classList.add("flash");

                issue.scrollIntoView({ behavior: "smooth", block: "center" });

                setTimeout(() => issue.classList.remove("flash"), 1200);

            });

        });

        const copyButton = document.getElementById("copyCorrected");

        if (copyButton) {

            copyButton.addEventListener("click", () => {

                if (typeof copyToClipboard === "function") {

                    copyToClipboard(ai.corrected);

                }

            });

        }

        bindSavePhrase(ai.corrected, original);

    }

    /* ======================================================
       Run the check
    ====================================================== */

    async function run() {

        const input = document.getElementById("userInput");

        if (!input || busy) return;

        const text = input.value.trim();

        const counter = document.getElementById("charCount");

        if (!text) {

            showToast(tr("checker.need_text"), "error");

            input.focus();

            return;

        }

        if (text.length > MAX_LENGTH) {

            showToast(tr("checker.too_long", { n: MAX_LENGTH }), "error");

            return;

        }

        // "...", "!!!", "12345", or Arabic: there is no English sentence here
        if (!/[A-Za-z]/.test(text)) {

            renderNotEnglish(text);

            input.focus();

            return;

        }

        busy = true;

        const button = document.getElementById("checkBtn");

        if (button) {

            button.disabled = true;

            button.classList.add("loading");

        }

        if (counter) counter.textContent = input.value.length + " / " + MAX_LENGTH;

        renderLoading();

        // 1) AI first. It understands the whole sentence, so it does not
        //    produce the "Possible Typo" noise the rule checkers did.
        let ai = null;

        try {

            if (typeof AIGrammar !== "undefined" && AIGrammar.config.enabled) {

                ai = await AIGrammar.check(text);

            }

        }

        catch (error) {

            ai = null;

        }

        if (ai && ai.ok) {

            busy = false;

            if (button) {

                button.disabled = false;

                button.classList.remove("loading");

            }

            // The AI answer is trusted. The local "is there a verb" check
            // only knows a few hundred verbs, so it called good corrections
            // such as "Water boils at 100 degrees." incomplete.
            const warnings = [];

            lastResult = { original: text, corrected: ai.corrected, matches: [], source: "ai", extras: [], warnings, ai };

            renderAiResult(text, ai, warnings);

            try {

                saveHistory(text);

            }

            catch (error) {

                /* history is optional */

            }

            return;

        }

        const aiNote = (ai && !ai.ok && (ai.reason === "quota" || ai.reason === "rate"))

            ? tr("checker.ai_resting")

            : "";

        let matches = [];

        let corrected = text;

        let source = "local";

        let extras = [];

        try {

            const response = await checkGrammar(text);

            if (response.ok) {

                source = "languagetool";

                matches = cleanMatches(text, response.matches);

                corrected = applyMatches(text, matches);

                // LanguageTool misses a few basics now and then, so the
                // local rules get a second look at the corrected sentence.
                const second = LocalGrammar.check(corrected);

                if (second.text !== corrected && second.matches.length) {

                    extras = second.matches.map(match => ({

                        before: corrected.substr(match.offset, match.length),

                        after: (match.replacements && match.replacements[0])

                            ? match.replacements[0].value

                            : "",

                        message: match.message,

                        arabic: match.arabic

                    }));

                    corrected = second.text;

                }

            }

            else {

                const local = LocalGrammar.check(text);

                matches = cleanMatches(text, local.matches);

                corrected = local.text;

                source = "local";

                if (response.reason === "rate") {

                    showToast(tr("checker.lt_busy"), "warning");

                }

                else if (response.reason !== "empty") {

                    showToast(tr(navigator.onLine === false ? "checker.offline_basic" : "checker.lt_down"), "warning");

                }

            }

        }

        catch (error) {

            const local = LocalGrammar.check(text);

            matches = cleanMatches(text, local.matches);

            corrected = local.text;

            source = "local";

        }

        finally {

            busy = false;

            if (button) {

                button.disabled = false;

                button.classList.remove("loading");

            }

        }

        // What the rules can still see wrong with the result. The tab never
        // says "correct" while this list has something in it.
        const warnings = (typeof LocalGrammar.warnings === "function")

            ? LocalGrammar.warnings(corrected)

            : [];

        if (source === "languagetool") {

            const unfixable = ["GRAMMAR", "TYPOS", "MISSPELLING", "PUNCTUATION", "CASING"];

            matches.forEach(match => {

                if (match.replacements && match.replacements.length) return;

                const category = String((match.rule && match.rule.category && match.rule.category.id) || "").toUpperCase();

                if (unfixable.indexOf(category) === -1) return;

                if (warnings.length >= 3) return;

                warnings.push("Flagged but not fixed automatically: " + (match.message || "problem"));

            });

        }

        lastResult = { original: text, corrected, matches, source, extras, warnings };

        renderResult(text, corrected, matches, source, extras, warnings, aiNote);

        try {

            saveHistory(text);

        }

        catch (error) {

            /* history is optional */
        }

        // A real check counts for the day streak.
        if (typeof recordActivity === "function") recordActivity("grammar");

    }

    /* ======================================================
       Mount (called after the page HTML is in the DOM)
    ====================================================== */

    function mount() {

        const input = document.getElementById("userInput");

        const checkBtn = document.getElementById("checkBtn");

        const clearBtn = document.getElementById("clearBtn");

        const counter = document.getElementById("charCount");

        if (!input || !checkBtn) return;

        checkBtn.addEventListener("click", run);

        if (clearBtn) {

            clearBtn.addEventListener("click", () => {

                input.value = "";

                if (counter) counter.textContent = "0 / " + MAX_LENGTH;

                renderEmptyHint();

                input.focus();

            });

        }

        input.addEventListener("input", () => {

            if (counter) counter.textContent = input.value.length + " / " + MAX_LENGTH;

        });

        input.addEventListener("keydown", event => {

            if ((event.ctrlKey || event.metaKey) && event.key === "Enter") {

                event.preventDefault();

                run();

            }

        });

        document.querySelectorAll("[data-example]").forEach(chip => {

            chip.addEventListener("click", () => {

                input.value = chip.dataset.example;

                if (counter) counter.textContent = input.value.length + " / " + MAX_LENGTH;

                run();

            });

        });

        const historyText = sessionStorage.getItem("englishbot_recheck");

        if (historyText) {

            sessionStorage.removeItem("englishbot_recheck");

            input.value = historyText;

            if (counter) counter.textContent = input.value.length + " / " + MAX_LENGTH;

            run();

        }

        else {

            input.focus();

        }

    }

    return {

        mount,

        run,

        examples: EXAMPLES

    };

})();

/* ==========================================================
   Old global entry point kept for compatibility
========================================================== */

function processText() {

    return GrammarTab.run();

}

/* ==========================================================
   End of checker.js
========================================================== */
