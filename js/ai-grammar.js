/* ==========================================================
   English-Bot
   ai-grammar.js
   AI correction for the Grammar tab.

   The browser never holds an API key. It talks to one endpoint
   that returns OpenAI-style chat completions:

     1. your own Cloudflare Worker (see worker/ in the zip) that
        calls Workers AI - free, no key, recommended; or
     2. the public free endpoint used when no Worker is set.

   If this file cannot get a good answer (offline, rate limited,
   a broken reply) it says so with ok:false and checker.js falls
   back to LanguageTool and the local rules.
========================================================== */

"use strict";

const AIGrammar = (() => {

    /* ======================================================
       Settings
    ====================================================== */

    const CONFIG = {

        // The Worker that holds the model call (see worker/ in this repo).
        // While it is empty the public free endpoint below is used.
        workerUrl: "https://english-fix.mohamedlotfi030.workers.dev",

        // Sent as a header so the Worker can tell the site from a script
        // that just found the address. It is visible in this file, so it
        // is a speed bump, not a secret; the real limit is per IP.
        workerKey: "eb-9f3c2a71d84b4e60",

        freeEndpoint: "https://text.pollinations.ai/openai",

        model: "openai",

        // One sentence, not an essay: this keeps the answer fast.
        maxChars: 700,

        timeout: 5500,

        cacheDays: 30,

        // set to false to turn the AI path off completely
        enabled: true,

        // Self-check pass. Measured: it doubles the wait (5.7s average on
        // 12 hard sentences) and found no extra mistake the first pass
        // missed, so it stays off to keep every answer under five seconds.
        verify: false,

        // the model used for the self-check; empty means the same as model
        verifyModel: ""

    };

    const SYSTEM_PROMPT = [

        "You are an English grammar teacher for Arabic-speaking beginners.",

        "You correct one English sentence at a time.",

        "You answer with one JSON object and nothing else."

    ].join(" ");

    function userPrompt(sentence) {

        return [

            "Sentence: <<<" + sentence + ">>>",

            "",

            "How to answer:",

            "1. If the sentence has no grammar, spelling, punctuation or word error, use verdict \"correct\", copy the sentence back exactly as it is in \"corrected\", and use an empty mistakes list. Never change a correct sentence: no style edits, no extra commas, no word swaps.",

            "2. If it has errors, fix only those errors. Keep every word that is already right, the same meaning, the same tense and the same person. Do not add new information and do not add words that are not needed: a passive sentence with no \"by ...\" is correct, a short sentence is not a wrong sentence. The corrected sentence must be complete: a capital letter at the start and . ! or ? at the end.",

            "2b. If you are not sure the sentence is wrong, treat it as correct and change nothing. A wrong correction is worse than a missed one.",

            "2c. Use the right plural, including irregular ones: child -> children, person -> people, man -> men, woman -> women, foot -> feet, tooth -> teeth, mouse -> mice, fish -> fish.",

            "3. mistakes: one entry per real error, in the order they appear.",

            "   - wrong: the exact fragment copied from the sentence, character for character.",

            "   - fix: what that fragment becomes.",

            "   - rule_en: the grammar rule in one short plain-English line, at most 15 words.",

            "   - rule_ar: the same rule in simple Egyptian Arabic, the way a teacher explains it to a friend. Not a word-for-word translation.",

            "4. summary_en: one short line. If it is correct write \"The sentence is correct.\" Otherwise name the main problem.",

            "5. summary_ar: the same line in Egyptian Arabic.",

            "6. If the text is not English, or has no English words in it, use verdict \"not_english\", copy it unchanged, use an empty mistakes list, and say in Arabic that this is not an English sentence.",

            "",

            "Three examples of the exact answer you must give:",

            "Sentence: <<<Hello i sam>>>",

            "{\"verdict\":\"wrong\",\"corrected\":\"Hello, I'm Sam.\",\"summary_en\":\"Two mistakes: the pronoun I and the missing verb be.\",\"summary_ar\":\"غلطتين: ضمير I، وفعل be الناقص.\",\"mistakes\":[{\"wrong\":\"i\",\"fix\":\"I\",\"rule_en\":\"The pronoun I is always a capital letter.\",\"rule_ar\":\"ضمير I دايمًا بيتكتب بحرف كبير.\"},{\"wrong\":\"sam\",\"fix\":\"'m Sam\",\"rule_en\":\"Introduce yourself with I am, not the name alone.\",\"rule_ar\":\"لما تعرّف نفسك تقول I am وبعدها اسمك.\"}]}",

            "Sentence: <<<he are going to school>>>",

            "{\"verdict\":\"wrong\",\"corrected\":\"He is going to school.\",\"summary_en\":\"The verb be does not agree with the subject.\",\"summary_ar\":\"الفعل مش متطابق مع الفاعل.\",\"mistakes\":[{\"wrong\":\"he are\",\"fix\":\"He is\",\"rule_en\":\"With he, she and it use is, never are.\",\"rule_ar\":\"مع he و she و it بنقول is، مش are.\"}]}",

            "Sentence: <<<The window was broken last night.>>>",

            "{\"verdict\":\"correct\",\"corrected\":\"The window was broken last night.\",\"summary_en\":\"The sentence is correct.\",\"summary_ar\":\"الجملة صحيحة.\",\"mistakes\":[]}",

            "Sentence: <<<I have lived in Cairo for ten years.>>>",

            "{\"verdict\":\"correct\",\"corrected\":\"I have lived in Cairo for ten years.\",\"summary_en\":\"The sentence is correct.\",\"summary_ar\":\"الجملة صحيحة.\",\"mistakes\":[]}",

            "",

            "7. Return only this JSON object and nothing else:",

            "{\"verdict\":\"correct|wrong|not_english\",\"corrected\":\"\",\"summary_en\":\"\",\"summary_ar\":\"\",\"mistakes\":[{\"wrong\":\"\",\"fix\":\"\",\"rule_en\":\"\",\"rule_ar\":\"\"}]}"

        ].join("\n");

    }

    /* ======================================================
       Small helpers
    ====================================================== */

    const CACHE_PREFIX = "englishbot_ai_";

    function cacheKey(text) {

        let hash = 5381;

        for (let i = 0; i < text.length; i++) {

            hash = ((hash << 5) + hash + text.charCodeAt(i)) | 0;
        }

        return CACHE_PREFIX + (hash >>> 0).toString(36) + "_" + text.length;
    }

    function readCache(text) {

        try {

            const raw = localStorage.getItem(cacheKey(text));

            if (!raw) return null;

            const box = JSON.parse(raw);

            if (!box || !box.time) return null;

            if (Date.now() - box.time > CONFIG.cacheDays * 24 * 60 * 60 * 1000) {

                localStorage.removeItem(cacheKey(text));

                return null;
            }

            if (!box.value || box.value.original !== text) return null;

            return box.value.result;

        }

        catch (error) {

            return null;
        }
    }

    function writeCache(text, result) {

        try {

            localStorage.setItem(cacheKey(text), JSON.stringify({

                time: Date.now(),

                value: { original: text, result }

            }));

        }

        catch (error) {

            /* caching is optional */
        }
    }

    const COOLDOWN_KEY = "englishbot_ai_cooldown";

    function coolingDown() {

        try {

            const until = Number(localStorage.getItem(COOLDOWN_KEY) || 0);

            return until > Date.now();

        }

        catch (error) {

            return false;

        }

    }

    function startCooldown() {

        try {

            localStorage.setItem(COOLDOWN_KEY, String(Date.now() + 20 * 60 * 1000));

        }

        catch (error) {

            /* ignore */

        }

    }

    function endpoint() {

        const worker = String(CONFIG.workerUrl || "").trim();

        if (worker) return worker.replace(/\/+$/, "");

        return CONFIG.freeEndpoint;
    }

    function isUsingWorker() {

        return !!String(CONFIG.workerUrl || "").trim();
    }

    /* ======================================================
       Model call
    ====================================================== */

    async function callModel(sentence, strict) {

        const controller = new AbortController();

        const timer = setTimeout(() => controller.abort(), CONFIG.timeout);

        try {

            const response = await fetch(endpoint(), {

                method: "POST",

                headers: {

                    "Content-Type": "application/json",

                    "Accept": "application/json",

                    "X-EB-Key": CONFIG.workerKey

                },

                signal: controller.signal,

                cache: "no-store",

                body: JSON.stringify({

                    model: CONFIG.verifyModel || CONFIG.model,

                    temperature: 0,

                    max_tokens: 900,

                    messages: [

                        { role: "system", content: SYSTEM_PROMPT },

                        {

                            role: "user",

                            content: userPrompt(sentence) + (strict

                                ? "\n\nYour last answer was not usable. Reply with the JSON object only: no explanation, no markdown, no text before or after it."

                                : "")

                        }

                    ]

                })

            });

            if (!response.ok) {

                return {

                    ok: false,

                    reason: (response.status === 429 || response.status === 402)

                        ? "quota"

                        : "HTTP " + response.status

                };
            }

            const data = await response.json();

            const choice = data && data.choices && data.choices[0];

            const content = choice && choice.message && choice.message.content;

            if (!content || typeof content !== "string") {

                return { ok: false, reason: "empty-reply" };

            }

            return { ok: true, content };

        }

        catch (error) {

            return {

                ok: false,

                reason: error && error.name === "AbortError" ? "timeout" : "network"

            };

        }

        finally {

            clearTimeout(timer);

        }

    }

    /* ======================================================
       Second pass: the model checks its own answer
    ====================================================== */

    function verifyPrompt(sentence, corrected, mistakes) {

        const list = (mistakes || [])

            .map(m => "- " + m.wrong + " => " + m.fix + " (" + m.ruleEn + ")")

            .join("\n") || "- none";

        return [

            "A teacher was asked to correct an English sentence for an Arabic-speaking beginner.",

            "",

            "Original sentence: <<<" + sentence + ">>>",

            "The correction it gave: <<<" + corrected + ">>>",

            "The mistakes it listed:",

            list,

            "",

            "Check that answer carefully. Three things must be true:",

            "a. The original sentence really had an error. A correct sentence must never be changed.",

            "b. Every real error in the original is fixed. Nothing is left half-fixed.",

            "c. The corrected sentence is fully correct English, with capital letters and end punctuation.",

            "If all three are true, repeat the same answer exactly.",

            "If any is false, give your own answer instead: the fully corrected sentence, or verdict \"correct\" with the original unchanged when the original was already correct.",

            "Answer with this JSON only, nothing else:",

            "{\"verdict\":\"correct|wrong|not_english\",\"corrected\":\"\",\"summary_en\":\"\",\"summary_ar\":\"\",\"mistakes\":[{\"wrong\":\"\",\"fix\":\"\",\"rule_en\":\"\",\"rule_ar\":\"\"}]}"

        ].join("\n");

    }

    async function callVerify(sentence, corrected, mistakes) {

        const controller = new AbortController();

        const timer = setTimeout(() => controller.abort(), CONFIG.timeout);

        try {

            const response = await fetch(endpoint(), {

                method: "POST",

                headers: { "Content-Type": "application/json", "Accept": "application/json", "X-EB-Key": CONFIG.workerKey },

                signal: controller.signal,

                cache: "no-store",

                body: JSON.stringify({

                    model: CONFIG.model,

                    temperature: 0,

                    max_tokens: 900,

                    messages: [

                        { role: "system", content: SYSTEM_PROMPT },

                        { role: "user", content: verifyPrompt(sentence, corrected, mistakes) }

                    ]

                })

            });

            if (!response.ok) return { ok: false, reason: "HTTP " + response.status };

            const data = await response.json();

            const choice = data && data.choices && data.choices[0];

            const content = choice && choice.message && choice.message.content;

            if (!content || typeof content !== "string") return { ok: false, reason: "empty-reply" };

            return { ok: true, content };

        }

        catch (error) {

            return { ok: false, reason: error && error.name === "AbortError" ? "timeout" : "network" };

        }

        finally {

            clearTimeout(timer);

        }

    }

    /* ======================================================
       Reply parsing + validation
    ====================================================== */

    function extractJson(text) {

        let value = String(text || "").trim();

        value = value.replace(/^```(?:json)?/i, "").replace(/```$/i, "").trim();

        const start = value.indexOf("{");

        const end = value.lastIndexOf("}");

        if (start === -1 || end === -1 || end <= start) return null;

        try {

            return JSON.parse(value.slice(start, end + 1));

        }

        catch (error) {

            return null;
        }

    }

    /**
     * Small models sometimes slip a Chinese character into the Arabic
     * explanation. Strip anything that is not Arabic, Latin, a digit or
     * ordinary punctuation, so the learner never sees a broken word.
     */

    function cleanArabicText(value) {

        return cleanLine(value)

            .replace(/[\u2E80-\u9FFF\uF900-\uFAFF\uFF00-\uFFEF\u3040-\u30FF]/g, "")

            .replace(/\s{2,}/g, " ")

            .trim();

    }

    function cleanLine(value) {

        return String(value === null || value === undefined ? "" : value)

            .replace(/\s+/g, " ")

            .trim();

    }

    /**
     * Find each wrong fragment inside the original sentence so the
     * UI can mark it. Fragments the model paraphrased are skipped.
     */

    function markMistakes(original, mistakes) {

        const marks = [];

        let cursor = 0;

        mistakes.forEach((mistake, index) => {

            const wrong = mistake.wrong;

            if (!wrong) return;

            let offset = original.indexOf(wrong, cursor);

            if (offset === -1) offset = original.toLowerCase().indexOf(wrong.toLowerCase(), cursor);

            if (offset === -1) offset = original.toLowerCase().indexOf(wrong.toLowerCase());

            if (offset === -1) return;

            const end = offset + wrong.length;

            if (marks.some(mark => offset < mark.offset + mark.length && end > mark.offset)) return;

            marks.push({ offset, length: wrong.length, index });

            cursor = end;

        });

        return marks.sort((a, b) => a.offset - b.offset);

    }

    /* ======================================================
       Known wrong plurals
       "childs", "persons", "feets" are never right, and small models
       guess the singular instead. These are deterministic, so they are
       fixed here and the model only has to agree the verb.
    ====================================================== */

    const BAD_PLURALS = [

        ["childs", "children"],

        ["persons", "people"],

        ["mouses", "mice"],

        ["feets", "feet"],

        ["tooths", "teeth"],

        ["mans", "men"],

        ["womans", "women"],

        ["sheeps", "sheep"]

    ];

    function sameCase(source, target) {

        return /^[A-Z]/.test(source) ? target.charAt(0).toUpperCase() + target.slice(1) : target;

    }

    function fixKnownPlurals(original, result) {

        if (!result || !result.ok || result.verdict !== "wrong") return result;

        let text = result.corrected;

        const extra = [];

        BAD_PLURALS.forEach(([bad, good]) => {

            const inOriginal = new RegExp("\\b" + bad + "\\b", "i");

            if (!inOriginal.test(original)) return;

            const stem = bad.slice(0, -1);

            const asBad = new RegExp("\\b" + bad + "\\b", "i");

            const asStem = new RegExp("\\b" + stem + "\\b", "i");

            if (asBad.test(text)) {

                text = text.replace(asBad, match => sameCase(match, good));

            }

            else if (asStem.test(text)) {

                text = text.replace(asStem, match => sameCase(match, good));

            }

            else {

                return;

            }

            // the noun is plural now, so the verb after it must agree
            const after = new RegExp("\\b" + good + "\\s+(is|was|has|does)\\b", "i");

            text = text.replace(after, (whole, verb) => {

                const map = { is: "are", was: "were", has: "have", does: "do" };

                const fixed = map[verb.toLowerCase()];

                return whole.replace(new RegExp("\\b" + verb + "\\b"), sameCase(verb, fixed));

            });

            const existing = result.mistakes.find(m => m.wrong.toLowerCase() === bad.toLowerCase());

            if (existing) {

                existing.fix = good;

            }

            else {

                extra.push({

                    wrong: bad,

                    fix: good,

                    ruleEn: "The plural of " + stem + " is " + good + ".",

                    ruleAr: "جمع " + stem + " هو " + good + "."

                });

            }

        });

        if (text !== result.corrected) {

            result.corrected = text;

            result.mistakes = result.mistakes.concat(extra);

            result.marks = markMistakes(original, result.mistakes);

        }

        return result;

    }

    function normalize(raw, original) {

        if (!raw || typeof raw !== "object") return { ok: false, reason: "bad-reply" };

        let verdict = cleanLine(raw.verdict).toLowerCase();

        if (["correct", "wrong", "not_english"].indexOf(verdict) === -1) {

            // a missing verdict is not fatal: the corrected text decides
            verdict = "";
        }

        const corrected = cleanLine(raw.corrected);

        if (!corrected) return { ok: false, reason: "bad-reply" };

        const mistakes = (Array.isArray(raw.mistakes) ? raw.mistakes : [])

            .map(item => ({

                wrong: cleanLine(item && item.wrong),

                fix: cleanLine(item && item.fix),

                ruleEn: cleanLine(item && item.rule_en),

                ruleAr: cleanArabicText(item && item.rule_ar)

            }))

            // an extra word has no "fix" and a missing word has no "wrong":
            // both are real mistakes, so one side may be empty
            .filter(item => (item.wrong || item.fix) && item.ruleEn)

            .slice(0, 8);

        // A sentence the model calls correct must stay untouched, and a
        // "wrong" answer that changes nothing is no answer at all.
        if (verdict === "correct" || corrected === original) {

            if (verdict === "wrong") return { ok: false, reason: "nochange" };

            return {

                ok: true,

                verdict: verdict === "not_english" ? "not_english" : "correct",

                corrected: original,

                summaryEn: cleanLine(raw.summary_en) || "The sentence is correct.",

                summaryAr: cleanArabicText(raw.summary_ar) || "الجملة صحيحة.",

                mistakes: [],

                marks: []

            };
        }

        if (!mistakes.length) return { ok: false, reason: "no-mistakes" };

        // A correction that grows or shrinks the sentence wildly is a
        // rewrite, not a correction. Fall back instead of trusting it.
        const ratio = corrected.length / Math.max(original.length, 1);

        if (ratio < 0.45 || ratio > 2.2) return { ok: false, reason: "rewrite" };

        return {

            ok: true,

            verdict: "wrong",

            corrected,

            summaryEn: cleanLine(raw.summary_en) || "The sentence had mistakes.",

            summaryAr: cleanArabicText(raw.summary_ar) || "الجملة فيها أخطاء.",

            mistakes,

            marks: markMistakes(original, mistakes)

        };

    }

    /* ======================================================
       Public
    ====================================================== */

    /**
     * Correct one sentence with the model.
     * @param {string} text
     * @returns {Promise<Object>} {ok, verdict, corrected, summaryEn,
     *          summaryAr, mistakes, marks, cached} or {ok:false, reason}
     */

    async function check(text) {

        const original = cleanLine(text);

        if (!original) return { ok: false, reason: "empty" };

        if (!CONFIG.enabled) return { ok: false, reason: "disabled" };

        if (original.length > CONFIG.maxChars) return { ok: false, reason: "too-long" };

        if (!/[A-Za-z]/.test(original)) return { ok: false, reason: "not-english" };

        const cached = readCache(original);

        if (cached) return { ...cached, cached: true };

        // the daily AI allowance is gone: go straight to the rules until it
        // resets, so nobody waits five seconds for a call that cannot work
        if (coolingDown()) return { ok: false, reason: "quota" };

        const reply = await callModel(original);

        if (!reply.ok) {

            if (reply.reason === "quota") startCooldown();

            return { ok: false, reason: reply.reason };

        }

        let parsed = normalize(extractJson(reply.content), original);

        // one repair attempt when the reply was the right idea but not
        // usable JSON - cheap on Workers AI, skipped when the model is down
        if (!parsed.ok && ["bad-reply", "no-mistakes", "nochange"].indexOf(parsed.reason) > -1) {

            const second = await callModel(original, true);

            if (second.ok) {

                const again = normalize(extractJson(second.content), original);

                if (again.ok) parsed = again;

            }

        }

        if (!parsed.ok) return { ok: false, reason: parsed.reason };

        // ---- second pass: the model checks its own answer ----
        const check = CONFIG.verify === false

            ? { ok: false, reason: "off" }

            : await callVerify(original, parsed.corrected, parsed.mistakes);

        if (check.ok) {

            const verdict = normalize(extractJson(check.content), original);

            if (verdict.ok) {

                if (verdict.verdict === "correct") {

                    // the original was fine: never ship a change to it
                    parsed = {

                        ok: true,

                        verdict: "correct",

                        corrected: original,

                        summaryEn: "The sentence is correct.",

                        summaryAr: "الجملة صحيحة، مفيش أي غلط.",

                        mistakes: [],

                        marks: [],

                        secondPass: true

                    };

                }

                else if (verdict.corrected.trim().toLowerCase() === parsed.corrected.trim().toLowerCase()) {

                    parsed.secondPass = true;

                }

                else {

                    // the two answers disagree: show the sentence untouched
                    // with the notes instead of risking a wrong correction
                    parsed = {

                        ok: true,

                        verdict: "wrong",

                        unsure: true,

                        corrected: original,

                        summaryEn: "I am not sure enough to change this sentence. Read the notes below.",

                        summaryAr: "مش متأكد إني أعدّل الجملة دي. بص على الملاحظات تحت.",

                        mistakes: parsed.mistakes,

                        marks: parsed.marks,

                        secondPass: true

                    };

                }

            }

        }

        parsed = fixKnownPlurals(original, parsed);

        parsed.source = isUsingWorker() ? "workers-ai" : "free-endpoint";

        writeCache(original, parsed);

        return parsed;

    }

    return {

        check,

        coolingDown,

        config: CONFIG,

        endpoint,

        isUsingWorker,

        maxChars: CONFIG.maxChars

    };

})();

/* ==========================================================
   End of ai-grammar.js
========================================================== */
