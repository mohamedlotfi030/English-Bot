/* ==========================================================
   English-Bot
   dictionary.js
   One word card, used by three places:
     - Dictionary tab  (search a word)
     - Vocabulary tab  (tap a word in the CEFR list)
     - Favorites tab   (tap a saved word)

   The card shows:
     - the word with its CEFR level and part of speech
     - its IPA, and pronunciation buttons for American and British
     - the Arabic meaning
     - an explanation in English
     - an example sentence

   Pronunciation: the IPA and the recorded clips come from the Open
   Dictionary API (Wiktionary data, audio from Wikimedia Commons).
   Each button says which way it will speak: a recorded clip, or the
   device voice. The device voice is a labelled fallback, never a
   silent one.
========================================================== */

"use strict";

const WordView = (() => {

    function escapeHtml(value) {

        return String(value === null || value === undefined ? "" : value)

            .replace(/&/g, "&amp;")

            .replace(/</g, "&lt;")

            .replace(/>/g, "&gt;")

            .replace(/"/g, "&quot;")

            .replace(/'/g, "&#039;");

    }

    function t(key, vars) {

        return I18N.t(key, vars);
    }

    let posIndex = null;

    function posOf(word) {

        if (!posIndex) {

            posIndex = {};

            const levels = (window.VOCAB_DATA && window.VOCAB_DATA.levels) || {};

            Object.keys(levels).forEach(level => {

                levels[level].forEach(item => {

                    if (!posIndex[item[0]]) posIndex[item[0]] = item[1];

                });

            });
        }

        return posIndex[String(word || "").toLowerCase()] || "";

    }

    function coreWord(word) {

        const table = window.CORE_WORDS || {};

        const item = table[String(word || "").toLowerCase()];

        if (!item) return null;

        return Array.isArray(item)

            ? { arabic: item[0], example: item[1] }

            : { arabic: item.ar, example: item.ex };

    }

    function levelBadge(level) {

        if (!level) return "";

        return '<span class="level-badge level-' + level.toLowerCase() + '">' +

            escapeHtml(level) + '</span>';

    }

    function skeleton(word, level, origin) {

        const fromDictionary = origin === "dictionary";

        return `

            <div class="word-head">

                <div>

                    <h2 class="word-title">${escapeHtml(word)}</h2>

                    <div class="word-meta">

                        ${levelBadge(level)}

                        <span class="ipa" id="wordIpa"></span>

                    </div>

                    <div class="card-origin" id="wordOrigin">

                        <i class="fa-solid ${fromDictionary ? "fa-book" : "fa-list-check"}" aria-hidden="true"></i>

                        <span>${escapeHtml(t(fromDictionary ? "dict.from_dictionary" : "dict.from_list"))}</span>

                    </div>

                </div>

                <button class="fav-btn" data-fav="${escapeHtml(word)}" aria-label="${escapeHtml(t("dict.save_word"))}">

                    <i class="fa-regular fa-heart"></i>

                </button>

            </div>

            <div class="pron-row">

                <button class="audio-btn" data-pron="us">

                    <i class="fa-solid fa-volume-high"></i> <span>${escapeHtml(t("dict.us"))}</span>

                </button>

                <button class="audio-btn" data-pron="uk">

                    <i class="fa-solid fa-volume-high"></i> <span>${escapeHtml(t("dict.uk"))}</span>

                </button>

            </div>

            <p class="pron-note" id="wordPronNote"></p>

            <div class="word-section arabic-block">

                <div class="block-label">${escapeHtml(t("dict.meaning_ar"))}</div>

                <p class="arabic" id="wordArabic" dir="rtl" lang="ar">

                    <span class="spinner"></span>

                </p>

                <span class="word-source" id="wordArabicSource"></span>

            </div>

            <div class="word-section">

                <div class="block-label">${escapeHtml(t("dict.synonym"))} · ${escapeHtml(t("dict.antonym"))}</div>

                <div class="word-pairs" id="wordPairs">

                    <div class="word-pair">

                        <span class="word-pair-label">${escapeHtml(t("dict.synonym"))}</span>

                        <span class="spinner"></span>

                    </div>

                    <div class="word-pair">

                        <span class="word-pair-label">${escapeHtml(t("dict.antonym"))}</span>

                        <span class="spinner"></span>

                    </div>

                </div>

            </div>

            <div class="word-section">

                <div class="block-label">${escapeHtml(t("dict.explanation"))}</div>

                <div id="wordDefinitions">

                    <span class="spinner"></span>

                </div>

            </div>

            <div class="word-section">

                <div class="block-label">${escapeHtml(t("dict.example"))}</div>

                <p class="example-text" id="wordExample">

                    <span class="spinner"></span>

                </p>

            </div>

            <div class="word-section">

                <div class="block-label">${escapeHtml(t("dict.video.title"))}</div>

                <div class="video-block">

                    <div class="video-head">

                        <p class="video-title">${escapeHtml(t("dict.video.title"))}</p>

                        <a class="link-btn video-open" id="wordVideoOpen"

                           href="https://youglish.com/pronounce/${encodeURIComponent(String(word || "").toLowerCase())}/english/us"

                           target="_blank" rel="noopener noreferrer">

                            <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>

                            ${escapeHtml(t("dict.video.open"))}

                        </a>

                    </div>

                    <p class="video-caption" id="wordVideoCaption" dir="ltr"></p>

                    <div class="video-holder" id="wordVideoHolder">

                        <button class="btn btn-secondary" id="wordVideoLoad" type="button">

                            <i class="fa-solid fa-play" aria-hidden="true"></i> ${escapeHtml(t("dict.video.load"))}

                        </button>

                    </div>

                    <div class="video-controls hidden" id="wordVideoControls">

                        <button class="btn btn-primary" id="wordVideoPlay" type="button">

                            <i class="fa-solid fa-play" aria-hidden="true"></i> <span>${escapeHtml(t("dict.video.play"))}</span>

                        </button>

                        <button class="btn btn-secondary" id="wordVideoNext" type="button">

                            <i class="fa-solid fa-forward-step" aria-hidden="true"></i> ${escapeHtml(t("dict.video.next"))}

                        </button>

                    </div>

                    <p class="video-note">${escapeHtml(t("dict.video.note"))}</p>

                    <p class="video-fallback hidden" id="wordVideoFallback">${escapeHtml(t("dict.video.blocked"))}</p>

                </div>

            </div>

        `;

    }

    /* ======================================================
       Parts
    ====================================================== */

    function renderArabic(container, arabic, provider) {

        const box = container.querySelector("#wordArabic");

        if (!box) return;

        if (arabic) {

            box.innerHTML = escapeHtml(arabic);

            const label = container.querySelector("#wordArabicSource");

            if (label && provider) {

                label.textContent = "via " + provider;

            }

        }

        else {

            box.innerHTML = '<span class="soft-error">' + escapeHtml(t("dict.no_ar")) + '</span>' +

                ' <button class="link-btn" data-retry-arabic="1">' + escapeHtml(t("dict.retry_ar")) + '</button>';

        }

    }

    function renderDefinitions(container, definitions, reason) {

        const box = container.querySelector("#wordDefinitions");

        if (!box) return;

        if (!definitions || !definitions.length) {

            box.innerHTML = '<p class="soft-error">' +

                escapeHtml(reason === "network" ? t("dict.unreachable") : t("dict.no_def")) +

                '</p><button class="link-btn" data-retry-definition="1">' + escapeHtml(t("dict.retry_def")) + '</button>';

            return;

        }

        box.innerHTML = '<ol class="definition-list">' +

            definitions.slice(0, 3).map(item =>

                '<li>' +

                (item.pos ? '<span class="pos-badge">' + escapeHtml(item.pos) + '</span> ' : "") +

                escapeHtml(item.text) +

                '</li>'

            ).join("") +

            '</ol>';

    }

    function renderExample(container, example, source) {

        const box = container.querySelector("#wordExample");

        if (!box) return;

        if (example) {

            box.innerHTML = "\u201C" + escapeHtml(example) + "\u201D" +

                (source ? '<span class="word-source">' + escapeHtml(source) + '</span>' : "");

        }

        else {

            box.innerHTML = '<span class="soft-error">' + escapeHtml(t("dict.no_example")) + '</span>';

        }

    }

    /**
     * Show the IPA. When American and British differ, both are shown
     * and labelled, which is what a learner actually needs.
     */
    function renderPhonetic(container, state) {

        const box = container.querySelector("#wordIpa");

        if (!box) return;

        const us = state.phoneticUS || "";

        const uk = state.phoneticUK || "";

        const any = state.phonetic || us || uk;

        if (!any) {

            box.innerHTML = '<span class="ipa-missing">' + escapeHtml(t("dict.ipa_missing")) + '</span>';

            return;
        }

        if (us && uk && us !== uk) {

            box.innerHTML = '<span class="ipa-pair"><b>' + escapeHtml(t("common.us")) + '</b> ' + escapeHtml(us) +

                '</span><span class="ipa-pair"><b>' + escapeHtml(t("common.uk")) + '</b> ' + escapeHtml(uk) + '</span>';

            return;
        }

        box.textContent = any;

    }

    /**
     * Tell the learner how each button will speak, before they press it.
     * This is the label that makes the device voice a deliberate choice.
     */
    function renderPronNote(container, state) {

        const note = container.querySelector("#wordPronNote");

        if (!note) return;

        const audio = (state.detail && state.detail.audio) || {};

        const hasUs = !!audio.us;

        const hasUk = !!audio.uk;

        const offline = typeof navigator !== "undefined" && navigator.onLine === false;

        container.querySelectorAll("[data-pron]").forEach(button => {

            const accent = button.dataset.pron;

            const recorded = accent === "us" ? hasUs : hasUk;

            const tag = button.querySelector(".pron-tag");

            if (tag) tag.remove();

            button.classList.toggle("is-device", !recorded);

            button.title = recorded ? t("dict.audio_recorded") : t("dict.audio_device");

            const label = document.createElement("span");

            label.className = "pron-tag";

            label.textContent = recorded ? t("dict.audio_recorded") : t("dict.audio_device");

            button.appendChild(label);

        });

        if (offline) {

            note.textContent = t("dict.audio_offline_note");

            note.dataset.mode = "device";

            return;
        }

        if (hasUs && hasUk) {

            note.textContent = t("dict.audio_recorded_note");

            note.dataset.mode = "recorded";

            return;
        }

        if (hasUs || hasUk) {

            note.textContent = (hasUs ? t("dict.us") : t("dict.uk")) + ": " + t("dict.audio_recorded") +

                " · " + (hasUs ? t("dict.uk") : t("dict.us")) + ": " + t("dict.audio_device_note");

            note.dataset.mode = "mixed";

            return;
        }

        note.textContent = t("dict.audio_device_note");

        note.dataset.mode = "device";

    }

    /* The word grid on the Vocabulary tab shows a small heart on saved
       words: keep it in step when the heart is used inside a card. */

    function syncTileHeart(word) {

        if (typeof isFavorite !== "function") return;

        const saved = isFavorite(word);

        document.querySelectorAll("#vocabGrid .word-tile").forEach(tile => {

            if (tile.dataset.word !== word) return;

            const meta = tile.querySelector(".word-tile-meta");

            if (!meta) return;

            const heart = meta.querySelector(".word-tile-fav");

            if (saved && !heart) {

                const icon = document.createElement("i");

                icon.className = "fa-solid fa-heart word-tile-fav";

                meta.appendChild(icon);

            }

            else if (!saved && heart) {

                heart.remove();

            }

        });

    }

    function syncFavorite(container, word) {

        const button = container.querySelector("[data-fav]");

        if (!button) return;

        const saved = typeof isFavorite === "function" && isFavorite(word);

        button.classList.toggle("active", !!saved);

        button.innerHTML = saved

            ? '<i class="fa-solid fa-heart"></i>'

            : '<i class="fa-regular fa-heart"></i>';

    }

    function bindControls(container, state) {

        container.querySelectorAll("[data-pron]").forEach(button => {

            button.addEventListener("click", () => {

                const accent = button.dataset.pron;

                const audio = state.detail && state.detail.audio ? state.detail.audio[accent] : "";

                if (audio) {

                    Speech.playOrSay(audio, state.word, accent, button, {

                        onFallback() {

                            showToast(t("dict.audio_failed"), "warning");

                            renderPronNote(container, state);

                        }

                    });

                    return;
                }

                // No recording for this accent: say so, then use the
                // device voice. A labelled fallback, not a silent one.
                showToast(t("dict.audio_device_note"), "info");

                Speech.say(state.word, accent, button);

            });

        });

        const favButton = container.querySelector("[data-fav]");

        if (favButton) {

            favButton.addEventListener("click", () => {

                const word = favButton.dataset.fav;

                if (typeof toggleFavorite === "function") toggleFavorite(word);

                const saved = typeof isFavorite === "function" && isFavorite(word);

                showToast(saved

                    ? t("common.fav_added", { word })

                    : t("common.fav_removed", { word }));

                syncFavorite(container, word);

                syncTileHeart(word);

            });

        }

        container.addEventListener("click", event => {

            const retryArabic = event.target.closest("[data-retry-arabic]");

            if (retryArabic) {

                event.preventDefault();

                loadArabic(container, state);

                return;

            }

            const retryDefinition = event.target.closest("[data-retry-definition]");

            if (retryDefinition) {

                event.preventDefault();

                loadDefinitions(container, state).then(() => {

            loadExample(container, state);

            loadRelations(container, state);

        });

        bindVideo(container, state);

            }

        });

    }

    /* ======================================================
       Loaders
    ====================================================== */

    async function loadArabic(container, state) {

        const box = container.querySelector("#wordArabic");

        if (box) box.innerHTML = '<span class="spinner"></span>';

        const result = await translateToArabic(state.word);

        state.detail.arabic = result.ok ? result.text : "";

        renderArabic(container, state.detail.arabic, result.provider);

    }

    async function loadDefinitions(container, state) {

        const box = container.querySelector("#wordDefinitions");

        if (box) box.innerHTML = '<span class="spinner"></span>';

        const result = await lookupWord(state.word);

        if (result.ok) {

            state.detail.audio = result.entry.audio || { us: "", uk: "" };

            state.detail.definitions = result.entry.definitions;

            state.detail.relations = {

                synonyms: result.entry.synonyms || [],

                antonyms: result.entry.antonyms || []

            };

            state.phonetic = result.entry.phonetic;

            state.phoneticUS = result.entry.phoneticUS || result.entry.phonetic;

            state.phoneticUK = result.entry.phoneticUK || result.entry.phonetic;

            renderPhonetic(container, state);

            renderPronNote(container, state);

            renderDefinitions(container, result.entry.definitions);

            return;

        }

        const wiki = await lookupWiktionary(state.word, false, state.pos);

        if (wiki.ok && wiki.definitions && wiki.definitions.length) {

            renderDefinitions(container, wiki.definitions);

            renderPronNote(container, state);

            return;

        }

        renderDefinitions(container, [], result.reason);

        renderPronNote(container, state);

    }

    /* ======================================================
       Public: fill a container with a word card
    ====================================================== */

    function load(container, word, level, pos, options) {

        if (!container) return;

        const clean = String(word || "").trim();

        const core = coreWord(clean);

        const state = {

            word: clean,

            coreExample: !!(core && core.example),

            pos: pos || posOf(clean),

            phonetic: "",

            phoneticUS: "",

            phoneticUK: "",

            detail: { audio: { us: "", uk: "" }, arabic: "", definitions: [] },

            relations: { synonyms: [], antonyms: [], related: [], collocations: [] },

            exampleSource: "",

            origin: (options && options.origin) || "list"

        };

        container.innerHTML = skeleton(clean, level, state.origin);

        bindControls(container, state);

        syncFavorite(container, clean);

        renderPronNote(container, state);

        if (core && core.arabic) {

            state.detail.arabic = core.arabic;

            renderArabic(container, core.arabic, "\u2068إنجليزي صح\u2069");

        }

        else {

            loadArabic(container, state);

        }

        if (core && core.example) {

            renderExample(container, core.example, "example by \u2068إنجليزي صح\u2069");

        }

        loadDefinitions(container, state).then(() => {

            loadExample(container, state);

            loadRelations(container, state);

        });

        bindVideo(container, state);

        if (typeof saveRecentSearch === "function") {

            try {

                saveRecentSearch(clean);

            }

            catch (error) {

                /* optional */

            }

        }

    }


    /* ======================================================
       Synonyms, opposites and a real example sentence
    ====================================================== */

    function renderRelations(container, state) {

        const box = container.querySelector("#wordPairs");

        if (!box) return;

        const relations = state.relations || {};

        const cell = (label, chips, arabicNote, englishFallback) => `

            <div class="word-pair">

                <span class="word-pair-label">${escapeHtml(label)}</span>

                ${chips && chips.length

                    ? `<ul class="word-pair-list">${chips.map(word => '<li class="word-pair-item">' + escapeHtml(word) + "</li>").join("")}</ul>`

                    : `<span class="word-pair-empty">${escapeHtml(englishFallback)}</span>`}

                ${arabicNote ? `<span class="word-pair-note" dir="rtl" lang="ar">${escapeHtml(arabicNote)}</span>` : ""}

            </div>`;

        // A word with no true synonym still gets a useful box: related
        // words from real co-occurrence data, and a line in Arabic that
        // says plainly there is no direct synonym.
        const synonymBox = (relations.synonyms && relations.synonyms.length)

            ? cell(t("dict.synonym"), relations.synonyms, "", "")

            : cell(t("dict.related"), relations.related, t("dict.no_synonym_ar"), t("dict.no_related"));

        const oppositeBox = (relations.antonyms && relations.antonyms.length)

            ? cell(t("dict.antonym"), relations.antonyms, "", "")

            : cell(t("dict.often_with"), relations.collocations, t("dict.no_antonym_ar"), t("dict.no_related"));

        box.innerHTML = synonymBox + oppositeBox;

    }

    async function loadRelations(container, state) {

        const result = await lookupRelations(state.word, state.pos);

        const own = state.detail.relations || {};

        const synonyms = (result && result.synonyms && result.synonyms.length)

            ? result.synonyms

            : tidy(own.synonyms);

        const antonyms = (result && result.antonyms && result.antonyms.length)

            ? result.antonyms

            : tidy(own.antonyms);

        // Only fetch the stand-ins when they are actually needed.
        const related = synonyms.length ? [] : await lookupRelatedWords(state.word);

        const collocations = antonyms.length ? [] : await lookupCollocations(state.word);

        state.relations = { synonyms, antonyms, related, collocations };

        renderRelations(container, state);

    }

    /** Keep only short, single, ordinary words from a fallback list. */
    function tidy(list) {

        const out = [];

        (list || []).forEach(value => {

            const word = String(value || "").trim();

            if (!word || word.length < 2 || word.length > 20) return;

            if (word.indexOf(" ") > -1 || word.indexOf("-") > -1) return;

            if (out.length >= 3) return;

            if (out.some(other => other.toLowerCase() === word.toLowerCase())) return;

            out.push(word);

        });

        return out;

    }



    /**
     * The example sentence, in order of trust: the app's own example,
     * then the dictionary's own example, then Wiktionary's, then a
     * sentence from the Tatoeba corpus. Nothing is ever written for
     * the learner: if none of those has a sentence, the card says so.
     */
    async function loadExample(container, state) {

        if (state.coreExample) return;

        const boxEl = container.querySelector("#wordExample");

        if (boxEl) boxEl.innerHTML = '<span class="spinner"></span>';

        const own = (state.detail.definitions || []).find(item => item.example);

        if (own && own.example) {

            renderExample(container, own.example, "");

            return;
        }

        const corpus = await lookupExampleSentence(state.word);

        if (corpus && corpus.sentence) {

            state.exampleSource = corpus.source || "";

            renderExample(container, corpus.sentence,

                t("dict.example_by") + " " + (corpus.source || "Tatoeba"));

            return;
        }

        const wiki = await lookupWiktionary(state.word, true, state.pos);

        if (wiki.ok && wiki.example && usableExample(wiki.example, state.word)) {

            renderExample(container, wiki.example, "");

            return;
        }

        renderExample(container, "");

    }

    /* ======================================================
       Video: a real person saying the word

       Verified from a browser on 16 Dec 2026:
         - youglish.com/pronounce/...   X-Frame-Options: DENY
         - forvo.com/word/...           X-Frame-Options: SAMEORIGIN
         - playphrase.me                X-Frame-Options: SAMEORIGIN
         - sayitvid.com/embed/...       frameable, small index
         - youglish.com/public/emb/widget.js  renders in the page
           itself, no key, free for non-commercial education, and
           indexes tens of thousands of clips per common word

       So the player is the YouGlish widget, loaded only when the
       learner asks for it, with a plain link to YouGlish as the
       fallback when the script cannot load (offline, blocked).
    ====================================================== */

    const Video = (() => {

        let script = null;

        let waiting = [];

        let counter = 0;

        function flush() {

            const list = waiting.slice();

            waiting = [];

            list.forEach(entry => {

                try {

                    entry();

                }

                catch (error) {

                    /* one widget failing must not stop the others */

                }

            });

        }

        function ensure(done) {

            if (window.YG) {

                done(true);

                return;
            }

            waiting.push(() => done(!!window.YG));

            if (script) return;

            window.onYouglishAPIReady = flush;

            script = document.createElement("script");

            script.src = "https://youglish.com/public/emb/widget.js";

            script.async = true;

            script.charset = "utf-8";

            script.onerror = () => {

                script = null;

                flush();

            };

            document.head.appendChild(script);

        }

        /** Turn YouGlish's caption payload into a readable sentence. */
        function cleanCaption(value) {

            let text = String(value || "");

            try {

                text = decodeURIComponent(text);

            }

            catch (error) {

                /* already decoded */

            }

            return text.replace(/\[\[\[/g, "").replace(/\]\]\]/g, "").replace(/\s+/g, " ").trim();

        }

        /**
         * Mount a constrained player: the video itself takes no taps
         * (no scrubber, no stray drag), the sentence is shown above it,
         * playback stops when the sentence ends, and Next moves on.
         */
        function mount(holder, word, hooks) {

            counter += 1;

            const id = "yg-widget-" + counter;

            const width = Math.max(260, Math.min(holder.clientWidth || 320, 560));

            const anchor = document.createElement("a");

            anchor.id = id;

            anchor.className = "youglish-widget";

            anchor.setAttribute("data-lang", "english");

            anchor.setAttribute("data-accent", "us");

            anchor.setAttribute("data-width", String(width));

            anchor.setAttribute("data-height", "220");

            anchor.setAttribute("data-components", "255");

            anchor.setAttribute("data-auto-start", "0");

            holder.innerHTML = "";

            holder.appendChild(anchor);

            const fail = () => {

                holder.innerHTML = "";

                if (hooks && hooks.onFail) hooks.onFail();

            };

            ensure(ok => {

                if (!ok || typeof window.YG === "undefined") {

                    fail();

                    return;
                }

                let widget = null;

                try {

                    widget = new window.YG.Widget(id, {

                        width,

                        height: 220,

                        events: {

                            onFetchDone(event) {

                                if (event && event.totalResult === 0) fail();

                            },

                            onCaptionChange(event) {

                                const text = cleanCaption(event && (event.caption || event.text));

                                if (text && hooks && hooks.onCaption) hooks.onCaption(text);

                            },

                            onVideoChange() {

                                if (hooks && hooks.onCaption) hooks.onCaption("");

                            },

                            onCaptionConsumed() {

                                try { widget.pause(); } catch (error) { /* ignore */ }

                                if (hooks && hooks.onPlaying) hooks.onPlaying(false);

                            },

                            onPlayerStateChange(event) {

                                if (hooks && hooks.onPlaying) hooks.onPlaying(!!(event && event.state === 1));

                            }

                        }

                    });

                    widget.fetch(String(word || "").trim().toLowerCase());

                }

                catch (error) {

                    fail();

                    return;
                }

                if (hooks && hooks.onReady) hooks.onReady(widget);

            });

        }

        return { mount };

    })();

    function bindVideo(container, state) {

        const button = container.querySelector("#wordVideoLoad");

        const holder = container.querySelector("#wordVideoHolder");

        const fallback = container.querySelector("#wordVideoFallback");

        const caption = container.querySelector("#wordVideoCaption");

        const controls = container.querySelector("#wordVideoControls");

        const playButton = container.querySelector("#wordVideoPlay");

        const nextButton = container.querySelector("#wordVideoNext");

        if (!button || !holder) return;

        let widget = null;

        let playing = false;

        function setPlaying(value) {

            playing = !!value;

            if (!playButton) return;

            playButton.innerHTML = '<i class="fa-solid ' + (playing ? "fa-pause" : "fa-play") + '" aria-hidden="true"></i> ' +

                '<span>' + escapeHtml(t(playing ? "dict.video.pause" : "dict.video.play")) + "</span>";

        }

        button.addEventListener("click", () => {

            if (typeof navigator !== "undefined" && navigator.onLine === false) {

                if (fallback) fallback.classList.remove("hidden");

                return;

            }

            button.disabled = true;

            button.innerHTML = '<span class="spinner"></span>';

            Video.mount(holder, state.word, {

                onFail() {

                    if (fallback) fallback.classList.remove("hidden");

                },

                onCaption(text) {

                    if (!caption) return;

                    caption.textContent = text;

                    caption.classList.toggle("is-empty", !text);

                },

                onPlaying(value) {

                    setPlaying(value);

                },

                onReady(instance) {

                    widget = instance;

                    if (controls) controls.classList.remove("hidden");

                    setPlaying(false);

                }

            });

        });

        if (playButton) {

            playButton.addEventListener("click", () => {

                if (!widget) return;

                try {

                    if (playing) widget.pause();

                    else widget.play();

                }

                catch (error) {

                    if (fallback) fallback.classList.remove("hidden");

                }

            });

        }

        if (nextButton) {

            nextButton.addEventListener("click", () => {

                if (!widget) return;

                if (caption) caption.textContent = "";

                try { widget.next(); } catch (error) { /* ignore */ }

            });

        }

    }

    return { load, levelBadge, escapeHtml };

})();

/* ==========================================================
   Word sheet (popup used by the Vocabulary and Favorites tabs)
========================================================== */

const WordSheet = (() => {

    let opened = false;

    let openState = null;

    /** What is open right now, so a language switch can redraw it. */
    function current() {

        return openState;

    }

    function close() {

        const container = document.getElementById("modalContainer");

        const wasOpen = opened;

        if (container) {

            container.classList.remove("active");

            container.innerHTML = "";

        }

        opened = false;

        openState = null;

        document.body.classList.remove("sheet-open");

        // A word saved or removed inside the card changes the Favorites
        // page underneath it, so redraw that page when the card closes.
        if (wasOpen &&

            typeof UI !== "undefined" &&

            UI.getCurrentPage &&

            UI.getCurrentPage() === "favorites") {

            UI.loadPage("favorites");

        }

    }

    function open(word, level, pos, options) {

        const container = document.getElementById("modalContainer");

        if (!container) return;

        container.innerHTML = `

            <div class="sheet" role="dialog" aria-modal="true">

                <button class="sheet-close" id="sheetClose" aria-label="${WordView.escapeHtml(I18N.t("common.close"))}">

                    <i class="fa-solid fa-xmark"></i>

                </button>

                <div class="sheet-body" id="sheetBody"></div>

            </div>

        `;

        container.classList.add("active");

        document.body.classList.add("sheet-open");

        opened = true;

        openState = { word, level, pos, options };

        const closeButton = document.getElementById("sheetClose");

        if (closeButton) closeButton.addEventListener("click", close);

        container.addEventListener("click", event => {

            if (event.target === container) close();

        });

        WordView.load(document.getElementById("sheetBody"), word, level, pos, options);

    }

    function isOpen() {

        return opened;

    }

    return { open, close, isOpen, current };

})();

/* ==========================================================
   Dictionary tab
========================================================== */

const DictionaryTab = (() => {

    function mount() {

        const input = document.getElementById("dictionaryInput");

        const button = document.getElementById("dictionarySearchBtn");

        const result = document.getElementById("dictionaryResult");

        if (!input || !button || !result) return;

        const search = () => {

            const word = input.value.trim();

            if (!word) {

                showToast(I18N.t("dict.need_word"), "error");

                input.focus();

                return;

            }

            result.classList.remove("hidden");

            WordView.load(result, word, "");

        };

        button.addEventListener("click", search);

        input.addEventListener("keydown", event => {

            if (event.key === "Enter") {

                event.preventDefault();

                search();

            }

        });

        document.querySelectorAll("[data-recent]").forEach(chip => {

            chip.addEventListener("click", () => {

                input.value = chip.dataset.recent;

                search();

            });

        });

        input.focus();

    }

    return { mount };

})();

/* ==========================================================
   End of dictionary.js
========================================================== */
