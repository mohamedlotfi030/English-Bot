/* ==========================================================
   English-Bot
   storage.js
   Version 1.1
========================================================== */

"use strict";

/* ==========================================================
   Storage Keys
========================================================== */

const STORAGE_KEYS = Object.freeze({

    HISTORY: "englishbot_history",

    FAVORITES: "englishbot_favorites",

    SETTINGS: "englishbot_settings",

    VOCABULARY: "englishbot_vocabulary",

    RECENT_SEARCHES: "englishbot_recent_searches",

    PHRASES: "englishbot_phrases",

    DAILY: "englishbot_daily",

    STREAK: "englishbot_streak",

    QUIZ_BEST: "englishbot_quiz_best",

    LEVEL: "englishbot_level"

});

/* ==========================================================
   Generic Storage Functions
========================================================== */

/**
 * Save any value to localStorage
 * @param {string} key
 * @param {*} value
 * @returns {boolean}
 */

function saveData(key, value){

    try{

        localStorage.setItem(

            key,

            JSON.stringify(value)

        );

        return true;

    }

    catch(error){

        console.error("Storage Error:", error);

        return false;

    }

}

/**
 * Load data from localStorage
 * @param {string} key
 * @param {*} defaultValue
 * @returns {*}
 */

function loadData(key, defaultValue = null){

    try{

        const data = localStorage.getItem(key);

        if(data === null){

            return defaultValue;

        }

        return JSON.parse(data);

    }

    catch(error){

        console.error("Storage Error:", error);

        return defaultValue;

    }

}

/**
 * Remove one key
 * @param {string} key
 * @returns {boolean}
 */

function removeData(key){

    try{

        localStorage.removeItem(key);

        return true;

    }

    catch(error){

        console.error("Storage Error:", error);

        return false;

    }

}

/**
 * Clear all English-Bot data
 * @returns {boolean}
 */

function clearAllData(){

    try{

        // every key this app writes starts with englishbot_ : history,

        // favorites, settings, the vocabulary level, the contact cooldown,

        // the AI answers cache and the dictionary cache

        Object.keys(localStorage)

            .filter(key => key.indexOf("englishbot_") === 0)

            .forEach(key => localStorage.removeItem(key));

        return true;

    }

    catch(error){

        console.error("Storage Error:", error);

        return false;

    }

}

/* ==========================================================
   History Functions
========================================================== */

const MAX_HISTORY_ITEMS = 100;

/**
 * Save grammar history
 * @param {string} sentence
 */

function saveHistory(sentence){

    if(typeof sentence !== "string" || !sentence.trim()){

        return false;

    }

    sentence = sentence.trim();

    let history = loadData(

        STORAGE_KEYS.HISTORY,

        []

    );

    history.unshift({

        id: Date.now(),

        text: sentence,

        createdAt: new Date().toISOString()

    });

    if(history.length > MAX_HISTORY_ITEMS){

        history = history.slice(

            0,

            MAX_HISTORY_ITEMS

        );

    }

    return saveData(

        STORAGE_KEYS.HISTORY,

        history

    );

}

/**
 * Get history
 */

function getHistory(){

    return loadData(

        STORAGE_KEYS.HISTORY,

        []

    );

}

/**
 * Clear history
 */

function clearHistory(){

    return removeData(

        STORAGE_KEYS.HISTORY

    );

}
/* ==========================================================
   Favorite Words
========================================================== */

/**
 * Get favorites
 * @returns {Array}
 */

function getFavorites(){

    return loadData(

        STORAGE_KEYS.FAVORITES,

        []

    );

}

/**
 * Check favorite
 * @param {string} word
 * @returns {boolean}
 */

function isFavorite(word){

    if(typeof word !== "string"){

        return false;

    }

    word = word.trim().toLowerCase();

    return getFavorites().some(

        item =>

            typeof item === "string" &&

            item.toLowerCase() === word

    );

}

/**
 * Add favorite
 * @param {string} word
 * @returns {boolean}
 */

function addFavorite(word){

    if(typeof word !== "string" || !word.trim()){

        return false;

    }

    word = word.trim();

    let favorites = getFavorites();

    if(

        !favorites.some(

            item =>

                item.toLowerCase() === word.toLowerCase()

        )

    ){

        favorites.unshift(word);

    }

    const saved = saveData(

        STORAGE_KEYS.FAVORITES,

        favorites

    );

    if (saved) {

        claimWordCoins(word);

    }

    return saved;

}

/* ==========================================================
   عملات الكلمات
   كل كلمة جديدة بيحفظها التلميذ = عملة واحدة، والسقف اليومي
   وقاعدة المستوى بيتحسبوا في السيرفر مش هنا.
========================================================== */

function wordLevelOf(word) {

    try {

        const data = window.VOCAB_DATA;

        if (!data || !data.levels) return "";

        const target = String(word || "").trim().toLowerCase();

        const levels = ["A1", "A2", "B1", "B2", "C1"];

        for (let i = 0; i < levels.length; i++) {

            const list = data.levels[levels[i]] || [];

            for (let j = 0; j < list.length; j++) {

                if (String(list[j][0]).toLowerCase() === target) return levels[i];

            }

        }

    }

    catch (error) { /* offline */ }

    return "";

}

function claimWordCoins(word) {

    try {

        const url = String((window.EB_CONFIG || {}).adminApiUrl || "");

        const cred = (window.Auth && Auth.credential) ? (Auth.credential() || "") : "";

        if (!url || !cred) return;

        fetch(url, {

            method: "POST",

            headers: { "Content-Type": "text/plain;charset=utf-8" },

            body: JSON.stringify({

                action: "wordReward",

                word: word,

                wordLevel: wordLevelOf(word),

                credential: cred

            })

        }).catch(() => {});

    }

    catch (error) { /* offline */ }

}

/**
 * Remove favorite
 * @param {string} word
 * @returns {boolean}
 */

function removeFavorite(word){

    if(typeof word !== "string"){

        return false;

    }

    word = word.trim().toLowerCase();

    let favorites = getFavorites();

    favorites = favorites.filter(

        item => item.toLowerCase() !== word

    );

    return saveData(

        STORAGE_KEYS.FAVORITES,

        favorites

    );

}

/**
 * Toggle favorite
 * @param {string} word
 */

function toggleFavorite(word){

    if(isFavorite(word)){

        return removeFavorite(word);

    }

    return addFavorite(word);

}

/* ==========================================================
   Settings
========================================================== */

const DEFAULT_SETTINGS = Object.freeze({

    theme:"light",

    accent:"blue",

    pronunciation:"en-US",

    speechRate:1,

    autoSpeak:false,

    saveHistory:true,

    saveFavorites:true

});

/**
 * Save application settings
 * @param {Object} settings
 * @returns {boolean}
 */

function saveSettings(settings){

    if(typeof settings !== "object" || settings === null){

        return false;

    }

    return saveData(

        STORAGE_KEYS.SETTINGS,

        settings

    );

}

/**
 * Load application settings
 * @returns {Object}
 */

function loadSettings(){

    return {

        ...DEFAULT_SETTINGS,

        ...loadData(

            STORAGE_KEYS.SETTINGS,

            {}

        )

    };

}

/* ==========================================================
   Recent Searches
========================================================== */

const MAX_RECENT_SEARCHES = 20;

/**
 * Save searched word
 * @param {string} word
 */

function saveRecentSearch(word){

    if(typeof word !== "string" || !word.trim()){

        return false;

    }

    word = word.trim();

    let searches = loadData(

        STORAGE_KEYS.RECENT_SEARCHES,

        []

    );

    searches = searches.filter(

        item =>

            item.toLowerCase() !== word.toLowerCase()

    );

    searches.unshift(word);

    if(searches.length > MAX_RECENT_SEARCHES){

        searches = searches.slice(

            0,

            MAX_RECENT_SEARCHES

        );

    }

    return saveData(

        STORAGE_KEYS.RECENT_SEARCHES,

        searches

    );

}

/**
 * Get searched words
 */

function getRecentSearches(){

    return loadData(

        STORAGE_KEYS.RECENT_SEARCHES,

        []

    );

}

/**
 * Clear searched words
 */

function clearRecentSearches(){

    return removeData(

        STORAGE_KEYS.RECENT_SEARCHES

    );

}

/* ==========================================================
   My phrases  (corrected sentences the learner keeps)
========================================================== */

const MAX_PHRASES = 200;

/**
 * Get saved phrases, newest first.
 * @returns {Array<{id:number,text:string,original:string,createdAt:string}>}
 */

function getPhrases(){

    const list = loadData(STORAGE_KEYS.PHRASES, []);

    return Array.isArray(list) ? list : [];

}

/**
 * Save a corrected sentence.
 * @param {string} text  the corrected sentence
 * @param {string} [original] what the learner first typed
 * @returns {{ok:boolean, duplicate?:boolean}}
 */

function savePhrase(text, original){

    if(typeof text !== "string" || !text.trim()){

        return { ok:false };

    }

    const clean = text.trim();

    const typed = typeof original === "string" ? original.trim() : "";

    let phrases = getPhrases();

    if(phrases.some(item => String(item.text).toLowerCase() === clean.toLowerCase())){

        return { ok:true, duplicate:true };

    }

    phrases.unshift({

        id: Date.now(),

        text: clean,

        original: typed && typed.toLowerCase() !== clean.toLowerCase() ? typed : "",

        createdAt: new Date().toISOString()

    });

    if(phrases.length > MAX_PHRASES){

        phrases = phrases.slice(0, MAX_PHRASES);

    }

    return { ok: saveData(STORAGE_KEYS.PHRASES, phrases) };

}

/**
 * Remove one phrase by id.
 * @param {number} id
 */

function removePhrase(id){

    const phrases = getPhrases().filter(item => Number(item.id) !== Number(id));

    return saveData(STORAGE_KEYS.PHRASES, phrases);

}

function clearPhrases(){

    return removeData(STORAGE_KEYS.PHRASES);

}

/* ==========================================================
   5 words a day + the day streak
========================================================== */

/** Local calendar day as YYYY-MM-DD (not UTC: a streak follows the device). */

/* ==========================================================
   Level test result
   The level is saved so the rest of the app can use it: the
   daily five words come from this level and the one above it.
   "level" is what the result screen claimed, and may be empty
   (below A1). "pick" is the level the words are drawn from,
   which is never higher than A1 until a test is passed.
========================================================== */

/**
 * @returns {{level:string, pick:string, at:number}|null}
 */
function getLevelResult(){

    const value = loadData(STORAGE_KEYS.LEVEL, null);

    if (!value || typeof value !== "object") return null;

    if (!value.pick) return null;

    return value;

}

/**
 * Save the level from a finished test.
 * @param {string|null} level  "A1".."C2", or null/"" for below A1
 * @returns {{level:string, pick:string, at:number}}
 */
function saveLevelResult(level){

    const clean = String(level || "").toUpperCase();

    const value = {

        level: clean,

        // Below A1 still has to start somewhere: A1 words.
        pick: clean || "A1",

        at: Date.now()

    };

    saveData(STORAGE_KEYS.LEVEL, value);

    return value;

}

function clearLevelResult(){

    removeData(STORAGE_KEYS.LEVEL);

}

function localDayKey(date){

    const value = date instanceof Date ? date : new Date();

    const year = value.getFullYear();

    const month = String(value.getMonth() + 1).padStart(2, "0");

    const day = String(value.getDate()).padStart(2, "0");

    return year + "-" + month + "-" + day;

}

/* ----------------------------------------------------------
   Streak: a day counts only when something real was done.
   Grammar check, quiz answer, word marked, level-test section.
---------------------------------------------------------- */

/** Mark today as an active day. Safe to call many times a day. */
function recordActivity(kind){

    const day = localDayKey();

    const state = getStreak();

    const days = Object.assign({}, state.days || {});

    days[day] = true;

    // Keep the map small: two months is more than the week view needs.
    const keys = Object.keys(days).sort();

    while (keys.length > 62) delete days[keys.shift()];

    const count = state.lastDay === day
        ? Math.max(state.count || 1, 1)
        : (state.lastDay === previousDayKey() ? (state.count || 0) + 1 : 1);

    const next = {

        count,

        best: Math.max(state.best || 0, count),

        lastDay: day,

        days,

        lastKind: String(kind || "")

    };

    saveStreak(next);

    return next;

}

/** The streak as the screens show it today, with the last seven days. */
function streakSummary(){

    const state = getStreak();

    const today = localDayKey();

    const yesterday = previousDayKey();

    const days = state.days || {};

    const week = [];

    for (let back = 6; back >= 0; back -= 1) {

        const date = new Date();

        date.setDate(date.getDate() - back);

        const key = localDayKey(date);

        week.push({ day: key, active: !!days[key] || (key === today && state.lastDay === today) });

    }

    const activeToday = state.lastDay === today || !!days[today];

    const keepable = !activeToday && state.lastDay === yesterday;

    const count = activeToday ? Math.max(state.count || 0, 1) : (keepable ? (state.count || 0) : 0);

    return {

        count,

        best: Math.max(state.best || 0, count),

        week,

        activeToday,

        keepable

    };

}

/** Yesterday's key, so a streak can be compared with today. */
function previousDayKey(date){

    const value = date instanceof Date ? new Date(date.getTime()) : new Date();

    value.setDate(value.getDate() - 1);

    return localDayKey(value);

}

function getDailyState(){

    const state = loadData(STORAGE_KEYS.DAILY, null);

    if(!state || typeof state !== "object" || !Array.isArray(state.words)){

        return null;

    }

    return state;

}

function saveDailyState(state){

    return saveData(STORAGE_KEYS.DAILY, state);

}

/* الستريك بيتخزن لكل حساب لوحده: حساب جديد يفتح بستريك صفر حتى لو
   نفس المتصفح استخدمه حد قبله. لو مفيش حساب مسجل، بيتخزن تحت "guest". */
function streakStoreKey(){

    let who = "guest";

    try{

        const who2 = window.Auth && window.Auth.current && window.Auth.current();

        if(who2 && who2.email) who = String(who2.email).toLowerCase();

    }

    catch(error){ /* مش مسجل دخول */ }

    return STORAGE_KEYS.STREAK + "::" + who;

}

function getStreak(){

    const state = loadData(streakStoreKey(), null);

    if(!state || typeof state !== "object"){

        return { count:0, best:0, lastDay:"" };

    }

    return {

        count: Number(state.count) || 0,

        best: Number(state.best) || 0,

        lastDay: typeof state.lastDay === "string" ? state.lastDay : "",

        /* الأيام نفسها لازم ترجع، وإلا كل يوم جديد بيمسح خريطة الأيام
           اللي قبلها والشكل الأسبوعي يفضل فاضي */
        days: (state.days && typeof state.days === "object") ? state.days : {}

    };

}

function saveStreak(state){

    return saveData(streakStoreKey(), state);

}

function getQuizBest(){

    const state = loadData(STORAGE_KEYS.QUIZ_BEST, null);

    if(!state || typeof state !== "object"){

        return { score:0, total:0 };

    }

    return { score: Number(state.score) || 0, total: Number(state.total) || 0 };

}

function saveQuizBest(score, total){

    const best = getQuizBest();

    if(!best.total || score / Math.max(total, 1) > best.score / Math.max(best.total, 1) || score > best.score){

        return saveData(STORAGE_KEYS.QUIZ_BEST, { score, total });

    }

    return false;

}

/* ==========================================================
   Export / Import
========================================================== */

/**
 * Export all English-Bot data
 * @returns {Object}
 */

function exportData(){

    return {

        history: getHistory(),

        favorites: getFavorites(),

        settings: loadSettings(),

        recentSearches: getRecentSearches(),

        phrases: getPhrases(),

        daily: getDailyState(),

        streak: getStreak()

    };

}

/**
 * Import data
 * @param {Object} data
 * @returns {boolean}
 */

function importData(data){

    if(typeof data !== "object" || data === null){

        return false;

    }

    try{

        if(Array.isArray(data.history)){

            saveData(

                STORAGE_KEYS.HISTORY,

                data.history

            );

        }

        if(Array.isArray(data.favorites)){

            saveData(

                STORAGE_KEYS.FAVORITES,

                data.favorites

            );

        }

        if(

            typeof data.settings === "object" &&

            data.settings !== null

        ){

            saveSettings(data.settings);

        }

        if(Array.isArray(data.recentSearches)){

            saveData(

                STORAGE_KEYS.RECENT_SEARCHES,

                data.recentSearches

            );

        }

        return true;

    }

    catch(error){

        console.error("Import Error:", error);

        return false;

    }

}

/* ==========================================================
   Statistics
========================================================== */

/**
 * Get application statistics
 * @returns {Object}
 */

function getStatistics(){

    return {

        history: getHistory().length,

        favorites: getFavorites().length,

        recentSearches: getRecentSearches().length

    };

}

/* ==========================================================
   Storage Helpers
========================================================== */

/**
 * Check if Local Storage is available
 * @returns {boolean}
 */

function isStorageAvailable(){

    try{

        const testKey = "__englishbot_test__";

        localStorage.setItem(testKey, testKey);

        localStorage.removeItem(testKey);

        return true;

    }

    catch(error){

        console.error("Storage Unavailable:", error);

        return false;

    }

}

/* ==========================================================
   Initialize Storage
========================================================== */

(function initializeStorage(){

    if(!isStorageAvailable()){

        console.warn(

            "Local Storage is not available."

        );

        return;

    }

    loadSettings();

})();

/* ==========================================================
   End of storage.js
========================================================== */