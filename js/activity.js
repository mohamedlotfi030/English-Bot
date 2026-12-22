"use strict";

/* ==========================================================
   English-Bot — activity.js
   A day-by-day record of what the learner actually did:
   which words they looked at, which they searched for, and
   which ones they got wrong. Everything the profile shows
   comes from here, so nothing on that page is an estimate.

   Shape (localStorage "eb.activity.v1"):
   {
     v: 1,
     days: {
       "2026-12-22": {
         seen:    ["word", ...],          // words opened in the dictionary
         searched:["word", ...],          // words typed into a search box
         wrong:   [{ word, at, from }],   // quiz / checker mistakes
       }
     }
   }

   Each list is capped per day so the store cannot grow without
   limit; the cap drops the oldest entries first.
========================================================== */

const Activity = (() => {

    const KEY = "eb.activity.v1";

    const MAX_PER_LIST = 200;

    const KEEP_DAYS = 120;

    function dayKey(date) {

        const d = date instanceof Date ? date : new Date();

        const month = String(d.getMonth() + 1).padStart(2, "0");

        const day = String(d.getDate()).padStart(2, "0");

        return d.getFullYear() + "-" + month + "-" + day;
    }

    function blank() { return { v: 1, days: {} }; }

    function read() {

        try {

            const raw = localStorage.getItem(KEY);

            if (!raw) return blank();

            const data = JSON.parse(raw);

            if (!data || typeof data !== "object" || !data.days || typeof data.days !== "object") return blank();

            return data;
        }

        catch (error) { return blank(); }
    }

    function write(data) {

        try { localStorage.setItem(KEY, JSON.stringify(data)); return true; }

        catch (error) { return false; }
    }

    function trimDays(data) {

        const keys = Object.keys(data.days).sort();

        while (keys.length > KEEP_DAYS) {

            delete data.days[keys.shift()];
        }

        return data;
    }

    function day(data, key) {

        if (!data.days[key]) data.days[key] = { seen: [], searched: [], wrong: [] };

        const entry = data.days[key];

        if (!Array.isArray(entry.seen)) entry.seen = [];

        if (!Array.isArray(entry.searched)) entry.searched = [];

        if (!Array.isArray(entry.wrong)) entry.wrong = [];

        return entry;
    }

    function clean(word) { return String(word == null ? "" : word).trim().toLowerCase(); }

    function addUnique(list, word) {

        if (!word) return false;

        if (list.indexOf(word) > -1) return false;

        list.push(word);

        while (list.length > MAX_PER_LIST) list.shift();

        return true;
    }

    /* A word the learner opened in the dictionary. */
    function seen(word) {

        const value = clean(word);

        if (!value) return false;

        const data = read();

        const changed = addUnique(day(data, dayKey()).seen, value);

        if (changed) write(trimDays(data));

        return changed;
    }

    /* A word the learner typed into a search. */
    function searched(word) {

        const value = clean(word);

        if (!value) return false;

        const data = read();

        const changed = addUnique(day(data, dayKey()).searched, value);

        if (changed) write(trimDays(data));

        return changed;
    }

    /* A word the learner got wrong, with where it came from. */
    function wrong(word, from) {

        const value = clean(word);

        if (!value) return false;

        const data = read();

        const entry = day(data, dayKey());

        entry.wrong.push({ word: value, at: new Date().toISOString(), from: String(from || "quiz") });

        while (entry.wrong.length > MAX_PER_LIST) entry.wrong.shift();

        write(trimDays(data));

        return true;
    }

    /* What the learner did today (or on a given day). */
    function forDay(key) {

        const data = read();

        const entry = data.days[key || dayKey()];

        return {
            key: key || dayKey(),
            seen: entry ? entry.seen.slice() : [],
            searched: entry ? entry.searched.slice() : [],
            wrong: entry ? entry.wrong.slice() : []
        };
    }

    /* Every day we recorded, newest first. */
    function days() {

        const data = read();

        return Object.keys(data.days).sort().reverse().map(key => {

            const entry = data.days[key];

            return {
                key: key,
                seen: entry.seen.length,
                searched: entry.searched.length,
                wrong: entry.wrong.length
            };
        });
    }

    /* Totals across everything recorded, for the profile header. */
    function totals() {

        const data = read();

        const seenSet = new Set();

        const searchedSet = new Set();

        let wrongCount = 0;

        Object.keys(data.days).forEach(key => {

            const entry = data.days[key];

            entry.seen.forEach(word => seenSet.add(word));

            entry.searched.forEach(word => searchedSet.add(word));

            wrongCount += entry.wrong.length;
        });

        return { seen: seenSet.size, searched: searchedSet.size, wrong: wrongCount, days: Object.keys(data.days).length };
    }

    /* The words that keep coming back as mistakes, worst first. */
    /* ---------- the daily quiz ---------- */

    /* One result per day: the score of the five, and which ones missed. */
    function daily(score, total, answers) {

        const data = read();

        const key = dayKey();

        if (!data.days[key]) data.days[key] = { seen: [], searched: [], wrong: [] };

        data.days[key].daily = {

            score: Number(score) || 0,

            total: Number(total) || 0,

            at: new Date().toISOString(),

            answers: Array.isArray(answers) ? answers.map(item => ({ word: item.word, ok: !!item.ok })) : []
        };

        trimDays(data);

        return write(data);
    }

    function dailyResult(key) {

        const day = read().days[key || dayKey()];

        return (day && day.daily) ? day.daily : null;
    }

    /* The best five-question score so far, as a fraction. */
    function bestDaily() {

        const days = read().days;

        let best = null;

        Object.keys(days).forEach(key => {

            const item = days[key].daily;

            if (!item || !item.total) return;

            if (!best || (item.score / item.total) > (best.score / best.total)) {

                best = { score: item.score, total: item.total, day: key };
            }
        });

        return best;
    }

    function mistakes(limit) {

        const data = read();

        const counts = new Map();

        Object.keys(data.days).forEach(key => {

            data.days[key].wrong.forEach(item => {

                const current = counts.get(item.word) || { word: item.word, count: 0, from: item.from, last: item.at };

                current.count += 1;

                current.last = item.at;

                counts.set(item.word, current);
            });
        });

        return [...counts.values()]
            .sort((a, b) => b.count - a.count || String(b.last).localeCompare(String(a.last)))
            .slice(0, limit || 20);
    }

    function clear() {

        try { localStorage.removeItem(KEY); return true; }

        catch (error) { return false; }
    }

    return { seen, searched, wrong, forDay, days, totals, mistakes, daily, dailyResult, bestDaily, clear, dayKey };

})();

window.Activity = Activity;
