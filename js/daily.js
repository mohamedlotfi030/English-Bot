/* ==========================================================
   English-Bot
   daily.js
   "5 words today" and the day streak on the Home page.

   The five words come from the learner's own level and the level
   above it, taken from the saved level test result. Until that
   test has been taken there are no words: the card asks for the
   test instead. They are picked from the date itself, so the
   same five words come back after a reload, and new words arrive
   tomorrow. A retake changes the level for the next day's five;
   the words already marked today stay marked.

   The streak counts days on which words were marked. It does not
   start before the level test, because there are no words to
   mark until then, and it does not break on those days either.

   Everything is kept in localStorage: the five words, which ones
   are marked, and the streak. No network, no account.
========================================================== */

"use strict";

const Daily = (() => {

    const COUNT = 5;

    const LEVELS = ["A1", "A2", "B1", "B2", "C1"];

    /* Words that ship with an Arabic meaning (window.CORE_WORDS)
       are preferred, so the card still explains itself offline. */

    let posIndex = null;

    function data() {

        return (typeof window.VOCAB_DATA === "object" && window.VOCAB_DATA) || { levels: {} };
    }

    function coreTable() {

        return (typeof window.CORE_WORDS === "object" && window.CORE_WORDS) || {};
    }

    function posOf(word) {

        if (!posIndex) {

            posIndex = {};

            const levels = data().levels || {};

            Object.keys(levels).forEach(level => {

                levels[level].forEach(item => {

                    if (!posIndex[item[0]]) posIndex[item[0]] = item[1];

                });
            });
        }

        return posIndex[String(word || "").toLowerCase()] || "";
    }

    /** The saved level test result, or null when no test has been taken. */
    function levelResult() {

        if (typeof getLevelResult !== "function") return null;

        return getLevelResult();
    }

    function levelKnown() {

        return !!levelResult();
    }

    /** The learner's level, plus the level above it. */
    function pickLevels() {

        const result = levelResult();

        if (!result) return [];

        // The word list stops at C1, so a C2 result practises C1 words.
        const pick = LEVELS.indexOf(result.pick) > -1 ? result.pick : "C1";

        const index = LEVELS.indexOf(pick);

        const list = [pick];

        if (index > -1 && LEVELS[index + 1]) list.push(LEVELS[index + 1]);

        return list;
    }

    /** Words from the learner's level and the level above it. */
    function pool() {

        const levels = data().levels || {};

        const list = [];

        pickLevels().forEach(level => {

            (levels[level] || []).forEach(item => {

                list.push({ word: item[0], level });

            });
        });

        return list;
    }

    /* A small deterministic generator: the same day gives the
       same words, a different day gives different ones. */

    function seedFrom(text) {

        let seed = 2166136261;

        for (let index = 0; index < text.length; index += 1) {

            seed ^= text.charCodeAt(index);

            seed = Math.imul(seed, 16777619);
        }

        return seed >>> 0;
    }

    function generator(seed) {

        let state = seed || 1;

        return function next() {

            state |= 0;

            state = (state + 0x6D2B79F5) | 0;

            let value = Math.imul(state ^ (state >>> 15), 1 | state);

            value = (value + Math.imul(value ^ (value >>> 7), 61 | value)) ^ value;

            return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
        };
    }

    function takeSome(list, count, random) {

        const copy = list.slice();

        const picked = [];

        while (copy.length && picked.length < count) {

            const index = Math.floor(random() * copy.length);

            picked.push(copy.splice(index, 1)[0]);
        }

        return picked;
    }

    /** The five words for a given day key: 3 from the learner's level, 2 above. */
    function pickWords(dayKey) {

        const levels = pickLevels();

        if (!levels.length) return [];

        const random = generator(seedFrom("englishbot-" + dayKey));

        const core = coreTable();

        const split = levels.length > 1 ? [3, COUNT - 3] : [COUNT];

        const chosen = [];

        levels.forEach((level, index) => {

            const list = ((data().levels || {})[level] || [])

                .map(item => ({ word: item[0], level }))

                .filter(item => !chosen.some(picked => picked.word === item.word));

            const want = split[index] || 0;

            // Words with a written Arabic meaning come first, so the
            // card still explains itself offline.
            const withMeaning = list.filter(item => core[item.word]);

            const picked = takeSome(withMeaning, Math.min(want, withMeaning.length), random);

            if (picked.length < want) {

                const rest = list.filter(item => !core[item.word]);

                takeSome(rest, want - picked.length, random).forEach(item => picked.push(item));

            }

            picked.forEach(item => chosen.push(item));

        });

        // If a level was short, top up from anything left in either level.
        if (chosen.length < COUNT) {

            const spare = pool().filter(item => !chosen.some(picked => picked.word === item.word));

            takeSome(spare, COUNT - chosen.length, random).forEach(item => chosen.push(item));

        }

        return chosen.map(item => ({ word: item.word, level: item.level, pos: posOf(item.word) }));

    }

    /**
     * Today's state: which day it belongs to, the five words and the
     * ones already marked. Rebuilt when the day changes.
     */
    function today() {

        const day = localDayKey();

        if (!levelKnown()) {

            return { day, words: [], known: [], locked: true };

        }

        let state = getDailyState();

        if (state && state.day === day && state.words.length) {

            return state;
        }

        state = {

            day,

            words: pickWords(day),

            known: []

        };

        saveDailyState(state);

        return state;
    }

    /**
     * Count today's visit in the streak. Called once per start, so a
     * reload on the same day does not add a second day.
     */
    function touchStreak() {

        // No level test, no words, no streak: the streak counts days
        // on which words were marked.
        if (!levelKnown()) return currentStreak();

        const day = localDayKey();

        const streak = getStreak();

        if (streak.lastDay === day) {

            return streak;
        }

        const count = streak.lastDay === previousDayKey() ? streak.count + 1 : 1;

        const next = {

            count,

            best: Math.max(streak.best || 0, count),

            lastDay: day

        };

        saveStreak(next);

        return next;
    }

    /** The streak as it should be shown today (no side effects). */
    function currentStreak() {

        const streak = getStreak();

        const day = localDayKey();

        if (streak.lastDay === day) {

            return streak;
        }

        if (streak.lastDay === previousDayKey()) {

            return { count: streak.count, best: streak.best, lastDay: streak.lastDay, keepable: true };
        }

        return { count: 0, best: streak.best, lastDay: streak.lastDay, expired: !!streak.lastDay };
    }

    function isKnown(word) {

        const state = today();

        return state.known.indexOf(word) > -1;
    }

    function toggleKnown(word) {

        const state = today();

        if (state.locked) return state;

        const index = state.known.indexOf(word);

        if (index > -1) state.known.splice(index, 1);

        else state.known.push(word);

        saveDailyState(state);

        // Marking a word is what counts for the streak.
        if (index === -1) touchStreak();

        return state;
    }

    /** Rebuild today's five words from scratch (the "pick again" link). */
    function reshuffle() {

        const day = localDayKey();

        const state = { day, words: pickWords(day + "#" + Date.now()), known: [] };

        saveDailyState(state);

        return state;
    }

    function streakLabel(streak) {

        if (!streak.count) return I18N.t("daily.streak_none");

        return streak.count === 1 ? I18N.t("daily.streak_one") : I18N.t("daily.streak");

    }

    return {

        today,

        touchStreak,

        currentStreak,

        isKnown,

        toggleKnown,

        reshuffle,

        streakLabel,

        levelKnown,

        pickLevels,

        COUNT

    };

})();

/* ==========================================================
   End of daily.js
========================================================== */
