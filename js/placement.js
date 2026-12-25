/* ==========================================================
   English-Bot
   placement.js  (version 9)

   The level test, rebuilt to the shape of a real employer
   assessment (a 55-item, four-part paper), and made stronger:

     Section 1  Vocabulary  30 items   8 minutes
     Section 2  Grammar     15 items   8 minutes (3 passages)
     Section 3  Reading     10 items  16 minutes (3 passages)
     Section 4  Listening    8 items   6 minutes (device voice)

   Behaviour, the same in all four sections:
     - one item on screen at a time, no back, no skip
     - a section countdown that starts when the section starts
     - the time remaining is visible, and can be hidden
     - when a section's time runs out the paper says plainly that
       the answers already given still count

   A retake is a different paper: the bank holds far more items
   than one paper, every item is tagged with a CEFR level, each
   section draws a balanced set across levels, and items this
   device has already seen are only reused when the pool for a
   section is exhausted (least recently seen first).

   Scoring: overall percentage, a CEFR level from A1 to C2, a
   per-section breakdown, and what to work on next. No level is
   claimed until A1 is passed.
========================================================== */

"use strict";

const Placement = (() => {

    const LEVELS = ["A1", "A2", "B1", "B2", "C1", "C2"];

    const SEEN_KEY = "englishbot_placement_seen_v2";

    const SECTIONS = [

        { key: "vocabulary", minutes: 8, count: 30 },

        { key: "grammar", minutes: 11, count: 4 },

        { key: "reading", minutes: 19, count: 4 },

        { key: "listening", minutes: 9, count: 12 }

    ];

    const MODES = {

        full: ["vocabulary", "grammar", "reading", "listening"],

        short: ["vocabulary", "grammar", "reading", "listening"]

    };

    /* الورقة القصيرة: ٣٥ سؤال في حوالي ربع ساعة */
    const SECTIONS_SHORT = [

        { key: "vocabulary", minutes: 4, count: 15 },

        { key: "grammar", minutes: 4, count: 10 },

        { key: "reading", minutes: 4, count: 6 },

        { key: "listening", minutes: 3, count: 4 }

    ];

    /* How many items each section draws from each level. Keeping
       the mix fixed is what keeps the level mapping valid from one
       attempt to the next. */
    const MIX = {

        vocabulary: { A1: 5, A2: 5, B1: 5, B2: 5, C1: 5, C2: 5 },

        listening: { A2: 2, B1: 3, B2: 3, C1: 2, C2: 2 }

    };

    /* Grammar and reading draw one passage from each tier, so every
       paper has an easier and a harder passage. */
    const TIERS = [["A2"], ["B1"], ["B2"], ["C1"]];

    const READING_QUESTIONS = [3, 3, 3, 3];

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

    /* ======================================================
       What this device has already seen
    ====================================================== */

    function readSeen() {

        try {

            const raw = localStorage.getItem(SEEN_KEY);

            const box = raw ? JSON.parse(raw) : null;

            return box && typeof box === "object" ? box : {};

        }

        catch (error) {

            return {};
        }
    }

    function writeSeen(map) {

        try {

            localStorage.setItem(SEEN_KEY, JSON.stringify(map));

        }

        catch (error) {

            /* storage full or blocked: the test still runs */
        }
    }

    function seenAt(map, key, id) {

        const bucket = map[key];

        return bucket && bucket[id] ? bucket[id] : 0;

    }

    /** Mark a batch of ids as seen now. */
    function markSeen(keys) {

        const map = readSeen();

        const now = Date.now();

        Object.keys(keys).forEach(key => {

            if (!map[key]) map[key] = {};

            keys[key].forEach(id => { map[key][id] = now; });

        });

        writeSeen(map);
    }

    /**
     * Pick `count` items from a pool, preferring items this device
     * has never seen, then the least recently seen. Within the same
     * "seen" age the order is random, so two fresh papers differ.
     */
    function pick(pool, count, key) {

        if (!pool.length) return [];

        const map = readSeen();

        const scored = shuffle(pool).map(item => ({

            item,

            seen: seenAt(map, key, item.id)

        }));

        scored.sort((a, b) => a.seen - b.seen);

        return scored.slice(0, count).map(entry => entry.item);
    }

    function bank() {

        const source = window.PLACEMENT_BANK || {};

        const data = {

            vocabulary: (source.vocabulary || []).slice(),

            grammar: (source.grammar || []).slice(),

            reading: (source.reading || []).slice(),

            listening: (source.listening || []).slice()

        };

        // Stable ids from the file order, so "seen" survives a reload.
        Object.keys(data).forEach(key => {

            data[key].forEach((item, index) => {

                if (!item.id) item.id = key.slice(0, 1) + index;

            });

        });

        return data;

    }

    function byLevel(list, level) {

        return list.filter(item => item.level === level);

    }

    /* ======================================================
       Building a paper
    ====================================================== */

    /* عنصر واحد جاهز للعرض، من عنصر في البنك. الاتنين (الكامل والقصير)
       بيستخدموا نفس البناة، فالسلوك واحد والفرق في عدد الأسئلة بس. */
    function vocabItem(item) {

        const pairs = item.options.map((text, index) => ({ text, correct: index === item.answer }));

        const mixed = shuffle(pairs);

        return {

            uid: "v:" + item.id,

            id: item.id,

            kind: "vocabulary",

            level: item.level,

            prompt: item.def,

            options: mixed.map(pair => pair.text),

            answer: mixed.findIndex(pair => pair.correct)

        };

    }

    /* الفقرة كاملة زي ما هي، والفراغات اللي مش بتتحسب في الورقة دي بتتحل
       بكلمتها الصح جوه النص، فالنص يفضل مقروء والورقة تفضل ١٠ فراغات. */
    function grammarPassage(passage, picks) {

        const wanted = (picks && picks.length ? picks : passage.blanks.map((blank, index) => index))
            .filter(index => index >= 0 && index < passage.blanks.length);

        const position = {};

        wanted.forEach((blankIndex, order) => { position[blankIndex] = order + 1; });

        let blankIndex = 0;

        const text = passage.text.replace(/\{\{(\d)\}\}/g, (match) => {

            const index = blankIndex;

            blankIndex += 1;

            const blank = passage.blanks[index];

            if (!blank) return match;

            if (position[index]) return "{{" + position[index] + "}}";

            return blank.options[blank.answer];

        });

        const blanks = wanted.map(index => {

            const blank = passage.blanks[index];

            const pairs = blank.options.map((text, i) => ({ text, correct: i === blank.answer }));

            const mixed = shuffle(pairs);

            return { options: mixed.map(pair => pair.text), answer: mixed.findIndex(pair => pair.correct) };

        });

        return {

            uid: "g:" + passage.id,

            id: passage.id,

            kind: "grammar",

            level: passage.level,

            title: passage.title,

            text: text,

            blanks: blanks,

            chosen: blanks.map(() => -1)

        };

    }

    function readingItem(passage, question, index, part) {

        const pairs = question.options.map((text, i) => ({ text, correct: i === question.answer }));

        const mixed = shuffle(pairs);

        return {

            uid: "r:" + passage.id + ":" + index,

            id: passage.id + ":" + index,

            passageId: passage.id,

            kind: "reading",

            level: passage.level,

            passage: { title: passage.title, text: passage.text },

            prompt: question.q,

            options: mixed.map(pair => pair.text),

            answer: mixed.findIndex(pair => pair.correct),

            part: part || 1

        };

    }

    function listeningItem(item) {

        const pairs = item.options.map((text, index) => ({ text, correct: index === item.answer }));

        const mixed = shuffle(pairs);

        return {

            uid: "l:" + item.id,

            id: item.id,

            kind: "listening",

            level: item.level,

            say: item.say || "",

            lines: item.lines || [],

            plays: 2,

            prompt: item.q,

            options: mixed.map(pair => pair.text),

            answer: mixed.findIndex(pair => pair.correct)

        };

    }

    function drawVocabulary(source) {

        const items = [];

        Object.keys(MIX.vocabulary).forEach(level => {

            pick(byLevel(source.vocabulary, level), MIX.vocabulary[level], "vocabulary")

                .forEach(item => items.push(vocabItem(item)));

        });

        return shuffle(items);

    }

    function drawGrammar(source) {

        const passages = [];

        TIERS.forEach(tier => {

            const pool = source.grammar.filter(item => tier.indexOf(item.level) > -1);

            pick(pool, 1, "grammar").forEach(passage => passages.push(grammarPassage(passage)));

        });

        return passages;

    }

    function drawReading(source) {

        const items = [];

        TIERS.forEach((tier, position) => {

            const pool = source.reading.filter(item => tier.indexOf(item.level) > -1);

            pick(pool, 1, "reading").forEach(passage => {

                const wanted = READING_QUESTIONS[position] || 3;

                shuffle(passage.questions).slice(0, wanted)

                    .forEach((question, index) => items.push(readingItem(passage, question, index, position + 1)));

            });

        });

        return items;

    }

    function drawListening(source) {

        const items = [];

        Object.keys(MIX.listening).forEach(level => {

            pick(byLevel(source.listening, level), MIX.listening[level], "listening")

                .forEach(item => items.push(listeningItem(item)));

        });

        return shuffle(items);

    }

    function buildPaper() {

        const source = bank();

        return {

            vocabulary: drawVocabulary(source),

            grammar: drawGrammar(source),

            reading: drawReading(source),

            listening: drawListening(source)

        };

    }

    /* ======================================================
       الاختبار القصير: ورقة ثابتة من ٣٥ سؤال من نفس البنك.
       مختارة بالقاعدة (٣ مفردات من كل مستوى، فراغات من فقرة كل
       مستوى، أسئلة القراءة والاستماع لكل مستوى)، فإعادة الاختبار
       بتدي نفس الورقة — وده اللي بيخلي المستوى اللي بيطلع منها
       قابل للمقارنة.
    ====================================================== */

    const SHORT = {

        vocabulary: { A1: 3, A2: 3, B1: 3, B2: 3, C1: 3 },

        grammar: { A2: [0, 1], B1: [0, 1], B2: [0, 1, 2], C1: [0, 1, 2] },

        reading: { A2: 2, B1: 2, B2: 1, C1: 1 },

        listening: { A2: 1, B1: 1, B2: 1, C1: 1 }

    };

    function buildShortPaper() {

        const source = bank();

        const paper = { vocabulary: [], grammar: [], reading: [], listening: [] };

        Object.keys(SHORT.vocabulary).forEach(level => {

            byLevel(source.vocabulary, level).slice(0, SHORT.vocabulary[level])

                .forEach(item => paper.vocabulary.push(vocabItem(item)));

        });

        Object.keys(SHORT.grammar).forEach(level => {

            const passage = byLevel(source.grammar, level)[0];

            if (passage) paper.grammar.push(grammarPassage(passage, SHORT.grammar[level]));

        });

        Object.keys(SHORT.reading).forEach((level, position) => {

            const passage = byLevel(source.reading, level)[0];

            if (!passage) return;

            passage.questions.slice(0, SHORT.reading[level])

                .forEach((question, index) => paper.reading.push(readingItem(passage, question, index, position + 1)));

        });

        Object.keys(SHORT.listening).forEach(level => {

            const item = byLevel(source.listening, level)[0];

            if (item) paper.listening.push(listeningItem(item));

        });

        paper.vocabulary = shuffle(paper.vocabulary);

        paper.reading = shuffle(paper.reading);

        paper.listening = shuffle(paper.listening);

        return paper;

    }

    /* ======================================================
       State
    ====================================================== */

    function box() {

        return document.getElementById("placementArea");
    }

    function currentSection() {

        if (!state) return null;

        return state.sections[state.sectionIndex] || null;
    }

    function currentItem() {

        const section = currentSection();

        if (!section) return null;

        return section.items[section.index] || null;
    }

    function clockLeft() {

        const section = currentSection();

        if (!section || !section.endsAt) return 0;

        return Math.max(0, section.endsAt - Date.now());
    }

    function clockText() {

        const left = Math.ceil(clockLeft() / 1000);

        return Math.floor(left / 60) + ":" + String(left % 60).padStart(2, "0");
    }

    function startTimer() {

        if (timer) clearInterval(timer);

        timer = setInterval(tick, 500);

        tick();
    }

    function stopTimer() {

        if (timer) clearInterval(timer);

        timer = null;
    }

    function tick() {

        const section = currentSection();

        if (!state || !section || section.phase !== "items") {

            return;
        }

        const label = document.getElementById("placementTimer");

        if (label) {

            label.textContent = section.hidden ? "•:••" : clockText();

            label.classList.toggle("is-low", !section.hidden && clockLeft() < 60000);

        }

        if (clockLeft() <= 0) endSection(true);

    }

    /* ======================================================
       Intro
    ====================================================== */

    function renderIntro() {

        const target = box();

        if (!target) return;

        const source = bank();

        const counts = {

            vocabulary: Object.keys(MIX.vocabulary).reduce((sum, level) => sum + MIX.vocabulary[level], 0),

            grammar: 4 * 5,

            reading: READING_QUESTIONS.reduce((sum, n) => sum + n, 0),

            listening: Object.keys(MIX.listening).reduce((sum, level) => sum + MIX.listening[level], 0)

        };

        const total = counts.vocabulary + counts.grammar + counts.reading + counts.listening;

        const minutes = SECTIONS.reduce((sum, section) => sum + section.minutes, 0);

        /* ورقة الاختبار القصير: أرقامها هي، مش أرقام الكامل */
        const shortCounts = {

            vocabulary: SECTIONS_SHORT[0].count,

            grammar: SECTIONS_SHORT[1].count,

            reading: SECTIONS_SHORT[2].count,

            listening: SECTIONS_SHORT[3].count

        };

        const shortTotal = shortCounts.vocabulary + shortCounts.grammar + shortCounts.reading + shortCounts.listening;

        const shortMinutes = SECTIONS_SHORT.reduce((sum, section) => sum + section.minutes, 0);

        const voice = typeof Speech !== "undefined" && Speech.supportsSpeech();

        setHeader(null);

        /* قايمة الأقسام لكل ورقة بأرقامها هي: الكامل ٤٧ دقيقة، والقصير ١٥ */
        const planList = (label, c, secs, sum) => `

                <div class="p2-plan-block">

                    <p class="p2-plan-title">${escapeHtml(label)}</p>

                    <ul class="p2-plan">

                        <li><span class="p2-plan-name">1. ${escapeHtml(t("p2.section.vocabulary"))}</span>

                            <span class="p2-plan-detail">${escapeHtml(t("p2.plan.vocabulary", { n: c.vocabulary, m: secs[0] }))}</span></li>

                        <li><span class="p2-plan-name">2. ${escapeHtml(t("p2.section.grammar"))}</span>

                            <span class="p2-plan-detail">${escapeHtml(t("p2.plan.grammar", { n: c.grammar, p: 4, m: secs[1] }))}</span></li>

                        <li><span class="p2-plan-name">3. ${escapeHtml(t("p2.section.reading"))}</span>

                            <span class="p2-plan-detail">${escapeHtml(t("p2.plan.reading", { n: c.reading, p: 4, m: secs[2] }))}</span></li>

                        <li><span class="p2-plan-name">4. ${escapeHtml(t("p2.section.listening"))}</span>

                            <span class="p2-plan-detail">${escapeHtml(t("p2.plan.listening", { n: c.listening, m: secs[3] }))}</span></li>

                    </ul>

                    <p class="hint p2-plan-total">${escapeHtml(t("p2.intro.count", { n: sum.n }))} · ${escapeHtml(t("p2.intro.total", { n: sum.m }))}</p>

                </div>`;

        target.innerHTML = `

            <div class="placement-intro">

                <p class="placement-lead">${escapeHtml(t("p2.intro.lead"))}</p>

                ${planList(t("exam.full.title"), counts, SECTIONS.map(x => x.minutes), { n: total, m: minutes })}

                ${planList(t("exam.short.title"), shortCounts, SECTIONS_SHORT.map(x => x.minutes), { n: shortTotal, m: shortMinutes })}

                <p class="hint">${escapeHtml(t("p2.intro.rules"))}</p>

                <p class="hint p2f-intro-note"><i class="fa-solid fa-lock" aria-hidden="true"></i> ${escapeHtml(t("p2f.intro"))}</p>

                ${voice ? "" : `<p class="p2-warn"><i class="fa-solid fa-volume-xmark" aria-hidden="true"></i> ${escapeHtml(t("p2.intro.novoice"))}</p>`}

                <div class="exam-choice" dir="rtl" lang="ar">

                    <div class="exam-card is-full">
                        <h4>${escapeHtml(t("exam.full.title"))}</h4>
                        <p class="hint">${escapeHtml(t("exam.card.count", { n: total, m: minutes }))}</p>
                        <p class="hint">${t("exam.full.why")}</p>
                        <button class="btn btn-primary" id="placementStart" type="button">
                            <i class="fa-solid fa-play" aria-hidden="true"></i> ${escapeHtml(t("placement.start"))}
                        </button>
                    </div>

                    <div class="exam-card is-short">
                        <h4>${escapeHtml(t("exam.short.title"))}</h4>
                        <p class="hint">${escapeHtml(t("exam.card.count", { n: 35, m: 15 }))}</p>
                        <p class="hint">${t("exam.short.why")}</p>
                        <button class="btn btn-secondary" id="placementShort" type="button">
                            <i class="fa-solid fa-play" aria-hidden="true"></i> ${escapeHtml(t("exam.short.start"))}
                        </button>
                    </div>

                </div>

                <p class="hint p2-bank-note">${escapeHtml(t("p2.intro.bank", {

                    v: source.vocabulary.length,

                    g: source.grammar.length * 5,

                    r: source.reading.reduce((sum, item) => sum + item.questions.length, 0),

                    l: source.listening.length

                }))}</p>

            </div>

        `;

        const start = document.getElementById("placementStart");

        if (start) start.addEventListener("click", () => begin("full"));

        const short = document.getElementById("placementShort");

        if (short) short.addEventListener("click", () => begin("short"));

        /* نور بتقف في الحرف هنا: الشاشة دي قرار وقراية، مش مكان للطفو. */
        if (typeof CECompanion !== "undefined" && CECompanion.park) CECompanion.park(true);

    }

    /* عنوان الصفحة بيتبع الورقة اللي شغالة: الكامل ٤٧ دقيقة،
       والقصير ١٥ دقيقة وأرقامه هو. */
    function setHeader(mode) {

        const line = mode === "short" ? t("exam.header.short")
            : (mode === "full" ? t("exam.header.full") : t("page.placement.sub"));

        ["pageSubtitle", "placementSub"].forEach(id => {

            const node = document.getElementById(id);

            if (node) node.textContent = line;

        });

    }

    function begin(mode) {

        const short = mode === "short";

        setHeader(short ? "short" : "full");

        const paper = short ? buildShortPaper() : buildPaper();

        const keys = MODES[mode] || MODES.full;

        const spec = short ? SECTIONS_SHORT : SECTIONS;

        state = {

            mode: mode || "full",

            sections: spec.filter(config => keys.indexOf(config.key) > -1).map(config => ({

                key: config.key,

                minutes: config.minutes,

                items: paper[config.key] || [],

                index: 0,

                endsAt: 0,

                phase: "intro",

                timeUp: false,

                hidden: false

            })),

            sectionIndex: 0,

            answers: {},

            done: false,

            cancelled: false

        };

        // Exam focus mode: full screen where the browser allows it,
        // the shell out of the way, and leaving the page noticed.
        // begin() runs inside the click on the start button, so the
        // full-screen request still counts as a user gesture.
        if (typeof CECompanion !== "undefined" && CECompanion.park) CECompanion.park(true);

        if (typeof PlacementFocus !== "undefined") {

            PlacementFocus.start({ onCancel: cancelAttempt });
        }

        renderSectionIntro();
    }

    /* The focus mode saw a second absence: this attempt is void. It is
       never scored, never saved, and never sent anywhere. */
    function cancelAttempt() {

        if (!state || state.done || state.cancelled) return;

        stopTimer();

        if (typeof Speech !== "undefined") Speech.stop();

        state.cancelled = true;

        renderCancelled();
    }

    function renderCancelled() {

        const target = box();

        if (!target) return;

        target.innerHTML = `

            <div class="placement-intro p2f-cancelled">

                <div class="p2f-cancelled-icon"><i class="fa-solid fa-circle-xmark" aria-hidden="true"></i></div>

                <h3 class="p2-section-title">${escapeHtml(t("p2f.cancel.title"))}</h3>

                <p class="placement-lead">${escapeHtml(t("p2f.cancel.body"))}</p>

                <p class="hint">${escapeHtml(t("p2f.cancel.note"))}</p>

                <button class="btn btn-primary" id="placementCancelledRestart">

                    <i class="fa-solid fa-rotate-right" aria-hidden="true"></i> ${escapeHtml(t("p2f.cancel.button"))}

                </button>

            </div>

        `;

        const again = document.getElementById("placementCancelledRestart");

        if (again) again.addEventListener("click", () => {

            state = null;

            renderIntro();
        });
    }

    /* ======================================================
       Section intro and flow
    ====================================================== */

    function sectionItems(section) {

        if (section.key === "grammar") return section.items.length * 5;

        return section.items.length;

    }

    function renderSectionIntro() {

        const target = box();

        const section = currentSection();

        if (!target || !section) return;

        stopTimer();

        section.phase = "intro";

        target.innerHTML = `

            <div class="placement-intro p2-section-intro">

                <p class="p2-eyebrow">${escapeHtml(t("p2.section.of", {

                    n: state.sectionIndex + 1,

                    total: state.sections.length

                }))}</p>

                <h3 class="p2-section-title">${escapeHtml(t("p2.section." + section.key))}</h3>

                <p class="placement-lead">${escapeHtml(t("p2.section.about." + section.key))}</p>

                <ul class="placement-facts">

                    <li><i class="fa-solid fa-list-check" aria-hidden="true"></i> ${escapeHtml(t("p2.section.items", { n: sectionItems(section) }))}</li>

                    <li><i class="fa-solid fa-clock" aria-hidden="true"></i> ${escapeHtml(t("p2.section.minutes", { n: section.minutes }))}</li>

                    <li><i class="fa-solid fa-stopwatch" aria-hidden="true"></i> ${escapeHtml(t("p2.section.starts"))}</li>

                </ul>

                ${section.key === "listening" && !(typeof Speech !== "undefined" && Speech.supportsSpeech())

                    ? `<p class="p2-warn"><i class="fa-solid fa-volume-xmark" aria-hidden="true"></i> ${escapeHtml(t("p2.listening.novoice"))}</p>`

                    : ""}

                <p class="hint p2-auto-note" id="placementAutoNote" aria-live="polite"></p>

                <button class="btn btn-primary" id="placementSectionStart">

                    <i class="fa-solid fa-play" aria-hidden="true"></i> ${escapeHtml(t("p2.section.start"))}

                </button>

            </div>

        `;

        const start = document.getElementById("placementSectionStart");

        let autoStart = null;

        const begin = () => {

            if (autoStart) { clearInterval(autoStart); autoStart = null; }

            if (!document.getElementById("placementSectionStart")) return;

            beginSection(section);

        };

        if (start) {

            start.addEventListener("click", begin);

        }

        // After the first section the paper carries on by itself: the
        // learner reads the section card, then the clock starts without
        // another tap. The first section still waits for a deliberate start.
        if (start && state.sectionIndex > 0) {

            const note = document.getElementById("placementAutoNote");

            let left = 6;

            const paint = () => {

                if (note) note.textContent = t("p2.auto.section", { n: left });

            };

            paint();

            autoStart = setInterval(() => {

                left -= 1;

                if (left <= 0) { begin(); return; }

                paint();

            }, 1000);

        }
    }

    /* Start a section's clock and draw its first item. Used by the
       section intro button and by the automatic hand-off that follows
       a finished section, so both paths behave identically. */
    function beginSection(section) {

        if (!section) return;

        section.phase = "items";

        section.endsAt = Date.now() + section.minutes * 60 * 1000;

        startTimer();

        renderItem();

    }

    function endSection(ranOut) {

        const section = currentSection();

        if (!state || !section || section.phase === "ended") return;

        stopTimer();

        if (section.key === "listening" && typeof Speech !== "undefined") Speech.stop();

        section.phase = "ended";

        // Finishing a section counts for the day streak.
        if (typeof recordActivity === "function") recordActivity("test");

        section.timeUp = !!ranOut;

        if (ranOut) {

            section.endsAt = Date.now();

        }

        renderSectionEnd();
    }

    function renderSectionEnd() {

        const target = box();

        const section = currentSection();

        if (!target || !section) return;

        const last = state.sectionIndex >= state.sections.length - 1;

        const given = section.key === "grammar"

            ? section.items.reduce((sum, passage) => sum + passage.chosen.filter(value => value > -1).length, 0)

            : section.items.filter(item => state.answers[item.uid] > -1).length;

        target.innerHTML = `

            <div class="placement-intro p2-section-end">

                <h3 class="p2-section-title">${escapeHtml(t("p2.section." + section.key))}</h3>

                ${section.timeUp

                    ? `<p class="p2-timeup"><i class="fa-solid fa-hourglass-end" aria-hidden="true"></i> <strong>${escapeHtml(t("p2.timeup.title"))}</strong><br>${escapeHtml(t("p2.timeup.body"))}</p>`

                    : `<p class="p2-done"><i class="fa-solid fa-circle-check" aria-hidden="true"></i> ${escapeHtml(t("p2.section.finished"))}</p>`}

                <p class="hint">${escapeHtml(t("p2.section.answered", { n: given, total: sectionItems(section) }))}</p>

                <p class="hint p2-auto-note" id="placementAutoNote" aria-live="polite"></p>

                <button class="btn btn-primary" id="placementSectionNext">

                    ${escapeHtml(last ? t("p2.section.result") : t("p2.section.next"))}

                </button>

            </div>

        `;

        const next = document.getElementById("placementSectionNext");

        const note = document.getElementById("placementAutoNote");

        let goTimer = null;

        let left = 4;

        const paint = () => {

            if (note) note.textContent = t(last ? "p2.auto.result" : "p2.auto.next", { n: left });

        };

        const go = () => {

            if (goTimer) { clearInterval(goTimer); goTimer = null; }

            // The learner may have left the page while the countdown ran.
            if (!document.getElementById("placementSectionNext")) return;

            if (last) {

                finish();

                return;

            }

            state.sectionIndex += 1;

            renderSectionIntro();

        };

        if (next) {

            paint();

            next.addEventListener("click", go);

            goTimer = setInterval(() => {

                left -= 1;

                if (left <= 0) { go(); return; }

                paint();

            }, 1000);

        }
    }

    function advance() {

        const section = currentSection();

        if (!state || !section) return;

        // a recording must not run on into the next question
        if (section.key === "listening" && typeof Speech !== "undefined") Speech.stop();

        section.index += 1;

        if (section.index >= section.items.length) endSection(false);

        else renderItem();

    }

    /* ======================================================
       Shared screen furniture
    ====================================================== */

    function barHtml(section, item) {

        const total = section.key === "grammar" ? section.items.length : section.items.length;

        const number = Math.min(section.index + 1, total);

        return `

            <div class="placement-bar">

                <span class="placement-section">${escapeHtml(t("p2.section." + section.key))}</span>

                <span class="placement-count">${escapeHtml(t("p2.item.of", { n: number, total }))}</span>

                <button class="p2-time${section.hidden ? " is-hidden" : ""}" id="placementTimeToggle"

                        type="button" aria-pressed="${section.hidden}"

                        title="${escapeHtml(section.hidden ? t("p2.time.show") : t("p2.time.hide"))}">

                    <i class="fa-solid ${section.hidden ? "fa-eye-slash" : "fa-clock"}" aria-hidden="true"></i>

                    <span class="p2-clock${clockLeft() < 60000 ? " is-low" : ""}" id="placementTimer" aria-live="off">${section.hidden ? "•:••" : clockText()}</span>

                    <span class="p2-time-label">${escapeHtml(section.hidden ? t("p2.time.show") : t("p2.time.hide"))}</span>

                </button>

            </div>

            <div class="progress placement-progress"><span class="progress-bar" style="width:${Math.round(((section.index) / Math.max(total, 1)) * 100)}%"></span></div>

        `;

    }

    function bindBar(section) {

        const toggle = document.getElementById("placementTimeToggle");

        if (!toggle) return;

        toggle.addEventListener("click", () => {

            section.hidden = !section.hidden;

            toggle.classList.toggle("is-hidden", section.hidden);

            toggle.setAttribute("aria-pressed", String(section.hidden));

            const clock = toggle.querySelector("#placementTimer");

            if (clock) clock.textContent = section.hidden ? "•:••" : clockText();

            const icon = toggle.querySelector("i");

            if (icon) icon.className = "fa-solid " + (section.hidden ? "fa-eye-slash" : "fa-clock");

            const label = toggle.querySelector(".p2-time-label");

            if (label) label.textContent = section.hidden ? t("p2.time.show") : t("p2.time.hide");

        });

    }

    function optionsHtml(options, chosen) {

        return `<div class="placement-options p2-options" role="group">

            ${options.map((option, index) => `

                <button class="placement-option${chosen === index ? " is-chosen" : ""}"

                        data-option="${index}" aria-pressed="${chosen === index}">

                    <span>${escapeHtml(option)}</span>

                </button>

            `).join("")}

        </div>`;

    }

    /* ======================================================
       Item screens
    ====================================================== */

    function renderItem() {

        const section = currentSection();

        const item = currentItem();

        if (!section || !item) return;

        if (section.key === "vocabulary") renderVocabulary(section, item);

        else if (section.key === "grammar") renderGrammar(section, item);

        else if (section.key === "reading") renderReading(section, item);

        else renderListening(section, item);

    }

    function renderVocabulary(section, item) {

        const target = box();

        if (!target) return;

        const chosen = state.answers[item.uid];

        const value = chosen === undefined ? -1 : chosen;

        target.innerHTML = `

            ${barHtml(section, item)}

            <div class="p2-card">

                <p class="p2-label">${escapeHtml(t("p2.vocab.label"))}</p>

                <p class="p2-definition">${escapeHtml(item.prompt)}</p>

                <p class="p2-label">${escapeHtml(t("p2.vocab.choose"))}</p>

                ${optionsHtml(item.options, value)}

            </div>

            <div class="placement-actions">

                <button class="btn btn-primary" id="placementNext"${value === -1 ? " disabled" : ""}>

                    ${escapeHtml(t("p2.continue"))}

                </button>

            </div>

        `;

        bindBar(section);

        target.querySelectorAll("[data-option]").forEach(button => {

            button.addEventListener("click", () => {

                state.answers[item.uid] = Number(button.dataset.option);

                target.querySelectorAll("[data-option]").forEach(other => {

                    const on = other === button;

                    other.classList.toggle("is-chosen", on);

                    other.setAttribute("aria-pressed", String(on));

                });

                const next = document.getElementById("placementNext");

                if (next) next.disabled = false;

            });

        });

        const next = document.getElementById("placementNext");

        if (next) next.addEventListener("click", () => {

            if (state.answers[item.uid] === undefined) return;

            advance();

        });

    }

    function renderGrammar(section, passage) {

        const target = box();

        if (!target) return;

        const parts = passage.text.split(/\{\{(\d)\}\}/g);

        let blankIndex = 0;

        const body = parts.map(part => {

            if (!/^\d$/.test(part)) return escapeHtml(part);

            const index = blankIndex;

            blankIndex += 1;

            const chosen = passage.chosen[index];

            return `<button class="p2-blank${chosen > -1 ? " is-filled" : ""}" data-blank="${index}" type="button">` +

                `${chosen > -1 ? escapeHtml(passage.blanks[index].options[chosen]) : String(index + 1)}</button>`;

        }).join("");

        const filled = passage.chosen.filter(value => value > -1).length;

        target.innerHTML = `

            ${barHtml(section, passage)}

            <div class="p2-card">

                <p class="p2-label">${escapeHtml(t("p2.grammar.label"))}</p>

                <h3 class="p2-passage-title">${escapeHtml(passage.title)}</h3>

                <p class="p2-cloze">${body}</p>

                <div id="p2Choices" class="p2-choices hidden"></div>

                <p class="p2-hint">${escapeHtml(t("p2.grammar.hint"))}</p>

            </div>

            <div class="placement-actions">

                <button class="btn btn-primary" id="placementSubmit"${filled < passage.blanks.length ? " disabled" : ""}>

                    ${escapeHtml(filled < passage.blanks.length ? t("p2.grammar.fill", { n: filled, total: passage.blanks.length }) : t("p2.grammar.submit"))}

                </button>

            </div>

        `;

        bindBar(section);

        let open = -1;

        const panel = document.getElementById("p2Choices");

        const submit = document.getElementById("placementSubmit");

        function paint() {

            target.querySelectorAll("[data-blank]").forEach(button => {

                const index = Number(button.dataset.blank);

                const chosen = passage.chosen[index];

                button.classList.toggle("is-filled", chosen > -1);

                button.classList.toggle("is-open", index === open);

                button.textContent = chosen > -1 ? passage.blanks[index].options[chosen] : String(index + 1);

            });

            const done = passage.chosen.filter(value => value > -1).length;

            if (submit) {

                submit.disabled = done < passage.blanks.length;

                submit.textContent = done < passage.blanks.length

                    ? t("p2.grammar.fill", { n: done, total: passage.blanks.length })

                    : t("p2.grammar.submit");

            }

        }

        function openBlank(index) {

            open = index;

            if (!panel) return;

            const blank = passage.blanks[index];

            panel.classList.remove("hidden");

            panel.innerHTML = `

                <p class="p2-label">${escapeHtml(t("p2.grammar.blank", { n: index + 1 }))}</p>

                <div class="p2-choice-row">

                    ${blank.options.map((option, choice) => `

                        <button class="p2-choice${passage.chosen[index] === choice ? " is-chosen" : ""}"

                                data-choice="${choice}" type="button">${escapeHtml(option)}</button>

                    `).join("")}

                </div>

            `;

            panel.querySelectorAll("[data-choice]").forEach(button => {

                button.addEventListener("click", () => {

                    passage.chosen[index] = Number(button.dataset.choice);

                    open = -1;

                    panel.classList.add("hidden");

                    panel.innerHTML = "";

                    paint();

                });

            });

            paint();

        }

        target.querySelectorAll("[data-blank]").forEach(button => {

            button.addEventListener("click", () => openBlank(Number(button.dataset.blank)));

        });

        if (submit) {

            submit.addEventListener("click", () => {

                if (passage.chosen.filter(value => value > -1).length < passage.blanks.length) return;

                advance();

            });

        }

    }

    function renderReading(section, item) {

        const target = box();

        if (!target) return;

        const chosen = state.answers[item.uid];

        const value = chosen === undefined ? -1 : chosen;

        target.innerHTML = `

            ${barHtml(section, item)}

            <div class="p2-passage">

                <strong>${escapeHtml(item.passage.title)}</strong>

                <p>${escapeHtml(item.passage.text)}</p>

            </div>

            <div class="p2-card">

                <p class="p2-label">${escapeHtml(t("p2.reading.label"))}</p>

                <p class="p2-question">${escapeHtml(item.prompt)}</p>

                ${optionsHtml(item.options, value)}

            </div>

            <div class="placement-actions">

                <button class="btn btn-primary" id="placementNext"${value === -1 ? " disabled" : ""}>

                    ${escapeHtml(t("p2.continue"))}

                </button>

            </div>

        `;

        bindBar(section);

        target.querySelectorAll("[data-option]").forEach(button => {

            button.addEventListener("click", () => {

                state.answers[item.uid] = Number(button.dataset.option);

                target.querySelectorAll("[data-option]").forEach(other => {

                    const on = other === button;

                    other.classList.toggle("is-chosen", on);

                    other.setAttribute("aria-pressed", String(on));

                });

                const next = document.getElementById("placementNext");

                if (next) next.disabled = false;

            });

        });

        const next = document.getElementById("placementNext");

        if (next) next.addEventListener("click", () => {

            if (state.answers[item.uid] === undefined) return;

            advance();

        });

    }

    function renderListening(section, item) {

        const target = box();

        if (!target) return;

        const chosen = state.answers[item.uid];

        const value = chosen === undefined ? -1 : chosen;

        const canSpeak = typeof Speech !== "undefined" && Speech.supportsSpeech();

        const script = item.lines && item.lines.length ? item.lines.join(" ") : item.say;

        target.innerHTML = `

            ${barHtml(section, item)}

            <div class="p2-card">

                <p class="p2-label">${escapeHtml(t("p2.listening.label"))}</p>

                <div class="p2-player">

                    <button class="btn btn-secondary p2-play" id="placementPlay"${canSpeak ? "" : " disabled"}>

                        <i class="fa-solid fa-volume-high" aria-hidden="true"></i> ${escapeHtml(t("p2.listening.play"))}

                    </button>

                    <span class="p2-player-note" id="placementPlayerNote">${escapeHtml(canSpeak ? t("p2.listening.plays", { n: item.plays }) : t("p2.listening.novoice"))}</span>

                </div>

                ${canSpeak ? "" : `<p class="p2-transcript"><strong>${escapeHtml(t("p2.listening.transcript"))}</strong> ${escapeHtml(script)}</p>`}

                <p class="p2-question">${escapeHtml(item.prompt)}</p>

                ${optionsHtml(item.options, value)}

            </div>

            <div class="placement-actions">

                <button class="btn btn-primary" id="placementNext"${value === -1 ? " disabled" : ""}>

                    ${escapeHtml(t("p2.continue"))}

                </button>

            </div>

        `;

        bindBar(section);

        const play = document.getElementById("placementPlay");

        const note = document.getElementById("placementPlayerNote");

        if (play && canSpeak) {

            play.addEventListener("click", () => {

                if (item.plays <= 0) return;

                item.plays -= 1;

                play.classList.add("playing");

                if (note) note.textContent = t("p2.listening.plays", { n: item.plays });

                if (item.plays <= 0) {

                    play.disabled = true;

                    play.classList.add("is-spent");

                }

                const options = { button: play };

                const ok = item.lines && item.lines.length

                    ? Speech.speakLines(item.lines, "en-US", options)

                    : Speech.speakText(script, "en-US", options);

                if (!ok) showToast(t("p2.listening.novoice"), "warning");

            });

        }

        target.querySelectorAll("[data-option]").forEach(button => {

            button.addEventListener("click", () => {

                state.answers[item.uid] = Number(button.dataset.option);

                target.querySelectorAll("[data-option]").forEach(other => {

                    const on = other === button;

                    other.classList.toggle("is-chosen", on);

                    other.setAttribute("aria-pressed", String(on));

                });

                const next = document.getElementById("placementNext");

                if (next) next.disabled = false;

            });

        });

        const next = document.getElementById("placementNext");

        if (next) next.addEventListener("click", () => {

            if (state.answers[item.uid] === undefined) return;

            advance();

        });

    }

    /* ======================================================
       Scoring
    ====================================================== */

    function sectionOf(key) {

        if (!state) return { items: [], key, minutes: 0 };

        return state.sections.find(section => section.key === key) || { items: [], key, minutes: 0 };

    }

    function scoreOf() {

        const sections = {};

        const bands = {};

        LEVELS.forEach(level => { bands[level] = { right: 0, total: 0 }; });

        function note(level, correct) {

            if (!bands[level]) return;

            bands[level].total += 1;

            if (correct) bands[level].right += 1;

        }

        const vocab = { right: 0, total: 0, answered: 0 };

        sectionOf("vocabulary").items.forEach(item => {

            const chosen = state.answers[item.uid];

            const correct = chosen === item.answer;

            vocab.total += 1;

            if (chosen !== undefined) vocab.answered += 1;

            if (correct) vocab.right += 1;

            note(item.level, correct);

        });

        const grammar = { right: 0, total: 0, answered: 0 };

        sectionOf("grammar").items.forEach(passage => {

            passage.blanks.forEach((blank, index) => {

                const chosen = passage.chosen[index];

                const correct = chosen === blank.answer;

                grammar.total += 1;

                if (chosen > -1) grammar.answered += 1;

                if (correct) grammar.right += 1;

                note(passage.level, correct);

            });

        });

        const reading = { right: 0, total: 0, answered: 0 };

        sectionOf("reading").items.forEach(item => {

            const chosen = state.answers[item.uid];

            const correct = chosen === item.answer;

            reading.total += 1;

            if (chosen !== undefined) reading.answered += 1;

            if (correct) reading.right += 1;

            note(item.level, correct);

        });

        const listening = { right: 0, total: 0, answered: 0 };

        sectionOf("listening").items.forEach(item => {

            const chosen = state.answers[item.uid];

            const correct = chosen === item.answer;

            listening.total += 1;

            if (chosen !== undefined) listening.answered += 1;

            if (correct) listening.right += 1;

            note(item.level, correct);

        });

        sections.vocabulary = vocab;

        sections.grammar = grammar;

        sections.reading = reading;

        sections.listening = listening;

        const total = vocab.total + grammar.total + reading.total + listening.total;

        const right = vocab.right + grammar.right + reading.right + listening.right;

        const percent = total ? Math.round((right / total) * 100) : 0;

        // The level the raw score points to.
        let candidate = null;

        if (percent >= 95) candidate = "C2";

        else if (percent >= 85) candidate = "C1";

        else if (percent >= 70) candidate = "B2";

        else if (percent >= 55) candidate = "B1";

        else if (percent >= 40) candidate = "A2";

        else if (percent >= 25) candidate = "A1";

        // Every band up to the claimed level has to be passed too: a
        // placement, not a lucky guess. If A1 itself is not passed,
        // there is no level to claim.
        let cap = null;

        for (const level of LEVELS) {

            const band = bands[level];

            if (band.total < 3) break;

            if (band.right / band.total >= 0.5) cap = level;

            else break;

        }

        const level = cap === null

            ? null

            : LEVELS[Math.min(candidate === null ? 0 : LEVELS.indexOf(candidate), LEVELS.indexOf(cap))];

        return { sections, bands, total, right, percent, level, cap, candidate, mode: state ? state.mode : "full" };

    }

    function finish() {

        if (!state || state.done || state.cancelled) return;

        state.done = true;

        setHeader(null);

        stopTimer();

        if (typeof PlacementFocus !== "undefined") PlacementFocus.stop();

        markSeen({

            vocabulary: sectionOf("vocabulary").items.map(item => item.id),

            grammar: sectionOf("grammar").items.map(item => item.id),

            // the paper is drawn by passage, so the passage is what is remembered
            reading: sectionOf("reading").items.map(item => item.passageId),

            listening: sectionOf("listening").items.map(item => item.id)

        });

        const score = scoreOf();

        // The level is saved for the rest of the app: the daily five
        // words come from this level and the one above it.
        if (typeof saveLevelResult === "function") saveLevelResult(score.level);

        /* التقرير والخطة بيتبنوا على نتيجة كل مهارة، مش على المستوى بس */
        if (window.LevelReport) LevelReport.save(score);

        // The level belongs to the Google account, so the quiz and the
        // daily words follow the learner onto another device.
        if (window.AccountLevel) AccountLevel.saveLevel(score.level, score.right);

        // The companion pays out for finishing the placement test, once.
        if (window.CECompanion && CECompanion.awardPlacement) CECompanion.awardPlacement();

        renderResult(score);

    }

    function focusFor(score) {

        const list = [];

        const order = state.sections.map(section => section.key);

        const weak = order

            .map(key => ({ key, part: score.sections[key] }))

            .filter(entry => entry.part.total > 0)

            .map(entry => ({ key: entry.key, ratio: entry.part.right / entry.part.total }))

            .sort((a, b) => a.ratio - b.ratio);

        weak.slice(0, 2).forEach(entry => {

            if (entry.ratio < 0.75) list.push(t("p2.focus." + entry.key));

        });

        const ceiling = score.level ? LEVELS.indexOf(score.level) : -1;

        const weakestBand = LEVELS

            .filter(level => score.bands[level].total >= 3 && LEVELS.indexOf(level) <= ceiling)

            .map(level => ({ level, ratio: score.bands[level].right / score.bands[level].total }))

            .sort((a, b) => a.ratio - b.ratio)[0];

        if (weakestBand && weakestBand.ratio < 0.7) {

            list.push(t("p2.focus.band", { level: weakestBand.level }));

        }

        if (!list.length) list.push(t("p2.focus.keep"));

        if (score.level) {

            const steps = t("placement.focus." + score.level).split("|");

            if (steps.length) list.push(steps[0]);

        }

        return list.slice(0, 4);
    }

    function renderResult(score) {

        const target = box();

        if (!target) return;

        const below = !score.level;

        const rows = state.sections.map(section => section.key).map(key => {

            const part = score.sections[key];

            const value = part.total ? Math.round((part.right / part.total) * 100) : 0;

            return `

                <div class="placement-row p2-row">

                    <span class="placement-row-code p2-row-name">${escapeHtml(t("p2.section." + key))}</span>

                    <span class="placement-row-bar"><span style="width:${value}%"></span></span>

                    <span class="placement-row-value">${part.right}/${part.total} · ${value}%</span>

                </div>`;

        }).join("");

        const bandRows = LEVELS.map(level => {

            const band = score.bands[level];

            if (!band.total) return "";

            const value = Math.round((band.right / band.total) * 100);

            const current = score.level === level;

            return `

                <div class="placement-row p2-band${current ? " is-current" : ""}">

                    <span class="placement-row-code">${escapeHtml(level)}</span>

                    <span class="placement-row-bar"><span style="width:${value}%"></span></span>

                    <span class="placement-row-value">${band.right}/${band.total}</span>

                </div>`;

        }).join("");

        target.innerHTML = `

            <div class="placement-result p2-result">

                <p class="p2-eyebrow">${escapeHtml(t("p2.result.title"))}</p>

                ${score.mode === "short" ? `<p class="p2-preliminary"><i class="fa-solid fa-circle-info" aria-hidden="true"></i> ${escapeHtml(t("exam.short.preliminary"))}</p>` : ""}

                ${below ? `

                <div class="placement-level placement-level-below">

                    <span class="placement-level-code">${escapeHtml(t("placement.level.below"))}</span>

                </div>

                <p class="placement-below-line">${escapeHtml(t("placement.below.line"))}</p>` : `

                <div class="placement-level level-${score.level.toLowerCase()}">

                    <span class="placement-level-code">${escapeHtml(score.level)}</span>

                    <span class="placement-level-name">${escapeHtml(t("placement.level." + score.level))}</span>

                </div>`}

                <p class="p2-overall">

                    <span class="p2-overall-number">${score.percent}%</span>

                    <span class="p2-overall-detail">${escapeHtml(t("placement.score", {

                        right: score.right,

                        total: score.total,

                        percent: score.percent

                    }))}</span>

                </p>

                <h3 class="p2-block-title">${escapeHtml(t("p2.result.bySection"))}</h3>

                <div class="placement-breakdown">${rows}</div>

                <h3 class="p2-block-title">${escapeHtml(t("p2.result.byBand"))}</h3>

                <div class="placement-breakdown p2-bands">${bandRows}</div>

                <p class="hint">${escapeHtml(t("p2.result.floor"))}</p>

                ${score.level ? `<p class="hint p2-daily-note">${escapeHtml(t("p2.result.daily", {

                    levels: Daily.pickLevels().join(" · ")

                }))}</p>` : ""}

                <div class="placement-next-steps">

                    <strong>${escapeHtml(t("placement.focus.title"))}</strong>

                    <ul>${focusFor(score).map(item => "<li>" + escapeHtml(item) + "</li>").join("")}</ul>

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

    /* ======================================================
       Public
    ====================================================== */

    function mount() {

        // A cancelled attempt stays cancelled: no section, no clock.
        if (state && state.cancelled && !state.done) {

            renderCancelled();

            return;
        }

        // A run in progress survives a redraw (a language switch, for
        // example): the same screen comes back with its clock running.
        if (state && !state.done) {

            if (typeof PlacementFocus !== "undefined") PlacementFocus.refresh();

            const section = currentSection();

            if (!section) {

                renderIntro();

                return;
            }

            if (section.phase === "intro") renderSectionIntro();

            else if (section.phase === "ended") renderSectionEnd();

            else {

                startTimer();

                renderItem();
            }

            return;
        }

        stopTimer();

        // a finished test keeps its result when the language changes
        if (state && state.done) {

            renderResult(scoreOf());

            return;

        }

        state = null;

        renderIntro();

    }

    function stop() {

        stopTimer();

        if (typeof Speech !== "undefined") Speech.stop();

        if (typeof PlacementFocus !== "undefined") PlacementFocus.stop();

        state = null;

    }

    /* The clock of the section on screen, for the focus warning. */
    function clock() {

        const section = currentSection();

        if (!state || !section || section.phase !== "items") return "";

        return clockText();

    }

    return { mount, stop, clock };

})();

/* ==========================================================
   End of placement.js
========================================================== */
