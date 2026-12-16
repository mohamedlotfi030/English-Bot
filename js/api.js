/* ==========================================================
   English-Bot
   api.js
   Free services used by the app (no API keys needed):
     - LanguageTool   : grammar checking + corrections
     - dictionaryapi.dev : IPA, audio (US/UK), English definitions
     - Wiktionary REST   : extra definitions and example sentences
     - MyMemory / Google : English -> Arabic meaning
   Every call is wrapped with a timeout and returns a plain
   result object, so the UI can always show something useful
   when a service is slow, rate limited or offline.
========================================================== */

"use strict";

const API_ENDPOINTS = Object.freeze({

    grammar: "https://api.languagetool.org/v2/check",

    dictionary: "https://api.dictionaryapi.dev/api/v2/entries/en/",

    wiktionary: "https://en.wiktionary.org/api/rest_v1/page/definition/",

    myMemory: "https://api.mymemory.translated.net/get",

    googleTranslate: "https://translate.googleapis.com/translate_a/single"

});

/* ==========================================================
   Small local cache (dictionary + translations)
========================================================== */

const CACHE_PREFIX = "englishbot_cache_";

const CACHE_TTL = 14 * 24 * 60 * 60 * 1000; // 14 days

function readCache(key) {

    try {

        const raw = localStorage.getItem(CACHE_PREFIX + key);

        if (!raw) return null;

        const box = JSON.parse(raw);

        if (!box || !box.time || Date.now() - box.time > CACHE_TTL) {

            localStorage.removeItem(CACHE_PREFIX + key);

            return null;
        }

        return box.value;

    }

    catch (error) {

        return null;
    }
}

function writeCache(key, value) {

    try {

        localStorage.setItem(

            CACHE_PREFIX + key,

            JSON.stringify({ time: Date.now(), value })

        );

    }

    catch (error) {

        /* storage full or blocked: caching is optional */
    }
}

function clearApiCache() {

    try {

        Object.keys(localStorage)

            .filter(k => k.indexOf(CACHE_PREFIX) === 0)

            .forEach(k => localStorage.removeItem(k));

    }

    catch (error) {

        /* ignore */
    }
}

/* ==========================================================
   Fetch with timeout
========================================================== */

async function requestJson(url, options = {}, timeout = 12000) {

    const controller = new AbortController();

    const timer = setTimeout(() => controller.abort(), timeout);

    try {

        const response = await fetch(url, {

            ...options,

            signal: controller.signal,

            cache: "no-store"

        });

        const status = response.status;

        if (!response.ok) {

            return { ok: false, status, error: "HTTP " + status };

        }

        let data = null;

        try {

            data = await response.json();

        }

        catch (parseError) {

            return { ok: false, status, error: "bad-json" };

        }

        return { ok: true, status, data };

    }

    catch (error) {

        return {

            ok: false,

            status: 0,

            error: error && error.name === "AbortError"

                ? "timeout"

                : "network"

        };

    }

    finally {

        clearTimeout(timer);

    }
}

/* ==========================================================
   Grammar check (LanguageTool)
========================================================== */

/**
 * Check a text with LanguageTool.
 * @param {string} text
 * @returns {Promise<{ok:boolean, matches:Array, reason?:string}>}
 */

async function checkGrammar(text) {

    const clean = String(text || "").trim();

    if (!clean) {

        return { ok: false, matches: [], reason: "empty" };

    }

    const result = await requestJson(

        API_ENDPOINTS.grammar,

        {

            method: "POST",

            headers: {

                "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8",

                "Accept": "application/json"

            },

            body: new URLSearchParams({

                text: clean,

                language: "en-US",

                enabledOnly: "false"

            }).toString()

        },

        15000

    );

    if (!result.ok) {

        return {

            ok: false,

            matches: [],

            reason: result.status === 429 ? "rate" : result.error

        };
    }

    const matches = Array.isArray(result.data && result.data.matches)

        ? result.data.matches

        : [];

    return { ok: true, matches };

}

/* ==========================================================
   Dictionary (dictionaryapi.dev)
========================================================== */

function pickAudio(entry) {

    const audios = { us: "", uk: "" };

    const list = Array.isArray(entry.phonetics) ? entry.phonetics : [];

    for (const item of list) {

        const audio = String(item.audio || "");

        if (!audio) continue;

        const lower = audio.toLowerCase();

        if (!audios.uk && (lower.indexOf("-uk") > -1 || lower.indexOf("_uk") > -1)) {

            audios.uk = audio;
        }

        else if (!audios.us && (lower.indexOf("-us") > -1 || lower.indexOf("_us") > -1)) {

            audios.us = audio;
        }

    }

    if (!audios.us) {

        const any = list.find(item => item.audio);

        if (any) audios.us = any.audio;
    }

    if (!audios.uk) {

        audios.uk = audios.us;
    }

    return audios;
}

function normalizeDictionary(data, word) {

    if (!Array.isArray(data) || !data.length) return null;

    const entry = data[0];

    const definitions = [];

    const synonyms = [];

    (entry.meanings || []).forEach(meaning => {

        (meaning.definitions || []).slice(0, 3).forEach(definition => {

            definitions.push({

                pos: meaning.partOfSpeech || "",

                text: definition.definition || "",

                example: definition.example || ""

            });

        });

        (meaning.synonyms || []).slice(0, 4).forEach(s => {

            if (synonyms.indexOf(s) === -1) synonyms.push(s);
        });

    });

    const phonetic = entry.phonetic ||

        (entry.phonetics || []).map(p => p.text).find(Boolean) || "";

    return {

        word: entry.word || word,

        phonetic,

        audio: pickAudio(entry),

        definitions: definitions.filter(d => d.text),

        synonyms: synonyms.slice(0, 8),

        source: "dictionaryapi.dev"

    };

}

/**
 * Look a word up.
 * @param {string} word
 * @returns {Promise<{ok:boolean, entry?:Object, reason?:string}>}
 */

async function lookupWord(word) {

    const clean = String(word || "").trim().toLowerCase();

    if (!clean) return { ok: false, reason: "empty" };

    const cached = readCache("dict_" + clean);

    if (cached) return { ok: true, entry: cached, cached: true };

    let result = await requestJson(

        API_ENDPOINTS.dictionary + encodeURIComponent(clean),

        {},

        12000

    );

    if (!result.ok && result.status !== 404) {

        // the free dictionary hiccups now and then: one quick retry
        await new Promise(resolve => setTimeout(resolve, 700));

        result = await requestJson(

            API_ENDPOINTS.dictionary + encodeURIComponent(clean),

            {},

            12000

        );

    }

    if (!result.ok) {

        if (result.status === 404) {

            return { ok: false, reason: "notfound" };

        }

        return { ok: false, reason: result.error || "error" };

    }

    const entry = normalizeDictionary(result.data, clean);

    if (!entry) return { ok: false, reason: "notfound" };

    writeCache("dict_" + clean, entry);

    return { ok: true, entry };

}

/* ==========================================================
   Wiktionary (extra definitions + example sentences)
========================================================== */

function stripHtml(value) {

    return String(value || "")

        .replace(/<[^>]*>/g, "")

        .replace(/&quot;/g, '"')

        .replace(/&amp;/g, "&")

        .replace(/&#39;/g, "'")

        .replace(/&lt;/g, "<")

        .replace(/&gt;/g, ">")

        .replace(/\s+/g, " ")

        .trim();

}

function exampleFromWiktionary(definitions, word) {

    const target = word.toLowerCase();

    for (const definition of definitions) {

        const examples = definition.parsedExamples || definition.examples || [];

        for (const raw of examples) {

            const text = stripHtml(

                typeof raw === "string" ? raw : raw && raw.example

            );

            if (!text) continue;

            // only real sentences: capitalised, ends with punctuation,
            // at least four words, and the word itself appears in it
            if (text.length < 15 || text.length > 140) continue;

            if (!/^["'(]?[A-Z]/.test(text)) continue;

            if (!/[.!?]["')]?$/.test(text)) continue;

            if (text.split(/\s+/).length < 4) continue;

            if (new RegExp("\\b" + target.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\b", "i").test(text)) {

                return text;
            }

        }

    }

    return "";

}

/**
 * Fetch Wiktionary data for a word.
 * @param {string} word
 * @param {string} [forExample] when set, only the example sentence is wanted
 * @returns {Promise<{ok:boolean, example?:string, definitions?:Array}>}
 */

const POS_WORDS = {

    n: "noun",

    v: "verb",

    adj: "adjective",

    adv: "adverb",

    pron: "pronoun",

    prep: "preposition",

    det: "determiner",

    conj: "conjunction",

    num: "number",

    modal: "modal",

    excl: "interjection"

};

async function lookupWiktionary(word, forExample, pos) {

    const clean = String(word || "").trim().toLowerCase();

    if (!clean) return { ok: false };

    const cacheKey = "wik_" + clean + "_" + (pos || "any");

    let cached = readCache(cacheKey);

    if (!cached) {

        const result = await requestJson(

            API_ENDPOINTS.wiktionary + encodeURIComponent(clean),

            {},

            12000

        );

        if (!result.ok) return { ok: false };

        const sections = (result.data && result.data.en) || [];

        const wanted = POS_WORDS[pos] || "";

        let definitions = sections

            .map(section => ({

                pos: section.partOfSpeech || "",

                definitions: section.definitions || []

            }))

            .filter(section => section.definitions.length)

            .sort((a, b) => {

                // put the part of speech the word list gives us first
                const score = section => (wanted && section.pos.toLowerCase() === wanted) ? 0 : 1;

                return score(a) - score(b);

            });

        if (wanted && definitions.some(section => section.pos.toLowerCase() === wanted)) {

            // drop the rare senses that belong to another part of speech
            definitions = definitions.filter(section => section.pos.toLowerCase() === wanted);
        }

        if (!definitions.length) return { ok: false };

        const flat = definitions.flatMap(section => section.definitions);

        cached = {

            example: exampleFromWiktionary(flat, clean),

            definitions: definitions

                .map(section => ({

                    pos: section.pos.toLowerCase(),

                    text: stripHtml(section.definitions[0] && section.definitions[0].definition),

                    example: exampleFromWiktionary(section.definitions, clean)

                }))

                .filter(item => item.text && item.text.length > 3)

                .slice(0, 3)

        };

        writeCache(cacheKey, cached);

    }

    if (forExample) return { ok: !!cached.example, example: cached.example };

    return { ok: true, example: cached.example, definitions: cached.definitions };

}

/* ==========================================================
   Arabic meaning
========================================================== */

function looksArabic(text) {

    return /[\u0600-\u06FF]/.test(String(text || ""));

}

function cleanArabic(text) {

    let value = String(text || "").trim();

    // some providers return "word, word, word": keep it short
    if (value.indexOf(",") > -1) {

        const parts = value.split(",").map(part => part.trim()).filter(Boolean);

        if (parts.length > 2) value = parts.slice(0, 2).join("، ");

    }

    value = value.replace(/\s*\/\s*[A-Za-z][A-Za-z\s]*$/, ""); // "تفاحة/apple"
    value = value.replace(/^["'“”]+|["'“”]+$/g, "");
    value = value.replace(/\s+/g, " ").trim();

    return value;

}

async function translateWithMyMemory(word) {

    const url = API_ENDPOINTS.myMemory +

        "?q=" + encodeURIComponent(word) +

        "&langpair=en%7Car";

    const result = await requestJson(url, {}, 8000);

    if (!result.ok) return "";

    const data = result.data || {};

    const status = Number(data.responseStatus || 200);

    if (status !== 200) return "";

    const text = cleanArabic(data.responseData && data.responseData.translatedText);

    if (!looksArabic(text) || /MYMEMORY WARNING|QUERY LENGTH LIMIT/i.test(text)) return "";

    return text;

}

async function translateWithGoogle(word) {

    const url = API_ENDPOINTS.googleTranslate +

        "?client=gtx&sl=en&tl=ar&dt=t&q=" + encodeURIComponent(word);

    const result = await requestJson(url, {}, 8000);

    if (!result.ok) return "";

    const rows = (result.data && result.data[0]) || [];

    const text = cleanArabic(rows.map(row => (row && row[0]) || "").join(" "));

    if (!looksArabic(text)) return "";

    return text;

}

/**
 * English word -> Arabic meaning.
 * Tries MyMemory first, then Google's public endpoint.
 * @param {string} word
 * @returns {Promise<{ok:boolean, text?:string, provider?:string}>}
 */

async function translateToArabic(word) {

    const clean = String(word || "").trim().toLowerCase();

    if (!clean) return { ok: false };

    const cacheKey = "ar_" + clean;

    const cached = readCache(cacheKey);

    if (cached) return { ok: true, text: cached.text, provider: cached.provider, cached: true };

    // Google's public endpoint returns one clean meaning, which suits a
    // word card better than MyMemory's comma separated list of synonyms.
    let text = await translateWithGoogle(clean);

    let provider = "Google Translate";

    if (!text) {

        text = await translateWithMyMemory(clean);

        provider = "MyMemory";
    }

    if (!text) return { ok: false };

    writeCache(cacheKey, { text, provider });

    return { ok: true, text, provider };

}

/* ==========================================================
   Combined word detail (what the UI needs)
========================================================== */

/**
 * Get everything the word card shows.
 * @param {string} word
 * @returns {Promise<Object>}
 */

async function getWordDetails(word, pos) {

    const clean = String(word || "").trim();

    const [dictionary, arabic] = await Promise.all([

        lookupWord(clean),

        translateToArabic(clean)

    ]);

    const detail = {

        word: (dictionary.ok && dictionary.entry.word) || clean,

        phonetic: "",

        audio: { us: "", uk: "" },

        definitions: [],

        synonyms: [],

        example: "",

        arabic: arabic.ok ? arabic.text : "",

        arabicProvider: arabic.ok ? arabic.provider : "",

        dictionaryOk: dictionary.ok,

        dictionaryReason: dictionary.ok ? "" : dictionary.reason

    };

    if (dictionary.ok) {

        const entry = dictionary.entry;

        detail.phonetic = entry.phonetic;

        detail.audio = entry.audio;

        detail.definitions = entry.definitions;

        detail.synonyms = entry.synonyms;

        detail.example = (entry.definitions.find(d => d.example) || {}).example || "";

    }

    if (!detail.example) {

        const wiki = await lookupWiktionary(clean, true, pos);

        if (wiki.ok) detail.example = wiki.example;

    }

    if (!detail.definitions.length) {

        const wiki = await lookupWiktionary(clean, false, pos);

        if (wiki.ok && wiki.definitions && wiki.definitions.length) {

            detail.definitions = wiki.definitions;

            detail.dictionaryOk = true;

            detail.dictionaryReason = "";

            if (!detail.example && wiki.example) detail.example = wiki.example;

        }

    }

    return detail;

}

/* ==========================================================
   End of api.js
========================================================== */
