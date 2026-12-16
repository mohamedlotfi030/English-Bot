/* ==========================================================
   English-Bot
   api.js
   Free services used by the app (no API keys needed):
     - LanguageTool   : grammar checking + corrections
     - opendictionary.dev : IPA, recorded audio (US/UK), definitions
     - Wiktionary REST   : extra definitions and example sentences
     - MyMemory / Google : English -> Arabic meaning
   Every call is wrapped with a timeout and returns a plain
   result object, so the UI can always show something useful
   when a service is slow, rate limited or offline.
========================================================== */

"use strict";

const API_ENDPOINTS = Object.freeze({

    grammar: "https://api.languagetool.org/v2/check",

    dictionary: "https://api.opendictionary.dev/api/v3/entries/en/",

    dictionaryV2: "https://api.opendictionary.dev/api/v2/entries/en/",

    wiktionarySource: "https://en.wiktionary.org/w/api.php",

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
   Dictionary  (Open Dictionary API + Wiktionary)

   Why this is not dictionaryapi.dev any more:
   dictionaryapi.dev now answers browsers with a Cloudflare
   challenge, so IPA came back empty and the audio buttons fell
   back to the device voice. Its media URLs are also dead (404).

   The order of sources, all free, keyless and CORS-open:
     1. api.opendictionary.dev v3  - IPA by accent, recorded audio
        from Wikimedia Commons, definitions, examples, synonyms.
        Verified from a real browser: Access-Control-Allow-Origin: *
     2. api.opendictionary.dev v2  - same data, dictionaryapi.dev
        shape, in case the v3 route ever changes
     3. en.wiktionary.org          - IPA + audio file names from the
        page source, plus the REST definition endpoint. Slow and
        big, so it is only used when both routes above fail.
========================================================== */

/** Turn one pronunciation/audio item into "us", "uk" or "". */
function accentOfItem(item) {

    const accents = (item && item.accents || []).map(value => String(value).toUpperCase());

    const tags = (item && item.tags || []).map(value => String(value).toUpperCase());

    if (accents.indexOf("US") > -1 || tags.indexOf("GENERAL-AMERICAN") > -1) return "us";

    if (accents.indexOf("UK") > -1 ||

        tags.indexOf("RECEIVED-PRONUNCIATION") > -1 ||

        tags.indexOf("BRITISH") > -1) return "uk";

    return "";
}

/** Keep only the readable form of an IPA string. */
function cleanIpa(value) {

    let text = String(value || "").trim();

    if (!text) return "";

    text = text.replace(/\s+/g, " ");

    // "/.../" is phonemic and is what a learner wants; "[...]" is
    // phonetic detail. Anything else (dashes, notes) is dropped.
    if (text.charAt(0) === "/" && text.charAt(text.length - 1) === "/") return text;

    if (text.charAt(0) === "[" && text.charAt(text.length - 1) === "]") return text;

    if (text.indexOf("/") > -1) {

        const match = text.match(/\/[^/]+\//);

        if (match) return match[0];
    }

    return "";
}

/**
 * Pick the IPA for each accent from an Open Dictionary v3 entry.
 * @param {Object} entry
 */
function pickIpa(entry) {

    const list = Array.isArray(entry.pronunciations) ? entry.pronunciations : [];

    const result = { us: "", uk: "", any: "" };

    for (const item of list) {

        const ipa = cleanIpa(item.ipa);

        if (!ipa) continue;

        const accent = accentOfItem(item);

        if (accent === "us" && !result.us) result.us = ipa;

        else if (accent === "uk" && !result.uk) result.uk = ipa;

        if (!result.any && ipa.charAt(0) === "/") result.any = ipa;
    }

    if (!result.any) {

        const slashed = list.map(item => cleanIpa(item.ipa)).find(value => value.charAt(0) === "/");

        result.any = slashed || "";

        if (!result.any) {

            const bracketed = list.map(item => cleanIpa(item.ipa)).find(Boolean);

            result.any = bracketed || "";
        }
    }

    if (!result.us) result.us = result.any;

    if (!result.uk) result.uk = result.any;

    return result;
}

/** Pick one recorded clip per accent from an Open Dictionary v3 entry. */
function pickAudioV3(entry) {

    const list = Array.isArray(entry.audio) ? entry.audio : [];

    const audio = { us: "", uk: "" };

    const credit = { us: "", uk: "" };

    for (const item of list) {

        const url = String(item.mp3Url || item.oggUrl || "");

        if (!url) continue;

        const accent = accentOfItem(item) ||

            (/en[-_]us/i.test(String(item.file || "")) ? "us" :

                /en[-_]uk/i.test(String(item.file || "")) ? "uk" : "");

        if (!accent || audio[accent]) continue;

        audio[accent] = url;

        credit[accent] = String(item.author || "");

    }

    return { audio, credit };
}

/** Open Dictionary v3 -> the shape the word card uses. */
function normalizeEntryV3(data, word) {

    const entries = Array.isArray(data && data.entries) ? data.entries : [];

    if (!entries.length) return null;

    const definitions = [];

    const synonyms = [];

    for (const entry of entries) {

        const groups = Array.isArray(entry.partsOfSpeech) ? entry.partsOfSpeech : [];

        for (const group of groups) {

            const senses = Array.isArray(group.senses) ? group.senses : [];

            for (const sense of senses) {

                const text = String(sense.definition || "").trim();

                if (!text) continue;

                const examples = Array.isArray(sense.examples) ? sense.examples : [];

                const first = examples.find(item => item && item.text && item.type !== "quotation");

                definitions.push({

                    pos: group.partOfSpeech || "",

                    text,

                    example: first ? String(first.text).trim() : ""

                });

                if (definitions.length >= 4) break;
            }

            const relations = group.relations || {};

            (relations.synonyms || []).forEach(item => {

                const value = typeof item === "string" ? item : item && item.word;

                if (value && synonyms.indexOf(value) === -1 && synonyms.length < 8) synonyms.push(value);
            });

            if (definitions.length >= 4) break;
        }

        if (definitions.length >= 4) break;
    }

    const ipa = pickIpa(entries[0]);

    const recorded = pickAudioV3(entries[0]);

    return {

        word: data.word || word,

        phonetic: ipa.us || ipa.any,

        phoneticUS: ipa.us,

        phoneticUK: ipa.uk,

        audio: recorded.audio,

        audioCredit: recorded.credit,

        definitions,

        synonyms,

        source: "Open Dictionary API",

        audioSource: "Wikimedia Commons"

    };

}

/** dictionaryapi.dev shape (Open Dictionary v2) -> the word card shape. */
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

    const ipa = { us: "", uk: "", any: cleanIpa(entry.phonetic) };

    const audio = { us: "", uk: "" };

    const list = Array.isArray(entry.phonetics) ? entry.phonetics : [];

    for (const item of list) {

        const text = cleanIpa(item.text);

        const url = String(item.audio || "");

        if (text && !ipa.any) ipa.any = text;

        if (!url) continue;

        const accent = /en[-_]us/i.test(url) || /-us\./i.test(url) ? "us"

            : /en[-_]uk/i.test(url) || /-uk\./i.test(url) ? "uk" : "";

        if (accent && !audio[accent]) audio[accent] = url;

        if (accent && text && !ipa[accent]) ipa[accent] = text;
    }

    if (!ipa.us) ipa.us = ipa.any;

    if (!ipa.uk) ipa.uk = ipa.any;

    return {

        word: entry.word || word,

        phonetic: ipa.us || ipa.any,

        phoneticUS: ipa.us,

        phoneticUK: ipa.uk,

        audio,

        audioCredit: { us: "", uk: "" },

        definitions: definitions.filter(d => d.text).slice(0, 4),

        synonyms: synonyms.slice(0, 8),

        source: "Open Dictionary API",

        audioSource: "Wikimedia Commons"

    };

}

/**
 * Last resort: IPA and recorded audio straight from the Wiktionary
 * page source. Only used when both Open Dictionary routes fail.
 * @param {string} word
 */
async function lookupWiktionaryPronunciation(word) {

    const clean = String(word || "").trim().toLowerCase();

    if (!clean) return { ok: false };

    const cacheKey = "wkpron_" + clean;

    const cached = readCache(cacheKey);

    if (cached) return { ok: true, ipa: cached.ipa, audio: cached.audio, credit: cached.credit };

    const url = API_ENDPOINTS.wiktionarySource +

        "?action=query&prop=revisions&rvprop=content&rvslots=main&format=json&formatversion=2" +

        "&redirects=1&origin=*&titles=" + encodeURIComponent(clean);

    const result = await requestJson(url, {}, 12000);

    if (!result.ok) return { ok: false, reason: result.error };

    const pages = (result.data && result.data.query && result.data.query.pages) || [];

    const revision = pages[0] && pages[0].revisions && pages[0].revisions[0];

    const text = revision && revision.slots && revision.slots.main && revision.slots.main.content;

    if (!text) return { ok: false, reason: "notfound" };

    // Only the English section matters: it is the first ==English== block.
    const englishStart = text.indexOf("==English==");

    const body = englishStart > -1 ? text.slice(englishStart, englishStart + 40000) : text;

    const ipaList = [];

    const ipaPattern = /\{\{IPA\|en\|([^}|]+)/g;

    let match = ipaPattern.exec(body);

    while (match) {

        const value = cleanIpa(match[1]);

        if (value) ipaList.push(value);

        match = ipaPattern.exec(body);
    }

    const audio = { us: "", uk: "" };

    const audioPattern = /\{\{(?:audio|audio-IPA)\|en\|([^}|]+)/g;

    match = audioPattern.exec(body);

    while (match) {

        const file = String(match[1]).trim();

        const lower = file.toLowerCase();

        const accent = /^en[-_]us[-_.]/i.test(file) ? "us" : /^en[-_]uk[-_.]/i.test(file) ? "uk" : "";

        if (!accent || audio[accent]) { match = audioPattern.exec(body); continue; }

        audio[accent] = "https://commons.wikimedia.org/wiki/Special:FilePath/" + encodeURIComponent(file.replace(/ /g, "_"));

        match = audioPattern.exec(body);
    }

    const value = {

        ipa: ipaList[0] || "",

        ipaAll: ipaList.slice(0, 6),

        audio,

        credit: { us: "", uk: "" }

    };

    if (!value.ipa && !audio.us && !audio.uk) return { ok: false, reason: "notfound" };

    writeCache(cacheKey, value);

    return { ok: true, ipa: value.ipa, ipaAll: value.ipaAll, audio, credit: value.credit };

}

/**
 * Look a word up: IPA, recorded audio, definitions and examples.
 * @param {string} word
 * @returns {Promise<{ok:boolean, entry?:Object, reason?:string}>}
 */

async function lookupWord(word) {

    const clean = String(word || "").trim().toLowerCase();

    if (!clean) return { ok: false, reason: "empty" };

    const cached = readCache("dict2_" + clean);

    if (cached) return { ok: true, entry: cached, cached: true };

    const encoded = encodeURIComponent(clean);

    let result = await requestJson(API_ENDPOINTS.dictionary + encoded, {}, 12000);

    if (!result.ok && result.status !== 404) {

        // one quick retry: a free service hiccups now and then
        await new Promise(resolve => setTimeout(resolve, 600));

        result = await requestJson(API_ENDPOINTS.dictionary + encoded, {}, 12000);
    }

    if (result.ok) {

        const entry = normalizeEntryV3(result.data, clean);

        if (entry && (entry.definitions.length || entry.phonetic || entry.audio.us || entry.audio.uk)) {

            writeCache("dict2_" + clean, entry);

            return { ok: true, entry };
        }
    }

    // Route 2: the v2 shape, in case the v3 route changes.
    let fallback = await requestJson(API_ENDPOINTS.dictionaryV2 + encoded, {}, 10000);

    if (fallback.ok) {

        const entry = normalizeDictionary(fallback.data, clean);

        if (entry && entry.definitions.length) {

            writeCache("dict2_" + clean, entry);

            return { ok: true, entry };
        }
    }

    if (result.status === 404 || fallback.status === 404) {

        return { ok: false, reason: "notfound" };
    }

    // Route 3: Wiktionary itself, so a dictionary outage never
    // leaves the word card empty while the network is up.
    const wiktionary = await lookupWiktionaryPronunciation(clean);

    if (wiktionary.ok) {

        const entry = {

            word: clean,

            phonetic: wiktionary.ipa || "",

            phoneticUS: wiktionary.ipa || "",

            phoneticUK: wiktionary.ipa || "",

            audio: wiktionary.audio,

            audioCredit: wiktionary.credit,

            definitions: [],

            synonyms: [],

            source: "Wiktionary",

            audioSource: "Wikimedia Commons"

        };

        writeCache("dict2_" + clean, entry);

        return { ok: true, entry };
    }

    return { ok: false, reason: result.error || fallback.error || "network" };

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

        phoneticUS: "",

        phoneticUK: "",

        audio: { us: "", uk: "" },

        audioCredit: { us: "", uk: "" },

        dictionarySource: "",

        audioSource: "",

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

        detail.phoneticUS = entry.phoneticUS || entry.phonetic;

        detail.phoneticUK = entry.phoneticUK || entry.phonetic;

        detail.audio = entry.audio || detail.audio;

        detail.audioCredit = entry.audioCredit || detail.audioCredit;

        detail.dictionarySource = entry.source || "";

        detail.audioSource = entry.audioSource || "";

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
