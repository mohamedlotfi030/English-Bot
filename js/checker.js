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

                    <span>Checking your sentence...</span>

                </div>

            </section>

        `;

    }

    function renderError(message, retryable) {

        const box = document.getElementById("grammarResult");

        if (!box) return;

        box.innerHTML = `

            <section class="card result-card">

                <h3 class="result-title"><i class="fa-solid fa-triangle-exclamation"></i> Could not check</h3>

                <p class="result-note">${escapeHtml(message)}</p>

                ${retryable ? '<button class="btn btn-primary" id="grammarRetry">Try again</button>' : ""}

            </section>

        `;

        const retry = document.getElementById("grammarRetry");

        if (retry) retry.addEventListener("click", run);

    }

    function renderResult(original, corrected, matches, source, extras) {

        const box = document.getElementById("grammarResult");

        if (!box) return;

        const extraList = Array.isArray(extras) ? extras : [];

        const count = matches.length;

        const isBasic = source === "local";

        const sourceLine = isBasic

            ? '<span class="source-badge local"><i class="fa-solid fa-plug-circle-xmark"></i> Basic check (LanguageTool unavailable)</span>'

            : '<span class="source-badge online"><i class="fa-solid fa-circle-check"></i> Checked by LanguageTool</span>';

        let statusBlock;

        if (count === 0 && extraList.length === 0) {

            statusBlock = `<div class="status-ok"><i class="fa-solid fa-circle-check"></i>

                 <div><strong>No mistakes found.</strong>

                 <span>Your sentence looks correct.</span></div></div>`;

        }

        else if (count === 0) {

            statusBlock = `<div class="status-bad"><i class="fa-solid fa-circle-exclamation"></i>

                 <div><strong>Basic rules fixed ${extraList.length} small thing${extraList.length === 1 ? "" : "s"}.</strong>

                 <span>LanguageTool found no grammar mistake. Check the notes below.</span></div></div>`;

        }

        else {

            statusBlock = `<div class="status-bad"><i class="fa-solid fa-circle-exclamation"></i>

                 <div><strong>${count} ${count === 1 ? "mistake" : "mistakes"} found</strong>

                 <span>Read the notes below, then use the corrected sentence.</span></div></div>`;

        }

        const issues = matches.map((match, index) => `

            <li class="issue" id="issue-${index}">

                <div class="issue-head">

                    <span class="issue-index">${index + 1}</span>

                    <span class="badge badge-primary">${escapeHtml(categoryName(match))}</span>

                </div>

                <p class="issue-message">${escapeHtml(match.message || "")}</p>

                ${suggestionList(match)}

            </li>

        `).join("");

        box.innerHTML = `

            <section class="card result-card">

                <div class="result-top">

                    <h3 class="result-title"><i class="fa-solid fa-spell-check"></i> Result</h3>

                    ${sourceLine}

                </div>

                ${statusBlock}

                <div class="corrected-block">

                    <div class="block-label">Corrected sentence</div>

                    <p class="corrected-text" id="correctedText">${escapeHtml(corrected)}</p>

                    <div class="audio-group">

                        <button class="audio-btn" data-speak="us" data-text="corrected">

                            <i class="fa-solid fa-volume-high"></i> US

                        </button>

                        <button class="audio-btn" data-speak="uk" data-text="corrected">

                            <i class="fa-solid fa-volume-high"></i> UK

                        </button>

                        <button class="audio-btn" id="copyCorrected">

                            <i class="fa-solid fa-copy"></i> Copy

                        </button>

                    </div>

                </div>

                ${count ? `

                <div class="original-block">

                    <div class="block-label">Your sentence</div>

                    <p class="original-text">${highlight(original, matches)}</p>

                </div>

                <div class="issues-block">

                    <div class="block-label">What to fix</div>

                    <ul class="issue-list">${issues}</ul>

                </div>

                ` : ""}

                ${extraList.length ? `

                <div class="issues-block">

                    <div class="block-label">Also fixed by the basic rules</div>

                    <ul class="issue-list">

                        ${extraList.map(item => `

                            <li class="issue issue-extra">

                                <p class="issue-message">

                                    ${item.before

                                        ? '<span class="fixed-from">' + escapeHtml(item.before) + '</span> → <span class="fixed-to">' + escapeHtml(item.after) + '</span>'

                                        : 'Missing: <span class="fixed-to">' + escapeHtml(item.after) + '</span>'}

                                </p>

                                <p class="issue-note">${escapeHtml(item.message || "")}</p>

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

            showToast("Type a sentence first.", "error");

            input.focus();

            return;

        }

        if (text.length > MAX_LENGTH) {

            showToast("Please keep it under " + MAX_LENGTH + " characters.", "error");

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

                        message: match.message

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

                    showToast("LanguageTool is busy right now, basic check used.", "warning");

                }

                else if (response.reason !== "empty") {

                    showToast("No internet connection, basic check used.", "warning");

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

        lastResult = { original: text, corrected, matches, source, extras };

        renderResult(text, corrected, matches, source, extras);

        try {

            saveHistory(text);

        }

        catch (error) {

            /* history is optional */
        }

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
