/* ==========================================================
   English-Bot
   local-grammar.js
   Offline fallback checker.

   LanguageTool is the main corrector. This file only runs when
   that service is unreachable, rate limited or the device is
   offline, so the Grammar tab can still fix the mistakes a small
   rule set can fix with confidence (capital letters, punctuation,
   spacing, a/an, is/are, double comparatives, common typos).

   Output matches the LanguageTool shape the UI already reads:
   { offset, length, message, replacements:[{value}], rule:{...} }
========================================================== */

"use strict";

const LocalGrammar = (() => {

    /* ======================================================
       Data
    ====================================================== */

    const MISSPELLINGS = {

        "teh": "the",
        "hte": "the",
        "adn": "and",
        "nad": "and",
        "recieve": "receive",
        "recieved": "received",
        "seperate": "separate",
        "definately": "definitely",
        "definetly": "definitely",
        "alot": "a lot",
        "becuase": "because",
        "beacuse": "because",
        "wich": "which",
        "wierd": "weird",
        "occured": "occurred",
        "occuring": "occurring",
        "untill": "until",
        "tommorow": "tomorrow",
        "tomorow": "tomorrow",
        "thier": "their",
        "enviroment": "environment",
        "goverment": "government",
        "begining": "beginning",
        "beleive": "believe",
        "calender": "calendar",
        "freind": "friend",
        "grammer": "grammar",
        "immediatly": "immediately",
        "knowlege": "knowledge",
        "neccessary": "necessary",
        "noticable": "noticeable",
        "posession": "possession",
        "publically": "publicly",
        "reccomend": "recommend",
        "succesful": "successful",
        "sucessful": "successful",
        "writting": "writing",
        "dont": "don't",
        "doesnt": "doesn't",
        "didnt": "didn't",
        "cant": "can't",
        "couldnt": "couldn't",
        "shouldnt": "shouldn't",
        "wouldnt": "wouldn't",
        "isnt": "isn't",
        "arent": "aren't",
        "wasnt": "wasn't",
        "werent": "weren't",
        "havent": "haven't",
        "hasnt": "hasn't",
        "im": "I'm",
        "ive": "I've",
        "id": "I'd",
        "ill": "I'll",
        "thats": "that's",
        "whats": "what's",
        "lets": "let's"

    };

    const COMPARATIVES = [

        "better", "worse", "easier", "harder", "faster", "slower",

        "bigger", "smaller", "older", "younger", "longer", "shorter",

        "higher", "lower", "cheaper", "richer", "happier", "nicer",

        "safer", "stronger", "greater", "cleaner", "warmer", "colder"

    ];

    const AN_WORDS = [

        "hour", "hourly", "honest", "honestly", "honour", "honor",

        "heir", "heirloom", "honourable", "honorable"

    ];

    const A_WORDS = [

        "university", "user", "unique", "unit", "unite", "union",

        "useful", "useless", "usual", "usually", "european", "one",

        "once", "uniform", "universal", "unicorn", "utility", "ukulele"

    ];

    /* ======================================================
       Helpers
    ====================================================== */

    function escapeRegex(value) {

        return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

    }

    function matchCase(source, replacement) {

        if (!source) return replacement;

        if (source === source.toUpperCase() && source.length > 1) {

            return replacement.toUpperCase();

        }

        if (source[0] === source[0].toUpperCase()) {

            return replacement.charAt(0).toUpperCase() + replacement.slice(1);

        }

        return replacement;

    }

    function pushEdit(edits, start, end, replacement, message, category, ruleId) {

        if (end < start) return;

        edits.push({

            start,

            end,

            replacement,

            message,

            category: category || "Grammar",

            ruleId: ruleId || "LOCAL_RULE"

        });

    }

    function needsAn(word) {

        const lower = String(word || "").toLowerCase();

        if (!lower) return false;

        if (AN_WORDS.indexOf(lower) > -1) return true;

        if (A_WORDS.indexOf(lower) > -1) return false;

        return /^[aeiou]/.test(lower);

    }

    /* ======================================================
       Rules
    ====================================================== */

    function ruleRepeatedWords(text, edits) {

        const regex = /\b([A-Za-z']{2,})(\s+)\1\b/gi;

        let match;

        while ((match = regex.exec(text)) !== null) {

            const first = match[1];

            const second = match[1];

            // "the the cat" -> keep the first word, drop " the"
            pushEdit(

                edits,

                match.index + first.length,

                match.index + match[0].length,

                "",

                "The word \"" + second + "\" is repeated.",

                "Duplication",

                "LOCAL_REPEATED_WORD"

            );

        }

    }

    function ruleMisspellings(text, edits) {

        Object.keys(MISSPELLINGS).forEach(bad => {

            const regex = new RegExp("\\b" + escapeRegex(bad) + "\\b", "gi");

            let match;

            while ((match = regex.exec(text)) !== null) {

                const fixed = matchCase(match[0], MISSPELLINGS[bad]);

                pushEdit(

                    edits,

                    match.index,

                    match.index + match[0].length,

                    fixed,

                    "\"" + match[0] + "\" looks like a typo. Did you mean \"" + fixed + "\"?",

                    "Spelling",

                    "LOCAL_MISSPELLING"

                );

            }

        });

    }

    function ruleArticles(text, edits) {

        const regex = /\b(a|an)\s+([A-Za-z][A-Za-z'-]*)/gi;

        let match;

        while ((match = regex.exec(text)) !== null) {

            const article = match[1];

            const word = match[2];

            const shouldBeAn = needsAn(word);

            const isAn = article.toLowerCase() === "an";

            if (shouldBeAn === isAn) continue;

            const fixed = matchCase(article, shouldBeAn ? "an" : "a");

            pushEdit(

                edits,

                match.index,

                match.index + article.length,

                fixed,

                "Use \"" + fixed + "\" before \"" + word + "\".",

                "Articles",

                "LOCAL_ARTICLE"

            );

        }

    }

    function ruleToBe(text, edits) {

        const rules = [

            {

                regex: /\b(he|she|it|this|that)\s+(are|am)\b/gi,

                fix: () => "is",

                message: "Use \"is\" with he, she, it, this or that."

            },

            {

                regex: /\b(he|she|it|this|that)\s+(were)\b/gi,

                fix: () => "was",

                message: "Use \"was\" with he, she, it, this or that."

            },

            {

                regex: /\bi\s+(is|are)\b/gi,

                fix: () => "am",

                message: "Use \"am\" with \"I\"."

            },

            {

                regex: /\b(we|you|they|these|those)\s+(is|am)\b/gi,

                fix: () => "are",

                message: "Use \"are\" with we, you, they, these or those."

            },

            {

                regex: /\b(we|you|they|these|those)\s+(was)\b/gi,

                fix: () => "were",

                message: "Use \"were\" with we, you, they, these or those."

            },

            {

                regex: /\b(he|she|it)\s+(don't)\b/gi,

                fix: () => "doesn't",

                message: "Use \"doesn't\" with he, she or it."

            },

            {

                regex: /\b(i|we|you|they)\s+(doesn't)\b/gi,

                fix: () => "don't",

                message: "Use \"don't\" with I, we, you or they."

            },

            {

                regex: /\b(he|she|it)\s+(have)\b/gi,

                fix: () => "has",

                message: "Use \"has\" with he, she or it."

            },

            {

                regex: /\b(i|we|you|they)\s+(has)\b/gi,

                fix: () => "have",

                message: "Use \"have\" with I, we, you or they."

            },

            {

                regex: /\bi\s+am\s+agree\b/gi,

                fix: () => "I agree",

                whole: true,

                message: "\"I agree\" does not take \"am\"."

            }

        ];

        rules.forEach(rule => {

            let match;

            rule.regex.lastIndex = 0;

            while ((match = rule.regex.exec(text)) !== null) {

                if (rule.whole) {

                    pushEdit(

                        edits,

                        match.index,

                        match.index + match[0].length,

                        rule.fix(),

                        rule.message,

                        "Agreement",

                        "LOCAL_TO_BE"

                    );

                    continue;
                }

                const target = match[2];

                const fixed = matchCase(target, rule.fix());

                const start = match.index + match[0].length - target.length;

                pushEdit(

                    edits,

                    start,

                    start + target.length,

                    fixed,

                    rule.message,

                    "Agreement",

                    "LOCAL_TO_BE"

                );

            }

        });

    }

    function ruleComparatives(text, edits) {

        const moreRegex = new RegExp("\\bmore\\s+(" + COMPARATIVES.join("|") + ")\\b", "gi");

        let match;

        while ((match = moreRegex.exec(text)) !== null) {

            pushEdit(

                edits,

                match.index,

                match.index + 5,

                "",

                "\"" + match[1] + "\" is already comparative, so \"more\" is not needed.",

                "Adjectives",

                "LOCAL_DOUBLE_COMPARATIVE"

            );

        }

        const mostRegex = /\bmost\s+(best|worst)\b/gi;

        while ((match = mostRegex.exec(text)) !== null) {

            pushEdit(

                edits,

                match.index,

                match.index + 5,

                "",

                "\"" + match[1] + "\" is already superlative, so \"most\" is not needed.",

                "Adjectives",

                "LOCAL_DOUBLE_SUPERLATIVE"

            );

        }

    }

    function ruleCapitalization(text, edits) {

        const regex = /(^|[.!?]\s+)([a-z])/g;

        let match;

        while ((match = regex.exec(text)) !== null) {

            const position = match.index + match[1].length;

            pushEdit(

                edits,

                position,

                position + 1,

                match[2].toUpperCase(),

                "This sentence should start with a capital letter.",

                "Capitalization",

                "LOCAL_UPPERCASE_START"

            );

        }

        const iRegex = /(^|[\s(])i(?=[\s,.!?;:'"]|$)/g;

        while ((match = iRegex.exec(text)) !== null) {

            const position = match.index + match[1].length;

            pushEdit(

                edits,

                position,

                position + 1,

                "I",

                "The pronoun \"I\" is always written with a capital letter.",

                "Capitalization",

                "LOCAL_UPPERCASE_I"

            );

        }

    }

    function ruleSpacing(text, edits) {

        const doubleSpace = /\s{2,}/g;

        let match;

        while ((match = doubleSpace.exec(text)) !== null) {

            pushEdit(

                edits,

                match.index,

                match.index + match[0].length,

                " ",

                "Extra space found.",

                "Formatting",

                "LOCAL_SPACING"

            );

        }

        const beforePunctuation = /\s+([,.!?;:])/g;

        while ((match = beforePunctuation.exec(text)) !== null) {

            pushEdit(

                edits,

                match.index,

                match.index + match[0].length,

                match[1],

                "Do not put a space before \"" + match[1] + "\".",

                "Formatting",

                "LOCAL_SPACING"

            );

        }

    }

    function ruleFinalPunctuation(text, edits) {

        const trimmed = text.trimEnd();

        if (!trimmed) return;

        if (/[.!?]$/.test(trimmed)) return;

        pushEdit(

            edits,

            trimmed.length,

            trimmed.length,

            ".",

            "A sentence usually ends with a full stop.",

            "Punctuation",

            "LOCAL_END_PUNCTUATION"

        );

    }

    /* ======================================================
       Apply edits without overlaps
    ====================================================== */

    function resolveEdits(text, edits) {

        const sorted = edits.slice().sort((a, b) => a.start - b.start || b.end - a.end);

        const kept = [];

        let lastEnd = -1;

        sorted.forEach(edit => {

            if (edit.start < lastEnd) return;

            kept.push(edit);

            lastEnd = edit.end;

        });

        let output = "";

        let cursor = 0;

        kept.forEach(edit => {

            output += text.slice(cursor, edit.start) + edit.replacement;

            cursor = edit.end;

        });

        output += text.slice(cursor);

        return { text: output, kept };

    }

    /* ======================================================
       Public API
    ====================================================== */

    /**
     * Check text with the local rules.
     * @param {string} text
     * @returns {{text:string, matches:Array}}
     */

    function check(text) {

        const input = String(text || "");

        const edits = [];

        ruleRepeatedWords(input, edits);

        ruleMisspellings(input, edits);

        ruleArticles(input, edits);

        ruleToBe(input, edits);

        ruleComparatives(input, edits);

        ruleSpacing(input, edits);

        ruleCapitalization(input, edits);

        ruleFinalPunctuation(input, edits);

        const resolved = resolveEdits(input, edits);

        const matches = resolved.kept.map(edit => ({

            offset: edit.start,

            length: edit.end - edit.start,

            message: edit.message,

            shortMessage: edit.category,

            replacements: edit.replacement === ""

                ? []

                : [{ value: edit.replacement }],

            rule: {

                id: edit.ruleId,

                issueType: "grammar",

                category: { id: edit.category, name: edit.category }

            }

        }));

        return { text: resolved.text, matches };

    }

    return { check };

})();

/* ==========================================================
   End of local-grammar.js
========================================================== */
