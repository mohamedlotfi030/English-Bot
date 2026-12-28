/* ==========================================================
   Consistency English
   js/vocab.js
   The Words in Pictures page (vocab.html): everyday nouns in
   eight themes, each one a big picture with the English word,
   the Arabic meaning and the pronunciation, a singular/plural
   switch and three levels — plus a listening challenge that
   plays a word and asks the learner to tap its picture.

   No pictures are downloaded: every item is an emoji drawn by
   the device's own font, so the page stays small and there is
   nothing to license. No audio files either: the sound comes
   from window.speechSynthesis, en-GB first with en-US as the
   fallback, the same voice the Phonics and Grammar pages use.

   The page is its own document (like phonetics.html), so it
   reads the theme, the accent and the language straight from
   the settings the app saved, and never depends on js/ui.js.
========================================================== */

"use strict";

(function () {

    /* ======================================================
       Interface text
    ====================================================== */

    var TEXT = {

        en: {

            brandTag: "Picture Dictionary",
            title: "Picture dictionary",
            lead: "Tap a picture to hear the word and see what it means. Switch to plural to learn both forms, then try the listening challenge.",
            hint: "The sound comes from the voice inside your browser, so the accent can differ a little from phone to phone.",
            count: "{n} words in {t} themes",
            countOne: "{n} words in 1 theme",
            tabPictures: "Picture words",
            tabChallenge: "Listening challenge",
            all: "All",
            singular: "Singular",
            plural: "Plural",
            showWords: "Show words",
            hideWords: "Words on hover",
            uncountable: "no plural",
            pluralLine: "plural: {p}",
            hear: "Hear it",
            close: "Close",
            noSpeech: "This browser cannot play sounds. You can still read every word and its meaning.",
            empty: "No words at this level in this theme. Try another level.",
            footer: "© 2026 Consistency English",
            back: "Back to the app",
            langBtn: "ع",
            themeLight: "Switch to the light theme",
            themeDark: "Switch to the dark theme",

            chalTitle: "Listening challenge",
            chalLead: "You will hear one word. Tap the picture that matches it. Ten questions.",
            themeLabel: "Theme",
            levelLabel: "Level",
            start: "Start",
            chalHint: "Replay is free. The word is not written on the screen — that is the point.",
            chalTooFew: "This theme has too few words at that level for a challenge. Pick All, or another level.",
            question: "Question {n} of {m}",
            score: "Score {n}",
            listen: "Listen",
            replay: "Replay",
            next: "Next",
            stop: "Stop",
            correct: "Yes — {w} = {ar}",
            wrong: "That was {picked}. {w} = {ar}",
            resultScore: "{n} / {m}",
            resultPerfect: "Perfect ears. Every single one.",
            resultGood: "Good. Keep the ones you missed in your head and go again.",
            resultMid: "Halfway there. Listen once more before you answer.",
            resultLow: "Slow start. Try the same theme with Show words on, then come back.",
            again: "Play again",
            backToWords: "Back to the words",
            done: "Challenge finished"

        },

        ar: {

            brandTag: "قاموس بالصور",
            title: "قاموس بالصور",
            lead: "دوس على أي صورة تسمع الكلمة وتشوف معناها. حوّل للجمع عشان تتعلم الشكلين، وبعدها جرّب تحدي السماع.",
            hint: "الصوت من المتصفح نفسه، فالنطق ممكن يختلف شوية من موبايل لموبايل.",
            count: "{n} كلمة في {t} موضوعات",
            countOne: "{n} كلمة في موضوع واحد",
            tabPictures: "كلمات بالصور",
            tabChallenge: "تحدي السماع",
            all: "الكل",
            singular: "مفرد",
            plural: "جمع",
            showWords: "إظهار الكلمات",
            hideWords: "الكلمات عند المرور",
            uncountable: "مالهاش جمع",
            pluralLine: "الجمع: {p}",
            hear: "اسمعها",
            close: "إغلاق",
            noSpeech: "المتصفح ده مش بيشغّل الأصوات. تقدر تقرا كل كلمة ومعناها عادي.",
            empty: "مفيش كلمات بالمستوى ده في الموضوع ده. جرّب مستوى تاني.",
            footer: "© 2026 Consistency English",
            back: "رجوع للتطبيق",
            langBtn: "EN",
            themeLight: "غيّر للثيم الفاتح",
            themeDark: "غيّر للثيم الغامق",

            chalTitle: "تحدي السماع",
            chalLead: "هتسمع كلمة واحدة. دوس على الصورة اللي تناسبها. عشر أسئلة.",
            themeLabel: "الموضوع",
            levelLabel: "المستوى",
            start: "ابدأ",
            chalHint: "الإعادة مجانية. الكلمة مش مكتوبة على الشاشة — ده الهدف.",
            chalTooFew: "الموضوع ده كلماته قليلة في المستوى ده عشان التحدي. اختار الكل، أو مستوى تاني.",
            question: "سؤال {n} من {m}",
            score: "النقاط {n}",
            listen: "اسمع",
            replay: "إعادة",
            next: "التالي",
            stop: "إيقاف",
            correct: "صح — {w} = {ar}",
            wrong: "دي كانت {picked}. {w} = {ar}",
            resultScore: "{n} / {m}",
            resultPerfect: "سمعك ممتاز. كلهم صح.",
            resultGood: "كويس. خلي اللي غلطتهم في دماغك وجرّب تاني.",
            resultMid: "نص الطريق. اسمع تاني قبل ما تجاوب.",
            resultLow: "البداية بطيئة. جرّب نفس الموضوع وإنت مشغّل «إظهار الكلمات»، وبعدها ارجع.",
            again: "العب تاني",
            backToWords: "رجوع للكلمات",
            done: "خلص التحدي"

        }

    };

    /* ======================================================
       The words

       w   the English word          p   the plural
       ar  the Arabic meaning        pa  the Arabic plural
       e   the picture (an emoji)
       lv  1 = A1, 2 = A2, 3 = B1
       unc the word has no plural (water, rice, hair)
    ====================================================== */

    /* The words live in js/vocab-words.js, the drawings in js/vocab-art.js. */

    var THEMES = window.VOCAB_THEMES || [];

    /* ======================================================
       Speech: the browser's own voice, no audio files
    ====================================================== */

    var Voice = (function () {

        var supported = ("speechSynthesis" in window) && (typeof window.SpeechSynthesisUtterance === "function");

        var voices = [];

        var chosen = null;

        var active = null;

        function refresh() {

            if (!supported) return;

            voices = window.speechSynthesis.getVoices() || [];

            chosen = pick();
        }

        /* en-GB first, then en-US, then any English voice. */
        function pick() {

            var order = ["en-gb", "en-us"];

            for (var i = 0; i < order.length; i += 1) {

                for (var j = 0; j < voices.length; j += 1) {

                    var lang = String(voices[j].lang || "").replace("_", "-").toLowerCase();

                    if (lang === order[i]) return voices[j];
                }
            }

            for (var k = 0; k < voices.length; k += 1) {

                if (/^en/i.test(String(voices[k].lang || ""))) return voices[k];
            }

            return null;
        }

        if (supported) {

            refresh();

            window.speechSynthesis.onvoiceschanged = refresh;
        }

        function mark(button, on) {

            if (active && active !== button) active.classList.remove("is-speaking");

            active = on ? button : (active === button ? null : active);

            if (button) button.classList.toggle("is-speaking", !!on);
        }

        function stop() {

            if (!supported) return;

            try { window.speechSynthesis.cancel(); } catch (error) { /* nothing to stop */ }

            mark(active, false);
        }

        function speak(text, rate, button) {

            if (!supported || !text) return false;

            stop();

            var utterance = new SpeechSynthesisUtterance(text);

            utterance.lang = chosen ? chosen.lang : "en-GB";

            utterance.rate = rate || 1;

            utterance.pitch = 1;

            utterance.volume = 1;

            if (chosen) {

                try { utterance.voice = chosen; } catch (error) { /* the lang still picks a voice */ }
            }

            utterance.onend = function () { mark(button, false); };

            utterance.onerror = function () { mark(button, false); };

            mark(button, true);

            window.speechSynthesis.speak(utterance);

            return true;
        }

        return { supported: supported, speak: speak, stop: stop };

    })();

    /* ======================================================
       Settings the app already saved
    ====================================================== */

    function readSettings() {

        try { return JSON.parse(localStorage.getItem("englishbot_settings") || "{}") || {}; }

        catch (error) { return {}; }
    }

    function writeSetting(key, value) {

        var settings = readSettings();

        settings[key] = value;

        try { localStorage.setItem("englishbot_settings", JSON.stringify(settings)); }

        catch (error) { /* private mode: the page still works for this visit */ }
    }

    function readLang() {

        try { return JSON.parse(localStorage.getItem("englishbot_lang") || '"en"') === "ar" ? "ar" : "en"; }

        catch (error) { return "en"; }
    }

    function writeLang(lang) {

        try { localStorage.setItem("englishbot_lang", JSON.stringify(lang)); }

        catch (error) { /* private mode */ }
    }

    /* ======================================================
       State
    ====================================================== */

    var state = {

        lang: readLang(),
        tab: "pictures",
        theme: "all",
        level: 0,
        plural: false,
        labels: false
    };

    var chal = {

        phase: "setup",
        theme: "all",
        level: 0,
        questions: [],
        index: 0,
        score: 0,
        locked: false,
        picked: null,
        timer: null
    };

    var TOTAL = THEMES.reduce(function (sum, theme) { return sum + theme.words.length; }, 0);

    function t(key) { return TEXT[state.lang][key]; }

    function fill(text, values) {

        var out = text;

        Object.keys(values).forEach(function (key) {

            out = out.split("{" + key + "}").join(String(values[key]));
        });

        return out;
    }

    /* ======================================================
       Small helpers
    ====================================================== */

    var SUN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4"></path></svg>';

    var MOON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A8.5 8.5 0 1 1 11.2 3a6.5 6.5 0 0 0 9.8 9.8z"></path></svg>';

    var ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5"></path><path d="M12 19l-7-7 7-7"></path></svg>';

    function el(id) { return document.getElementById(id); }

    function esc(text) {

        return String(text).replace(/[&<>"']/g, function (ch) {

            return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch];
        });
    }

    function shuffle(list) {

        var out = list.slice();

        for (var i = out.length - 1; i > 0; i -= 1) {

            var j = Math.floor(Math.random() * (i + 1));

            var swap = out[i];

            out[i] = out[j];

            out[j] = swap;
        }

        return out;
    }

    function levelName(level) {

        if (level === 1) return "A1";
        if (level === 2) return "A2";
        if (level === 3) return "B1";

        return t("all");
    }

    /* The word as the page should show it right now: singular, or the
       plural when the switch is on and the word has one. */
    /* A word shows an emoji, or a drawing from js/vocab-art.js. The
       drawing wins when a word has both, because it was made for the
       exact meaning the theme needs. */
    function pic(word) {

        if (word.svg && window.VOCAB_ART && window.VOCAB_ART[word.svg]) return window.VOCAB_ART[word.svg];

        return word.e || "❓";
    }

    function pictureHtml(word, double) {

        var one = '<span class="vb-emoji" aria-hidden="true">' + pic(word) + "</span>";

        return double ? one + one : one;
    }

    function formOf(word, plural) {

        if (!plural || word.unc) return { en: word.w, ar: word.ar };

        return { en: word.p, ar: word.pa || word.ar };
    }

    /* ======================================================
       Picture words
    ====================================================== */

    function visibleWords(theme) {

        return theme.words.filter(function (word) { return !state.level || word.lv === state.level; });
    }

    function scenesToShow() {

        return THEMES.filter(function (theme) { return state.theme === "all" || theme.id === state.theme; });
    }

    function tileHtml(theme, word) {

        var form = formOf(word, state.plural);

        /* In plural mode a countable word shows its picture twice: the
           idea of "more than one" arrives before the word does. */
        var double = state.plural && !word.unc;

        var picture = pictureHtml(word, double);

        return '<button class="vb-tile' + (double ? " is-double" : "") + '" type="button" data-theme="' + theme.id + '" data-word="' + esc(word.w) + '"' +
            ' aria-label="' + esc(form.en + " — " + form.ar) + '">' +
            picture +
            '<span class="vb-label"><b lang="en" dir="ltr">' + esc(form.en) + "</b>" +
            '<i lang="ar" dir="rtl">' + esc(form.ar) + "</i></span>" +
            "</button>";
    }

    function paintScenes() {

        var shown = 0;

        var themes = scenesToShow();

        var html = themes.map(function (theme) {

            var words = visibleWords(theme);

            if (!words.length) return "";

            shown += words.length;

            return '<section class="vb-scene">' +
                '<header class="vb-scene-head">' +
                '<span class="vb-scene-icon" aria-hidden="true">' + theme.icon + "</span>" +
                "<h2>" + esc(theme.title[state.lang]) + "</h2>" +
                '<span class="vb-scene-count">' + words.length + "</span>" +
                "</header>" +
                '<div class="vb-grid">' + words.map(function (word) { return tileHtml(theme, word); }).join("") + "</div>" +
                "</section>";
        }).join("");

        el("scenes").innerHTML = html;

        var liveThemes = themes.filter(function (theme) { return visibleWords(theme).length; }).length;

        el("pageCount").textContent = liveThemes === 1
            ? fill(t("countOne"), { n: shown })
            : fill(t("count"), { n: shown, t: liveThemes });

        el("empty").hidden = shown > 0;
    }

    function paintChips() {

        var chips = ['<button class="vb-chip' + (state.theme === "all" ? " is-on" : "") +
            '" type="button" data-theme="all">' + t("all") + " · " + TOTAL + "</button>"];

        THEMES.forEach(function (theme) {

            chips.push('<button class="vb-chip' + (state.theme === theme.id ? " is-on" : "") +
                '" type="button" data-theme="' + theme.id + '">' +
                '<span aria-hidden="true">' + theme.icon + "</span> " +
                esc(theme.title[state.lang]) + "</button>");
        });

        el("themeChips").innerHTML = chips.join("");
    }

    function paintLevels() {

        var levels = [0, 1, 2, 3];

        el("levelSeg").innerHTML = levels.map(function (level) {

            return '<button class="vb-seg-btn' + (state.level === level ? " is-on" : "") +
                '" type="button" data-level="' + level + '">' + levelName(level) + "</button>";
        }).join("");
    }

    function paintSwitches() {

        el("pluralText").textContent = state.plural ? t("plural") : t("singular");

        el("labelsText").textContent = state.labels ? t("showWords") : t("hideWords");

        el("pluralToggle").checked = state.plural;

        el("labelsToggle").checked = state.labels;

        document.body.classList.toggle("vb-words-on", state.labels);
    }

    function paintSheetTexts() {

        el("sheetHearText").textContent = t("hear");

        el("sheetClose").setAttribute("aria-label", t("close"));
    }

    /* ======================================================
       The word card
    ====================================================== */

    var sheetWord = null;

    function openSheet(theme, word) {

        sheetWord = word;

        var form = formOf(word, state.plural);

        el("sheetEmoji").innerHTML = pic(word);

        el("sheetWord").textContent = form.en;

        el("sheetPlural").innerHTML = word.unc
            ? esc(t("uncountable"))
            : esc(fill(t("pluralLine"), { p: word.p })) + ' <span class="vb-mini">' + pic(word) + pic(word) + "</span>";

        el("sheetAr").textContent = form.ar;

        el("sheet").hidden = false;

        document.body.classList.add("vb-sheet-open");

        Voice.speak(form.en, 0.92, null);

        el("sheetClose").focus();
    }

    function closeSheet() {

        el("sheet").hidden = true;

        document.body.classList.remove("vb-sheet-open");

        Voice.stop();

        sheetWord = null;
    }

    /* ======================================================
       Listening challenge
    ====================================================== */

    function chalPool() {

        var themes = chal.theme === "all"
            ? THEMES
            : THEMES.filter(function (theme) { return theme.id === chal.theme; });

        var pool = [];

        themes.forEach(function (theme) {

            theme.words.forEach(function (word) {

                if (chal.level && word.lv !== chal.level) return;

                pool.push({ theme: theme, word: word });
            });
        });

        return pool;
    }

    function buildQuestions() {

        var pool = chalPool();

        /* Four pictures per question, so a theme needs at least four
           words with four different pictures to make a fair question. */
        var unique = pool.filter(function (item, index) {

            return pool.findIndex(function (other) { return pic(other.word) === pic(item.word); }) === index;
        });

        if (unique.length < 4) return [];

        var targets = shuffle(unique).slice(0, Math.min(10, unique.length));

        return targets.map(function (target) {

            var others = shuffle(unique.filter(function (item) {

                return pic(item.word) !== pic(target.word);
            })).slice(0, 3);

            return { target: target, options: shuffle(others.concat([target])) };
        });
    }

    function paintChallengeSelects() {

        var themeSelect = el("chalTheme");

        themeSelect.innerHTML = '<option value="all">' + t("all") + " · " + TOTAL + "</option>" +
            THEMES.map(function (theme) {

                return '<option value="' + theme.id + '">' + esc(theme.title[state.lang]) + "</option>";
            }).join("");

        themeSelect.value = chal.theme;

        var levelSelect = el("chalLevel");

        levelSelect.innerHTML = [0, 1, 2, 3].map(function (level) {

            return '<option value="' + level + '">' + levelName(level) + "</option>";
        }).join("");

        levelSelect.value = String(chal.level);
    }

    function paintChallengeTexts() {

        el("chalTitle").textContent = t("chalTitle");

        el("chalLead").textContent = t("chalLead");

        el("chalThemeLabel").textContent = t("themeLabel");

        el("chalLevelLabel").textContent = t("levelLabel");

        el("chalHint").textContent = t("chalHint");

        el("chalStart").textContent = t("start");

        el("chalListenText").textContent = t("replay");

        el("chalNext").textContent = t("next");

        el("chalQuit").textContent = t("stop");

        el("resAgain").textContent = t("again");

        el("resBack").textContent = t("backToWords");
    }

    function currentQuestion() { return chal.questions[chal.index]; }

    function paintQuestion(speak) {

        var question = currentQuestion();

        if (!question) return;

        var target = question.target.word;

        el("chalCount").textContent = fill(t("question"), { n: chal.index + 1, m: chal.questions.length });

        el("chalScore").textContent = fill(t("score"), { n: chal.score });

        el("chalBar").style.width = (chal.index / chal.questions.length * 100) + "%";

        el("chalFeedback").textContent = "";

        el("chalFeedback").className = "vb-feedback";

        el("chalNext").hidden = true;

        /* Without a voice the word is written instead, so the challenge
           still works as a reading exercise. */
        el("chalListen").hidden = !Voice.supported;

        el("chalWord").hidden = Voice.supported;

        el("chalWord").textContent = target.w;

        el("chalOptions").innerHTML = question.options.map(function (option, index) {

            return '<button class="vb-option" type="button" data-index="' + index + '"' +
                ' aria-label="' + esc("Picture " + (index + 1)) + '">' +
                '<span class="vb-option-emoji" aria-hidden="true">' + pic(option.word) + "</span>" +
                "</button>";
        }).join("");

        chal.locked = false;

        chal.picked = null;

        if (speak && Voice.supported) Voice.speak(target.w, 0.85, null);
    }

    function chooseOption(button, index) {

        if (chal.locked) return;

        var question = currentQuestion();

        if (!question) return;

        chal.locked = true;

        chal.picked = question.options[index];

        var target = question.target.word;

        var right = chal.picked === question.target;

        var buttons = el("chalOptions").querySelectorAll(".vb-option");

        Array.prototype.forEach.call(buttons, function (option, i) {

            option.classList.add("is-locked");

            if (question.options[i] === question.target) option.classList.add("is-correct");

            if (i === index && !right) option.classList.add("is-wrong");
        });

        var feedback = el("chalFeedback");

        if (right) {

            chal.score += 1;

            feedback.textContent = fill(t("correct"), { w: target.w, ar: target.ar });

            feedback.classList.add("is-good");
        } else {

            feedback.textContent = fill(t("wrong"), {
                picked: chal.picked.word.w,
                w: target.w,
                ar: target.ar
            });

            feedback.classList.add("is-bad");
        }

        el("chalScore").textContent = fill(t("score"), { n: chal.score });

        el("chalBar").style.width = ((chal.index + 1) / chal.questions.length * 100) + "%";

        el("chalNext").hidden = false;

        if (Voice.supported) Voice.speak(target.w, 0.85, null);

        chal.timer = window.setTimeout(nextQuestion, right ? 1400 : 2200);
    }

    function nextQuestion() {

        if (chal.timer) {

            window.clearTimeout(chal.timer);

            chal.timer = null;
        }

        if (chal.phase !== "play") return;

        chal.index += 1;

        if (chal.index >= chal.questions.length) {

            finishChallenge();

            return;
        }

        paintQuestion(true);
    }

    function startChallenge() {

        chal.theme = el("chalTheme").value;

        chal.level = Number(el("chalLevel").value) || 0;

        var questions = buildQuestions();

        if (!questions.length) {

            el("chalHint").textContent = t("chalTooFew");

            el("chalHint").classList.add("is-warn");

            return;
        }

        el("chalHint").classList.remove("is-warn");

        chal.questions = questions;

        chal.index = 0;

        chal.score = 0;

        chal.phase = "play";

        el("challengeSetup").hidden = true;

        el("challengeDone").hidden = true;

        el("challengePlay").hidden = false;

        paintQuestion(true);
    }

    function finishChallenge() {

        chal.phase = "done";

        el("challengePlay").hidden = true;

        el("challengeSetup").hidden = true;

        el("challengeDone").hidden = false;

        var total = chal.questions.length;

        var share = total ? chal.score / total : 0;

        el("resScore").textContent = fill(t("resultScore"), { n: chal.score, m: total });

        var perfect = chal.score === total;

        el("resEmoji").textContent = perfect ? "🏆" : share >= 0.6 ? "👏" : "🎧";

        el("resText").textContent = perfect
            ? t("resultPerfect")
            : share >= 0.6
                ? t("resultGood")
                : share >= 0.35
                    ? t("resultMid")
                    : t("resultLow");

        el("resAgain").focus();
    }

    function stopChallenge() {

        if (chal.timer) {

            window.clearTimeout(chal.timer);

            chal.timer = null;
        }

        Voice.stop();

        chal.phase = "setup";

        el("challengePlay").hidden = true;

        el("challengeDone").hidden = true;

        el("challengeSetup").hidden = false;
    }

    function paintChallenge() {

        paintChallengeSelects();

        paintChallengeTexts();

        if (chal.phase === "play") {

            el("challengeSetup").hidden = true;

            el("challengeDone").hidden = true;

            el("challengePlay").hidden = false;

            paintQuestion(false);
        } else if (chal.phase === "done") {

            finishChallenge();
        } else {

            el("challengePlay").hidden = true;

            el("challengeDone").hidden = true;

            el("challengeSetup").hidden = false;
        }
    }

    /* ======================================================
       Tabs
    ====================================================== */

    /* ======================================================
       Paint everything
    ====================================================== */

    function paintThemeButton() {

        var button = el("themeBtn");

        var light = document.body.classList.contains("light");

        button.innerHTML = light ? MOON : SUN;

        button.title = light ? t("themeDark") : t("themeLight");

        button.setAttribute("aria-label", button.title);
    }

    function paint() {

        document.documentElement.lang = state.lang;

        document.documentElement.dir = state.lang === "ar" ? "rtl" : "ltr";

        el("pageTitle").textContent = t("title");

        el("pageLead").textContent = t("lead");

        el("pageHint").textContent = t("hint");

        el("brandTag").textContent = t("brandTag");


        el("footerText").textContent = t("footer");

        el("footerBack").textContent = t("back");

        var back = el("backLink");

        back.innerHTML = ARROW;

        back.setAttribute("aria-label", t("back"));

        back.title = t("back");

        el("langBtn").textContent = t("langBtn");

        el("langBtn").setAttribute("aria-label", state.lang === "ar" ? "Switch to English" : "التبديل للعربية");

        var noSpeech = el("noSpeech");

        noSpeech.textContent = t("noSpeech");

        noSpeech.hidden = Voice.supported;

        el("empty").textContent = t("empty");

        paintThemeButton();

        paintChips();

        paintLevels();

        paintSwitches();

        paintScenes();

        paintSheetTexts();

        paintChallenge();
    }

    /* ======================================================
       Events
    ====================================================== */

    function bind() {

        el("themeChips").addEventListener("click", function (event) {

            var chip = event.target.closest(".vb-chip");

            if (!chip) return;

            state.theme = chip.getAttribute("data-theme");

            paintChips();

            paintScenes();
        });

        el("levelSeg").addEventListener("click", function (event) {

            var button = event.target.closest(".vb-seg-btn");

            if (!button) return;

            state.level = Number(button.getAttribute("data-level"));

            paintLevels();

            paintScenes();
        });

        el("pluralToggle").addEventListener("change", function (event) {

            state.plural = event.target.checked;

            paintSwitches();

            paintScenes();
        });

        el("labelsToggle").addEventListener("change", function (event) {

            state.labels = event.target.checked;

            paintSwitches();
        });

        el("scenes").addEventListener("click", function (event) {

            var tile = event.target.closest(".vb-tile");

            if (!tile) return;

            var theme = THEMES.filter(function (item) { return item.id === tile.getAttribute("data-theme"); })[0];

            if (!theme) return;

            var word = theme.words.filter(function (item) { return item.w === tile.getAttribute("data-word"); })[0];

            if (word) openSheet(theme, word);
        });

        el("sheetClose").addEventListener("click", closeSheet);

        el("sheet").addEventListener("click", function (event) {

            if (event.target === el("sheet")) closeSheet();
        });

        el("sheetHear").addEventListener("click", function (event) {

            if (!sheetWord) return;

            Voice.speak(formOf(sheetWord, state.plural).en, 0.92, event.currentTarget);
        });

        el("chalStart").addEventListener("click", startChallenge);

        el("chalListen").addEventListener("click", function (event) {

            var question = currentQuestion();

            if (!question) return;

            Voice.speak(question.target.word.w, 0.85, event.currentTarget);
        });

        el("chalOptions").addEventListener("click", function (event) {

            var button = event.target.closest(".vb-option");

            if (!button) return;

            chooseOption(button, Number(button.getAttribute("data-index")));
        });

        el("chalNext").addEventListener("click", nextQuestion);

        el("chalQuit").addEventListener("click", stopChallenge);

        el("resAgain").addEventListener("click", startChallenge);

        el("resBack").addEventListener("click", function () { el("panelPictures").scrollIntoView({ behavior: "smooth", block: "start" }); });

        el("langBtn").addEventListener("click", function () {

            state.lang = state.lang === "ar" ? "en" : "ar";

            writeLang(state.lang);

            paint();
        });

        /* The new theme is revealed inside a circle that grows from the
           toggle button until it covers the screen (View Transitions). */
        function wipeTheme(origin, apply) {

            var reduce = false;

            try { reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) {}

            if (reduce || typeof document.startViewTransition !== "function") return false;

            if (!origin || typeof origin.getBoundingClientRect !== "function") return false;

            var rect = origin.getBoundingClientRect();

            if (!rect.width && !rect.height) return false;

            var cx = rect.left + rect.width / 2;

            var cy = rect.top + rect.height / 2;

            var w = window.innerWidth;

            var h = window.innerHeight;

            var radius = Math.ceil(Math.sqrt(Math.pow(Math.max(cx, w - cx), 2) + Math.pow(Math.max(cy, h - cy), 2)));

            var transition;

            try { transition = document.startViewTransition(apply); } catch (e) { return false; }

            transition.ready.then(function () {

                document.documentElement.animate(

                    { clipPath: ["circle(0px at " + cx + "px " + cy + "px)", "circle(" + radius + "px at " + cx + "px " + cy + "px)"] },

                    { duration: 850, easing: "cubic-bezier(0.22, 0.61, 0.36, 1)", pseudoElement: "::view-transition-new(root)" }

                );

            }).catch(function () {});

            return true;
        }

        el("themeBtn").addEventListener("click", function (event) {

            var light = !document.body.classList.contains("light");

            var apply = function () {

                document.body.classList.toggle("light", light);

                writeSetting("theme", light ? "light" : "dark");

                paintThemeButton();
            };

            if (!wipeTheme(event.currentTarget || el("themeBtn"), apply)) apply();
        });

        document.addEventListener("keydown", function (event) {

            if (event.key === "Escape" && !el("sheet").hidden) closeSheet();
        });

        document.addEventListener("visibilitychange", function () {

            if (document.hidden) Voice.stop();
        });
    }

    /* ======================================================
       Start
    ====================================================== */

    if (readSettings().theme === "light") document.body.classList.add("light");

    bind();

    paint();

})();
